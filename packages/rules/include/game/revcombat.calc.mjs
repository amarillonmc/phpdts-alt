import {event} from "../../../engine/events.mjs"
import {asActor,possessive,target} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/revcombat.calc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revcombat\\calc_counter_range", function rule_revcombat_calc_counter_range(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "wep_range")))) && R.bool((R.cmp(R.at($.pd, "wep_range"), R.at($.pa, "wep_range")) >= 0))))) {
          return 1;
        }
        if (R.bool((R.bool((R.bool((R.lookup($.pd, "is_dfight") != null)) || R.bool((R.lookup($.pa, "is_dfight") != null)))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "wep_range"))))))) {
          return 1;
        }
        if (R.bool((R.bool((R.lookup($.pd, "skill_c2_intuit") != null)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "wep_range"))))))) {
          $.sk_dice = R.copy(c.f.diceroll(99));
          $.sk_lvl = R.copy(c.f.get_skilllvl("c2_intuit", $.pd));
          $.sk_obbs = R.copy(c.f.get_skillvars("c2_intuit", "rangerate", $.sk_lvl));
          if (R.bool((R.cmp($.sk_dice, $.sk_obbs) < 0))) {
            return 1;
          }
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\calc_counter_rate", function rule_revcombat_calc_counter_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "counter_obbs"), R.slot(c.globals, "counter_obbs"));
        R.alias(R.slot($, "inf_counter_p"), R.slot(c.globals, "inf_counter_p"));
        R.alias(R.slot($, "pose_counter_modifier"), R.slot(c.globals, "pose_counter_modifier"));
        R.alias(R.slot($, "tactic_counter_modifier"), R.slot(c.globals, "tactic_counter_modifier"));
        $.counter = R.copy(R.at($.counter_obbs, R.at($.pd, "wep_kind")));
        R.modify(R.slot($, "counter"), "+", R.at($.pose_counter_modifier, R.at($.pd, "pose")));
        R.modify(R.slot($, "counter"), "+", R.at($.tactic_counter_modifier, R.at($.pd, "tactic")));
        if (R.bool((R.bool((R.cmp(R.at($.pd, "wep_range"), R.at($.pa, "wep_range")) > 0)) && R.bool((R.cmp($.counter, 8) > 0))))) {
          $.counter = (R.num($.counter) - R.num((R.num((R.num(R.at($.pd, "wep_range")) - R.num(R.at($.pa, "wep_range")))) * R.num(10))));
          $.counter = R.copy(c.f.max(8, $.counter));
        }
        if (R.bool((R.bool((R.lookup($.pd, "is_dfight") != null)) || R.bool((R.lookup($.pa, "is_dfight") != null))))) {
          $.counter = 100;
        }
        $.counter = R.copy(c.f["revcombat\\calc_clbskill_counter_rate"](R.slot($, "pd"), R.slot($, "pa"), $.active, $.counter));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "fcg_counter_debuff"))))) {
          R.modify(R.slot($, "counter"), "*", .5);
          R.remove(R.at($.pd, "clbpara"), "fcg_counter_debuff");
        }
        return $.counter;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\calc_clbskill_counter_rate", function rule_revcombat_calc_clbskill_counter_rate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","counterate"], [0,1]);
      try {
        R.alias(R.slot($, "inf_counter_p"), R.slot(c.globals, "inf_counter_p"));
        if (R.bool((R.lookup($.pa, "skill_c2_intuit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c2_intuit", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c2_intuit", "countergain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "counterate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c3_pitchpow") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c3_pitchpow", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c3_pitchpow", "countergain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "counterate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c6_godsend") != null))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godsend", "countergain", R.at($.pa, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            $.sk_r = R.add(1, R.arithmetic($.sk_r, "/", 100));
            R.modify(R.slot($, "counterate"), "*", $.sk_r);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "inf"))))) {
          const _loop1Source = $.inf_counter_p;
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.inf_ky = _loop1Key;
            $.value = R.copy(_loop1Source[_loop1Key]);
            if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.inf_ky), false, true))) {
              R.modify(R.slot($, "counterate"), "*", $.value);
            }
          }
        }
        return $.counterate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\check_revcombat_status", function rule_revcombat_check_revcombat_status(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        $.active_r = 0;
        $.active_dice = R.copy(c.f.diceroll(99));
        $.range = R.copy(c.f["revattr\\get_battle_range"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool((R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, "action"), "dfight"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pd, "action"), "dfight"), 0, true)))) || R.bool(!R.bool($.range))))) {
          R.child(R.slot($, "pa"), "is_dfight").value = R.copy((R.child(R.slot($, "pd"), "is_dfight").value = 1));
          $.active_r = R.copy(c.f["revbattle\\calc_active_rate"](R.slot($, "pa"), R.slot($, "pd"), 1));
          if (R.bool((R.lookup($.pa, "fail_escape") != null))) {
            R.modify(R.slot($, "active_r"), "-", 50);
          }
          $.active = R.copy((R.bool((R.cmp($.active_dice, $.active_r) < 0)) ? 1 : 0));
        } else if (R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, "action"), "chase"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.pd, "action"), "pchase"), 0, true))))) {
          R.child(R.slot($, "pa"), "is_chase").value = 1;
          R.child(R.slot($, "pd"), "is_pchase").value = 1;
          $.active_r = R.copy(c.f["revbattle\\calc_active_rate"](R.slot($, "pa"), R.slot($, "pd"), 2));
          if (R.bool((R.lookup($.pd, "fail_escape") != null))) {
            R.modify(R.slot($, "active_r"), "+", 50);
          }
          $.active = R.copy((R.bool((R.cmp($.active_dice, $.active_r) < 0)) ? 1 : 0));
          if (R.bool(!R.bool($.active))) {
            R.remove($.pa, "is_chase");
            R.remove($.pd, "is_pchase");
            R.child(R.slot($, "pa"), "is_dfight").value = R.copy((R.child(R.slot($, "pd"), "is_dfight").value = 1));
          }
        }
        R.child(R.slot($, "pa"), "action").value = R.copy((R.child(R.slot($, "pd"), "action").value = ""));
        R.child(R.slot($, "pa"), "bid").value = R.copy((R.child(R.slot($, "pd"), "bid").value = 0));
        return $.active;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\check_can_chase", function rule_revcombat_check_can_chase(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "chase_obbs"), R.slot(c.globals, "chase_obbs"));
        R.alias(R.slot($, "dfight_obbs"), R.slot(c.globals, "dfight_obbs"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(c.f.erc_force_chase(R.slot($, "pa"), R.slot($, "pd"), $.active))) {
          c.f["revattr\\change_battle_turns"](R.slot($, "pa"), R.slot($, "pd"), $.active);
          return null;
        }
        if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.bool(R.at($.pd, "type")))))) {
          return null;
        }
        $.chase_flag = 0;
        $.dice = R.copy(c.f.diceroll(99));
        if (R.bool((R.bool((R.bool((R.lookup($.pa, "is_dfight") != null)) || R.bool((R.lookup($.pd, "is_dfight") != null)))) || R.bool((R.lookup($.pd, "is_counter") != null))))) {
          if (R.bool((R.cmp($.dice, $.dfight_obbs) < 0))) {
            if (R.bool($.active)) {
              R.child(R.slot($, "pa"), "action").value = "dfight";
              R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
            } else {
              R.child(R.slot($, "pd"), "action").value = "dfight";
              R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
            }
            $.chase_flag = 1;
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("battleStandoff",{first:R.at($.pa,"nm"),second:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("battleDisappear",R.at($.pd,"nm"),{whose:possessive(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.bool((R.bool(!R.bool($.chase_flag)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "wep_range")))))) && R.bool((R.lookup($.pd, "cannot_counter") != null))))) {
          if (R.bool((R.cmp($.dice, $.chase_obbs) < 0))) {
            if (R.bool($.active)) {
              R.child(R.slot($, "pa"), "action").value = "chase";
              R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
            } else {
              R.child(R.slot($, "pd"), "action").value = "pchase";
              R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
            }
            $.chase_flag = 1;
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("battlePursue",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("battleDisappear",R.at($.pd,"nm"),{whose:possessive(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
        }
        if (R.bool($.chase_flag)) {
          c.f["revattr\\change_battle_turns"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        } else {
          c.f["revattr\\rs_battle_turns"](R.slot($, "pa"), R.slot($, "pd"));
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
  }
  return 1;
}
