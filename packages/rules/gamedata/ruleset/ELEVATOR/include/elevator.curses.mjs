// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.curses.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_curse_level", function rule_elevator_curse_level(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","key"]);
    $.c = R.copy(c.f.elevator_decode((R.lookup($.p, "clbpara", true) ?? R.record())));
    if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
      return (R.bool(c.f.in_array(R.str($.key), R.list(["904", "906"]), true)) ? c.f.max(0, R.int((R.lookup(R.lookup(R.lookup($.c, "elevator_npc", true), "curses", true), $.key, true) ?? 0))) : 0);
    }
    return (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.c, "elevator", true), "on")))) ? c.f.max(0, R.int((R.lookup(R.lookup(R.lookup($.c, "elevator", true), "curses", true), $.key, true) ?? 0))) : 0);
    return null;
  });
  c.declare("elevator_curse_names", function rule_elevator_curse_names(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["903", "⟪008132⟫", "904", "⟪008133⟫", "906", "⟪008134⟫", "erosion", "⟪008135⟫"]);
    return null;
  });
  c.declare("elevator_endless_offer", function rule_elevator_endless_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "endless_step")))) || R.bool((R.cmp((R.lookup($.s, "curse_claimed", true) ?? 0), (R.lookup($.s, "curse_depth", true) ?? 0)) >= 0))))) {
        return null;
      }
      $.pool = R.copy(c.f.array_values(c.f.array_filter(c.f.elevator_round_skill_pool(), (() => {
        const _captured = R.scope();
        _captured.p = R.copy($.p);
        return function rule_closure_gamedata_ruleset_ELEVATOR_include_elevator_curses_php_13(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sk"]);
          return !R.bool(c.f.elevator_has_skill($.p, R.int(c.f.substr($.sk, 3))));
          return null;
        };
      })())));
      c.f.shuffle(R.slot($, "pool"));
      if (R.bool((R.cmp(c.f.count($.pool), c.f.elevator_config("curse_skill_choices")) < 0))) {
        $.known = R.copy(c.f.array_values(c.f.array_diff(c.f.elevator_round_skill_pool(), $.pool)));
        c.f.shuffle(R.slot($, "known"));
        $.pool = R.copy(c.f.array_merge($.pool, $.known));
      }
      R.child(R.slot($, "s"), "endless_step").value = R.dict([
        "step_id", R.copy(c.f.bin2hex(c.f.random_bytes(12))),
        "depth", R.add((R.lookup($.s, "curse_claimed", true) ?? 0), 1),
        "choices", R.copy(c.f.array_slice($.pool, 0, c.f.max(1, c.f.elevator_config("curse_skill_choices"))))
      ]);
      R.child(R.slot($, "s"), "view").value = R.dict(["kind", "endless_step"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_endless_step", function rule_elevator_endless_step(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at"], [0,1]);
    try {
      if (R.bool((R.bool(!R.eq(R.at($.e, "phase"), "endless", true)) || R.bool((R.cmp((R.num(R.at($.e, "floor")) * R.num(R.at($.e, "endless_dir"))), 7) <= 0))))) {
        return null;
      }
      $.depth = R.copy(c.f.max(0, R.int(c.f.floor(R.arithmetic((R.num(c.f.abs(R.at($.e, "floor"))) - R.num(7)), "/", c.f.max(1, c.f.elevator_config("curse_step_interval")))))));
      const _loop1Source = $.players;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop1Source, _loop1Key));
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.elevator_active($.p))) || R.bool(!R.bool(R.lookup($.s, "endless"))))) || R.bool(!R.bool(R.at($.s, "in")))))) {
          continue _loop1;
        }
        if (R.bool(!R.bool((R.lookup($.s, "curses") != null)))) {
          R.child(R.slot($, "s"), "curses").value = R.dict(["903", 0, "904", 0, "906", 0, "erosion", 0]);
        }
        _loop2: for (($.step = R.int((R.lookup($.s, "curse_depth", true) ?? 0))); R.bool(((R.cmp($.step, $.depth) < 0))); R.increment(R.slot($, "step"), 1, true)) {
          c.tick();
          $.available = R.record();
          const _loop3Source = R.dict(["903", 3, "904", 3, "906", 2]);
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.key = _loop3Key;
            $.max = R.copy(_loop3Source[_loop3Key]);
            if (R.bool((R.cmp(R.at(R.at($.s, "curses"), $.key), $.max) < 0))) {
              R.child(R.slot($, "available")).value = R.copy($.key);
            }
          }
          $.key = R.copy((R.bool($.available) ? c.f.rr_pick($.available) : "erosion"));
          R.increment(R.child(R.child(R.slot($, "s"), "curses"), $.key), 1, true);
          if (R.bool((R.cmp(R.at($.e, "endless_dir"), 0) > 0))) {
            $.flavor = R.copy((R.bool(R.eq($.key, "erosion", true)) ? "⟪008136⟫" : "⟪008137⟫"));
          } else {
            $.flavor = R.copy((R.bool(R.eq($.key, "erosion", true)) ? "⟪008138⟫" : "⟪008139⟫"));
          }
          c.f.elevator_personal(R.slot($, "p"), (R.str((R.str((R.str((R.str(R.at(c.f.elevator_curse_names(), $.key)) + R.str("⟪008140⟫"))) + R.str(R.at(R.at($.s, "curses"), $.key)))) + R.str("⟪008141⟫"))) + R.str($.flavor)));
        }
        R.child(R.slot($, "s"), "curse_depth").value = R.copy(c.f.max((R.lookup($.s, "curse_depth", true) ?? 0), $.depth));
        c.f.elevator_endless_offer(R.slot($, "p"));
      }
      R.remove($, "p");
      R.remove($, "s");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_choose_endless_skill", function rule_elevator_choose_endless_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","choice","token","e"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      $.offer = R.copy((R.lookup($.s, "endless_step", true) ?? R.record()));
      if (R.bool((R.bool((R.bool(!R.bool($.offer)) || R.bool(!R.bool(c.f.hash_equals(R.at($.offer, "step_id"), $.token))))) || R.bool(!R.bool((R.lookup(R.lookup($.offer, "choices", true), $.choice) != null)))))) {
        throw c.create("RuntimeException", ["⟪008142⟫"]);
      }
      if (R.bool(!R.bool(c.f.elevator_grant_skill(R.slot($, "p"), R.at(R.at($.offer, "choices"), $.choice))))) {
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_skill_book(R.at(R.at($.offer, "choices"), $.choice)));
      }
      R.child(R.slot($, "s"), "curse_claimed").value = R.add((R.lookup($.s, "curse_claimed", true) ?? 0), 1);
      R.remove($.s, "endless_step");
      if (R.bool(R.eq((R.lookup(R.lookup($.s, "view", true), "kind", true) ?? ""), "endless_step", true))) {
        R.remove($.s, "view");
      }
      c.f.elevator_endless_offer(R.slot($, "p"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_curse_hurt", function rule_elevator_curse_hurt(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.cmp((R.lookup($.a, "final_damage", true) ?? 0), 0) <= 0))) {
        return null;
      }
      $.lvl = R.copy(c.f.elevator_curse_level($.b, "906"));
      if (R.bool((R.bool((R.cmp($.lvl, 1) >= 0)) && R.bool(!R.bool(c.f.elevator_has_skill($.b, 803)))))) {
        if (R.bool(R.eq(c.f.strpos((R.lookup($.b, "inf", true) ?? ""), "u"), false, true))) {
          R.child(R.child(R.slot($, "b"), "clbpara"), "elevator_bone_inf").value = true;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.b, "clbpara", true), "elevator_bone_inf"))))) {
          R.child(R.child(R.slot($, "b"), "clbpara"), "elevator_bone_until").value = R.add($.now, 10);
        }
        if (R.bool(R.eq(c.f.strpos((R.lookup($.b, "inf", true) ?? ""), "u"), false, true))) {
          R.child(R.slot($, "b"), "inf").value = (R.str((R.lookup($.b, "inf", true) ?? "")) + R.str("u"));
        }
      }
      if (R.bool((R.cmp($.lvl, 2) >= 0))) {
        R.child(R.slot($, "b"), "mhp").value = R.copy(c.f.max(1, (R.num(R.at($.b, "mhp")) - R.num(10))));
        R.child(R.slot($, "b"), "hp").value = R.copy(c.f.min(R.at($.b, "hp"), R.at($.b, "mhp")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_bone_tick", function rule_elevator_bone_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","from","to","safe"], [0]);
    try {
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool(!R.bool(R.lookup($.c, "elevator_bone_inf")))) {
        return null;
      }
      if (R.bool($.safe)) {
        R.modify(R.child(R.slot($, "c"), "elevator_bone_until"), "+", c.f.max(0, (R.num($.to) - R.num($.from))));
      }
      if (R.bool((R.cmp((R.lookup($.c, "elevator_bone_until", true) ?? 0), $.to) <= 0))) {
        R.child(R.slot($, "p"), "inf").value = R.copy(c.f.str_replace("u", "", R.at($.p, "inf")));
        R.remove($.c, "elevator_bone_until");
        R.remove($.c, "elevator_bone_inf");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_fate_panel", function rule_elevator_fate_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    if (R.bool(!R.bool(R.lookup($.s, "curses")))) {
      return "";
    }
    $.html = "<section class=\"el-card\"><h3>⟪008143⟫</h3><p>";
    const _loop4Source = c.f.elevator_curse_names();
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.key = _loop4Key;
      $.name = R.copy(_loop4Source[_loop4Key]);
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str(c.f.elevator_html($.name)) + R.str(" "))) + R.str((R.bool(R.at(R.at($.s, "curses"), $.key)) ? (R.str(R.at(R.at($.s, "curses"), $.key)) + R.str("⟪008144⟫")) : "⟪008145⟫")))) + R.str("　")));
    }
    R.modify(R.slot($, "html"), ".", "</p><p class=\"el-muted\">⟪008146⟫10%／20%／35%⟪008147⟫10⟪008148⟫−10⟪008149⟫10%⟪008150⟫</p>");
    if (R.bool(!R.bool(!R.bool(R.lookup($.s, "endless_step"))))) {
      $.offer = R.copy(R.at($.s, "endless_step"));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<h4>⟪007132⟫") + R.str(R.at($.offer, "depth")))) + R.str("⟪008151⟫ · ⟪008152⟫</h4><p>⟪008153⟫ "))) + R.str((R.num(R.at($.s, "curse_depth")) - R.num((R.lookup($.s, "curse_claimed", true) ?? 0)))))) + R.str(" ⟪008154⟫</p><div class=\"el-goods\">")));
      const _loop5Source = R.at($.offer, "choices");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.i = _loop5Key;
        $.sk = R.copy(_loop5Source[_loop5Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div>") + R.str(c.f.elevator_skill_description($.sk)))) + R.str("<br>"))) + R.str(c.f.elevator_button("⟪008155⟫", "elevator_endless_skill", R.dict(["value", R.copy($.i), "token", R.copy(R.at($.offer, "step_id"))]))))) + R.str("</div>")));
      }
      R.modify(R.slot($, "html"), ".", "</div>");
    }
    return (R.str($.html) + R.str("</section>"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
