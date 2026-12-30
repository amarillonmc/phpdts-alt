using System;
using System.Diagnostics;
using System.IO;
using System.ServiceProcess;

sealed class BuffaloService : ServiceBase
{
    private volatile bool stopping;
    private Process child;
    private static readonly string Root = AppDomain.CurrentDomain.BaseDirectory;
    public BuffaloService() { ServiceName = "Buffalo"; CanShutdown = true; }
    public static void Main() { ServiceBase.Run(new BuffaloService()); }

    protected override void OnStart(string[] args)
    {
        stopping = false;
        ProcessStartInfo init = new ProcessStartInfo();
        init.WorkingDirectory = Root;
        init.FileName = Path.Combine(Root, "runtime", "node.exe");
        init.Arguments = "dist/server.mjs --service";
        init.UseShellExecute = false;
        init.CreateNoWindow = true;
        init.RedirectStandardInput = true;
        init.RedirectStandardError = true;
        init.RedirectStandardOutput = true;
        child = new Process();
        child.StartInfo = init;
        child.EnableRaisingEvents = true;
        child.Exited += delegate {
            if (!stopping) {
                try { EventLog.WriteEntry("BUFFALO stopped unexpectedly.", EventLogEntryType.Error); }
                finally { Environment.Exit(1); }
            }
        };
        child.ErrorDataReceived += delegate(object sender, DataReceivedEventArgs entry) {
            if (!String.IsNullOrEmpty(entry.Data)) {
                try { EventLog.WriteEntry(entry.Data.Substring(0, Math.Min(entry.Data.Length, 2000)), EventLogEntryType.Warning); }
                catch { }
            }
        };
        child.OutputDataReceived += delegate { };
        child.Start();
        child.BeginErrorReadLine();
        child.BeginOutputReadLine();
    }
    protected override void OnStop()
    {
        stopping = true;
        if (child == null) return;
        try {
            if (!child.HasExited) {
                RequestAdditionalTime(35000);
                try { child.StandardInput.WriteLine("shutdown"); child.StandardInput.Close(); }
                catch (IOException) { }
                if (!child.WaitForExit(30000) && !child.HasExited) child.Kill();
            }
        }
        finally { child.Dispose(); child = null; }
    }
    protected override void OnShutdown() { OnStop(); }
}
