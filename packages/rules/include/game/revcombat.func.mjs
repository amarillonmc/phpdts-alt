import {npcCaption} from "../../../engine/combat-text.mjs"
import {asActor,duelOpening,target,defeated,duelDamage,possessive} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revcombat.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revcombat\\rev_combat_prepare", function rule_revcombat_rev_combat_prepare(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","wep_kind","log_print"], [0,1]);
      if (_args.length <= 3) $.wep_kind = "";
      if (_args.length <= 4) $.log_print = 1;
      try {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
        if (R.bool((R.bool(R.eq(c.f.strpos($.wep_kind, "bskill_set_"), 0, true)) && R.bool(!R.bool(c.f["revcombat\\can_use_set_attack"]($.pa, c.f.substr($.wep_kind, 7))))))) {
          R.modify(R.slot($, "log"), ".", "⟪023193⟫<br>");
          return null;
        }
        if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool((R.bool(R.eq(R.int(R.at($.pa, "type")), 36, true)) || R.bool(R.eq(R.int(R.at($.pd, "type")), 36, true))))))) {
          R.modify(R.slot($, "log"), ".", "⟪023341⟫<br>");
          return null;
        }
        if (R.bool((R.bool(c.f.function_exists("ruleset_combat_allowed_hook")) && R.bool(!R.bool(c.f.ruleset_combat_allowed_hook(R.slot($, "pa"), R.slot($, "pd"))))))) {
          R.modify(R.slot($, "log"), ".", "⟪023342⟫<br>");
          return null;
        }
        R.child(R.slot($, "pa"), "action").value = R.copy((R.child(R.slot($, "pd"), "action").value = ""));
        R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pa, "clbpara")));
        R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pd, "clbpara")));
        R.child(R.slot($, "pa"), "weppara").value = R.copy(c.f.get_itmpara(R.at($.pa, "weppara")));
        R.child(R.slot($, "pd"), "weppara").value = R.copy(c.f.get_itmpara(R.at($.pd, "weppara")));
        R.child(R.slot($, "pa"), "wep2para").value = R.copy(c.f.get_itmpara(R.at($.pa, "wep2para")));
        R.child(R.slot($, "pd"), "wep2para").value = R.copy(c.f.get_itmpara(R.at($.pd, "wep2para")));
        R.child(R.slot($, "pa"), "arbpara").value = R.copy(c.f.get_itmpara(R.at($.pa, "arbpara")));
        R.child(R.slot($, "pd"), "arbpara").value = R.copy(c.f.get_itmpara(R.at($.pd, "arbpara")));
        R.child(R.slot($, "pa"), "arhpara").value = R.copy(c.f.get_itmpara(R.at($.pa, "arhpara")));
        R.child(R.slot($, "pd"), "arhpara").value = R.copy(c.f.get_itmpara(R.at($.pd, "arhpara")));
        R.child(R.slot($, "pa"), "arapara").value = R.copy(c.f.get_itmpara(R.at($.pa, "arapara")));
        R.child(R.slot($, "pd"), "arapara").value = R.copy(c.f.get_itmpara(R.at($.pd, "arapara")));
        R.child(R.slot($, "pa"), "arfpara").value = R.copy(c.f.get_itmpara(R.at($.pa, "arfpara")));
        R.child(R.slot($, "pd"), "arfpara").value = R.copy(c.f.get_itmpara(R.at($.pd, "arfpara")));
        R.child(R.slot($, "pa"), "artpara").value = R.copy(c.f.get_itmpara(R.at($.pa, "artpara")));
        R.child(R.slot($, "pd"), "artpara").value = R.copy(c.f.get_itmpara(R.at($.pd, "artpara")));
        if (R.bool($.log_print)) {
          if (R.bool($.active)) {
            c.f.init_battle_rev($.pa, $.pd, 1);
            $.battle_title = "⟪010186⟫";
          } else {
            c.f.init_battle_rev($.pd, $.pa, 1);
            $.battle_title = "⟪023343⟫";
          }
          $.main = "battle_rev";
        }
        if (R.bool(R.eq(c.f.strpos($.wep_kind, "bskill_"), 0, true))) {
          $.bskill = R.copy(c.f.substr($.wep_kind, 7));
          R.child(R.slot($, "pa"), "bskill").value = R.copy($.bskill);
          $.wep_kind = "";
        }
        R.child(R.slot($, "pa"), "nm").value = R.copy((R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool($.active))) ? "⟦v00003⟧" : npcCaption($.pa)));
        R.child(R.slot($, "pd"), "nm").value = R.copy((R.bool((R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.bool($.active)))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧", true)))) ? "⟦v00003⟧" : npcCaption($.pd)));
        c.f.erc_prepare(R.slot($, "pa"), R.slot($, "pd"));
        if (R.bool(c.f.function_exists("race_action"))) {
          c.f.race_action(R.slot($, "pa"), "combat");
          c.f.race_action(R.slot($, "pd"), "combat");
        }
        c.f["revcombat\\get_attr_wepbase"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.wep_kind);
        c.f["revcombat\\rev_combat"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.log_print);
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\rev_combat", function rule_revcombat_rev_combat(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","log_print"], [0,1]);
      if (_args.length <= 3) $.log_print = 1;
      try {
        let _jump = null;
        _flow: while (true) {
          c.tick();
          if (!_jump) {
            R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
            R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
            R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
            R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
            R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
            R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
            R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
            R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
            R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
            R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
            R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
            R.alias(R.slot($, "chase_obbs"), R.slot(c.globals, "chase_obbs"));
            R.alias(R.slot($, "dfight_obbs"), R.slot(c.globals, "dfight_obbs"));
            $.before_pa = R.copy(R.at($.pa, "hp"));
            $.before_pd = R.copy(R.at($.pd, "hp"));
            R.remove($.pa, "ai93_panic_done");
            R.remove($.pd, "ai93_panic_done");
            R.remove($.pa, "c24_verdict_done");
            R.remove($.pa, "c24_rapid");
            R.remove($.pa, "c24_selfshot");
            R.remove($.pa, "c24_self_damage");
            R.remove($.pa, "overrainbow_damage");
            R.remove($.pd, "c24_verdict_done");
            R.remove($.pd, "c24_rapid");
            R.remove($.pd, "overrainbow_damage");
            if (R.bool(R.eq(R.at($.pa, "club"), 24))) {
              R.remove($.pa, "is_counter");
            }
            const _loop1Source = $.hplsinfo;
            _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
              c.tick();
              $.hgroup = _loop1Key;
              $.hpls = R.copy(_loop1Source[_loop1Key]);
              R.modify(R.slot($, "plsinfo"), "+", $.hpls);
            }
            $.cp_flag = R.copy(c.f["revcombat\\combat_prepare_events"](R.slot($, "pa"), R.slot($, "pd"), $.active));
            if (R.bool((R.cmp($.cp_flag, 0) < 0))) {
              _jump = "battle_finish_flag"; continue _flow;
            }
            c.f["revcombat\\combat_prepare_logs"](R.slot($, "pa"), R.slot($, "pd"), $.active);
            c.f.fcg_battle_begin(R.slot($, "pa"));
            c.f.fcg_battle_begin(R.slot($, "pd"));
            c.f.flash_skills_battle_begin(R.slot($, "pa"), R.slot($, "pd"));
            if (R.bool((R.bool(!R.bool(c.f.fcg_battle_opening(R.slot($, "pa"), R.slot($, "pd"), $.active, true))) || R.bool(!R.bool(c.f.fcg_battle_opening(R.slot($, "pd"), R.slot($, "pa"), (R.num(1) - R.num($.active)), false)))))) {
              _jump = "battle_finish_flag"; continue _flow;
            }
            c.f.title_battle_prepare(R.slot($, "pa"), $.pd, true, $.active);
            c.f.title_battle_prepare(R.slot($, "pd"), $.pa, false, $.active);
            R.child(R.slot($, "pa"), "club23_landed").value = R.copy((R.child(R.slot($, "pd"), "club23_landed").value = false));
            R.child(R.slot($, "pa"), "club23_memory_hit").value = R.copy((R.child(R.slot($, "pd"), "club23_memory_hit").value = false));
            $.att_result = 1;
            $.def_dmg = 0;
            $.sis_pvp_peace = (R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(!R.bool(R.lookup($.pd, "type"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sunisshining", true), R.at($.pa, "pls"))))));
            $.att_dmg = R.copy((R.bool($.sis_pvp_peace) ? 0 : c.f.club23_death_damage(R.slot($, "pa"), R.slot($, "pd"))));
            if (R.bool((R.cmp($.att_dmg, 0) > 0))) {
              $.att_dmg = R.copy(c.f.erc_damage(R.slot($, "pa"), R.slot($, "pd"), $.att_dmg));
              R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.pd, "hp")) - R.num($.att_dmg))));
              c.f["revcombat\\checkdmg"](R.at($.pa, "name"), R.at($.pd, "name"), $.att_dmg);
              $.att_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pa"), R.slot($, "pd"), $.active));
              _jump = "combat_damage_finished"; continue _flow;
            }
            $.def_dmg = R.copy((R.bool($.sis_pvp_peace) ? 0 : c.f.club23_death_damage(R.slot($, "pd"), R.slot($, "pa"))));
            if (R.bool((R.cmp($.def_dmg, 0) > 0))) {
              $.def_dmg = R.copy(c.f.erc_damage(R.slot($, "pd"), R.slot($, "pa"), $.def_dmg));
              R.child(R.slot($, "pa"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.pa, "hp")) - R.num($.def_dmg))));
              c.f["revcombat\\checkdmg"](R.at($.pd, "name"), R.at($.pa, "name"), $.def_dmg);
              $.def_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pd"), R.slot($, "pa"), (R.num(1) - R.num($.active))));
              _jump = "combat_damage_finished"; continue _flow;
            }
            if (R.bool((R.lookup($.pa, "bskill_set_xhl") != null))) {
              $.report = R.list([
                R.list(["⟦i01149⟧", "WF", 120, 80, "cw", "⟪023344⟫"]),
                R.list(["⟦i01147⟧", "WK", 120, 80, "cw", "⟪023345⟫"]),
                R.list(["⟦i01148⟧", "WG", 120, 80, "cwo", "⟪023346⟫"]),
                R.list(["⟦i01144⟧", "WC", 120, 80, "cw", "⟪023347⟫"]),
                R.list(["⟦i01146⟧", "WP", 120, 80, "cw", "⟪023348⟫"]),
                R.list(["⟦i01145⟧", "WD", 120, 80, "cwd", "⟪023349⟫"])
              ]);
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("reportStart",{name:npcCaption($.pa)}))+'</span>'+"<br>");
              $.report_damage = 0;
              if (R.bool(!R.bool(R.at($.pd, "type")))) {
                R.child(R.slot($, "pd"), "logsave").value = (R.str((R.str((R.lookup($.pd, "logsave", true) ?? "")) + R.str(c.f.implode("", c.f.array_column($.report, 5))))) + R.str("⟪023351⟫<br>"));
              }
              c.f.destory_single_equip(R.slot($, "pa"), "art");
              c.f.reload_set_items(R.slot($, "pa"));
            }
          }
          if (_jump === "att_loop_flag") _jump = null;
          if (!_jump) {
            $.weapon = R.copy((R.bool(($.report != null)) ? c.f.array_shift(R.slot($, "report")) : null));
            if (R.bool($.weapon)) {
              R.modify(R.slot($, "log"), ".", (R.str(R.at($.weapon, 5)) + R.str("<br>")));
            }
            $.proto = (R.bool((R.lookup($.pd, "skill_set_proto") != null)) && R.bool(c.f.set_skill_equipped($.pd, "set_proto")));
            $.att_dmg = R.copy(c.f["revcombat\\attack_with_set"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.weapon));
            $.att_result = 1;
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "c25_net_settled"))))) {
              $.att_result = R.copy((R.bool(!R.bool(R.lookup($.pa, "c25_net_stop"))) ? 1 : 0));
              if (R.bool((R.bool($.att_result) && R.bool(c.f.erc_after_damage(R.slot($, "pa"), R.slot($, "pd")))))) {
                $.att_result = 0;
              }
              if (R.bool((R.bool($.att_result) && R.bool((R.bool(c.f.ai93_hitrun(R.slot($, "pa"), R.slot($, "pd"))) || R.bool(c.f.ai93_react(R.slot($, "pa"), R.slot($, "pd")))))))) {
                $.att_result = 0;
              }
            } else if (R.bool((R.lookup($.pa, "c24_self_damage") != null))) {
              R.child(R.slot($, "pa"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.pa, "hp")) - R.num(R.at($.pa, "c24_self_damage")))));
              R.remove($.pa, "c24_self_damage");
              if (R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0))) {
                $.att_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pd"), R.slot($, "pa"), (R.num(1) - R.num($.active))));
              }
            } else if (R.bool((R.lookup($.pa, "gg_flag") != null))) {
              R.child(R.slot($, "pa"), "hp").value = 0;
              $.att_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pd"), R.slot($, "pa"), $.active));
            } else if (R.bool(!R.bool(!R.bool($.att_dmg)))) {
              $.att_result = R.copy(c.f["revcombat\\weapon_damage_result"](R.slot($, "pa"), R.slot($, "pd"), $.active, R.slot($, "att_dmg"), $.proto));
              if (R.bool(!R.bool(c.f["revcombat\\settle_overrainbow_damage"](R.slot($, "pa"), R.slot($, "pd"), (R.num(1) - R.num($.active)))))) {
                $.att_result = 0;
              }
            } else if (R.bool((R.bool(c.f.ai93_hitrun(R.slot($, "pa"), R.slot($, "pd"))) || R.bool(c.f.ai93_react(R.slot($, "pa"), R.slot($, "pd")))))) {
              $.att_result = 0;
            }
            if (R.bool((R.lookup($.pa, "set_strike") != null))) {
              c.f["revcombat\\finish_set_strike"](R.slot($, "pa"));
            }
            if (R.bool((R.bool($.att_result) && R.bool(!R.bool(c.f.fcg_battle_after_attack(R.slot($, "pa"), R.slot($, "pd"), c.f.max(0, $.att_dmg), $.active)))))) {
              $.att_result = 0;
            }
            if (R.bool((R.bool($.att_result) && R.bool(!R.bool(c.f.flash_skills_after_attack(R.slot($, "pa"), R.slot($, "pd"), c.f.max(0, $.att_dmg), $.active)))))) {
              $.att_result = 0;
            }
            if (R.bool(($.report != null))) {
              R.modify(R.slot($, "report_damage"), "+", c.f.max(0, $.att_dmg));
              if (R.bool((R.bool((R.bool((R.bool($.att_result) && R.bool($.report))) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0))))) {
                _jump = "att_loop_flag"; continue _flow;
              }
              const _loop2Source = $.report;
              _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
                c.tick();
                $.line = R.copy(_loop2Source[_loop2Key]);
                R.modify(R.slot($, "log"), ".", (R.str(R.at($.line, 5)) + R.str("<br>")));
              }
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023351⟫</span><br>");
            } else if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.att_result))) && R.bool(!R.bool(R.lookup($.pa, "c25_net_settled"))))) && R.bool(!R.bool((R.lookup($.pa, "bskill_set_card") != null)))))) {
              $.att_loop = R.copy(c.f["revcombat\\attack_check_can_loop"](R.slot($, "pa"), R.slot($, "pd"), $.active));
              if (R.bool($.att_loop)) {
                _jump = "att_loop_flag"; continue _flow;
              }
            }
            if (R.bool((R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)) && R.bool(!R.bool(!R.bool($.att_result)))))) {
              $.counter_flag = R.copy(c.f["revcombat\\attack_check_can_counter"](R.slot($, "pa"), R.slot($, "pd"), $.active));
              if (R.bool($.counter_flag)) {
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("duelCounter",R.at($.pd,"nm"),{}))+'</span>'+"<br>");
                if (R.bool(R.at($.pd, "type"))) {
                  c.f.npc_changewep_rev(R.slot($, "pd"), R.slot($, "pa"), $.active);
                  if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "change_wep_log"))))) {
                    R.modify(R.slot($, "log"), ".", R.at($.pd, "change_wep_log"));
                    R.remove($.pd, "change_wep_log");
                  }
                  R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pd"), R.slot($, "pa"), "defend"));
                }
                R.child(R.slot($, "pd"), "is_counter").value = 1;
                $.proto = (R.bool((R.lookup($.pa, "skill_set_proto") != null)) && R.bool(c.f.set_skill_equipped($.pa, "set_proto")));
                $.received = R.copy(c.f.max(0, (R.num($.before_pd) - R.num(R.at($.pd, "hp")))));
                $.def_dmg = R.copy(c.f["revcombat\\attack_with_set"](R.slot($, "pd"), R.slot($, "pa"), 1));
              } else {
                if (R.bool(R.at($.pd, "type"))) {
                  if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "cannot_counter"))))) {
                    R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pd"), R.slot($, "pa"), R.at($.pd, "cannot_counter")));
                  } else {
                    R.child(R.slot($, "pd"), "cannot_counter").value = 1;
                  }
                }
                R.child(R.slot($, "pd"), "cannot_counter_log").value = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.pd, "cannot_counter_log")))) ? R.at($.pd, "cannot_counter_log") : ('<span class="red">'+R.str(asActor("battleEscape",R.at($.pd,"nm"),{}))+'</span>'+"<br>")));
                R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(R.at($.pd, "cannot_counter_log")))) + R.str("</span><br>")));
              }
            }
            if (R.bool((R.lookup($.pd, "c24_self_damage") != null))) {
              R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max(0, (R.num(R.at($.pd, "hp")) - R.num(R.at($.pd, "c24_self_damage")))));
              R.remove($.pd, "c24_self_damage");
              if (R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0))) {
                $.def_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pa"), R.slot($, "pd"), $.active));
              }
            } else if (R.bool((R.lookup($.pd, "gg_flag") != null))) {
              R.child(R.slot($, "pd"), "hp").value = 0;
              $.def_result = R.copy(c.f["revcombat\\rev_combat_result"](R.slot($, "pa"), R.slot($, "pd"), $.active));
            } else if (R.bool(!R.bool(!R.bool($.def_dmg)))) {
              $.def_result = R.copy(c.f["revcombat\\weapon_damage_result"](R.slot($, "pd"), R.slot($, "pa"), (R.num(1) - R.num($.active)), R.slot($, "def_dmg"), $.proto));
              if (R.bool(!R.bool(c.f["revcombat\\settle_overrainbow_damage"](R.slot($, "pd"), R.slot($, "pa"), $.active)))) {
                $.def_result = 0;
              }
              if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)) && R.bool((R.cmp($.received, 0) > 0)))) && R.bool((R.cmp($.def_dmg, 0) > 0)))) && R.bool(c.f.title_reward_has($.pd, 99)))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "tr_99")))))) {
                R.child(R.child(R.slot($, "pd"), "clbpara"), "tr_99").value = 1;
                $.return = R.copy(c.f.min(500, c.f.round(R.arithmetic($.received, "/", 4))));
                if (R.bool((R.bool((R.bool($.def_result) && R.bool($.return))) && R.bool(!R.bool(c.f.fcg_direct_hit(R.slot($, "pd"), R.slot($, "pa"), $.return, (R.num(1) - R.num($.active)), "⟪005733⟫", false)))))) {
                  $.def_result = 0;
                }
              }
            } else if (R.bool((R.bool(!R.bool(!R.bool($.counter_flag))) && R.bool((R.bool(c.f.ai93_hitrun(R.slot($, "pd"), R.slot($, "pa"))) || R.bool(c.f.ai93_react(R.slot($, "pd"), R.slot($, "pa")))))))) {
              $.def_result = 0;
            }
            if (R.bool((R.lookup($.pd, "set_strike") != null))) {
              c.f["revcombat\\finish_set_strike"](R.slot($, "pd"));
            }
            if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.counter_flag))) && R.bool((R.bool(!R.bool(($.def_result != null))) || R.bool($.def_result))))) && R.bool(!R.bool(c.f.fcg_battle_after_attack(R.slot($, "pd"), R.slot($, "pa"), c.f.max(0, $.def_dmg), (R.num(1) - R.num($.active)))))))) {
              $.def_result = 0;
            }
            if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.counter_flag))) && R.bool((R.bool(!R.bool(($.def_result != null))) || R.bool($.def_result))))) && R.bool(!R.bool(c.f.flash_skills_after_attack(R.slot($, "pd"), R.slot($, "pa"), c.f.max(0, $.def_dmg), (R.num(1) - R.num($.active)))))))) {
              $.def_result = 0;
            }
            c.f.club23_vacancy(R.slot($, "pa"), R.slot($, "pd"));
          }
          if (_jump === "combat_damage_finished") _jump = null;
          if (!_jump) {
            if (R.bool((R.bool((R.bool($.att_result) && R.bool((R.bool(!R.bool(($.def_result != null))) || R.bool(!R.bool(!R.bool($.def_result))))))) && R.bool((R.bool((R.bool($.chase_obbs) || R.bool($.dfight_obbs))) || R.bool(c.f.erc_chase($.pa, $.pd))))))) {
              c.f["revcombat\\check_can_chase"](R.slot($, "pa"), R.slot($, "pd"), $.active);
            }
            $.att_dmg = R.copy((R.bool(!R.bool(!R.bool($.att_dmg))) ? $.att_dmg : 0));
            $.def_dmg = R.copy((R.bool(!R.bool(!R.bool($.def_dmg))) ? $.def_dmg : 0));
            if (R.bool((R.bool((R.bool((R.cmp($.att_dmg, $.hdamage) > 0)) && R.bool((R.cmp($.att_dmg, $.def_dmg) >= 0)))) && R.bool(!R.bool(R.at($.pa, "type")))))) {
              $.hdamage = R.copy($.att_dmg);
              $.hplayer = R.copy(R.at($.pa, "name"));
              c.f.save_combatinfo();
            } else if (R.bool((R.bool((R.cmp($.def_dmg, $.hdamage) > 0)) && R.bool(!R.bool(R.at($.pd, "type")))))) {
              $.hdamage = R.copy($.def_dmg);
              $.hplayer = R.copy(R.at($.pd, "name"));
              c.f.save_combatinfo();
            }
            if (R.bool(($.report_damage != null))) {
              $.att_dmg = R.copy($.report_damage);
            }
            if (R.bool((R.bool($.active) && R.bool(!R.bool(R.at($.pd, "type")))))) {
              $.w_log = event("ambushLog",{weapon:'<span class="red">'+R.str(R.at($.pa,"wep_name"))+'</span>',enemy:'<span class="yellow">'+R.str(npcCaption($.pa))+'</span>'})+"<br>";
              if (R.bool((R.lookup($.pd, "logsave") != null))) {
                R.modify(R.slot($, "w_log"), ".", R.at($.pd, "logsave"));
              }
              if (R.bool((R.lookup($.pd, "lvlup_log") != null))) {
                R.modify(R.slot($, "w_log"), ".", R.at($.pd, "lvlup_log"));
              }
              R.modify(R.slot($,"w_log"),".",event("counterLog",{taken:'<span class="yellow">'+R.str($.att_dmg)+'</span>',dealt:'<span class="yellow">'+R.str($.def_dmg)+'</span>'})+"<br>");
              c.f.logsave(R.at($.pd, "pid"), $.now, $.w_log, "c");
            } else if (R.bool((R.bool(!R.bool($.active)) && R.bool(!R.bool(R.at($.pa, "type")))))) {
              $.w_log = event("initiativeLog",{weapon:'<span class="red">'+R.str(R.at($.pd,"wep_name"))+'</span>',enemy:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>'})+"<br>";
              if (R.bool((R.lookup($.pa, "logsave") != null))) {
                R.modify(R.slot($, "w_log"), ".", R.at($.pa, "logsave"));
              }
              if (R.bool((R.lookup($.pa, "lvlup_log") != null))) {
                R.modify(R.slot($, "w_log"), ".", R.at($.pa, "lvlup_log"));
              }
              R.modify(R.slot($,"w_log"),".",event("strikeLog",{dealt:'<span class="yellow">'+R.str($.att_dmg)+'</span>',taken:'<span class="yellow">'+R.str($.def_dmg)+'</span>'})+"<br>");
              c.f.logsave(R.at($.pa, "pid"), $.now, $.w_log, "c");
            }
          }
          if (_jump === "battle_finish_flag") _jump = null;
          if (!_jump) {
            if (R.bool(c.f.in_array((R.lookup($.pa, "bskill", true) ?? ""), R.list(["set_card", "set_xhl"]), true))) {
              R.remove($.pa, "bskill");
              R.remove($.pa, "bskilllog");
              R.remove($.pa, "bskill_set_xhl");
              R.remove($.pa, "bskill_set_card");
            }
            R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pa, "clbpara")));
            R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pd, "clbpara")));
            c.f.title_battle_end(R.slot($, "pa"), $.before_pa);
            c.f.title_battle_end(R.slot($, "pd"), $.before_pd);
            c.f.erc_finish(R.slot($, "pa"), R.slot($, "pd"));
            c.f.erc_finish(R.slot($, "pd"), R.slot($, "pa"));
            R.remove($.pa, "binglai_roll");
            R.remove($.pa, "binglai_hits");
            R.remove($.pa, "bskill_tl_binglai");
            R.remove(R.at($.pa, "clbpara"), "binglai_shield");
            R.remove($.pd, "binglai_roll");
            R.remove($.pd, "binglai_hits");
            R.remove($.pd, "bskill_tl_binglai");
            R.remove(R.at($.pd, "clbpara"), "binglai_shield");
            if (R.bool(R.eq((R.lookup($.pa, "bskill", true) ?? ""), "tl_binglai", true))) {
              R.remove($.pa, "bskill");
              R.remove($.pa, "bskilllog");
            }
            if (R.bool(R.eq((R.lookup($.pd, "bskill", true) ?? ""), "tl_binglai", true))) {
              R.remove($.pd, "bskill");
              R.remove($.pd, "bskilllog");
            }
            R.remove($.pa, "c25_net_input");
            R.remove($.pa, "c25_net_settled");
            R.remove($.pa, "c25_net_stop");
            R.remove($.pa, "bskill_c25_net");
            R.remove($.pd, "c25_net_input");
            R.remove($.pd, "c25_net_settled");
            R.remove($.pd, "c25_net_stop");
            R.remove($.pd, "bskill_c25_net");
            R.remove($.pa, "c24_verdict_done");
            R.remove($.pa, "c24_rapid");
            R.remove($.pa, "c24_selfshot");
            R.remove($.pa, "overrainbow_damage");
            R.remove($.pd, "c24_verdict_done");
            R.remove($.pd, "c24_rapid");
            R.remove($.pd, "overrainbow_damage");
            c.f.fcg_battle_end(R.slot($, "pa"), $.pd);
            c.f.fcg_battle_end(R.slot($, "pd"), $.pa);
            c.f.flash_skills_battle_end(R.slot($, "pa"));
            c.f.flash_skills_battle_end(R.slot($, "pd"));
            if (R.bool(c.f.function_exists("laika_skills_battle_end"))) {
              c.f.laika_skills_battle_end(R.slot($, "pa"), (R.bool($.active) ? 1 : 0));
              c.f.laika_skills_battle_end(R.slot($, "pd"), (R.bool($.active) ? 0 : 1));
            }
            if (R.bool(c.f.function_exists("raid_skills_battle_end"))) {
              c.f.raid_skills_battle_end(R.slot($, "pa"));
              c.f.raid_skills_battle_end(R.slot($, "pd"));
            }
            if (R.bool($.active)) {
              if (R.bool((R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0))))) {
                R.child(R.slot($, "pa"), "action").value = "corpse";
                R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
              } else if (R.bool((R.lookup($.pa, "coveratk_flag") != null))) {
                R.child(R.slot($, "pa"), "action").value = "cover";
                R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
                R.child(R.child(R.slot($, "pa"), "clbpara"), "coveratk").value = R.copy(R.at($.pa, "coveratk_flag"));
              }
              if (R.bool((R.bool((R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0)) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)))) && R.bool(!R.bool(R.at($.pd, "type")))))) {
                R.child(R.slot($, "pd"), "action").value = "pacorpse";
                R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
              }
            } else {
              if (R.bool((R.bool((R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0)) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0)))) && R.bool(!R.bool(R.at($.pa, "type")))))) {
                R.child(R.slot($, "pa"), "action").value = "pacorpse";
                R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
              }
              if (R.bool((R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0)) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0))))) {
                R.child(R.slot($, "pd"), "action").value = "corpse";
                R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
              } else if (R.bool((R.lookup($.pa, "coveratk_flag") != null))) {
                R.child(R.slot($, "pa"), "action").value = "cover";
                R.child(R.slot($, "pa"), "bid").value = R.copy(R.at($.pd, "pid"));
                R.child(R.child(R.slot($, "pa"), "clbpara"), "coveratk").value = R.copy(R.at($.pa, "coveratk_flag"));
              }
            }
            if (!R.bool($.active) && !R.bool($.pd.type) && R.num($.pa.hp)>0 && R.num($.pd.hp)>0 && R.bool($.pd.coveratk_flag)) {
              R.put($.pd,"action","cover");
              R.put($.pd,"bid",$.pa.pid);
              R.put($.pd.clbpara,"coveratk",$.pd.coveratk_flag);
            }
            if (R.bool(c.f.function_exists("ruleset_battle_finish_hook"))) {
              c.f.ruleset_battle_finish_hook(R.slot($, "pa"), R.slot($, "pd"));
            }
            if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "bid")))) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.pa, "action"))))) && R.bool(c.f.race_ai_is($.pa))))) {
              R.child(R.slot($, "pa"), "bid").value = 0;
            }
            if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "bid")))) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.pd, "action"))))) && R.bool(c.f.race_ai_is($.pd))))) {
              R.child(R.slot($, "pd"), "bid").value = 0;
            }
            if (R.bool($.active)) {
              if (R.bool(R.at($.pa, "type"))) {
                if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "action"))))) {
                  $.saction = R.copy(R.at($.pa, "action"));
                  R.child(R.slot($, "pa"), "action").value = "";
                  $.sid = R.copy(R.at($.pa, "bid"));
                  R.child(R.slot($, "pa"), "bid").value = 0;
                }
                if (R.bool((R.bool((R.lookup($.pa, "is_merc") != null)) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0))))) {
                  R.child(R.child(R.slot($, "pa"), "clbpara"), "mercchase").value = R.copy(R.at($.pd, "pid"));
                }
              }
              c.f.init_battle_rev($.pa, $.pd, 1);
              c.f.player_save($.pa);
              c.f.player_save($.pd);
              $.edata = R.copy($.pd);
              if (R.bool(!R.bool(R.at($.pa, "type")))) {
                $.sdata = R.copy($.pa);
              }
            } else {
              if (R.bool(R.at($.pd, "type"))) {
                if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "action"))))) {
                  $.saction = R.copy(R.at($.pd, "action"));
                  R.child(R.slot($, "pd"), "action").value = "";
                  $.sid = R.copy(R.at($.pd, "bid"));
                  R.child(R.slot($, "pd"), "bid").value = 0;
                }
                if (R.bool((R.bool((R.lookup($.pd, "is_merc") != null)) && R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0))))) {
                  R.child(R.child(R.slot($, "pd"), "clbpara"), "mercchase").value = R.copy(R.at($.pa, "pid"));
                }
              }
              c.f.init_battle_rev($.pd, $.pa, 1);
              c.f.player_save($.pa);
              c.f.player_save($.pd);
              $.edata = R.copy($.pa);
              if (R.bool(!R.bool(R.at($.pd, "type")))) {
                $.sdata = R.copy($.pd);
              }
            }
            $.main = "battle_rev";
            if (R.bool($.log_print)) {
              if (R.bool(!R.bool($.sdata))) {
                R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
                R.extract($, $.pdata, c.constant("EXTR_REFS"));
              } else {
                $.pdata = R.copy(c.f.fetch_playerdata_by_name(R.at($.sdata, "name")));
                R.extract($, $.pdata, c.constant("EXTR_REFS"));
              }
              if (R.bool((R.bool(($.saction != null)) && R.bool(($.sid != null))))) {
                if (R.bool((R.bool((R.lookup($.pa, "is_merc") != null)) || R.bool((R.lookup($.pd, "is_merc") != null))))) {
                  R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("duelCarry",{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
                }
                $.action = R.copy($.saction);
                $.bid = R.copy($.sid);
              }
              if (R.bool((R.bool(R.eq($.action, "corpse")) || R.bool(R.eq($.action, "pacorpse"))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
                c.f.findcorpse(R.slot($, "edata"));
                return null;
              } else if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.action, "chase")) || R.bool(R.eq($.action, "pchase")))) || R.bool(R.eq($.action, "dfight")))) || R.bool(R.eq($.action, "cover")))) || R.bool(R.eq($.action, "tpmove"))))) {
                $.chase_flag = 1;
              } else {
                R.remove($.clbpara, "battle_turns");
                $.action = "";
                $.bid = 0;
              }
              c.include(c.f.template("battleresult"), $, false, false);
              $.cmd = R.copy(c.f.ob_get_contents());
              c.f.ob_clean();
            }
            return null;
          }
          if (_jump) throw Error("Missing target "+_jump);
          break;
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\rev_attack", function rule_revcombat_rev_attack(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      if (_args.length <= 2) $.active = 1;
      try {
        let _jump = null;
        _flow: while (true) {
          c.tick();
          if (!_jump) {
            R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
            R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.alias(R.slot($, "infobbs"), R.slot(c.globals, "infobbs"));
            R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
            R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
            R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
            R.alias(R.slot($, "wepimprate"), R.slot(c.globals, "wepimprate"));
            R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
            R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
            R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
            $.title_base = R.copy((R.lookup($.pa, "tr_base", true) ?? 0));
            if (R.bool((R.bool($.title_base) && R.bool(c.f.title_reward_has($.pa, 102))))) {
              R.remove($.pa, "tr_base");
            }
            if (R.bool((R.bool(c.f.function_exists("erc_is_kiko_boss")) && R.bool(c.f.erc_is_kiko_boss($.pd))))) {
              c.f.erc_kiko_evade(R.slot($, "pa"), R.slot($, "pd"));
              R.child(R.slot($, "pa"), "final_damage").value = 0;
              return 0;
            }
            if (R.bool((R.lookup($.pa, "bskill_c25_net") != null))) {
              return c.f.club25_net_attack(R.slot($, "pa"), R.slot($, "pd"));
            }
            if (R.bool(!R.bool(c.f.erc_before_attack(R.slot($, "pa"), R.slot($, "pd"))))) {
              R.child(R.slot($, "pa"), "final_damage").value = 0;
              if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "erc_afterimage_miss"))))) {
                R.remove($.pa, "erc_afterimage_miss");
                $.damage = 0;
                R.child(R.slot($, "pa"), "hitrate_times").value = 0;
                $.wear = R.copy((R.lookup($.wepimprate, R.at($.pa, "wep_kind"), true) ?? 0));
                R.child(R.slot($, "pa"), "wep_imp_times").value = R.copy((R.bool((R.bool((R.cmp($.wear, 0) <= 0)) || R.bool((R.cmp(c.f.diceroll(99), $.wear) < 0)))) ? 1 : 0));
                _jump = "attack_settlement"; continue _flow;
              }
              return 0;
            }
            R.remove($.pa, "fcg_critical");
            R.child(R.slot($, "pa"), "ex_equip_keys").value = R.copy((R.child(R.slot($, "pa"), "ex_wep_keys").value = R.record()));
            R.child(R.slot($, "pa"), "ex_equip_keys").value = R.copy(c.f["revattr\\get_equip_ex_array"](R.slot($, "pa")));
            R.child(R.slot($, "pa"), "ex_wep_keys").value = R.copy(c.f["revattr\\get_wep_ex_array"](R.slot($, "pa")));
            R.child(R.slot($, "pd"), "ex_equip_keys").value = R.copy((R.child(R.slot($, "pd"), "ex_wep_keys").value = R.record()));
            R.child(R.slot($, "pd"), "ex_equip_keys").value = R.copy(c.f["revattr\\get_equip_ex_array"](R.slot($, "pd")));
            R.child(R.slot($, "pd"), "ex_wep_keys").value = R.copy(c.f["revattr\\get_wep_ex_array"](R.slot($, "pd")));
            if (R.bool((R.bool(c.f.in_array("+", c.f.array_merge(R.at($.pa, "ex_wep_keys"), R.at($.pa, "ex_equip_keys")))) || R.bool(c.f.in_array("+", c.f.array_merge(R.at($.pd, "ex_wep_keys"), R.at($.pd, "ex_equip_keys"))))))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019507⟫</span><br>");
              R.child(R.slot($, "pa"), "skdr_flag").value = R.copy((R.child(R.slot($, "pd"), "skdr_flag").value = 1));
              if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "skdr_flag")))) || R.bool(!R.bool(!R.bool(R.lookup($.pd, "skdr_flag"))))))) {
                R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f.sqrt(R.at($.pa, "wep_skill")));
              }
            }
            if (R.bool((R.bool(c.f.in_array("*", c.f.array_merge(R.at($.pa, "ex_wep_keys"), R.at($.pa, "ex_equip_keys")))) || R.bool(c.f.in_array("*", c.f.array_merge(R.at($.pd, "ex_wep_keys"), R.at($.pd, "ex_equip_keys"))))))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019506⟫</span><br>");
              R.child(R.slot($, "pa"), "sldr_flag").value = R.copy((R.child(R.slot($, "pd"), "sldr_flag").value = 1));
            }
            if (R.bool((R.bool(c.f.in_array("-", c.f.array_merge(R.at($.pa, "ex_wep_keys"), R.at($.pa, "ex_equip_keys")))) || R.bool(c.f.in_array("-", c.f.array_merge(R.at($.pd, "ex_wep_keys"), R.at($.pd, "ex_equip_keys"))))))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019505⟫</span><br>");
              R.child(R.slot($, "pa"), "mdr_flag").value = R.copy((R.child(R.slot($, "pd"), "mdr_flag").value = 1));
            }
            if (R.bool((R.bool((R.lookup($.pa, "sldr_flag") != null)) || R.bool((R.lookup($.pd, "sldr_flag") != null))))) {
              R.child(R.slot($, "pa"), "ex_wep_keys").value = R.copy((R.child(R.slot($, "pd"), "ex_wep_keys").value = R.record()));
            }
            if (R.bool((R.bool((R.lookup($.pa, "mdr_flag") != null)) || R.bool((R.lookup($.pd, "mdr_flag") != null))))) {
              R.child(R.slot($, "pa"), "ex_equip_keys").value = R.copy((R.child(R.slot($, "pd"), "ex_equip_keys").value = R.record()));
            }
            R.child(R.slot($, "pa"), "ex_keys").value = R.copy(c.f.array_merge(R.at($.pa, "ex_wep_keys"), R.at($.pa, "ex_equip_keys")));
            R.remove($.pa, "ex_wep_keys");
            R.remove($.pa, "ex_equip_keys");
            R.child(R.slot($, "pd"), "ex_keys").value = R.copy(c.f.array_merge(R.at($.pd, "ex_wep_keys"), R.at($.pd, "ex_equip_keys")));
            R.remove($.pd, "ex_wep_keys");
            R.remove($.pd, "ex_equip_keys");
            c.f["revattr\\get_extra_ex_array"](R.slot($, "pa"));
            c.f["revattr\\get_extra_ex_array"](R.slot($, "pd"));
            $.flag = R.copy(c.f["revattr\\hitrate_prepare_events"](R.slot($, "pa"), R.slot($, "pd"), $.active));
            if (R.bool((R.cmp($.flag, 0) < 0))) {
              return $.flag;
            }
            if (R.bool((R.bool(c.f.club23_is_memory($.pa)) && R.bool(!R.bool(R.lookup($.pa, "binglai_roll")))))) {
              $.damage = R.copy(c.f.club23_memory_attack(R.slot($, "pa"), R.slot($, "pd"), $.active)); const reportedDamage = $.damage;
              $.damage = R.copy(c.f.fcg_defend_damage(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              $.damage = R.copy(c.f.erc_damage(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(!R.bool(R.lookup($.pd, "type"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sunisshining", true), R.at($.pa, "pls")))))))) {
                $.damage = 0;
                R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023355⟫</span><br>");
              }
              R.child(R.slot($, "pa"), "final_damage").value = R.copy($.damage);
              c.f.erc_hit(R.slot($, "pa"), R.slot($, "pd"), $.damage); if (!R.eq(reportedDamage,$.damage)) R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("impactFinal",{amount:'<span class="red">'+R.str($.damage)+'</span>'}))+'</span>'+"<br>");
              return $.damage;
            }
            R.child(R.slot($, "pa"), "hitrate").value = R.copy(c.f["revattr\\get_hitrate_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active));
            if (R.bool((R.lookup($.pa, "bskill_c24_roulette") != null))) {
              R.child(R.slot($, "pa"), "hitrate").value = 100;
            }
            c.f["revattr\\get_hit_time_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active);
            if (R.bool((R.lookup($.pa, "bskill_c24_roulette") != null))) {
              R.child(R.slot($, "pa"), "hitrate_times").value = 1;
            }
            R.modify(R.slot($,"log"),".",asActor("duelSwing",R.at($.pa,"nm"),{weapon:R.at($.pa,"wep"),move:'<span class="yellow">'+R.str(R.at($.attinfo,R.at($.pa,"wep_kind")))+'</span>',target:target(R.at($.pd,"nm"))})+"<br>");
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskilllog"))))) {
              R.modify(R.slot($, "log"), ".", R.at($.pa, "bskilllog"));
            }
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskilllog2"))))) {
              R.modify(R.slot($, "log"), ".", R.at($.pa, "bskilllog2"));
            }
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "skilllog"))))) {
              R.modify(R.slot($, "log"), ".", R.at($.pa, "skilllog"));
            }
            if (R.bool((R.cmp(R.at($.pa, "hitrate_times"), 0) > 0))) {
              R.child(R.slot($, "pa"), "club23_landed").value = true;
              $.c24_damage = R.copy(c.f.club24_battle_damage(R.slot($, "pa"), R.slot($, "pd"), $.active));
              $.fix_dmg = R.copy((R.bool(($.c24_damage != null)) ? null : c.f["revattr\\get_fix_damage"](R.slot($, "pa"), R.slot($, "pd"), $.active)));
              if (R.bool(($.c24_damage != null))) {
                if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "c24_selfshot"))))) {
                  R.child(R.slot($, "pa"), "final_damage").value = R.copy($.c24_damage);
                  R.child(R.slot($, "pa"), "hitrate_times").value = 0;
                  c.f["revattr\\attack_finish_events"](R.slot($, "pa"), R.slot($, "pa"), $.active);
                  R.child(R.slot($, "pa"), "c24_self_damage").value = R.copy(c.f["revattr\\get_final_dmg_fix"](R.slot($, "pa"), R.slot($, "pa"), $.active, $.c24_damage, true));
                  R.modify(R.slot($,"log"),".",event("costPureDamage",{amount:'<span class="red">'+R.str(R.at($.pa,"c24_self_damage"))+'</span>'})+"<br>");
                  R.child(R.slot($, "pa"), "final_damage").value = 0;
                  $.damage = 0;
                  _jump = "attack_settlement"; continue _flow;
                }
                $.damage = R.copy(c.f["revattr\\get_final_dmg_fix"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.c24_damage, true));
                R.modify(R.slot($,"log"),".",duelDamage("duelTrue",R.at($.pa,"nm"),R.at($.pd,"nm"),'<span class="red">'+R.str($.damage)+'</span>')+"<br>");
              } else if (R.bool(($.fix_dmg != null))) {
                $.damage = R.copy($.fix_dmg);
                if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "binglai_roll"))))) {
                  $.damage = R.copy(c.f.round((R.num($.damage) * R.num(R.at(R.at($.pa, "binglai_roll"), "mult")))));
                }
                R.child(R.slot($, "pa"), "final_damage").value = R.copy($.damage);
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(duelDamage("duelTotal",R.at($.pa,"nm"),R.at($.pd,"nm"),'<span class="red">'+R.str($.damage)+'</span>'))+'</span>'+"<br>");
              } else {
                R.child(R.slot($, "pa"), "base_att").value = R.copy(c.f["revattr\\get_base_att"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                R.child(R.slot($, "pd"), "base_def").value = R.copy(c.f["revattr\\get_base_def"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                $.damage = R.copy(c.f["revattr\\get_original_dmg_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                R.modify(R.slot($, "damage"), "+", c.f["revattr\\get_original_fix_dmg_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                if (R.bool($.title_base)) {
                  R.modify(R.slot($, "damage"), "+", $.title_base);
                  if (R.bool(c.f.title_reward_has($.pa, 75))) {
                    R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "tr_75"), "used").value = R.add((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "tr_75", true), "used", true) ?? 0), 1);
                    R.remove($.pa, "tr_base");
                  }
                  R.modify(R.slot($,"log"),".",asActor("duelTitle",R.at($.pa,"nm"),{number:$.title_base})+"<br>");
                }
                $.damage_p = R.copy(c.f["revattr\\get_damage_p_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                c.f["revattr\\deal_damage_prepare_events"](R.slot($, "pa"), R.slot($, "pd"), $.active);
                $.damage_p = R.copy(c.f.array_merge($.damage_p, c.f["revattr\\get_damage_def_p_rev"](R.slot($, "pa"), R.slot($, "pd"), $.active)));
                $.physicalText = "";
                if (R.bool((R.bool((R.bool(c.f.is_array($.damage_p)) && R.bool((R.cmp(c.f.count($.damage_p), 0) > 0)))) && R.bool((R.cmp($.damage, 1) > 0))))) {
                  if (R.bool(c.f.in_array("0", $.damage_p))) {
                    $.damage = 0;
                  } else {
                    R.modify(R.slot($, "physicalText"), ".", (R.str($.damage)));
                    const _loop3Source = $.damage_p;
                    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                      c.tick();
                      $.p = R.copy(_loop3Source[_loop3Key]);
                      $.damage = R.copy(c.f.round((R.num($.damage) * R.num($.p))));
                      R.modify(R.slot($, "physicalText"), ".", ("×" + R.str($.p)));
                    }
                    R.modify(R.slot($, "physicalText"), ".", "＝");
                  }
                }
                $.damage = R.copy((R.bool((R.cmp($.damage, 1) > 0)) ? c.f.round($.damage) : R.at($.pa, "hitrate_times")));
                R.modify(R.slot($,"log"),".",duelDamage("duelPhysical",R.at($.pa,"nm"),R.at($.pd,"nm"),$.physicalText+'<span class="red">'+R.str($.damage)+'</span>')+"<br>");
                $.pdamage = R.copy($.damage);
                R.child(R.slot($, "pa"), "phy_damage").value = R.copy($.pdamage);
                c.f["revattr\\get_hurt_prepare_events"](R.slot($, "pa"), R.slot($, "pd"), $.active);
                R.child(R.slot($, "pa"), "ex_attack_keys").value = R.copy(c.f["revattr\\get_base_ex_att_array"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_attack_keys"))))) {
                  c.f["revattr\\deal_ex_damage_prepare_events"](R.slot($, "pa"), R.slot($, "pd"), $.active);
                  $.ex_damage = R.copy(c.f["revattr\\get_original_ex_dmg"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                  if (R.bool((R.bool(c.f.is_array($.ex_damage)) || R.bool((R.cmp($.ex_damage, 1) > 0))))) {
                    $.ex_damage_p = R.copy(c.f["revattr\\get_ex_dmg_p"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                    if (R.bool(c.f.is_array($.ex_damage))) {
                      $.total_ex_damage = 0;
                      if (R.bool((R.cmp(c.f.count($.ex_damage), 1) > 0))) {
                        $.elog = "";
                        const _loop4Source = $.ex_damage;
                        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
                          c.tick();
                          $.edmg = R.copy(_loop4Source[_loop4Key]);
                          R.modify(R.slot($, "total_ex_damage"), "+", $.edmg);
                          if (R.bool(!R.bool(!R.bool($.elog)))) {
                            R.modify(R.slot($, "elog"), ".", (R.str("＋") + R.str($.edmg)));
                          } else {
                            R.modify(R.slot($, "elog"), ".", $.edmg);
                          }
                        }

                      } else {
                        $.total_ex_damage = R.copy(R.at($.ex_damage, 0));
                      }
                      $.ex_damage = R.copy($.total_ex_damage);
                    }
                    if (R.bool(!R.bool(!R.bool($.ex_damage_p)))) {
                      if (R.bool(($.elog != null))) {
                        $.elog = "("+R.str($.elog);
                        $.elog = (R.str($.elog) + R.str(")"));
                      } else {
                        $.elog = R.str($.ex_damage);
                      }
                      const _loop5Source = $.ex_damage_p;
                      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
                        c.tick();
                        $.edmg_p = R.copy(_loop5Source[_loop5Key]);
                        R.modify(R.slot($, "ex_damage"), "*", $.edmg_p);
                        R.modify(R.slot($, "elog"), ".", ("×" + R.str($.edmg_p)));
                      }
                    }
                    $.ex_damage = R.copy(c.f.round($.ex_damage));
                    if (R.bool(($.elog != null))) {
                      R.modify(R.slot($,"log"),".",duelDamage("duelElements",R.at($.pa,"nm"),R.at($.pd,"nm"),R.str($.elog)+"＝"+'<span class="red">'+R.str($.ex_damage)+'</span>')+"<br>");
                    }
                  }
                  R.child(R.slot($, "pa"), "ex_damage").value = R.copy($.ex_damage);
                  R.modify(R.slot($, "damage"), "+", $.ex_damage);
                }
                $.fin_damage_p = R.copy(c.f["revattr\\get_final_dmg_p"](R.slot($, "pa"), R.slot($, "pd"), $.active));
                if (R.bool(!R.bool(!R.bool($.fin_damage_p)))) {
                  $.fd_log = R.copy($.damage);
                  const _loop6Source = $.fin_damage_p;
                  _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
                    c.tick();
                    $.fin_p = R.copy(_loop6Source[_loop6Key]);
                    $.damage = R.copy(c.f.round((R.num($.damage) * R.num($.fin_p))));
                    R.modify(R.slot($, "fd_log"), ".", ("×" + R.str($.fin_p)));
                  }
                }
                $.fin_damage_fix = R.copy(c.f["revattr\\get_final_dmg_fix"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.damage));
                if (R.bool(!R.eq($.fin_damage_fix, $.damage))) {
                  $.o_damage = R.copy($.damage);
                  $.damage = R.copy($.fin_damage_fix);
                }
                if (R.bool(!R.eq($.pdamage, $.damage))) {
                  const prefix = $.fd_log==null ? "" : R.str($.fd_log)+"＝";
                  const change = $.o_damage!=null && !R.eq($.o_damage,$.damage) ? "⟪026052⟫"+R.str($.o_damage)+"⟪026051⟫" : "";
                  R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(duelDamage("duelTotal",R.at($.pa,"nm"),R.at($.pd,"nm"),prefix+'<span class="red">'+R.str(R.str($.damage)+change)+'</span>'))+'</span>'+"<br>");
                }
              }
              const reportedDamage = $.damage; if (R.bool(c.f.function_exists("ruleset_attack_damage_hook"))) {
                $.damage = R.copy(c.f.ruleset_attack_damage_hook(R.slot($, "pa"), R.slot($, "pd"), $.active, $.damage));
              }
              $.c23_damage = R.copy((R.bool(($.c24_damage != null)) ? $.damage : c.f.club23_adjust_damage($.pa, $.pd, $.damage)));
              if (R.bool(!R.eq($.c23_damage, $.damage))) {
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelTitleAdjust",{number:$.c23_damage}))+'</span>'+"<br>");
              }
              $.damage = R.copy(c.f.fcg_defend_damage(R.slot($, "pa"), R.slot($, "pd"), $.c23_damage));
              $.damage = R.copy(c.f.club24_verdict(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              if (R.bool(c.f.function_exists("laika_watch_adjust_damage"))) {
                $.damage = R.copy(c.f.laika_watch_adjust_damage(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              }
              if (R.bool(c.f.function_exists("raid_skill_adjust_damage"))) {
                $.damage = R.copy(c.f.raid_skill_adjust_damage(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              }
              $.cat_damage = R.copy(c.f.club25_weapon_damage($.pa, $.damage));
              if (R.bool(!R.eq($.cat_damage, $.damage))) {
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("catFrontal",{damage:$.cat_damage}))+'</span>'+"<br>");
              }
              $.damage = R.copy($.cat_damage);
              if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "type"))) && R.bool(!R.bool(R.lookup($.pd, "type"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "sunisshining", true), R.at($.pa, "pls")))))))) {
                $.damage = 0;
                R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023355⟫</span><br>");
              }
              $.damage = R.copy(c.f.erc_damage(R.slot($, "pa"), R.slot($, "pd"), $.damage));
              $.damage = R.copy(c.f.title_battle_guard(R.slot($, "pd"), $.damage));
              c.f.erc_hit(R.slot($, "pa"), R.slot($, "pd"), $.damage);
              R.child(R.slot($, "pa"), "final_damage").value = R.copy($.damage);
              c.f["revcombat\\checkdmg"](R.at($.pa, "name"), R.at($.pd, "name"), $.damage);
              c.f["revattr\\attack_finish_events"](R.slot($, "pa"), R.slot($, "pd"), $.active);
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "binglai_roll", true), "aoe"))))) {
                $.damage = R.copy(c.f.binglai_splash(R.slot($, "pa"), R.slot($, "pd"), $.damage));
                R.child(R.slot($, "pa"), "final_damage").value = R.copy($.damage);
              }
              if (!R.eq(reportedDamage,$.damage)) R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("impactFinal",{amount:'<span class="red">'+R.str($.damage)+'</span>'}))+'</span>'+"<br>"); c.f["revattr\\get_hurt_events"](R.slot($, "pa"), R.slot($, "pd"), $.active);
            } else {
              R.child(R.slot($, "pa"), "final_damage").value = R.copy(($.damage = 0));
              if (R.bool(!R.bool((R.lookup($.pa, "bskill_set_card") != null)))) {
                R.modify(R.slot($, "log"), ".", "⟪019546⟫<br>");
              }
            }
          }
          if (_jump === "attack_settlement") _jump = null;
          if (!_jump) {
            if (R.bool((R.bool((R.lookup($.pd, "skill_set_paper") != null)) && R.bool((R.cmp($.damage, 0) > 0))))) {
              R.child(R.slot($, "pd"), "paper_attack_kind").value = R.copy(R.at($.pa, "wep_kind"));
            }
            if (R.bool((R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(R.at($.pd, "type")))) && R.bool((R.cmp($.damage, R.at($.pd, "hp")) >= 0))))) {
              R.child(R.slot($, "pa"), "tr_weapon_kind").value = R.copy(R.at($.pa, "wep_kind"));
            }
            c.f.expup_rev(R.slot($, "pa"), R.slot($, "pd"), $.active);
            c.f.rgup_rev(R.slot($, "pa"), R.slot($, "pd"), $.active);
            if (R.bool((R.lookup($.pa, "bskill_set_card") != null))) {
              R.modify(R.slot($, "log"), ".", "⟪023362⟫<br>");
              R.modify(R.slot($,"log"),".",event("cardSeries",{count:13,hits:R.at($.pa,"hitrate_times")})+(R.bool(R.at($.pa,"hitrate_times"))?"":"⟪023364⟫")+"<br>");
              R.modify(R.child(R.slot($, "pa"), "weps"), "-", 13);
              if (R.bool(!R.bool(R.at($.pa, "weps")))) {
                c.f.destory_single_equip(R.slot($, "pa"), "wep");
                c.f.reload_set_items(R.slot($, "pa"));
              }
            } else if (R.bool((R.bool(!R.bool((R.lookup($.pa, "set_strike") != null))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "wep_imp_times"))))))) {
              $.loss = R.copy(R.at($.pa, "wep_imp_times"));
              $.care = R.copy((R.bool(c.f.function_exists("talent_bonus")) ? c.f.talent_bonus($.pa, "weapon_care") : 0));
              if (R.bool((R.bool((R.bool($.care) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true)))) && R.bool((R.cmp(c.f.diceroll(99), $.care) < 0))))) {
                $.loss = R.copy(c.f.max(0, (R.num($.loss) - R.num(1))));
              }
              c.f.weapon_loss(R.slot($, "pa"), $.loss);
            }
            if (R.bool((R.bool(!R.bool((R.lookup($.pa, "set_strike") != null))) && R.bool(c.f.function_exists("check_swordmaster_rp"))))) {
              c.f.check_swordmaster_rp(R.slot($, "pa"));
            }
            c.f.addnoise(R.at($.pa, "wep_kind"), R.at($.pa, "wepsk"), $.now, R.at($.pa, "pls"), R.at($.pa, "pid"), R.at($.pd, "pid"), R.at($.pa, "wep_kind"));
            R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 1);
            if (R.bool((R.bool(c.f.severe_has($.pa, "frenzy")) && R.bool((R.cmp(c.f.diceroll(99), 50) < 0))))) {
              R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 1);
            }
            if (R.bool(R.eq(R.at($.pa, "club"), 10))) {
              R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 1);
            }
            if (R.bool((R.bool((R.lookup($.pa, "skill_c13_kungfu") != null)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "N"))))) {
              $.sk_obbs = R.copy(c.f.diceroll(99));
              if (R.bool((R.cmp($.sk_obbs, 96) >= 0))) {
                R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 4);
              } else if (R.bool((R.cmp($.sk_obbs, 94) >= 0))) {
                R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 3);
              } else if (R.bool((R.cmp($.sk_obbs, 85) >= 0))) {
                R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 2);
              } else if (R.bool((R.cmp($.sk_obbs, 65) >= 0))) {
                R.modify(R.child(R.slot($, "pa"), R.at($.skillinfo, R.at($.pa, "wep_kind"))), "+", 1);
              }
            }
            return $.damage;
          }
          if (_jump) throw Error("Missing target "+_jump);
          break;
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\rev_combat_result", function rule_revcombat_rev_combat_result(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","weapon_hit"], [0,1]);
      if (_args.length <= 3) $.weapon_hit = false;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        if (R.bool(c.f.function_exists("ruleset_combat_result_hook"))) {
          $.result = R.copy(c.f.ruleset_combat_result_hook(R.slot($, "pa"), R.slot($, "pd"), $.active));
          if (R.bool(!R.eq($.result, null, true))) {
            return $.result;
          }
        }
        if (R.bool(c.f.fcg_mimic_guard(R.slot($, "pd")))) {
          R.remove($.pd, "gg_flag");
          return 1;
        }
        if (R.bool(c.f.flash_jojo_lethal_guard(R.slot($, "pd")))) {
          return 1;
        }
        if (R.bool((R.bool(c.f.function_exists("build_escape_doll_guard")) && R.bool(c.f.build_escape_doll_guard(R.slot($, "pd")))))) {
          return 1;
        }
        if (R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0))) {
          if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool($.weapon_hit) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "tr_last_two")))))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "tr_62"))))) && R.bool(!R.bool(R.lookup($.pd, "gg_flag"))))) && R.bool(!R.bool(R.lookup($.pd, "sp_death_flag"))))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_overloaded"))))) && R.bool(!R.eq(R.at($.pa, "type"), 15))))) {
            if (R.bool(!R.bool(c.f.revive_process(R.slot($, "pa"), R.slot($, "pd"), $.active)))) {
              R.child(R.child(R.slot($, "pd"), "clbpara"), "tr_62").value = 1;
              R.child(R.slot($, "pd"), "hp").value = 1;
              R.child(R.slot($, "pd"), "state").value = 0;
              R.modify(R.slot($,"log"),".",event("duelRevive",{skill:"⟪005641⟫",target:target(R.at($.pd,"nm")),hp:1})+"<br>");
              R.modify(R.child(R.slot($,"pd"),"logsave"),".",event("lastChance",{skill:"⟪005641⟫",hp:1})+"<br>");
            }
            R.remove($.pa, "coveratk_flag");
            R.remove($.pd, "coveratk_flag");
            return 0;
          }
          if (R.bool((R.bool((R.bool(R.eq(R.at($.pd, "club"), 99)) && R.bool(R.at($.pd, "type")))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "lifedestroyed", true) ?? 0), 111) < 0))))) {
            R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pd"), R.slot($, "pa"), "death"));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
            $.npcdata = R.copy(c.f.evonpc(R.at($.pd, "type"), R.at($.pd, "name"), $.pd));
            R.modify(R.slot($,"log"),".",event("foeTransforms",{name:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>'})+"<br>");
            if (R.bool(R.eq(R.at($.pd, "name"), "⟦n00035⟧"))) {
              R.modify(R.child(R.child(R.slot($, "pd"), "clbpara"), "lifedestroyed"), "+", 1);
            }
            if (R.bool($.npcdata)) {
              c.f.addnews($.now, "evonpc", R.at($.pd, "name"), R.at($.npcdata, "name"), R.at($.pa, "name"));
              const _loop7Source = $.npcdata;
              _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                c.tick();
                $.key = _loop7Key;
                $.val = R.copy(_loop7Source[_loop7Key]);
                R.child(R.slot($, "pd"), $.key).value = R.copy($.val);
              }
              return 0;
            }
          } else {
            if (R.bool((R.lookup($.pd, "gg_flag") != null))) {
              $.death_flag = R.copy(R.at($.pd, "gg_flag"));
              R.remove($.pd, "gg_flag");
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("duelLost",R.at($.pd,"nm"),{target:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
            } else {
              $.death_flag = R.copy(R.at($.pa, "wep_kind"));
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(defeated(R.at($.pd,"nm"),R.at($.pa,"nm")))+'</span>'+"<br>");
            }
            $.lastword = R.copy(c.f.pre_kill_events(R.slot($, "pa"), R.slot($, "pd"), $.active, $.death_flag));
            $.revival_flag = R.copy(c.f.revive_process(R.slot($, "pa"), R.slot($, "pd"), $.active));
            if (R.bool(!R.bool($.revival_flag))) {
              c.f.final_kill_events(R.slot($, "pa"), R.slot($, "pd"), $.active, $.lastword);
            } else {

            }
            return 0;
          }
        } else {
          $.event_flag = R.copy(c.f["revcombat\\attack_result_events"](R.slot($, "pa"), R.slot($, "pd"), $.active));
          if (R.bool((R.cmp($.event_flag, 0) < 0))) {
            return 0;
          }
          if (R.bool(c.f.erc_after_damage(R.slot($, "pa"), R.slot($, "pd")))) {
            return 0;
          }
        }
        return 1;
        return null;
      } finally { R.release($); }
    });
    c.declare("revcombat\\checkdmg", function rule_revcombat_checkdmg(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["p1","p2","d"]);
      if (R.bool((R.cmp($.d, 0) < 0))) {
        $.words = event("damageHeal",{attacker:R.str($.p1),defender:R.str($.p2),amount:'<span class="lime">'+R.str(c.f.abs($.d))+'</span>'});
      } else if (R.bool((R.bool((R.cmp($.d, 100) >= 0)) && R.bool((R.cmp($.d, 150) < 0))))) {
        $.words = event("damage100",{attacker:R.str($.p1),defender:R.str($.p2),low:100,high:150});
      } else if (R.bool((R.bool((R.cmp($.d, 150) >= 0)) && R.bool((R.cmp($.d, 200) < 0))))) {
        $.words = event("damage150",{attacker:R.str($.p1),defender:R.str($.p2),low:150,high:200});
      } else if (R.bool((R.bool((R.cmp($.d, 200) >= 0)) && R.bool((R.cmp($.d, 250) < 0))))) {
        $.words = event("damage200",{attacker:R.str($.p1),defender:R.str($.p2),low:200,high:250});
      } else if (R.bool((R.bool((R.cmp($.d, 250) >= 0)) && R.bool((R.cmp($.d, 300) < 0))))) {
        $.words = event("damage250",{attacker:R.str($.p1),defender:R.str($.p2),low:250,high:300});
      } else if (R.bool((R.bool((R.cmp($.d, 300) >= 0)) && R.bool((R.cmp($.d, 400) < 0))))) {
        $.words = event("damage300",{attacker:R.str($.p1),defender:R.str($.p2),low:300,high:400});
      } else if (R.bool((R.bool((R.cmp($.d, 400) >= 0)) && R.bool((R.cmp($.d, 500) < 0))))) {
        $.words = event("damage400",{attacker:R.str($.p1),defender:R.str($.p2),low:400,high:500});
      } else if (R.bool((R.bool((R.cmp($.d, 500) >= 0)) && R.bool((R.cmp($.d, 600) < 0))))) {
        $.words = event("damage500",{attacker:R.str($.p1),defender:R.str($.p2),low:500,high:600});
      } else if (R.bool((R.bool((R.cmp($.d, 600) >= 0)) && R.bool((R.cmp($.d, 750) < 0))))) {
        $.words = event("damage600",{attacker:R.str($.p1),defender:R.str($.p2),low:600,high:750});
      } else if (R.bool((R.bool((R.cmp($.d, 750) >= 0)) && R.bool((R.cmp($.d, 1000) < 0))))) {
        $.words = event("damage750",{attacker:R.str($.p1),defender:R.str($.p2),low:750,high:1000});
      } else if (R.bool((R.bool((R.cmp($.d, 1000) >= 0)) && R.bool((R.cmp($.d, 5000) < 0))))) {
        $.words = event("damage1000",{attacker:R.str($.p1),defender:R.str($.p2),low:1000,high:5000});
      } else if (R.bool((R.bool((R.cmp($.d, 5000) >= 0)) && R.bool((R.cmp($.d, 10000) < 0))))) {
        $.words = event("damage5000",{attacker:R.str($.p1),defender:R.str($.p2),low:5000,high:10000});
      } else if (R.bool((R.bool((R.cmp($.d, 10000) >= 0)) && R.bool((R.cmp($.d, 50000) < 0))))) {
        $.words = event("damage10000",{attacker:R.str($.p1),defender:R.str($.p2),low:10000,high:50000});
      } else if (R.bool((R.bool((R.cmp($.d, 50000) >= 0)) && R.bool((R.cmp($.d, 200000) < 0))))) {
        $.words = event("damage50000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
      } else if (R.bool((R.bool((R.cmp($.d, 200000) >= 0)) && R.bool((R.cmp($.d, 500000) < 0))))) {
        $.words = event("damage200000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
      } else if (R.bool((R.cmp($.d, 500000) >= 0))) {
        $.words = event("damage500000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
      } else {
        $.words = "";
      }
      if (R.bool($.words)) {
        c.f.addnews(0, "damage", $.words);
      }
      return null;
      return null;
    });
    let _jump = null;
    _flow: while (true) {
      c.tick();
      if (!_jump) {
        if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
          c.exit("Access Denied");
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat_extra.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.calc.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.calc.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr_extra.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club23.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club24.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.combat.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fcg_skills.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_combat.func.php")), $, true, false);
      }
      if (_jump) throw Error("Missing target "+_jump);
      break;
    }
  }
  return 1;
}
