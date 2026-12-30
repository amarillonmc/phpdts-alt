// BUFFALO · include/game/setitems.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("set_item_counts", function rule_set_item_counts(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","parts"]);
    $.counts = R.record();
    const _loop1Source = $.parts;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.slot = _loop1Key;
      $.names = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, (R.str($.slot) + R.str("s"))))) || R.bool(!R.bool(R.lookup($.pa, $.slot))))) || R.bool(!R.bool((R.lookup($.names, R.at($.pa, $.slot)) != null)))))) {
        continue _loop1;
      }
      $.sid = R.copy(R.at($.names, R.at($.pa, $.slot)));
      R.child(R.slot($, "counts"), $.sid).value = R.add((R.lookup($.counts, $.sid, true) ?? 0), 1);
    }
    return $.counts;
    return null;
  });
  c.declare("equipped_set_skills", function rule_equipped_set_skills(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","counts","info"]);
    $.fire = R.dict(["fs2", "fireseed1", "fs3", "fireseed2", "fs4", "fireseed3", "fs5", "fireseed4"]);
    $.skills = R.record();
    const _loop2Source = $.counts;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.sid = _loop2Key;
      $.count = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.bool(R.lookup($.info, $.sid)))) {
        continue _loop2;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.sid, "nurse")) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "arbs")))))) && R.bool(R.eq((R.lookup($.pa, "arb", true) ?? ""), "⟦i00798⟧", true)))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "arhs")))))) && R.bool(R.eq((R.lookup($.pa, "arh", true) ?? ""), "⟦i00790⟧", true))))) {
        R.child(R.slot($, "skills"), "set_bandage").value = R.copy($.sid);
      }
      $.sk = R.copy((R.lookup(R.lookup($.info, $.sid, true), "skill", true) ?? (R.lookup($.fire, $.sid, true) ?? "")));
      if (R.bool((R.bool($.sk) && R.bool((R.cmp($.count, R.at(R.at(R.at($.info, $.sid), "active"), 1)) >= 0))))) {
        R.child(R.slot($, "skills"), $.sk).value = R.copy($.sid);
      }
    }
    return $.skills;
    return null;
  });
  c.declare("set_skill_equipped", function rule_set_skill_equipped(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","skill"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool(!R.bool(R.lookup($.cskills, $.skill)))) {
        return false;
      }
      c.include(c.f.config("setitems", 1), $, false, false);
      $.skills = R.copy(c.f.equipped_set_skills($.pa, c.f.set_item_counts($.pa, $.set_items), $.set_items_info));
      return (R.lookup($.skills, $.skill) != null);
      return null;
    } finally { R.release($); }
  });
  c.declare("process_set_item_effects", function rule_process_set_item_effects(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","notify"], [0]);
    if (_args.length <= 1) $.notify = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      c.include(c.f.config("setitems", 1), $, false, false);
      if (R.bool(!R.bool(c.f.is_array((R.lookup($.pa, "clbpara", true) ?? null))))) {
        R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.get_clbpara((R.lookup($.pa, "clbpara", true) ?? "")));
      }
      $.old = R.copy((R.lookup(R.lookup($.pa, "clbpara", true), "setitems", true) ?? R.record()));
      $.counts = R.copy(c.f.set_item_counts($.pa, $.set_items));
      if (R.bool((R.bool($.counts) || R.bool($.old)))) {
        R.child(R.child(R.slot($, "pa"), "clbpara"), "setitems").value = R.copy($.counts);
      }
      if (R.bool($.notify)) {
        const _loop3Source = $.counts;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.sid = _loop3Key;
          $.count = R.copy(_loop3Source[_loop3Key]);
          $.info = R.copy(R.at($.set_items_info, $.sid));
          $.total = R.copy(R.at(R.at($.info, "active"), 1));
          if (R.bool((R.bool((R.bool((R.bool((R.cmp($.total, 1) > 0)) && R.bool((R.cmp($.count, $.total) >= 0)))) && R.bool((R.cmp((R.lookup($.old, $.sid, true) ?? 0), $.total) < 0)))) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
            c.f.daily_bingo_event(R.slot($, "pa"), 713);
          }
          if (R.bool((R.bool((R.cmp($.count, (R.lookup($.old, $.sid, true) ?? 0)) <= 0)) || R.bool((R.cmp($.count, $.total) >= 0))))) {
            continue _loop3;
          }
          $.slots = R.dict(["wep", "⟦i02205⟧", "arb", "⟦i02206⟧", "arh", "⟦i02207⟧", "ara", "⟦i02688⟧", "arf", "⟦i02579⟧", "art", "⟦i02689⟧"]);
          $.missing = R.record();
          const _loop4Source = $.set_items;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.slot = _loop4Key;
            $.names = R.copy(_loop4Source[_loop4Key]);
            $.choices = R.copy(c.f.array_keys($.names, $.sid, true));
            if (R.bool((R.bool(!R.bool($.choices)) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str($.slot) + R.str("s")))))) && R.bool(c.f.in_array((R.lookup($.pa, $.slot, true) ?? ""), $.choices, true))))))) {
              continue _loop4;
            }
            R.child(R.slot($, "missing")).value = (R.str((R.str((R.str(R.at($.slots, $.slot)) + R.str("「"))) + R.str(c.f.implode("／", $.choices)))) + R.str("」"));
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"yellow\">「") + R.str(R.at($.info, "name")))) + R.str("」"))) + R.str($.count))) + R.str("/"))) + R.str($.total))) + R.str("</span>⟪023527⟫"))) + R.str(c.f.implode("、", $.missing)))) + R.str("⟪025703⟫<br>")));
          if (R.bool((R.bool(R.eq($.count, 1)) && R.bool((R.lookup($.info, "skill") != null && R.lookup($.cskills, R.at($.info, "skill")) != null))))) {
            $.skill = R.copy(R.at($.cskills, R.at($.info, "skill")));
            if (R.bool(R.eq($.sid, "nurse", true))) {
              R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023528⟫") + R.str(R.at(R.at($.cskills, "set_bandage"), "desc")))) + R.str("<br>")));
            }
            R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪023529⟫") + R.str(R.at($.skill, "name")))) + R.str("」⟪025703⟫"))) + R.str(R.at($.skill, "desc")))) + R.str("<br>")));
          }
        }
      }
      $.skills = R.copy(c.f.equipped_set_skills($.pa, $.counts, $.set_items_info));
      const _loop5Source = (R.lookup(R.lookup($.pa, "clbpara", true), "skill", true) ?? R.record());
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.sk = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.lookup($.skills, $.sk) != null))) {
          continue _loop5;
        }
        if (R.bool(!R.eq(c.f.strpos($.sk, "set_"), 0, true))) {
          if (R.bool((R.bool(!R.bool(c.f.preg_match("/^fireseed([1-4])$/", $.sk, R.slot($, "m")))) || R.bool((R.cmp((R.lookup($.old, (R.str("fs") + R.str(R.add(R.at($.m, 1), 1))), true) ?? 0), 4) < 0))))) {
            continue _loop5;
          }
        }
        c.f.lostclubskill($.sk, R.child(R.slot($, "pa"), "clbpara"));
        R.remove($.pa, (R.str("skill_") + R.str($.sk)));
        if (R.bool((R.bool($.notify) && R.bool((R.lookup($.cskills, $.sk) != null))))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023530⟫") + R.str(R.at(R.at($.cskills, $.sk), "name")))) + R.str("」⟪025703⟫<br>")));
        }
      }
      const _loop6Source = $.skills;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.sk = _loop6Key;
        $.sid = R.copy(_loop6Source[_loop6Key]);
        if (R.bool((R.bool(c.f.getclubskill($.sk, R.child(R.slot($, "pa"), "clbpara"))) && R.bool($.notify)))) {
          $.label = R.copy((R.bool(R.eq(R.at(R.at(R.at($.set_items_info, $.sid), "active"), 1), 1)) ? "⟪006052⟫" : "⟪023531⟫"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<span class=\"yellow\">「") + R.str(R.at(R.at($.set_items_info, $.sid), "name")))) + R.str("⟪023532⟫"))) + R.str($.label))) + R.str("「"))) + R.str(R.at(R.at($.cskills, $.sk), "name")))) + R.str("」⟪025704⟫</span><br>")));
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
