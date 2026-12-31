import {npcCaption} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revbattle.calc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revbattle\\calc_meetman_rate", function rule_revbattle_calc_meetman_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "pose_find_modifier"), R.slot(c.globals, "pose_find_modifier"));
        R.alias(R.slot($, "pls_find_modifier"), R.slot(c.globals, "pls_find_modifier"));
        R.alias(R.slot($, "weather_find_r"), R.slot(c.globals, "weather_find_r"));
        $.enemyrate = 40;
        if (R.bool(R.eq($.gamestate, 40))) {
          R.modify(R.slot($, "enemyrate"), "+", 20);
        } else if (R.bool(R.eq($.gamestate, 50))) {
          R.modify(R.slot($, "enemyrate"), "+", 40);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pose_find_modifier, R.at($.pa, "pose")))))) {
          R.modify(R.slot($, "enemyrate"), "+", R.at($.pose_find_modifier, R.at($.pa, "pose")));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.weather_find_r, $.weather))))) {
          R.modify(R.slot($, "enemyrate"), "+", R.at($.weather_find_r, $.weather));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pls_find_modifier, R.at($.pa, "pls")))))) {
          R.modify(R.slot($, "enemyrate"), "+", R.at($.pls_find_modifier, R.at($.pa, "pls")));
        }
        $.enemyrate = R.copy(c.f["revbattle\\calc_clbskill_meetman_rate"](R.slot($, "pa"), $.enemyrate));
        if (R.bool((R.bool(c.f.function_exists("elevator_curse_level")) && R.bool((R.cmp(c.f.elevator_curse_level($.pa, "903"), 2) >= 0))))) {
          R.modify(R.slot($, "enemyrate"), "*", .8);
        }
        return $.enemyrate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_hide_rate", function rule_revbattle_calc_hide_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","mode"]);
      if (_args.length <= 2) $.mode = 0;
      try {
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "weather_hide_r"), R.slot(c.globals, "weather_hide_r"));
        R.alias(R.slot($, "pls_hide_modifier"), R.slot(c.globals, "pls_hide_modifier"));
        R.alias(R.slot($, "pose_hide_modifier"), R.slot(c.globals, "pose_hide_modifier"));
        R.alias(R.slot($, "tactic_hide_modifier"), R.slot(c.globals, "tactic_hide_modifier"));
        $.hide_r = 0;
        $.wth_r = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.weather_hide_r, $.weather)));
        $.pls_r = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.pls_hide_modifier, R.at($.pd, "pls"))));
        $.pose_r = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.pose_hide_modifier, R.at($.pd, "pose"))));
        $.tac_r = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.tactic_hide_modifier, R.at($.pd, "tactic"))));
        R.modify(R.slot($, "hide_r"), "+", R.add(R.add($.wth_r, $.pose_r), $.tac_r));
        $.hide_r = R.copy(c.f["revbattle\\calc_clbskill_hide_rate"](R.slot($, "pa"), R.slot($, "pd"), $.hide_r));
        if (R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "fcg_stealth_until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) > 0))) {
          R.modify(R.slot($, "hide_r"), "+", 30);
        }
        if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int(R.at($.pd, "type")), 38, true)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "sendo_hidden"))))))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "sendo", true), "bait")))) || R.bool(R.eq(R.int((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "sendo", true), "located", true) ?? 0)), R.int(R.at($.pd, "pid")), true))))) {
            $.hide_r = 0;
          } else {
            R.modify(R.slot($, "hide_r"), "+", 60);
          }
        }
        return c.f.erc_hide($.pa, $.pd, $.hide_r);
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_active_rate", function rule_revbattle_calc_active_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","mode"], [0,1]);
      if (_args.length <= 2) $.mode = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
        R.alias(R.slot($, "weather_active_r"), R.slot(c.globals, "weather_active_r"));
        R.alias(R.slot($, "pose_active_modifier"), R.slot(c.globals, "pose_active_modifier"));
        R.alias(R.slot($, "pose_active_modifier"), R.slot(c.globals, "pose_active_modifier"));
        R.alias(R.slot($, "active_obbs"), R.slot(c.globals, "active_obbs"));
        R.alias(R.slot($, "chase_active_obbs"), R.slot(c.globals, "chase_active_obbs"));
        if (R.bool(R.eq(R.at($.pd, "pose"), 7))) {
          return 100;
        }
        if (R.bool(R.eq(R.at($.pa, "pose"), 7))) {
          return 0;
        }
        if (R.bool(!R.bool($.mode))) {
          $.active_r = R.copy($.active_obbs);
          $.wth_ar = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.weather_active_r, $.weather)));
          $.a_pose_ar = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.pose_active_modifier, R.at($.pa, "pose"))));
          $.d_pose_ar = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.pose_active_modifier, R.at($.pd, "pose"))));
          R.modify(R.slot($, "active_r"), "+", (R.num(R.add($.wth_ar, $.a_pose_ar)) - R.num($.d_pose_ar)));
        } else {
          $.active_r = R.copy($.chase_active_obbs);
          if (R.bool(R.eq($.mode, 2))) {
            R.modify(R.slot($, "range_ar"), "+", (R.num(c.f["revattr\\get_battle_range"](R.slot($, "pa"), R.slot($, "pd"), 1)) * R.num(10)));
          }
        }
        $.active_r = R.copy(c.f["revbattle\\calc_clbskill_active_rate"](R.slot($, "pa"), R.slot($, "pd"), $.active_r));
        $.active_r = R.copy(c.f["revbattle\\calc_clbskill_active_rate_fix"](R.slot($, "pa"), R.slot($, "pd"), $.active_r));
        if (R.bool(c.f.fcg_attuned($.pa, "Y"))) {
          R.modify(R.slot($, "active_r"), "+", 8);
        }
        if (R.bool(c.f.fcg_attuned($.pd, "Y"))) {
          R.modify(R.slot($, "active_r"), "-", 8);
        }
        if (R.bool(c.f.function_exists("laika_active_rate_bonus"))) {
          R.modify(R.slot($, "active_r"), "+", c.f.laika_active_rate_bonus(R.slot($, "pa"), R.slot($, "pd")));
        }
        if (R.bool(c.f.function_exists("raid_active_rate_override"))) {
          $.raid_ar_ov = R.copy(c.f.raid_active_rate_override(R.slot($, "pa"), R.slot($, "pd")));
          if (R.bool(!R.eq($.raid_ar_ov, null, true))) {
            return R.int($.raid_ar_ov);
          }
        }
        $.active_r = R.copy(c.f.max(c.f.min($.active_r, 96), 4));
        return c.f.erc_active(R.slot($, "pa"), R.slot($, "pd"), $.active_r);
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_clbskill_meetman_rate", function rule_revbattle_calc_clbskill_meetman_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","enemyrate"], [0]);
      try {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(!R.bool(c.f.check_skill_unlock("c5_focus", $.pa)))))) {
          if (R.bool(R.eq(c.f.get_skillpara("c5_focus", "choice", R.at($.pa, "clbpara")), 1))) {
            $.sk_var = R.copy(c.f.get_skillvars("c5_focus", "meetgain"));
            R.modify(R.slot($, "enemyrate"), "+", $.sk_var);
          } else if (R.bool(R.eq(c.f.get_skillpara("c5_focus", "choice", R.at($.pa, "clbpara")), 2))) {
            $.sk_var = R.copy(c.f.get_skillvars("c5_focus", "itmgain"));
            R.modify(R.slot($, "enemyrate"), "-", $.sk_var);
          }
        }
        return $.enemyrate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_clbskill_hide_rate", function rule_revbattle_calc_clbskill_hide_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","r"], [0,1]);
      try {
        if (R.bool(!R.bool(c.f.check_skill_unlock("c5_sneak", $.pd)))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c5_sneak", $.pd));
          $.sk_r = R.copy(c.f.get_skillvars("c5_sneak", "hidegain", $.sk_lvl));
          R.modify(R.slot($, "r"), "+", $.sk_r);
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godsend", $.pd)))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godsend", "hidegain", R.at($.pd, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            R.modify(R.slot($, "r"), "+", $.sk_r);
          }
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("buff_assassin", $.pd)))) {
          $.sk_r = R.copy(c.f.get_skillvars("buff_assassin", "hidegain"));
          R.modify(R.slot($, "r"), "+", $.sk_r);
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c12_huge", $.pa)))) {
          $.sk_r = R.copy(c.f.get_skillvars("c12_huge", "hideloss"));
          R.modify(R.slot($, "r"), "-", $.sk_r);
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c12_huge", $.pd)))) {
          $.sk_r = R.copy(c.f.get_skillvars("c12_huge", "hidegain"));
          R.modify(R.slot($, "r"), "-", $.sk_r);
        }
        return $.r;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_clbskill_active_rate", function rule_revbattle_calc_clbskill_active_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","r"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        R.alias(R.slot($, "inf_active_p"), R.slot(c.globals, "inf_active_p"));
        if (R.bool(!R.bool(c.f.check_skill_unlock("c3_hawkeye", $.pa)))) {
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
          R.child(R.slot($, "pd"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pd")));
          if (R.bool((R.cmp(R.at($.pa, "wep_range"), R.at($.pd, "wep_range")) >= 0))) {
            $.sk_r = R.copy(c.f.get_skillvars("c3_hawkeye", "actgain"));
            R.modify(R.slot($, "r"), "+", $.sk_r);
          }
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c3_hawkeye", $.pd)))) {
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
          R.child(R.slot($, "pd"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pd")));
          if (R.bool((R.cmp(R.at($.pa, "wep_range"), R.at($.pd, "wep_range")) < 0))) {
            $.sk_r = R.copy(c.f.get_skillvars("c3_hawkeye", "actgain"));
            R.modify(R.slot($, "r"), "-", $.sk_r);
          }
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c5_sneak", $.pa)))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c5_sneak", $.pa));
          $.sk_r = R.copy(c.f.get_skillvars("c5_sneak", "actgain", $.sk_lvl));
          R.modify(R.slot($, "r"), "+", $.sk_r);
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c6_godsend", $.pa)))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godsend", "actgain", R.at($.pa, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            R.modify(R.slot($, "r"), "+", $.sk_r);
          }
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("buff_assassin", $.pa)))) {
          $.sk_r = R.copy(c.f.get_skillvars("buff_assassin", "actgain"));
          R.modify(R.slot($, "r"), "+", $.sk_r);
        }
        if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock("c10_insight", $.pa))) && R.bool((R.cmp(c.f["revattr\\get_wep_skill"](R.slot($, "pa")), c.f["revattr\\get_wep_skill"](R.slot($, "pd"))) > 0))))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c10_insight", $.pa));
          $.sk_r = R.copy(c.f.get_skillvars("c10_insight", "actgain", $.sk_lvl));
          R.modify(R.slot($, "r"), "+", $.sk_r);
        }
        if (R.bool((R.bool(R.eq($.weather, 18)) && R.bool(R.eq(R.at($.gamevars, "wth18pid"), R.at($.pa, "pid")))))) {
          $.wthlastime = (R.num(c.globals.now) - R.num(R.at($.gamevars, "wth18stime")));
          $.wthlastime = R.copy((R.bool((R.cmp($.wthlastime, 420) <= 0)) ? $.wthlastime : (R.num(600) - R.num($.wthlastime))));
          $.wthpow = R.copy(c.f.min(7, c.f.max(1, c.f.round(R.arithmetic($.wthlastime, "/", 60)))));
          R.modify(R.slot($, "r"), "+", R.add(c.f.diceroll($.wthpow), c.f.diceroll($.wthpow)));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "inf"))))) {
          $.inf_ar = 1;
          const _loop1Source = $.inf_active_p;
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.inf_ky = _loop1Key;
            $.value = R.copy(_loop1Source[_loop1Key]);
            if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.inf_ky), false, true))) {
              R.modify(R.slot($, "inf_ar"), "*", $.value);
            }
          }
          R.modify(R.slot($, "r"), "*", $.inf_ar);
        }
        return $.r;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\calc_clbskill_active_rate_fix", function rule_revbattle_calc_clbskill_active_rate_fix(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","r"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(!R.bool(c.f.check_skill_unlock("inf_dizzy", $.pd)))) {
          R.modify(R.slot($,"log"),".",event("enemyIsDizzy",{name:npcCaption($.pd)})+"<br>");
          $.r = 100;
        }
        return $.r;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_combat.func.php")), $, true, false);
  }
  return 1;
}
