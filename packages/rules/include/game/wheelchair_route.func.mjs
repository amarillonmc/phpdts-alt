// BUFFALO · include/game/wheelchair_route.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("wheelchair_recipes", function rule_wheelchair_recipes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "recipes"), c.localStatic("wheelchair_recipes", "recipes", () => null));
      if (R.bool(R.eq($.recipes, null, true))) {
        $.recipes = R.record();
        const _loop1Source = c.f.get_mixinfo();
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.recipe = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.bool((R.bool(!R.eq((R.lookup($.recipe, "class", true) ?? ""), "hidden", true)) && R.bool(!R.bool(!R.bool(R.lookup($.recipe, "stuff")))))) && R.bool((R.cmp(c.f.count(R.at($.recipe, "stuff")), 6) <= 0))))) {
            R.child(R.slot($, "recipes"), c.f.sha1(c.f.json_encode($.recipe))).value = R.copy($.recipe);
          }
        }
      }
      return $.recipes;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_normal_name", function rule_wheelchair_normal_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name"]);
    return c.f.htmlspecialchars_decode(c.f.itemmix_name_proc($.name), c.constant("ENT_QUOTES"));
    return null;
  });
  c.declare("wheelchair_route_find", function rule_wheelchair_route_find(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","input"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.input))) || R.bool((R.cmp(c.f.strlen($.input), 300) > 0)))) || R.bool(R.eq(c.f.trim($.input), "", true))))) {
        c.f.wheelchair_log("⟪006497⟫", "⟪024276⟫");
        return null;
      }
      $.input = R.copy(c.f.trim($.input));
      $.found = 0;
      const _loop2Source = c.f.wheelchair_recipes();
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.id = _loop2Key;
        $.recipe = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(R.eq(c.searchItem(R.at(R.at($.recipe, "result"), 0),$.input), false, true))) {
          continue _loop2;
        }
        $.label = (R.str((R.str((R.str((R.str(R.at(R.at($.recipe, "result"), 0)) + R.str("〔"))) + R.str((R.lookup(R.lookup($.recipe, "result", true), 4, true) ?? "⟪024277⟫")))) + R.str("〕："))) + R.str(c.f.implode("＋", R.at($.recipe, "stuff"))));
        R.modify(R.slot($, "log"), ".", (R.str(c.f.wheelchair_button((R.str("wc_route_pick_") + R.str($.id)), $.label)) + R.str("<br>")));
        if (R.bool((R.cmp(R.increment(R.slot($, "found"), 1, false), 30) >= 0))) {
          c.f.wheelchair_log("⟪006497⟫", "⟪024278⟫");
          break _loop2;
        }
      }
      if (R.bool(!R.bool($.found))) {
        c.f.wheelchair_log("⟪006497⟫", "⟪024279⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_route_pick", function rule_wheelchair_route_pick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","id"], [0]);
    try {
      if (R.bool(R.eq(R.int(R.at($.data, "club")), 20, true))) {
        c.f.wheelchair_log("⟪006497⟫", "⟪024280⟫");
        return null;
      }
      $.recipes = R.copy(c.f.wheelchair_recipes());
      if (R.bool(!R.bool((R.lookup($.recipes, $.id) != null)))) {
        c.f.wheelchair_log("⟪006497⟫", "⟪024281⟫");
        return null;
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "recipe").value = R.copy($.id);
      R.remove(R.at(R.at(R.at($.data, "clbpara"), "wheelchair"), "paused"), "wc_route");
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "target").value = R.copy(R.at(R.at(R.at($.recipes, $.id), "result"), 0));
      R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "funding");
      R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "route_tries");
      c.f.wheelchair_log("⟪006497⟫", (R.str((R.str((R.str((R.str("⟪024273⟫ ") + R.str(R.at(R.at(R.at($.recipes, $.id), "result"), 0)))) + R.str("⟪024282⟫"))) + R.str(c.f.implode("＋", R.at(R.at($.recipes, $.id), "stuff"))))) + R.str("⟪024283⟫")));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_route_plan", function rule_wheelchair_route_plan(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.wc = R.copy((R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true) ?? R.record()));
    if (R.bool(!R.bool(R.lookup($.wc, "recipe")))) {
      return null;
    }
    $.recipes = R.copy(c.f.wheelchair_recipes());
    if (R.bool(!R.bool((R.lookup($.recipes, R.at($.wc, "recipe")) != null)))) {
      return R.dict(["kind", "blocked", "name", R.copy(R.at($.wc, "target")), "reason", "⟪024284⟫"]);
    }
    $.stock = R.record();
    const _loop3Source = R.list(["itm0", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6", "wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.slot = R.copy(_loop3Source[_loop3Key]);
      $.item = R.copy(c.f.wheelchair_item($.data, $.slot));
      if (R.bool(!R.bool(!R.bool(R.lookup($.item, "itms"))))) {
        R.child(R.child(R.slot($, "stock"), c.f.wheelchair_normal_name(R.at($.item, "itm")))).value = R.copy($.slot);
      }
    }
    $.budget = 80;
    return c.f.wheelchair_plan_node(c.f.wheelchair_normal_name(R.at($.wc, "target")), R.slot($, "stock"), $.recipes, R.record(), R.slot($, "budget"), R.at($.wc, "recipe"));
    return null;
  });
  c.declare("wheelchair_plan_node", function rule_wheelchair_plan_node(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","stock","recipes","path","budget","preferred"], [1,4]);
    if (_args.length <= 5) $.preferred = "";
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.stock, $.name))))) {
        return R.dict(["kind", "have", "name", R.copy($.name), "slot", R.copy(c.f.array_shift(R.child(R.slot($, "stock"), $.name)))]);
      }
      if (R.bool((R.bool((R.bool((R.cmp(R.increment(R.slot($, "budget"), -1, false), 0) < 0)) || R.bool((R.cmp(c.f.count($.path), 16) > 0)))) || R.bool(c.f.in_array($.name, $.path, true))))) {
        return R.dict(["kind", "blocked", "name", R.copy($.name), "reason", "⟪024285⟫"]);
      }
      $.candidates = R.record();
      const _loop4Source = $.recipes;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.id = _loop4Key;
        $.r = R.copy(_loop4Source[_loop4Key]);
        if (R.bool((R.bool(!R.eq(c.f.wheelchair_normal_name(R.at(R.at($.r, "result"), 0)), $.name, true)) || R.bool((R.bool($.preferred) && R.bool(!R.eq($.id, $.preferred, true))))))) {
          continue _loop4;
        }
        $.score = (-R.num(c.f.count(R.at($.r, "stuff"))));
        const _loop5Source = R.at($.r, "stuff");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.s = R.copy(_loop5Source[_loop5Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.stock, c.f.wheelchair_normal_name($.s)))))) {
            R.modify(R.slot($, "score"), "+", 10);
          }
        }
        R.child(R.slot($, "candidates")).value = R.dict(["recipe", R.copy($.r), "score", R.copy($.score)]);
      }
      if (R.bool(!R.bool($.candidates))) {
        return R.dict(["kind", "need", "name", R.copy($.name)]);
      }
      c.f.usort(R.slot($, "candidates"), function rule_closure_include_game_wheelchair_route_func_php_77(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
        return R.cmp(R.at($.b, "score"), R.at($.a, "score"));
        return null;
      });
      R.child(R.slot($, "path")).value = R.copy($.name);
      const _loop6Source = $.candidates;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.candidate = R.copy(_loop6Source[_loop6Key]);
        $.trial = R.copy($.stock);
        $.children = R.record();
        $.blocked = false;
        const _loop7Source = R.at(R.at($.candidate, "recipe"), "stuff");
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.s = R.copy(_loop7Source[_loop7Key]);
          $.child = R.copy(c.f.wheelchair_plan_node(c.f.wheelchair_normal_name($.s), R.slot($, "trial"), $.recipes, $.path, R.slot($, "budget")));
          if (R.bool(R.eq(R.at($.child, "kind"), "blocked", true))) {
            $.blocked = true;
            break _loop7;
          }
          R.child(R.slot($, "children")).value = R.copy($.child);
        }
        if (R.bool(!R.bool($.blocked))) {
          $.stock = R.copy($.trial);
          return R.dict(["kind", "mix", "name", R.copy($.name), "recipe", R.copy(R.at($.candidate, "recipe")), "children", R.copy($.children)]);
        }
        if (R.bool((R.cmp($.budget, 0) < 0))) {
          break _loop6;
        }
      }
      return R.dict(["kind", "blocked", "name", R.copy($.name), "reason", "⟪024286⟫"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_plan_next", function rule_wheelchair_plan_next(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["node","data"]);
    if (_args.length <= 1) $.data = null;
    if (R.bool((R.bool(!R.bool($.node)) || R.bool(!R.eq(R.at($.node, "kind"), "mix", true))))) {
      return $.node;
    }
    $.best = null;
    $.bestscore = (-R.num(c.constant("INF")));
    const _loop8Source = R.at($.node, "children");
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.child = R.copy(_loop8Source[_loop8Key]);
      if (R.bool(!R.eq(R.at($.child, "kind"), "have", true))) {
        $.next = R.copy(c.f.wheelchair_plan_next($.child, $.data));
        if (R.bool(R.eq(R.at($.next, "kind"), "mix", true))) {
          return $.next;
        }
        $.score = 0;
        if (R.bool((R.bool($.data) && R.bool(R.eq(R.at($.child, "kind"), "mix", true))))) {
          $.r = R.copy(R.at(R.at($.child, "recipe"), "result"));
          $.p = R.copy(c.f.wheelchair_replacement_power($.data, R.dict([
            "itm", R.copy(R.at($.r, 0)),
            "itmk", R.copy(R.at($.r, 1)),
            "itme", R.copy(R.at($.r, 2)),
            "itms", R.copy(R.at($.r, 3)),
            "itmsk", R.copy((R.lookup($.r, 4, true) ?? "")),
            "itmpara", R.copy((R.lookup($.r, 5, true) ?? ""))
          ])));
          if (R.bool(!R.eq($.p, null, true))) {
            $.score = R.copy(c.f.max(0, (R.num($.p) - R.num(c.f.wheelchair_power($.data, true)))));
          }
        }
        if (R.bool((R.cmp($.score, $.bestscore) > 0))) {
          $.best = R.copy($.next);
          $.bestscore = R.copy($.score);
        }
      }
    }
    return ((_v) => R.bool(_v) ? _v : $.node)($.best);
    return null;
  });
  c.declare("wheelchair_plan_names", function rule_wheelchair_plan_names(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["node"]);
    if (R.bool(!R.bool($.node))) {
      return R.record();
    }
    $.names = R.list([R.copy(R.at($.node, "name"))]);
    const _loop9Source = (R.lookup($.node, "children", true) ?? R.record());
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.child = R.copy(_loop9Source[_loop9Key]);
      $.names = R.copy(c.f.array_merge($.names, c.f.wheelchair_plan_names($.child)));
    }
    return c.f.array_unique($.names);
    return null;
  });
  c.declare("wheelchair_material", function rule_wheelchair_material(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"]);
    if (R.bool((R.bool(!R.bool(c.f.wheelchair_has($.data, "wc_route"))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "wheelchair", true), "recipe")))))) {
      return false;
    }
    return c.f.in_array(c.f.wheelchair_normal_name(R.at($.item, "itm")), c.f.wheelchair_plan_names(c.f.wheelchair_route_plan($.data)), true);
    return null;
  });
  c.declare("wheelchair_sources", function rule_wheelchair_sources(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "maps"), c.localStatic("wheelchair_sources", "maps", () => null));
      if (R.bool(R.eq($.maps, null, true))) {
        $.maps = R.record();
        const _loop10Source = c.f.openfile(c.f.config("mapitem", $.gamecfg));
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.line = R.copy(_loop10Source[_loop10Key]);
          $.r = R.copy(c.f.explode(",", c.f.trim($.line)));
          if (R.bool((R.bool((R.bool((R.cmp(c.f.count($.r), 8) < 0)) || R.bool(!R.bool(c.f.is_numeric(R.at($.r, 0)))))) || R.bool(!R.bool(c.f.is_numeric(R.at($.r, 1))))))) {
            continue _loop10;
          }
          R.child(R.child(R.slot($, "maps"), c.f.wheelchair_normal_name(R.at($.r, 3)))).value = R.dict(["area", R.int(R.at($.r, 0)), "pls", R.int(R.at($.r, 1))]);
        }
      }
      $.result = R.record();
      const _loop11Source = (R.lookup($.maps, $.name, true) ?? R.record());
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.source = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool(R.eq(R.at($.source, "area"), 99, true)) || R.bool((R.cmp(R.at($.source, "area"), c.f.floor(R.arithmetic($.areanum, "/", c.f.max(1, $.areaadd)))) <= 0))))) {
          R.child(R.slot($, "result")).value = R.copy(R.at($.source, "pls"));
        }
      }
      return c.f.array_unique($.result);
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_shop_items", function rule_wheelchair_shop_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      $.result = R.copy($.db.query((R.str((R.str(("SELECT * FROM " + R.str($.tablepre) + "shopitem WHERE num>0 AND area<=")) + R.str(R.int(c.f.floor(R.arithmetic($.areanum, "/", c.f.max(1, $.areaadd))))))) + R.str(" ORDER BY price,sid"))));
      $.rows = R.record();
      _loop12: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "rows")).value = R.copy($.row);
      }
      return $.rows;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_price", function rule_wheelchair_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","row"]);
    return R.int((R.bool(R.eq(R.at($.data, "club"), 11)) ? c.f.round((R.num(R.at($.row, "price")) * R.num(.75))) : R.at($.row, "price")));
    return null;
  });
  c.declare("wheelchair_at_shop", function rule_wheelchair_at_shop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "shops"), R.slot(c.globals, "shops"));
      return (R.bool(c.f.in_array(R.at($.data, "pls"), $.shops)) || R.bool(!R.bool(c.f.check_skill_unlock("c11_ebuy", $.data))));
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_buy", function rule_wheelchair_buy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","row","reason"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0")))) || R.bool(!R.bool(c.f.wheelchair_at_shop($.data)))))) {
        return false;
      }
      $.before = R.copy(R.at($.data, "money"));
      c.f.itembuy(R.int(R.at($.row, "sid")), R.int(R.at($.row, "kind")), 1, R.slot($, "data"));
      if (R.bool((R.cmp(R.at($.data, "money"), $.before) < 0))) {
        c.f.wheelchair_log("⟪024287⟫", (R.str((R.str((R.str((R.str((R.str($.reason) + R.str("⟪024288⟫ "))) + R.str((R.num($.before) - R.num(R.at($.data, "money")))))) + R.str(" ⟪024289⟫ "))) + R.str(R.at($.row, "item")))) + R.str("。")));
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("wheelchair_route_step", function rule_wheelchair_route_step(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "shops"), R.slot(c.globals, "shops"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(R.eq(R.int(R.at($.data, "club")), 20, true))) {
        c.f.wheelchair_log("⟪006497⟫", "⟪024290⟫");
        R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "paused"), "wc_route").value = 1;
        return false;
      }
      $.node = R.copy(c.f.wheelchair_route_plan($.data));
      if (R.bool(!R.bool($.node))) {
        return false;
      }
      if (R.bool(R.eq(R.at($.node, "kind"), "have", true))) {
        c.f.wheelchair_log("⟪006497⟫", (R.str((R.str("⟪024291⟫ ") + R.str(R.at($.node, "name")))) + R.str("⟪024292⟫")));
        R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "recipe");
        R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "funding");
        return false;
      }
      $.next = R.copy(c.f.wheelchair_plan_next($.node, $.data));
      if (R.bool(R.eq(R.at($.next, "kind"), "blocked", true))) {
        c.f.wheelchair_log("⟪006497⟫", R.at($.next, "reason"));
        return false;
      }
      if (R.bool(R.eq(R.at($.next, "kind"), "mix", true))) {
        $.slots = R.record();
        const _loop13Source = R.at($.next, "children");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.child = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.child, "slot"), "itm"), 0, true))) {
            if (R.bool(!R.bool(!R.bool(R.lookup($.data, "itms0"))))) {
              return false;
            }
            if (R.bool(R.eq(R.at($.child, "slot"), "wep2", true))) {
              c.f.change_subwep(2, R.slot($, "data"));
            } else {
              c.f.itemoff(R.at($.child, "slot"));
            }
            c.f.wheelchair_log("⟪006497⟫", (R.str((R.str((R.str((R.str("⟪024293⟫ ") + R.str(R.at($.next, "name")))) + R.str("⟪024294⟫ "))) + R.str(R.at($.child, "name")))) + R.str("。")));
            return true;
          }
          R.child(R.slot($, "slots")).value = R.int(c.f.substr(R.at($.child, "slot"), 3));
        }
        $.results = R.copy(c.f.itemmix_get_result($.slots, R.slot($, "data")));
        const _loop14Source = $.results;
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.index = _loop14Key;
          $.r = R.copy(_loop14Source[_loop14Key]);
          if (R.bool(R.eq(R.at($.r, "result"), R.at(R.at($.next, "recipe"), "result")))) {
            c.f.itemmix_rev($.slots, $.index, R.slot($, "data"));
            c.f.wheelchair_log("⟪006497⟫", (R.str((R.str("⟪024295⟫ ") + R.str(R.at($.next, "name")))) + R.str("⟪024296⟫")));
            return true;
          }
        }
        c.f.wheelchair_log("⟪006497⟫", "⟪024297⟫");
        return false;
      }
      $.name = R.copy(R.at($.next, "name"));
      const _loop15Source = c.f.wheelchair_shop_items();
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.row = R.copy(_loop15Source[_loop15Key]);
        if (R.bool(R.eq(c.f.wheelchair_normal_name(R.at($.row, "item")), $.name, true))) {
          $.price = R.copy(c.f.wheelchair_price($.data, $.row));
          if (R.bool((R.cmp(R.at($.data, "money"), R.add($.price, 50)) < 0))) {
            R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "funding").value = R.add($.price, 50);
            c.f.wheelchair_log("⟪006497⟫", (R.str((R.str((R.str((R.str("⟪024298⟫ ") + R.str($.name))) + R.str(" ⟪018299⟫ "))) + R.str($.price))) + R.str(" ⟪024299⟫")));
            return c.f.wheelchair_hunt_step(R.slot($, "data"), R.dict(["kind", "minion", "target", "90", "label", "⟪024300⟫"]));
          }
          R.remove(R.at(R.at($.data, "clbpara"), "wheelchair"), "funding");
          if (R.bool(c.f.wheelchair_at_shop($.data))) {
            return c.f.wheelchair_buy(R.slot($, "data"), $.row, (R.str("⟪024301⟫ ") + R.str($.name)));
          }
          return c.f.wheelchair_move_choice(R.slot($, "data"), $.shops, "⟪006497⟫", (R.str("⟪024302⟫ ") + R.str($.name)));
        }
      }
      $.places = R.copy(c.f.wheelchair_sources($.name));
      if (R.bool(c.f.in_array(99, $.places, true))) {
        $.places = R.copy(c.f.wheelchair_safe_places($.data));
      }
      $.places = R.copy(c.f.array_values(c.f.array_intersect($.places, c.f.wheelchair_safe_places($.data))));
      if (R.bool($.places)) {
        R.alias(R.slot($, "tries"), R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "wheelchair"), "route_tries"));
        if (R.bool((R.bool(!R.bool(c.f.is_array($.tries))) || R.bool(!R.eq((R.lookup($.tries, "name", true) ?? ""), $.name, true))))) {
          $.tries = R.dict(["name", R.copy($.name), "n", 0]);
        }
        $.destination = R.copy(R.at($.places, R.arithmetic(R.int(c.f.floor(R.arithmetic(R.at($.tries, "n"), "/", 15))), "%", c.f.count($.places))));
        R.increment(R.child(R.slot($, "tries"), "n"), 1, true);
        if (R.bool(!R.eq(R.at($.data, "pls"), $.destination))) {
          return c.f.wheelchair_move_choice(R.slot($, "data"), R.list([R.copy($.destination)]), "⟪006497⟫", (R.str((R.str("⟪024303⟫ ") + R.str($.name))) + R.str(" ⟪024304⟫")));
        }
        c.f.wheelchair_log("⟪006497⟫", (R.str((R.str("⟪024305⟫ ") + R.str($.name))) + R.str("⟪024306⟫")));
        return false;
      }
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("npc", $.gamecfg), $, false, false);
      const _loop16Source = $.npcinfo;
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.type = _loop16Key;
        $.group = R.copy(_loop16Source[_loop16Key]);
        const _loop17Source = (R.lookup($.group, "sub", true) ?? R.record());
        _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
          c.tick();
          $.sub = R.copy(_loop17Source[_loop17Key]);
          $.npc = R.copy(c.f.array_merge($.group, $.sub));
          const _loop18Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.slot = R.copy(_loop18Source[_loop18Key]);
            if (R.bool(R.eq(c.f.wheelchair_normal_name((R.lookup($.npc, $.slot, true) ?? "")), $.name, true))) {
              return c.f.wheelchair_hunt_step(R.slot($, "data"), R.dict(["kind", "npc", "target", R.str($.type), "label", (R.str((R.str((R.str((R.lookup($.npc, "name", true) ?? "NPC")) + R.str("⟪024307⟫ "))) + R.str($.name))) + R.str("）"))]));
            }
          }
        }
      }
      c.f.wheelchair_log("⟪006497⟫", (R.str((R.str((R.str("⟪024308⟫") + R.str($.name))) + R.str("。"))) + R.str(c.f.str_replace("\r", " ", c.f.strip_tags(c.f.get_item_place($.name))))));
      return false;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmix.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
  return 1;
}
