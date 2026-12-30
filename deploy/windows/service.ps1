#Requires -RunAsAdministrator
[CmdletBinding()]
param([Parameter(Mandatory=$true,Position=0)][ValidateSet("Install","Remove")][string]$Action)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$exe = Join-Path $PSScriptRoot 'BuffaloService.exe'
$existing = Get-CimInstance -ClassName Win32_Service -Filter "Name='Buffalo'"
function Invoke-ServiceController {
    & "$env:SystemRoot\System32\sc.exe" @args
    if ($LASTEXITCODE -ne 0) { throw 'Service configuration failed.' }
}
if ($Action -eq 'Remove') {
    if (!$existing -or $existing.PathName.Trim('"') -ne $exe) { throw 'No matching service in this directory.' }
    Stop-Service -Name 'Buffalo' -ErrorAction Stop
    Invoke-ServiceController delete Buffalo
    Write-Output 'Service removed. Site files and database were kept.'
    exit 0
}
if ($existing) { throw 'A service with this name already exists.' }
if (!(Test-Path -LiteralPath '.\private\site.json')) { throw 'Run install.cmd first.' }
& '.\runtime\node.exe' 'dist/manage.mjs' check
if ($LASTEXITCODE -ne 0) { throw 'Stop the console server and run manage.cmd check.' }
$compiler = Join-Path $env:SystemRoot 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
& $compiler /nologo /target:exe /reference:System.ServiceProcess.dll /out:BuffaloService.exe BuffaloService.cs
if ($LASTEXITCODE -ne 0) { throw 'Cannot compile service wrapper.' }
Invoke-ServiceController create Buffalo binPath= ('"'+$exe+'"') start= delayed-auto obj= 'NT SERVICE\Buffalo' DisplayName= 'BUFFALO Game Server'
Invoke-ServiceController failure Buffalo reset= 86400 actions= restart/15000/restart/60000/restart/120000
Invoke-ServiceController sidtype Buffalo unrestricted
foreach ($rule in @(@('.','(OI)(CI)RX'),@('private','(OI)(CI)RX'),@('resources','(OI)(CI)M'))) {
    & "$env:SystemRoot\System32\icacls.exe" $rule[0] /grant:r ('NT SERVICE\Buffalo:'+$rule[1])
    if ($LASTEXITCODE -ne 0) { throw 'Grant directory permissions to NT SERVICE\Buffalo.' }
}
Start-Service -Name 'Buffalo'
Write-Output 'Started. Run manage.cmd health after the game finishes loading.'
