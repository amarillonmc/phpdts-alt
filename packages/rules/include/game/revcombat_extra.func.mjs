import {npcCaption} from "../../../engine/combat-text.mjs"
import {asActor,duelOpening,target,defeated,duelDamage,possessive} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
import {canAssist} from "../../../engine/mercenaries.mjs"
// BUFFALO · include/game/revcombat_extra.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revcombat\\can_use_set_attack", function rule_revcombat_can_use_set_attack(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","sk"]);
      return (R.bool((R.bool((R.bool((R.bool(c.f.in_array($.sk, R.list(["set_card", "set_xhl"]), true)) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0)))) && R.bool(c.f.set_skill_equipped($.pa, $.sk)))) && R.bool(!R.bool(c.f.check_skill_unlock($.sk, $.pa))))) && R.bool(!R.bool(c.f.check_skill_cost($.sk, $.pa))));
      return null;
    });
    c.declare("revcombat\\attack_with_set", function rule_revcombat_attack_with_set(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","weapon"], [0,1]);
      if (_args.length <= 3) $.weapon = null;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(!R.bool($.weapon))) {
          if (R.bool((R.bool(!R.bool((R.lookup($.pa, "skill_set_fan") != null))) || R.bool(!R.bool(c.f.set_skill_equipped($.pa, "set_fan")))))) {
            return c.f["revcombat\\rev_attack"](R.slot($, "pa"), R.slot($, "pd"), $.active);
          }
          $.original = R.copy(R.at($.pa, "wep"));
          R.remove($.pa, "hitrate_times");
          $.damage = R.copy(c.f["revcombat\\rev_attack"](R.slot($, "pa"), R.slot($, "pd"), $.active));
          if (R.bool((R.bool((R.bool((R.bool($.damage) || R.bool(!R.eq((R.lookup($.pa, "hitrate_times", true) ?? null), 0, true)))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "c24_self_damage")))))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "c25_net_settled"))))))) {
            return $.damage;
          }
          $.weapon = R.copy((R.bool(R.eq($.original, "⟦i00852⟧", true)) ? R.list(["⟦i00853⟧", "WD", 80, 40, "d"]) : R.list(["⟦i00852⟧", "WK", 80, 40, ""])));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeWhatIf",{actor:target(R.at($.pa,"nm")),weapon:R.str(R.at($.weapon,0))}))+'</span>'+"<br>");
        }
        const _loop1Source = R.list(["wep", "wepk", "wepe", "weps", "wepsk", "weppara"]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.key = R.copy(_loop1Source[_loop1Key]);
          R.child(R.slot($, "real"), $.key).value = R.copy(R.at($.pa, $.key));
        }
        R.child(R.slot($, "pa"), "set_strike").value = R.list([R.copy(R.at($.pa, "wep_name")), R.copy(R.at($.pa, "wep_kind")), R.copy(R.at($.pa, "wep_range")), R.copy(R.at($.pa, "wep_skill")), (R.lookup($.pa, "is_wpg") != null)]);
        $.skill = R.copy((R.lookup($.pa, "bskill", true) ?? ""));
        if (R.bool($.skill)) {
          $.used = R.copy((R.lookup($.pa, (R.str("bskill_") + R.str($.skill)), true) ?? null));
          R.remove($.pa, (R.str("bskill_") + R.str($.skill)));
          R.remove($.pa, "bskilllog");
          R.remove($.pa, "bskilllog2");
        }
        ((_items2) => {
          R.child(R.slot($, "pa"), "wep").value = R.copy(R.at(_items2, 0));
          R.child(R.slot($, "pa"), "wepk").value = R.copy(R.at(_items2, 1));
          R.child(R.slot($, "pa"), "wepe").value = R.copy(R.at(_items2, 2));
          R.child(R.slot($, "pa"), "weps").value = R.copy(R.at(_items2, 3));
          R.child(R.slot($, "pa"), "wepsk").value = R.copy(R.at(_items2, 4));
          return _items2;
        })(R.copy($.weapon));
        R.child(R.slot($, "pa"), "weppara").value = R.record();
        R.child(R.slot($, "pa"), "wep_name").value = R.copy(R.at($.pa, "wep"));
        c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
        R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
        R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
        R.remove($.pd, "armor_hurt");
        R.remove($.pd, "inf_hurt");
        R.remove($.pd, "phy_def_flag");
        R.remove($.pd, "ex_def_flag");
        R.remove($.pa, "charge_flag");
        R.remove($.pa, "pierce_flag");
        R.remove($.pa, "ex_pierce_flag");
        $.damage = R.copy(c.f["revcombat\\rev_attack"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        const _loop3Source = $.real;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.key = _loop3Key;
          $.value = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "pa"), $.key).value = R.copy($.value);
        }
        if (R.bool(($.used != null))) {
          R.child(R.slot($, "pa"), (R.str("bskill_") + R.str($.skill))).value = R.copy($.used);
        }
        return $.damage;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\finish_set_strike", function rule_revcombat_finish_set_strike(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        ((_items4) => {
          R.child(R.slot($, "pa"), "wep_name").value = R.copy(R.at(_items4, 0));
          R.child(R.slot($, "pa"), "wep_kind").value = R.copy(R.at(_items4, 1));
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(R.at(_items4, 2));
          R.child(R.slot($, "pa"), "wep_skill").value = R.copy(R.at(_items4, 3));
          $.was_wpg = R.copy(R.at(_items4, 4));
          return _items4;
        })(R.copy(R.at($.pa, "set_strike")));
        if (R.bool($.was_wpg)) {
          R.child(R.slot($, "pa"), "is_wpg").value = 1;
        } else {
          R.remove($.pa, "is_wpg");
        }
        R.remove($.pa, "set_strike");
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\weapon_damage_result", function rule_revcombat_weapon_damage_result(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","damage","proto"], [0,1,3]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "def_kind"), R.slot(c.globals, "def_kind"));
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        $.damage = R.copy(c.f.binglai_absorb(R.slot($, "pd"), $.damage));
        if (R.bool((R.bool(R.eq((R.lookup($.pd, "gg_flag", true) ?? 0), 61)) && R.bool((R.cmp($.damage, R.at($.pd, "hp")) < 0))))) {
          R.remove($.pd, "gg_flag");
          R.remove(R.at($.pd, "clbpara"), "severe_head");
        }
        $.before = R.copy(R.at($.pd, "hp"));
        R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.pd, "hp")) - R.num($.damage))));
        if (R.bool((R.bool((R.cmp($.damage, 0) < 0)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "tr_chaos_heal"))))))) {
          R.child(R.child(R.slot($, "pa"), "clbpara"), "tr_50").value = 1;
        }
        R.remove($.pa, "tr_chaos_heal");
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool($.proto) && R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)))) && R.bool((R.cmp($.damage, 0) > 0)))) && R.bool(!R.bool(R.lookup($.pd, "gg_flag"))))) && R.bool(!R.bool(R.lookup($.pd, "sp_death_flag"))))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_overloaded"))))) && R.bool(!R.eq(R.at($.pa, "type"), 15))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023375⟫</span><br>");
          const _loop5Source = R.list(["H", "A", "F", "B"]);
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.part = R.copy(_loop5Source[_loop5Key]);
            R.modify(R.slot($,"log"),".",event("armorNoSignal",{part:$.part})+"<br>");
          }
          R.modify(R.slot($, "log"), ".", "⟪023380⟫<br>⟪023378⟫<br><span class=\"lime\">⟪023379⟫</span><br>");
          if (R.bool(!R.bool(R.at($.pd, "type")))) {
            R.child(R.slot($, "pd"), "logsave").value = (R.str((R.lookup($.pd, "logsave", true) ?? "")) + R.str("⟪023381⟫1⟪019346⟫<br>"));
          }
          R.child(R.slot($, "pd"), "hp").value = 1;
          const _loop6Source = R.list(["arh", "ara", "arf", "arb", "wep", "art"]);
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.slot = R.copy(_loop6Source[_loop6Key]);
            c.f.destory_single_equip(R.slot($, "pd"), $.slot);
          }
          c.f.reload_set_items(R.slot($, "pd"));
          R.remove($.pa, "coveratk_flag");
          R.remove($.pd, "coveratk_flag");
          c.f.addnews($.now, "set_proto", R.at($.pd, "name"));
          return 0;
        }
        if (R.bool((R.bool((R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)))) && R.bool((R.lookup($.pd, "paper_attack_kind") != null)))) && R.bool(c.f.set_skill_equipped($.pd, "set_paper"))))) {
          $.choice = R.copy((R.lookup($.def_kind, R.at($.pd, "paper_attack_kind"), true) ?? ""));
          if (R.bool((R.bool($.choice) && R.bool(!R.eq($.choice, c.f.get_skillpara("set_paper", "choice", R.at($.pd, "clbpara")), true))))) {
            c.f.set_skillpara("set_paper", "choice", $.choice, R.child(R.slot($, "pd"), "clbpara"));
            R.modify(R.slot($,"log"),".",asActor("duelPaper",R.at($.pd,"nm"),{effect:R.at($.itemspkinfo,$.choice),trait:'<span class="yellow">'+R.str(R.at($.itemspkinfo,$.choice))+'</span>'})+"<br>");
            if (R.bool(!R.bool(R.at($.pd, "type")))) {
              R.modify(R.child(R.slot($,"pd"),"logsave"),".",event("duelPaperLog",{effect:R.at($.itemspkinfo,$.choice)})+"<br>");
            }
          }
        }
        R.remove($.pd, "paper_attack_kind");
        $.result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pa"), R.slot($, "pd"), $.active, (R.cmp($.damage, 0) > 0)));
        c.f.title_reward_half_hp(R.slot($, "pd"), $.before);
        R.remove($.pa, "tr_weapon_kind");
        return $.result;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\settle_overrainbow_damage", function rule_revcombat_settle_overrainbow_damage(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["attacker","defender","def_active"], [0,1]);
      try {
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        if (R.bool(!R.bool(R.lookup($.attacker, "overrainbow_damage")))) {
          return 1;
        }
        $.reflect = R.int(R.at($.attacker, "overrainbow_damage"));
        R.remove($.attacker, "overrainbow_damage");
        if (R.bool((R.bool((R.cmp($.reflect, 0) <= 0)) || R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0))))) {
          return (R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0)) ? 0 : 1);
        }
        $.before = R.copy(R.at($.attacker, "hp"));
        R.child(R.slot($, "attacker"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.attacker, "hp")) - R.num($.reflect))));
        c.f["revcombat\\checkdmg"](R.at($.defender, "name"), R.at($.attacker, "name"), $.reflect);
        if (R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0))) {
          R.child(R.slot($, "attacker"), "gg_flag").value = 50;
          if (R.bool(!R.bool((R.lookup($.defender, "final_damage") != null)))) {
            R.child(R.slot($, "defender"), "final_damage").value = R.copy($.reflect);
          }
          $.result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "defender"), R.slot($, "attacker"), $.def_active, false));
          R.remove($.attacker, "gg_flag");
          c.f.title_reward_half_hp(R.slot($, "attacker"), $.before);
          return $.result;
        }
        c.f.title_reward_half_hp(R.slot($, "attacker"), $.before);
        if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("severe_enabled")) && R.bool(c.f.severe_enabled()))) && R.bool(R.eq(R.int((R.lookup($.attacker, "type", true) ?? 0)), 19, true)))) && R.bool(R.eq((R.lookup($.attacker, "name", true) ?? ""), "⟦n00032⟧", true))))) {
          $.places = R.copy(c.f.get_safe_plslist());
          $.places = R.copy(c.f.array_values(c.f.array_diff($.places, R.list([R.copy(R.at($.attacker, "pls"))]))));
          if (R.bool($.places)) {
            R.child(R.slot($, "attacker"), "pls").value = R.copy(R.at($.places, c.f.array_rand($.places)));
            R.child(R.slot($, "attacker"), "erc_retreat").value = 1;
            c.f.addnews($.now, "hongmu_retreat", R.at($.attacker, "name"), R.at($.attacker, "pls"));
            return 0;
          }
        }
        return 1;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\get_attr_wepbase", function rule_revcombat_get_attr_wepbase(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","wep_kind"], [0,1]);
      if (_args.length <= 3) $.wep_kind = "";
      try {
        c.f["revattr\\get_wep_kind"](R.slot($, "pd"));
        R.child(R.slot($, "pd"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pd")));
        R.child(R.slot($, "pd"), "wep_name").value = R.copy(R.at($.pd, "wep"));
        c.f["revattr\\get_wep_kind"](R.slot($, "pa"), $.wep_kind, R.at($.pd, "wep_range"));
        c.f["revattr\\get_attr_bskills"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
        R.child(R.slot($, "pa"), "wep_name").value = R.copy(R.at($.pa, "wep"));
        c.f["revattr\\get_attr_passive_skills"](R.slot($, "pd"), R.slot($, "pa"), $.active);
        c.f["revattr\\get_attr_passive_skills"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        R.child(R.slot($, "pd"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pd")));
        R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
        if (R.bool((R.lookup($.pa, "bskill_c25_net") != null))) {
          R.child(R.slot($, "pa"), "wep_kind").value = "D";
          R.child(R.slot($, "pa"), "wep_range").value = 1;
          R.child(R.slot($, "pa"), "wep_skill").value = R.copy(R.at($.pa, "wd"));
          R.child(R.slot($, "pa"), "wep_name").value = "⟪023386⟫";
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\combat_prepare_events", function rule_revcombat_combat_prepare_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00035⟧")))) || R.bool((R.bool(R.eq(R.at($.pd, "type"), 89)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00035⟧"))))))) {
          c.f["revattr\\attr_extra_89_100lifecat"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00036⟧"))))) {
          $.flag = R.copy(c.f["revattr\\attr_extra_89_cagedbird"](R.slot($, "pa"), R.slot($, "pd"), $.active));
          if (R.bool((R.cmp($.flag, 0) < 0))) {
            return $.flag;
          }
        } else if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 89)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00036⟧"))))) {
          $.flag = R.copy(c.f["revattr\\attr_extra_89_cagedbird"](R.slot($, "pd"), R.slot($, "pa"), $.active));
          if (R.bool((R.cmp($.flag, 0) < 0))) {
            return $.flag;
          }
        }
        if (R.bool(R.at($.pa, "type"))) {
          c.f.npc_changewep_rev(R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "arbs")))) && R.bool(R.eq(R.at($.pa, "arb"), "⟦i00730⟧"))))) {
          c.f["revattr\\attr_ach53_check"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "arbs")))) && R.bool(R.eq(R.at($.pd, "arb"), "⟦i00730⟧"))))) {
          c.f["revattr\\attr_ach53_check"](R.slot($, "pd"), R.slot($, "pa"), $.active);
        }
        $.quest_flag = R.copy(c.f.quest_combat_prepare_events(R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool((R.cmp($.quest_flag, 0) < 0))) {
          return $.quest_flag;
        }
        return 1;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\combat_prepare_logs", function rule_revcombat_combat_prepare_logs(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "message"))))) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("duelShout",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm")),words:R.str(R.at($.pa,"message"))}))+'</span>'+"<br>");
          if (R.bool(!R.bool(R.at($.pd, "type")))) {
            $.w_log = '<span class="lime">'+R.str(event("tauntIn",{enemy:R.str(npcCaption($.pa)),text:R.str(R.at($.pa,"message"))}))+'</span>'+"<br>";
            c.f.logsave(R.at($.pd, "pid"), $.now, $.w_log, "c");
          }
        }
        if (R.bool($.active)) {
          if (R.bool((R.lookup($.pa, "is_chase") != null))) {
            R.modify(R.slot($,"log"),".",duelOpening("duelChase",R.at($.pa,"nm"),R.at($.pd,"nm"),"defend")+"<br>");
          } else if (R.bool((R.lookup($.pa, "is_dfight") != null))) {
            R.modify(R.slot($,"log"),".",duelOpening("duelFirst",R.at($.pa,"nm"),R.at($.pd,"nm"),"defend")+"<br>");
          } else if (R.bool((R.lookup($.pa, "is_coveratk") != null))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(duelOpening("duelCover",R.at($.pa,"nm"),R.at($.pd,"nm"),"defend"))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",duelOpening("duelAttack",R.at($.pa,"nm"),R.at($.pd,"nm"),"defend")+"<br>");
          }
        } else {
          if (R.bool((R.lookup($.pa, "is_chase") != null))) {
            R.modify(R.slot($,"log"),".",duelOpening("duelChase",R.at($.pa,"nm"),R.at($.pd,"nm"),"attack")+"<br>");
          } else if (R.bool((R.lookup($.pa, "is_dfight") != null))) {
            R.modify(R.slot($,"log"),".",duelOpening("duelJump",R.at($.pa,"nm"),R.at($.pd,"nm"),"attack")+"<br>");
          } else if (R.bool((R.lookup($.pa, "is_coveratk") != null))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(duelOpening("duelCover",R.at($.pa,"nm"),R.at($.pd,"nm"),"defend"))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",duelOpening("duelRush",R.at($.pa,"nm"),R.at($.pd,"nm"),"attack")+"<br>");
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "change_wep_log"))))) {
          R.modify(R.slot($, "log"), ".", R.at($.pa, "change_wep_log"));
          R.remove($.pa, "change_wep_log");
        }
        if (R.bool(R.at($.pa, "type"))) {
          R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pa"), R.slot($, "pd"), "attack"));
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\attack_result_events", function rule_revcombat_attack_result_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
        R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 19)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00033⟧"))))) {
          c.f["revattr\\attr_extra_19_azure"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.lookup($.pa, "skill_c1_burnsp") != null))) {
          R.child(R.slot($, "pd"), "sp").value = R.copy(c.f.max((R.num(R.at($.pd, "sp")) - R.num(c.f.round(R.arithmetic((R.num(R.at($.pa, "final_damage")) * R.num(2)), "/", 3)))), 1));
        }
        if (R.bool((R.lookup($.pa, "skill_c1_crit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c1_crit", $.pa));
          $.sk_lst = R.copy(c.f.get_skillvars("c1_crit", "stuntime", $.sk_lvl));
          $.flag = R.copy(c.f["revattr\\get_skillinf_rev"](R.slot($, "pd"), "inf_dizzy", $.sk_lst));
          if (R.bool($.flag)) {
            if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.eq(R.at($.pd, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($, "pd"), "logsave"), ".", "⟪023399⟫<br>");
            } else if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($,"pa"),"logsave"),".",event("stunOtherLog",{name:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>'})+"<br>");
            }
          }
        }
        if (R.bool((R.lookup($.pa, "bskill_c7_electric") != null))) {
          if (R.bool(!R.eq(c.f.strpos(R.at($.pd, "inf"), "e"), false, true))) {
            $.flag = R.copy(c.f["revattr\\get_skillinf_rev"](R.slot($, "pd"), "inf_dizzy", c.f.get_skillvars("c7_electric", "lasttimes")));
            if (R.bool($.flag)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeParalyze",{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
              if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.eq(R.at($.pd, "nm"), "⟦v00003⟧"))))) {
                R.modify(R.child(R.slot($, "pd"), "logsave"), ".", "⟪023404⟫<br>");
              } else if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))))) {
                R.modify(R.child(R.slot($,"pa"),"logsave"),".",event("strikeCurrentReport",{target:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>'})+"<br>");
              }
            }
          } else {
            $.infr = R.copy(c.f.get_skillvars("c7_electric", "infr"));
            $.dice = R.copy(c.f.diceroll(99));
            if (R.bool((R.cmp($.dice, $.infr) < 0))) {
              $.flag = R.copy(c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "e"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelAfflict",{target:target(R.at($.pd,"nm")),status:R.at($.exdmginf,"e"),skill:"⟪001576⟫"}))+'</span>'+"<br>");
            } else {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardResist",R.at($.pd,"nm"),{skill:"⟪001576⟫"}))+'</span>'+"<br>");
            }
          }
        }
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_emp") != null)) && R.bool((R.cmp(R.at($.pa, "bskill_c7_emp"), 1) > 0))))) {
          if (R.bool(!R.eq(c.f.strpos(R.at($.pd, "inf"), "e"), false, true))) {
            $.flag = R.copy(c.f["revattr\\get_skillinf_rev"](R.slot($, "pd"), "inf_dizzy", c.f.get_skillvars("c7_electric", "lasttimes")));
            if (R.bool($.flag)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikePulse",{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
              if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.eq(R.at($.pd, "nm"), "⟦v00003⟧"))))) {
                R.modify(R.child(R.slot($, "pd"), "logsave"), ".", "⟪023411⟫<br>");
              } else if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))))) {
                R.modify(R.child(R.slot($,"pa"),"logsave"),".",event("strikePulseReport",{target:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>'})+"<br>");
              }
            }
          } else {
            $.flag = R.copy(c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "e"));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelAfflict",{target:target(R.at($.pd,"nm")),status:R.at($.exdmginf,"e"),skill:"⟪001602⟫"}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.lookup($.pa, "skill_c8_infilt") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c8_infilt", $.pa));
          $.infr = R.copy(c.f.get_skillvars("c8_infilt", "infr", $.sk_lvl));
          $.dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.dice, $.infr) < 0))) {
            $.flag = R.copy(c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "p"));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.check_item_edit_event($.pa, R.slot($, "pd"), "c8_infilt");
            if (R.bool($.flag)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelAfflict",{target:target(R.at($.pd,"nm")),status:R.at($.exdmginf,"p"),skill:"⟪001615⟫"}))+'</span>'+"<br>");
            } else {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardDoubt",R.at($.pd,"nm"),{skill:"⟪001615⟫"}))+'</span>'+"<br>");
            }
          } else {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardResist",R.at($.pd,"nm"),{skill:"⟪001615⟫"}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.lookup($.pa, "skill_tl_cursetouch") != null))) {
          $.curse_obbs = R.copy(c.f.get_skillvars("tl_cursetouch", "curse_obbs"));
          $.curserate = R.copy(c.f.get_skillvars("tl_cursetouch", "curserate"));
          $.dice = R.copy(c.f.diceroll(99));
          if (R.bool(c.f.in_array("V", R.at($.pa, "ex_keys")))) {
            R.modify(R.slot($, "curse_obbs"), "*", $.curserate);
          }
          if (R.bool((R.cmp($.dice, $.curse_obbs) < 0))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            $.flag = R.copy(c.f.check_item_edit_event($.pa, R.slot($, "pd"), "tl_cursetouch"));
            if (R.bool($.flag)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeCurse",{skill:"⟪001965⟫",target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            }
          }
        }
        c.f.vanity_confess_hit(R.slot($, "pa"), R.slot($, "pd"), $.active);
        if (R.bool((R.lookup($.pa, "bskill_tl_pickpocket") != null))) {
          $.picklimit = R.copy(c.f.get_skillvars("tl_pickpocket", "picklimit"));
          $.earn = R.copy(c.f.round(R.arithmetic((R.num(R.at($.pd, "money")) * R.num(c.f.rand(0, $.picklimit))), "/", 100)));
          if (R.bool(R.eq($.earn, 0))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("duelTakeNone",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          } else {
            R.modify(R.child(R.slot($, "pd"), "money"), "-", $.earn);
            R.modify(R.child(R.slot($, "pa"), "money"), "+", $.earn);
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelTake",{target:target(R.at($.pd,"nm")),cash:$.earn}))+'</span>'+"<br>");
            if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.eq(R.at($.pd, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($,"pd"),"logsave"),".",event("pickpocketLoss",{cash:$.earn})+"<br>");
            } else if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($,"pa"),"logsave"),".",event("duelTake",{target:npcCaption($.pd),cash:$.earn})+"<br>");
            }
          }
        }
        if (R.bool((R.bool((R.lookup($.pd, "skill_c9_iceheart") != null)) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "inf"))))))) {
          $.purify = R.copy(c.f.get_skillvars("c9_iceheart", "purify"));
          $.now_inf = R.copy(c.f.str_split(R.at($.pd, "inf")));
          $.purify = R.copy(c.f.min($.purify, c.f.count($.now_inf)));
          _loop7: for (($.p = 0); R.bool(((R.cmp($.p, $.purify) < 0))); R.increment(R.slot($, "p"), 1, true)) {
            c.tick();
            $.heal_inf = R.copy(R.at($.now_inf, $.p));
            $.flag = R.copy(c.f["revattr\\heal_inf_rev"](R.slot($, "pd"), $.heal_inf));
            if (R.bool($.flag)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("duelCalm",R.at($.pd,"nm"),{status:R.at($.exdmginf,$.heal_inf)}))+'</span>'+"<br>");
              R.child(R.slot($, "pd"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.pd, "rage"), c.f.get_skillvars("c9_iceheart", "ragegain"))));
            }
          }
        }
        if (R.bool((R.bool((R.bool((R.lookup($.pd, "skill_c6_godbless") != null)) && R.bool(!R.bool(R.lookup($.pd, "skill_buff_godbless"))))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "final_damage"))))))) {
          $.actmhp = R.copy(c.f.get_skillvars("c6_godbless", "actmhp"));
          if (R.bool((R.bool((R.cmp(R.at($.pa, "final_damage"), (R.num(R.at($.pd, "mhp")) * R.num(R.arithmetic($.actmhp, "/", 100)))) >= 0)) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0))))) {
            c.f.getclubskill("buff_godbless", R.child(R.slot($, "pd"), "clbpara"));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardGrace",{whose:possessive(R.at($.pd,"nm"),true),skill:"⟪001540⟫"}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.lookup($.pa, "askill_c20_sparkle") != null))) {
          $.sk = "c20_sparkle";
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = R.copy(c.f.get_skillvars($.sk, "tpr"));
          if (R.bool((R.cmp($.dice, $.obbs) < 0))) {
            R.child(R.slot($, "pa"), "askill_c20_sparkle").value = 2;
            $.plslist = R.copy(c.f.erc_teleport_places($.pd));
            $.sp_pls = R.copy(R.at($.plslist, c.f.array_rand($.plslist)));
            $.sp_name = R.copy(c.f.erc_place_name($.pd, $.sp_pls));
            R.child(R.slot($, "pd"), "pls").value = R.copy($.sp_pls);
            R.child(R.slot($, "pd"), "tp_by_sparkle").value = R.copy($.sp_pls);
            if (R.bool(R.at($.pd, "type"))) {
              R.modify(R.child(R.slot($, "pd"), "hp"), "-", c.f.min((R.num(R.at($.pd, "hp")) - R.num(1)), c.f.rand(1, (R.num($.sp_pls) * R.num(10)))));
            } else {
              R.child(R.slot($, "pd"), "action").value = "tpmove";
              R.modify(R.child(R.slot($,"pd"),"logsave"),".",'<span class="grey">'+R.str(event("sparkReport",{name:npcCaption($.pa),place:$.sp_name}))+'</span>'+"<br>");
            }
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("sparkRelocate",{target:target(R.at($.pd,"nm")),place:$.sp_name}))+'</span>'+"<br>");
            c.f.addnews($.now, "sparklemove", R.at($.pa, "name"), R.at($.pd, "name"), $.sp_name);
            return null;
          }
        }
        if (R.bool(!R.bool(!R.bool(c.f.get_skillpara("c11_merc", "id", R.at($.pa, "clbpara")))))) {
          $.sk = "c11_merc";
          $.cancovers = R.copy(c.f.get_skillpara($.sk, "cancover", R.at($.pa, "clbpara")));
          const contracts=R.temp(R.list(R.keys($.cancovers)));
          c.f.shuffle(contracts);
          $.cancovers=R.dict(R.vals(contracts.value).flatMap(k=>[k,R.at($.cancovers,k)]));
          $.dice = R.copy(c.f.diceroll(99));
          const _loop8Source = $.cancovers;
          _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
            c.tick();
            $.mkey = _loop8Key;
            $.mcan = R.copy(_loop8Source[_loop8Key]);
            if (R.bool($.mcan)) {
              $.mcps = R.copy(R.at(c.f.get_skillpara($.sk, "coverp", R.at($.pa, "clbpara")), $.mkey));
              if (R.bool((R.cmp($.dice, $.mcps) < 0))) {
                const id=R.at(c.f.get_skillpara($.sk, "id", R.at($.pa, "clbpara")), $.mkey);
                if (!canAssist($.pa,c.options.db.mercenaryPosition(c.globals.tablepre,id))) continue;
                R.put($.pa,"coveratk_flag",id);
                break _loop8;
              }
            }
          }
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.pa, "coveratk_flag"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "zombieid"))))))) {
          $.cover_obbs = 50;
          $.cover_dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.cover_dice, $.cover_obbs) < 0))) {
            $.mate_list = R.copy(R.at(R.at($.pa, "clbpara"), "mate"));
            c.f.shuffle(R.slot($, "mate_list"));
            const _loop9Source = $.mate_list;
            _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
              c.tick();
              $.mid = R.copy(_loop9Source[_loop9Key]);
              $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
              if (!canAssist($.pd,$.mdata) || !canAssist($.pa,$.mdata)) {
                continue _loop9;
              }
              R.child(R.slot($, "pa"), "coveratk_flag").value = R.copy($.mid);
              break _loop9;
            }
          }
        }
        $.quest_flag = R.copy(c.f.quest_attack_result_events(R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool((R.cmp($.quest_flag, 0) < 0))) {
          return $.quest_flag;
        }
        if (R.bool((R.bool(c.f.ai93_hitrun(R.slot($, "pa"), R.slot($, "pd"))) || R.bool(c.f.ai93_react(R.slot($, "pa"), R.slot($, "pd")))))) {
          return (-R.num(1));
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\attack_check_can_loop", function rule_revcombat_attack_check_can_loop(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "flash_tickled")))) && R.bool(!R.bool((R.lookup($.pa, "binglai_roll") != null)))))) {
          return 0;
        }
        $.loop = 0;
        if (R.bool((R.lookup($.pa, "binglai_roll") != null))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "binglai_hits"))))) {
            R.increment(R.child(R.slot($, "pa"), "binglai_hits"), -1, true);
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("strikePan",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            $.loop = 1;
          } else {
            R.remove($.pa, "binglai_roll");
            R.remove($.pa, "binglai_hits");
          }
        }
        if (R.bool((R.bool(!R.bool($.loop)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "c24_rapid"))))))) {
          R.remove($.pa, "c24_rapid");
          $.loop = 1;
        }
        if (R.bool((R.bool(!R.bool($.loop)) && R.bool((R.lookup($.pa, "bskill_c5_double") != null))))) {
          R.remove($.pa, "bskill_c5_double");
          R.remove($.pa, "bskilllog");
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeDouble",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
          $.loop = 1;
        }
        if (R.bool((R.bool(!R.bool($.loop)) && R.bool((R.lookup($.pa, "skill_c12_swell") != null))))) {
          R.increment(R.child(R.slot($, "pa"), "skill_c12_swell"), -1, true);
          if (R.bool(!R.bool(R.lookup($.pa, "skill_c12_swell")))) {
            R.remove($.pa, "skill_c12_swell");
          }
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("strikeDash",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          $.loop = 1;
        }
        if (R.bool((R.bool(!R.bool($.loop)) && R.bool((R.lookup($.pa, "skill_c13_quick") != null))))) {
          $.sk_dice = R.copy(c.f.diceroll(99));
          $.sk_obbs = R.copy(c.f.get_skillvars("c13_quick", "rapidr", c.f.get_skilllvl("c13_quick", $.pa)));
          if (R.bool((R.lookup($.pa, "bskill_c13_wingchun") != null))) {
            R.modify(R.slot($, "sk_obbs"), "+", c.f.get_skillvars("c13_wingchun", "rapidr", c.f.get_skilllvl("c13_wingchun", $.pa)));
          }
          if (R.bool((R.lookup($.pa, "skill_buff_duel") != null))) {
            R.modify(R.slot($, "sk_obbs"), "+", c.f.get_skillvars("buff_duel", "rapidr"));
          }
          if (R.bool((R.cmp($.sk_dice, $.sk_obbs) <= 0))) {
            R.increment(R.child(R.slot($, "pa"), "skill_c13_quick"), -1, true);
            if (R.bool(!R.bool(R.lookup($.pa, "skill_c13_quick")))) {
              R.remove($.pa, "skill_c13_quick");
            }
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("strikePunch",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
            $.loop = 1;
          }
        }
        if (R.bool((R.bool((R.bool($.loop) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskill")))))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("bskill_") + R.str(R.at($.pa, "bskill")))))))))) {
          R.remove($.pa, (R.str("bskill_") + R.str(R.at($.pa, "bskill"))));
          R.remove($.pa, "bskill");
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskilllog"))))) {
            R.remove($.pa, "bskilllog");
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskilllog2"))))) {
            R.remove($.pa, "bskilllog2");
          }
        }
        return $.loop;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\attack_check_can_counter", function rule_revcombat_attack_check_can_counter(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pd, 803))))) {
          R.child(R.slot($, "pd"), "cannot_counter_log").value = "⟪023435⟫";
          return 0;
        }
        if (R.bool((R.lookup($.pa, "is_coveratk") != null))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("outnumbered",R.at($.pd,"nm"),{});
          return 0;
        }
        if (R.bool((R.lookup($.pa, "bskill_c1_stalk") != null))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("noCounter",R.at($.pd,"nm"),{});
          return 0;
        }
        if (R.bool((R.bool((R.lookup($.pa, "askill_c19_dispel") != null)) && R.bool(R.eq(R.at($.pa, "askill_c19_dispel"), 2))))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=event("strikeSpare",{target:target(R.at($.pd,"nm"))})+"<br>⟪023440⟫";
          return 0;
        }
        if (R.bool((R.lookup($.pd, "tp_by_sparkle") != null))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("warpAway",R.at($.pd,"nm"),{})+"<br>";
          return 0;
        }
        if (R.bool((R.lookup($.pd, "skill_inf_dizzy") != null))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("counterStun",R.at($.pd,"nm"),{});
          return 0;
        }
        if (R.bool((R.bool(R.eq(R.at($.pd, "pose"), 5)) || R.bool(R.eq(R.at($.pd, "tactic"), 4))))) {
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("counterStance",R.at($.pd,"nm"),{});
          return 0;
        }
        if (R.bool(R.eq(R.at($.pd, "pose"), 7))) {
          R.child(R.slot($, "pd"), "pose").value = 2;
          R.child(R.slot($,"pd"),"cannot_counter_log").value=asActor("sentryRage",R.at($.pd,"nm"),{});
          return 0;
        }
        $.range_flag = R.copy(c.f["revcombat\\calc_counter_range"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool(!R.bool($.range_flag))) {
          R.child(R.slot($, "pd"), "cannot_counter").value = "cannot";
          R.child(R.slot($,"pd"),"cannot_counter_log").value='<span class="red">'+R.str(asActor("counterRange",R.at($.pd,"nm"),{}))+'</span>'+"<br>";
          return 0;
        } else {
          $.counter = R.copy(c.f["revcombat\\calc_counter_rate"](R.slot($, "pa"), R.slot($, "pd"), $.active));
          $.counter_dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.counter_dice, $.counter) < 0))) {
            return 1;
          } else {
            R.child(R.slot($, "pd"), "cannot_counter").value = "escape";
            R.child(R.slot($,"pd"),"cannot_counter_log").value='<span class="red">'+R.str(asActor("counterFailed",R.at($.pd,"nm"),{}))+'</span>'+"<br>";
            return 0;
          }
        }
        return 1;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.calc.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.calc.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr_extra.func.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
  }
  return 1;
}
