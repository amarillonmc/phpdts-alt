import {npcCaption} from "../../engine/combat-text.mjs"
import {event} from "../../engine/events.mjs"
// BUFFALO · include/init.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("large_avatar_path", function rule_large_avatar_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["icon"]);
    if (R.bool(!R.bool(c.f.preg_match("/\\.(gif|png|jpe?g)$/i", $.icon, R.slot($, "match"))))) {
      return "";
    }
    $.stem = R.copy(c.f.substr($.icon, 0, (-R.num(c.f.strlen(R.at($.match, 0))))));
    if (R.bool(c.f.preg_match("~^(?:\\./)?img/avatar_kh/~", $.stem))) {
      $.stem = R.copy(c.f.preg_replace("/_fk$/", "", $.stem));
    }
    if (R.bool((R.bool(R.eq($.stem, "img/n_128", true)) || R.bool(R.eq($.stem, "./img/n_128", true))))) {
      return (R.bool(c.f.is_file((R.str((R.str(c.constant("GAME_ROOT")) + R.str($.stem))) + R.str("a.png")))) ? (R.str($.stem) + R.str("a.png")) : "");
    }
    const _loop1Source = R.list(["a", "_a"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.suffix = R.copy(_loop1Source[_loop1Key]);
      $.portrait = (R.str((R.str($.stem) + R.str($.suffix))) + R.str(R.at($.match, 0)));
      if (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.portrait))))) {
        return $.portrait;
      }
    }
    return "";
    return null;
  });
  c.declare("avatar_image_path", function rule_avatar_image_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["gd","icon","type"]);
    if (_args.length <= 2) $.type = 0;
    try {
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.current_ruleset_config, "avatar_config", true), "use_ruleset_avatars"))))) {
        $.avatar_type = R.copy((R.bool((R.cmp($.type, 0) > 0)) ? "npc" : (R.bool(R.eq($.gd, "f")) ? "female" : "male")));
        $.path = R.copy(c.f.get_configured_avatar_path($.current_ruleset_config, $.avatar_type, $.icon));
        if (R.bool((R.bool($.path) && R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.path))))))) {
          return $.path;
        }
      }
      if (R.bool(c.f.is_file((R.str((R.str(c.constant("GAME_ROOT")) + R.str("img/"))) + R.str($.icon))))) {
        return (R.str("img/") + R.str($.icon));
      }
      $.path = (R.str((R.str((R.str((R.str("img/") + R.str((R.bool((R.cmp($.type, 0) > 0)) ? "n" : $.gd)))) + R.str("_"))) + R.str($.icon))) + R.str(".gif"));
      return (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.path)))) ? $.path : "img/question.gif");
      return null;
    } finally { R.release($); }
  });
  c.declare("init_icon_states", function rule_init_icon_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"], [0]);
    if (_args.length <= 2) $.ismeet = 0;
    try {
      R.alias(R.slot($, "sexinfo"), R.slot(c.globals, "sexinfo"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godeyes", $.pd)))) {
        $.ismeet = 1;
      }
      if (R.bool((R.bool($.fog) && R.bool(!R.bool($.ismeet))))) {
        R.child(R.slot($, "pa"), "typeinfo").value = event("obscured");
        R.child(R.slot($, "pa"), "sNoinfo").value = "";
        $.question = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.current_ruleset_config, "avatar_config", true), "special_avatars", true), "question")))) ? c.f.get_configured_avatar_path($.current_ruleset_config, "special", "question") : ""));
        R.child(R.slot($, "pa"), "iconImg").value = R.copy((R.bool((R.bool($.question) && R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.question)))))) ? $.question : "img/question.gif"));
        R.child(R.slot($, "pa"), "iconImgB").value = "";
        return null;
      }
      R.child(R.slot($, "pa"), "sNoinfo").value = "("+event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.pa.gd)),n:R.str($.pa.sNo)})+")";
      R.child(R.slot($, "pa"), "typeinfo").value = R.copy(R.at($.typeinfo, R.at($.pa, "type")));
      R.child(R.slot($, "pa"), "iconImg").value = R.copy(c.f.avatar_image_path(R.at($.pa, "gd"), R.at($.pa, "icon"), R.at($.pa, "type")));
      R.child(R.slot($, "pa"), "iconImgB").value = R.copy(c.f.large_avatar_path(R.at($.pa, "iconImg")));
      return null;
    } finally { R.release($); }
  });
  c.declare("init_single_hp_states", function rule_init_single_hp_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"]);
    try {
      R.alias(R.slot($, "hpinfo"), R.slot(c.globals, "hpinfo"));
      if (R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0))) {
        $.hpstate = ("<span class=\"red\">" + R.str(R.at($.hpinfo, 3)) + "</span>");
      } else {
        if (R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(0.2))) < 0))) {
          $.hpstate = ("<span class=\"red\">" + R.str(R.at($.hpinfo, 2)) + "</span>");
        } else if (R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(0.5))) < 0))) {
          $.hpstate = ("<span class=\"yellow\">" + R.str(R.at($.hpinfo, 1)) + "</span>");
        } else {
          $.hpstate = ("<span class=\"clan\">" + R.str(R.at($.hpinfo, 0)) + "</span>");
        }
      }
      return $.hpstate;
      return null;
    } finally { R.release($); }
  });
  c.declare("init_hp_states", function rule_init_hp_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"], [0]);
    if (_args.length <= 2) $.ismeet = 0;
    try {
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "hpinfo"), R.slot(c.globals, "hpinfo"));
      R.alias(R.slot($, "spinfo"), R.slot(c.globals, "spinfo"));
      R.alias(R.slot($, "rageinfo"), R.slot(c.globals, "rageinfo"));
      if (R.bool(!R.bool(c.f.check_skill_unlock("buff_shield", $.pa)))) {
        R.child(R.slot($, "pa"), "shield_info").value = (R.str((R.str("<span class=\"blueseed\" tooltip2=\"⟪001185⟫\">(") + R.str(c.f.get_skillpara("buff_shield", "svar", R.at($.pa, "clbpara"))))) + R.str(")</span>"));
      }
      if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godeyes", $.pd)))) {
        R.child(R.slot($, "pa"), "hpstate").value = (R.str((R.str(R.at($.pa, "hp")) + R.str(" / "))) + R.str(R.at($.pa, "mhp")));
        R.child(R.slot($, "pa"), "spstate").value = (R.str((R.str(R.at($.pa, "sp")) + R.str(" / "))) + R.str(R.at($.pa, "msp")));
        R.child(R.slot($, "pa"), "ragestate").value = R.copy(R.at($.pa, "rage"));
        return null;
      }
      if (R.bool((R.bool($.fog) && R.bool(!R.bool($.ismeet))))) {
        R.child(R.slot($, "pa"), "hpstate").value = event("obscured");
        R.child(R.slot($, "pa"), "spstate").value = event("obscured");
        R.child(R.slot($, "pa"), "ragestate").value = event("obscured");
        return null;
      }
      if (R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0))) {
        R.child(R.slot($, "pa"), "hpstate").value = ("<span class=\"red\">" + R.str(R.at($.hpinfo, 3)) + "</span>");
        R.child(R.slot($, "pa"), "spstate").value = ("<span class=\"red\">" + R.str(R.at($.spinfo, 3)) + "</span>");
        R.child(R.slot($, "pa"), "ragestate").value = ("<span class=\"red\">" + R.str(R.at($.rageinfo, 3)) + "</span>");
      } else {
        R.child(R.slot($, "pa"), "hpstate").value = R.copy(c.f.init_single_hp_states($.pa));
        if (R.bool((R.cmp(R.at($.pa, "sp"), (R.num(R.at($.pa, "msp")) * R.num(0.2))) < 0))) {
          R.child(R.slot($, "pa"), "spstate").value = R.copy(R.at($.spinfo, 2));
        } else if (R.bool((R.cmp(R.at($.pa, "sp"), (R.num(R.at($.pa, "msp")) * R.num(0.5))) < 0))) {
          R.child(R.slot($, "pa"), "spstate").value = R.copy(R.at($.spinfo, 1));
        } else {
          R.child(R.slot($, "pa"), "spstate").value = R.copy(R.at($.spinfo, 0));
        }
        if (R.bool((R.cmp(R.at($.pa, "rage"), 100) >= 0))) {
          R.child(R.slot($, "pa"), "ragestate").value = ("<span class=\"red\">" + R.str(R.at($.rageinfo, 2)) + "</span>");
        } else if (R.bool((R.cmp(R.at($.pa, "rage"), 30) >= 0))) {
          R.child(R.slot($, "pa"), "ragestate").value = ("<span class=\"yellow\">" + R.str(R.at($.rageinfo, 1)) + "</span>");
        } else {
          R.child(R.slot($, "pa"), "ragestate").value = R.copy(R.at($.rageinfo, 0));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("init_wep_states", function rule_init_wep_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"], [0]);
    if (_args.length <= 2) $.ismeet = 0;
    try {
      R.alias(R.slot($, "wepeinfo"), R.slot(c.globals, "wepeinfo"));
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godeyes", $.pd)))) {
        R.child(R.slot($, "pa"), "wepestate").value = R.copy(R.at($.pa, "wepe"));
        R.child(R.slot($, "pa"), "wep_words").value = R.copy(c.f.parse_nameinfo_desc(R.at($.pa, "wep"), R.at($.pa, "horizon")));
        R.child(R.slot($, "pa"), "wepk_words").value = R.copy(c.f.parse_kinfo_desc(R.at($.pa, "wepk"), R.at($.pa, "wepsk")));
        return null;
      }
      if (R.bool((R.bool($.fog) && R.bool(!R.bool($.ismeet))))) {
        R.child(R.slot($, "pa"), "wepestate").value = event("obscured");
        R.child(R.slot($, "pa"), "wep_words").value = event("obscured");
        R.child(R.slot($, "pa"), "wepk_words").value = event("obscured");
        return null;
      }
      if (R.bool((R.cmp(R.at($.pa, "wepe"), 400) >= 0))) {
        R.child(R.slot($, "pa"), "wepestate").value = R.copy(R.at($.wepeinfo, 3));
      } else if (R.bool((R.cmp(R.at($.pa, "wepe"), 200) >= 0))) {
        R.child(R.slot($, "pa"), "wepestate").value = R.copy(R.at($.wepeinfo, 2));
      } else if (R.bool((R.cmp(R.at($.pa, "wepe"), 60) >= 0))) {
        R.child(R.slot($, "pa"), "wepestate").value = R.copy(R.at($.wepeinfo, 1));
      } else {
        R.child(R.slot($, "pa"), "wepestate").value = R.copy(R.at($.wepeinfo, 0));
      }
      R.child(R.slot($, "pa"), "wep_words").value = R.copy(c.f.parse_nameinfo_desc(R.at($.pa, "wep"), R.at($.pa, "horizon")));
      R.child(R.slot($, "pa"), "wepk_words").value = R.copy(c.f.parse_kinfo_desc(R.at($.pa, "wepk"), R.at($.pa, "wepsk")));
      return null;
    } finally { R.release($); }
  });
  c.declare("init_inf_states", function rule_init_inf_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"], [0]);
    if (_args.length <= 2) $.ismeet = 0;
    try {
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "poseinfo"), R.slot(c.globals, "poseinfo"));
      R.alias(R.slot($, "tacinfo"), R.slot(c.globals, "tacinfo"));
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "posetips"), R.slot(c.globals, "posetips"));
      R.alias(R.slot($, "tactips"), R.slot(c.globals, "tactips"));
      if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godeyes", $.pd)))) {
        $.ismeet = 1;
      }
      if (R.bool((R.bool($.fog) && R.bool(!R.bool($.ismeet))))) {
        R.child(R.slot($, "pa"), "nameinfo").value = event("obscured");
        R.child(R.slot($, "pa"), "lvlinfo").value = event("obscured");
        R.child(R.slot($, "pa"), "poseinfo").value = event("obscured");
        R.child(R.slot($, "pa"), "tacinfo").value = event("obscured");
        R.child(R.slot($, "pa"), "infdata").value = event("obscured");
        return null;
      }
      R.child(R.slot($, "pa"), "nameinfo").value = R.copy(npcCaption($.pa));
      if (R.bool(c.f.in_array(R.int((R.lookup($.pa, "nick", true) ?? 0)), R.list([9111, 9112, 9113, 9344, 9384, 9385, 9403, 9407, 9408]), true))) {
        R.child(R.slot($, "pa"), "nameinfo").value = (R.str((R.str((R.str((R.str("<span class=\"fcg-title fcg-title-") + R.str(R.int(R.at($.pa, "nick"))))) + R.str("\">"))) + R.str(c.f.htmlspecialchars(R.at($.pa, "name"), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("</span>"));
      }
      R.child(R.slot($, "pa"), "lvlinfo").value = (R.str("Lv. ") + R.str(R.at($.pa, "lvl")));
      R.child(R.slot($, "pa"), "poseinfo").value = (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.posetips, R.at($.pa, "pose"))) + "\">")) + R.str(R.at($.poseinfo, R.at($.pa, "pose"))))) + R.str("</span>"));
      R.child(R.slot($, "pa"), "tacinfo").value = (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.tactips, R.at($.pa, "tactic"))) + "\">")) + R.str(R.at($.tacinfo, R.at($.pa, "tactic"))))) + R.str("</span>"));
      if (R.bool(R.at($.pa, "inf"))) {
        R.child(R.slot($, "pa"), "infdata").value = "";
        const _loop2Source = $.infinfo;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.inf_ky = _loop2Key;
          $.inf_nm = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.inf_ky), false, true))) {
            R.modify(R.child(R.slot($, "pa"), "infdata"), ".", $.inf_nm);
          }
        }
      } else {
        R.child(R.slot($, "pa"), "infdata").value = "⟦v00005⟧";
      }
      if (R.bool(c.f.function_exists("severe_visible_status"))) {
        $.severe = R.copy(c.f.severe_visible_status($.pa));
        if (R.bool($.severe)) {
          R.child(R.slot($, "pa"), "infdata").value = (R.str((R.bool(R.eq(R.at($.pa, "infdata"), "⟦v00005⟧")) ? "" : (R.str(R.at($.pa, "infdata")) + R.str(" ")))) + R.str(c.f.implode("、", $.severe)));
        }
      }
      if (R.bool(!R.eq(c.f.strpos((R.lookup($.pa, "inf", true) ?? ""), "l"), false, true))) {
        R.modify(R.child(R.slot($, "pa"), "infdata"), ".", " ⟪024326⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("init_friedship_states", function rule_init_friedship_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","sk","mid"]);
    if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), $.sk, true), "coverp", true), $.mid) != null))) {
      $.fs = R.copy(R.at(R.at(R.at(R.at(R.at($.pa, "clbpara"), "skillpara"), $.sk), "coverp"), $.mid));
      if (R.bool((R.cmp($.fs, 80) > 0))) {
        $.desc = "<span class='gold'>⟪024327⟫</span>";
      } else if (R.bool((R.cmp($.fs, 65) > 0))) {
        $.desc = "<span class='redseed'>⟪024328⟫</span>";
      } else if (R.bool((R.cmp($.fs, 50) > 0))) {
        $.desc = "<span class='lime'>⟪024329⟫</span>";
      } else if (R.bool((R.cmp($.fs, 35) > 0))) {
        $.desc = "<span class='clan'>⟪024330⟫</span>";
      } else if (R.bool((R.cmp($.fs, 20) > 0))) {
        $.desc = "<span>⟪024331⟫</span>";
      } else {
        $.desc = "<span class='grey'>⟪024332⟫</span>";
      }
      return $.desc;
    }
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
