// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.trade.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_merchant", function rule_elevator_merchant(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","at","refresh"]);
    if (_args.length <= 2) $.refresh = true;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.q = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=98 LIMIT 1")));
      $.npc = R.copy($.db.fetch_array($.q));
      if (R.bool(!R.bool($.npc))) {
        return null;
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.npc, "clbpara")));
      if (R.bool((R.bool((R.bool(!R.bool($.refresh)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "hostile"))))))) {
        return $.npc;
      }
      $.skins = R.list(["⟪008450⟫", "⟦n00236⟧", "⟦n00237⟧", "⟦n00238⟧"]);
      R.child(R.slot($, "npc"), "name").value = R.copy((R.bool((R.cmp(R.at($.e, "floor"), (-R.num(6))) <= 0)) ? R.at($.skins, 3) : (R.bool((R.cmp(R.at($.e, "floor"), 0) < 0)) ? R.at($.skins, 1) : R.at($.skins, 0))));
      if (R.bool(R.eq(R.arithmetic(c.f.abs(R.at($.e, "floor")), "%", 5), 0, true))) {
        R.child(R.slot($, "npc"), "name").value = R.copy(R.at($.skins, 2));
      }
      if (R.bool((R.cmp((R.lookup(R.lookup($.npc, "clbpara", true), "stock_until", true) ?? 0), $.at) > 0))) {
        c.f.player_save($.npc);
        return $.npc;
      }
      $.stock = R.record();
      $.pool = R.copy(c.f.elevator_reward_pool(R.at($.e, "floor"), $.e));
      c.f.shuffle(R.slot($, "pool"));
      const _loop1Source = R.list(["⟦i02585⟧", "⟦i02992⟧", "⟦i02989⟧", "⟦i02991⟧", "⟦i03016⟧", "⟦i03038⟧", "⟦i03027⟧", "⟦i03056⟧", "⟦i03095⟧"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.name = R.copy(_loop1Source[_loop1Key]);
        $.id = R.copy(c.f.elevator_item_id($.name));
        if (R.bool(!R.bool($.id))) {
          continue _loop1;
        }
        $.item = R.copy(c.f.elevator_item($.id, R.at($.e, "round")));
        R.child(R.slot($, "stock")).value = R.dict(["item", R.copy($.item), "price", 35, "count", 8]);
      }
      R.child(R.slot($, "stock")).value = R.dict(["item", R.copy(c.f.elevator_item(9001, R.at($.e, "round"))), "price", 15, "count", 12]);
      const _loop2Source = c.f.array_slice($.pool, 0, 4);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.item = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "stock")).value = R.dict([
          "item", R.copy($.item),
          "price", R.copy(c.f.max(40, R.int(c.f.round(R.arithmetic((R.num(R.add(80, (R.num(c.f.abs(R.at($.e, "floor"))) * R.num(18)))) * R.num(c.f.mt_rand(80, 120))), "/", 100))))),
          "count", R.copy(c.f.mt_rand(1, 3))
        ]);
      }
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.slot($, "stock")).value = R.dict(["item", R.dict(["itm", "⟦i03119⟧[+5]", "itmk", "WP", "itme", 120, "itms", 50, "itmsk", "", "itmpara", R.dict(["el_upgrade", 5])]), "price", 180, "count", 1]);
      R.child(R.slot($, "stock")).value = R.dict(["item", R.copy(c.f.rr_blueprint_item(c.f.array_rand(R.at($.gamevars, "rr_recipes")), R.at($.e, "floor"))), "price", 100, "count", R.copy(c.f.mt_rand(1, 3))]);
      R.child(R.slot($, "stock")).value = R.dict(["item", R.copy(c.f.elevator_relic(R.at($.e, "floor"), R.at($.e, "round"))), "price", 150, "count", 2]);
      R.child(R.child(R.slot($, "npc"), "clbpara"), "stock").value = R.copy($.stock);
      R.child(R.child(R.slot($, "npc"), "clbpara"), "stock_until").value = R.add($.at, 180);
      R.child(R.child(R.slot($, "npc"), "clbpara"), "stock_id").value = R.copy(c.f.bin2hex(c.f.random_bytes(8)));
      c.f.player_save($.npc);
      return $.npc;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_merchant_voice", function rule_elevator_merchant_voice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","scene","arg"]);
    if (_args.length <= 2) $.arg = "";
    if (R.bool(R.eq($.name, "⟦n00236⟧", true))) {
      $.lines = R.dict([
        "greet", "⟪008451⟫",
        "buy", (R.str((R.str("⟪008452⟫") + R.str($.arg))) + R.str("⟪008453⟫")),
        "sell", (R.str((R.str("⟪008454⟫") + R.str($.arg))) + R.str("⟪008455⟫")),
        "info", (R.str((R.str("⟪008456⟫") + R.str($.arg))) + R.str("”")),
        "tip", "⟪008457⟫",
        "attack", "⟪008458⟫"
      ]);
    } else if (R.bool(R.eq($.name, "⟦n00237⟧", true))) {
      $.lines = R.dict([
        "greet", "⟪008459⟫",
        "buy", (R.str((R.str("⟪008460⟫") + R.str($.arg))) + R.str("⟪008461⟫")),
        "sell", (R.str((R.str("⟪008462⟫") + R.str($.arg))) + R.str("⟪008463⟫")),
        "info", (R.str((R.str("⟪008464⟫") + R.str($.arg))) + R.str("」")),
        "tip", "⟪008465⟫",
        "attack", "⟪008466⟫"
      ]);
    } else if (R.bool(R.eq($.name, "⟦n00238⟧", true))) {
      $.lines = R.dict([
        "greet", "⟪008467⟫",
        "buy", (R.str((R.str("⟪008468⟫") + R.str($.arg))) + R.str("⟪008469⟫")),
        "sell", (R.str((R.str("⟪008470⟫") + R.str($.arg))) + R.str("⟪008471⟫")),
        "info", (R.str((R.str("⟪008472⟫") + R.str($.arg))) + R.str("”")),
        "tip", "⟪008473⟫",
        "attack", "⟪008474⟫"
      ]);
    } else {
      $.lines = R.dict([
        "greet", "⟪008475⟫",
        "buy", (R.str((R.str("⟪008476⟫") + R.str($.arg))) + R.str("⟪008477⟫")),
        "sell", (R.str((R.str("⟪008478⟫") + R.str($.arg))) + R.str("⟪008479⟫")),
        "info", (R.str((R.str("⟪008480⟫") + R.str($.arg))) + R.str("”")),
        "tip", "⟪008481⟫",
        "attack", "⟪008482⟫"
      ]);
    }
    return (R.lookup($.lines, $.scene, true) ?? "");
    return null;
  });
  c.declare("elevator_cabin_service", function rule_elevator_cabin_service(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e"]);
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.elevator_active($.p))) || R.bool(!R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in"))))) || R.bool(!R.eq(R.at($.p, "pls"), 9000, true)))) || R.bool(c.f.in_array(R.at($.e, "state"), R.list(["hold", "ended"]), true))))) {
      throw c.create("RuntimeException", ["⟪008483⟫"]);
    }
    return null;
  });
  c.declare("elevator_buy", function rule_elevator_buy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","index","stock_id","e","at"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
        throw c.create("RuntimeException", ["⟪008484⟫"]);
      }
      $.npc = R.copy(c.f.elevator_merchant($.e, $.at));
      if (R.bool((R.bool((R.bool(!R.bool($.npc)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "hostile"))))))) {
        throw c.create("RuntimeException", ["⟪008485⟫"]);
      }
      R.alias(R.slot($, "stock"), R.child(R.child(R.slot($, "npc"), "clbpara"), "stock"));
      if (R.bool((R.bool((R.bool(!R.eq((R.lookup(R.lookup($.npc, "clbpara", true), "stock_id", true) ?? ""), $.stock_id, true)) || R.bool(!R.bool((R.lookup($.stock, $.index) != null))))) || R.bool((R.cmp(R.at(R.at($.stock, $.index), "count"), 1) < 0))))) {
        throw c.create("RuntimeException", ["⟪008486⟫"]);
      }
      $.price = R.int(c.f.ceil((R.num(R.at(R.at($.stock, $.index), "price")) * R.num((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "discount")))) ? .8 : 1)))));
      if (R.bool((R.cmp(R.at($.p, "money"), $.price) < 0))) {
        throw c.create("RuntimeException", ["⟪008487⟫"]);
      }
      $.purchased = R.copy(R.at(R.at($.stock, $.index), "item"));
      R.modify(R.child(R.slot($, "p"), "money"), "-", $.price);
      R.remove(R.at(R.at($.p, "clbpara"), "elevator"), "discount");
      R.increment(R.child(R.child(R.slot($, "stock"), $.index), "count"), -1, true);
      c.f.player_save($.npc);
      c.f.elevator_give(R.slot($, "p"), $.purchased);
      c.f.elevator_personal(R.slot($, "p"), c.f.elevator_merchant_voice(R.at($.npc, "name"), "buy", R.at($.purchased, "itm")));
      if (R.bool(c.f.function_exists("daily_bingo_event"))) {
        c.f.daily_bingo_event(R.slot($, "p"), 707);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_shop_talk", function rule_elevator_shop_talk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","choice","e","at"], [0,2]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      $.npc = R.copy(c.f.elevator_merchant($.e, $.at));
      if (R.bool((R.bool((R.bool(!R.bool($.npc)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "hostile"))))))) {
        throw c.create("RuntimeException", ["⟪008488⟫"]);
      }
      if (R.bool(R.eq($.choice, "info", true))) {
        if (R.bool((R.cmp(R.at($.p, "money"), 30) < 0))) {
          throw c.create("RuntimeException", ["⟪008489⟫"]);
        }
        R.modify(R.child(R.slot($, "p"), "money"), "-", 30);
        c.f.elevator_personal(R.slot($, "p"), c.f.elevator_merchant_voice(R.at($.npc, "name"), "info", c.f.elevator_next_hint($.e)));
      } else if (R.bool(R.eq($.choice, "tip", true))) {
        if (R.bool((R.cmp(R.at($.p, "money"), 10) < 0))) {
          throw c.create("RuntimeException", ["⟪008490⟫"]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "discount"))))) {
          throw c.create("RuntimeException", ["⟪008491⟫"]);
        }
        R.modify(R.child(R.slot($, "p"), "money"), "-", 10);
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "discount").value = true;
        c.f.elevator_personal(R.slot($, "p"), c.f.elevator_merchant_voice(R.at($.npc, "name"), "tip"));
      } else if (R.bool(R.eq($.choice, "attack", true))) {
        if (R.bool(R.eq(R.at($.e, "floor"), (-R.num(8)), true))) {
          throw c.create("RuntimeException", ["⟪008492⟫"]);
        }
        R.child(R.child(R.slot($, "npc"), "clbpara"), "hostile").value = 1;
        $.goods = R.copy(c.f.array_filter(R.at(R.at($.npc, "clbpara"), "stock"), function rule_closure_gamedata_ruleset_ELEVATOR_include_elevator_trade_php_98(..._args) {
          const $ = R.bindArgs(R.scope(), _args, ["s"]);
          return (R.cmp(R.at($.s, "count"), 0) > 0);
          return null;
        }));
        c.f.shuffle(R.slot($, "goods"));
        const _loop3Source = c.f.array_slice($.goods, 0, 6);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.i = _loop3Key;
          $.row = R.copy(_loop3Source[_loop3Key]);
          c.f.elevator_set_slot(R.slot($, "npc"), R.add($.i, 1), R.at($.row, "item"));
        }
        c.f.elevator_personal(R.slot($, "p"), c.f.elevator_merchant_voice(R.at($.npc, "name"), "attack"));
        c.f.player_save($.npc);
        c.f.elevator_focus(R.slot($, "p"), R.int(R.at($.npc, "pid")));
      } else {
        throw c.create("RuntimeException", ["⟪008493⟫"]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_sale_price", function rule_elevator_sale_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    if (R.bool(!R.eq(c.objects.position(R.at($.item, "itm"), "dbError"), false, true))) {
      return 120;
    }
    return c.f.max(5, c.f.min(100, R.add(R.int(c.f.round(R.arithmetic(R.at($.item, "itme"), "/", 4))), 5)));
    return null;
  });
  c.declare("elevator_sell", function rule_elevator_sell(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","token","e","at"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      $.npc = R.copy(c.f.elevator_merchant($.e, $.at));
      if (R.bool((R.bool((R.bool(!R.bool($.npc)) || R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npc, "clbpara", true), "hostile"))))))) {
        throw c.create("RuntimeException", ["⟪008485⟫"]);
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token)))))) {
        throw c.create("RuntimeException", ["⟪008494⟫"]);
      }
      $.item = R.copy(c.f.elevator_slot($.p, $.slot));
      R.modify(R.child(R.slot($, "p"), "money"), "+", c.f.elevator_sale_price($.item));
      c.f.elevator_set_slot(R.slot($, "p"), $.slot);
      c.f.elevator_personal(R.slot($, "p"), c.f.elevator_merchant_voice(R.at($.npc, "name"), "sell", R.at($.item, "itm")));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_store", function rule_elevator_store(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","token","e"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token)))))) {
        throw c.create("RuntimeException", ["⟪008495⟫"]);
      }
      R.alias(R.slot($, "box"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "box"));
      if (R.bool((R.cmp(c.f.count($.box), 6) >= 0))) {
        throw c.create("RuntimeException", ["⟪008496⟫"]);
      }
      R.child(R.slot($, "box")).value = R.copy(c.f.elevator_slot($.p, $.slot));
      c.f.elevator_set_slot(R.slot($, "p"), $.slot);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_withdraw", function rule_elevator_withdraw(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","token","e"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      R.alias(R.slot($, "box"), R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "box"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0"))))) {
        throw c.create("RuntimeException", ["⟪008484⟫"]);
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.box, $.slot) != null))) || R.bool(!R.bool(c.f.hash_equals(c.f.hash("sha256", c.f.json_encode(R.at($.box, $.slot), c.constant("JSON_UNESCAPED_UNICODE"))), $.token)))))) {
        throw c.create("RuntimeException", ["⟪008497⟫"]);
      }
      $.item = R.copy(R.at($.box, $.slot));
      c.f.array_splice(R.slot($, "box"), $.slot, 1);
      c.f.elevator_give(R.slot($, "p"), $.item);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_trade_cancel", function rule_elevator_trade_cancel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(!R.bool(R.lookup($.s, "trade")))) {
        return null;
      }
      $.item = R.copy(R.at(R.at($.s, "trade"), "item"));
      R.remove($.s, "trade");
      c.f.elevator_give(R.slot($, "p"), $.item);
      c.f.elevator_personal(R.slot($, "p"), "⟪008498⟫");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_trade_offer", function rule_elevator_trade_offer(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","target","price","token","e","at"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      $.other = R.copy(c.f.fetch_playerdata_by_pid($.target));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.other)) || R.bool(!R.bool(c.f.elevator_active($.other))))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.other, "clbpara", true), "elevator", true), "in"))))) || R.bool(R.eq(R.int(R.at($.other, "pid")), R.int(R.at($.p, "pid")), true))))) {
        throw c.create("RuntimeException", ["⟪008499⟫"]);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "trade"))))) {
        throw c.create("RuntimeException", ["⟪008500⟫"]);
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 0) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_slot_token($.p, $.slot), $.token))))) || R.bool((R.cmp($.price, 0) < 0)))) || R.bool((R.cmp($.price, 1000000) > 0))))) {
        throw c.create("RuntimeException", ["⟪008501⟫"]);
      }
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "trade").value = R.dict(["id", R.copy(c.f.bin2hex(c.f.random_bytes(8))), "target", R.int($.target), "price", R.copy($.price), "item", R.copy(c.f.elevator_slot($.p, $.slot)), "until", R.add($.at, 120)]);
      c.f.elevator_set_slot(R.slot($, "p"), $.slot);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_trade_accept", function rule_elevator_trade_accept(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","seller","offer_id","e","at"], [0]);
    try {
      c.f.elevator_cabin_service($.p, $.e);
      $.other = R.copy(c.f.fetch_playerdata_by_pid($.seller));
      if (R.bool((R.bool((R.bool(!R.bool($.other)) || R.bool(!R.bool(c.f.elevator_active($.other))))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.other, "clbpara", true), "elevator", true), "in")))))) {
        throw c.create("RuntimeException", ["⟪008502⟫"]);
      }
      $.offer = R.copy((R.lookup(R.lookup(R.lookup($.other, "clbpara", true), "elevator", true), "trade", true) ?? R.record()));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.offer)) || R.bool(!R.eq(R.at($.offer, "target"), R.int(R.at($.p, "pid")), true)))) || R.bool(!R.eq(R.at($.offer, "id"), $.offer_id, true)))) || R.bool((R.cmp(R.at($.offer, "until"), $.at) <= 0))))) {
        throw c.create("RuntimeException", ["⟪008503⟫"]);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))) || R.bool((R.cmp(R.at($.p, "money"), R.at($.offer, "price")) < 0))))) {
        throw c.create("RuntimeException", ["⟪008504⟫"]);
      }
      R.modify(R.child(R.slot($, "p"), "money"), "-", R.at($.offer, "price"));
      R.modify(R.child(R.slot($, "other"), "money"), "+", R.at($.offer, "price"));
      R.remove(R.at(R.at($.other, "clbpara"), "elevator"), "trade");
      c.f.player_save($.other);
      c.f.elevator_give(R.slot($, "p"), R.at($.offer, "item"));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
