import {event} from "../../../engine/events.mjs"
import {asActor} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/mianhuping.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("binglai_inventory", function rule_binglai_inventory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.items = R.dict(["⟦i00691⟧", 0, "⟦i00947⟧", 0, "⟦i01930⟧", 0, "⟦i01461⟧", 0]);
      _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.name = R.copy((R.lookup($.data, (R.str("itm") + R.str($.i)), true) ?? ""));
        if (R.bool(!R.bool((R.lookup($.items, $.name) != null)))) {
          continue _loop1;
        }
        $.count = R.copy((R.lookup($.data, (R.str("itms") + R.str($.i)), true) ?? 0));
        R.modify(R.child(R.slot($, "items"), $.name), "+", (R.bool(R.eq($.count, $.nosta, true)) ? 3 : c.f.max(0, R.int($.count))));
      }
      if (R.bool((R.bool(R.eq((R.lookup($.data, "wep", true) ?? ""), "⟦i00691⟧", true)) && R.bool((R.bool(R.eq((R.lookup($.data, "weps", true) ?? 0), $.nosta, true)) || R.bool((R.cmp(R.int((R.lookup($.data, "weps", true) ?? 0)), 0) > 0))))))) {
        R.increment(R.child(R.slot($, "items"), "⟦i00691⟧"), 1, true);
      }
      return $.items;
      return null;
    } finally { R.release($); }
  });
  c.declare("binglai_roll", function rule_binglai_roll(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "binglai_recipes"), R.slot(c.globals, "binglai_recipes"));
      $.items = R.copy(c.f.binglai_inventory($.data));
      $.available = R.record();
      const _loop2Source = $.binglai_recipes;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.id = _loop2Key;
        $.recipe = R.copy(_loop2Source[_loop2Key]);
        const _loop3Source = R.at($.recipe, "cost");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.name = _loop3Key;
          $.count = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.cmp(R.at($.items, $.name), $.count) < 0))) {
            continue _loop2;
          }
        }
        R.child(R.slot($, "available")).value = R.copy($.id);
      }
      if (R.bool(!R.bool($.available))) {
        return false;
      }
      $.id = R.copy(R.at($.available, c.f.rand(0, (R.num(c.f.count($.available)) - R.num(1)))));
      $.roll = R.copy(R.at($.binglai_recipes, $.id));
      if (R.bool((R.lookup($.roll, "random") != null))) {
        $.name = R.copy(R.at($.roll, "random"));
        $.count = R.copy(c.f.rand(1, c.f.min(3, R.at($.items, $.name))));
        R.child(R.child(R.slot($, "roll"), "cost"), $.name).value = R.copy($.count);
        $.bread = R.list([1, 2, 4, 7]);
        $.water = R.list([1, 2, 3, 4, 6]);
        if (R.bool(R.eq($.id, 1))) {
          R.child(R.slot($, "roll"), "shield_pct").value = (R.num(10) * R.num(R.at($.bread, (R.num($.count) - R.num(1)))));
        } else if (R.bool(R.eq($.id, 2))) {
          R.child(R.slot($, "roll"), "mult").value = R.add(1, (R.num(0.1) * R.num(R.at($.water, (R.num($.count) - R.num(1))))));
        } else if (R.bool(R.eq($.id, 8))) {
          R.child(R.slot($, "roll"), "shield_pct").value = (R.num(10) * R.num(R.at(R.list([4, 5, 7]), (R.num($.count) - R.num(1)))));
        } else if (R.bool(R.eq($.id, 9))) {
          $.points = R.arithmetic((R.num(3) * R.num(R.add(3, R.at($.water, (R.num($.count) - R.num(1)))))), "/", 4);
          R.child(R.slot($, "roll"), "mult").value = R.add(1, (R.num(0.1) * R.num(c.f.ceil($.points))));
          R.child(R.slot($, "roll"), "shield_pct").value = (R.num(10) * R.num(c.f.floor($.points)));
        }
      }
      return $.roll;
      return null;
    } finally { R.release($); }
  });
  c.declare("binglai_prepare", function rule_binglai_prepare(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.roll = R.copy(c.f.binglai_roll($.pa));
      if (R.bool(!R.bool($.roll))) {
        return false;
      }
      $.spent = R.record();
      const _loop4Source = R.at($.roll, "cost");
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.name = _loop4Key;
        $.count = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "spent")).value = (R.str((R.str($.name) + R.str("×"))) + R.str($.count));
        _loop5: for (($.i = 1); R.bool(((R.bool((R.cmp($.i, 6) <= 0)) && R.bool((R.cmp($.count, 0) > 0))))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.eq(R.at($.pa, (R.str("itm") + R.str($.i))), $.name, true))) {
            continue _loop5;
          }
          if (R.bool(R.eq(R.at($.pa, (R.str("itms") + R.str($.i))), $.nosta, true))) {
            break _loop5;
          }
          $.used = R.copy(c.f.min($.count, c.f.max(0, R.int(R.at($.pa, (R.str("itms") + R.str($.i)))))));
          R.modify(R.child(R.slot($, "pa"), (R.str("itms") + R.str($.i))), "-", $.used);
          R.modify(R.slot($, "count"), "-", $.used);
          if (R.bool((R.cmp(R.at($.pa, (R.str("itms") + R.str($.i))), 0) <= 0))) {
            c.f.destory_single_item(R.slot($, "pa"), $.i);
          }
        }
      }
      R.child(R.slot($, "pa"), "binglai_roll").value = R.copy($.roll);
      R.child(R.slot($, "pa"), "binglai_hits").value = (R.num(R.at($.roll, "hits")) - R.num(1));
      $.style_lines = c.table("BUFFALO/game/mianhuping.func","style_lines");
      $.flavour = R.copy((R.bool((R.lookup($.style_lines, R.at($.roll, "name")) != null)) ? (R.str((R.str("（") + R.str(R.at($.style_lines, R.at($.roll, "name"))))) + R.str("）")) : ""));
      R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("pancakeCook",{actor:R.at($.pa,"nm"),ingredients:c.f.implode(event("list"),$.spent),name:R.at($.roll,"name"),flavor:$.flavour}))+'</span>'+"<br>");
      if (R.bool(R.at($.roll, "shield_pct"))) {
        R.child(R.slot($, "pa"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pa, "clbpara")));
        $.before = R.copy((R.lookup(R.lookup($.pa, "clbpara", true), "binglai_shield", true) ?? 0));
        R.child(R.child(R.slot($, "pa"), "clbpara"), "binglai_shield").value = R.copy(c.f.min((R.num(2) * R.num(R.at($.pa, "mhp"))), R.add($.before, c.f.round(R.arithmetic((R.num(R.at($.pa, "mhp")) * R.num(R.at($.roll, "shield_pct"))), "/", 100)))));
        $.gain = (R.num(R.at(R.at($.pa, "clbpara"), "binglai_shield")) - R.num($.before));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("pancakeShield",{actor:R.at($.pa,"nm"),amount:$.gain}))+'</span>'+"<br>");
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("binglai_absorb", function rule_binglai_absorb(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["target","damage"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.cmp($.damage, 0) <= 0))) {
        return $.damage;
      }
      R.child(R.slot($, "target"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.target, "clbpara")));
      $.shield = R.copy((R.lookup(R.lookup($.target, "clbpara", true), "binglai_shield", true) ?? 0));
      if (R.bool((R.cmp($.shield, 0) > 0))) {
        $.absorbed = R.copy(c.f.min($.shield, $.damage));
        R.modify(R.child(R.child(R.slot($, "target"), "clbpara"), "binglai_shield"), "-", $.absorbed);
        R.modify(R.slot($, "damage"), "-", $.absorbed);
        $.name = R.copy(c.f.htmlspecialchars((R.lookup($.target, "nm", true) ?? R.at($.target, "name")), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("pancakeBlock",$.name,{amount:$.absorbed}))+'</span>'+"<br>");
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("binglai_splash", function rule_binglai_splash(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","pool"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.cmp($.pool, 0) <= 0))) {
        return 0;
      }
      $.place = R.int(R.at($.pa, "pls"));
      $.group = R.int(R.at($.pa, "pgroup"));
      $.aid = R.int(R.at($.pa, "pid"));
      $.did = R.int(R.at($.pd, "pid"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.place) + "' AND pgroup='" + R.str($.group) + "' AND hp>0 AND pid<>'" + R.str($.aid) + "' AND pid<>'" + R.str($.did) + "'")));
      $.players = R.record();
      _loop6: while (R.bool(($.player = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "players")).value = R.copy($.player);
      }
      if (R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0))) {
        R.child(R.slot($, "players")).value = R.copy($.pa);
      }
      if (R.bool((R.bool((R.bool((R.cmp(R.at($.pd, "hp"), 0) > 0)) && R.bool(R.eq(R.int(R.at($.pd, "pls")), $.place, true)))) && R.bool(R.eq(R.int(R.at($.pd, "pgroup")), $.group, true))))) {
        R.child(R.slot($, "players")).value = R.copy($.pd);
      }
      if (R.bool(!R.bool($.players))) {
        return 0;
      }
      c.f.shuffle(R.slot($, "players"));
      $.players = R.copy(c.f.array_slice($.players, 0, c.f.min(c.f.rand(2, 5), c.f.count($.players))));
      $.share = R.copy(c.f.ceil(R.arithmetic($.pool, "/", c.f.count($.players))));
      $.main_damage = 0;
      R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("pancakeSpill",{actor:R.at($.pa,"nm"),name:R.at(R.at($.pa,"binglai_roll"),"name"),count:c.f.count($.players)}))+'</span>'+"<br>");
      const _loop7Source = $.players;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.player = R.copy(_loop7Source[_loop7Key]);
        R.child(R.slot($, "player"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.player, "clbpara")));
        $.skills = R.copy((R.lookup(R.lookup($.player, "clbpara", true), "skill", true) ?? R.record()));
        $.damage = R.copy((R.bool((R.bool((R.cmp(R.at($.player, "def"), 10000) > 0)) || R.bool(c.f.array_intersect(R.list(["fireseed3", "fireseed4"]), $.skills)))) ? 1 : $.share));
        $.damage = R.copy(c.f.min((R.num(R.at($.player, "hp")) - R.num(1)), c.f.binglai_absorb(R.slot($, "player"), $.damage)));
        $.name = R.copy(c.f.htmlspecialchars(R.at($.player, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str($.name) + R.str("⟪019441⟫<span class=\"yellow\">"))) + R.str($.damage))) + R.str("</span>⟪006864⟫<br>")));
        if (R.bool(R.eq(R.int(R.at($.player, "pid")), $.did, true))) {
          R.child(R.slot($, "pd"), "clbpara").value = R.copy(R.at($.player, "clbpara"));
          $.main_damage = R.copy($.damage);
        } else if (R.bool(R.eq(R.int(R.at($.player, "pid")), $.aid, true))) {
          R.modify(R.child(R.slot($, "pa"), "hp"), "-", $.damage);
          R.child(R.slot($, "pa"), "clbpara").value = R.copy(R.at($.player, "clbpara"));
        } else {
          $.before = R.copy(R.at($.player, "hp"));
          R.modify(R.child(R.slot($, "player"), "hp"), "-", $.damage);
          c.f.title_battle_save_splash($.player, $.before);
        }
      }
      return $.main_damage;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
