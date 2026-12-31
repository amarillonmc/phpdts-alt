import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revclubskills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("getclubskill", function rule_getclubskill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para"], [1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool((R.bool((R.lookup($.cskills, $.sk) != null)) && R.bool((R.bool(!R.bool(R.lookup($.para, "skill"))) || R.bool(!R.bool(c.f.in_array($.sk, R.at($.para, "skill"))))))))) {
        R.child(R.child(R.slot($, "para"), "skill")).value = R.copy($.sk);
        if (R.bool(c.f.function_exists("wheelchair_learned"))) {
          c.f.wheelchair_learned($.sk, R.slot($, "para"));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cskills, $.sk, true), "svars"))))) {
          const _loop1Source = R.at(R.at($.cskills, $.sk), "svars");
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.key = _loop1Key;
            $.var = R.copy(_loop1Source[_loop1Key]);
            R.child(R.child(R.child(R.slot($, "para"), "skillpara"), $.sk), $.key).value = R.copy($.var);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cskills, $.sk, true), "slast"))))) {
          const _loop2Source = R.at(R.at($.cskills, $.sk), "slast");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.ltkey = _loop2Key;
            $.lt = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(!R.eq($.ltkey, "lastturns"))) {
              R.child(R.child(R.slot($, "para"), "starttimes"), $.sk).value = R.copy($.now);
            }
            if (R.bool((R.bool(R.eq($.ltkey, "lasttimes")) || R.bool(R.eq($.ltkey, "lastturns"))))) {
              R.child(R.child(R.slot($, "para"), $.ltkey), $.sk).value = R.copy($.lt);
            }
          }
        }
        return 1;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("lostclubskill", function rule_lostclubskill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para"], [1]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "skill")))) && R.bool(c.f.in_array($.sk, R.at($.para, "skill")))))) {
        if (R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "lostevents") != null))) {
          const _loop3Source = R.at(R.at($.cskills, $.sk), "lostevents");
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.event = R.copy(_loop3Source[_loop3Key]);
            if (R.bool(R.eq(c.f.strpos($.event, "unactive_"), 0, true))) {
              $.uskid = R.copy(c.f.substr($.event, 9));
              c.f.set_skillpara($.uskid, "active", 0, R.slot($, "para"));
            } else if (R.bool(R.eq(c.f.strpos($.event, "setstarttimes_"), 0, true))) {
              $.uskid = R.copy(c.f.str_replace("setstarttimes_", "", $.event));
              c.f.set_starttimes($.uskid, R.slot($, "para"));
            }
          }
        }
        $.sk_key = R.copy(c.f.array_search($.sk, R.at($.para, "skill")));
        R.remove(R.at($.para, "skill"), $.sk_key);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "skillpara", true), $.sk))))) {
          R.remove(R.at($.para, "skillpara"), $.sk);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "starttimes", true), $.sk))))) {
          R.remove(R.at($.para, "starttimes"), $.sk);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "lasttimes", true), $.sk))))) {
          R.remove(R.at($.para, "lasttimes"), $.sk);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "lastturns", true), $.sk))))) {
          R.remove(R.at($.para, "lastturns"), $.sk);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("customtclubskill", function rule_customtclubskill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "clubskill"))))) {
        const _loop4Source = R.at($.data, "clubskill");
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.sk = R.copy(_loop4Source[_loop4Key]);
          c.f.getclubskill($.sk, R.child(R.slot($, "data"), "clbpara"));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "clubskillpara"))))) {
        const _loop5Source = R.at($.data, "clubskillpara");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.sk = _loop5Key;
          $.skpara = R.copy(_loop5Source[_loop5Key]);
          const _loop6Source = $.skpara;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.para_key = _loop6Key;
            $.para_value = R.copy(_loop6Source[_loop6Key]);
            R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), $.sk), $.para_key).value = R.copy($.para_value);
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("upgclbskills", function rule_upgclbskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","nums"]);
    if (_args.length <= 1) $.nums = 1;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
      $.flag = R.copy(c.f.check_can_upgclbskills($.sk, $.nums));
      if (R.bool(!R.bool($.flag))) {
        return null;
      }
      $.cskill = R.copy(R.at($.cskills, $.sk));
      $.clog = R.copy((R.bool((R.lookup($.cskill, "log") != null)) ? R.at($.cskill, "log") : "⟪023226⟫<br>"));
      if (R.bool((R.lookup($.cskill, "maxlvl") != null))) {
        $.now_clvl = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "lvl") != null)) ? R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "lvl") : 0));
        if (R.bool((R.cmp($.now_clvl, R.at($.cskill, "maxlvl")) >= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023227⟫<br>");
          return null;
        }
      }
      if (R.bool((R.lookup($.cskill, "cost") != null))) {
        $.cost = R.copy((R.bool(($.now_clvl != null)) ? R.at(R.at($.cskill, "cost"), $.now_clvl) : R.at($.cskill, "cost")));
        if (R.bool((R.cmp($.nums, 1) > 0))) {
          R.modify(R.slot($, "cost"), "*", $.nums);
        }
        if (R.bool((R.cmp($.cost, $.skillpoint) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019458⟫<br>");
          return null;
        }
        $.clog = R.copy(c.f.str_replace("[:cost:]", $.cost, $.clog));
      }
      if (R.bool((R.lookup($.cskill, "events") != null))) {
        const _loop7Source = R.at($.cskill, "events");
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.event = R.copy(_loop7Source[_loop7Key]);
          $.flag = R.copy(c.f.upgclbskills_events($.event, $.sk, R.slot($, "pdata"), $.nums));
          if (R.bool(!R.bool($.flag))) {
            break _loop7;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          return null;
        }
      }
      if (R.bool((R.lookup($.cskill, "status") != null))) {
        $.ceffect = R.copy((R.bool((R.lookup(R.lookup($.cskill, "effect", true), $.club) != null)) ? R.at(R.at($.cskill, "effect"), $.club) : R.at(R.at($.cskill, "effect"), 0)));
        $.c24_factor = R.copy((R.bool((R.bool(R.eq($.club, 24)) && R.bool(c.f.in_array($.sk, R.list(["s_hp", "s_ad"]))))) ? c.f.club24_allin_factor($.pdata) : 1));
        const _loop8Source = R.at($.cskill, "status");
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.snm = R.copy(_loop8Source[_loop8Key]);
          $.snm_key = R.copy(c.f.parse_skillrules($.snm, "", "clbpara"));
          R.alias(R.slot($, R.str($.snm_key)), R.slot(c.globals, R.str($.snm_key)));
          $.seffect = R.copy((R.bool(c.f.is_array(R.at($.ceffect, $.snm))) ? R.at(R.at($.ceffect, $.snm), $.now_clvl) : R.at($.ceffect, $.snm)));
          $.seffect = R.copy(c.f.parse_skilloperator($.seffect));
          $.so = R.copy((R.bool(c.f.is_array($.seffect)) ? R.at($.seffect, 0) : ""));
          $.svars = R.copy((R.bool(c.f.is_array($.seffect)) ? R.at($.seffect, 1) : $.seffect));
          if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(c.f.in_array($.sk, R.list(["s_hp", "s_ad"])))))) {
            $.svars = R.int(c.f.round((R.num($.svars) * R.num($.c24_factor))));
          }
          c.applySkillEffect($, $.snm_key, $.so, $.svars, $.nums);
          $.clog = R.copy(c.f.str_replace(("[:" + R.str($.snm) + ":]"), (R.num($.svars) * R.num($.nums)), $.clog));
        }
        if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(R.eq($.sk, "s_hp"))))) {
          $.mhp = R.copy(c.f.max(1, R.at($.pdata, "mhp")));
          R.child(R.slot($, "pdata"), "mhp").value = R.copy($.mhp);
          R.child(R.slot($, "pdata"), "hp").value = R.copy(c.f.max(1, c.f.min($.mhp, R.at($.pdata, "hp"))));
        }
        if (R.bool((R.bool(R.eq($.club, 24)) && R.bool(R.eq($.sk, "s_ad"))))) {
          R.child(R.slot($, "pdata"), "att").value = R.copy(c.f.max(0, R.at($.pdata, "att")));
          R.child(R.slot($, "pdata"), "def").value = R.copy(c.f.max(0, R.at($.pdata, "def")));
        }
      }
      if (R.bool(!R.bool(!R.bool($.cost)))) {
        R.modify(R.slot($, "skillpoint"), "-", $.cost);
      }
      R.modify(R.slot($, "log"), ".", $.clog);
      if (R.bool(!R.bool(R.lookup($.cskill, "no_reload_page")))) {
        R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
        $.opendialog = "skillpage";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("switchclbskills", function rule_switchclbskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","choice","data"], [2]);
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
      if (R.bool((R.bool(($.choice != null)) && R.bool(!R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "choice") != null)))))) {
        R.modify(R.slot($, "log"), ".", "⟪023228⟫");
        return null;
      }
      $.lock_flag = R.copy(c.f.check_skill_unlock($.sk, $.data));
      if (R.bool($.lock_flag)) {
        R.modify(R.slot($, "log"), ".", c.f.parse_skilllockdesc($.sk, $.lock_flag));
        return null;
      }
      $.cskill = R.copy(R.at($.cskills, $.sk));
      $.clog = R.copy((R.bool((R.lookup($.cskill, "clog") != null)) ? R.at($.cskill, "clog") : "⟪023229⟫<br>"));
      if (R.bool(($.choice != null))) {
        if (R.bool(Object.values(R.at(R.at($.cskills, $.sk), "choice")).some(v=>R.str(v)===R.str($.choice)))) {
          R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "choice").value = R.copy($.choice);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023230⟫");
          return null;
        }
      }
      R.modify(R.slot($, "log"), ".", $.clog);
      if (R.bool(!R.bool(R.lookup($.cskill, "no_reload_page")))) {
        R.alias(R.slot($, "opendialog"), R.slot(c.globals, "opendialog"));
        $.opendialog = "skillpage";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_can_upgclbskills", function rule_check_can_upgclbskills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","nums"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "cskills_blist"), R.slot(c.globals, "cskills_blist"));
      R.alias(R.slot($, "cskills_wlist"), R.slot(c.globals, "cskills_wlist"));
      if (R.bool((R.bool((R.cmp($.nums, 0) < 0)) || R.bool((R.bool(R.eq($.nums, 0)) && R.bool(!R.eq($.sk, "tl_allin"))))))) {
        R.modify(R.slot($, "log"), ".", "⟪023231⟫<br>");
        return 0;
      }
      if (R.bool(!R.bool(c.f.in_array($.sk, R.at($.clbpara, "skill"))))) {
        R.modify(R.slot($, "log"), ".", "⟪023232⟫<br>");
        return 0;
      }
      if (R.bool((R.bool(!R.eq($.nums, 1)) && R.bool(!R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "num_input") != null)))))) {
        R.modify(R.slot($, "log"), ".", "⟪023233⟫");
        return null;
      }
      if (R.bool((R.bool(c.f.array_key_exists($.sk, $.cskills_wlist)) && R.bool(!R.bool(c.f.in_array($.club, R.at($.cskills_wlist, $.sk))))))) {
        R.modify(R.slot($, "log"), ".", "⟪019461⟫<br>");
        return 0;
      }
      if (R.bool((R.bool(c.f.array_key_exists($.sk, $.cskills_blist)) && R.bool(c.f.in_array($.club, R.at($.cskills_blist, $.sk)))))) {
        R.modify(R.slot($, "log"), ".", "⟪019461⟫<br>");
        return 0;
      }
      $.unlock_flag = R.copy(c.f.check_skill_unlock($.sk, $.pdata));
      if (R.bool((R.bool($.unlock_flag) && R.bool(!R.eq($.unlock_flag, "c24_unlearned", true))))) {
        $.cskill = R.copy(R.at($.cskills, $.sk));
        if (R.bool(c.f.is_array($.unlock_flag))) {
          $.unlock_cd = R.copy(R.at($.unlock_flag, 1));
          $.unlock_flag = R.copy(R.at($.unlock_flag, 0));
        }
        $.unlock_flag = R.copy((R.bool(c.f.is_array(R.at($.cskill, "lockdesc"))) ? R.at(R.at($.cskill, "lockdesc"), $.unlock_flag) : R.at($.cskill, "lockdesc")));
        R.modify(R.slot($, "log"), ".", $.unlock_flag);
        return 0;
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_skill_unlock", function rule_check_skill_unlock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill"))) || R.bool(!R.bool(c.f.in_array($.sk, R.at(R.at($.data, "clbpara"), "skill"))))))) {
        return "noskill";
      }
      if (R.bool(R.eq(c.f.strpos($.sk, "c24_"), 0, true))) {
        if (R.bool((R.bool(!R.eq(R.at($.data, "club"), 24)) || R.bool(R.at($.data, "type"))))) {
          return "noskill";
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "maxlvl") != null)) && R.bool(!R.bool(c.f.get_skilllvl($.sk, $.data)))))) {
          return "c24_unlearned";
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cskills, $.sk, true), "unlock"))))) {
        $.unlock = R.copy(R.at(R.at($.cskills, $.sk), "unlock"));
        const _loop9Source = $.unlock;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.key = _loop9Key;
          $.lock = R.copy(_loop9Source[_loop9Key]);
          if (R.bool(R.eq($.key, "skillcooldown"))) {
            $.st = R.copy(c.f.get_starttimes($.sk, R.at($.data, "clbpara")));
            if (R.bool($.st)) {
              if (R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "maxlvl") != null))) {
                $.sklvl = R.copy(c.f.get_skilllvl($.sk, $.data));
              }
              $.cd = R.copy((R.bool(($.sklvl != null)) ? c.f.get_skillvars($.sk, "cd", $.sklvl) : c.f.get_skillvars($.sk, "cd")));
              if (R.bool((R.cmp($.now, R.add($.st, $.cd)) < 0))) {
                $.last_cd = (R.num(R.add($.st, $.cd)) - R.num($.now));
                return R.list([R.copy($.key), R.copy($.last_cd)]);
              }
            }
          } else {
            $.arr = R.copy((R.bool(!R.eq(c.f.strpos($.key, "+"), false, true)) ? c.f.explode("+", $.key) : R.list([R.copy($.key)])));
            const _loop10Source = $.arr;
            _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
              c.tick();
              $.skey = R.copy(_loop10Source[_loop10Key]);
              $.skey_value = R.copy(c.f.parse_skillrules($.skey));
              $.lock = R.copy(c.f.str_replace(("[:" + R.str($.skey) + ":]"), $.skey_value, $.lock));
            }
            if (R.bool(!R.bool(c.skillCondition($, $.lock)))) {
              return $.key;
            }
          }
        }
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_skillragecost", function rule_get_skillragecost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    if (R.bool((R.bool(R.eq(c.f.strpos($.sk, "c24_"), 0, true)) && R.bool(c.f.is_array($.data))))) {
      return c.f.club24_skill_rage($.sk, $.data);
    }
    $.ragecost = R.copy(c.f.get_skillvars($.sk, "ragecost"));
    if (R.bool(c.f.is_array($.ragecost))) {
      $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.data));
      $.ragecost = R.copy(R.at($.ragecost, $.sk_lvl));
    }
    return $.ragecost;
    return null;
  });
  c.declare("check_skill_cost", function rule_check_skill_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.cannot_active_log = R.dict([0, "⟪019380⟫<span class=\"red\">[:ragecost:]</span>⟪001337⟫"]);
      $.ragecost = R.copy(c.f.get_skillragecost($.sk, $.data));
      if (R.bool((R.bool($.ragecost) && R.bool((R.cmp(R.at($.data, "rage"), $.ragecost) < 0))))) {
        $.clog = R.copy(c.f.str_replace("[:ragecost:]", $.ragecost, R.at($.cannot_active_log, 0)));
        return $.clog;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_skilllockdesc", function rule_parse_skilllockdesc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","lock"]);
    try {
      if (R.bool(R.eq($.lock, "c24_unlearned", true))) {
        return "⟪023234⟫";
      }
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.cskill = R.copy(R.at($.cskills, $.sk));
      if (R.bool(c.f.is_array($.lock))) {
        $.cd = R.copy(R.at($.lock, 1));
        $.lock = R.copy(R.at($.lock, 0));
      }
      if (R.bool((R.bool(R.eq($.lock, "noskill")) || R.bool(!R.bool((R.lookup($.cskill, "lockdesc") != null)))))) {
        return "⟪023235⟫<br>";
      }
      $.lockdesc = R.copy(R.at($.cskill, "lockdesc"));
      if (R.bool(c.f.is_array($.lockdesc))) {
        $.lockdesc = R.copy((R.bool((R.lookup($.lockdesc, $.lock) != null)) ? R.at($.lockdesc, $.lock) : ("⟪023236⟫" + R.str($.lock) + "<br>")));
      }
      if (R.bool(($.cd != null))) {
        $.lockdesc = R.copy(c.f.str_replace("[:cd:]", $.cd, $.lockdesc));
      }
      return $.lockdesc;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_skillrules", function rule_parse_skillrules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","prefix","prefix2"]);
    if (_args.length <= 1) $.prefix = "$data";
    if (_args.length <= 2) $.prefix2 = "['clbpara']";
    if (R.bool(!R.eq(c.f.strpos($.key, "-"), false, true))) {
      $.key = R.copy(c.f.explode("-", $.key));
      $.key_key = R.copy(R.at($.key, 0));
      $.key_value = R.copy(R.at($.key, 1));
      if (R.bool(!R.eq(c.f.strpos($.key_key, "|"), false, true))) {
        $.key_key = R.copy(c.f.explode("|", $.key_key));
        $.key_a_key = R.copy(R.at($.key_key, 0));
        $.key_sec_key = R.copy(R.at($.key_key, 1));
        $.key = (R.str((R.str($.prefix) + R.str($.prefix2))) + R.str(("['" + R.str($.key_a_key) + "']['" + R.str($.key_sec_key) + "']['" + R.str($.key_value) + "']")));
      } else {
        $.key = (R.str((R.str($.prefix) + R.str($.prefix2))) + R.str(("['" + R.str($.key_key) + "']['" + R.str($.key_value) + "']")));
      }
    } else {
      if (R.bool(!R.bool($.prefix))) {
        return $.key;
      } else {
        $.key = (R.str($.prefix) + R.str(("['" + R.str($.key) + "']")));
      }
    }
    return $.key;
    return null;
  });
  c.declare("parse_skilloperator", function rule_parse_skilloperator(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    if (R.bool(!R.eq(c.f.strpos($.key, "::"), false, true))) {
      $.key = R.copy(c.f.explode("::", $.key));
      return $.key;
    }
    return $.key;
    return null;
  });
  c.declare("get_skilltags", function rule_get_skilltags(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","stag"]);
    if (_args.length <= 1) $.stag = "";
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.cskill = R.copy(R.at($.cskills, $.sk));
      if (R.bool((R.lookup($.cskill, "tags") != null))) {
        if (R.bool(!R.bool(!R.bool($.stag)))) {
          if (R.bool(c.f.in_array($.stag, R.at($.cskill, "tags")))) {
            return 1;
          }
          return 0;
        } else {
          return R.at($.cskill, "tags");
        }
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_skillvars", function rule_get_skillvars(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","vars","sklvl"]);
    if (_args.length <= 2) $.sklvl = null;
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool((R.lookup(R.lookup(R.lookup($.cskills, $.sk, true), "vars", true), $.vars) != null))) {
        $.sk_var = R.copy(R.at(R.at(R.at($.cskills, $.sk), "vars"), $.vars));
        if (R.bool((R.bool(c.f.is_array($.sk_var)) && R.bool(($.sklvl != null))))) {
          $.sk_var = R.copy(R.at($.sk_var, $.sklvl));
        }
        return $.sk_var;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_skillpara", function rule_get_skillpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","skpara","para"]);
    if (R.bool((R.lookup(R.lookup(R.lookup($.para, "skillpara", true), $.sk, true), $.skpara) != null))) {
      return R.at(R.at(R.at($.para, "skillpara"), $.sk), $.skpara);
    }
    return 0;
    return null;
  });
  c.declare("set_skillpara", function rule_set_skillpara(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","skpara","skdata","para","st"], [3]);
    if (_args.length <= 4) $.st = "";
    try {
      if (R.bool(c.f.in_array($.sk, R.at($.para, "skill")))) {
        if (R.bool(R.eq($.st, "arr"))) {
          R.child(R.child(R.child(R.child(R.slot($, "para"), "skillpara"), $.sk), $.skpara)).value = R.copy($.skdata);
        } else {
          R.child(R.child(R.child(R.slot($, "para"), "skillpara"), $.sk), $.skpara).value = R.copy($.skdata);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_starttimes", function rule_get_starttimes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para"]);
    if (R.bool((R.lookup(R.lookup($.para, "starttimes", true), $.sk) != null))) {
      return R.at(R.at($.para, "starttimes"), $.sk);
    }
    return 0;
    return null;
  });
  c.declare("set_starttimes", function rule_set_starttimes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para","times"], [1]);
    if (_args.length <= 2) $.times = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      $.t = R.copy((R.bool($.times) ? $.times : $.now));
      R.child(R.child(R.slot($, "para"), "starttimes"), $.sk).value = R.copy($.t);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_lasttimes", function rule_get_lasttimes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para"]);
    if (R.bool((R.lookup(R.lookup($.para, "lasttimes", true), $.sk) != null))) {
      return R.at(R.at($.para, "lasttimes"), $.sk);
    }
    return 0;
    return null;
  });
  c.declare("set_lasttimes", function rule_set_lasttimes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","skdata","para"], [2]);
    try {
      R.child(R.child(R.slot($, "para"), "lasttimes"), $.sk).value = R.copy($.skdata);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_lastturns", function rule_get_lastturns(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","para"]);
    if (R.bool((R.lookup(R.lookup($.para, "lastturns", true), $.sk) != null))) {
      return R.at(R.at($.para, "lastturns"), $.sk);
    }
    return 0;
    return null;
  });
  c.declare("set_lastturns", function rule_set_lastturns(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","skdata","para"], [2]);
    try {
      R.child(R.child(R.slot($, "para"), "lastturns"), $.sk).value = R.copy($.skdata);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_skilllvl", function rule_get_skilllvl(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    $.sk_lvl = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), $.sk, true), "lvl") != null)) ? R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), $.sk), "lvl") : 0));
    return $.sk_lvl;
    return null;
  });
  c.declare("parse_skilldesc", function rule_parse_skilldesc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data","shortdesc"]);
    if (_args.length <= 2) $.shortdesc = 0;
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "cskills_tags"), R.slot(c.globals, "cskills_tags"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      $.cskill = R.copy(R.at($.cskills, $.sk));
      $.sk_desc = R.copy((R.bool((R.bool($.shortdesc) && R.bool((R.lookup($.cskill, "bdesc") != null)))) ? R.at($.cskill, "bdesc") : (R.bool(!R.bool(R.lookup($.data, "type"))) ? R.at($.cskill, "desc") : ((_v) => R.bool(_v) ? _v : R.at($.cskill, "desc"))((R.lookup($.cskill, "ndesc", true) ?? "")))));
      if (R.bool((R.bool((R.lookup($.cskill, "tags") != null)) && R.bool(!R.bool($.shortdesc))))) {
        $.tag_desc = "";
        const _loop11Source = R.at($.cskill, "tags");
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.sk_tag = R.copy(_loop11Source[_loop11Key]);
          if (R.bool((R.lookup($.cskills_tags, $.sk_tag) != null))) {
            R.modify(R.slot($, "tag_desc"), ".", R.at($.cskills_tags, $.sk_tag));
          }
        }
        if (R.bool(!R.bool(!R.bool($.tag_desc)))) {
          R.modify(R.slot($, "tag_desc"), ".", " ");
        }
      }
      if (R.bool((R.lookup($.cskill, "maxlvl") != null))) {
        $.max_lvl_flag = 0;
        $.now_clvl = R.copy(c.f.get_skilllvl($.sk, $.data));
        if (R.bool((R.cmp($.now_clvl, R.at($.cskill, "maxlvl")) >= 0))) {
          $.max_lvl_flag = 1;
          if (R.bool(!R.bool($.shortdesc))) {
            $.lvl_desc = ("<span class='lime'>⟪023237⟫" + R.str($.now_clvl) + "/" + R.str(R.at($.cskill, "maxlvl")) + "</span>&nbsp;<br>");
          }
        } else {
          if (R.bool(!R.bool($.shortdesc))) {
            $.lvl_desc = ("<span class='lime'>⟪023237⟫" + R.str($.now_clvl) + "/" + R.str(R.at($.cskill, "maxlvl")) + "</span>&nbsp;⟪000600⟫<span class='lime'>[:cost:]</span>⟪023238⟫<br>");
          }
        }
      }
      if (R.bool((R.bool(!R.bool($.shortdesc)) && R.bool(($.lvl_desc != null))))) {
        $.sk_desc = (R.str($.lvl_desc) + R.str($.sk_desc));
      }
      if (R.bool((R.bool(!R.bool($.shortdesc)) && R.bool(($.tag_desc != null))))) {
        $.sk_desc = (R.str($.tag_desc) + R.str($.sk_desc));
      }
      if (R.bool((R.lookup($.cskill, "cost") != null))) {
        $.cost = R.copy((R.bool(($.now_clvl != null)) ? R.at(R.at($.cskill, "cost"), $.now_clvl) : R.at($.cskill, "cost")));
        $.sk_desc = R.copy(c.f.str_replace("[:cost:]", $.cost, $.sk_desc));
      }
      if (R.bool((R.lookup($.cskill, "vars") != null))) {
        if (R.bool((R.lookup($.cskill, "link") != null))) {
          const _loop12Source = R.at($.cskill, "link");
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.lksk = R.copy(_loop12Source[_loop12Key]);
            if (R.bool((R.lookup(R.lookup($.cskills, $.lksk, true), "vars") != null))) {
              R.child(R.slot($, "cskill"), "vars").value = R.copy(c.f.array_merge(R.at($.cskill, "vars"), R.at(R.at($.cskills, $.lksk), "vars")));
            }
          }
        }
        const _loop13Source = R.at($.cskill, "vars");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.key = _loop13Key;
          $.var = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(c.f.is_array($.var))) {
            if (R.bool(($.now_clvl != null))) {
              $.var = R.copy(R.at($.var, $.now_clvl));
            } else {
              continue _loop13;
            }
          }
          $.sk_desc = R.copy(c.f.str_replace((R.str((R.str("[:") + R.str($.key))) + R.str(":]")), $.var, $.sk_desc));
        }
      }
      if (R.bool((R.lookup($.cskill, "pvars") != null))) {
        const _loop14Source = R.at($.cskill, "pvars");
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.pvar = R.copy(_loop14Source[_loop14Key]);
          if (R.bool((R.bool((R.bool(R.eq($.pvar, "lasttimes")) || R.bool(R.eq($.pvar, "starttimes")))) || R.bool(R.eq($.pvar, "lastturns"))))) {
            if (R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), $.pvar, true), $.sk) != null))) {
              $.tpvar = R.copy(R.at(R.at(R.at($.data, "clbpara"), $.pvar), $.sk));
              if (R.bool(R.eq($.pvar, "lasttimes"))) {
                $.tpvar = (R.num(R.add(R.at(R.at(R.at($.data, "clbpara"), "starttimes"), $.sk), $.tpvar)) - R.num($.now));
              }
              $.sk_desc = R.copy(c.f.str_replace((R.str((R.str("[^") + R.str($.pvar))) + R.str("^]")), $.tpvar, $.sk_desc));
            }
          } else if (R.bool(R.eq($.pvar, "skill-active"))) {
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), $.sk, true), "active") != null))) {
              $.tpvar = R.copy(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), $.sk), "active"));
              $.tpdesc = R.copy((R.bool($.tpvar) ? "<span class='clan'>⟪023239⟫</span>" : "<span class='grey'>⟪023240⟫</span>"));
              $.sk_desc = R.copy(c.f.str_replace((R.str((R.str("[^") + R.str($.pvar))) + R.str("^]")), $.tpdesc, $.sk_desc));
            }
          } else if (R.bool(!R.eq(c.f.strpos($.pvar, "skillpara"), false, true))) {
            $.skey_value = R.copy(c.f.parse_skillrules($.pvar));
            $.skey_value = c.skillValue($, $.skey_value);
            $.sk_desc = R.copy(c.f.str_replace(("[^" + R.str($.pvar) + "^]"), $.skey_value, $.sk_desc));
          } else {
            if (R.bool((R.lookup($.data, $.pvar) != null))) {
              $.sk_desc = R.copy(c.f.str_replace((R.str((R.str("[^") + R.str($.pvar))) + R.str("^]")), R.at($.data, $.pvar), $.sk_desc));
            }
          }
        }
      }
      if (R.bool((R.lookup($.cskill, "status") != null))) {
        $.ceffect = R.copy((R.bool((R.bool(!R.bool(!R.bool($.data))) && R.bool((R.lookup(R.lookup($.cskill, "effect", true), R.at($.data, "club")) != null)))) ? R.at(R.at($.cskill, "effect"), R.at($.data, "club")) : R.at(R.at($.cskill, "effect"), 0)));
        const _loop15Source = R.at($.cskill, "status");
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.snm = R.copy(_loop15Source[_loop15Key]);
          $.seffect = R.copy((R.bool(c.f.is_array(R.at($.ceffect, $.snm))) ? R.at(R.at($.ceffect, $.snm), $.now_clvl) : R.at($.ceffect, $.snm)));
          $.seffect = R.copy(c.f.parse_skilloperator($.seffect));
          $.so = R.copy((R.bool(c.f.is_array($.seffect)) ? R.at($.seffect, 0) : ""));
          $.svars = R.copy((R.bool(c.f.is_array($.seffect)) ? R.at($.seffect, 1) : $.seffect));
          $.sk_desc = R.copy(c.f.str_replace(("[:" + R.str($.snm) + ":]"), $.svars, $.sk_desc));
        }
      }
      if (R.bool((R.bool(R.eq($.sk, "set_paper", true)) && R.bool(!R.bool($.shortdesc))))) {
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        $.choice = R.copy(c.f.get_skillpara($.sk, "choice", R.at($.data, "clbpara")));
        R.modify(R.slot($,"sk_desc"),".",R.lookup($.itemspkinfo,$.choice)!=null?event("sheetEnchant",{effect:R.at($.itemspkinfo,$.choice)}):"⟪023242⟫");
      }
      return $.sk_desc;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/mianhuping.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/flash_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/build_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/laika_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/raid_skills.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/vanity_skills.func.php")), $, true, true);
  return 1;
}
