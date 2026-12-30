// BUFFALO · include/fcg/account.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_sql", function rule_fcg_sql(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.s))))) + R.str("'"));
    return null;
  });
  c.declare("fcg_html", function rule_fcg_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    return c.f.htmlspecialchars(R.str($.s), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("fcg_json", function rule_fcg_json(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["v"]);
    return c.f.json_encode($.v, R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_UNESCAPED_SLASHES")), "|", c.constant("JSON_THROW_ON_ERROR")));
    return null;
  });
  c.declare("fcg_player_avatar", function rule_fcg_player_avatar(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["icon","gd","ruleset_id"]);
    if (_args.length <= 2) $.ruleset_id = null;
    if (R.bool((R.bool(R.eq($.icon, null, true)) || R.bool(R.eq($.gd, null, true))))) {
      return null;
    }
    $.icon = R.copy(c.f.basename(c.f.str_replace("\\", "/", R.str($.icon))));
    $.gd = R.copy((R.bool(R.eq($.gd, "f", true)) ? "f" : "m"));
    if (R.bool($.ruleset_id)) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/ruleset/ruleset_config.php")), $, true, true);
      $.path = R.copy(c.f.get_ruleset_avatar_path($.ruleset_id, (R.bool(R.eq($.gd, "f", true)) ? "female" : "male"), $.icon));
      if (R.bool((R.bool($.path) && R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.path))))))) {
        return $.path;
      }
    }
    if (R.bool((R.bool(!R.eq($.icon, "", true)) && R.bool(c.f.is_file((R.str((R.str(c.constant("GAME_ROOT")) + R.str("img/"))) + R.str($.icon))))))) {
      return (R.str("img/") + R.str($.icon));
    }
    $.path = (R.str((R.str((R.str((R.str("img/") + R.str($.gd))) + R.str("_"))) + R.str($.icon))) + R.str(".gif"));
    return (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.path)))) ? $.path : null);
    return null;
  });
  c.declare("fcg_ensure_storage", function rule_fcg_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("fcg_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.storage_lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.storage_lock, false, true))) {
        throw c.create("RuntimeException", ["⟪018598⟫"]);
      }
      try {
        $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'fcgdata'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD fcgdata MEDIUMTEXT NULL"));
        }
        $.db.query(("CREATE TABLE IF NOT EXISTS " + R.str($.gtablepre) + "shop_items (\n\t\titem_id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,\n\t\tcategory VARCHAR(20) NOT NULL, name VARCHAR(120) NOT NULL, description TEXT NOT NULL,\n\t\tprice_credits2 INT UNSIGNED NOT NULL DEFAULT 0, reward_type VARCHAR(20) NOT NULL,\n\t\treward_payload TEXT NOT NULL, daily_limit INT UNSIGNED NOT NULL DEFAULT 0,\n\t\ttotal_limit INT UNSIGNED NOT NULL DEFAULT 0, sort_order INT NOT NULL DEFAULT 0,\n\t\tenabled TINYINT NOT NULL DEFAULT 1) ENGINE=MyISAM DEFAULT CHARSET=utf8"));
        $.exists = R.copy($.db.query(("SELECT item_id FROM " + R.str($.gtablepre) + "shop_items LIMIT 1")));
        $.seed = R.copy((R.bool($.db.num_rows($.exists)) ? R.record() : c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/fcg_shop.php")), $, false, true)));
        const _loop1Source = $.seed;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.row = R.copy(_loop1Source[_loop1Key]);
          ((_items2) => {
            $.id = R.copy(R.at(_items2, 0));
            $.category = R.copy(R.at(_items2, 1));
            $.name = R.copy(R.at(_items2, 2));
            $.description = R.copy(R.at(_items2, 3));
            $.price = R.copy(R.at(_items2, 4));
            $.type = R.copy(R.at(_items2, 5));
            $.payload = R.copy(R.at(_items2, 6));
            $.daily = R.copy(R.at(_items2, 7));
            $.total = R.copy(R.at(_items2, 8));
            return _items2;
          })(R.copy($.row));
          $.db.query((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("INSERT IGNORE INTO " + R.str($.gtablepre) + "shop_items (item_id,category,name,description,price_credits2,reward_type,reward_payload,daily_limit,total_limit,sort_order) VALUES (")) + R.str(R.int($.id)))) + R.str(","))) + R.str(c.f.fcg_sql($.category)))) + R.str(","))) + R.str(c.f.fcg_sql($.name)))) + R.str(","))) + R.str(c.f.fcg_sql($.description)))) + R.str(","))) + R.str(R.int($.price)))) + R.str(","))) + R.str(c.f.fcg_sql($.type)))) + R.str(","))) + R.str(c.f.fcg_sql(c.f.fcg_json($.payload))))) + R.str(","))) + R.str(R.int($.daily)))) + R.str(","))) + R.str(R.int($.total)))) + R.str(","))) + R.str(R.int($.id)))) + R.str(")")));
        }
        c.f.fcg_ensure_social_storage();
        $.ready = true;
      } finally {
        c.f.roommng_release_create_lock($.storage_lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_new_account", function rule_fcg_new_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.deck = R.copy(c.f.fcg_starter_deck());
    $.data = R.dict([
      "rev", 0,
      "collection", R.copy(c.f.array_count_values($.deck)),
      "deck", R.copy($.deck),
      "tutorial", false,
      "embers", 0,
      "wins", R.record(),
      "hard_wins", R.record(),
      "played", 0,
      "match", null,
      "run", null,
      "purchases", R.record(),
      "recent", R.record(),
      "last_reward", null
    ]);
    c.f.fcg_normalize(R.slot($, "data"));
    return $.data;
    return null;
  });
  c.declare("fcg_load_account", function rule_fcg_load_account(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw"]);
    if (R.bool((R.bool(R.eq($.raw, null, true)) || R.bool(R.eq($.raw, "", true))))) {
      return c.f.fcg_new_account();
    }
    $.data = R.copy(c.f.json_decode($.raw, true));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.data))) || R.bool(!R.bool((R.lookup($.data, "collection") != null && R.lookup($.data, "deck") != null && R.lookup($.data, "rev") != null)))))) {
      throw c.create("RuntimeException", ["⟪018599⟫"]);
    }
    R.modify(R.slot($, "data"), "+", R.dict(["run", null, "hard_wins", R.record(), "pvp_wins", 0, "temp_cards", R.record(), "live_match", null, "live_settled", null, "pvp_daily", R.record()]));
    c.f.fcg_normalize(R.slot($, "data"));
    return $.data;
    return null;
  });
  c.declare("fcg_normalize", function rule_fcg_normalize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.modify(R.slot($, "data"), "+", R.dict(["turn_mode", "instinct", "starter_claimed", false, "owned_starters", R.list(["ORIG"]), "quiz_result", "", "deck_slots", 1, "active_deck", 0]));
      if (R.bool(!R.bool(c.f.in_array(R.at($.data, "turn_mode"), R.list(["instinct", "think"]), true)))) {
        R.child(R.slot($, "data"), "turn_mode").value = "instinct";
      }
      R.child(R.slot($, "data"), "deck_slots").value = R.copy(c.f.max(1, c.f.min(c.constant("FCG_MAX_DECK_SLOTS"), R.int(R.at($.data, "deck_slots")))));
      if (R.bool((R.bool(!R.bool(R.lookup($.data, "decks"))) || R.bool(!R.bool(c.f.is_array(R.at($.data, "decks"))))))) {
        R.child(R.slot($, "data"), "decks").value = R.list([R.dict(["name", "⟪018600⟫", "cards", R.copy(R.at($.data, "deck"))])]);
      }
      R.child(R.slot($, "data"), "decks").value = R.copy(c.f.array_slice(c.f.array_values(R.at($.data, "decks")), 0, R.at($.data, "deck_slots")));
      _loop3: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.data, "deck_slots")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.child(R.slot($, "data"), "decks"), $.i).value = R.add((R.lookup(R.lookup($.data, "decks", true), $.i, true) ?? R.record()), R.dict(["name", (R.str("⟪018601⟫ ") + R.str(R.add($.i, 1))), "cards", R.record()]));
      }
      R.child(R.slot($, "data"), "active_deck").value = R.copy(c.f.max(0, c.f.min((R.num(R.at($.data, "deck_slots")) - R.num(1)), R.int(R.at($.data, "active_deck")))));
      $.active = R.copy(R.at(R.at(R.at($.data, "decks"), R.at($.data, "active_deck")), "cards"));
      if (R.bool((R.bool((R.cmp(c.f.count($.active), 25) >= 0)) && R.bool((R.cmp(c.f.count($.active), 100) <= 0))))) {
        R.child(R.slot($, "data"), "deck").value = R.copy($.active);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_deck_slot", function rule_fcg_deck_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","input"], [0]);
    try {
      $.slot = R.copy((R.lookup($.input, "slot", true) ?? R.at($.data, "active_deck")));
      if (R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup($.data, "decks", true), $.slot) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪018602⟫"]);
      }
      $.op = R.copy((R.lookup($.input, "op", true) ?? "save"));
      if (R.bool(R.eq($.op, "rename", true))) {
        $.name = R.copy((R.lookup($.input, "name", true) ?? null));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.name))) || R.bool(R.eq(c.f.trim($.name), "", true)))) || R.bool((R.cmp(c.f.mb_strlen($.name, "UTF-8"), 30) > 0)))) || R.bool(c.f.preg_match("/[\\x00-\\x1f\\x7f]/", $.name))))) {
          throw c.create("InvalidArgumentException", ["⟪018603⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "data"), "decks"), $.slot), "name").value = R.copy(c.f.trim($.name));
        return null;
      }
      if (R.bool(!R.bool(c.f.in_array($.op, R.list(["save", "activate"]), true)))) {
        throw c.create("InvalidArgumentException", ["⟪018604⟫"]);
      }
      $.cards = R.copy(c.f.fcg_validate_deck((R.bool(R.eq($.op, "save", true)) ? (R.lookup($.input, "deck", true) ?? null) : R.at(R.at(R.at($.data, "decks"), $.slot), "cards")), c.f.fcg_collection($.data)));
      R.child(R.child(R.child(R.slot($, "data"), "decks"), $.slot), "cards").value = R.copy($.cards);
      R.child(R.slot($, "data"), "active_deck").value = R.copy($.slot);
      R.child(R.slot($, "data"), "deck").value = R.copy($.cards);
      R.child(R.slot($, "data"), "temp_expired").value = false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_evaluate_quiz", function rule_fcg_evaluate_quiz(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["answers"]);
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.answers))) || R.bool((R.bool(!R.eq(c.f.count($.answers), 0, true)) && R.bool(!R.eq(c.f.count($.answers), 5, true)))))) || R.bool(!R.eq(c.f.array_values($.answers), $.answers, true))))) {
      throw c.create("InvalidArgumentException", ["⟪018605⟫"]);
    }
    $.scores = R.copy(c.f.array_fill_keys(c.f.fcg_colors(), 0));
    const _loop4Source = $.answers;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.color = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool(!R.bool(c.f.is_string($.color))) || R.bool(!R.bool((R.lookup($.scores, $.color) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪018606⟫"]);
      }
      R.increment(R.child(R.slot($, "scores"), $.color), 1, true);
    }
    $.max = R.copy(c.f.max($.scores));
    $.picked = "ORIG";
    if (R.bool((R.cmp($.max, 1) > 0))) {
      $.candidates = R.copy(c.f.array_keys($.scores, $.max, true));
      $.picked = R.copy((R.bool(c.f.in_array(R.at($.answers, 4), $.candidates, true)) ? R.at($.answers, 4) : R.at(c.f.array_values(c.f.array_intersect($.answers, $.candidates)), 0)));
    }
    return R.dict(["recommended", R.copy($.picked), "is_random", (R.bool(R.eq(c.f.count($.answers), 5, true)) && R.bool(R.eq($.max, 1, true))), "scores", R.copy($.scores)]);
    return null;
  });
  c.declare("fcg_claim_starter_deck", function rule_fcg_claim_starter_deck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","key","quiz_result"], [0,1]);
    if (_args.length <= 3) $.quiz_result = "";
    try {
      $.decks = R.copy(c.f.fcg_color_starter_decks());
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.key))) || R.bool(!R.bool((R.lookup($.decks, $.key) != null))))) || R.bool(!R.bool(c.f.is_string($.quiz_result))))) || R.bool((R.bool(!R.eq($.quiz_result, "", true)) && R.bool(!R.bool((R.lookup($.decks, $.quiz_result) != null)))))))) {
        throw c.create("InvalidArgumentException", ["⟪018607⟫"]);
      }
      $.owned = R.copy(c.f.in_array($.key, R.at($.data, "owned_starters"), true));
      $.price = R.copy((R.bool((R.bool((R.bool(!R.eq($.key, "ORIG", true)) && R.bool(!R.bool($.owned)))) && R.bool(R.at($.data, "starter_claimed")))) ? c.constant("FCG_STARTER_DECK_PRICE") : 0));
      if (R.bool((R.cmp(R.at($.user, "credits2"), $.price) < 0))) {
        throw c.create("InvalidArgumentException", ["⟪018608⟫"]);
      }
      $.deck = R.copy(R.at($.decks, $.key));
      const _loop5Source = c.f.array_count_values(R.at($.deck, "cards"));
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.id = _loop5Key;
        $.count = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(R.eq($.key, "ORIG", true)) || R.bool(R.at(R.at(c.f.fcg_cards(), $.id), "unlimited"))))) {
          $.count = R.copy(c.f.max(0, (R.num($.count) - R.num((R.lookup(R.lookup($.data, "collection", true), $.id, true) ?? 0)))));
        } else if (R.bool($.owned)) {
          $.count = 0;
        }
        _loop6: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          c.f.fcg_add_card(R.slot($, "data"), $.id);
        }
      }
      if (R.bool(!R.bool($.owned))) {
        R.child(R.child(R.slot($, "data"), "owned_starters")).value = R.copy($.key);
      }
      if (R.bool(!R.eq($.key, "ORIG", true))) {
        R.child(R.slot($, "data"), "starter_claimed").value = true;
      }
      R.modify(R.child(R.slot($, "user"), "credits2"), "-", $.price);
      if (R.bool($.price)) {
        R.child(R.child(R.slot($, "data"), "purchases"), (R.str("starter_") + R.str($.key))).value = R.dict(["total", 1, "cost", R.copy($.price)]);
      }
      if (R.bool(!R.eq($.quiz_result, "", true))) {
        R.child(R.slot($, "data"), "quiz_result").value = R.copy($.quiz_result);
      }
      R.child(R.child(R.slot($, "data"), "decks"), R.at($.data, "active_deck")).value = R.dict(["name", R.copy(R.at($.deck, "name")), "cards", R.copy(R.at($.deck, "cards"))]);
      R.child(R.slot($, "data"), "deck").value = R.copy(R.at($.deck, "cards"));
      R.child(R.slot($, "data"), "tutorial").value = true;
      R.child(R.slot($, "data"), "temp_expired").value = false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_evo_load", function rule_fcg_evo_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.row = R.copy($.db.fetch_array($.db.query(("SELECT data FROM " + R.str($.gtablepre) + "fcg_mirrors WHERE uid=0"))));
      if (R.bool(!R.bool($.row))) {
        $.raw = R.copy(c.f.fcg_json(c.f.fcg_evo_initial_state()));
        $.db.query((R.str((R.str((R.str((R.str(("INSERT IGNORE INTO " + R.str($.gtablepre) + "fcg_mirrors (uid,updated,data) VALUES (0,")) + R.str(R.int($.now)))) + R.str(","))) + R.str(c.f.fcg_sql($.raw)))) + R.str(")")));
        $.row = R.copy($.db.fetch_array($.db.query(("SELECT data FROM " + R.str($.gtablepre) + "fcg_mirrors WHERE uid=0"))));
      }
      $.state = R.copy((R.bool($.row) ? c.f.json_decode(R.at($.row, "data"), true) : null));
      if (R.bool((R.bool(!R.bool(c.f.is_array($.state))) || R.bool(!R.bool((R.lookup($.state, "decks") != null && R.lookup($.state, "gen") != null && R.lookup($.state, "deck_stats") != null && R.lookup($.state, "card_stats") != null)))))) {
        throw c.create("RuntimeException", ["⟪018609⟫"]);
      }
      return R.dict(["raw", R.copy(R.at($.row, "data")), "state", R.copy($.state)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_add_card", function rule_fcg_add_card(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","id"], [0]);
    try {
      $.c = R.copy(R.at(c.f.fcg_cards(), $.id));
      $.owned = R.copy((R.lookup(R.lookup($.data, "collection", true), $.id, true) ?? 0));
      if (R.bool((R.bool(!R.bool(R.at($.c, "unlimited"))) && R.bool((R.cmp($.owned, 7) >= 0))))) {
        R.increment(R.child(R.slot($, "data"), "embers"), 1, true);
        return R.dict(["card", R.copy($.id), "overflow", true]);
      }
      R.child(R.child(R.slot($, "data"), "collection"), $.id).value = R.add($.owned, 1);
      return R.dict(["card", R.copy($.id), "overflow", false, "new", R.eq($.owned, 0, true)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_pack_pool", function rule_fcg_pack_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["filter"]);
    if (R.bool((R.bool(!R.bool(c.f.is_array($.filter))) || R.bool(c.f.array_diff(c.f.array_keys($.filter), R.list(["upgraded", "rare", "rare_only", "color", "count", "series"])))))) {
      throw c.create("InvalidArgumentException", ["⟪018610⟫"]);
    }
    if (R.bool((R.bool((R.lookup($.filter, "series") != null)) && R.bool(!R.bool(c.f.in_array(R.at($.filter, "series"), R.list(["all", "vol1", "vol2", "vol3", "vol4", "vol5"]), true)))))) {
      throw c.create("InvalidArgumentException", ["⟪018611⟫"]);
    }
    if (R.bool((R.lookup($.filter, "rare_only") != null))) {
      R.child(R.slot($, "filter"), "rare").value = R.copy((R.bool(R.at($.filter, "rare_only")) ? true : (R.lookup($.filter, "rare", true) ?? null)));
    }
    const _loop7Source = R.list(["upgraded", "rare"]);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.key = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.bool((R.lookup($.filter, $.key) != null)) && R.bool(!R.bool(c.f.is_bool(R.at($.filter, $.key))))))) {
        throw c.create("InvalidArgumentException", ["⟪018612⟫"]);
      }
    }
    if (R.bool((R.bool((R.bool((R.lookup($.filter, "color") != null)) && R.bool(!R.eq(R.at($.filter, "color"), "all", true)))) && R.bool(!R.bool(c.f.in_array(R.at($.filter, "color"), c.f.fcg_colors(), true)))))) {
      throw c.create("InvalidArgumentException", ["⟪018613⟫"]);
    }
    if (R.bool((R.bool((R.lookup($.filter, "count") != null)) && R.bool(!R.eq(R.at($.filter, "count"), 1, true))))) {
      throw c.create("InvalidArgumentException", ["⟪018614⟫"]);
    }
    $.pool = R.record();
    const _loop8Source = c.f.fcg_cards();
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.c = R.copy(_loop8Source[_loop8Key]);
      if (R.bool((R.bool((R.bool((R.lookup($.filter, "series") != null)) && R.bool(!R.eq(R.at($.filter, "series"), "all", true)))) && R.bool(!R.eq(R.at($.c, "series"), R.at($.filter, "series"), true))))) {
        continue _loop8;
      }
      if (R.bool((R.bool((R.lookup($.filter, "upgraded") != null)) && R.bool(!R.eq(R.at($.c, "upgraded"), R.at($.filter, "upgraded"), true))))) {
        continue _loop8;
      }
      if (R.bool((R.bool((R.lookup($.filter, "rare") != null)) && R.bool(!R.eq(R.at($.c, "rare"), R.at($.filter, "rare"), true))))) {
        continue _loop8;
      }
      if (R.bool((R.bool((R.bool((R.lookup($.filter, "color") != null)) && R.bool(!R.eq(R.at($.filter, "color"), "all", true)))) && R.bool(!R.eq(R.at($.c, "color"), R.at($.filter, "color"), true))))) {
        continue _loop8;
      }
      R.child(R.slot($, "pool")).value = R.copy(R.at($.c, "id"));
    }
    if (R.bool(!R.bool($.pool))) {
      throw c.create("InvalidArgumentException", ["⟪018615⟫"]);
    }
    return $.pool;
    return null;
  });
  c.declare("fcg_title_owned", function rule_fcg_title_owned(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","title"]);
    $.n = R.copy((R.bool(c.f.is_array(R.at($.user, "nicksrev"))) ? R.at($.user, "nicksrev") : c.f.json_decode((R.lookup($.user, "nicksrev", true) ?? ""), true)));
    return c.f.in_array(R.int($.title), (R.lookup($.n, "nicks", true) ?? R.record()), false);
    return null;
  });
  c.declare("fcg_award_title", function rule_fcg_award_title(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","title"], [0]);
    try {
      $.n = R.copy((R.bool(c.f.is_array(R.at($.user, "nicksrev"))) ? R.at($.user, "nicksrev") : c.f.json_decode((R.lookup($.user, "nicksrev", true) ?? ""), true)));
      if (R.bool(!R.bool(c.f.is_array($.n)))) {
        $.n = R.dict(["nicks", R.list([0])]);
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.n, "nicks") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.n, "nicks"))))))) {
        R.child(R.slot($, "n"), "nicks").value = R.list([0]);
      }
      if (R.bool(!R.bool(c.f.in_array($.title, R.at($.n, "nicks"), false)))) {
        R.child(R.child(R.slot($, "n"), "nicks")).value = R.copy($.title);
      }
      R.child(R.slot($, "user"), "nicksrev").value = R.copy(c.f.fcg_json($.n));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_settle", function rule_fcg_settle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","now","room_key","evolution"], [0,1,4]);
    if (_args.length <= 2) $.now = 0;
    if (_args.length <= 3) $.room_key = "";
    if (_args.length <= 4) $.evolution = null;
    try {
      R.alias(R.slot($, "m"), R.child(R.slot($, "data"), "match"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.m, "draft"))))) {
        c.f.fcg_settle_draft(R.slot($, "data"), R.slot($, "m"));
      } else if (R.bool((R.bool((R.bool($.m) && R.bool(!R.eq(R.at($.m, "result"), null, true)))) && R.bool(!R.bool(R.at($.m, "rewarded")))))) {
        if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.m, "opponent"), 21, true)) && R.bool(!R.bool(R.lookup($.m, "pvp"))))) && R.bool((R.cmp(R.at($.m, "turn"), 3) >= 0)))) && R.bool((R.lookup($.m, "telemetry") != null))))) {
          if (R.bool(R.eq($.evolution, null, true))) {
            $.evolution = R.copy(c.f.fcg_evo_load($.now));
          }
          c.f.fcg_evo_record_and_optimize(R.child(R.slot($, "evolution"), "state"), $.m);
        }
        R.child(R.slot($, "m"), "rewarded").value = true;
        R.increment(R.child(R.slot($, "data"), "played"), 1, true);
        if (R.bool(R.eq(R.at($.m, "result"), "win", true))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.m, "pvp"))))) {
            R.child(R.slot($, "data"), "last_reward").value = R.copy((R.child(R.slot($, "m"), "reward").value = R.copy(c.f.fcg_pvp_reward(R.slot($, "data"), R.slot($, "user"), R.at($.m, "opponent_uid"), R.at($.m, "drop_pool"), $.now, $.room_key))));
          } else {
            R.child(R.child(R.slot($, "data"), "wins"), R.at($.m, "opponent")).value = R.add((R.lookup(R.lookup($.data, "wins", true), R.at($.m, "opponent"), true) ?? 0), 1);
            if (R.bool(!R.bool(!R.bool(R.lookup($.m, "hard"))))) {
              R.child(R.child(R.slot($, "data"), "hard_wins"), R.at($.m, "opponent")).value = R.add((R.lookup(R.lookup($.data, "hard_wins", true), R.at($.m, "opponent"), true) ?? 0), 1);
            }
            $.drop = R.copy(R.at(R.at($.m, "drop_pool"), c.f.random_int(0, (R.num(c.f.count(R.at($.m, "drop_pool"))) - R.num(1)))));
            R.child(R.slot($, "data"), "last_reward").value = R.copy((R.child(R.slot($, "m"), "reward").value = R.copy(c.f.fcg_add_card(R.slot($, "data"), $.drop))));
            c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.bool(!R.bool(!R.bool(R.lookup($.m, "hard")))) ? "⟪018616⟫" : "⟪018617⟫")) + R.str("⟪018618⟫"))) + R.str(R.at(R.at(c.f.fcg_cards(), $.drop), "name")))) + R.str("」。")));
          }
        }
      }
      if (R.bool((R.bool((R.cmp(c.f.count(c.f.array_filter(c.f.array_intersect_key(R.at($.data, "wins"), c.f.array_flip(c.f.range(0, 16))))), 17) >= 0)) || R.bool((R.cmp(c.f.count(c.f.array_filter(R.at($.data, "collection"))), 150) >= 0))))) {
        c.f.fcg_award_title(R.slot($, "user"), 9106);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_buy", function rule_fcg_buy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","item","now","count"], [0,1]);
    if (_args.length <= 4) $.count = 1;
    try {
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool((R.bool(!R.bool($.item)) || R.bool(!R.bool(R.at($.item, "enabled")))))) {
        throw c.create("InvalidArgumentException", ["⟪018619⟫"]);
      }
      $.id = R.int(R.at($.item, "item_id"));
      $.price = R.int(R.at($.item, "price_credits2"));
      $.today = R.copy(c.f.date("Y-m-d", $.now));
      $.counts = R.copy((R.lookup(R.lookup($.data, "purchases", true), $.id, true) ?? R.dict(["day", R.copy($.today), "daily", 0, "total", 0])));
      if (R.bool(!R.eq(R.at($.counts, "day"), $.today, true))) {
        R.child(R.slot($, "counts"), "day").value = R.copy($.today);
        R.child(R.slot($, "counts"), "daily").value = 0;
      }
      $.remaining = R.copy(c.f.min((R.bool(R.at($.item, "daily_limit")) ? c.f.max(0, (R.num(R.at($.item, "daily_limit")) - R.num(R.at($.counts, "daily")))) : c.constant("PHP_INT_MAX")), (R.bool(R.at($.item, "total_limit")) ? c.f.max(0, (R.num(R.at($.item, "total_limit")) - R.num(R.at($.counts, "total")))) : c.constant("PHP_INT_MAX"))));
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.count, "remaining", true)) && R.bool(R.eq($.price, 0, true)))) && R.bool(R.eq(R.at($.item, "reward_type"), "fcg_pack", true)))) && R.bool((R.cmp(R.at($.item, "daily_limit"), 0) > 0))))) {
        $.count = R.copy(c.f.min($.remaining, 1000000));
      } else if (R.bool((R.bool(!R.bool(c.f.is_int($.count))) || R.bool(!R.bool(c.f.in_array($.count, R.list([1, 5, 10]), true)))))) {
        throw c.create("InvalidArgumentException", ["⟪018620⟫"]);
      }
      if (R.bool((R.bool((R.cmp($.count, 1) < 0)) || R.bool((R.cmp($.count, $.remaining) > 0))))) {
        throw c.create("InvalidArgumentException", ["⟪018621⟫"]);
      }
      if (R.bool((R.bool((R.cmp($.count, 1) > 0)) && R.bool(!R.eq(R.at($.item, "reward_type"), "fcg_pack", true))))) {
        throw c.create("InvalidArgumentException", ["⟪018622⟫"]);
      }
      $.total_price = R.int(c.f.round((R.num((R.num($.price) * R.num($.count))) * R.num((R.bool(R.eq($.count, 10, true)) ? 0.8 : (R.bool(R.eq($.count, 5, true)) ? 0.9 : 1))))));
      if (R.bool((R.bool((R.cmp($.price, 0) < 0)) || R.bool((R.cmp($.total_price, R.at($.user, "credits2")) > 0))))) {
        throw c.create("InvalidArgumentException", ["⟪018623⟫"]);
      }
      $.payload = R.copy((R.bool(c.f.is_array(R.at($.item, "reward_payload"))) ? R.at($.item, "reward_payload") : c.f.json_decode(R.at($.item, "reward_payload"), true)));
      if (R.bool(R.eq(R.at($.item, "reward_type"), "fcg_pack", true))) {
        $.pool = R.copy(c.f.fcg_pack_pool($.payload));
        $.rewards = R.record();
        _loop9: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "rewards")).value = R.copy(c.f.fcg_add_card(R.slot($, "data"), R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1))))));
        }
        R.child(R.slot($, "data"), "last_reward").value = R.dict(["cards", R.copy($.rewards), "total_cost", R.copy($.total_price)]);
        if (R.bool(R.eq($.count, 1, true))) {
          R.modify(R.child(R.slot($, "data"), "last_reward"), "+", R.at($.rewards, 0));
        }
      } else if (R.bool(R.eq(R.at($.item, "reward_type"), "title", true))) {
        $.title = R.copy((R.lookup($.payload, "title", true) ?? null));
        if (R.bool((R.bool(!R.bool(c.f.is_int($.title))) || R.bool(!R.bool((R.lookup($.titles_list, $.title) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018624⟫"]);
        }
        if (R.bool(c.f.fcg_title_owned($.user, $.title))) {
          throw c.create("InvalidArgumentException", ["⟪018625⟫"]);
        }
        c.f.fcg_award_title(R.slot($, "user"), $.title);
        R.child(R.slot($, "data"), "last_reward").value = R.dict(["title", R.copy($.title)]);
      } else if (R.bool((R.bool(R.eq(R.at($.item, "reward_type"), "custom", true)) && R.bool(R.eq((R.lookup($.payload, "kind", true) ?? ""), "deck_slot", true))))) {
        if (R.bool((R.cmp(R.at($.data, "deck_slots"), c.constant("FCG_MAX_DECK_SLOTS")) >= 0))) {
          throw c.create("InvalidArgumentException", ["⟪018626⟫"]);
        }
        R.increment(R.child(R.slot($, "data"), "deck_slots"), 1, true);
        R.child(R.child(R.slot($, "data"), "decks")).value = R.dict(["name", (R.str("⟪018601⟫ ") + R.str(R.at($.data, "deck_slots"))), "cards", R.record()]);
        R.child(R.slot($, "data"), "last_reward").value = R.dict(["deck_slots", R.copy(R.at($.data, "deck_slots"))]);
      } else {
        throw c.create("InvalidArgumentException", ["⟪018627⟫"]);
      }
      R.modify(R.child(R.slot($, "user"), "credits2"), "-", $.total_price);
      R.modify(R.child(R.slot($, "counts"), "daily"), "+", $.count);
      R.modify(R.child(R.slot($, "counts"), "total"), "+", $.count);
      R.child(R.child(R.slot($, "data"), "purchases"), $.id).value = R.copy($.counts);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_catalog", function rule_fcg_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["all"]);
    if (_args.length <= 0) $.all = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query((R.str((R.str(("SELECT * FROM " + R.str($.gtablepre) + "shop_items")) + R.str((R.bool($.all) ? "" : " WHERE enabled=1")))) + R.str(" ORDER BY sort_order,item_id"))));
      $.list = R.record();
      _loop10: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "list"), R.int(R.at($.row, "item_id"))).value = R.copy($.row);
      }
      return $.list;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_account_save", function rule_fcg_account_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["old","user","data","evolution","now"]);
    if (_args.length <= 3) $.evolution = null;
    if (_args.length <= 4) $.now = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.uid = R.int(R.at($.old, "uid"));
      $.debit = (R.num(R.int(R.at($.old, "credits2"))) - R.num(R.int(R.at($.user, "credits2"))));
      $.changed_title = !R.eq((R.lookup($.old, "nicksrev", true) ?? ""), (R.lookup($.user, "nicksrev", true) ?? ""), true);
      $.where = (R.str((R.str((R.str((R.str((R.str("u.uid=") + R.str($.uid))) + R.str(" AND COALESCE(u.fcgdata,'')="))) + R.str(c.f.fcg_sql((R.lookup($.old, "fcgdata", true) ?? ""))))) + R.str(" AND u.credits2>="))) + R.str($.debit));
      $.set = (R.str((R.str((R.str("u.fcgdata=") + R.str(c.f.fcg_sql(c.f.fcg_json($.data))))) + R.str(",u.credits2=u.credits2-"))) + R.str($.debit));
      if (R.bool($.changed_title)) {
        R.modify(R.slot($, "where"), ".", (R.str(" AND COALESCE(u.nicksrev,'')=") + R.str(c.f.fcg_sql((R.lookup($.old, "nicksrev", true) ?? "")))));
        R.modify(R.slot($, "set"), ".", (R.str(",u.nicksrev=") + R.str(c.f.fcg_sql(R.at($.user, "nicksrev")))));
      }
      $.tables = (R.str($.gtablepre) + "users u");
      if (R.bool(!R.eq($.evolution, null, true))) {
        R.modify(R.slot($, "tables"), ".", (" JOIN " + R.str($.gtablepre) + "fcg_mirrors e ON e.uid=0"));
        R.modify(R.slot($, "where"), ".", (R.str(" AND e.data=") + R.str(c.f.fcg_sql(R.at($.evolution, "raw")))));
        R.modify(R.slot($, "set"), ".", (R.str((R.str((R.str(",e.data=") + R.str(c.f.fcg_sql(c.f.fcg_json(R.at($.evolution, "state")))))) + R.str(",e.updated="))) + R.str(R.int($.now))));
      }
      return (R.bool($.db.query(("UPDATE " + R.str($.tables) + " SET " + R.str($.set) + " WHERE " + R.str($.where)), "SILENT")) && R.bool(R.eq($.db.affected_rows(), (R.bool(R.eq($.evolution, null, true)) ? 1 : 2), true)));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_action", function rule_fcg_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","input","now","in_room","evo_state"], [0,1]);
    if (_args.length <= 5) $.evo_state = null;
    try {
      $.action = R.copy((R.lookup($.input, "action", true) ?? "status"));
      if (R.bool(R.eq($.action, "status", true))) {
        R.alias(R.slot($, "r"), R.child(R.slot($, "data"), "run"));
        if (R.bool((R.bool($.r) && R.bool(R.eq(R.at($.r, "stage"), "node", true))))) {
          if (R.bool(R.eq(R.at(R.at($.r, "node"), "type"), "camp", true))) {
            c.f.fcg_draft_prepare_battle(R.slot($, "r"));
          } else if (R.bool(R.eq(R.at(R.at($.r, "node"), "type"), "reinforce", true))) {
            R.child(R.slot($, "r"), "node").value = R.dict(["type", "victory", "removed", 0, "opts", R.copy(R.at(R.at($.r, "node"), "opts"))]);
            R.child(R.slot($, "r"), "hp").value = R.copy(R.at($.r, "mhp"));
          }
        }
        return null;
      }
      if (R.bool(!R.bool(c.f.is_string($.action)))) {
        throw c.create("InvalidArgumentException", ["⟪018248⟫"]);
      }
      const _loop11Test = $.action;
      _loop11: switch (true) {
        case R.eq(_loop11Test, "tutorial"): {
          R.child(R.slot($, "data"), "tutorial").value = true;
          break _loop11;
        }
        case R.eq(_loop11Test, "deck"): {

        }
        case R.eq(_loop11Test, "deck_slot"): {
          c.f.fcg_deck_slot(R.slot($, "data"), $.input);
          break _loop11;
        }
        case R.eq(_loop11Test, "set_options"): {
          $.mode = R.copy((R.lookup($.input, "turn_mode", true) ?? null));
          if (R.bool(!R.bool(c.f.in_array($.mode, R.list(["instinct", "think"]), true)))) {
            throw c.create("InvalidArgumentException", ["⟪018628⟫"]);
          }
          R.child(R.slot($, "data"), "turn_mode").value = R.copy($.mode);
          if (R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))) {
            c.f.fcg_set_turn_mode(R.child(R.slot($, "data"), "match"), 0, $.mode, $.now);
          }
          break _loop11;
        }
        case R.eq(_loop11Test, "quiz"): {
          R.child(R.slot($, "data"), "quiz_result").value = R.copy(R.at(c.f.fcg_evaluate_quiz((R.lookup($.input, "answers", true) ?? null)), "recommended"));
          break _loop11;
        }
        case R.eq(_loop11Test, "starter_claim"): {
          c.f.fcg_claim_starter_deck(R.slot($, "data"), R.slot($, "user"), (R.lookup($.input, "key", true) ?? null));
          break _loop11;
        }
        case R.eq(_loop11Test, "draft_enter"): {

        }
        case R.eq(_loop11Test, "draft_pick"): {

        }
        case R.eq(_loop11Test, "draft_node"): {

        }
        case R.eq(_loop11Test, "draft_battle"): {

        }
        case R.eq(_loop11Test, "draft_reward"): {

        }
        case R.eq(_loop11Test, "draft_abandon"): {
          c.f.fcg_draft_action(R.slot($, "data"), R.slot($, "user"), $.input, $.now, $.in_room);
          break _loop11;
        }
        case R.eq(_loop11Test, "start"): {
          if (R.bool(!R.bool($.in_room))) {
            throw c.create("InvalidArgumentException", ["⟪018629⟫"]);
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, "run"))))) {
            throw c.create("InvalidArgumentException", ["⟪018630⟫"]);
          }
          if (R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))) {
            throw c.create("InvalidArgumentException", ["⟪018631⟫"]);
          }
          $.id = R.copy((R.lookup($.input, "opponent", true) ?? null));
          if (R.bool(!R.bool(c.f.is_int($.id)))) {
            throw c.create("InvalidArgumentException", ["⟪018632⟫"]);
          }
          $.hard = R.copy((R.lookup($.input, "hard", true) ?? false));
          if (R.bool(!R.bool(c.f.is_bool($.hard)))) {
            throw c.create("InvalidArgumentException", ["⟪018633⟫"]);
          }
          c.f.fcg_validate_deck(R.at($.data, "deck"), c.f.fcg_collection($.data));
          R.child(R.slot($, "data"), "live_match").value = null;
          $.evo = R.copy((R.bool(R.eq($.id, 21, true)) ? ($.evo_state ?? R.at(c.f.fcg_evo_load($.now), "state")) : null));
          R.child(R.slot($, "data"), "match").value = R.copy(c.f.fcg_new_match(R.at($.data, "deck"), $.id, $.now, $.hard, $.evo, R.at($.data, "turn_mode")));
          R.child(R.slot($, "data"), "last_reward").value = null;
          break _loop11;
        }
        case R.eq(_loop11Test, "play"): {

        }
        case R.eq(_loop11Test, "discard"): {

        }
        case R.eq(_loop11Test, "destroy"): {

        }
        case R.eq(_loop11Test, "surrender"): {

        }
        case R.eq(_loop11Test, "end_turn"): {
          if (R.bool(!R.bool($.in_room))) {
            throw c.create("InvalidArgumentException", ["⟪018634⟫"]);
          }
          R.alias(R.slot($, "m"), R.child(R.slot($, "data"), "match"));
          if (R.bool((R.bool((R.bool(!R.bool($.m)) || R.bool(!R.eq(R.at($.m, "result"), null, true)))) || R.bool(!R.eq((R.lookup($.input, "match", true) ?? ""), R.at($.m, "id"), true))))) {
            throw c.create("InvalidArgumentException", ["⟪018635⟫"]);
          }
          c.f.fcg_duel_action(R.slot($, "m"), 0, $.input, $.now);
          break _loop11;
        }
        case R.eq(_loop11Test, "buy"): {
          $.catalog = R.copy(c.f.fcg_catalog());
          $.id = R.copy((R.lookup($.input, "item", true) ?? null));
          if (R.bool(!R.bool(c.f.is_int($.id)))) {
            throw c.create("InvalidArgumentException", ["⟪018636⟫"]);
          }
          if (R.bool((R.bool(!R.bool((R.lookup($.catalog, $.id) != null))) || R.bool(!R.eq((R.lookup($.input, "price", true) ?? null), R.int(R.at(R.at($.catalog, $.id), "price_credits2")), true))))) {
            throw c.create("InvalidArgumentException", ["⟪018637⟫"]);
          }
          c.f.fcg_buy(R.slot($, "data"), R.slot($, "user"), (R.lookup($.catalog, $.id, true) ?? null), $.now, (R.lookup($.input, "count", true) ?? 1));
          break _loop11;
        }
        case R.eq(_loop11Test, "embers"): {
          $.kind = R.copy((R.lookup($.input, "kind", true) ?? ""));
          $.cost = R.copy((R.bool(R.eq($.kind, "upgraded", true)) ? 20 : (R.bool(R.eq($.kind, "rare", true)) ? 50 : 0)));
          if (R.bool((R.bool(!R.bool($.cost)) || R.bool((R.cmp(R.at($.data, "embers"), $.cost) < 0))))) {
            throw c.create("InvalidArgumentException", ["⟪018638⟫"]);
          }
          $.pool = R.copy(c.f.fcg_pack_pool(R.dict([$.kind, true])));
          R.modify(R.child(R.slot($, "data"), "embers"), "-", $.cost);
          R.child(R.slot($, "data"), "last_reward").value = R.copy(c.f.fcg_add_card(R.slot($, "data"), R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1))))));
          break _loop11;
        }
        default: {
          throw c.create("InvalidArgumentException", ["⟪018639⟫"]);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_request", function rule_fcg_request(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","now"]);
    $.lock = R.copy(c.f.roommng_acquire_create_lock());
    if (R.bool(R.eq($.lock, false, true))) {
      throw c.create("RuntimeException", ["⟪018640⟫"]);
    }
    try {
      return c.f.fcg_request_locked($.input, $.now);
    } finally {
      c.f.roommng_release_create_lock($.lock);
    }
    return null;
  });
  c.declare("fcg_request_locked", function rule_fcg_request_locked(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      $.action = R.copy((R.lookup($.input, "action", true) ?? "status"));
      _loop12: for (($.attempt = 0); R.bool(((R.cmp($.attempt, 3) < 0))); R.increment(R.slot($, "attempt"), 1, true)) {
        c.tick();
        $.result = R.copy($.db.query((R.str(("SELECT uid,username,password,credits2,nicksrev,nick,roomid,fcgdata,groupid,icon,gender FROM " + R.str($.gtablepre) + "users WHERE username=")) + R.str(c.f.fcg_sql($.cuser)))));
        $.old = R.copy($.db.fetch_array($.result));
        if (R.bool((R.bool(!R.bool($.old)) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.old, "password")), R.str($.cpass))))))) {
          throw c.create("InvalidArgumentException", ["⟪017793⟫"]);
        }
        if (R.bool((R.cmp(R.int(R.at($.old, "groupid")), 0) <= 0))) {
          throw c.create("InvalidArgumentException", ["⟪018641⟫"]);
        }
        $.user = R.copy($.old);
        $.data = R.copy(c.f.fcg_load_account(R.at($.old, "fcgdata")));
        $.previous = R.copy((R.lookup($.old, "fcgdata", true) ?? ""));
        $.evolution = null;
        $.room = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid=")) + R.str(R.int(R.at($.user, "roomid")))))));
        $.in_room = (R.bool($.room) && R.bool(R.eq(R.at($.room, "gruleset"), "FCG", true)));
        $.room_key = R.copy((R.bool($.in_room) ? c.f.fcg_room_key($.room) : ""));
        c.f.fcg_expire_temp(R.slot($, "data"), $.user, $.now, $.room_key);
        $.duplicate = false;
        if (R.bool(!R.eq($.action, "status", true))) {
          $.token = R.copy((R.lookup($.input, "token", true) ?? ""));
          if (R.bool((R.bool(!R.bool(c.f.is_string($.token))) || R.bool(!R.bool(c.f.preg_match("/^[a-zA-Z0-9-]{16,64}$/D", $.token)))))) {
            throw c.create("InvalidArgumentException", ["⟪018642⟫"]);
          }
          $.duplicate = R.copy(c.f.in_array($.token, R.at($.data, "recent"), true));
          if (R.bool((R.bool(!R.bool($.duplicate)) && R.bool((R.bool(!R.bool((R.lookup($.input, "rev") != null))) || R.bool(!R.eq(R.at($.input, "rev"), R.at($.data, "rev"), true))))))) {
            throw c.create("InvalidArgumentException", ["⟪018643⟫"]);
          }
        }
        $.social = R.copy(c.f.fcg_social_load(R.slot($, "data"), $.user, $.room, $.now));
        if (R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))) {
          c.f.fcg_advance(R.child(R.slot($, "data"), "match"), $.now);
        }
        $.won = (R.bool((R.bool((R.bool(R.at($.data, "match")) && R.bool(!R.bool(R.lookup(R.lookup($.data, "match", true), "draft"))))) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), "win", true)))) && R.bool(!R.bool(R.at(R.at($.data, "match"), "rewarded"))));
        c.f.fcg_settle(R.slot($, "data"), R.slot($, "user"), $.now, $.room_key, R.slot($, "evolution"));
        if (R.bool(!R.bool($.duplicate))) {
          if (R.bool(!R.bool(c.f.fcg_social_action(R.slot($, "social"), R.slot($, "data"), R.slot($, "user"), $.input, $.room, $.now)))) {
            c.f.fcg_action(R.slot($, "data"), R.slot($, "user"), $.input, $.now, $.in_room, (R.lookup($.evolution, "state", true) ?? null));
          }
          if (R.bool(!R.eq($.action, "status", true))) {
            R.child(R.child(R.slot($, "data"), "recent")).value = R.copy($.token);
            R.child(R.slot($, "data"), "recent").value = R.copy(c.f.array_slice(R.at($.data, "recent"), (-R.num(20))));
          }
        }
        c.f.fcg_settle(R.slot($, "data"), R.slot($, "user"), $.now, $.room_key, R.slot($, "evolution"));
        c.f.fcg_social_settle(R.slot($, "social"), R.slot($, "data"), R.slot($, "user"), $.room, $.now);
        if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.old, "fcgdata"), null, true)) || R.bool(R.eq(R.at($.old, "fcgdata"), "", true)))) || R.bool(!R.eq(c.f.fcg_json($.data), $.previous, true)))) || R.bool(!R.eq(R.at($.user, "nicksrev"), R.at($.old, "nicksrev"), true))))) {
          R.increment(R.child(R.slot($, "data"), "rev"), 1, true);
          if (R.bool(!R.bool(c.f.fcg_account_save($.old, $.user, $.data, $.evolution, $.now)))) {
            continue _loop12;
          }
        }
        c.f.fcg_social_save(R.slot($, "social"), $.data, $.user, $.room, $.now);
        if (R.bool((R.bool((R.bool(!R.bool($.duplicate)) && R.bool(c.f.in_array($.action, R.list(["deck", "deck_slot", "starter_claim"]), true)))) || R.bool((R.bool($.won) && R.bool((R.bool((R.lookup(R.lookup($.data, "match", true), "opponent_uid") != null)) || R.bool((R.cmp((R.lookup(R.lookup(c.f.fcg_opponents(), R.at(R.at($.data, "match"), "opponent"), true), "level", true) ?? 0), 4) >= 0))))))))) {
          c.f.fcg_publish_mirror($.data, $.user, $.room_key, $.now);
        }
        $.state = R.copy(c.f.fcg_public_state($.data, $.user, $.in_room, $.now));
        $.state = R.copy(c.f.fcg_social_public($.state, $.social, $.data, $.user, $.room, $.now));
        if (R.bool(R.at($.state, "match"))) {
          $.ruleset = R.copy((R.lookup($.room, "gruleset", true) ?? null));
          $.portraits = R.list([R.copy(c.f.fcg_player_avatar(R.at($.user, "icon"), R.at($.user, "gender"), $.ruleset)), null]);
          $.opponent_uid = R.copy((R.lookup(R.lookup($.state, "match", true), "opponent_uid", true) ?? null));
          if (R.bool(R.at($.social, "match"))) {
            $.side = R.copy(c.f.array_search(R.int(R.at($.user, "uid")), R.at(R.at($.social, "match"), "uids"), true));
            $.opponent_uid = R.copy(R.at(R.at(R.at($.social, "match"), "uids"), (R.num(1) - R.num($.side))));
          }
          if (R.bool($.opponent_uid)) {
            $.peer = R.copy($.db.fetch_array($.db.query((R.str(("SELECT icon,gender FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int($.opponent_uid))))));
            if (R.bool($.peer)) {
              R.child(R.slot($, "portraits"), 1).value = R.copy(c.f.fcg_player_avatar(R.at($.peer, "icon"), R.at($.peer, "gender"), $.ruleset));
            }
          }
          R.child(R.child(R.slot($, "state"), "match"), "portraits").value = R.copy($.portraits);
        }
        return $.state;
      }
      throw c.create("RuntimeException", ["⟪018644⟫"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_public_state", function rule_fcg_public_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","in_room","now"]);
    try {
      $.m = R.copy(R.at($.data, "match"));
      if (R.bool($.m)) {
        c.f.fcg_public_timers(R.slot($, "m"), 0);
        const _loop13Source = R.at($.m, "sides");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.i = _loop13Key;
          R.alias(R.slot($, "s"), R.slot(_loop13Source, _loop13Key));
          c.f.fcg_public_side(R.slot($, "s"), R.eq($.i, 1, true));
        }
        R.remove($, "s");
        R.remove($.m, "drop_pool");
        R.remove($.m, "ai_at");
        R.remove($.m, "telemetry");
      }
      $.n = R.copy(c.f.json_decode((R.lookup($.user, "nicksrev", true) ?? ""), true));
      return R.dict([
        "rev", R.copy(R.at($.data, "rev")),
        "collection", c.asObject(R.at($.data, "collection")),
        "available", c.asObject(c.f.fcg_collection($.data)),
        "temp_cards", c.asObject((R.lookup(R.lookup($.data, "temp_cards", true), "cards", true) ?? R.record())),
        "deck", R.copy(R.at($.data, "deck")),
        "turn_mode", R.copy(R.at($.data, "turn_mode")),
        "starter_claimed", R.copy(R.at($.data, "starter_claimed")),
        "owned_starters", R.copy(R.at($.data, "owned_starters")),
        "quiz_result", R.copy(R.at($.data, "quiz_result")),
        "deck_slots", R.copy(R.at($.data, "deck_slots")),
        "decks", R.copy(R.at($.data, "decks")),
        "active_deck", R.copy(R.at($.data, "active_deck")),
        "tutorial", R.copy(R.at($.data, "tutorial")),
        "embers", R.copy(R.at($.data, "embers")),
        "wins", c.asObject(R.at($.data, "wins")),
        "hard_wins", c.asObject((R.lookup($.data, "hard_wins", true) ?? R.record())),
        "played", R.copy(R.at($.data, "played")),
        "match", R.copy($.m),
        "run", R.copy(c.f.fcg_draft_public($.data)),
        "last_reward", R.copy(R.at($.data, "last_reward")),
        "purchases", c.asObject(R.at($.data, "purchases")),
        "credits", R.int(R.at($.user, "credits2")),
        "titles", R.copy((R.lookup($.n, "nicks", true) ?? R.record())),
        "in_room", R.bool($.in_room),
        "now", R.copy($.now),
        "pvp_wins", R.copy((R.lookup($.data, "pvp_wins", true) ?? 0)),
        "temp_expired", R.copy((R.lookup($.data, "temp_expired", true) ?? false))
      ]);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_public_side", function rule_fcg_public_side(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s","enemy"], [0]);
    try {
      R.child(R.slot($, "s"), "deck_count").value = R.copy(c.f.count(R.at($.s, "deck")));
      R.remove($.s, "deck");
      if (R.bool($.enemy)) {
        R.child(R.slot($, "s"), "hand_count").value = R.copy(c.f.count(R.at($.s, "hand")));
        R.remove($.s, "hand");
        R.remove($.s, "free");
        R.remove($.s, "surge");
        if (R.bool(R.eq((R.lookup(R.lookup($.s, "field", true), "kind", true) ?? ""), "trap", true))) {
          R.child(R.slot($, "s"), "field").value = R.dict(["kind", "trap", "hidden", true]);
        }
      } else {
        R.child(R.slot($, "s"), "costs").value = R.record();
        const _loop14Source = R.at($.s, "hand");
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.slot = _loop14Key;
          $.id = R.copy(_loop14Source[_loop14Key]);
          R.child(R.child(R.slot($, "s"), "costs"), $.slot).value = R.copy(c.f.fcg_card_cost($.s, $.slot));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_color_starter_decks", function rule_fcg_color_starter_decks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "W", R.dict([
        "key", "W",
        "color", "W",
        "name", "⟪018645⟫",
        "style_tag", "⟪018646⟫",
        "image", "img/fcg/starters/starter_w.png",
        "ruby_comment", "⟪018647⟫",
        "snow_comment", "⟪018648⟫",
        "cards", R.list([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 26, 26, 26, 26, 80, 80, 80, 144, 144, 144, 224, 224, 224, 224, 96, 96, 184, 184, 145, 28])
      ]),
      "R", R.dict([
        "key", "R",
        "color", "R",
        "name", "⟪018649⟫",
        "style_tag", "⟪018650⟫",
        "image", "img/fcg/starters/starter_r.png",
        "ruby_comment", "⟪018651⟫",
        "snow_comment", "⟪018652⟫",
        "cards", R.list([4, 4, 4, 4, 5, 5, 6, 6, 7, 7, 152, 152, 152, 152, 222, 222, 222, 222, 70, 70, 70, 62, 62, 62, 78, 78, 32, 32, 153, 34])
      ]),
      "Y", R.dict([
        "key", "Y",
        "color", "Y",
        "name", "⟪018653⟫",
        "style_tag", "⟪018654⟫",
        "image", "img/fcg/starters/starter_y.png",
        "ruby_comment", "⟪018655⟫",
        "snow_comment", "⟪018656⟫",
        "cards", R.list([8, 8, 8, 8, 9, 9, 10, 10, 11, 11, 102, 102, 102, 102, 168, 168, 168, 168, 122, 122, 122, 220, 220, 220, 220, 136, 136, 126, 103, 40])
      ]),
      "G", R.dict([
        "key", "G",
        "color", "G",
        "name", "⟪018657⟫",
        "style_tag", "⟪018658⟫",
        "image", "img/fcg/starters/starter_g.png",
        "ruby_comment", "⟪018659⟫",
        "snow_comment", "⟪018660⟫",
        "cards", R.list([12, 12, 12, 12, 13, 13, 14, 14, 15, 15, 180, 180, 180, 180, 216, 216, 74, 74, 110, 110, 110, 134, 134, 196, 196, 56, 56, 44, 181, 46])
      ]),
      "B", R.dict([
        "key", "B",
        "color", "B",
        "name", "⟪018661⟫",
        "style_tag", "⟪018662⟫",
        "image", "img/fcg/starters/starter_b.png",
        "ruby_comment", "⟪018663⟫",
        "snow_comment", "⟪018664⟫",
        "cards", R.list([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 210, 210, 210, 210, 210, 50, 50, 50, 58, 58, 130, 130, 98, 98, 190, 190, 176, 88, 99, 52])
      ]),
      "ORIG", R.dict([
        "key", "ORIG",
        "color", "ALL",
        "name", "⟪018665⟫",
        "style_tag", "⟪018666⟫",
        "image", "img/fcg/starters/starter_orig.png",
        "ruby_comment", "⟪018667⟫",
        "snow_comment", "⟪018668⟫",
        "cards", R.copy(c.f.fcg_starter_deck())
      ])
    ]);
    return null;
  });
  c.declare("fcg_quiz_definitions", function rule_fcg_quiz_definitions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "intro", R.dict(["ruby", "⟪018669⟫", "snow", "⟪018670⟫"]),
      "color_lore", R.dict(["W", "⟪018671⟫", "R", "⟪018672⟫", "Y", "⟪018673⟫", "G", "⟪018674⟫", "B", "⟪018675⟫"]),
      "questions", R.list([
        R.dict([
          "id", "q1",
          "title", "⟪018676⟫",
          "prompt", "⟪018677⟫",
          "image", "img/fcg/quiz/q1.png",
          "options", R.list([
            R.dict(["color", "W", "text", "⟪018678⟫"]),
            R.dict(["color", "R", "text", "⟪018679⟫"]),
            R.dict(["color", "Y", "text", "⟪018680⟫"]),
            R.dict(["color", "G", "text", "⟪018681⟫"]),
            R.dict(["color", "B", "text", "⟪018682⟫"])
          ])
        ]),
        R.dict([
          "id", "q2",
          "title", "⟪018683⟫",
          "prompt", "⟪018684⟫",
          "image", "img/fcg/quiz/q2.png",
          "options", R.list([
            R.dict(["color", "W", "text", "⟪018685⟫"]),
            R.dict(["color", "R", "text", "⟪018686⟫"]),
            R.dict(["color", "Y", "text", "⟪018687⟫"]),
            R.dict(["color", "G", "text", "⟪018688⟫"]),
            R.dict(["color", "B", "text", "⟪018689⟫"])
          ])
        ]),
        R.dict([
          "id", "q3",
          "title", "⟪018690⟫",
          "prompt", "⟪018691⟫",
          "image", "img/fcg/quiz/q3.png",
          "options", R.list([
            R.dict(["color", "W", "text", "⟪018692⟫"]),
            R.dict(["color", "R", "text", "⟪018693⟫"]),
            R.dict(["color", "Y", "text", "⟪018694⟫"]),
            R.dict(["color", "G", "text", "⟪018695⟫"]),
            R.dict(["color", "B", "text", "⟪018696⟫"])
          ])
        ]),
        R.dict([
          "id", "q4",
          "title", "⟪018697⟫",
          "prompt", "⟪018698⟫",
          "image", "img/fcg/quiz/q4.png",
          "options", R.list([
            R.dict(["color", "W", "text", "⟪018699⟫"]),
            R.dict(["color", "R", "text", "⟪018700⟫"]),
            R.dict(["color", "Y", "text", "⟪018701⟫"]),
            R.dict(["color", "G", "text", "⟪018702⟫"]),
            R.dict(["color", "B", "text", "⟪018703⟫"])
          ])
        ]),
        R.dict([
          "id", "q5",
          "title", "⟪018704⟫",
          "prompt", "⟪018705⟫",
          "image", "img/fcg/quiz/q5.png",
          "options", R.list([
            R.dict(["color", "W", "text", "⟪018706⟫"]),
            R.dict(["color", "R", "text", "⟪018707⟫"]),
            R.dict(["color", "Y", "text", "⟪018708⟫"]),
            R.dict(["color", "G", "text", "⟪018709⟫"]),
            R.dict(["color", "B", "text", "⟪018710⟫"])
          ])
        ])
      ])
    ]);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/engine.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/social.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/draft.php")), $, true, true);
  c.f.define("FCG_MAX_DECK_SLOTS", 10);
  c.f.define("FCG_STARTER_DECK_PRICE", 100);
  return 1;
}
