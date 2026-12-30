// BUFFALO · include/talent.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("talent_enabled", function rule_talent_enabled(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "club_skills"), R.slot(c.globals, "club_skills"));
      return (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool((R.bool(!R.bool(($.club_skills != null))) || R.bool(!R.eq($.club_skills, 0)))));
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_bonus", function rule_talent_bonus(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","key"]);
    if (R.bool((R.bool(!R.bool(c.f.talent_enabled())) || R.bool(!R.bool(!R.bool(R.lookup($.data, "type"))))))) {
      return 0;
    }
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
    return c.f.max(0, R.int((R.lookup(R.lookup($.para, "talent_bonus", true), $.key, true) ?? 0)));
    return null;
  });
  c.declare("talent_catalog", function rule_talent_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "trees"), c.localStatic("talent_catalog", "trees", () => null));
      if (R.bool(R.eq($.trees, null, true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/talent_1.php")), $, false, false);
        $.trees = R.copy($.talent_trees);
      }
      return $.trees;
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_ensure_storage", function rule_talent_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("talent_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.check = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'talentdata'"), "SILENT"));
      if (R.bool(!R.bool($.check))) {
        throw c.create("RuntimeException", ["⟪024706⟫"]);
      }
      if (R.bool($.db.num_rows($.check))) {
        $.ready = true;
        return null;
      }
      $.lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.lock, false, true))) {
        throw c.create("RuntimeException", ["⟪024707⟫"]);
      }
      try {
        $.check = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'talentdata'"), "SILENT"));
        if (R.bool((R.bool(!R.bool($.check)) || R.bool((R.bool(!R.bool($.db.num_rows($.check))) && R.bool(!R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD talentdata TEXT NULL"), "SILENT")))))))) {
          throw c.create("RuntimeException", ["⟪024708⟫"]);
        }
        $.ready = true;
      } finally {
        c.f.roommng_release_create_lock($.lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_load", function rule_talent_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw"]);
    $.empty = R.dict(["earned_points", 0, "bought_points", 0, "alloc", R.record(), "unlocked_titles", R.record(), "unlocked_skills", R.record(), "unlocked_races", R.list([0]), "resets", 0]);
    if (R.bool((R.bool(R.eq($.raw, "", true)) || R.bool(R.eq($.raw, null, true))))) {
      return $.empty;
    }
    $.data = R.copy((R.bool(c.f.is_array($.raw)) ? $.raw : c.f.json_decode($.raw, true)));
    if (R.bool(!R.bool(c.f.is_array($.data)))) {
      throw c.create("RuntimeException", ["⟪024709⟫"]);
    }
    R.modify(R.slot($, "data"), "+", $.empty);
    const _loop1Source = R.list(["earned_points", "bought_points", "resets"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool(!R.bool(c.f.is_numeric(R.at($.data, $.key)))) || R.bool((R.cmp(R.at($.data, $.key), 0) < 0))))) {
        throw c.create("RuntimeException", ["⟪024710⟫"]);
      }
    }
    const _loop2Source = R.list(["alloc", "unlocked_titles", "unlocked_skills", "unlocked_races"]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.key = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.bool(c.f.is_array(R.at($.data, $.key))))) {
        throw c.create("RuntimeException", ["⟪024711⟫"]);
      }
    }
    return $.data;
    return null;
  });
  c.declare("talent_sync_earned", function rule_talent_sync_earned(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","achrev"], [0]);
    try {
      $.achrev = R.copy((R.bool(c.f.is_array($.achrev)) ? $.achrev : c.f.json_decode(R.str($.achrev), true)));
      R.child(R.slot($, "data"), "earned_points").value = 0;
      _loop3: for (($.id = 630); R.bool(((R.cmp($.id, 657) <= 0))); R.increment(R.slot($, "id"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.achrev, $.id, true), "l"))))) {
          R.increment(R.child(R.slot($, "data"), "earned_points"), 1, true);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_cost", function rule_talent_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.trees = R.copy(c.f.talent_catalog());
    $.used = 0;
    const _loop4Source = R.at($.data, "alloc");
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.tree = _loop4Key;
      $.nodes = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool((R.lookup($.trees, $.tree) != null)) && R.bool(c.f.is_array($.nodes))))) {
        const _loop5Source = c.f.array_unique($.nodes);
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.node = R.copy(_loop5Source[_loop5Key]);
          if (R.bool((R.lookup(R.lookup(R.lookup($.trees, $.tree, true), "nodes", true), $.node) != null))) {
            R.modify(R.slot($, "used"), "+", R.at(R.at(R.at(R.at($.trees, $.tree), "nodes"), $.node), "cost"));
          }
        }
      }
    }
    return $.used;
    return null;
  });
  c.declare("talent_cap", function rule_talent_cap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.total = 0;
    const _loop6Source = c.f.talent_catalog();
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.tree = R.copy(_loop6Source[_loop6Key]);
      const _loop7Source = R.at($.tree, "nodes");
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.node = R.copy(_loop7Source[_loop7Key]);
        R.modify(R.slot($, "total"), "+", R.at($.node, "cost"));
      }
    }
    return R.int(c.f.floor(R.arithmetic($.total, "/", 2)));
    return null;
  });
  c.declare("talent_price", function rule_talent_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","reset"]);
    if (_args.length <= 1) $.reset = false;
    try {
      R.alias(R.slot($, "talent_point_prices"), R.slot(c.globals, "talent_point_prices"));
      R.alias(R.slot($, "talent_price_step"), R.slot(c.globals, "talent_price_step"));
      R.alias(R.slot($, "talent_reset_prices"), R.slot(c.globals, "talent_reset_prices"));
      $.prices = R.copy((R.bool($.reset) ? ($.talent_reset_prices ?? R.list([100, 300, 600, 1000])) : ($.talent_point_prices ?? R.list([100, 200, 400, 800, 1200]))));
      $.index = R.copy((R.bool($.reset) ? R.int(R.at($.data, "resets")) : R.int(c.f.floor(R.arithmetic(R.at($.data, "bought_points"), "/", c.f.max(1, R.int(($.talent_price_step ?? 10))))))));
      return c.f.max(0, R.int(R.at($.prices, c.f.min((R.num(c.f.count($.prices)) - R.num(1)), $.index))));
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_change", function rule_talent_change(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","action","tree","node"], [0]);
    if (_args.length <= 2) $.tree = "";
    if (_args.length <= 3) $.node = (-R.num(1));
    try {
      if (R.bool(R.eq($.action, "buy", true))) {
        if (R.bool((R.cmp(R.add(R.at($.data, "earned_points"), R.at($.data, "bought_points")), c.f.talent_cap()) >= 0))) {
          throw c.create("InvalidArgumentException", ["⟪024712⟫"]);
        }
        $.cost = R.copy(c.f.talent_price($.data));
        R.increment(R.child(R.slot($, "data"), "bought_points"), 1, true);
        return $.cost;
      }
      if (R.bool(R.eq($.action, "reset", true))) {
        if (R.bool(!R.bool(c.f.talent_cost($.data)))) {
          throw c.create("InvalidArgumentException", ["⟪024713⟫"]);
        }
        $.cost = R.copy(c.f.talent_price($.data, true));
        R.child(R.slot($, "data"), "alloc").value = R.record();
        R.increment(R.child(R.slot($, "data"), "resets"), 1, true);
        return $.cost;
      }
      $.trees = R.copy(c.f.talent_catalog());
      if (R.bool((R.bool((R.bool(!R.eq($.action, "learn", true)) || R.bool(!R.bool(c.f.is_string($.tree))))) || R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.trees, $.tree, true), "nodes", true), $.node) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪024714⟫"]);
      }
      $.learned = R.copy((R.lookup(R.lookup($.data, "alloc", true), $.tree, true) ?? R.record()));
      if (R.bool(c.f.in_array($.node, $.learned, true))) {
        throw c.create("InvalidArgumentException", ["⟪024715⟫"]);
      }
      if (R.bool((R.bool((R.cmp($.node, 0) > 0)) && R.bool(!R.bool(c.f.in_array((R.num($.node) - R.num(1)), $.learned, true)))))) {
        throw c.create("InvalidArgumentException", ["⟪024716⟫"]);
      }
      $.def = R.copy(R.at(R.at(R.at($.trees, $.tree), "nodes"), $.node));
      if (R.bool((R.cmp(R.add(c.f.talent_cost($.data), R.at($.def, "cost")), c.f.min(c.f.talent_cap(), R.add(R.at($.data, "earned_points"), R.at($.data, "bought_points")))) > 0))) {
        throw c.create("InvalidArgumentException", ["⟪024717⟫"]);
      }
      R.child(R.child(R.child(R.slot($, "data"), "alloc"), $.tree)).value = R.copy($.node);
      if (R.bool(R.eq(R.at($.def, "kind"), "title", true))) {
        R.child(R.child(R.slot($, "data"), "unlocked_titles")).value = R.copy(R.at(R.at($.trees, $.tree), "title_id"));
      }
      if (R.bool(R.eq(R.at($.def, "kind"), "skill", true))) {
        R.child(R.child(R.slot($, "data"), "unlocked_skills"), $.tree).value = R.copy(c.f.array_values(c.f.array_unique(c.f.array_merge((R.lookup(R.lookup($.data, "unlocked_skills", true), $.tree, true) ?? R.record()), R.at($.def, "value")))));
      }
      if (R.bool(R.eq(R.at($.def, "kind"), "race", true))) {
        R.child(R.child(R.slot($, "data"), "unlocked_races")).value = R.copy(R.at($.def, "value"));
      }
      R.child(R.slot($, "data"), "unlocked_titles").value = R.copy(c.f.array_values(c.f.array_unique(R.at($.data, "unlocked_titles"))));
      R.child(R.slot($, "data"), "unlocked_races").value = R.copy(c.f.array_values(c.f.array_unique(R.at($.data, "unlocked_races"))));
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_current_user", function rule_talent_current_user(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","password"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.user = R.copy($.db.fetch_array($.db.query((R.str(("SELECT uid,username,password,groupid,credits2,talentdata,achrev,nicksrev FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int($.uid))))));
      if (R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool((R.cmp(R.int(R.at($.user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.user, "password")), R.str($.password))))))) {
        throw c.create("InvalidArgumentException", ["⟪024341⟫"]);
      }
      return $.user;
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_save_action", function rule_talent_save_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","password","input"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "base") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "base"))))))) {
        throw c.create("InvalidArgumentException", ["⟪024718⟫"]);
      }
      c.f.talent_ensure_storage();
      $.lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.lock, false, true))) {
        throw c.create("RuntimeException", ["⟪024719⟫"]);
      }
      try {
        $.user = R.copy(c.f.talent_current_user($.uid, $.password));
        $.raw = R.str((R.lookup($.user, "talentdata", true) ?? ""));
        if (R.bool(!R.bool(c.f.hash_equals(c.f.hash("sha256", $.raw), R.at($.input, "base"))))) {
          throw c.create("InvalidArgumentException", ["⟪024720⟫"]);
        }
        $.data = R.copy(c.f.talent_load($.raw));
        c.f.talent_sync_earned(R.slot($, "data"), R.at($.user, "achrev"));
        $.action = R.copy((R.lookup($.input, "talent_action", true) ?? ""));
        if (R.bool(R.eq($.action, "reset", true))) {
          $.alive = R.copy($.db.query((R.str((R.str(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0 AND name=X'")) + R.str(c.f.bin2hex(R.at($.user, "username"))))) + R.str("' LIMIT 1"))));
          if (R.bool($.db.num_rows($.alive))) {
            throw c.create("InvalidArgumentException", ["⟪024721⟫"]);
          }
        }
        $.node = R.copy((R.bool((R.bool((R.bool((R.lookup($.input, "node") != null)) && R.bool(c.f.is_scalar(R.at($.input, "node"))))) && R.bool(c.f.preg_match("/\\A[0-5]\\z/", R.str(R.at($.input, "node")))))) ? R.int(R.at($.input, "node")) : (-R.num(1))));
        $.cost = R.copy(c.f.talent_change(R.slot($, "data"), $.action, (R.lookup($.input, "tree", true) ?? ""), $.node));
        if (R.bool((R.cmp(R.int(R.at($.user, "credits2")), $.cost) < 0))) {
          throw c.create("InvalidArgumentException", ["⟪024722⟫"]);
        }
        $.nicks = R.copy((R.bool(c.f.is_array(R.at($.user, "nicksrev"))) ? R.at($.user, "nicksrev") : c.f.json_decode(R.str(R.at($.user, "nicksrev")), true)));
        if (R.bool(!R.bool(c.f.is_array($.nicks)))) {
          $.nicks = R.dict(["nicks", R.list([0])]);
        }
        R.child(R.slot($, "nicks"), "nicks").value = R.copy(c.f.array_values(c.f.array_unique(c.f.array_merge((R.lookup($.nicks, "nicks", true) ?? R.list([0])), R.at($.data, "unlocked_titles")))));
        $.encoded = R.copy(c.f.json_encode($.data, c.constant("JSON_UNESCAPED_UNICODE")));
        $.encoded_titles = R.copy(c.f.json_encode($.nicks, c.constant("JSON_UNESCAPED_UNICODE")));
        $.sql = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET talentdata=X'")) + R.str(c.f.bin2hex($.encoded)))) + R.str("',nicksrev=X'"))) + R.str(c.f.bin2hex($.encoded_titles)))) + R.str("',credits2=credits2-"))) + R.str($.cost))) + R.str(" WHERE uid="))) + R.str(R.int($.uid)))) + R.str(" AND password=X'"))) + R.str(c.f.bin2hex($.password)))) + R.str("' AND groupid>0 AND credits2>="))) + R.str($.cost))) + R.str(" AND BINARY COALESCE(talentdata,'')=X'"))) + R.str(c.f.bin2hex($.raw)))) + R.str("' AND BINARY COALESCE(nicksrev,'')=X'"))) + R.str(c.f.bin2hex(R.str(R.at($.user, "nicksrev")))))) + R.str("'"));
        if (R.bool(!R.bool($.db.query($.sql, "SILENT")))) {
          throw c.create("RuntimeException", ["⟪024723⟫"]);
        }
        if (R.bool(!R.eq($.db.affected_rows(), 1, true))) {
          throw c.create("InvalidArgumentException", ["⟪024724⟫"]);
        }
        return (R.str("⟪024725⟫") + R.str((R.bool($.cost) ? (R.str((R.str("⟪000600⟫ ") + R.str($.cost))) + R.str(" ⟪017386⟫")) : "")));
      } finally {
        c.f.roommng_release_create_lock($.lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_entry", function rule_talent_entry(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","account","race"], [0]);
    try {
      if (R.bool(!R.bool(c.f.talent_enabled()))) {
        return null;
      }
      $.talent = R.copy(c.f.talent_load((R.lookup($.account, "talentdata", true) ?? "")));
      if (R.bool(!R.bool(c.f.in_array($.race, R.at($.talent, "unlocked_races"), true)))) {
        throw c.create("InvalidArgumentException", ["⟪024726⟫"]);
      }
      R.child(R.slot($, "data"), "race").value = R.copy($.race);
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
      $.bonus = R.record();
      const _loop8Source = c.f.talent_catalog();
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.id = _loop8Key;
        $.tree = R.copy(_loop8Source[_loop8Key]);
        const _loop9Source = (R.lookup(R.lookup($.talent, "alloc", true), $.id, true) ?? R.record());
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.number = R.copy(_loop9Source[_loop9Key]);
          $.node = R.copy((R.lookup(R.lookup($.tree, "nodes", true), $.number, true) ?? R.record()));
          if (R.bool(R.eq((R.lookup($.node, "kind", true) ?? ""), "bonus", true))) {
            const _loop10Source = R.at($.node, "value");
            _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
              c.tick();
              $.key = _loop10Key;
              $.amount = R.copy(_loop10Source[_loop10Key]);
              R.child(R.slot($, "bonus"), $.key).value = R.add((R.lookup($.bonus, $.key, true) ?? 0), $.amount);
            }
          }
        }
        if (R.bool((R.bool(R.eq(R.int(R.at($.data, "nick")), R.at($.tree, "title_id"), true)) && R.bool(c.f.in_array(R.at($.tree, "title_id"), R.at($.talent, "unlocked_titles"), true))))) {
          const _loop11Source = (R.lookup(R.lookup($.talent, "unlocked_skills", true), $.id, true) ?? R.record());
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.skill = R.copy(_loop11Source[_loop11Key]);
            R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skill")).value = R.copy($.skill);
            R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "talent_skills"), $.skill).value = 1;
          }
          R.child(R.child(R.slot($, "data"), "clbpara"), "talent_tree").value = R.copy($.id);
        }
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "skill").value = R.copy(c.f.array_values(c.f.array_unique((R.lookup(R.lookup($.data, "clbpara", true), "skill", true) ?? R.record()))));
      R.child(R.child(R.slot($, "data"), "clbpara"), "talent_bonus").value = R.copy($.bonus);
      const _loop12Source = R.list(["mhp", "msp", "wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.stat = R.copy(_loop12Source[_loop12Key]);
        if (R.bool((R.lookup($.bonus, $.stat) != null))) {
          R.child(R.slot($, "data"), $.stat).value = R.add((R.lookup($.data, $.stat, true) ?? 0), R.at($.bonus, $.stat));
        }
      }
      R.child(R.slot($, "data"), "hp").value = R.copy(c.f.min(R.at($.data, "mhp"), R.add(R.at($.data, "hp"), (R.lookup($.bonus, "mhp", true) ?? 0))));
      R.child(R.slot($, "data"), "sp").value = R.copy(c.f.min(R.at($.data, "msp"), R.add(R.at($.data, "sp"), (R.lookup($.bonus, "msp", true) ?? 0))));
      const _loop13Source = R.dict(["supply_food", "HH", "supply_drink", "HS"]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.key = _loop13Key;
        $.kind = R.copy(_loop13Source[_loop13Key]);
        $.amount = R.int((R.lookup($.bonus, $.key, true) ?? 0));
        if (R.bool((R.cmp($.amount, 0) <= 0))) {
          continue _loop13;
        }
        $.found = false;
        _loop14: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(R.eq((R.lookup($.data, (R.str("itmk") + R.str($.i)), true) ?? ""), $.kind, true)) && R.bool(!R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i))))))))) {
            if (R.bool(!R.eq(R.at($.data, (R.str("itms") + R.str($.i))), R.at(c.globals, "nosta"), true))) {
              R.modify(R.child(R.slot($, "data"), (R.str("itms") + R.str($.i))), "+", $.amount);
            }
            $.found = true;
            break _loop14;
          }
        }
        if (R.bool(!R.bool($.found))) {
          c.f.ending_routes_give(R.slot($, "data"), R.dict([
            "itm", R.copy((R.bool(R.eq($.kind, "HH", true)) ? "⟦i00947⟧" : "⟦i01930⟧")),
            "itmk", R.copy($.kind),
            "itme", R.copy((R.bool(R.eq($.kind, "HH", true)) ? 120 : 140)),
            "itms", R.copy($.amount)
          ]));
        }
      }
      if (R.bool(R.eq($.race, 2, true))) {
        $.elements = R.list(["⟦m00011⟧", "⟦m00012⟧", "⟦m00013⟧", "⟦m00014⟧", "⟦m00015⟧"]);
        R.child(R.slot($, "data"), "arb").value = (R.str("⟦m00010⟧") + R.str(R.at($.elements, c.f.array_rand($.elements))));
        R.child(R.slot($, "data"), "arbk").value = "DB";
        R.child(R.slot($, "data"), "arbe").value = 50;
        R.child(R.slot($, "data"), "arbs").value = "∞";
        R.child(R.slot($, "data"), "arbsk").value = "";
        R.child(R.slot($, "data"), "arbpara").value = "";
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("talent_rest_required", function rule_talent_rest_required(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","seconds"]);
    if (R.bool(!R.bool(c.f.talent_enabled()))) {
      return $.seconds;
    }
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
    return c.f.max(1, R.int(c.f.ceil((R.num($.seconds) * R.num((R.num(1) - R.num(c.f.min(0.5, R.arithmetic(c.f.max(0, R.int((R.lookup(R.lookup($.para, "talent_bonus", true), "rest_time", true) ?? 0))), "/", 100)))))))));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
