// BUFFALO · include/vnworld/vnmix.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("parse_queue_vnmix_info", function rule_parse_queue_vnmix_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["carr"]);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
    _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(!R.bool(!R.bool(R.lookup($.carr, (R.str("stf") + R.str($.i))))))) {
        $.snm = R.copy(R.at($.carr, (R.str("stf") + R.str($.i))));
        $.tooltipinfo = R.copy(c.f.get_item_place($.snm));
        if (R.bool(!R.bool(!R.bool($.tooltipinfo)))) {
          R.child(R.slot($, "carr"), (R.str("stf") + R.str($.i))).value = (R.str((R.str((R.str((R.str("<span tooltip=\"") + R.str($.tooltipinfo))) + R.str("\">"))) + R.str($.snm))) + R.str("</span>"));
        }
      }
    }
    R.child(R.slot($, "carr"), "itm_desc").value = R.copy(c.f.parse_nameinfo_desc(R.at($.carr, "itm"), "", "", "", (R.bool((R.lookup($.carr, "itmpara") != null)) ? R.at($.carr, "itmpara") : ""), R.at($.carr, "itmk")));
    R.child(R.slot($, "carr"), "itmk_desc").value = R.copy(c.f.parse_kinfo_desc(R.at($.carr, "itmk"), R.at($.carr, "itmsk")));
    R.child(R.slot($, "carr"), "result").value = (R.str((R.str((R.str((R.str(R.at($.carr, "itmk_desc")) + R.str("/"))) + R.str(R.at($.carr, "itme")))) + R.str("/"))) + R.str(R.at($.carr, "itms")));
    if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "itmsk"))))) {
      R.child(R.slot($, "carr"), "itmsk_desc").value = R.copy(c.f.parse_skinfo_desc(R.at($.carr, "itmsk"), R.at($.carr, "itmk")));
      R.modify(R.child(R.slot($, "carr"), "result"), ".", (R.str("/") + R.str(R.at($.carr, "itmsk_desc"))));
    }
    return $.carr;
    return null;
  });
  c.declare("get_queue_vnmix_list", function rule_get_queue_vnmix_list(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    if (_args.length <= 0) $.id = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(($.id != null))) {
        $.id = R.int($.id);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "vnmixitem WHERE iid=" + R.str($.id))));
        if (R.bool($.db.num_rows($.result))) {
          return $.db.fetch_array($.result);
        }
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "vnmixitem ")));
        if (R.bool($.db.num_rows($.result))) {
          _loop2: while (R.bool(($.t = R.copy($.db.fetch_array($.result, c.constant("MYSQLI_ASSOC")))))) {
            c.tick();
            R.child(R.slot($, "carr"), R.at($.t, "iid")).value = R.copy($.t);
            R.remove(R.at($.carr, R.at($.t, "iid")), "iid");
          }
          return $.carr;
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_exists_queue_vnmix", function rule_check_exists_queue_vnmix(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","name","gmflag"]);
    if (_args.length <= 2) $.gmflag = 0;
    $.varr = R.copy(c.f.get_queue_vnmix_list($.id));
    if (R.bool(!R.bool($.varr))) {
      return "<span class=\"red\">⟪024764⟫<br>";
    }
    if (R.bool((R.bool(!R.bool($.gmflag)) && R.bool(!R.eq($.name, R.at($.varr, "creator")))))) {
      "<span class=\"red\">⟪024765⟫<br>";
    }
    return $.varr;
    return null;
  });
  c.declare("check_post_queue_vmix", function rule_check_post_queue_vmix(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","gmflag"], [0]);
    if (_args.length <= 1) $.gmflag = 0;
    try {
      c.include(c.f.config("vnworld", $.gamecfg), $, false, false);
      $.snums = 0;
      _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool(R.lookup($.arr, (R.str("stf") + R.str($.i))))))) {
          $.flag = R.copy(c.f.check_post_queue_vitm(R.child(R.slot($, "arr"), (R.str("stf") + R.str($.i))), 1));
          if (R.bool($.flag)) {
            return $.flag;
          }
          R.increment(R.slot($, "snums"), 1, true);
        }
      }
      if (R.bool((R.bool((R.cmp($.snums, 2) < 0)) || R.bool((R.cmp($.snums, 5) > 0))))) {
        return "⟪024766⟫2-5⟪024767⟫<br>";
      }
      $.flag = R.copy(c.f.check_post_queue_vitm(R.child(R.slot($, "arr"), "itm")));
      if (R.bool($.flag)) {
        return $.flag;
      }
      $.flag = R.copy(c.f.check_post_queue_vitmk(R.child(R.slot($, "arr"), "itmk"), $.gmflag));
      if (R.bool($.flag)) {
        return $.flag;
      }
      $.flag = R.copy(c.f.check_post_queue_vitme(R.child(R.slot($, "arr"), "itme")));
      if (R.bool($.flag)) {
        return $.flag;
      }
      $.flag = R.copy(c.f.check_post_queue_vitms(R.child(R.slot($, "arr"), "itms")));
      if (R.bool($.flag)) {
        return $.flag;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.arr, "itmsk"))))) {
        $.tmp_sk = R.copy(c.f.get_itmsk_array(R.at($.arr, "itmsk")));
        if (R.bool((R.cmp(c.f.count($.tmp_sk), $.vnmix_max_sk) > 0))) {
          return ("⟪024768⟫" + R.str($.vnmix_max_sk) + "⟪006483⟫<br>");
        }
        const _loop4Source = $.tmp_sk;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.sk = R.copy(_loop4Source[_loop4Key]);
          $.flag = R.copy(c.f.check_post_queue_vitmsk($.sk, $.gmflag));
          if (R.bool($.flag)) {
            return $.flag;
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_post_queue_vitm", function rule_check_post_queue_vitm(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","stf"], [0]);
    if (_args.length <= 1) $.stf = 0;
    try {
      $.itm = R.copy(c.f.preg_replace("/[,\\#;\\p{Cc}]+|锋利的|电气|毒性|[\\r\\n]|-改|<|>|\\\"/u", "", $.itm));
      $.itm = R.copy(c.f.preg_replace("/^\\s+|\\s+$/m", "", $.itm));
      if (R.bool((R.bool(!R.bool($.stf)) && R.bool(!R.bool($.itm))))) {
        R.modify(R.slot($, "vlog"), ".", "<span class=\"red\">⟪024769⟫</span><br>");
        return $.vlog;
      }
      if (R.bool((R.cmp(c.f.mb_strlen($.itm, "utf-8"), 40) > 0))) {
        R.modify(R.slot($, "vlog"), ".", "<span class=\"red\">⟪024770⟫</span><br>");
        return $.vlog;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_post_queue_vitmk", function rule_check_post_queue_vitmk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmk","gmflag"], [0]);
    if (_args.length <= 1) $.gmflag = 0;
    try {
      c.include(c.f.config("vnworld", $.gamecfg), $, false, false);
      $.temp_vn_iteminfo = R.copy((R.bool($.gmflag) ? R.add($.vn_iteminfo, $.vn_gm_iteminfo) : $.vn_iteminfo));
      if (R.bool((R.bool(!R.bool(($.itmk != null))) || R.bool(!R.bool((R.lookup($.temp_vn_iteminfo, $.itmk) != null)))))) {
        $.vlog = "<span class=\"red\">⟪024771⟫</span><br>";
        return $.vlog;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_post_queue_vitme", function rule_check_post_queue_vitme(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itme"], [0]);
    try {
      if (R.bool((R.bool((R.cmp($.itme, 1) < 0)) || R.bool((R.cmp($.itme, 16777214) > 0))))) {
        $.vlog = "<span class=\"red\">⟪024772⟫1~16777214）⟪025703⟫</span><br>";
        return $.vlog;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_post_queue_vitms", function rule_check_post_queue_vitms(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itms"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.cmp($.itms, 0) < 0)) || R.bool((R.cmp($.itms, 65535) > 0))))) {
        $.vlog = "<span class=\"red\">⟪024773⟫0~65535）⟪025703⟫</span><br>";
        return $.vlog;
      }
      if (R.bool(R.eq($.itms, 0))) {
        $.itms = R.copy($.nosta);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_post_queue_vitmsk", function rule_check_post_queue_vitmsk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","gmflag"]);
    if (_args.length <= 1) $.gmflag = 0;
    c.include(c.f.config("vnworld", $.gamecfg), $, false, false);
    $.temp_vn_itemspkinfo = R.copy((R.bool($.gmflag) ? R.add($.vn_itemspkinfo, $.vn_gm_itemspkinfo) : $.vn_itemspkinfo));
    if (R.bool(!R.bool((R.lookup($.temp_vn_itemspkinfo, $.sk) != null)))) {
      $.vlog = ("<span class='red'>⟪024774⟫" + R.str($.sk) + "⟪025703⟫</span><br>");
      return $.vlog;
    }
    return null;
    return null;
  });
  c.declare("writeover_vn_mixilst", function rule_writeover_vn_mixilst(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["varr"]);
    if (_args.length <= 0) $.varr = R.record();
    try {
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.cache_file = R.copy(c.f.config("vnmixitem", $.gamecfg));
      if (R.bool(c.f.file_exists($.cache_file))) {
        c.include($.cache_file, $, false, false);
      } else {
        $.vn_mixinfo = R.record();
      }
      $.narr = R.record();
      R.child(R.slot($, "narr"), "class").value = R.copy((R.bool((R.lookup($.varr, "class") != null)) ? R.at($.varr, "class") : "item"));
      const _loop5Source = $.varr;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.key = _loop5Key;
        $.arr = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(!R.eq(c.f.strpos($.key, "stf"), false, true))) {
          $.id = R.copy(c.f.str_replace("stf", "", $.key));
          if (R.bool(!R.bool(!R.bool($.arr)))) {
            R.child(R.child(R.slot($, "narr"), "stuff"), $.id).value = R.copy($.arr);
          }
        } else if (R.bool(!R.eq(c.f.strpos($.key, "itm"), false, true))) {
          if (R.bool(R.eq($.key, "itm"))) {
            R.child(R.child(R.slot($, "narr"), "result"), 0).value = R.copy($.arr);
          }
          if (R.bool(R.eq($.key, "itmk"))) {
            R.child(R.child(R.slot($, "narr"), "result"), 1).value = R.copy($.arr);
          }
          if (R.bool(R.eq($.key, "itme"))) {
            R.child(R.child(R.slot($, "narr"), "result"), 2).value = R.copy($.arr);
          }
          if (R.bool(R.eq($.key, "itms"))) {
            R.child(R.child(R.slot($, "narr"), "result"), 3).value = R.copy($.arr);
          }
          if (R.bool(R.eq($.key, "itmsk"))) {
            R.child(R.child(R.slot($, "narr"), "result"), 4).value = R.copy($.arr);
          }
        } else {
          R.child(R.slot($, "narr"), $.key).value = R.copy($.arr);
        }
      }
      R.child(R.slot($, "narr"), "name").value = R.copy(R.at($.varr, "creator"));
      R.remove($.narr, "iid");
      R.remove($.narr, "creator");
      R.remove($.narr, "istatus");
      R.child(R.slot($, "vn_mixinfo")).value = R.copy($.narr);
      c.f.sort(R.slot($, "vn_mixinfo"));
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      $.cont = R.copy(c.f.str_replace("?>", "", c.f.str_replace("<?", "<?php", $.checkstr)));
      R.modify(R.slot($, "cont"), ".", (R.str((R.str("$vn_mixinfo = ") + R.str(c.f.var_export($.vn_mixinfo, 1)))) + R.str(";\r\n?>")));
      c.f.file_put_contents($.cache_file, $.cont, c.constant("LOCK_EX"));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("edit_vn_mixilst", function rule_edit_vn_mixilst(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["varr","t"]);
    try {
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.lock_file = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/bak/vnmix2.lock"));
      if (R.bool(c.f.file_exists($.lock_file))) {
        return "⟪024775⟫";
      } else {
        $.cache_file = R.copy(c.f.config("vnmixitem", $.gamecfg));
        if (R.bool(c.f.file_exists($.cache_file))) {
          c.f.writeover($.lock_file, " ");
          c.include($.cache_file, $, true, false);
          R.alias(R.slot($, "vn_mixinfo"), R.slot(c.globals, "vn_mixinfo"));
        } else {
          return "⟪024776⟫";
        }
      }
      if (R.bool((R.bool(R.eq($.varr, "del", true)) && R.bool((R.lookup($.vn_mixinfo, $.t) != null))))) {
        $.varr = R.copy(R.at($.vn_mixinfo, $.t));
        R.child(R.slot($, "varr"), "status").value = 0;
        R.remove($.vn_mixinfo, $.t);
      }
      c.f.sort(R.slot($, "vn_mixinfo"));
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      $.cont = R.copy(c.f.str_replace("?>", "", c.f.str_replace("<?", "<?php", $.checkstr)));
      R.modify(R.slot($, "cont"), ".", (R.str((R.str("$vn_mixinfo = ") + R.str(c.f.var_export($.vn_mixinfo, 1)))) + R.str(";\r\n?>")));
      c.f.file_put_contents($.cache_file, $.cont, c.constant("LOCK_EX"));
      c.f.unlink($.lock_file);
      return $.varr;
      return null;
    } finally { R.release($); }
  });
  c.declare("vn_adminlog", function rule_vn_adminlog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["op","an1","an2","an3"]);
    if (_args.length <= 1) $.an1 = "";
    if (_args.length <= 2) $.an2 = "";
    if (_args.length <= 3) $.an3 = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      $.alfile = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/adminlog.php"));
      if (R.bool($.op)) {
        $.aldata = (R.str($.now) + "," + R.str($.cuser) + "," + R.str($.op) + "," + R.str($.an1) + "," + R.str($.an2) + "," + R.str($.an3) + ",\n");
        c.f.writeover($.alfile, $.aldata, "ab+");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
