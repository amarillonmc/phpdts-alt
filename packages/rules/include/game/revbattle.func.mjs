import {npcCaption} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
import {canAssist} from "../../../engine/mercenaries.mjs"
// BUFFALO · include/game/revbattle.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revbattle\\revbattle_prepare", function rule_revbattle_revbattle_prepare(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["command","message","data"]);
      if (_args.length <= 1) $.message = null;
      if (_args.length <= 2) $.data = null;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.alias(R.slot($, "action_list"), R.slot(c.globals, "action_list"));
        if (R.bool(!R.bool(($.data != null)))) {
          R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
          R.alias(R.slot($, "data"), R.slot($, "pdata"));
        }
        R.extract($, $.data, c.constant("EXTR_REFS"));
        if (R.bool(!R.bool(c.f.is_string($.command)))) {
          R.modify(R.slot($, "log"), ".", "⟪023185⟫<br>");
          return null;
        }
        if (R.bool((R.bool((R.bool(!R.bool($.action)) || R.bool(!R.bool($.bid)))) || R.bool(!R.bool(c.f.in_array($.action, $.action_list)))))) {
          R.modify(R.slot($, "log"), ".", "⟪019470⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        $.enemyid = R.copy($.bid);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.enemyid) + "'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", "⟪019167⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        $.edata = R.copy(c.f.fetch_playerdata_by_pid($.enemyid));
        if (R.bool((R.bool(c.f.function_exists("ending_routes_encounter_allowed")) && R.bool(!R.bool(c.f.ending_routes_encounter_allowed($.data, $.edata)))))) {
          R.modify(R.slot($, "log"), ".", "⟪023186⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        if (R.bool((R.bool(!R.eq(R.at($.edata, "pls"), $.pls)) && R.bool(!R.bool(c.f.club24_remote_npc($.data, $.edata, true)))))) {
          R.modify(R.slot($,"log"),".",event("teamDeparted",{name:'<span class="yellow">'+R.str(npcCaption($.edata))+'</span>',place:'<span class="yellow">'+R.str(R.at($.plsinfo,$.pls))+'</span>'})+"<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        if (R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))) {
          if (R.bool(!R.eq($.action, "focus"))) {
            R.modify(R.slot($,"log"),".",event("foeAlreadyDead",{name:'<span class="red">'+R.str(npcCaption($.edata))+'</span>'})+"<br>");
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
          $.action = "corpse";
          $.bid = R.copy(R.at($.edata, "pid"));
          c.f.findcorpse(R.slot($, "edata"));
          return null;
        }
        $.q7_battle_state = R.copy(c.f.quest_get_q7_battle_state(R.slot($, "data"), R.slot($, "edata")));
        if (R.bool(!R.bool(!R.bool($.q7_battle_state)))) {
          if (R.bool(R.eq($.command, "quest_cheer"))) {
            $.q7_result = R.copy(c.f.quest_handle_q7_cheer($.command, R.slot($, "data"), R.slot($, "edata")));
            if (R.bool($.q7_result)) {
              if (R.bool(R.eq($.q7_result, 1))) {
                c.f["revbattle\\findenemy_rev"]($.edata);
              }
              return null;
            }
          } else if (R.bool(!R.eq($.command, "back"))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023187⟫</span><br>");
            c.f["revbattle\\findenemy_rev"]($.edata);
            return null;
          }
        }
        if (R.bool(R.eq($.command, "changewep"))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.change_subwep();
          c.f["revbattle\\findenemy_rev"]($.edata);
          return null;
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
        if (R.bool((R.bool((R.bool(R.eq($.command, "chase")) || R.bool(R.eq($.command, "pchase")))) || R.bool(R.eq($.command, "dfight"))))) {
          c.f["revbattle\\findenemy_rev"]($.edata);
          return null;
        }
        if (R.bool(R.eq($.command, "back"))) {
          $.flag = R.copy(c.f["revbattle\\escape_from_enemy"](R.slot($, "data"), R.slot($, "edata")));
          if (R.bool($.flag)) {
            $.mode = "command";
          } else {
            c.f["revcombat\\rev_combat_prepare"](R.slot($, "data"), R.slot($, "edata"), 0);
          }
          return null;
        }
        if (R.bool(R.eq($.command, "focus"))) {
          c.f.title_search_meet(R.slot($, "data"), $.edata);
          $.active_r = R.copy(c.f.min(4, (R.num(c.f["revbattle\\calc_active_rate"](R.slot($, "data"), R.slot($, "edata"))) - R.num(40))));
          $.force_player_initiative = R.copy((R.bool(c.f.function_exists("ruleset_force_player_initiative_hook")) ? c.f.ruleset_force_player_initiative_hook($.edata, $.data) : null));
          $.active_dice = R.copy((R.bool($.force_player_initiative) ? (R.num($.active_r) - R.num(1)) : c.f.diceroll(99)));
          if (R.bool((R.cmp($.active_dice, $.active_r) < 0))) {
            $.action = "enemy";
            $.bid = R.copy(R.at($.edata, "pid"));
            c.f["revbattle\\findenemy_rev"]($.edata);
          } else {
            c.f["revcombat\\rev_combat_prepare"](R.slot($, "edata"), R.slot($, "data"), 0);
          }
          return null;
        }
        if (R.bool(R.eq($.command, "cover"))) {
          $.action = "";
          $.bid = 0;
          if (R.bool(!R.bool(R.lookup($.clbpara, "coveratk")))) {
            R.modify(R.slot($, "log"), ".", "⟪023188⟫<br>");
            $.mode = "command";
            return null;
          }
          $.coid = R.copy(R.at($.clbpara, "coveratk"));
          R.remove($.clbpara, "coveratk");
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.coid) + "' AND pls='" + R.str($.pls) + "' AND hp>0 ")));
          if (R.bool(!R.bool($.db.num_rows($.result)))) {
            R.modify(R.slot($, "log"), ".", "⟪023188⟫<br>");
            $.mode = "command";
            return null;
          }
          $.cdata = R.copy(c.f.fetch_playerdata_by_pid($.coid));
          if (!canAssist($.data,$.cdata)) {R.modify(R.slot($,"log"),".","⟪023188⟫<br>");$.mode="command";return null;}
          if (R.bool((R.bool(!R.bool(!R.bool(c.f.get_skillpara("c11_merc", "id", $.clbpara)))) && R.bool(c.f.in_array($.coid, c.f.get_skillpara("c11_merc", "id", $.clbpara)))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
            $.cokey = R.copy(c.f.array_search($.coid, c.f.get_skillpara("c11_merc", "id", $.clbpara)));
            if(c.f.skill_merc_paid("c11_merc", $.cokey, R.slot($, "cdata"))===false)return null;
          }
          R.child(R.slot($, "cdata"), "is_coveratk").value = 1;
          c.f["revcombat\\rev_combat_prepare"](R.slot($, "cdata"), R.slot($, "edata"), 1);
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "bskill_c11_merc"), 0, true))) {
          $.mkey = R.copy(c.f.str_replace("bskill_c11_merc", "", $.command));
          $.sk = "c11_merc";
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "cancover", true), $.mkey))))) {
            $.mid = R.copy(R.at(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "id"), $.mkey));
            $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
            $.mccost = (R.num(c.f.get_skillvars($.sk, "atkp")) * R.num(R.at(c.f.get_skillpara($.sk, "paid", $.clbpara), $.mkey)));
            const away=!canAssist($.data,$.mdata);
            if (away || R.num($.money)<$.mccost) {
              R.modify(R.slot($,"log"),".",away?"⟪023188⟫<br>":"⟪023197⟫<br>");
              c.f["revbattle\\findenemy_rev"]($.edata);
              return null;
            }
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
            if(!(c.options.arena?.countMercenaryActions===true))R.modify(R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mkey), "+", c.f.get_skillvars($.sk, "atkp"));
            if(c.f.skill_merc_paid($.sk, $.mkey, R.slot($, "mdata"),c.f.get_skillvars($.sk, "atkp"))===false)return null;
            R.modify(R.slot($, "money"), "-", $.mccost);
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mercAttack",{cash:$.mccost,name:R.at($.mdata,"name")}))+'</span>'+"<br>");
            R.child(R.slot($, "mdata"), "is_merc").value = 1;
            if (R.bool((R.bool(($.message != null)) && R.bool(R.eq($.message, "noactive"))))) {
              $.message = "";
              $.active_r = R.copy(c.f["revbattle\\calc_active_rate"](R.slot($, "mdata"), R.slot($, "edata")));
              $.active_dice = R.copy(c.f.diceroll(99));
              if (R.bool((R.cmp($.active_dice, $.active_r) < 0))) {
                c.f["revcombat\\rev_combat_prepare"](R.slot($, "mdata"), R.slot($, "edata"), 1);
              } else {
                R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023192⟫</span><br>");
                c.f["revcombat\\rev_combat_prepare"](R.slot($, "edata"), R.slot($, "mdata"), 0);
              }
            } else {
              c.f["revcombat\\rev_combat_prepare"](R.slot($, "mdata"), R.slot($, "edata"), 1);
            }
          } else {
            c.f["revcombat\\rev_combat_prepare"](R.slot($, "data"), R.slot($, "edata"), 1);
          }
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "bskill_set_"), 0, true))) {
          $.sk = R.copy(c.f.substr($.command, 7));
          $.encounter = R.copy(c.f.in_array($.action, R.list(["enemy", "chase", "pchase", "dfight"]), true));
          if (R.bool((R.bool(!R.bool($.encounter)) || R.bool(!R.bool(c.f["revcombat\\can_use_set_attack"]($.data, $.sk)))))) {
            R.modify(R.slot($, "log"), ".", "⟪023193⟫<br>");
            if (R.bool((R.bool($.encounter) && R.bool((R.cmp($.hp, 0) > 0))))) {
              c.f["revbattle\\findenemy_rev"]($.edata);
            }
            return null;
          }
        }
        if (R.bool(R.eq($.command, "bskill_c25_net", true))) {
          R.alias(R.slot($, "c25_net_item"), R.slot(c.globals, "c25_net_item"));
          if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(R.int($.club), 25, true)) || R.bool(c.f.check_skill_unlock("c25_net", $.data)))) || R.bool((R.cmp($.hp, 0) <= 0)))) || R.bool(!R.eq(R.at($.edata, "pls"), $.pls)))) || R.bool(!R.eq(R.int(R.at($.edata, "pgroup")), R.int($.pgroup), true))))) {
            R.modify(R.slot($, "log"), ".", "⟪023194⟫<br>");
            c.f["revbattle\\findenemy_rev"]($.edata);
            return null;
          }
          if (R.bool((R.bool(($.c25_net_item != null)) && R.bool(!R.bool(c.f.is_string($.c25_net_item)))))) {
            R.modify(R.slot($, "log"), ".", "⟪023195⟫<br>");
            c.f["revbattle\\findenemy_rev"]($.edata);
            return null;
          }
          $.net_input = R.copy(($.c25_net_item ?? ""));
          $.net_found = false;
          const _loop1Source = c.f.club25_board($.data);
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.row = R.copy(_loop1Source[_loop1Key]);
            if (R.bool((R.bool((R.bool(R.at($.row, "can_net")) && R.bool((R.bool(R.at($.edata, "type")) || R.bool(R.eq(R.at($.row, "source"), "trap", true)))))) && R.bool((R.bool(R.eq($.net_input, "", true)) || R.bool(R.eq($.net_input, R.at($.row, "key"), true))))))) {
              $.net_found = true;
              break _loop1;
            }
          }
          if (R.bool(!R.bool($.net_found))) {
            R.modify(R.slot($, "log"), ".", "⟪019420⟫<br>");
            c.f["revbattle\\findenemy_rev"]($.edata);
            return null;
          }
          R.child(R.slot($, "data"), "c25_net_input").value = R.copy($.net_input);
        }
        if (R.bool(R.eq($.command, "bskill_tl_binglai", true))) {
          $.locked = R.copy(c.f.check_skill_unlock("tl_binglai", $.data));
          $.cost = R.copy(c.f.check_skill_cost("tl_binglai", $.data));
          if (R.bool((R.bool((R.bool($.locked) || R.bool($.cost))) || R.bool((R.cmp($.hp, 0) <= 0))))) {
            R.modify(R.slot($, "log"), ".", (R.str((R.bool($.locked) ? c.f.parse_skilllockdesc("tl_binglai", $.locked) : ((_v) => R.bool(_v) ? _v : "⟪023196⟫")($.cost))) + R.str("<br>")));
            c.f["revbattle\\findenemy_rev"]($.edata);
            return null;
          }
        }
        if (R.bool(!R.bool(!R.bool($.message)))) {
          R.child(R.slot($, "data"), "message").value = R.copy($.message);
        }
        c.f["revcombat\\rev_combat_prepare"](R.slot($, "data"), R.slot($, "edata"), 1, $.command);
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\findenemy_rev", function rule_revbattle_findenemy_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["edata"]);
      try {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
        R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
        R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
        R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "battle_skills"), R.slot(c.globals, "battle_skills"));
        R.alias(R.slot($, "quest_battle_mode"), R.slot(c.globals, "quest_battle_mode"));
        R.alias(R.slot($, "quest_battle_state"), R.slot(c.globals, "quest_battle_state"));
        $.quest_battle_mode = "";
        $.quest_battle_state = R.record();
        R.child(R.slot($, "edata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
        $.ismeet = R.copy((R.bool((R.bool(!R.eq(c.f.strpos(R.at($.pdata, "action"), "chase"), false, true)) || R.bool(!R.eq(c.f.strpos(R.at($.pdata, "action"), "dfight"), false, true)))) ? 1 : 0));
        $.battle_title = R.copy(c.f["revbattle\\init_battle_title"]($.pdata, $.edata, $.ismeet));
        R.modify(R.slot($, "log"), ".", c.f["revbattle\\init_battle_log"]($.pdata, $.edata, $.ismeet));
        c.f.init_battle_rev($.pdata, $.edata, $.ismeet);
        $.quest_battle_state = R.copy(c.f.quest_get_q7_battle_state(R.slot($, "pdata"), R.slot($, "edata")));
        if (R.bool(!R.bool(!R.bool($.quest_battle_state)))) {
          $.quest_battle_mode = "Q7";
        }
        $.neut_flag = R.copy((R.bool(R.eq(R.at($.edata, "pose"), 7)) ? 1 : 0));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pdata, "clbpara", true), "skill"))))) {
          $.battle_skills = R.record();
          $.sk_nums = 0;
          const _loop2Source = R.at(R.at($.pdata, "clbpara"), "skill");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.sk = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(c.f.get_skilltags($.sk, "battle"))) {
              $.sk_desc = "";
              $.unlock = R.copy(c.f.check_skill_unlock($.sk, $.pdata));
              if (R.bool($.unlock)) {
                if (R.bool(c.f.get_skilltags($.sk, "unlock_battle_hidden"))) {
                  continue _loop2;
                }
                R.modify(R.slot($, "sk_desc"), ".", c.f.parse_skilllockdesc($.sk, $.unlock));
              } else {
                $.unlock = R.copy(c.f.check_skill_cost($.sk, $.pdata));
                if (R.bool($.unlock)) {
                  R.modify(R.slot($, "sk_desc"), ".", $.unlock);
                }
              }
              if (R.bool(!R.bool($.sk_desc))) {
                $.sk_desc = R.copy(c.f.parse_skilldesc($.sk, $.pdata, 1));
              }
              R.child(R.slot($, "battle_skills"), $.sk_nums).value = R.list([R.copy($.unlock), R.copy($.sk), R.copy($.sk_desc)]);
              R.increment(R.slot($, "sk_nums"), 1, true);
            }
            if (R.bool((R.bool(R.eq($.sk, "c11_merc")) && R.bool(!R.bool(!R.bool(c.f.get_skillpara("c11_merc", "cancover", R.at($.pdata, "clbpara")))))))) {
              $.mcids = R.copy(c.f.get_skillpara($.sk, "cancover", R.at($.pdata, "clbpara")));
              const _loop3Source = $.mcids;
              _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                c.tick();
                $.mkey = _loop3Key;
                $.mc = R.copy(_loop3Source[_loop3Key]);
                if (R.bool($.mc)) {
                  $.mid = R.copy(R.at(c.f.get_skillpara($.sk, "id", R.at($.pdata, "clbpara")), $.mkey));
                  $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
                  if (!canAssist($.pdata,$.mdata)) continue;
                  $.mccost = (R.num(c.f.get_skillvars($.sk, "atkp")) * R.num(R.at(c.f.get_skillpara($.sk, "paid", R.at($.pdata, "clbpara")), $.mkey)));
                  $.unlock = R.copy((R.bool((R.cmp($.mccost, R.at($.pdata, "money")) > 0)) ? 1 : 0));
                  $.sk_desc=R.bool($.unlock)?"⟪023197⟫":event("mercCommandHint",{cash:'<span class="yellow">'+R.str($.mccost)+'</span>',name:'<span class="yellow">'+R.str(R.at($.mdata,"name"))+'</span>',lock:'<span class="yellow">'+R.str("⟪023200⟫")+'</span>',chase:'<span class="yellow">'+R.str("⟪002359⟫")+'</span>'});
                  R.child(R.child(R.slot($, "cskills"), (R.str($.sk) + R.str($.mkey))), "name").value = "⟪023202⟫";
                  R.child(R.slot($, "battle_skills"), $.sk_nums).value = R.list([R.copy($.unlock), (R.str($.sk) + R.str($.mkey)), R.copy($.sk_desc)]);
                  R.increment(R.slot($, "sk_nums"), 1, true);
                }
              }
            }
            if (R.bool((R.bool(R.eq(c.f.strpos(R.at($.pdata, "wepk"), "WB"), 0, true)) && R.bool(R.eq(R.at($.pdata, "weps"), $.nosta, true))))) {
              $.pos_a = 0;
              _loop4: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                if (R.bool(R.eq(R.at($.pdata, (R.str("itmk") + R.str($.i))), "GA"))) {
                  $.pos_a = R.copy($.i);
                  break _loop4;
                }
              }
              if (!c.revisiting && R.bool($.pos_a)) {
                R.modify(R.slot($, "log"), ".", "⟪023203⟫");
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
                c.f.itemuse_ugb(R.slot($, "pdata"), $.pos_a);
              }
            }
          }
        }
        $.w1 = R.copy(c.f.substr(R.at($.pdata, "wepk"), 1, 1));
        $.w2 = R.copy(c.f.substr(R.at($.pdata, "wepk"), 2, 1));
        if (R.bool((R.bool((R.bool(!R.bool($.w2)) || R.bool(c.f.is_numeric($.w2)))) || R.bool(R.eq("|", $.w2))))) {
          $.w2 = "";
        }
        if (R.bool((R.bool((R.bool(R.eq($.w1, "G")) || R.bool(R.eq($.w1, "J")))) && R.bool(R.eq(R.at($.pdata, "weps"), $.nosta))))) {
          $.w1 = "P";
        }
        c.include(c.f.template("battlecmd_rev"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        $.main = "battle_rev";
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\escape_from_enemy", function rule_revbattle_escape_from_enemy(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
      try {
        R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
        R.alias(R.slot($, "action"), R.slot(c.globals, "action"));
        R.alias(R.slot($, "bid"), R.slot(c.globals, "bid"));
        R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
        R.alias(R.slot($, "chase_escape_obbs"), R.slot(c.globals, "chase_escape_obbs"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.can_leave = (R.bool((R.bool(R.eq($.bid, R.at($.pd, "pid"))) && R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "hydraulic_mark"))));
        if (R.bool((R.bool((R.bool((R.bool((R.bool($.can_leave) && R.bool(R.eq($.action, "enemy", true)))) && R.bool(c.f.in_array(R.int(R.at($.pd, "type")), R.list([90, 91, 92]), true)))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "kill_minion"))))) && R.bool(c.f.title_reward_has($.pa, 116))))) {
          $.times = R.copy((R.lookup(R.lookup($.pa, "clbpara", true), "tr_116", true) ?? 0));
          if (R.bool((R.cmp($.times, 10) < 0))) {
            R.child(R.child(R.slot($, "pa"), "clbpara"), "tr_116").value = R.add($.times, 1);
            R.child(R.slot($, "pa"), "sp").value = R.copy(c.f.min(R.at($.pa, "msp"), R.add(R.at($.pa, "sp"), 30)));
            R.modify(R.slot($, "log"), ".", "⟪023204⟫30⟪010349⟫<br>");
          }
        } else if (R.bool((R.bool(!R.bool((R.bool(c.f.function_exists("erc_is_kiko_boss")) && R.bool(c.f.erc_is_kiko_boss($.pd))))) && R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.action, "pchase")) || R.bool(R.eq($.action, "dfight")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "hydraulic_mark")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "wire")))))) || R.bool(!R.eq(c.f.strpos((R.lookup($.pa, "inf", true) ?? ""), "l"), false, true))))))) {
          $.escape_dice = R.copy(c.f.diceroll(99));
          $.escape_success = (R.num(100) - R.num($.chase_escape_obbs));
          if (R.bool(c.f.function_exists("erc_escape_rate"))) {
            $.escape_success = R.copy(c.f.erc_escape_rate($.pa, $.escape_success));
          }
          if (R.bool(c.f.function_exists("race_escape_rate"))) {
            $.escape_success = R.copy(c.f.race_escape_rate($.pa, $.escape_success));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "hydraulic_mark"))))) {
            $.escape_success = 0;
          }
          if (R.bool((R.cmp($.escape_dice, $.escape_success) >= 0))) {
            if (R.bool((R.bool((R.bool((R.bool($.can_leave) && R.bool(c.f.in_array($.action, R.list(["enemy", "chase", "pchase", "dfight"]), true)))) && R.bool((R.cmp((R.lookup(R.lookup($.pa, "clbpara", true), "tr_65", true) ?? 0), 2) < 0)))) && R.bool(c.f.title_reward_has($.pa, 65))))) {
              R.child(R.child(R.slot($, "pa"), "clbpara"), "tr_65").value = R.add((R.lookup(R.lookup($.pa, "clbpara", true), "tr_65", true) ?? 0), 1);
              R.modify(R.slot($, "log"), ".", "⟪023205⟫<br>");
            } else {
              R.modify(R.slot($, "log"), ".", "⟪023206⟫<br>");
              R.child(R.slot($, "pa"), "fail_escape").value = 1;
              return 0;
            }
          }
        }
        R.modify(R.slot($, "log"), ".", "⟪019469⟫<br>");
        if (R.bool(c.f.function_exists("erc_escape"))) {
          c.f.erc_escape(R.slot($, "pa"), R.slot($, "pd"));
        }
        $.action = "";
        $.bid = 0;
        if (R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0))) {
          $.nm = R.copy((R.bool($.fog) ? event("obscured") : npcCaption($.pd)));
          c.f.check_add_searchmemory(R.at($.pd, "pid"), "enemy", $.nm, R.slot($, "pa"));
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
          if (R.bool(c.f.function_exists("remove_memory_by_pid"))) {
            c.f.remove_memory_by_pid(R.at($.pd, "pid"), $.pa);
          }
        }
        R.remove($.clbpara, "battle_turns");
        return 1;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\findneut", function rule_revbattle_findneut(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["edata","kind"], [0]);
      if (_args.length <= 1) $.kind = 0;
      try {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
        R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
        R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
        $.battle_title = R.copy((R.bool($.kind) ? "⟪023207⟫" : "⟪023208⟫"));
        R.child(R.slot($, "pdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pdata, "clbpara")));
        R.child(R.slot($, "edata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
        c.f.init_battle_rev($.pdata, $.edata, 1);
        R.modify(R.slot($,"log"),".",event("foeSpotted",{name:'<span class="yellow">'+R.str(npcCaption($.edata))+'</span>'})+"<br>");
        if (R.bool(!R.bool($.kind))) {
          R.modify(R.slot($, "log"), ".", "⟪023209⟫<br>");
        }
        if (R.bool(R.eq(R.at(R.at($.edata, "clbpara"), "post"), R.at($.pdata, "pid")))) {
          R.modify(R.slot($, "log"), ".", "⟪023213⟫<br>\n\t\t\t<br><span class='sienna'>⟪023210⟫</span><br>\n\t\t\t<br>⟪023211⟫<br>\n\t\t\t⟪023214⟫<br>\n\t\t\t<br>⟪023212⟫<br><br>");
          $.action = "";
          R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
          R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
          R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
          R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
          R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
          $.iid = R.copy(R.at(R.at($.edata, "clbpara"), "postid"));
          $.itm0 = R.copy(R.at($.edata, (R.str("itm") + R.str($.iid))));
          $.itmk0 = R.copy(R.at($.edata, (R.str("itmk") + R.str($.iid))));
          $.itmsk0 = R.copy(R.at($.edata, (R.str("itmsk") + R.str($.iid))));
          $.itme0 = R.copy(R.at($.edata, (R.str("itme") + R.str($.iid))));
          $.itms0 = R.copy(R.at($.edata, (R.str("itms") + R.str($.iid))));
          $.sponsorid = R.copy(R.at(R.at($.edata, "clbpara"), "sponsor"));
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "gambling WHERE uid = '" + R.str($.sponsorid) + "'")));
          $.sordata = R.copy($.db.fetch_array($.result));
          c.f.addnews($.now, "gpost_success", R.at($.sordata, "uname"), $.itm0, R.at($.pdata, "name"));
          R.remove(R.at($.edata, "clbpara"), "post");
          R.remove(R.at($.edata, "clbpara"), "postid");
          R.remove(R.at($.edata, "clbpara"), "sponsor");
          R.child(R.slot($, "edata"), "hp").value = 0;
          c.f.destory_corpse(R.slot($, "edata"));
          $.db.query(("UPDATE " + R.str($.tablepre) + "gambling SET bnid=0 WHERE uid='" + R.str($.sponsorid) + "'"));
        }
        c.include(c.f.template("findneut"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
        $.main = "battle_rev";
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revbattle\\init_battle_title", function rule_revbattle_init_battle_title(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"]);
      if (_args.length <= 2) $.ismeet = 0;
      if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "chase"), false, true))) {
        if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "pchase"), false, true))) {
          $.title = "⟪023215⟫";
        } else {
          $.title = "⟪023216⟫";
        }
      }
      if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "dfight"), false, true))) {
        $.title = "⟪023217⟫";
      } else {
        $.title = "⟪023218⟫";
      }
      return $.title;
      return null;
    });
    c.declare("revbattle\\init_battle_log", function rule_revbattle_init_battle_log(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"]);
      if (_args.length <= 2) $.ismeet = 0;
      try {
        R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
        R.child(R.slot($, "pd"), "name").value = R.copy((R.bool((R.bool((R.bool($.fog) && R.bool(!R.bool($.ismeet)))) && R.bool(c.f.check_skill_unlock("c6_godeyes", $.pa)))) ? event("obscured") : R.at($.pd, "name")));
        if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "chase"), false, true))) {
          if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "pchase"), false, true))) {
            $.battle_log = ("⟪023143⟫<span class=\"red\">" + R.str(npcCaption($.pd)) + "</span>⟪023219⟫<br>");
          } else {
            $.battle_log = ("⟪023220⟫<span class=\"red\">" + R.str(npcCaption($.pd)) + "</span>⟪025704⟫<br>");
          }
        } else if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "action"), "dfight"), false, true))) {
          $.battle_log = ("⟪023221⟫<span class=\"red\">" + R.str(npcCaption($.pd)) + "</span>⟪023222⟫<br>");
        } else {
          if (R.bool(R.eq(R.at($.pd, "pose"), 7))) {
            $.battle_log=event("foeSpotted",{name:'<span class="lime">'+R.str(npcCaption($.pd))+'</span>'})+"<br>⟪023223⟫<br>";
          } else {
            $.battle_log=event("enemyUnaware",{name:'<span class="red">'+R.str(npcCaption($.pd))+'</span>'})+"<br>⟪023225⟫<br>";
          }
        }
        return $.battle_log;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.calc.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_search.func.php")), $, true, false);
  }
  return 1;
}
