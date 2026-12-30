// BUFFALO · include/game/quest.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("quest_init_state", function rule_quest_init_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clbpara"], [0]);
    try {
      if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
        $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "quest"))) || R.bool(!R.bool(c.f.is_array(R.at($.clbpara, "quest"))))))) {
        R.child(R.slot($, "clbpara"), "quest").value = R.record();
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "active")))) {
        R.child(R.child(R.slot($, "clbpara"), "quest"), "active").value = R.record();
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "completed")))) {
        R.child(R.child(R.slot($, "clbpara"), "quest"), "completed").value = R.record();
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "failed")))) {
        R.child(R.child(R.slot($, "clbpara"), "quest"), "failed").value = R.record();
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "cooldown")))) {
        R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown").value = R.record();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_get_config", function rule_quest_get_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.get_questcfg();
    return null;
  });
  c.declare("quest_flavor_note", function rule_quest_flavor_note(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","stage","reason"]);
    if (_args.length <= 2) $.reason = "";
    try {
      R.alias(R.slot($, "notes"), c.localStatic("quest_flavor_note", "notes", () => R.dict([
        "Q1", R.dict(["offer", "⟪022847⟫", "start", "⟪022848⟫", "complete", "⟪022849⟫", "fail_target_killed_by_other", "⟪022850⟫"]),
        "Q2", R.dict(["offer", "⟪022851⟫", "start", "⟪022852⟫", "complete", "⟪022853⟫", "fail_protected_npc_dead", "⟪022854⟫"]),
        "Q3", R.dict(["offer", "⟪022855⟫", "start", "⟪022856⟫", "complete", "⟪022857⟫"]),
        "Q4", R.dict(["offer", "⟪022858⟫", "start", "⟪022859⟫", "complete", "⟪022860⟫"]),
        "Q5", R.dict(["offer", "⟪022861⟫", "start", "⟪022862⟫", "complete", "⟪022863⟫", "fail_purify_target_killed", "⟪022864⟫"]),
        "Q6", R.dict(["offer", "⟪022865⟫", "start", "⟪022866⟫", "complete", "⟪022867⟫", "fail_hide_npc_killed", "⟪022868⟫"]),
        "Q7", R.dict(["offer", "⟪022869⟫", "start", "⟪022870⟫", "complete", "⟪022871⟫", "fail_idol_killed_by_other", "⟪022872⟫"])
      ])));
      if (R.bool(R.eq($.stage, "fail", true))) {
        if (R.bool((R.bool(!R.bool(!R.bool($.reason))) && R.bool((R.lookup(R.lookup($.notes, $.qid, true), (R.str("fail_") + R.str($.reason))) != null))))) {
          return R.at(R.at($.notes, $.qid), (R.str("fail_") + R.str($.reason)));
        }
        $.fallback_reasons = R.dict([
          "target_killed_by_other", "⟪022873⟫",
          "protected_npc_dead", "⟪022874⟫",
          "purify_target_killed", "⟪022875⟫",
          "hide_npc_killed", "⟪022876⟫",
          "idol_killed_by_other", "⟪022877⟫",
          "area_ban", "⟪022878⟫",
          "timeout", "⟪022879⟫"
        ]);
        return (R.bool((R.lookup($.fallback_reasons, $.reason) != null)) ? R.at($.fallback_reasons, $.reason) : "⟪022880⟫");
      }
      return (R.bool((R.lookup(R.lookup($.notes, $.qid, true), $.stage) != null)) ? R.at(R.at($.notes, $.qid), $.stage) : "");
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_get_global_value", function rule_quest_get_global_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["questcfg_global","key","default"]);
    return (R.bool((R.lookup($.questcfg_global, $.key) != null)) ? c.f.intval(R.at($.questcfg_global, $.key)) : $.default);
    return null;
  });
  c.declare("quest_is_available", function rule_quest_is_available(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","cfg","data","check_requirements","check_obbs"], [2]);
    if (_args.length <= 3) $.check_requirements = true;
    if (_args.length <= 4) $.check_obbs = true;
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "floor_board")))) || R.bool(!R.bool(!R.bool(R.lookup($.cfg, "public_sendo"))))))) {
        return false;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), $.qid))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.cfg, "repeatable"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "completed", true), $.qid))))))) {
        return false;
      }
      if (R.bool((R.bool($.check_requirements) && R.bool(!R.bool(!R.bool(R.lookup($.cfg, "assign"))))))) {
        $.acfg = R.copy(R.at($.cfg, "assign"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.acfg, "min_lvl")))) && R.bool((R.cmp($.lvl, R.at($.acfg, "min_lvl")) < 0))))) {
          return false;
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.acfg, "min_ss")))) && R.bool((R.cmp($.ss, R.at($.acfg, "min_ss")) < 0))))) {
          return false;
        }
        if (R.bool((R.bool((R.bool($.check_obbs) && R.bool(!R.bool(!R.bool(R.lookup($.acfg, "obbs")))))) && R.bool((R.cmp(c.f.rand(0, 99), R.at($.acfg, "obbs")) >= 0))))) {
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_get_available_candidates", function rule_quest_get_available_candidates(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","check_requirements","check_obbs"], [0]);
    if (_args.length <= 1) $.check_requirements = true;
    if (_args.length <= 2) $.check_obbs = true;
    try {
      $.candidates = R.record();
      ((_items1) => {
        $.questcfg = R.copy(R.at(_items1, 0));
        return _items1;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool($.questcfg))) {
        return $.candidates;
      }
      const _loop2Source = $.questcfg;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.qid = _loop2Key;
        $.cfg = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(c.f.quest_is_available($.qid, $.cfg, R.slot($, "data"), $.check_requirements, $.check_obbs))) {
          R.child(R.slot($, "candidates"), $.qid).value = R.dict([
            "id", R.copy($.qid),
            "title", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "title")))) ? R.at($.cfg, "title") : $.qid)),
            "tier", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "tier")))) ? R.at($.cfg, "tier") : "normal")),
            "desc", R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.cfg, "steps", true), 1, true), "desc")))) ? R.at(R.at(R.at($.cfg, "steps"), 1), "desc") : ""))
          ]);
        }
      }
      return $.candidates;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_set_offer", function rule_quest_set_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["candidates","data","source"], [1]);
    if (_args.length <= 2) $.source = "wander";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool($.candidates))) {
        return false;
      }
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      $.qids = R.copy(c.f.array_keys($.candidates));
      $.qid = R.copy((R.bool(R.eq($.source, "debug")) ? "" : R.at($.qids, c.f.array_rand($.qids))));
      R.child(R.child(R.slot($, "clbpara"), "quest"), "pending").value = R.dict([
        "source", R.copy($.source),
        "qid", R.copy($.qid),
        "candidates", R.copy((R.bool(R.eq($.source, "debug")) ? $.candidates : R.dict([$.qid, R.copy(R.at($.candidates, $.qid))]))),
        "time", R.copy($.now)
      ]);
      $.mode = "quest";
      if (R.bool(R.eq($.source, "debug"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022881⟫</span><br>");
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022882⟫</span><br>");
        $.offer_note = R.copy(c.f.quest_flavor_note($.qid, "offer"));
        if (R.bool(!R.eq($.offer_note, "", true))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str($.offer_note))) + R.str("</span><br>")));
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_accept_offer", function rule_quest_accept_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "pending")))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022883⟫</span><br>");
        return false;
      }
      $.pending = R.copy(R.at(R.at($.clbpara, "quest"), "pending"));
      if (R.bool((R.bool(!R.bool($.qid)) && R.bool(!R.bool(!R.bool(R.lookup($.pending, "qid"))))))) {
        $.qid = R.copy(R.at($.pending, "qid"));
      }
      if (R.bool((R.bool(!R.bool($.qid)) || R.bool(!R.bool(R.lookup(R.lookup($.pending, "candidates", true), $.qid)))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022884⟫</span><br>");
        return false;
      }
      ((_items3) => {
        $.questcfg = R.copy(R.at(_items3, 0));
        $.questcfg_global = R.copy(R.at(_items3, 1));
        return _items3;
      })(R.copy(c.f.quest_get_config()));
      $.max_active = R.copy(c.f.quest_get_global_value($.questcfg_global, "max_active", 1));
      if (R.bool((R.cmp(c.f.count(R.at(R.at($.clbpara, "quest"), "active")), $.max_active) >= 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022885⟫</span><br>");
        R.remove(R.at($.clbpara, "quest"), "pending");
        return false;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.questcfg, $.qid))) || R.bool(!R.bool(c.f.quest_is_available($.qid, R.at($.questcfg, $.qid), R.slot($, "data"), false, false)))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022886⟫</span><br>");
        R.remove(R.at($.clbpara, "quest"), "pending");
        return false;
      }
      R.remove(R.at($.clbpara, "quest"), "pending");
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign_steps").value = 0;
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "reject_steps").value = 0;
      c.f.quest_start($.qid, R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_reject_offer", function rule_quest_reject_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","apply_cooldown"], [0]);
    if (_args.length <= 1) $.apply_cooldown = true;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items4) => {
        $.questcfg_global = R.copy(R.at(_items4, 1));
        return _items4;
      })(R.copy(c.f.quest_get_config()));
      R.remove(R.at($.clbpara, "quest"), "pending");
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign_steps").value = 0;
      if (R.bool($.apply_cooldown)) {
        $.reject_steps = R.copy(c.f.quest_get_global_value($.questcfg_global, "reject_cooldown_steps", 5));
        $.reject_time = R.copy(c.f.quest_get_global_value($.questcfg_global, "reject_cooldown", 0));
        R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "reject_steps").value = R.copy($.reject_steps);
        if (R.bool((R.cmp($.reject_time, 0) > 0))) {
          R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign").value = R.add($.now, $.reject_time);
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022887⟫</span><br>");
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022888⟫</span><br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_debug_offer", function rule_quest_debug_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items5) => {
        $.questcfg_global = R.copy(R.at(_items5, 1));
        return _items5;
      })(R.copy(c.f.quest_get_config()));
      $.max_active = R.copy(c.f.quest_get_global_value($.questcfg_global, "max_active", 1));
      if (R.bool((R.cmp(c.f.count(R.at(R.at($.clbpara, "quest"), "active")), $.max_active) >= 0))) {
        return false;
      }
      $.candidates = R.copy(c.f.quest_get_available_candidates(R.slot($, "data"), false, false));
      return c.f.quest_set_offer($.candidates, R.slot($, "data"), "debug");
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_try_assign", function rule_quest_try_assign(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "pass")))) && R.bool(R.eq(R.at($.data, "pass"), "bot"))))) {
        return null;
      }
      if (R.bool((R.cmp($.gamestate, 10) < 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.cmd))) || R.bool((R.bool(!R.bool(!R.bool($.mode))) && R.bool(!R.eq($.mode, "command"))))))) {
        return null;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items6) => {
        $.questcfg = R.copy(R.at(_items6, 0));
        $.questcfg_global = R.copy(R.at(_items6, 1));
        return _items6;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool($.questcfg))) {
        return null;
      }
      $.max_active = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.questcfg_global, "max_active")))) ? R.at($.questcfg_global, "max_active") : 1));
      if (R.bool((R.cmp(c.f.count(R.at(R.at($.clbpara, "quest"), "active")), $.max_active) >= 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "cooldown", true), "assign")))) && R.bool((R.cmp($.now, R.at(R.at(R.at($.clbpara, "quest"), "cooldown"), "assign")) < 0))))) {
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "pending"))))) {
        return null;
      }
      if (R.bool(!R.bool(!R.bool($.itms0)))) {
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "cooldown", true), "reject_steps"))))) {
        R.increment(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "reject_steps"), -1, true);
        return null;
      }
      $.assign_threshold = R.copy(c.f.quest_get_global_value($.questcfg_global, "offer_threshold", 3));
      if (R.bool((R.cmp($.assign_threshold, 1) > 0))) {
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "cooldown", true), "assign_steps")))) {
          R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign_steps").value = 0;
        }
        R.increment(R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign_steps"), 1, true);
        if (R.bool((R.cmp(R.at(R.at(R.at($.clbpara, "quest"), "cooldown"), "assign_steps"), $.assign_threshold) < 0))) {
          return null;
        }
        R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign_steps").value = 0;
      }
      $.assign_obbs = R.copy(c.f.quest_get_global_value($.questcfg_global, "assign_obbs", 0));
      if (R.bool((R.bool((R.cmp($.assign_obbs, 0) > 0)) && R.bool((R.cmp(c.f.rand(0, 99), $.assign_obbs) >= 0))))) {
        return null;
      }
      $.candidates = R.copy(c.f.quest_get_available_candidates(R.slot($, "data"), true, true));
      if (R.bool(!R.bool($.candidates))) {
        return null;
      }
      c.f.quest_set_offer($.candidates, R.slot($, "data"), "wander");
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_tick", function rule_quest_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items7) => {
        $.questcfg = R.copy(R.at(_items7, 0));
        $.questcfg_global = R.copy(R.at(_items7, 1));
        return _items7;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool($.questcfg))) {
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), "Q2"))))) {
        R.alias(R.slot($, "qstate"), R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), "Q2"));
        if (R.bool(!R.bool(R.lookup($.qstate, "ready_to_claim")))) {
          $.ban_success = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q2", true), "ban_success")))) ? R.at(R.at($.questcfg, "Q2"), "ban_success") : 1));
          if (R.bool((R.bool((R.cmp($.areanum, $.ban_success) >= 0)) && R.bool(!R.bool(!R.bool(R.lookup($.qstate, "linked_npc_id"))))))) {
            if (R.bool(c.f.quest_is_npc_alive(R.at($.qstate, "linked_npc_id")))) {
              R.child(R.slot($, "qstate"), "ready_to_claim").value = 1;
              R.child(R.slot($, "qstate"), "step").value = 2;
              R.child(R.slot($, "qstate"), "step_desc").value = "⟪021914⟫";
            }
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_start", function rule_quest_start(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data"], [1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items8) => {
        $.questcfg = R.copy(R.at(_items8, 0));
        $.questcfg_global = R.copy(R.at(_items8, 1));
        return _items8;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool(R.lookup($.questcfg, $.qid)))) {
        return null;
      }
      $.cfg = R.copy(R.at($.questcfg, $.qid));
      $.step_desc = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.cfg, "steps", true), 1, true), "desc")))) ? R.at(R.at(R.at($.cfg, "steps"), 1), "desc") : ""));
      $.progress_max = 0;
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "candy_need"))))) {
        $.progress_max = R.copy(R.at($.cfg, "candy_need"));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "cheer_need"))))) {
        $.progress_max = R.copy(R.at($.cfg, "cheer_need"));
      }
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "active"), $.qid).value = R.dict([
        "id", R.copy($.qid),
        "title", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "title")))) ? R.at($.cfg, "title") : $.qid)),
        "tier", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "tier")))) ? R.at($.cfg, "tier") : "normal")),
        "step", 1,
        "step_desc", R.copy($.step_desc),
        "progress", 0,
        "progress_max", R.copy($.progress_max),
        "linked_npc_id", 0,
        "start_time", R.copy($.now)
      ]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.questcfg_global, "assign_cooldown"))))) {
        R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "cooldown"), "assign").value = R.add($.now, R.at($.questcfg_global, "assign_cooldown"));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "items", true), "start"))))) {
        const _loop9Source = R.at(R.at($.cfg, "items"), "start");
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.item_key = R.copy(_loop9Source[_loop9Key]);
          c.f.quest_spawn_item($.item_key, R.slot($, "data"));
        }
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">⟪022889⟫") + R.str(R.at(R.at(R.at(R.at($.clbpara, "quest"), "active"), $.qid), "title")))) + R.str(" ⟪022890⟫</span><br>")));
      $.start_note = R.copy(c.f.quest_flavor_note($.qid, "start"));
      if (R.bool(!R.eq($.start_note, "", true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str($.start_note))) + R.str("</span><br>")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_spawn_item", function rule_quest_spawn_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item_key","data","itmpara_override"], [1]);
    if (_args.length <= 2) $.itmpara_override = R.record();
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.questiteminfo = R.copy(c.f.get_questiteminfo());
      if (R.bool(!R.bool(R.lookup($.questiteminfo, $.item_key)))) {
        return false;
      }
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      $.item = R.copy(R.at($.questiteminfo, $.item_key));
      $.itmpara = R.copy((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : R.record()));
      if (R.bool(!R.bool(!R.bool($.itmpara_override)))) {
        $.itmpara = R.copy(c.f.array_merge($.itmpara, $.itmpara_override));
      }
      $.is_quest_item = !R.bool(!R.bool(R.lookup($.itmpara, "IsQuestItem")));
      $.itmpara = R.copy((R.bool(!R.bool($.itmpara)) ? "" : c.f.json_encode($.itmpara, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.item_label = R.copy((R.bool($.is_quest_item) ? "⟪022891⟫" : "⟪022892⟫"));
      if (R.bool(!R.bool(R.lookup($.data, "itms0")))) {
        R.child(R.slot($, "data"), "itm0").value = R.copy(R.at($.item, "itm"));
        R.child(R.slot($, "data"), "itmk0").value = R.copy(R.at($.item, "itmk"));
        R.child(R.slot($, "data"), "itme0").value = R.copy(R.at($.item, "itme"));
        R.child(R.slot($, "data"), "itms0").value = R.copy(R.at($.item, "itms"));
        R.child(R.slot($, "data"), "itmsk0").value = R.copy(R.at($.item, "itmsk"));
        R.child(R.slot($, "data"), "itmpara0").value = R.copy($.itmpara);
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪007645⟫") + R.str($.item_label))) + R.str("<span class=\"yellow\">"))) + R.str(R.at($.item, "itm")))) + R.str("</span>⟪025703⟫<br>")));
        return true;
      }
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, itmpara, pls) VALUES ('" + R.str(R.at($.item, "itm")) + "', '" + R.str(R.at($.item, "itmk")) + "', '" + R.str(R.at($.item, "itme")) + "', '" + R.str(R.at($.item, "itms")) + "', '" + R.str(R.at($.item, "itmsk")) + "', '" + R.str($.itmpara) + "', '" + R.str(R.at($.data, "pls")) + "')"));
      $.iid = R.copy($.db.insert_id());
      if (R.bool(c.f.function_exists("check_add_searchmemory"))) {
        c.f.check_add_searchmemory($.iid, "itm", R.at($.item, "itm"), R.slot($, "data"));
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str($.item_label) + R.str("<span class=\"yellow\">"))) + R.str(R.at($.item, "itm")))) + R.str("</span>⟪022893⟫<br>")));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_spawn_npc", function rule_quest_spawn_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data","purpose","extra_clbpara","override"], [1]);
    if (_args.length <= 2) $.purpose = "summon";
    if (_args.length <= 3) $.extra_clbpara = R.record();
    if (_args.length <= 4) $.override = R.record();
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      ((_items10) => {
        $.questcfg = R.copy(R.at(_items10, 0));
        $.questcfg_global = R.copy(R.at(_items10, 1));
        return _items10;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.questcfg, $.qid, true), "npc", true), "summon")))) {
        return 0;
      }
      $.npc_cfg = R.copy(R.at(R.at(R.at($.questcfg, $.qid), "npc"), "summon"));
      $.npc_clbpara = R.dict(["quest_id", R.copy($.qid), "linked_player_id", R.copy($.pid), "quest_purpose", R.copy($.purpose)]);
      if (R.bool(!R.bool(!R.bool($.extra_clbpara)))) {
        $.npc_clbpara = R.copy(c.f.array_merge($.npc_clbpara, $.extra_clbpara));
      }
      $.anpcdata = R.dict(["clbpara", R.copy($.npc_clbpara)]);
      if (R.bool(!R.bool(!R.bool($.override)))) {
        const _loop11Source = $.override;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.okey = _loop11Key;
          $.oval = R.copy(_loop11Source[_loop11Key]);
          R.child(R.slot($, "anpcdata"), $.okey).value = R.copy($.oval);
        }
      }
      $.ids = R.copy(c.f.addnpc(R.at($.npc_cfg, "type"), R.at($.npc_cfg, "sub"), 1, $.now, $.anpcdata));
      return (R.bool(!R.bool(!R.bool(R.lookup($.ids, 0)))) ? R.at($.ids, 0) : 0);
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_complete", function rule_quest_complete(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data","reason"], [1]);
    if (_args.length <= 2) $.reason = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      ((_items12) => {
        $.questcfg = R.copy(R.at(_items12, 0));
        $.questcfg_global = R.copy(R.at(_items12, 1));
        return _items12;
      })(R.copy(c.f.quest_get_config()));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), $.qid)))) {
        return null;
      }
      $.cfg = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.questcfg, $.qid)))) ? R.at($.questcfg, $.qid) : R.record()));
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "completed"), $.qid).value = R.dict(["time", R.copy($.now), "reason", R.copy($.reason)]);
      if (R.bool(c.f.function_exists("severe_cure"))) {
        c.f.severe_cure(R.slot($, "data"), R.list(["nightmare"]));
      }
      R.remove(R.at(R.at($.clbpara, "quest"), "active"), $.qid);
      $.questiteminfo = R.copy(c.f.get_questiteminfo());
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "items", true), "reward"))))) {
        const _loop13Source = R.at(R.at($.cfg, "items"), "reward");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.item_key = R.copy(_loop13Source[_loop13Key]);
          if (R.bool((R.bool((R.bool(R.eq($.qid, "Q2")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.questiteminfo, $.item_key, true), "itmpara", true), "QuestAction")))))) && R.bool(R.eq(R.at(R.at(R.at($.questiteminfo, $.item_key), "itmpara"), "QuestAction"), "reward"))))) {
            continue _loop13;
          }
          c.f.quest_spawn_item($.item_key, R.slot($, "data"));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questiteminfo, $.item_key, true), "itm")))) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.questiteminfo, $.item_key, true), "itmpara", true), "IsQuestItem")))))) {
            if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.clbpara, "xharmer_qgift_seen"))) && R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))) && R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue")))))) {
              R.child(R.slot($, "clbpara"), "xharmer_qgift_seen").value = 1;
              R.child(R.slot($, "clbpara"), "dialogue").value = "xharmer_quest_gift";
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"tmagenta\">⟪022894⟫</span><br>");
            }
          }
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "reward", true), "money"))))) {
        R.modify(R.slot($, "money"), "+", R.at(R.at($.cfg, "reward"), "money"));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.cfg, "reward", true), "exp"))))) {
        R.modify(R.slot($, "exp"), "+", R.at(R.at($.cfg, "reward"), "exp"));
      }
      $.complete_note = R.copy(c.f.quest_flavor_note($.qid, "complete"));
      if (R.bool(!R.eq($.complete_note, "", true))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str($.complete_note))) + R.str("</span><br>")));
      }
      R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022895⟫</span><br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_fail", function rule_quest_fail(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data","reason"], [1]);
    if (_args.length <= 2) $.reason = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.f.quest_init_state(R.slot($, "clbpara"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "quest", true), "active", true), $.qid)))) {
        return null;
      }
      R.child(R.child(R.child(R.slot($, "clbpara"), "quest"), "failed"), $.qid).value = R.dict(["time", R.copy($.now), "reason", R.copy($.reason)]);
      R.remove(R.at(R.at($.clbpara, "quest"), "active"), $.qid);
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(c.f.quest_flavor_note($.qid, "fail", $.reason)))) + R.str("</span><br>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_is_npc_alive", function rule_quest_is_npc_alive(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["npc_id"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool($.npc_id))) {
        return false;
      }
      $.result = R.copy($.db.query(("SELECT hp FROM " + R.str($.tablepre) + "players WHERE pid = '" + R.str($.npc_id) + "'")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        return false;
      }
      $.ndata = R.copy($.db.fetch_array($.result));
      return !R.bool(!R.bool(R.lookup($.ndata, "hp")));
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_find_item_slot", function rule_quest_find_item_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","qid","action","match"]);
    if (_args.length <= 3) $.match = R.record();
    _loop14: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
        continue _loop14;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool($.match) && R.bool(c.f.function_exists("elevator_quest_match")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "elevator")))))) && R.bool(!R.eq(R.at($.data, (R.str("itms") + R.str($.i))), "∞", true)))) && R.bool(c.f.elevator_quest_match(c.f.elevator_slot($.data, $.i), $.match))))) {
        return $.i;
      }
      $.para = R.copy(c.f.get_itmpara(R.at($.data, (R.str("itmpara") + R.str($.i)))));
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "IsQuestItem")))) && R.bool(R.eq(R.at($.para, "QuestID"), $.qid)))) && R.bool(R.eq(R.at($.para, "QuestAction"), $.action))))) {
        return $.i;
      }
    }
    return 0;
    return null;
  });
  c.declare("quest_is_linked_npc", function rule_quest_is_linked_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["qid","data","edata"], [1,2]);
    try {
      if (R.bool(!R.bool(R.lookup($.edata, "clbpara")))) {
        return false;
      }
      R.child(R.slot($, "edata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.edata, "clbpara", true), "quest_id"))) || R.bool(!R.bool(R.lookup(R.lookup($.edata, "clbpara", true), "linked_player_id")))))) {
        return false;
      }
      return (R.bool(R.eq(R.at(R.at($.edata, "clbpara"), "quest_id"), $.qid)) && R.bool(R.eq(R.at(R.at($.edata, "clbpara"), "linked_player_id"), R.at($.data, "pid"))));
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_get_q7_battle_state", function rule_quest_get_q7_battle_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","edata"], [0,1]);
    try {
      if (R.bool(!R.bool(c.f.quest_is_linked_npc("Q7", R.slot($, "data"), R.slot($, "edata"))))) {
        return R.record();
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "quest", true), "active", true), "Q7")))) {
        return R.record();
      }
      ((_items15) => {
        $.questcfg = R.copy(R.at(_items15, 0));
        return _items15;
      })(R.copy(c.f.quest_get_config()));
      $.turn_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "turn_need")))) ? R.at(R.at($.questcfg, "Q7"), "turn_need") : 3));
      $.cheer_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "cheer_need")))) ? R.at(R.at($.questcfg, "Q7"), "cheer_need") : 600));
      $.qstate = R.copy(R.at(R.at(R.at(R.at($.data, "clbpara"), "quest"), "active"), "Q7"));
      $.cheer_points = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.qstate, "cheer_points")))) ? R.at($.qstate, "cheer_points") : 0));
      $.cheer_turns = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.qstate, "cheer_turns")))) ? R.at($.qstate, "cheer_turns") : 0));
      $.cheer_gain = R.copy(c.f.max(1, c.f.ceil(R.arithmetic($.cheer_need, "/", $.turn_need))));
      return R.dict([
        "progress", R.copy($.cheer_points),
        "progress_max", R.copy($.cheer_need),
        "turns", R.copy($.cheer_turns),
        "turn_need", R.copy($.turn_need),
        "turns_left", R.copy(c.f.max(0, (R.num($.turn_need) - R.num($.cheer_turns)))),
        "cheer_gain", R.copy($.cheer_gain)
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_handle_q7_cheer", function rule_quest_handle_q7_cheer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data","edata"], [1,2]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.eq($.command, "quest_cheer"))) {
        return 0;
      }
      if (R.bool(!R.bool(c.f.quest_is_linked_npc("Q7", R.slot($, "data"), R.slot($, "edata"))))) {
        return 0;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      c.f.quest_init_state(R.child(R.slot($, "data"), "clbpara"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "quest", true), "active", true), "Q7")))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪021935⟫</span><br>");
        R.child(R.slot($, "data"), "action").value = "";
        R.child(R.slot($, "data"), "bid").value = 0;
        $.mode = "command";
        return 2;
      }
      ((_items16) => {
        $.questcfg = R.copy(R.at(_items16, 0));
        return _items16;
      })(R.copy(c.f.quest_get_config()));
      $.turn_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "turn_need")))) ? R.at(R.at($.questcfg, "Q7"), "turn_need") : 3));
      $.cheer_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "cheer_need")))) ? R.at(R.at($.questcfg, "Q7"), "cheer_need") : 600));
      $.cheer_gain = R.copy(c.f.max(1, c.f.ceil(R.arithmetic($.cheer_need, "/", $.turn_need))));
      R.alias(R.slot($, "qstate"), R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "quest"), "active"), "Q7"));
      if (R.bool(!R.bool(R.lookup($.qstate, "cheer_points")))) {
        R.child(R.slot($, "qstate"), "cheer_points").value = 0;
      }
      if (R.bool(!R.bool(R.lookup($.qstate, "cheer_turns")))) {
        R.child(R.slot($, "qstate"), "cheer_turns").value = 0;
      }
      R.modify(R.child(R.slot($, "qstate"), "cheer_points"), "+", $.cheer_gain);
      R.modify(R.child(R.slot($, "qstate"), "cheer_turns"), "+", 1);
      R.child(R.slot($, "qstate"), "progress").value = R.copy(R.at($.qstate, "cheer_points"));
      R.child(R.slot($, "qstate"), "progress_max").value = R.copy($.cheer_need);
      R.child(R.slot($, "qstate"), "step_desc").value = "⟪021936⟫";
      R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022896⟫</span><br>");
      if (R.bool((R.bool((R.cmp(R.at($.qstate, "cheer_points"), $.cheer_need) >= 0)) || R.bool((R.cmp(R.at($.qstate, "cheer_turns"), $.turn_need) >= 0))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022897⟫</span><br>");
        c.f.quest_complete("Q7", R.slot($, "data"), "cheer_success");
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str(R.at($.edata, "pid")) + "'"));
        R.child(R.slot($, "data"), "action").value = "";
        R.child(R.slot($, "data"), "bid").value = 0;
        $.mode = "command";
        return 2;
      }
      $.mode = "revcombat";
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_combat_prepare_events", function rule_quest_combat_prepare_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type"))))))) {
        R.alias(R.slot($, "player"), R.slot($, "pa"));
        R.alias(R.slot($, "npc"), R.slot($, "pd"));
      } else if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))))) {
        R.alias(R.slot($, "player"), R.slot($, "pd"));
        R.alias(R.slot($, "npc"), R.slot($, "pa"));
      } else {
        return 1;
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "quest_id"))) || R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "linked_player_id")))))) {
        return 1;
      }
      if (R.bool(!R.eq(R.at(R.at($.npc, "clbpara"), "linked_player_id"), R.at($.player, "pid")))) {
        return 1;
      }
      R.child(R.slot($, "player"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.player, "clbpara")));
      c.f.quest_init_state(R.child(R.slot($, "player"), "clbpara"));
      $.qid = R.copy(R.at(R.at($.npc, "clbpara"), "quest_id"));
      if (R.bool(R.eq($.qid, "Q4"))) {
        $.slot = R.copy(c.f.quest_find_item_slot($.player, "Q4", "comfort"));
        if (R.bool($.slot)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022898⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪022899⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022900⟫</span><br>");
          R.increment(R.child(R.slot($, "player"), (R.str("itms") + R.str($.slot))), -1, true);
          if (R.bool((R.cmp(R.at($.player, (R.str("itms") + R.str($.slot))), 0) <= 0))) {
            R.child(R.slot($, "player"), (R.str("itm") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmk") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmsk") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmpara") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itme") + R.str($.slot))).value = 0;
            R.child(R.slot($, "player"), (R.str("itms") + R.str($.slot))).value = 0;
          }
          c.f.quest_complete("Q4", R.slot($, "player"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
          return (-R.num(1));
        }
      }
      if (R.bool(R.eq($.qid, "Q6"))) {
        ((_items17) => {
          $.questcfg = R.copy(R.at(_items17, 0));
          return _items17;
        })(R.copy(c.f.quest_get_config()));
        $.need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q6", true), "candy_need")))) ? c.f.intval(R.at(R.at($.questcfg, "Q6"), "candy_need")) : 3));
        $.need = R.copy(c.f.max(1, $.need));
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "quest", true), "active", true), "Q6")))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022901⟫</span><br>");
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
          return (-R.num(1));
        }
        R.alias(R.slot($, "qstate"), R.child(R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "quest"), "active"), "Q6"));
        $.linked_npc = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.qstate, "linked_npc_id")))) ? c.f.intval(R.at($.qstate, "linked_npc_id")) : 0));
        $.progress = R.copy((R.bool((R.lookup($.qstate, "progress") != null)) ? c.f.intval(R.at($.qstate, "progress")) : 0));
        if (R.bool((R.bool(!R.eq($.linked_npc, c.f.intval(R.at($.npc, "pid")), true)) || R.bool((R.cmp($.progress, $.need) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022901⟫</span><br>");
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
          return (-R.num(1));
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022902⟫</span><br>");
        c.f.quest_spawn_item("q6_candy", R.slot($, "player"));
        R.child(R.slot($, "qstate"), "progress").value = R.copy(c.f.min($.need, R.add($.progress, 1)));
        R.child(R.slot($, "qstate"), "linked_npc_id").value = 0;
        R.remove($.qstate, "target_pls");
        R.child(R.slot($, "qstate"), "step").value = 2;
        R.child(R.slot($, "qstate"), "step_desc").value = (R.str((R.str((R.str((R.str("⟪017334⟫") + R.str(R.at($.qstate, "progress")))) + R.str("/"))) + R.str($.need))) + R.str("⟪022903⟫"));
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str(R.at($.npc, "pid")) + "'"));
        return (-R.num(1));
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_attack_result_events", function rule_quest_attack_result_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "type"))))))) {
        R.alias(R.slot($, "player"), R.slot($, "pa"));
        R.alias(R.slot($, "npc"), R.slot($, "pd"));
      } else if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "type"))))))) {
        R.alias(R.slot($, "player"), R.slot($, "pd"));
        R.alias(R.slot($, "npc"), R.slot($, "pa"));
      } else {
        return 1;
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.npc, "clbpara")));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "quest_id"))) || R.bool(!R.eq(R.at(R.at($.npc, "clbpara"), "linked_player_id"), R.at($.player, "pid")))))) {
        return 1;
      }
      $.qid = R.copy(R.at(R.at($.npc, "clbpara"), "quest_id"));
      if (R.bool(R.eq($.qid, "Q5"))) {
        ((_items18) => {
          $.questcfg = R.copy(R.at(_items18, 0));
          return _items18;
        })(R.copy(c.f.quest_get_config()));
        $.threshold = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q5", true), "hp_threshold")))) ? R.at(R.at($.questcfg, "Q5"), "hp_threshold") : 20));
        $.slot = R.copy(c.f.quest_find_item_slot($.player, "Q5", "purify"));
        if (R.bool((R.bool((R.bool($.slot) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0)))) && R.bool((R.cmp(R.at($.npc, "hp"), c.f.round(R.arithmetic((R.num(R.at($.npc, "mhp")) * R.num($.threshold)), "/", 100))) <= 0))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022904⟫</span><br>");
          R.increment(R.child(R.slot($, "player"), (R.str("itms") + R.str($.slot))), -1, true);
          if (R.bool((R.cmp(R.at($.player, (R.str("itms") + R.str($.slot))), 0) <= 0))) {
            R.child(R.slot($, "player"), (R.str("itm") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmk") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmsk") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itmpara") + R.str($.slot))).value = "";
            R.child(R.slot($, "player"), (R.str("itme") + R.str($.slot))).value = 0;
            R.child(R.slot($, "player"), (R.str("itms") + R.str($.slot))).value = 0;
          }
          c.f.quest_complete("Q5", R.slot($, "player"));
          R.child(R.slot($, "npc"), "quest_retreat").value = 1;
          R.child(R.slot($, "npc"), "action").value = "";
          R.child(R.child(R.slot($, "npc"), "clbpara"), "quest_retreat").value = 1;
          R.child(R.slot($, "npc"), "hp").value = 1;
          R.child(R.slot($, "npc"), "sp").value = R.copy(c.f.max(R.at($.npc, "sp"), 1));
          return (-R.num(1));
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.qid, "Q7")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.player, "clbpara", true), "quest", true), "active", true), "Q7")))))) && R.bool(R.eq(R.at($.player, "pid"), R.at($.pa, "pid")))))) {
        ((_items19) => {
          $.questcfg = R.copy(R.at(_items19, 0));
          return _items19;
        })(R.copy(c.f.quest_get_config()));
        $.turn_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "turn_need")))) ? R.at(R.at($.questcfg, "Q7"), "turn_need") : 3));
        $.cheer_need = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.questcfg, "Q7", true), "cheer_need")))) ? R.at(R.at($.questcfg, "Q7"), "cheer_need") : 600));
        R.alias(R.slot($, "qstate"), R.child(R.child(R.child(R.child(R.slot($, "player"), "clbpara"), "quest"), "active"), "Q7"));
        if (R.bool(!R.bool(R.lookup($.qstate, "cheer_points")))) {
          R.child(R.slot($, "qstate"), "cheer_points").value = 0;
        }
        if (R.bool(!R.bool(R.lookup($.qstate, "cheer_turns")))) {
          R.child(R.slot($, "qstate"), "cheer_turns").value = 0;
        }
        R.modify(R.child(R.slot($, "qstate"), "cheer_points"), "+", (R.bool(!R.bool(!R.bool(R.lookup($.player, "final_damage")))) ? R.at($.player, "final_damage") : 0));
        R.modify(R.child(R.slot($, "qstate"), "cheer_turns"), "+", 1);
        R.child(R.slot($, "qstate"), "progress").value = R.copy(R.at($.qstate, "cheer_points"));
        R.child(R.slot($, "qstate"), "progress_max").value = R.copy($.cheer_need);
        if (R.bool((R.bool((R.cmp(R.at($.qstate, "cheer_points"), $.cheer_need) >= 0)) || R.bool((R.cmp(R.at($.qstate, "cheer_turns"), $.turn_need) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022897⟫</span><br>");
          c.f.quest_complete("Q7", R.slot($, "player"));
          R.child(R.slot($, "npc"), "quest_retreat").value = 1;
          R.child(R.slot($, "npc"), "action").value = "";
          R.child(R.slot($, "npc"), "hp").value = 1;
          return (-R.num(1));
        }
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("quest_handle_npc_death", function rule_quest_handle_npc_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
    try {
      if (R.bool(!R.bool(R.lookup($.pd, "type")))) {
        return null;
      }
      R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pd, "clbpara")));
      if (R.bool((R.bool(c.f.function_exists("elevator_quest_npc_death")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "elevator_npc"))))))) {
        c.f.elevator_quest_npc_death(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "quest_id"))) || R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "linked_player_id")))))) {
        return null;
      }
      $.qid = R.copy(R.at(R.at($.pd, "clbpara"), "quest_id"));
      $.owner_pid = R.copy(R.at(R.at($.pd, "clbpara"), "linked_player_id"));
      $.owner_is_combatant = (R.bool(!R.bool(!R.bool(R.lookup($.pa, "pid")))) && R.bool(R.eq(R.at($.pa, "pid"), $.owner_pid)));
      if (R.bool($.owner_is_combatant)) {
        R.alias(R.slot($, "owner"), R.slot($, "pa"));
      } else {
        $.owner = R.copy(c.f.fetch_playerdata_by_pid($.owner_pid));
        if (R.bool(!R.bool(R.lookup($.owner, "pid")))) {
          return null;
        }
      }
      R.child(R.slot($, "owner"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.owner, "clbpara")));
      c.f.quest_init_state(R.child(R.slot($, "owner"), "clbpara"));
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.owner, "clbpara", true), "quest", true), "active", true), $.qid)))) {
        return null;
      }
      $.killer_pid = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.pa, "pid")))) ? R.at($.pa, "pid") : 0));
      if (R.bool(R.eq($.qid, "Q1"))) {
        if (R.bool(R.eq($.killer_pid, $.owner_pid))) {
          c.f.quest_complete("Q1", R.slot($, "owner"));
        } else {
          c.f.quest_fail("Q1", R.slot($, "owner"), "target_killed_by_other");
        }
      } else if (R.bool(R.eq($.qid, "Q2"))) {
        R.child(R.child(R.child(R.child(R.child(R.slot($, "owner"), "clbpara"), "quest"), "active"), "Q2"), "killer_pid").value = R.copy($.killer_pid);
        c.f.quest_fail("Q2", R.slot($, "owner"), "protected_npc_dead");
      } else if (R.bool(R.eq($.qid, "Q5"))) {
        c.f.quest_fail("Q5", R.slot($, "owner"), "purify_target_killed");
      } else if (R.bool(R.eq($.qid, "Q6"))) {
        $.current_npc = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.owner, "clbpara", true), "quest", true), "active", true), "Q6", true), "linked_npc_id")))) ? c.f.intval(R.at(R.at(R.at(R.at(R.at($.owner, "clbpara"), "quest"), "active"), "Q6"), "linked_npc_id")) : 0));
        if (R.bool(R.eq($.current_npc, c.f.intval(R.at($.pd, "pid")), true))) {
          c.f.quest_fail("Q6", R.slot($, "owner"), "hide_npc_killed");
        }
      } else if (R.bool(R.eq($.qid, "Q7"))) {
        if (R.bool(R.eq($.killer_pid, $.owner_pid))) {
          c.f.quest_complete("Q7", R.slot($, "owner"));
        } else {
          c.f.quest_fail("Q7", R.slot($, "owner"), "idol_killed_by_other");
        }
      }
      if (R.bool(!R.bool($.owner_is_combatant))) {
        c.f.player_save($.owner);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/resources.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
  return 1;
}
