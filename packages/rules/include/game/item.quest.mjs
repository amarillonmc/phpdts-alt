// BUFFALO · include/game/item.quest.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("quest_q6_consume_clue_charge", function rule_quest_q6_consume_clue_charge(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["charges","nosta","is_replacement"], [0]);
    try {
      if (R.bool((R.bool(!R.bool($.is_replacement)) && R.bool(!R.eq($.charges, $.nosta))))) {
        R.increment(R.slot($, "charges"), -1, true);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_quest", function rule_item_quest(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara_raw"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      $.itmpara = R.copy(c.f.get_itmpara($.itmpara_raw));
      if (R.bool(!R.bool(R.lookup($.itmpara, "IsQuestItem")))) {
        return false;
      }
      $.qid = R.copy((R.bool((R.lookup($.itmpara, "QuestID") != null)) ? R.at($.itmpara, "QuestID") : ""));
      $.action = R.copy((R.bool((R.lookup($.itmpara, "QuestAction") != null)) ? R.at($.itmpara, "QuestAction") : ""));
      if (R.bool(!R.bool($.qid))) {
        return false;
      }
      c.f.quest_init_state(R.slot($, "clbpara"));
      if (R.bool((R.bool(R.eq($.qid, "Q1")) && R.bool(R.eq($.action, "summon"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q1")))) {
          R.modify(R.slot($, "log"), ".", "⟪021905⟫<br>");
          return true;
        }
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q1", R.slot($, "data"), "hunt"));
        if (R.bool($.npc_id)) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q1"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q1"), "step").value = 2;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q1"), "step_desc").value = "⟪006563⟫";
          R.modify(R.slot($, "log"), ".", "⟪021906⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q2")) && R.bool(R.eq($.action, "summon"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q2")))) {
          R.modify(R.slot($, "log"), ".", "⟪021907⟫<br>");
          return true;
        }
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q2", R.slot($, "data"), "protect", R.dict(["buff_level", 1])));
        if (R.bool($.npc_id)) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "buff_level").value = 1;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "step").value = 1;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "step_desc").value = "⟪021908⟫";
          c.f.quest_spawn_item("q2_guard", R.slot($, "data"), R.dict(["LinkedNPCID", R.copy($.npc_id), "BuffLevel", 1]));
          R.modify(R.slot($, "log"), ".", "⟪021909⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q2")) && R.bool(R.eq($.action, "guard"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q2")))) {
          R.modify(R.slot($, "log"), ".", "⟪021907⟫<br>");
          return true;
        }
        $.linked_npc = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "LinkedNPCID")))) ? R.at($.itmpara, "LinkedNPCID") : 0));
        if (R.bool((R.bool(!R.bool($.linked_npc)) || R.bool(!R.bool(c.f.quest_is_npc_alive($.linked_npc)))))) {
          R.modify(R.slot($, "log"), ".", "⟪021910⟫<br>");
          c.f.quest_fail("Q2", R.slot($, "data"), "protected_npc_dead");
          return true;
        }
        $.npcdata = R.copy(c.f.fetch_playerdata_by_pid($.linked_npc));
        R.child(R.slot($, "npcdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npcdata, "clbpara")));
        $.buff_level = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "BuffLevel")))) ? c.f.intval(R.at($.itmpara, "BuffLevel")) : 1));
        $.hp_cost = R.copy(c.f.max(10, (R.num($.buff_level) * R.num(5))));
        $.heal = R.copy(c.f.max(20, (R.num($.buff_level) * R.num(10))));
        if (R.bool((R.cmp($.hp, $.hp_cost) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021911⟫<br>");
          return true;
        }
        R.modify(R.slot($, "hp"), "-", $.hp_cost);
        R.child(R.slot($, "npcdata"), "hp").value = R.copy(c.f.min(R.at($.npcdata, "mhp"), R.add(R.at($.npcdata, "hp"), $.heal)));
        $.buff_level = R.copy(c.f.min(9, R.add($.buff_level, 1)));
        R.child(R.slot($, "itmpara"), "BuffLevel").value = R.copy($.buff_level);
        $.itmpara_raw = R.copy(c.f.json_encode($.itmpara, c.constant("JSON_UNESCAPED_UNICODE")));
        R.modify(R.slot($, "log"), ".", ("⟪021912⟫" + R.str($.hp_cost) + "⟪021913⟫" + R.str($.heal) + "⟪019346⟫<br>"));
        R.child(R.child(R.slot($, "npcdata"), "clbpara"), "buff_level").value = R.copy($.buff_level);
        $.db.query((R.str((R.str(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str(R.at($.npcdata, "hp")) + "', clbpara='")) + R.str(c.f.json_encode(R.at($.npcdata, "clbpara"), c.constant("JSON_UNESCAPED_UNICODE"))))) + R.str(("' WHERE pid='" + R.str($.linked_npc) + "'"))));
        ((_items1) => {
          $.questcfg = R.copy(R.at(_items1, 0));
          return _items1;
        })(R.copy(c.f.quest_get_config()));
        $.ban_success = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q2", true), "ban_success")))) ? R.at(R.at($.questcfg, "Q2"), "ban_success") : 1));
        if (R.bool((R.cmp($.areanum, $.ban_success) >= 0))) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "ready_to_claim").value = 1;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"), "step_desc").value = "⟪021914⟫";
          $.reward = R.copy(c.f.get_questiteminfo());
          $.q2_token_key = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.reward, "q2_token")))) ? "q2_token" : "q2_reward"));
          if (R.bool(!R.bool(!R.bool(R.lookup($.reward, $.q2_token_key))))) {
            $.itm = R.copy(R.at(R.at($.reward, $.q2_token_key), "itm"));
            $.itmk = R.copy(R.at(R.at($.reward, $.q2_token_key), "itmk"));
            $.itme = R.copy(R.at(R.at($.reward, $.q2_token_key), "itme"));
            $.itmsk = R.copy(R.at(R.at($.reward, $.q2_token_key), "itmsk"));
            $.itmpara_raw = R.copy(c.f.json_encode(R.at(R.at($.reward, $.q2_token_key), "itmpara"), c.constant("JSON_UNESCAPED_UNICODE")));
          }
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q2")) && R.bool(R.eq($.action, "reward"))))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q2")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q2", true), "ready_to_claim"))))))) {
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
          }
          if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara_raw = ""))))));
            $.itme = R.copy(($.itms = 0));
          }
          c.f.quest_complete("Q2", R.slot($, "data"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021915⟫<br>");
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q3")) && R.bool(R.eq($.action, "check"))))) {
        ((_items2) => {
          $.questcfg = R.copy(R.at(_items2, 0));
          return _items2;
        })(R.copy(c.f.quest_get_config()));
        $.req = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q3", true), "requirements")))) ? R.at(R.at($.questcfg, "Q3"), "requirements") : R.record()));
        $.pass = true;
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.req, "min_att")))) && R.bool((R.cmp($.att, R.at($.req, "min_att")) < 0))))) {
          $.pass = false;
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.req, "min_def")))) && R.bool((R.cmp($.def, R.at($.req, "min_def")) < 0))))) {
          $.pass = false;
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.req, "min_ss")))) && R.bool((R.cmp($.ss, R.at($.req, "min_ss")) < 0))))) {
          $.pass = false;
        }
        if (R.bool($.pass)) {
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
          }
          if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara_raw = ""))))));
            $.itme = R.copy(($.itms = 0));
          }
          c.f.quest_complete("Q3", R.slot($, "data"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021916⟫<br>");
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q4")) && R.bool(R.eq($.action, "summon"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q4")))) {
          R.modify(R.slot($, "log"), ".", "⟪021917⟫<br>");
          return true;
        }
        ((_items3) => {
          $.questcfg = R.copy(R.at(_items3, 0));
          return _items3;
        })(R.copy(c.f.quest_get_config()));
        $.target_pls = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q4", true), "target_pls")))) ? R.at(R.at($.questcfg, "Q4"), "target_pls") : 0));
        if (R.bool((R.bool(!R.bool(!R.bool($.target_pls))) && R.bool(!R.eq($.pls, $.target_pls))))) {
          R.modify(R.slot($, "log"), ".", "⟪021918⟫<br>");
          return true;
        }
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q4", R.slot($, "data"), "phantom", R.record(), R.dict(["pls", R.copy($.pls)])));
        if (R.bool($.npc_id)) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q4"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q4"), "step").value = 2;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q4"), "step_desc").value = "⟪021919⟫";
          c.f.quest_spawn_item("q4_flower", R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", "⟪021920⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q5")) && R.bool(R.eq($.action, "summon"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q5")))) {
          R.modify(R.slot($, "log"), ".", "⟪021921⟫<br>");
          return true;
        }
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q5", R.slot($, "data"), "purify"));
        if (R.bool($.npc_id)) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q5"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q5"), "step").value = 1;
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q5"), "step_desc").value = "⟪021922⟫";
          c.f.quest_spawn_item("q5_purifier", R.slot($, "data"), R.dict(["LinkedNPCID", R.copy($.npc_id)]));
          R.modify(R.slot($, "log"), ".", "⟪021923⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q5")) && R.bool(R.eq($.action, "purify"))))) {
        $.linked_npc = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.itmpara, "LinkedNPCID")))) ? R.at($.itmpara, "LinkedNPCID") : 0));
        if (R.bool((R.bool($.linked_npc) && R.bool(c.f.quest_is_npc_alive($.linked_npc))))) {
          $.npcdata = R.copy(c.f.fetch_playerdata_by_pid($.linked_npc));
          ((_items4) => {
            $.questcfg = R.copy(R.at(_items4, 0));
            return _items4;
          })(R.copy(c.f.quest_get_config()));
          $.threshold = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q5", true), "hp_threshold")))) ? R.at(R.at($.questcfg, "Q5"), "hp_threshold") : 20));
          if (R.bool((R.cmp(R.at($.npcdata, "hp"), c.f.round(R.arithmetic((R.num(R.at($.npcdata, "mhp")) * R.num($.threshold)), "/", 100))) <= 0))) {
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
            }
            if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
              $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara_raw = ""))))));
              $.itme = R.copy(($.itms = 0));
            }
            c.f.quest_complete("Q5", R.slot($, "data"));
            return true;
          }
        }
        R.modify(R.slot($, "log"), ".", "⟪021924⟫<br>");
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q6")) && R.bool(R.eq($.action, "clue"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q6")))) {
          R.modify(R.slot($, "log"), ".", "⟪021925⟫<br>");
          return true;
        }
        ((_items5) => {
          $.questcfg = R.copy(R.at(_items5, 0));
          return _items5;
        })(R.copy(c.f.quest_get_config()));
        $.need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q6", true), "candy_need")))) ? c.f.intval(R.at(R.at($.questcfg, "Q6"), "candy_need")) : 3));
        $.need = R.copy(c.f.max(1, $.need));
        R.alias(R.slot($, "qstate"), R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q6"));
        $.progress = R.copy((R.bool((R.lookup($.qstate, "progress") != null)) ? c.f.intval(R.at($.qstate, "progress")) : 0));
        if (R.bool((R.cmp($.progress, $.need) >= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021926⟫<br>");
          return true;
        }
        $.linked_npc = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.qstate, "linked_npc_id")))) ? c.f.intval(R.at($.qstate, "linked_npc_id")) : 0));
        if (R.bool((R.bool($.linked_npc) && R.bool(c.f.quest_is_npc_alive($.linked_npc))))) {
          $.target_name = R.copy((R.bool((R.lookup($.qstate, "target_pls") != null && R.lookup($.plsinfo, R.at($.qstate, "target_pls")) != null)) ? R.at($.plsinfo, R.at($.qstate, "target_pls")) : "⟪021927⟫"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪021928⟫") + R.str($.target_name))) + R.str("⟪025703⟫<br>")));
          return true;
        }
        $.is_replacement = (R.cmp($.linked_npc, 0) > 0);
        $.plslist = R.copy(c.f.array_values(c.f.get_safe_plslist()));
        if (R.bool(!R.bool($.plslist))) {
          R.modify(R.slot($, "log"), ".", "⟪021929⟫<br>");
          return true;
        }
        $.target_pls = R.copy(R.at($.plslist, c.f.array_rand($.plslist)));
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q6", R.slot($, "data"), "hide", R.record(), R.dict(["pls", R.copy($.target_pls)])));
        if (R.bool($.npc_id)) {
          R.child(R.slot($, "qstate"), "target_pls").value = R.copy($.target_pls);
          R.child(R.slot($, "qstate"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.slot($, "qstate"), "step").value = 1;
          R.child(R.slot($, "qstate"), "step_desc").value = (R.str((R.str((R.str((R.str("⟪021930⟫") + R.str(R.add($.progress, 1)))) + R.str("/"))) + R.str($.need))) + R.str("⟪021931⟫"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪021932⟫") + R.str(R.at($.plsinfo, $.target_pls)))) + R.str("⟪025703⟫<br>")));
          c.f.quest_q6_consume_clue_charge(R.slot($, "itms"), $.nosta, $.is_replacement);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021933⟫<br>");
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q6")) && R.bool(R.eq($.action, "candy"))))) {
        ((_items6) => {
          $.questcfg = R.copy(R.at(_items6, 0));
          return _items6;
        })(R.copy(c.f.quest_get_config()));
        $.need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q6", true), "candy_need")))) ? R.at(R.at($.questcfg, "Q6"), "candy_need") : 3));
        if (R.bool((R.cmp($.itms, $.need) >= 0))) {
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.modify(R.slot($, "itms"), "-", $.need);
          }
          if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara_raw = ""))))));
            $.itme = R.copy(($.itms = 0));
          }
          c.f.quest_complete("Q6", R.slot($, "data"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021934⟫<br>");
        }
        return true;
      }
      if (R.bool((R.bool(R.eq($.qid, "Q7")) && R.bool(R.eq($.action, "summon"))))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q7")))) {
          R.modify(R.slot($, "log"), ".", "⟪021935⟫<br>");
          return true;
        }
        $.npc_id = R.copy(c.f.quest_spawn_npc("Q7", R.slot($, "data"), "idol"));
        if (R.bool($.npc_id)) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q7"), "linked_npc_id").value = R.copy($.npc_id);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q7"), "step_desc").value = "⟪021936⟫";
          R.modify(R.slot($, "log"), ".", "⟪021937⟫<br>");
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        return true;
      }
      if (R.bool(R.eq($.action, "reward"))) {
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        R.modify(R.slot($, "log"), ".", "⟪021938⟫<br>");
        return true;
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, false);
  return 1;
}
