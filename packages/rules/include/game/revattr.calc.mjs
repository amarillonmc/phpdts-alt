import {possessive} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revattr.calc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revattr\\get_clbskill_wep_range", function rule_revattr_get_clbskill_wep_range(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","range"], [0]);
      try {
        if (R.bool((R.lookup($.pa, "bskill_c4_sniper") != null))) {
          $.sk_rn = R.copy(c.f.get_skillvars("c4_sniper", "rangegain"));
          R.modify(R.slot($, "range"), "+", $.sk_rn);
        }
        if (R.bool((R.lookup($.pa, "bskill_tl_pickpocket") != null))) {
          $.range = 1;
        }
        return $.range;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_wep_skill", function rule_revattr_get_clbskill_wep_skill(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","wep_skill"], [0]);
      try {
        if (R.bool((R.lookup($.pa, "bskill_c6_godpow") != null))) {
          $.sk_fix = R.copy(c.f.min(R.add(R.at($.pa, "rage"), R.arithmetic(R.at($.pa, "lvl"), "/", 6)), c.f.get_skillvars("c6_godpow", "skmax")));
          if (R.bool(!R.bool(!R.bool($.sk_fix)))) {
            R.modify(R.slot($, "wep_skill"), "+", $.sk_fix);
            R.modify(R.child(R.slot($,"pa"),"bskilllog2"),".",'<span class="yellow">'+R.str(event("battleMastery",{skill:"⟪001549⟫",whose:possessive(R.at($.pa,"nm")),amount:c.f.ceil($.sk_fix)}))+'</span>'+"<br>");
          }
        }
        $.weppara = R.copy(c.f.get_itmpara((R.lookup($.pa, "weppara", true) ?? "")));
        if (R.bool((R.bool((R.lookup($.pa, "skill_c11_renjie") != null)) || R.bool(!R.bool(!R.bool(R.lookup($.weppara, "god_touch"))))))) {
          const _loop1Source = R.list(["wp", "wk", "wc", "wg", "wd", "wf"]);
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.skw = R.copy(_loop1Source[_loop1Key]);
            $.wep_skill = R.copy(c.f.max(R.at($.pa, $.skw), $.wep_skill));
          }
        }
        return $.wep_skill;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_hitrate", function rule_revattr_get_clbskill_hitrate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","hitrate"], [0,1]);
      try {
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c3_potential") != null)) || R.bool((R.lookup($.pa, "skill_buff_assassin") != null))))) {
          return 10000;
        }
        if (R.bool((R.lookup($.pa, "skill_c2_intuit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c2_intuit", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c2_intuit", "accgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c4_stable") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c4_stable", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c4_stable", "accgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_aiming") != null))) {
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c4_aiming", "accgain"), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_sniper") != null))) {
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c4_sniper", "accgain"), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c6_godluck") != null))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godluck", "accgain", R.at($.pa, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            $.sk_r = R.add(1, R.arithmetic($.sk_r, "/", 100));
            R.modify(R.slot($, "hitrate"), "*", $.sk_r);
          }
        }
        if (R.bool((R.lookup($.pa, "skill_c10_insight") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c10_insight", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c10_insight", "accgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.bool((R.lookup($.pa, "skill_gravity") != null)) || R.bool((R.lookup($.pd, "skill_gravity") != null))))) {
          R.modify(R.slot($, "hitrate"), "*", R.arithmetic(5, "/", 3));
        }
        if (R.bool((R.lookup($.pd, "skill_c3_hawkeye") != null))) {
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c3_hawkeye", "accloss"), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pd, "skill_c9_spirit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c9_spirit", $.pd));
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c9_spirit", "accloss", $.sk_lvl), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pd, "skill_c6_godluck") != null))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godluck", "accloss", R.at($.pd, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            $.sk_r = (R.num(1) - R.num(R.arithmetic($.sk_r, "/", 100)));
            R.modify(R.slot($, "hitrate"), "*", $.sk_r);
          }
        }
        if (R.bool((R.lookup($.pd, "skill_c10_insight") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c10_insight", $.pd));
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c10_insight", "accloss", $.sk_lvl), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        return $.hitrate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_r_hitrate", function rule_revattr_get_clbskill_r_hitrate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","hitrate"], [0,1]);
      try {
        if (R.bool((R.lookup($.pa, "bskill_c3_potential") != null))) {
          return 1;
        }
        if (R.bool((R.lookup($.pa, "skill_c2_intuit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c2_intuit", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c2_intuit", "rbgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c4_stable") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c4_stable", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c4_stable", "rbgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pa, "skill_c6_godluck") != null))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godluck", "rbgain", R.at($.pa, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            $.sk_r = R.add(1, R.arithmetic($.sk_r, "/", 100));
            R.modify(R.slot($, "hitrate"), "*", $.sk_r);
          }
        }
        if (R.bool((R.lookup($.pd, "skill_c3_hawkeye") != null))) {
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c3_hawkeye", "rbloss"), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pd, "skill_c9_spirit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c9_spirit", $.pd));
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c9_spirit", "rbloss", $.sk_lvl), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        if (R.bool((R.lookup($.pd, "skill_c6_godluck") != null))) {
          $.sk_r = R.copy(c.f.get_skillpara("c6_godluck", "rbloss", R.at($.pd, "clbpara")));
          if (R.bool(!R.bool(!R.bool($.sk_r)))) {
            $.sk_r = (R.num(1) - R.num(R.arithmetic($.sk_r, "/", 100)));
            R.modify(R.slot($, "hitrate"), "*", $.sk_r);
          }
        }
        if (R.bool((R.lookup($.pd, "skill_c10_insight") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c10_insight", $.pd));
          $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c10_insight", "rbloss", $.sk_lvl), "/", 100)));
          R.modify(R.slot($, "hitrate"), "*", $.sk_r);
        }
        return $.hitrate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_infrate", function rule_revattr_get_clbskill_infrate(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","infrate"], [0,1]);
      try {
        if (R.bool((R.lookup($.pa, "skill_c4_break") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c4_break", $.pa));
          $.sk_r = R.add(1, R.arithmetic(c.f.get_skillvars("c4_break", "infrgain", $.sk_lvl), "/", 100));
          R.modify(R.slot($, "infrate"), "*", $.sk_r);
        }
        return $.infrate;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_inftimes", function rule_revattr_get_clbskill_inftimes(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","inftimes"], [0,1]);
      try {
        if (R.bool((R.lookup($.pa, "skill_c4_break") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c4_break", $.pa));
          $.sk_fix = R.copy(c.f.get_skillvars("c4_break", "inftfix", $.sk_lvl));
          R.modify(R.slot($, "inftimes"), "+", $.sk_fix);
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_roar") != null))) {
          $.sk_fix = R.copy(c.f.get_skillvars("c4_roar", "inftfix"));
          R.modify(R.slot($, "inftimes"), "+", $.sk_fix);
        }
        return $.inftimes;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_fluc", function rule_revattr_get_clbskill_fluc(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.lookup($.pa, "skill_c2_intuit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c2_intuit", $.pa));
          $.sk_fix = R.copy(c.f.get_skillvars("c2_intuit", "flucgain", $.sk_lvl));
          return $.sk_fix;
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\calc_enmity_losshpr", function rule_revattr_calc_enmity_losshpr(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
      try {
        $.hpr = (R.num(1) - R.num(R.arithmetic(R.at($.pa, "hp"), "/", R.at($.pa, "mhp"))));
        if (R.bool((R.cmp($.hpr, 0) < 0))) {
          $.hpr = 0;
        }
        $.r = (R.num(R.add(1, (R.num(2) * R.num($.hpr)))) * R.num($.hpr));
        return $.r;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\calc_garrison_losshpr", function rule_revattr_calc_garrison_losshpr(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
      try {
        $.hpr = (R.num(1) - R.num(R.arithmetic(R.at($.pa, "hp"), "/", R.at($.pa, "mhp"))));
        if (R.bool((R.cmp($.hpr, 0) < 0))) {
          $.hpr = 0;
        }
        $.r = R.add((R.num((-R.num(1))) * R.num(c.f.pow($.hpr, 3))), (R.num(4) * R.num($.hpr)));
        return $.r;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_ex_base_dmg_max", function rule_revattr_get_ex_base_dmg_max(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","ex","ex_dmg"], [0,1]);
      try {
        R.alias(R.slot($, "ex_max_dmg"), R.slot(c.globals, "ex_max_dmg"));
        if (R.bool((R.bool(R.eq($.ex, "e")) && R.bool((R.lookup($.pa, "skill_c7_overload") != null))))) {
          return $.ex_dmg;
        }
        if (R.bool((R.bool((R.cmp(R.at($.ex_max_dmg, $.ex), 0) > 0)) && R.bool((R.cmp($.ex_dmg, R.at($.ex_max_dmg, $.ex)) > 0))))) {
          $.ex_dmg = R.copy(R.at($.ex_max_dmg, $.ex));
        }
        return $.ex_dmg;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_ex_base_dmg_p", function rule_revattr_get_ex_base_dmg_p(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","ex","ex_dmg"], [0,1]);
      try {
        R.alias(R.slot($, "ex_good_wep"), R.slot(c.globals, "ex_good_wep"));
        R.alias(R.slot($, "ex_inf"), R.slot(c.globals, "ex_inf"));
        R.alias(R.slot($, "ex_inf_punish"), R.slot(c.globals, "ex_inf_punish"));
        R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
        R.alias(R.slot($, "exdmgname"), R.slot(c.globals, "exdmgname"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c5_higheg") != null)) && R.bool(R.eq($.ex, "d"))))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("battleHighYield",{skill:"⟪001485⟫",whose:possessive(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          return $.ex_dmg;
        }
        if (R.bool((R.bool((R.lookup($.pd, "skill_c8_deadheal") != null)) && R.bool(R.eq($.ex, "p"))))) {
          $.sk_p = R.copy(c.f.get_skillvars("c8_deadheal", "exdmgr"));
          $.ex_dmg = R.copy(c.f.min((R.num(R.at($.pd, "mhp")) - R.num(R.at($.pd, "hp"))), c.f.ceil((R.num($.ex_dmg) * R.num(R.arithmetic($.sk_p, "/", 100))))));
          R.modify(R.child(R.slot($, "pd"), "hp"), "+", $.ex_dmg);
          R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("elementPoisonHeal",{target:R.str(R.at($.pd,"nm")),amount:'<span class="lime">'+R.str($.ex_dmg)+'</span>'}))+'</span>'+"<br>");
          return 0;
        }
        R.modify(R.slot($, "ex_dmg"), "*", c.f["revattr\\get_clbskill_ex_base_dmg_r"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.ex));
        R.modify(R.slot($, "ex_dmg"), "+", c.f["revattr\\get_clbskill_ex_base_dmg_fix"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.ex));
        if (R.bool((R.bool((R.bool((R.lookup($.ex_inf, $.ex) != null)) && R.bool(!R.eq(c.f.strpos(R.at($.pd, "inf"), R.at($.ex_inf, $.ex)), false, true)))) && R.bool((R.lookup($.ex_inf_punish, $.ex) != null))))) {
          R.modify(R.slot($, "ex_dmg"), "*", R.at($.ex_inf_punish, $.ex));
          const factor = R.num(R.at($.ex_inf_punish,$.ex));
          R.modify(R.child(R.slot($,"pa"),"ex_dmgpsh_log"),".",event(factor>1?"vulnerability":factor<1?"protection":"unaffected",{target:R.str(R.at($.pd,"nm")),status:R.at($.exdmginf,R.at($.ex_inf,$.ex)),kind:R.at($.exdmgname,$.ex)}));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "ex_def_flag")))) && R.bool((R.bool(R.eq(R.at($.pd, "ex_def_flag"), 1)) || R.bool((R.bool(c.f.is_array(R.at($.pd, "ex_def_flag"))) && R.bool(c.f.in_array($.ex, R.at($.pd, "ex_def_flag")))))))))) {
          $.ex_dmg = R.copy(c.f.round((R.num($.ex_dmg) * R.num(0.5))));
          R.child(R.slot($, "pa"), "ex_dmgdef_log").value = 1;
        }
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c8_catalyst") != null)) && R.bool(R.eq($.ex, "p"))))) {
          R.increment(R.child(R.slot($, "pa"), "bskill_c8_catalyst"), 1, true);
        }
        return $.ex_dmg;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_ex_base_dmg_r", function rule_revattr_get_clbskill_ex_base_dmg_r(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","key"], [0,1]);
      try {
        $.ex_dmg_r = 1;
        if (R.bool((R.lookup($.pa, "bskill_c3_enchant") != null))) {
          $.exdmgarr = R.copy(c.f.get_skillvars("c3_enchant", "exdmgarr"));
          if (R.bool((R.bool((R.lookup($.exdmgarr, $.key) != null)) && R.bool(!R.bool(!R.bool(c.f.get_skillpara("c3_enchant", R.at($.exdmgarr, $.key), R.at($.pa, "clbpara")))))))) {
            $.ex_r = R.copy(c.f.get_skillpara("c3_enchant", R.at($.exdmgarr, $.key), R.at($.pa, "clbpara")));
            R.modify(R.slot($, "ex_dmg_r"), "+", R.arithmetic($.ex_r, "/", 100));
          }
        }
        return $.ex_dmg_r;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_clbskill_ex_base_dmg_fix", function rule_revattr_get_clbskill_ex_base_dmg_fix(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","key"], [0,1]);
      try {
        $.ex_dmg_fix = 0;
        if (R.bool((R.lookup($.pa, "skill_buff_annihil") != null))) {
          R.alias(R.slot($, "ex_wep_dmg"), R.slot(c.globals, "ex_wep_dmg"));
          $.sk_var = R.copy(c.f.round(R.arithmetic(R.at($.pa, "att"), "/", R.at($.ex_wep_dmg, $.key))));
          R.modify(R.slot($, "ex_dmg_fix"), "+", $.sk_var);
        }
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_electric") != null)) && R.bool(R.eq($.key, "e"))))) {
          $.sk_var = R.copy(c.f.get_skillvars("c7_electric", "exdmgfix"));
          R.modify(R.slot($, "ex_dmg_fix"), "+", $.sk_var);
        }
        return $.ex_dmg_fix;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
  }
  return 1;
}
