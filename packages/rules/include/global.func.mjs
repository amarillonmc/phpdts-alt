import {emotes} from "../../engine/chat.mjs"
import {event} from "../../engine/events.mjs"
// BUFFALO · include/global.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("gameerrorhandler", function rule_gameerrorhandler(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["code","msg","file","line"]);
    try {
      R.alias(R.slot($, "errorinfo"), R.slot(c.globals, "errorinfo"));
      if (R.bool(!R.bool($.errorinfo))) {
        return null;
      }
      if (R.bool(R.eq($.code, 2))) {
        $.emessage = "<b style=\"color:#ff0\">Warning</b> ";
      } else if (R.bool(R.eq($.code, 4))) {
        $.emessage = "<b style=\"color:#f00\">Parse</b> ";
      } else if (R.bool(R.eq($.code, 8))) {
        $.emessage = "<b>Notice</b> ";
      } else if (R.bool(R.eq($.code, 256))) {
        $.emessage = "<b>User Error</b> ";
      } else if (R.bool(R.eq($.code, 512))) {
        $.emessage = "<b>User Warning</b> ";
      } else if (R.bool(R.eq($.code, 1024))) {
        $.emessage = "<b>User Notice</b> ";
      } else {
        $.emessage = "<b style=\"color:#f00>Fatal error</b> ";
      }
      R.modify(R.slot($, "emessage"), ".", ("(" + R.str($.code) + "): " + R.str($.msg) + " in " + R.str($.file) + " on line " + R.str($.line)));
      if (R.bool((R.lookup(c.globals, "error") != null))) {
        R.modify(R.child(R.temp(c.globals), "error"), ".", (R.str("<br>") + R.str($.emessage)));
      } else {
        R.child(R.temp(c.globals), "error").value = R.copy($.emessage);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("gexit", function rule_gexit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["message","file","line"]);
    if (_args.length <= 0) $.message = "";
    if (_args.length <= 1) $.file = "";
    if (_args.length <= 2) $.line = 0;
    try {
      R.alias(R.slot($, "charset"), R.slot(c.globals, "charset"));
      R.alias(R.slot($, "title"), R.slot(c.globals, "title"));
      R.alias(R.slot($, "extrahead"), R.slot(c.globals, "extrahead"));
      R.alias(R.slot($, "allowcsscache"), R.slot(c.globals, "allowcsscache"));
      R.alias(R.slot($, "errorinfo"), R.slot(c.globals, "errorinfo"));
      R.alias(R.slot($, "gameversion"), R.slot(c.globals, "gameversion"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
        c.emit(c.f.json_encode(R.dict(["error", R.copy($.message)])));
        c.exit(null);
      } else {
        c.include(c.f.template("error"), $, false, false);
        c.exit(null);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("output", function rule_output(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["content"]);
    if (_args.length <= 0) $.content = "";
    c.f.ob_end_flush();
    return null;
  });
  c.declare("gstrfilter", function rule_gstrfilter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["str"]);
    if (R.bool(c.f.is_array($.str))) {
      const _loop1Source = $.str;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = _loop1Key;
        $.val = R.copy(_loop1Source[_loop1Key]);
        R.child(R.slot($, "str"), $.key).value = R.copy(c.f.gstrfilter($.val));
      }
    } else {
      if (R.bool(R.at(c.globals, "magic_quotes_gpc"))) {
        $.str = R.copy(c.f.stripslashes($.str));
      }
      $.str = R.copy(c.f.str_replace("'", "", $.str));
      $.str = R.copy(c.f.str_replace("\\", "", $.str));
      $.str = R.copy(c.f.htmlspecialchars($.str, c.constant("ENT_COMPAT")));
    }
    return $.str;
    return null;
  });
  c.declare("language", function rule_language(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["file","templateid","tpldir"]);
    if (_args.length <= 1) $.templateid = 0;
    if (_args.length <= 2) $.tpldir = "";
    try {
      R.alias(R.slot($, "TEMPLATEID_OVERRIDE"), R.slot(c.globals, "TEMPLATEID_OVERRIDE"));
      R.alias(R.slot($, "TPLDIR_OVERRIDE"), R.slot(c.globals, "TPLDIR_OVERRIDE"));
      $.tpldir = R.copy((R.bool($.tpldir) ? $.tpldir : (R.bool((R.bool(($.TPLDIR_OVERRIDE != null)) && R.bool($.TPLDIR_OVERRIDE))) ? $.TPLDIR_OVERRIDE : c.constant("TPLDIR"))));
      $.templateid = R.copy((R.bool($.templateid) ? $.templateid : (R.bool((R.bool(($.TEMPLATEID_OVERRIDE != null)) && R.bool($.TEMPLATEID_OVERRIDE))) ? $.TEMPLATEID_OVERRIDE : c.constant("TEMPLATEID"))));
      $.languagepack = (R.str((R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./"))) + R.str($.tpldir))) + R.str("/"))) + R.str($.file))) + R.str(".lang.php"));
      if (R.bool(c.f.file_exists($.languagepack))) {
        return $.languagepack;
      } else if (R.bool(!R.eq($.tpldir, "./templates/default"))) {
        return c.f.language($.file, 1, "./templates/default");
      } else {
        return false;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("template", function rule_template(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["file","templateid","tpldir"]);
    if (_args.length <= 1) $.templateid = 0;
    if (_args.length <= 2) $.tpldir = "";
    try {
      R.alias(R.slot($, "tplrefresh"), R.slot(c.globals, "tplrefresh"));
      R.alias(R.slot($, "TEMPLATEID_OVERRIDE"), R.slot(c.globals, "TEMPLATEID_OVERRIDE"));
      R.alias(R.slot($, "TPLDIR_OVERRIDE"), R.slot(c.globals, "TPLDIR_OVERRIDE"));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.file))) || R.bool(!R.bool(c.f.preg_match("/^[A-Za-z0-9_-]+$/", $.file)))))) {
        c.f.gexit("Invalid template name.");
      }
      $.tpldir = R.copy((R.bool($.tpldir) ? $.tpldir : (R.bool((R.bool(($.TPLDIR_OVERRIDE != null)) && R.bool($.TPLDIR_OVERRIDE))) ? $.TPLDIR_OVERRIDE : c.constant("TPLDIR"))));
      $.templateid = R.copy((R.bool($.templateid) ? $.templateid : (R.bool((R.bool(($.TEMPLATEID_OVERRIDE != null)) && R.bool($.TEMPLATEID_OVERRIDE))) ? $.TEMPLATEID_OVERRIDE : c.constant("TEMPLATEID"))));
      $.tplfile = (R.str((R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./"))) + R.str($.tpldir))) + R.str("/"))) + R.str($.file))) + R.str(".htm"));
      $.objfile = (R.str((R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/templates/"))) + R.str($.templateid))) + R.str("_"))) + R.str($.file))) + R.str(".tpl.php"));
      if (R.bool(!R.bool(c.f.file_exists($.tplfile)))) {
        if (R.bool(!R.eq($.tpldir, "./templates/default"))) {
          return c.f.template($.file, 1, "./templates/default");
        } else {
          c.f.gexit(("Template file '" + R.str($.file) + ".htm' not found in any template directory!"));
        }
      }
      if (R.bool(R.eq($.tplrefresh, 1))) {
        if (R.bool((R.bool(!R.bool(c.f.file_exists($.objfile))) || R.bool((R.cmp(c.f.filemtime($.tplfile), c.f.filemtime($.objfile)) > 0))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/template.func.php")), $, true, true);
          c.f.parse_template($.file, $.templateid, $.tpldir);
        }
      }
      return $.objfile;
      return null;
    } finally { R.release($); }
  });
  c.declare("dts_is_mobile_client", function rule_dts_is_mobile_client(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["server"]);
    if (_args.length <= 0) $.server = null;
    if (R.bool(R.eq($.server, null, true))) {
      $.server = R.copy((c.globals._SERVER ?? R.record()));
    }
    if (R.bool((R.bool((R.lookup($.server, "HTTP_SEC_CH_UA_MOBILE") != null)) && R.bool(R.eq(R.at($.server, "HTTP_SEC_CH_UA_MOBILE"), "?1", true))))) {
      return true;
    }
    $.ua = R.copy((R.bool((R.lookup($.server, "HTTP_USER_AGENT") != null)) ? R.str(R.at($.server, "HTTP_USER_AGENT")) : ""));
    if (R.bool(R.eq($.ua, "", true))) {
      return false;
    }
    return R.bool(c.f.preg_match("/Android|iPhone|iPad|iPod|Windows Phone|Mobile|Tablet|HarmonyOS|ArkWeb|Kindle|Silk\\/|PlayBook|BB10|BlackBerry|Opera Mini|Opera Mobi|UCBrowser|MQQBrowser|MicroMessenger/i", $.ua));
    return null;
  });
  c.declare("dts_set_ui_mode_cookie", function rule_dts_set_ui_mode_cookie(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (R.bool((R.bool(R.eq(c.constant("PHP_SAPI"), "cli", true)) || R.bool(c.f.headers_sent())))) {
      return null;
    }
    $.secure = (R.bool((R.lookup(c.globals._SERVER, "SERVER_PORT") != null)) && R.bool(R.eq(R.int(R.at(c.globals._SERVER, "SERVER_PORT")), 443, true)));
    if (R.bool((R.bool(R.eq($.mode, "mobile", true)) || R.bool(R.eq($.mode, "desktop", true))))) {
      c.f.setcookie("dts_ui_mode", $.mode, R.add(c.f.time(), (R.num(86400) * R.num(365))), "/", "", $.secure);
    } else {
      c.f.setcookie("dts_ui_mode", "", (R.num(c.f.time()) - R.num(86400)), "/", "", $.secure);
    }
    return null;
  });
  c.declare("dts_resolve_ui_template", function rule_dts_resolve_ui_template(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata","server","get","cookie"]);
    if (_args.length <= 0) $.udata = null;
    if (_args.length <= 1) $.server = null;
    if (_args.length <= 2) $.get = null;
    if (_args.length <= 3) $.cookie = null;
    if (R.bool(R.eq($.server, null, true))) {
      $.server = R.copy((c.globals._SERVER ?? R.record()));
    }
    if (R.bool(R.eq($.get, null, true))) {
      $.get = R.copy((c.globals._GET ?? R.record()));
    }
    if (R.bool(R.eq($.cookie, null, true))) {
      $.cookie = R.copy((c.globals._COOKIE ?? R.record()));
    }
    $.ui_mode = R.copy((R.bool((R.lookup($.cookie, "dts_ui_mode") != null)) ? R.str(R.at($.cookie, "dts_ui_mode")) : ""));
    if (R.bool((R.bool((R.lookup($.get, "ui_mode") != null)) && R.bool(c.f.is_string(R.at($.get, "ui_mode")))))) {
      $.req_mode = R.copy(R.at($.get, "ui_mode"));
      if (R.bool((R.bool(R.eq($.req_mode, "mobile", true)) || R.bool(R.eq($.req_mode, "desktop", true))))) {
        $.ui_mode = R.copy($.req_mode);
        R.child(R.slot(c.globals, "_COOKIE"), "dts_ui_mode").value = R.copy($.req_mode);
        c.f.dts_set_ui_mode_cookie($.req_mode);
      } else if (R.bool(R.eq($.req_mode, "auto", true))) {
        $.ui_mode = "";
        R.remove(c.globals._COOKIE, "dts_ui_mode");
        c.f.dts_set_ui_mode_cookie("auto");
      }
    }
    $.user_templateid = R.copy((R.bool((R.bool(c.f.is_array($.udata)) && R.bool((R.lookup($.udata, "u_templateid") != null)))) ? c.f.intval(R.at($.udata, "u_templateid")) : 0));
    if (R.bool(R.eq($.ui_mode, "mobile", true))) {
      $.target_id = 3;
    } else if (R.bool(R.eq($.ui_mode, "desktop", true))) {
      $.target_id = R.copy((R.bool(R.eq($.user_templateid, 3, true)) ? 0 : $.user_templateid));
    } else if (R.bool(c.f.dts_is_mobile_client($.server))) {
      $.target_id = 3;
    } else {
      $.target_id = R.copy($.user_templateid);
    }
    const _loop2Test = $.target_id;
    _loop2: switch (true) {
      case R.eq(_loop2Test, 1): {
        if (R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str("./templates/luluxia"))))) {
          return R.list([1, "./templates/luluxia"]);
        }
        return R.list([1, "./templates/default"]);
      }
      case R.eq(_loop2Test, 2): {
        if (R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str("./templates/nouveau"))))) {
          return R.list([2, "./templates/nouveau"]);
        }
        return R.list([1, "./templates/default"]);
      }
      case R.eq(_loop2Test, 3): {
        if (R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str("./templates/mobile"))))) {
          return R.list([3, "./templates/mobile"]);
        }
        return R.list([1, "./templates/default"]);
      }
      default: {
        return R.list([null, null]);
      }
    }
    return null;
  });
  c.declare("content", function rule_content(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["file"]);
    if (_args.length <= 0) $.file = "";
    c.f.ob_clean();
    c.include(c.f.template($.file), $, false, false);
    $.content = R.copy(c.f.ob_get_contents());
    c.f.ob_end_clean();
    (R.bool(R.at(c.globals, "gzipcompress")) ? c.f.ob_start("ob_gzhandler") : c.f.ob_start());
    return $.content;
    return null;
  });
  c.declare("gsetcookie", function rule_gsetcookie(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["var","value","life","prefix"]);
    if (_args.length <= 2) $.life = 0;
    if (_args.length <= 3) $.prefix = 1;
    try {
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "cookiedomain"), R.slot(c.globals, "cookiedomain"));
      R.alias(R.slot($, "cookiepath"), R.slot(c.globals, "cookiepath"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "_SERVER"), R.slot(c.globals, "_SERVER"));
      c.f.setcookie((R.str((R.bool($.prefix) ? $.gtablepre : "")) + R.str($.var)), $.value, (R.bool($.life) ? R.add($.now, $.life) : 0), $.cookiepath, $.cookiedomain, (R.bool(R.eq(R.at(c.globals._SERVER, "SERVER_PORT"), 443)) ? 1 : 0));
      return null;
    } finally { R.release($); }
  });
  c.declare("clearcookies", function rule_clearcookies(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "cookiepath"), R.slot(c.globals, "cookiepath"));
      R.alias(R.slot($, "cookiedomain"), R.slot(c.globals, "cookiedomain"));
      R.alias(R.slot($, "game_uid"), R.slot(c.globals, "game_uid"));
      R.alias(R.slot($, "game_user"), R.slot(c.globals, "game_user"));
      R.alias(R.slot($, "game_pw"), R.slot(c.globals, "game_pw"));
      R.alias(R.slot($, "game_secques"), R.slot(c.globals, "game_secques"));
      R.alias(R.slot($, "adminid"), R.slot(c.globals, "adminid"));
      R.alias(R.slot($, "groupid"), R.slot(c.globals, "groupid"));
      R.alias(R.slot($, "credits"), R.slot(c.globals, "credits"));
      c.f.dsetcookie("auth", "", (R.num((-R.num(86400))) * R.num(365)));
      $.game_uid = R.copy(($.adminid = R.copy(($.credits = 0))));
      $.game_user = R.copy(($.game_pw = R.copy(($.game_secques = ""))));
      return null;
    } finally { R.release($); }
  });
  c.declare("config", function rule_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["file","cfg"]);
    if (_args.length <= 0) $.file = "";
    if (_args.length <= 1) $.cfg = 1;
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.ruleset_id = "";
      if (R.bool((R.bool((R.bool(($.groomid != null)) && R.bool(($.db != null)))) && R.bool(($.gtablepre != null))))) {
        $.room_id = R.copy(c.f.intval($.groomid));
        $.result = R.copy($.db.query(("SELECT gruleset FROM " + R.str($.gtablepre) + "game WHERE groomid = " + R.str($.room_id))));
        if (R.bool($.db.num_rows($.result))) {
          $.room_data = R.copy($.db.fetch_array($.result));
          $.ruleset_id = R.copy(R.at($.room_data, "gruleset"));
        }
      }
      if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
        $.ruleset_file = (R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/ruleset/" + R.str($.ruleset_id) + "/cache/" + R.str($.file) + "_" + R.str($.cfg) + ".php")));
        if (R.bool(c.f.file_exists($.ruleset_file))) {
          return $.ruleset_file;
        }
        $.ruleset_file = (R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/ruleset/" + R.str($.ruleset_id) + "/cache/" + R.str($.file) + "_1.php")));
        if (R.bool(c.f.file_exists($.ruleset_file))) {
          return $.ruleset_file;
        }
      }
      $.cfgfile = R.copy((R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/cache/" + R.str($.file) + "_" + R.str($.cfg) + ".php"))))) ? (R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/cache/" + R.str($.file) + "_" + R.str($.cfg) + ".php"))) : (R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/cache/" + R.str($.file) + "_1.php")))));
      return $.cfgfile;
      return null;
    } finally { R.release($); }
  });
  c.declare("tempfile", function rule_tempfile(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["file"]);
    if (_args.length <= 0) $.file = "";
    $.tempfile = R.copy((R.bool(c.f.file_exists((R.str(c.constant("GAME_ROOT")) + R.str(("./templates/default/" + R.str($.file) + ".htm"))))) ? (R.str(c.constant("GAME_ROOT")) + R.str(("./templates/default/" + R.str($.file) + ".htm"))) : 0));
    return $.tempfile;
    return null;
  });
  c.declare("dir_clear", function rule_dir_clear(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dir"]);
    $.directory = R.copy(c.f.dir($.dir));
    _loop3: while (R.bool(($.entry = R.copy($.directory.read())))) {
      c.tick();
      $.filename = (R.str((R.str($.dir) + R.str("/"))) + R.str($.entry));
      if (R.bool(c.f.is_file($.filename))) {
        c.f.unlink($.filename);
      }
    }
    $.directory.close();
    return null;
  });
  c.declare("readover", function rule_readover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["filename","method"]);
    if (_args.length <= 1) $.method = "rb";
    (R.bool(!R.eq(c.f.strpos($.filename, ".."), false, true)) && R.bool(c.exit("Forbidden")));
    $.handle = R.copy(c.f.fopen($.filename, $.method));
    if (R.bool(c.f.flock($.handle, c.constant("LOCK_SH")))) {
      $.filedata = "";
      _loop4: while (R.bool(!R.bool(c.f.feof($.handle)))) {
        c.tick();
        R.modify(R.slot($, "filedata"), ".", c.f.fread($.handle, 8192));
      }
      c.f.fclose($.handle);
    } else {
      c.exit("Read file error.");
    }
    return $.filedata;
    return null;
  });
  c.declare("writeover", function rule_writeover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["filename","data","method","iflock","check","chmod"]);
    if (_args.length <= 2) $.method = "rb+";
    if (_args.length <= 3) $.iflock = 1;
    if (_args.length <= 4) $.check = 1;
    if (_args.length <= 5) $.chmod = 1;
    (R.bool((R.bool($.check) && R.bool(!R.eq(c.f.strpos($.filename, ".."), false, true)))) && R.bool(c.exit("Forbidden")));
    c.f.touch($.filename);
    $.handle = R.copy(c.f.fopen($.filename, $.method));
    if (R.bool($.iflock)) {
      if (R.bool(c.f.flock($.handle, c.constant("LOCK_EX")))) {
        c.f.fwrite($.handle, $.data);
        if (R.bool(R.eq($.method, "rb+"))) {
          c.f.ftruncate($.handle, c.f.strlen($.data));
        }
        c.f.fclose($.handle);
      } else {
        c.f.var_dump($.filename);
        c.exit("Write file error.");
      }
    } else {
      c.f.fwrite($.handle, $.data);
      if (R.bool(R.eq($.method, "rb+"))) {
        c.f.ftruncate($.handle, c.f.strlen($.data));
      }
      c.f.fclose($.handle);
    }
    (R.bool($.chmod) && R.bool(c.f.chmod($.filename, 511)));
    return null;
    return null;
  });
  c.declare("openfile", function rule_openfile(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["filename"]);
    $.filedata = R.copy(c.f.readover($.filename));
    $.filedata = R.copy(c.f.str_replace("\n", "\n<:game:>", $.filedata));
    $.filedb = R.copy(c.f.explode("<:game:>", $.filedata));
    $.count = R.copy(c.f.count($.filedb));
    if (R.bool((R.bool(R.eq(R.at($.filedb, (R.num($.count) - R.num(1))), "")) || R.bool(R.eq(R.at($.filedb, (R.num($.count) - R.num(1))), "\r"))))) {
      R.remove($.filedb, (R.num($.count) - R.num(1)));
    }
    if (R.bool(!R.bool($.filedb))) {
      R.child(R.slot($, "filedb"), 0).value = "";
    }
    return $.filedb;
    return null;
  });
  c.declare("compatible_json_encode", function rule_compatible_json_encode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(c.f.version_compare(c.constant("PHP_VERSION"), "5.2.0", "<"))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/JSON.php")), $, true, true);
      $.json = c.create("Services_JSON", []);
      $.jdata = R.copy($.json.encode($.data));
    } else {
      if (R.bool(c.f.version_compare(c.constant("PHP_VERSION"), "5.4.0", ">="))) {
        $.jdata = R.copy(c.f.json_encode($.data, c.constant("JSON_UNESCAPED_UNICODE")));
      } else {
        $.jdata = R.copy(c.f.json_encode($.data));
      }
    }
    return $.jdata;
    return null;
  });
  c.declare("addnews", function rule_addnews(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["t","n","a","b","c","d","e"]);
    if (_args.length <= 0) $.t = 0;
    if (_args.length <= 1) $.n = "";
    if (_args.length <= 2) $.a = "";
    if (_args.length <= 3) $.b = "";
    if (_args.length <= 4) $.c = "";
    if (_args.length <= 5) $.d = "";
    if (_args.length <= 6) $.e = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.t = R.copy((R.bool($.t) ? $.t : $.now));
      if (R.bool(c.f.is_array($.a))) {
        $.a = R.copy(c.f.implode("_", $.a));
      }
      if (R.bool((R.bool(R.eq(c.f.strpos($.n, "death11"), 0, true)) || R.bool(R.eq(c.f.strpos($.n, "death32"), 0, true))))) {
        $.result = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.a) + "'")));
        $.e = R.copy(($.lastword = R.copy((R.lookup($.db.fetch_array($.result), "lastword", true) ?? ""))));
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('3','" + R.str($.t) + "','" + R.str($.a) + "','" + R.str($.c) + "','" + R.str($.lastword) + "')"));
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.n, "death15"), 0, true)) || R.bool(R.eq(c.f.strpos($.n, "death16"), 0, true))))) {
        $.result = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.a) + "'")));
        $.e = R.copy(($.lastword = R.copy($.db.result($.result, 0))));
        $.result = R.copy($.db.query(("SELECT pls FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.a) + "' AND type = '0'")));
        $.place = R.copy($.db.result($.result, 0));
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('3','" + R.str($.t) + "','" + R.str($.a) + "','" + R.str($.place) + "','" + R.str($.lastword) + "')"));
      }
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "newsinfo (`time`,`news`,`a`,`b`,`c`,`d`,`e`,`deathcid`) VALUES ('" + R.str($.t) + "','" + R.str($.n) + "','" + R.str($.a) + "','" + R.str($.b) + "','" + R.str($.c) + "','" + R.str($.d) + "','" + R.str($.e) + "'," + R.int(R.value(_args[7]??0)) + ")"));
      return null;
    } finally { R.release($); }
  });
  c.declare("logsave", function rule_logsave(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pid","time","log","type"]);
    if (_args.length <= 2) $.log = "";
    if (_args.length <= 3) $.type = "s";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.child(R.slot($, "ldata"), "toid").value = R.copy($.pid);
      R.child(R.slot($, "ldata"), "type").value = R.copy($.type);
      R.child(R.slot($, "ldata"), "prcsd").value = 0;
      R.child(R.slot($, "ldata"), "time").value = R.copy($.time);
      R.child(R.slot($, "ldata"), "log").value = R.copy($.log);
      $.db.array_insert((R.str($.tablepre) + "log"), $.ldata);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("load_gameinfo", function rule_load_gameinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "lastupdate"), R.slot(c.globals, "lastupdate"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "winmode"), R.slot(c.globals, "winmode"));
      R.alias(R.slot($, "winner"), R.slot(c.globals, "winner"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "areawarn"), R.slot(c.globals, "areawarn"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "afktime"), R.slot(c.globals, "afktime"));
      R.alias(R.slot($, "optime"), R.slot(c.globals, "optime"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "combonum"), R.slot(c.globals, "combonum"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
      R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
      R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
      R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
      R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
      R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
      R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid = " + R.str($.groomid))));
      $.gameinfo = R.copy($.db.fetch_array($.result));
      c.roomInstance = R.str($.gameinfo?.roominstance);
      if (R.bool(!R.bool(!R.bool($.gameinfo)))) {
        R.extract($, $.gameinfo);
      }
      $.arealist = R.copy(c.f.explode(",", R.at($.gameinfo, "arealist")));
      $.gamevars = R.copy(c.f.json_decode($.gamevars, true));
      $.noisevars = R.copy(c.f.json_decode($.noisevars, true));
      if (R.bool(!R.bool(!R.bool($.noisevars)))) {
        R.extract($, $.noisevars);
      }
      if (R.bool((R.bool((R.lookup($.gamevars, "sanmaact") != null)) && R.bool((R.lookup($.gamevars, "sanmadead") != null))))) {
        R.remove($.gamevars, "sanmaact");
      }
      return R.list([R.copy($.gamestate), R.copy($.gamevars)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("save_gameinfo", function rule_save_gameinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "lastupdate"), R.slot(c.globals, "lastupdate"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "winmode"), R.slot(c.globals, "winmode"));
      R.alias(R.slot($, "winner"), R.slot(c.globals, "winner"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "areawarn"), R.slot(c.globals, "areawarn"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "afktime"), R.slot(c.globals, "afktime"));
      R.alias(R.slot($, "optime"), R.slot(c.globals, "optime"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "combonum"), R.slot(c.globals, "combonum"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool((R.bool(!R.bool(($.gamenum != null))) || R.bool(!R.bool(($.gamestate != null)))))) {
        return null;
      }
      if (R.bool((R.cmp($.gamestate, 10) > 0))) {
        if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
          $.validnum = R.copy(($.alivenum = 0));
          $.result = R.copy($.db.query(("SELECT hp,clbpara FROM " + R.str($.tablepre) + "players WHERE type=0")));
          _loop5: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            $.para = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
            if (R.bool(!R.bool(!R.bool(R.lookup($.para, "ai_master"))))) {
              continue _loop5;
            }
            R.increment(R.slot($, "validnum"), 1, true);
            if (R.bool((R.cmp(R.at($.row, "hp"), 0) > 0))) {
              R.increment(R.slot($, "alivenum"), 1, true);
            }
          }
        } else {
          $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=0")));
          $.validnum = R.copy($.db.num_rows($.result));
          $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE hp>0 AND type=0")));
          $.alivenum = R.copy($.db.num_rows($.result));
        }
        $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE hp<=0 OR state>=10")));
        $.deathnum = R.copy($.db.num_rows($.result));
        if (R.bool(c.f.function_exists("ruleset_adjust_deathnum_hook"))) {
          $.ruleset_deathnum = R.copy(c.f.ruleset_adjust_deathnum_hook($.deathnum));
          if (R.bool(!R.eq($.ruleset_deathnum, null, true))) {
            $.deathnum = R.copy(c.f.max(0, c.f.intval($.ruleset_deathnum)));
          }
        }
      } else {
        $.validnum = R.copy(($.alivenum = R.copy(($.deathnum = 0))));
      }
      if (R.bool(!R.bool($.afktime))) {
        $.afktime = R.copy($.now);
      }
      if (R.bool(!R.bool($.optime))) {
        $.optime = R.copy($.now);
      }
      $.gameinfo = R.record();
      R.child(R.slot($, "gameinfo"), "gamenum").value = R.copy($.gamenum);
      R.child(R.slot($, "gameinfo"), "gamestate").value = R.copy($.gamestate);
      R.child(R.slot($, "gameinfo"), "starttime").value = R.copy($.starttime);
      R.child(R.slot($, "gameinfo"), "winmode").value = R.copy($.winmode);
      R.child(R.slot($, "gameinfo"), "winner").value = R.copy($.winner);
      R.child(R.slot($, "gameinfo"), "arealist").value = R.copy(c.f.implode(",", $.arealist));
      R.child(R.slot($, "gameinfo"), "areanum").value = R.copy($.areanum);
      R.child(R.slot($, "gameinfo"), "areatime").value = R.copy($.areatime);
      R.child(R.slot($, "gameinfo"), "areawarn").value = R.copy($.areawarn);
      R.child(R.slot($, "gameinfo"), "validnum").value = R.copy($.validnum);
      R.child(R.slot($, "gameinfo"), "alivenum").value = R.copy($.alivenum);
      R.child(R.slot($, "gameinfo"), "deathnum").value = R.copy($.deathnum);
      R.child(R.slot($, "gameinfo"), "afktime").value = R.copy($.afktime);
      R.child(R.slot($, "gameinfo"), "optime").value = R.copy($.optime);
      R.child(R.slot($, "gameinfo"), "weather").value = R.copy($.weather);
      if (R.bool(c.f.function_exists("title_search_room_update"))) {
        c.f.title_search_room_update();
      }
      R.child(R.slot($, "gameinfo"), "gamevars").value = R.copy(c.f.json_encode($.gamevars, c.constant("JSON_UNESCAPED_UNICODE")));
      R.child(R.slot($, "gameinfo"), "hack").value = R.copy($.hack);
      R.child(R.slot($, "gameinfo"), "combonum").value = R.copy($.combonum);
      $.db.array_update((R.str($.gtablepre) + "game"), $.gameinfo, ("groomid = " + R.str($.groomid)));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("save_combatinfo", function rule_save_combatinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
      R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
      R.alias(R.slot($, "noisevars"), R.slot(c.globals, "noisevars"));
      R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
      R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
      R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
      R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
      R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
      if (R.bool(!R.bool($.hdamage))) {
        $.hdamage = 0;
      }
      if (R.bool(!R.bool($.noisetime))) {
        $.noisetime = 0;
      }
      if (R.bool(!R.bool($.noisepls))) {
        $.noisepls = 0;
      }
      if (R.bool(!R.bool($.noiseid))) {
        $.noiseid = 0;
      }
      if (R.bool(!R.bool($.noiseid2))) {
        $.noiseid2 = 0;
      }
      if (R.bool(!R.bool($.noisemode))) {
        $.noisemode = "";
      }
      $.noisevars = R.record();
      R.child(R.slot($, "noisevars"), "noisetime").value = R.copy($.noisetime);
      R.child(R.slot($, "noisevars"), "noisepls").value = R.copy($.noisepls);
      R.child(R.slot($, "noisevars"), "noiseid").value = R.copy($.noiseid);
      R.child(R.slot($, "noisevars"), "noiseid2").value = R.copy($.noiseid2);
      R.child(R.slot($, "noisevars"), "noisemode").value = R.copy($.noisemode);
      $.noisevars = R.copy(c.f.json_encode($.noisevars, c.constant("JSON_UNESCAPED_UNICODE")));
      $.nginfo = R.record();
      const _loop6Source = R.list(["hdamage", "hplayer", "noisevars"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.nval = R.copy(_loop6Source[_loop6Key]);
        R.child(R.slot($, "nginfo"), $.nval).value = R.copy($[R.str($.nval)]);
      }
      $.db.array_update((R.str($.gtablepre) + "game"), $.nginfo, ("groomid = " + R.str($.groomid)));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("getchat", function rule_getchat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["last","team","limit"]);
    if (_args.length <= 1) $.team = "";
    if (_args.length <= 2) $.limit = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "chatlimit"), R.slot(c.globals, "chatlimit"));
      R.alias(R.slot($, "chatinfo"), R.slot(c.globals, "chatinfo"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      $.limit = R.copy((R.bool($.limit) ? $.limit : $.chatlimit));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "chat WHERE cid>'" + R.str($.last) + "' AND (type!='1' OR (type='1' AND recv='" + R.str($.team) + "')) ORDER BY cid desc LIMIT " + R.str($.limit))));
      $.chatdata = R.dict(["lastcid", R.copy($.last), "msg", R.record()]);
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.chatdata = R.dict(["lastcid", R.copy($.last), "msg", ""]);
        return $.chatdata;
      }
      $.tplsinfo = R.copy($.plsinfo);
      const _loop7Source = $.hplsinfo;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.hgroup = _loop7Key;
        $.hpls = R.copy(_loop7Source[_loop7Key]);
        R.modify(R.slot($, "tplsinfo"), "+", $.hpls);
      }
      _loop8: while (R.bool(($.chat = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.cmp(R.at($.chatdata, "lastcid"), R.at($.chat, "cid")) < 0))) {
          R.child(R.slot($, "chatdata"), "lastcid").value = R.copy(R.at($.chat, "cid"));
        }
        R.child(R.slot($, "chat"), "msg").value = R.copy(c.f.htmlspecialchars(R.at($.chat, "msg")));
        R.child(R.slot($, "chat"), "msg").value = emotes(c, R.at($.chat, "msg"));
        if (R.bool(R.eq(R.at($.chat, "type"), "0"))) {
          $.msg = (R.str((R.str(("【" + R.str(R.at($.chatinfo, R.at($.chat, "type"))) + "】" + R.str(R.at($.chat, "send")) + "：" + R.str(R.at($.chat, "msg")))) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("<br>"));
        } else if (R.bool(R.eq(R.at($.chat, "type"), "1"))) {
          $.msg = (R.str((R.str(("<span class=\"clan\">【" + R.str(R.at($.chatinfo, R.at($.chat, "type"))) + "】" + R.str(R.at($.chat, "send")) + "：" + R.str(R.at($.chat, "msg")))) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
        } else if (R.bool(R.eq(R.at($.chat, "type"), "2"))) {
          $.msg = (R.str((R.str(("<span class=\"lime\">【" + R.str(R.at($.chatinfo, R.at($.chat, "type"))) + "】" + R.str(R.at($.chat, "send")) + "：" + R.str(R.at($.chat, "msg")))) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
        } else if (R.bool(R.eq(R.at($.chat, "type"), "3"))) {
          if (R.bool(R.at($.chat, "msg"))) {
            $.msg = (R.str((R.str(("<span class=\"red\">【" + R.str(R.at($.tplsinfo, R.at($.chat, "recv"))) + "】" + R.str(R.at($.chat, "send")) + "：" + R.str(R.at($.chat, "msg")) + " ")) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
          } else {
            $.msg = (R.str((R.str(("<span class=\"red\">【" + R.str(R.at($.tplsinfo, R.at($.chat, "recv"))) + "】" + R.str(R.at($.chat, "send")) + " ⟪024309⟫ ")) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
          }
        } else if (R.bool(R.eq(R.at($.chat, "type"), "4"))) {
          $.msg = (R.str((R.str(("<span class=\"yellow\">【" + R.str(R.at($.chatinfo, R.at($.chat, "type"))) + "】" + R.str(R.at($.chat, "msg")))) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
        } else if (R.bool(R.eq(R.at($.chat, "type"), "5"))) {
          $.msg = (R.str((R.str(("<span class=\"yellow\">【" + R.str(R.at($.chatinfo, R.at($.chat, "type"))) + "】" + R.str(R.at($.chat, "msg")))) + R.str(c.f.date("\\(H:i:s\\)", R.at($.chat, "time"))))) + R.str("</span><br>"));
        }
        R.child(R.child(R.slot($, "chatdata"), "msg"), R.at($.chat, "cid")).value = R.copy($.msg);
      }
      return $.chatdata;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_emdata", function rule_get_emdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "emdata"), R.slot(c.globals, "emdata"));
      $.emdir = "img/emoticons/";
      $.emfiles = R.copy(c.f.glob((R.str($.emdir) + R.str("*.png"))));
      $.emdata = R.record();
      const _loop9Source = $.emfiles;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.emfile = R.copy(_loop9Source[_loop9Key]);
        $.name = R.copy(c.f.basename($.emfile, ".png"));
        R.child(R.slot($, "emdata")).value = ("<img loading='lazy' decoding='async' src='" + R.str($.emdir) + R.str($.name) + ".png' alt='" + R.str($.name) + "' onClick=\"insertEm('" + R.str($.name) + "')\">");
      }
      return $.emdata;
      return null;
    } finally { R.release($); }
  });
  c.declare("storyputchat", function rule_storyputchat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["time","type"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "syschatinfo"), R.slot(c.globals, "syschatinfo"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "rdown"), R.slot(c.globals, "rdown"));
      R.alias(R.slot($, "bdown"), R.slot(c.globals, "bdown"));
      R.alias(R.slot($, "ldown"), R.slot(c.globals, "ldown"));
      R.alias(R.slot($, "kdown"), R.slot(c.globals, "kdown"));
      if (R.bool(!R.bool($.time))) {
        $.time = R.copy($.now);
      }
      if (R.bool(R.eq($.type, "areawarn"))) {
        if (R.bool(R.eq($.gamestate, 20))) {
          $.type = "areawarn20";
        } else {
          $.type = "areawarn40";
        }
      } else if (R.bool(R.eq($.type, "areaadd"))) {
        if (R.bool(R.eq($.gamestate, 20))) {
          $.type = "areaadd20";
        } else {
          $.type = "areaadd40";
        }
      }
      $.msgs = R.record();
      $.chat = R.copy(R.at($.syschatinfo, $.type));
      $.list = R.dict(["r", 0, "b", 0, "l", 0, "k", 0]);
      if (R.bool($.rdown)) {
        R.child(R.slot($, "list"), "r").value = 1;
      }
      if (R.bool($.bdown)) {
        R.child(R.slot($, "list"), "b").value = 1;
      }
      if (R.bool($.ldown)) {
        R.child(R.slot($, "list"), "l").value = 1;
      }
      if (R.bool($.kdown)) {
        R.child(R.slot($, "list"), "k").value = 1;
      }
      const _loop10Source = $.chat;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.val = R.copy(_loop10Source[_loop10Key]);
        $.judge = R.copy(R.at($.val, 0));
        $.flag = true;
        _loop11: for (($.i = 0); R.bool(((R.cmp($.i, c.f.strlen($.judge)) < 0))); R.modify(R.slot($, "i"), "+", 2)) {
          c.tick();
          $.judge0 = R.copy(c.f.substr($.judge, $.i, 1));
          $.judge1 = R.copy(c.f.substr($.judge, R.add($.i, 1), 1));
          if (R.bool(!R.eq(R.at($.list, $.judge0), $.judge1))) {
            $.flag = false;
            break _loop11;
          }
        }
        if (R.bool($.flag)) {
          R.child(R.slot($, "msgs")).value = R.copy($.val);
        }
      }
      if (R.bool(!R.bool(!R.bool($.msgs)))) {
        c.f.shuffle(R.slot($, "msgs"));
        $.msgs = R.copy(R.at($.msgs, 0));
        $.send = R.copy(R.at($.msgs, 1));
        $.msg = R.copy(R.at($.msgs, 2));
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('2','" + R.str($.time) + "','" + R.str($.send) + "','" + R.str($.msg) + "')"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("systemputchat", function rule_systemputchat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["time","type","msg"]);
    if (_args.length <= 2) $.msg = "";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool($.time))) {
        $.time = R.copy($.now);
      }
      if (R.bool((R.bool(R.eq($.type, "areaadd")) || R.bool(R.eq($.type, "areawarn"))))) {
        $.alist = R.copy($.msg);
        $.msg = "";
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        const _loop12Source = $.alist;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.ar = R.copy(_loop12Source[_loop12Key]);
          R.modify(R.slot($, "msg"), ".", (R.str(R.at($.plsinfo, $.ar)) + " "));
        }
        if (R.bool(R.eq($.type, "areaadd"))) {
          $.msg = (R.str("⟪024310⟫") + R.str($.msg));
        } else if (R.bool(R.eq($.type, "areawarn"))) {
          $.msg = (R.str("⟪024311⟫") + R.str($.msg));
        }
      } else if (R.bool(R.eq($.type, "combo"))) {
        $.msg = "⟪024312⟫";
      } else if (R.bool(R.eq($.type, "comboupdate"))) {
        $.msg = (R.str((R.str("⟪024313⟫") + R.str($.msg))) + R.str("⟪022846⟫"));
      } else if (R.bool(R.eq($.type, "duel"))) {
        $.msg = "⟪024314⟫";
      } else if (R.bool(R.eq($.type, "newgame"))) {
        $.msg = "⟪024315⟫";
      } else if (R.bool(R.eq($.type, "gameover"))) {
        $.msg = "⟪024316⟫";
      }
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('5','" + R.str($.time) + "','','" + R.str($.msg) + "')"));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("getmicrotime", function rule_getmicrotime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    ((_items13) => {
      $.usec = R.copy(R.at(_items13, 0));
      $.sec = R.copy(R.at(_items13, 1));
      return _items13;
    })(R.copy(c.f.explode(" ", c.f.microtime())));
    return R.add(R.num($.usec), R.num($.sec));
    return null;
  });
  c.declare("putmicrotime", function rule_putmicrotime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["t_s","t_e","file","info"]);
    $.mtime = (R.num((R.num($.t_e) - R.num($.t_s))) * R.num(1000));
    c.f.writeover((R.str($.file) + R.str(".txt")), (R.str($.info) + " ⟪024317⟫" + R.str($.mtime) + " ⟪018130⟫ \n"), "ab");
    return null;
  });
  c.declare("update_db_player_structure", function rule_update_db_player_structure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type"]);
    if (_args.length <= 0) $.type = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      $.db_player_structure = R.copy(($.db_player_structure_types = R.copy(($.tpldata = R.record()))));
      $.dps_need_update = 0;
      $.dps_file = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/bak/db_player_structure.config.php"));
      $.sql_file = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/sql/players.sql"));
      if (R.bool((R.bool(!R.bool(c.f.file_exists($.dps_file))) || R.bool((R.cmp(c.f.filemtime($.sql_file), c.f.filemtime($.dps_file)) > 0))))) {
        $.dps_need_update = 1;
      }
      if (R.bool($.dps_need_update)) {
        $.sql = R.copy(c.f.file_get_contents($.sql_file));
        $.sql = R.copy(c.f.str_replace("\r", "\n", c.f.str_replace(" bra_", (R.str((R.str(" ") + R.str($.gtablepre))) + R.str("tmp_")), $.sql)));
        $.db.queries($.sql);
        $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "tmp_players")));
        _loop14: while (R.bool(($.sttdata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.alias(R.slot($, R.str(R.at($.sttdata, "Field"))), R.slot(c.globals, R.str(R.at($.sttdata, "Field"))));
          R.child(R.slot($, "db_player_structure")).value = R.copy(R.at($.sttdata, "Field"));
          R.child(R.slot($, "db_player_structure_types"), R.at($.sttdata, "Field")).value = R.copy(R.at($.sttdata, "Type"));
        }
        $.dps_cont = R.copy(c.f.str_replace("?>", "", c.f.str_replace("<?", "<?php", $.checkstr)));
        R.modify(R.slot($, "dps_cont"), ".", (R.str((R.str((R.str((R.str((R.str("$db_player_structure = ") + R.str(c.f.var_export($.db_player_structure, 1)))) + R.str(";\r\n"))) + R.str("$db_player_structure_types = "))) + R.str(c.f.var_export($.db_player_structure_types, 1)))) + R.str(";\r\n?>")));
        c.f.writeover($.dps_file, $.dps_cont);
        c.f.chmod($.dps_file, 511);
      } else {
        c.include($.dps_file, $, false, false);
      }
      return (R.bool($.type) ? $.db_player_structure_types : $.db_player_structure);
      return null;
    } finally { R.release($); }
  });
  c.declare("player_format_with_db_structure", function rule_player_format_with_db_structure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.ndata = R.record();
    $.db_player_structure = R.copy(c.f.update_db_player_structure());
    const _loop15Source = $.db_player_structure;
    _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
      c.tick();
      $.key = R.copy(_loop15Source[_loop15Key]);
      R.child(R.slot($, "ndata"), $.key).value = R.copy((R.bool((R.lookup($.data, $.key) != null)) ? (R.bool(c.f.is_array(R.at($.data, $.key))) ? c.f.json_encode(R.at($.data, $.key), c.constant("JSON_UNESCAPED_UNICODE")) : R.at($.data, $.key)) : ""));
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
    c.f.reload_equip_items(R.slot($, "ndata"));
    return $.ndata;
    return null;
  });
  c.declare("player_save", function rule_player_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.ndata = R.record();
      if (R.bool((R.lookup($.data, "pid") != null))) {
        $.pid = R.copy(R.at($.data, "pid"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_misc_achievement_rev(R.slot($, "data"));
        $.ndata = R.copy(c.f.player_format_with_db_structure($.data));
        R.remove($, "data");
        $.db.array_update((R.str($.tablepre) + "players"), $.ndata, ("pid='" + R.str($.pid) + "'"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_nameinfo_desc", function rule_parse_nameinfo_desc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["info","subinfo","short","tiptype","itmpara","itmk"]);
    if (_args.length <= 1) $.subinfo = "";
    if (_args.length <= 2) $.short = "";
    if (_args.length <= 3) $.tiptype = "";
    if (_args.length <= 4) $.itmpara = "";
    if (_args.length <= 5) $.itmk = "";
    try {
      R.alias(R.slot($, "tps_name"), R.slot(c.globals, "tps_name"));
      R.alias(R.slot($, "tps_names"), R.slot(c.globals, "tps_names"));
      R.alias(R.slot($, "tps_name_lore"), R.slot(c.globals, "tps_name_lore"));
      R.alias(R.slot($, "noitm"), R.slot(c.globals, "noitm"));
      R.alias(R.slot($, "horizon"), R.slot(c.globals, "horizon"));
      if (R.bool(!R.bool($.info))) {
        return $.noitm;
      }
      $.ttypes = R.copy((R.bool($.tiptype) ? $.tiptype : "tooltip"));
      $.info_f = R.copy(($.info_tp = ""));
      if (R.bool((R.bool(!R.bool((R.lookup($.tps_name, $.info) != null))) && R.bool(!R.bool((R.lookup($.tps_names, $.info) != null)))))) {
        $.tinfo = R.copy(c.objects.tooltip($.info, true));
      } else {
        $.tinfo = R.copy($.info);
      }
      if (R.bool((R.bool((R.bool((R.lookup($.tps_name, $.tinfo) != null)) && R.bool(!R.bool(c.f.is_array(R.at($.tps_name, $.tinfo)))))) && R.bool((R.lookup($.tps_names, R.at($.tps_name, $.tinfo)) != null))))) {
        $.ts = R.copy(R.at($.tps_names, R.at($.tps_name, $.tinfo)));
        $.info_f = R.copy((R.bool((R.lookup($.ts, "class") != null)) ? R.at($.ts, "class") : ""));
        $.info_tp = R.copy((R.bool((R.lookup($.ts, "title") != null)) ? R.at($.ts, "title") : ""));
      } else if (R.bool((R.lookup($.tps_name, $.tinfo) != null))) {
        $.tip = R.copy(R.at($.tps_name, $.tinfo));
        $.kind = R.copy((R.bool($.itmk) ? c.f.substr($.itmk, 0, (R.bool(R.eq(R.at($.itmk, 0), "D", true)) ? 2 : 1)) : ""));
        if (R.bool((R.bool(!R.bool(R.lookup($.tip, "set_kinds"))) || R.bool((R.bool(R.eq($.info, $.tinfo, true)) && R.bool((R.bool(!R.bool($.kind)) || R.bool(c.f.in_array($.kind, R.at($.tip, "set_kinds"), true))))))))) {
          $.info_f = R.copy((R.lookup($.tip, "class", true) ?? ""));
          $.info_tp = R.copy((R.lookup($.tip, "title", true) ?? ""));
        }
      }
      if (R.bool((R.bool(R.eq($.subinfo, 1)) && R.bool((R.lookup($.tps_name_lore, $.tinfo) != null))))) {
        if (R.bool(!R.bool(!R.bool($.info_tp)))) {
          R.modify(R.slot($, "info_tp"), ".", "\r");
        }
        R.modify(R.slot($, "info_tp"), ".", R.at(R.at($.tps_name_lore, $.tinfo), "title"));
      }
      if (R.bool(!R.bool(!R.bool($.itmpara)))) {
        if (R.bool(!R.bool(c.f.function_exists("parse_itmpara_tooltip")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itmpara_tooltip.func.php")), $, true, false);
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/itmpara_tooltip.php")), $, true, false);
        }
        $.tooltip_content = R.copy(c.f.parse_itmpara_tooltip($.itmpara, $.itmk));
        if (R.bool(!R.bool(!R.bool($.tooltip_content)))) {
          if (R.bool(!R.bool(!R.bool($.info_tp)))) {
            R.modify(R.slot($, "info_tp"), ".", "\r");
          }
          R.modify(R.slot($, "info_tp"), ".", $.tooltip_content);
        }
      }
      if (R.bool(!R.bool(!R.bool($.info_f)))) {
        $.info_f = ("class=\"" + R.str($.info_f) + "\"");
      }
      if ($.itmk === "WP") {
        if (c.objects.has($.info, "club")) $.info_tp += ($.info_tp ? "\r" : "") + "⟪026055⟫";
        if (c.objects.has($.info, "fist")) $.info_tp += ($.info_tp ? "\r" : "") + "⟪026054⟫";
      }
      if (R.bool(!R.bool(!R.bool($.info_tp)))) {
        $.escaped_tp = R.copy(c.f.htmlspecialchars($.info_tp, R.arithmetic(c.constant("ENT_QUOTES"), "|", c.constant("ENT_HTML5")), "UTF-8"));
        $.info_tp = (R.str($.ttypes) + "=\"" + R.str($.escaped_tp) + "\"");
      }
      $.info = ("<span " + R.str($.info_f) + " " + R.str($.info_tp) + ">" + R.str($.info) + "</span>");
      return $.info;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_kinfo_desc", function rule_parse_kinfo_desc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["info","subinfo","short","tiptype"]);
    if (_args.length <= 1) $.subinfo = "";
    if (_args.length <= 2) $.short = "";
    if (_args.length <= 3) $.tiptype = "";
    try {
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      if ($.info==="ticket") return event("ticketKind");
      R.alias(R.slot($, "tps_ik"), R.slot(c.globals, "tps_ik"));
      R.alias(R.slot($, "noitm"), R.slot(c.globals, "noitm"));
      if (R.bool(!R.bool($.info))) {
        return $.noitm;
      }
      $.ttypes = R.copy((R.bool($.tiptype) ? $.tiptype : "tooltip"));
      const _loop16Source = $.iteminfo;
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.info_key = _loop16Key;
        $.info_value = R.copy(_loop16Source[_loop16Key]);
        if (R.bool(R.eq(c.f.strpos($.info, $.info_key), 0, true))) {
          $.v_info = R.copy($.info_key);
          break _loop16;
        }
      }
      if (R.bool(!R.bool((R.lookup($.tps_ik, $.info) != null)))) {
        $.info = R.copy($.v_info);
      }
      $.info_f = R.copy((R.bool((R.lookup(R.lookup($.tps_ik, $.info, true), "class") != null)) ? R.at(R.at($.tps_ik, $.info), "class") : ""));
      $.info_tp = R.copy((R.bool((R.lookup(R.lookup($.tps_ik, $.info, true), "title") != null)) ? R.at(R.at($.tps_ik, $.info), "title") : ""));
      if (R.bool(R.eq($.info, "WJ"))) {
        R.modify(R.slot($, "info_tp"), ".", "⟪024318⟫");
      } else if (R.bool(!R.bool(!R.bool($.subinfo)))) {
        if (R.bool(!R.bool(!R.bool($.info_tp)))) {
          R.modify(R.slot($, "info_tp"), ".", "\r");
        }
        if (R.bool(!R.bool(c.f.is_array($.subinfo)))) {
          $.subinfo = R.copy(c.f.get_itmsk_array($.subinfo));
        }
        if (R.bool((R.bool((R.bool(R.eq($.info, "WG")) || R.bool(R.eq($.info, "WGK")))) || R.bool(R.eq($.info, "WDG"))))) {
          if (R.bool((R.bool(c.f.in_array("e", $.subinfo)) || R.bool(c.f.in_array("w", $.subinfo))))) {
            R.modify(R.slot($, "info_tp"), ".", "⟪024319⟫");
          } else if (R.bool((R.bool(c.f.in_array("u", $.subinfo)) || R.bool(c.f.in_array("i", $.subinfo))))) {
            R.modify(R.slot($, "info_tp"), ".", "⟪024320⟫");
          } else if (R.bool(c.f.in_array("r", $.subinfo))) {
            R.modify(R.slot($, "info_tp"), ".", "⟪024321⟫");
          }
        }
      } else {
        if (R.bool((R.bool((R.bool(R.eq($.info, "WG")) || R.bool(R.eq($.info, "WGK")))) || R.bool(R.eq($.info, "WDG"))))) {
          R.modify(R.slot($, "info_tp"), ".", "⟪024322⟫");
        }
      }
      if (R.bool(!R.bool(!R.bool($.info_f)))) {
        $.info_f = ("class=\"" + R.str($.info_f) + "\"");
      }
      if (R.bool(!R.bool(!R.bool($.info_tp)))) {
        $.info_tp = (R.str($.ttypes) + "=\"" + R.str($.info_tp) + "\"");
      }
      if (R.bool(!R.bool((R.lookup($.iteminfo, $.info) != null)))) {
        $.info = R.copy($.v_info);
      }
      return ("<span " + R.str($.info_tp) + " " + R.str($.info_f) + ">" + R.str(R.at($.iteminfo, $.info)) + "</span>");
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_skinfo_desc", function rule_parse_skinfo_desc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["info","subinfo","short","tiptype"]);
    if (_args.length <= 1) $.subinfo = "";
    if (_args.length <= 2) $.short = "";
    if (_args.length <= 3) $.tiptype = "";
    try {
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "tps_isk"), R.slot(c.globals, "tps_isk"));
      R.alias(R.slot($, "nospk"), R.slot(c.globals, "nospk"));
      $.ret = R.copy($.nospk);
      if (R.bool(!R.bool($.info))) {
        return $.ret;
      }
      $.ttypes = R.copy((R.bool($.tiptype) ? $.tiptype : "tooltip"));
      $.short_nums = 4;
      if (R.bool(R.eq($.subinfo, "VS"))) {
        if (R.bool((R.bool(!R.bool(!R.bool($.info))) && R.bool((R.lookup($.cskills, $.info) != null))))) {
          $.sk = R.copy(R.at($.cskills, $.info));
          $.sknm = R.copy(R.at(R.at($.cskills, $.info), "name"));
          $.ret = ("<span " + R.str($.ttypes) + "=\"⟪024323⟫" + R.str($.sknm) + "」\">⟪024324⟫</span>");
        }
        return $.ret;
      } else {
        if (R.bool(!R.bool(c.f.is_array($.info)))) {
          $.info = R.copy(c.f.get_itmsk_array($.info));
        }
        $.sk_max = R.copy(c.f.count($.info));
        $.sk_nums = 0;
        $.sk_info = "";
        $.sk_tp = "";
        if (R.bool(c.f.in_array("x", $.info))) {
          $.xflag = 1;
        }
        const _loop17Source = $.info;
        _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
          c.tick();
          $.sk = R.copy(_loop17Source[_loop17Key]);
          $.csk = R.copy(R.at($.itemspkinfo, $.sk));
          if (R.bool(R.eq($.csk, "<:DUMMY:>"))) {
            continue _loop17;
          }
          if (R.bool((R.cmp($.sk_nums, 0) > 0))) {
            R.modify(R.slot($, "sk_info"), ".", "+");
          }
          if (R.bool((R.lookup(R.lookup($.tps_isk, $.sk, true), "class") != null))) {
            $.csk = (R.str((R.str((R.str((R.str("<span class=\"") + R.str(R.at(R.at($.tps_isk, $.sk), "class")))) + R.str("\">"))) + R.str($.csk))) + R.str("</span>"));
          }
          R.modify(R.slot($, "sk_info"), ".", $.csk);
          if (R.bool((R.lookup(R.lookup($.tps_isk, $.sk, true), "title") != null))) {
            if (R.bool((R.cmp($.sk_max, 1) > 0))) {
              if (R.bool((R.bool(!R.bool(!R.bool($.xflag))) && R.bool((R.lookup(R.lookup($.tps_isk, $.sk, true), "x-title") != null))))) {
                R.modify(R.slot($, "sk_tp"), ".", R.at(R.at($.tps_isk, $.sk), "x-title"));
              } else {
                R.modify(R.slot($, "sk_tp"), ".", (R.str(("【" + R.str(R.at($.itemspkinfo, $.sk)) + "】: ")) + R.str(R.at(R.at($.tps_isk, $.sk), "title"))));
              }
              if (R.bool((R.cmp($.sk_nums, (R.num($.sk_max) - R.num(1))) < 0))) {
                R.modify(R.slot($, "sk_tp"), ".", "\r");
              }
            } else {
              $.sk_tp = R.copy((R.bool((R.bool(!R.bool(!R.bool($.xflag))) && R.bool((R.lookup(R.lookup($.tps_isk, $.sk, true), "x-title") != null)))) ? R.at(R.at($.tps_isk, $.sk), "x-title") : R.at(R.at($.tps_isk, $.sk), "title")));
            }
          }
          R.increment(R.slot($, "sk_nums"), 1, true);
        }
        if (R.bool(!R.bool(!R.bool($.sk_info)))) {
          $.ret = R.copy($.sk_info);
        }
        if (R.bool((R.bool((R.cmp($.sk_max, $.short_nums) > 0)) && R.bool($.short)))) {
          $.ret = (R.str((R.str(R.at($.itemspkinfo, R.at($.info, 0))) + R.str("+...+"))) + R.str(R.at($.itemspkinfo, c.f.end($.info))));
        }
        if (R.bool(!R.bool(!R.bool($.sk_tp)))) {
          $.ret = ("<span " + R.str($.ttypes) + "=\"" + R.str($.sk_tp) + "\">" + R.str($.ret) + "</span>");
        }
      }
      return $.ret;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_itmname_words", function rule_parse_itmname_words(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name_value","elli","width","end"]);
    if (_args.length <= 1) $.elli = 0;
    if (_args.length <= 2) $.width = 20;
    if (_args.length <= 3) $.end = 1;
    if (R.bool(!R.bool($.elli))) {
      return $.name_value;
    }
    if (R.bool((R.cmp($.width, 6) <= 0))) {
      $.width = 6;
    }
    $.ilen = R.copy(c.f.mb_strlen($.name_value));
    $.slen = 0;
    _loop18: for (($.i = 0); R.bool(((R.cmp($.i, $.ilen) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.c = R.copy(c.f.mb_substr($.name_value, $.i, 1));
      if (R.bool((R.cmp(c.f.strlen($.c), c.f.mb_strlen($.c)) > 0))) {
        R.modify(R.slot($, "slen"), "+", 1.8);
      } else {
        R.modify(R.slot($, "slen"), "+", 1);
      }
      if (R.bool((R.cmp($.slen, $.width) >= 0))) {
        break _loop18;
      }
    }
    if (R.bool(R.eq($.i, $.ilen))) {
      return $.name_value;
    } else {
      return c.f.middle_abbr($.name_value, (R.num($.i) - R.num(1)), $.end);
    }
    return null;
  });
  c.declare("get_itmsk_array", function rule_get_itmsk_array(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk_value"]);
    try {
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      $.ret = R.record();
      $.i = 0;
      _loop19: while (R.bool((R.cmp($.i, c.f.strlen($.sk_value)) < 0))) {
        c.tick();
        $.sub = R.copy(c.f.mb_substr($.sk_value, $.i, 1, "utf-8"));
        R.increment(R.slot($, "i"), 1, true);
        if (R.bool((R.bool(!R.bool(!R.bool($.sub))) && R.bool(c.f.array_key_exists($.sub, $.itemspkinfo))))) {
          c.f.array_push(R.slot($, "ret"), $.sub);
        }
      }
      return $.ret;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_itmsk_strlen", function rule_get_itmsk_strlen(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk_value","max_length"]);
    if (_args.length <= 1) $.max_length = 30;
    try {
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      $.ret = "";
      $.sk_count = 0;
      const _loop20Source = $.sk_value;
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.sk = R.copy(_loop20Source[_loop20Key]);
        if (R.bool(c.f.array_key_exists($.sk, $.itemspkinfo))) {
          R.modify(R.slot($, "ret"), ".", $.sk);
          R.modify(R.slot($, "sk_count"), "+", c.f.strlen($.sk));
        }
        if (R.bool((R.cmp($.sk_count, $.max_length) >= 0))) {
          break _loop20;
        }
      }
      return $.ret;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_clbpara", function rule_get_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    if (R.bool(!R.bool($.para))) {
      $.para = R.record();
    }
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      return c.f.json_decode($.para, true);
    } else {
      return $.para;
    }
    return null;
  });
  c.declare("get_single_clbpara", function rule_get_single_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_clbpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      return R.at($.para, $.key);
    }
    return null;
    return null;
  });
  c.declare("del_single_clbpara", function rule_del_single_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_clbpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      R.remove($.para, $.key);
    }
    return $.para;
    return null;
  });
  c.declare("set_clbpara", function rule_set_clbpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key","value"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_clbpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      R.child(R.slot($, "para"), $.key).value = R.copy($.value);
    }
    return $.para;
    return null;
  });
  c.declare("get_itmpara", function rule_get_itmpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    $.debug = "get_itmpara debug:\n";
    R.modify(R.slot($, "debug"), ".", (R.str((R.str("Input type: ") + R.str(c.f.gettype($.para)))) + R.str("\n")));
    R.modify(R.slot($, "debug"), ".", (R.str((R.str("Input value: ") + R.str((R.bool(c.f.is_string($.para)) ? $.para : (R.bool(c.f.is_array($.para)) ? c.f.json_encode($.para) : c.f.gettype($.para)))))) + R.str("\n")));
    if (R.bool((R.bool(!R.bool($.para)) && R.bool(!R.bool(c.f.is_array($.para)))))) {
      R.modify(R.slot($, "debug"), ".", "Empty input (not array), returning empty array\n");
      return R.record();
    }
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      if (R.bool(c.f.is_string($.para))) {
        R.modify(R.slot($, "debug"), ".", "Processing string input\n");
        $.para = R.copy(c.f.trim($.para));
        R.modify(R.slot($, "debug"), ".", (R.str((R.str("After trim: ") + R.str($.para))) + R.str("\n")));
        if (R.bool((R.bool((R.bool(R.eq(c.f.substr($.para, 0, 1), "{")) && R.bool(R.eq(c.f.substr($.para, (-R.num(1))), "}")))) || R.bool((R.bool(R.eq(c.f.substr($.para, 0, 1), "[")) && R.bool(R.eq(c.f.substr($.para, (-R.num(1))), "]"))))))) {
          R.modify(R.slot($, "debug"), ".", "Detected JSON format\n");
          $.result = R.copy(c.f.json_decode($.para, true));
          $.error = R.copy(c.f.json_last_error());
          R.modify(R.slot($, "debug"), ".", (R.str((R.str("JSON decode attempt: ") + R.str((R.bool(R.eq($.error, c.constant("JSON_ERROR_NONE"), true)) ? "success" : "failed")))) + R.str("\n")));
          if (R.bool((R.bool(!R.eq($.result, null, true)) && R.bool(R.eq($.error, c.constant("JSON_ERROR_NONE"), true))))) {
            R.modify(R.slot($, "debug"), ".", "JSON parsing successful\n");
            return $.result;
          } else {
            R.modify(R.slot($, "debug"), ".", (R.str((R.str("JSON parsing failed: ") + R.str(c.f.json_last_error_msg()))) + R.str("\n")));
            R.modify(R.slot($, "debug"), ".", "Returning empty array\n");
            return R.record();
          }
        } else {
          R.modify(R.slot($, "debug"), ".", "Not a JSON string, returning as is\n");
          return $.para;
        }
      } else {
        R.modify(R.slot($, "debug"), ".", "Not a string or array, returning empty array\n");
        return R.record();
      }
    } else {
      R.modify(R.slot($, "debug"), ".", "Already an array, returning as is\n");
      return $.para;
    }
    return null;
  });
  c.declare("get_single_itmpara", function rule_get_single_itmpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_itmpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      return R.at($.para, $.key);
    }
    return null;
    return null;
  });
  c.declare("del_single_itmpara", function rule_del_single_itmpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_itmpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      R.remove($.para, $.key);
    }
    return $.para;
    return null;
  });
  c.declare("set_itmpara", function rule_set_itmpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","key","value"]);
    if (R.bool(!R.bool(c.f.is_array($.para)))) {
      $.para = R.copy(c.f.get_itmpara($.para));
    }
    if (R.bool((R.lookup($.para, $.key) != null))) {
      R.child(R.slot($, "para"), $.key).value = R.copy($.value);
    }
    return $.para;
    return null;
  });
  c.declare("generate_ndnumbers", function rule_generate_ndnumbers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["min","max","count"]);
    if (_args.length <= 2) $.count = 10;
    $.numbers = R.record();
    $.mu = R.arithmetic(R.add($.min, $.max), "/", 2);
    $.sigma = R.arithmetic((R.num($.max) - R.num($.min)), "/", 6);
    _loop21: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.u1 = R.arithmetic(c.f.rand(), "/", c.f.getrandmax());
      $.u2 = R.arithmetic(c.f.rand(), "/", c.f.getrandmax());
      $.z = (R.num(c.f.sqrt((R.num((-R.num(2))) * R.num(c.f.log($.u1))))) * R.num(c.f.cos((R.num((R.num(2) * R.num(c.f.pi()))) * R.num($.u2)))));
      $.x = R.add($.mu, (R.num($.sigma) * R.num($.z)));
      if (R.bool((R.bool((R.cmp($.x, $.min) < 0)) || R.bool((R.cmp($.x, $.max) > 0))))) {
        R.increment(R.slot($, "i"), -1, true);
        continue _loop21;
      }
      R.child(R.slot($, "numbers")).value = R.copy(c.f.ceil($.x));
    }
    return $.numbers;
    return null;
  });
  c.declare("full_combination", function rule_full_combination(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","min"]);
    $.r = R.record();
    $.n = R.copy(c.f.count($.a));
    if (R.bool((R.cmp($.n, $.min) >= 0))) {
      _loop22: for (($.i = R.copy($.min)); R.bool(((R.cmp($.i, $.n) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.r = R.copy(c.f.array_merge($.r, c.f.combination($.a, $.i)));
      }
    }
    return $.r;
    return null;
  });
  c.declare("combination", function rule_combination(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","m"]);
    $.r = R.record();
    $.n = R.copy(c.f.count($.a));
    if (R.bool((R.bool((R.cmp($.m, 0) <= 0)) || R.bool((R.cmp($.m, $.n) > 0))))) {
      return $.r;
    }
    _loop23: for (($.i = 0); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.t = R.list([R.copy(R.at($.a, $.i))]);
      if (R.bool(R.eq($.m, 1))) {
        R.child(R.slot($, "r")).value = R.copy($.t);
      } else {
        $.b = R.copy(c.f.array_slice($.a, R.add($.i, 1)));
        $.c = R.copy(c.f.combination($.b, (R.num($.m) - R.num(1))));
        const _loop24Source = $.c;
        _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
          c.tick();
          $.v = R.copy(_loop24Source[_loop24Key]);
          R.child(R.slot($, "r")).value = R.copy(c.f.array_merge($.t, $.v));
        }
      }
    }
    return $.r;
    return null;
  });
  c.declare("mgzdecode", function rule_mgzdecode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return c.f.gzinflate(c.f.substr($.data, 10, (-R.num(8))));
    return null;
  });
  c.declare("gencode", function rule_gencode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    return c.f.base64_encode(c.f.gzencode(c.f.json_encode($.para)));
    return null;
  });
  c.declare("gdecode", function rule_gdecode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para","assoc"]);
    if (_args.length <= 1) $.assoc = false;
    $.assoc = R.copy((R.bool($.assoc) ? true : false));
    if (R.bool(!R.bool($.para))) {
      return R.record();
    } else {
      return c.f.json_decode(c.f.mgzdecode(c.f.base64_decode($.para)), $.assoc);
    }
    return null;
  });
  c.declare("middle_abbr", function rule_middle_abbr(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["str","len1","len2","elli"]);
    if (_args.length <= 2) $.len2 = 1;
    if (_args.length <= 3) $.elli = "...";
    $.str = R.str($.str);
    $.len1 = R.int($.len1);
    $.len2 = R.int($.len2);
    return (R.str((R.str(c.f.mb_substr($.str, 0, $.len1)) + R.str($.elli))) + R.str(c.f.mb_substr($.str, (-R.num($.len2)), $.len2)));
    return null;
  });
  c.declare("json_encode_comp", function rule_json_encode_comp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["par"]);
    if (R.bool((R.cmp(c.f.version_compare(c.constant("PHP_VERSION"), "5.4.0"), 0) >= 0))) {
      return c.f.json_encode($.par, c.constant("JSON_UNESCAPED_UNICODE"));
    } else {
      return c.f.urldecode(c.f.json_encode(c.f.url_encode($.par)));
    }
    return null;
  });
  c.declare("url_encode", function rule_url_encode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["str"]);
    if (R.bool(c.f.is_array($.str))) {
      const _loop25Source = $.str;
      _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
        c.tick();
        $.key = _loop25Key;
        $.value = R.copy(_loop25Source[_loop25Key]);
        R.child(R.slot($, "str"), c.f.urlencode($.key)).value = R.copy(c.f.url_encode($.value));
      }
    } else {
      $.str = R.copy(c.f.urlencode($.str));
    }
    return $.str;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(!R.bool(c.f.function_exists("mb_strlen")))) {
    c.declare("mb_strlen", function rule_mb_strlen(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["text","encode"]);
      if (_args.length <= 1) $.encode = "UTF-8";
      if (R.bool(R.eq($.encode, "UTF-8"))) {
        return c.f.preg_match_all("%(?:\n\t\t\t[\\x09\\x0A\\x0D\\x20-\\x7E]           # ASCII\n\t\t\t| [\\xC2-\\xDF][\\x80-\\xBF]            # non-overlong 2-byte\n\t\t\t|  \\xE0[\\xA0-\\xBF][\\x80-\\xBF]       # excluding overlongs\n\t\t\t| [\\xE1-\\xEC\\xEE\\xEF][\\x80-\\xBF]{2} # straight 3-byte\n\t\t\t|  \\xED[\\x80-\\x9F][\\x80-\\xBF]       # excluding surrogates\n\t\t\t|  \\xF0[\\x90-\\xBF][\\x80-\\xBF]{2}    # planes 1-3\n\t\t\t| [\\xF1-\\xF3][\\x80-\\xBF]{3}         # planes 4-15\n\t\t\t|  \\xF4[\\x80-\\x8F][\\x80-\\xBF]{2}    # plane 16\n\t\t\t)%xs", $.text, R.slot($, "out"));
      } else {
        return c.f.strlen($.text);
      }
      return null;
    });
  }
  if (R.bool(!R.bool(c.f.function_exists("mb_substr")))) {
    c.declare("mb_substr", function rule_mb_substr(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["str","start","len","encoding"]);
      if (_args.length <= 2) $.len = "";
      if (_args.length <= 3) $.encoding = "UTF-8";
      $.limit = R.copy(c.f.strlen($.str));
      _loop26: for (($.s = 0); R.bool(((R.cmp($.start, 0) > 0))); R.increment(R.slot($, "start"), -1, false)) {
        c.tick();
        if (R.bool((R.cmp($.s, $.limit) >= 0))) {
          break _loop26;
        }
        if (R.bool((R.cmp(R.at($.str, $.s), "") <= 0))) {
          R.increment(R.slot($, "s"), 1, false);
        } else {
          R.increment(R.slot($, "s"), 1, false);
          _loop27: while (R.bool((R.bool((R.cmp(R.at($.str, $.s), "\udc80") >= 0)) && R.bool((R.cmp(R.at($.str, $.s), "\udcbf") <= 0))))) {
            c.tick();
            R.increment(R.slot($, "s"), 1, false);
          }
        }
      }
      if (R.bool(R.eq($.len, ""))) {
        return c.f.substr($.str, $.s);
      } else {
        _loop28: for (($.e = R.copy($.s)); R.bool(((R.cmp($.len, 0) > 0))); R.increment(R.slot($, "len"), -1, false)) {
          c.tick();
          if (R.bool((R.cmp($.e, $.limit) >= 0))) {
            break _loop28;
          }
          if (R.bool((R.cmp(R.at($.str, $.e), "") <= 0))) {
            R.increment(R.slot($, "e"), 1, false);
          } else {
            R.increment(R.slot($, "e"), 1, false);
            _loop29: while (R.bool((R.bool((R.bool((R.cmp(R.at($.str, $.e), "\udc80") >= 0)) && R.bool((R.cmp(R.at($.str, $.e), "\udcbf") <= 0)))) && R.bool((R.cmp($.e, $.limit) < 0))))) {
              c.tick();
              R.increment(R.slot($, "e"), 1, false);
            }
          }
        }
      }
      return c.f.substr($.str, $.s, (R.num($.e) - R.num($.s)));
      return null;
    });
  }
  return 1;
}
