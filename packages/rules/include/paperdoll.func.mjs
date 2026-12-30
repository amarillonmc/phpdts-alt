// BUFFALO · include/paperdoll.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("paperdoll_json", function rule_paperdoll_json(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.json_encode($.value, R.arithmetic(R.arithmetic(R.arithmetic(R.arithmetic(R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_UNESCAPED_SLASHES")), "|", c.constant("JSON_HEX_TAG")), "|", c.constant("JSON_HEX_AMP")), "|", c.constant("JSON_HEX_APOS")), "|", c.constant("JSON_HEX_QUOT")), "|", c.constant("JSON_THROW_ON_ERROR")));
    return null;
  });
  c.declare("paperdoll_catalog", function rule_paperdoll_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "catalog"), c.localStatic("paperdoll_catalog", "catalog", () => null));
      if (R.bool(R.eq($.catalog, null, true))) {
        $.raw = R.copy(c.f.file_get_contents((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/paperdoll/catalog.json"))));
        $.catalog = R.copy(c.f.json_decode($.raw, true));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.catalog))) || R.bool(!R.bool((R.lookup($.catalog, "default") != null && R.lookup($.catalog, "unit_price") != null))))) || R.bool(!R.bool(c.f.is_int(R.at($.catalog, "unit_price")))))) || R.bool((R.cmp(R.at($.catalog, "unit_price"), 0) < 0))))) {
          throw c.create("RuntimeException", ["⟪024566⟫"]);
        }
      }
      return $.catalog;
      return null;
    } finally { R.release($); }
  });
  c.declare("paperdoll_normalize_appearance", function rule_paperdoll_normalize_appearance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input","catalog"]);
    if (_args.length <= 1) $.catalog = null;
    if (R.bool(R.eq($.catalog, null, true))) {
      $.catalog = R.copy(c.f.paperdoll_catalog());
    }
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "classic") != null))))) || R.bool(!R.bool(c.f.is_bool(R.at($.input, "classic"))))))) {
      throw c.create("InvalidArgumentException", ["⟪024567⟫"]);
    }
    $.indexes = R.record();
    const _loop1Source = R.list(["hair", "top", "bottom", "accessories"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.category = R.copy(_loop1Source[_loop1Key]);
      R.child(R.slot($, "indexes"), $.category).value = R.record();
      const _loop2Source = R.at($.catalog, $.category);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.part = R.copy(_loop2Source[_loop2Key]);
        R.child(R.child(R.slot($, "indexes"), $.category), R.at($.part, "id")).value = R.copy($.part);
      }
    }
    $.state = R.dict(["classic", R.copy(R.at($.input, "classic"))]);
    const _loop3Source = R.list(["hair", "top", "bottom"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.category = R.copy(_loop3Source[_loop3Key]);
      $.part = R.copy((R.lookup($.input, $.category, true) ?? null));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.part))) || R.bool(!R.bool((R.lookup($.part, "id") != null && R.lookup($.part, "color") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.part, "id")))))) || R.bool(!R.bool((R.lookup(R.lookup($.indexes, $.category, true), R.at($.part, "id")) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪024568⟫"]);
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string(R.at($.part, "color")))) || R.bool(!R.bool(c.f.preg_match("/\\A#[0-9a-fA-F]{6}\\z/", R.at($.part, "color"))))))) {
        throw c.create("InvalidArgumentException", ["⟪024569⟫"]);
      }
      R.child(R.slot($, "state"), $.category).value = R.dict(["id", R.copy(R.at($.part, "id")), "color", R.copy(c.f.strtolower(R.at($.part, "color")))]);
    }
    if (R.bool((R.bool((R.bool((R.bool(!R.bool((R.lookup($.input, "accessories") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.input, "accessories")))))) || R.bool(!R.eq(c.f.array_values(R.at($.input, "accessories")), R.at($.input, "accessories"), true)))) || R.bool((R.cmp(c.f.count(R.at($.input, "accessories")), c.f.count(R.at($.indexes, "accessories"))) > 0))))) {
      throw c.create("InvalidArgumentException", ["⟪024570⟫"]);
    }
    $.accessories = R.record();
    const _loop4Source = R.at($.input, "accessories");
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.part = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.part))) || R.bool(!R.bool((R.lookup($.part, "id") != null && R.lookup($.part, "color") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.part, "id")))))) || R.bool(!R.bool((R.lookup(R.lookup($.indexes, "accessories", true), R.at($.part, "id")) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪024571⟫"]);
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string(R.at($.part, "color")))) || R.bool(!R.bool(c.f.preg_match("/\\A#[0-9a-fA-F]{6}\\z/", R.at($.part, "color"))))))) {
        throw c.create("InvalidArgumentException", ["⟪024572⟫"]);
      }
      $.slot = R.copy(R.at(R.at(R.at($.indexes, "accessories"), R.at($.part, "id")), "slot"));
      if (R.bool((R.lookup($.accessories, $.slot) != null))) {
        throw c.create("InvalidArgumentException", ["⟪024573⟫"]);
      }
      R.child(R.slot($, "accessories"), $.slot).value = R.dict(["id", R.copy(R.at($.part, "id")), "color", R.copy(c.f.strtolower(R.at($.part, "color")))]);
    }
    c.f.ksort(R.slot($, "accessories"));
    R.child(R.slot($, "state"), "accessories").value = R.copy(c.f.array_values($.accessories));
    return $.state;
    return null;
  });
  c.declare("paperdoll_default", function rule_paperdoll_default(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["catalog"]);
    if (_args.length <= 0) $.catalog = null;
    if (R.bool(R.eq($.catalog, null, true))) {
      $.catalog = R.copy(c.f.paperdoll_catalog());
    }
    $.state = R.copy(c.f.paperdoll_normalize_appearance(R.add(R.dict(["classic", false]), R.at($.catalog, "default")), $.catalog));
    return R.add(R.dict(["free_used", false, "revision", 0]), $.state);
    return null;
  });
  c.declare("paperdoll_load", function rule_paperdoll_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw","catalog"]);
    if (_args.length <= 1) $.catalog = null;
    if (R.bool(R.eq($.catalog, null, true))) {
      $.catalog = R.copy(c.f.paperdoll_catalog());
    }
    if (R.bool((R.bool(R.eq($.raw, null, true)) || R.bool(R.eq($.raw, "", true))))) {
      return c.f.paperdoll_default($.catalog);
    }
    if (R.bool((R.bool(!R.bool(c.f.is_string($.raw))) || R.bool((R.cmp(c.f.strlen($.raw), 8192) > 0))))) {
      throw c.create("RuntimeException", ["⟪024574⟫"]);
    }
    $.state = R.copy(c.f.json_decode($.raw, true));
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.state))) || R.bool(!R.bool((R.lookup($.state, "free_used") != null))))) || R.bool(!R.bool(c.f.is_bool(R.at($.state, "free_used"))))))) {
      throw c.create("RuntimeException", ["⟪024574⟫"]);
    }
    $.revision = R.copy((R.lookup($.state, "revision", true) ?? 0));
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.revision))) || R.bool((R.cmp($.revision, 0) < 0)))) || R.bool((R.cmp($.revision, c.constant("PHP_INT_MAX")) >= 0))))) {
      throw c.create("RuntimeException", ["⟪024574⟫"]);
    }
    try {
      $.normalized = R.copy(c.f.paperdoll_normalize_appearance($.state, $.catalog));
      $.out = R.add(R.dict(["free_used", R.copy(R.at($.state, "free_used")), "revision", R.copy($.revision)]), $.normalized);
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "unlocked")))) && R.bool(c.f.is_array(R.at($.state, "unlocked")))))) {
        $.valid_unlocked = R.record();
        const _loop5Source = R.at($.state, "unlocked");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.uid_part = R.copy(_loop5Source[_loop5Key]);
          if (R.bool((R.bool(c.f.is_string($.uid_part)) && R.bool(c.f.preg_match("/\\A[a-z0-9_]{2,32}\\z/", $.uid_part))))) {
            R.child(R.slot($, "valid_unlocked")).value = R.copy($.uid_part);
          }
        }
        if (R.bool($.valid_unlocked)) {
          R.child(R.slot($, "out"), "unlocked").value = R.copy(c.f.array_values(c.f.array_unique($.valid_unlocked)));
        }
      }
      return $.out;
    } catch (_error) {
      if (c.catches(_error, "InvalidArgumentException")) {
        $.e = _error;
        throw c.create("RuntimeException", ["⟪024574⟫"]);
      } else throw _error;
    }
    return null;
  });
  c.declare("paperdoll_display_state", function rule_paperdoll_display_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw"]);
    $.catalog = R.copy(c.f.paperdoll_catalog());
    try {
      $.state = R.copy(c.f.paperdoll_load($.raw, $.catalog));
      R.remove($.state, "unlocked");
      return $.state;
    } catch (_error) {
      if (c.catches(_error, "RuntimeException")) {
        $.e = _error;
        $.state = R.copy(c.f.paperdoll_default($.catalog));
        R.child(R.slot($, "state"), "free_used").value = true;
        return $.state;
      } else throw _error;
    }
    return null;
  });
  c.declare("paperdoll_changed_count", function rule_paperdoll_changed_count(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["old","next","catalog","unlocked"]);
    if (_args.length <= 2) $.catalog = null;
    if (_args.length <= 3) $.unlocked = R.record();
    if (R.bool(R.eq($.catalog, null, true))) {
      $.catalog = R.copy(c.f.paperdoll_catalog());
    }
    $.free_ids = R.record();
    const _loop6Source = R.list(["hair", "top", "bottom", "accessories"]);
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.cat = R.copy(_loop6Source[_loop6Key]);
      const _loop7Source = (R.lookup($.catalog, $.cat, true) ?? R.record());
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.p = R.copy(_loop7Source[_loop7Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "unlock_only")))) && R.bool(c.f.in_array(R.at($.p, "id"), $.unlocked, true))))) {
          R.child(R.slot($, "free_ids"), R.at($.p, "id")).value = true;
        }
      }
    }
    $.count = 0;
    const _loop8Source = R.list(["hair", "top", "bottom"]);
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.category = R.copy(_loop8Source[_loop8Key]);
      if (R.bool((R.bool(!R.eq(R.at($.old, $.category), R.at($.next, $.category), true)) && R.bool(!R.bool(R.lookup($.free_ids, R.at(R.at($.next, $.category), "id"))))))) {
        R.increment(R.slot($, "count"), 1, true);
      }
    }
    $.slots = R.record();
    const _loop9Source = R.at($.catalog, "accessories");
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.part = R.copy(_loop9Source[_loop9Key]);
      R.child(R.slot($, "slots"), R.at($.part, "id")).value = R.copy(R.at($.part, "slot"));
    }
    $.old_parts = R.copy(($.new_parts = R.record()));
    const _loop10Source = R.at($.old, "accessories");
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.part = R.copy(_loop10Source[_loop10Key]);
      R.child(R.slot($, "old_parts"), R.at($.slots, R.at($.part, "id"))).value = R.copy($.part);
    }
    const _loop11Source = R.at($.next, "accessories");
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.part = R.copy(_loop11Source[_loop11Key]);
      R.child(R.slot($, "new_parts"), R.at($.slots, R.at($.part, "id"))).value = R.copy($.part);
    }
    const _loop12Source = c.f.array_unique(c.f.array_merge(c.f.array_keys($.old_parts), c.f.array_keys($.new_parts)));
    _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
      c.tick();
      $.slot = R.copy(_loop12Source[_loop12Key]);
      if (R.bool(!R.eq((R.lookup($.old_parts, $.slot, true) ?? null), (R.lookup($.new_parts, $.slot, true) ?? null), true))) {
        if (R.bool((R.bool((R.lookup($.new_parts, $.slot) != null)) && R.bool(!R.bool(!R.bool(R.lookup($.free_ids, R.at(R.at($.new_parts, $.slot), "id")))))))) {
          continue _loop12;
        }
        if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.new_parts, $.slot) != null))) && R.bool((R.lookup($.old_parts, $.slot) != null)))) && R.bool(!R.bool(!R.bool(R.lookup($.free_ids, R.at(R.at($.old_parts, $.slot), "id")))))))) {
          continue _loop12;
        }
        R.increment(R.slot($, "count"), 1, true);
      }
    }
    return $.count;
    return null;
  });
  c.declare("paperdoll_ensure_storage", function rule_paperdoll_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("paperdoll_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'paperdoll'"), "SILENT"));
      if (R.bool(!R.bool($.result))) {
        throw c.create("RuntimeException", ["⟪024575⟫"]);
      }
      if (R.bool($.db.num_rows($.result))) {
        $.ready = true;
        return null;
      }
      $.lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.lock, false, true))) {
        throw c.create("RuntimeException", ["⟪024576⟫"]);
      }
      try {
        $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'paperdoll'"), "SILENT"));
        if (R.bool(!R.bool($.result))) {
          throw c.create("RuntimeException", ["⟪024575⟫"]);
        }
        if (R.bool((R.bool(!R.bool($.db.num_rows($.result))) && R.bool(!R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD paperdoll TEXT NULL"), "SILENT")))))) {
          throw c.create("RuntimeException", ["⟪024577⟫"]);
        }
        $.ready = true;
      } finally {
        c.f.roommng_release_create_lock($.lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("paperdoll_current_user", function rule_paperdoll_current_user(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","password"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query((R.str(("SELECT uid,password,groupid,credits2,paperdoll FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int($.uid))), "SILENT"));
      if (R.bool(!R.bool($.result))) {
        throw c.create("RuntimeException", ["⟪024578⟫"]);
      }
      $.user = R.copy($.db.fetch_array($.result));
      if (R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool((R.cmp(R.int(R.at($.user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.user, "password")), R.str($.password))))))) {
        throw c.create("InvalidArgumentException", ["⟪017793⟫"]);
      }
      return $.user;
      return null;
    } finally { R.release($); }
  });
  c.declare("paperdoll_account_state", function rule_paperdoll_account_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","catalog"]);
    if (_args.length <= 1) $.catalog = null;
    return R.dict([
      "state", R.copy(c.f.paperdoll_load((R.lookup($.user, "paperdoll", true) ?? ""), $.catalog)),
      "base", R.copy(c.f.hash("sha256", R.str((R.lookup($.user, "paperdoll", true) ?? "")))),
      "credits2", R.int(R.at($.user, "credits2"))
    ]);
    return null;
  });
  c.declare("paperdoll_save", function rule_paperdoll_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","input","catalog"]);
    if (_args.length <= 2) $.catalog = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(R.eq($.catalog, null, true))) {
        $.catalog = R.copy(c.f.paperdoll_catalog());
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.input))) || R.bool(!R.bool((R.lookup($.input, "base") != null))))) || R.bool(!R.bool(c.f.is_string(R.at($.input, "base")))))) || R.bool(!R.bool(c.f.preg_match("/\\A[0-9a-f]{64}\\z/", R.at($.input, "base"))))))) {
        throw c.create("InvalidArgumentException", ["⟪024579⟫"]);
      }
      $.old = R.copy(c.f.paperdoll_load((R.lookup($.user, "paperdoll", true) ?? ""), $.catalog));
      $.unlocked = R.copy((R.lookup($.old, "unlocked", true) ?? R.record()));
      $.next = R.add(R.dict(["free_used", R.copy(R.at($.old, "free_used")), "revision", R.copy(R.at($.old, "revision"))]), c.f.paperdoll_normalize_appearance((R.lookup($.input, "appearance", true) ?? null), $.catalog));
      if (R.bool(!R.bool(!R.bool($.unlocked)))) {
        R.child(R.slot($, "next"), "unlocked").value = R.copy($.unlocked);
      }
      $.unlock_req = R.record();
      const _loop13Source = R.list(["hair", "top", "bottom", "accessories"]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.cat = R.copy(_loop13Source[_loop13Key]);
        const _loop14Source = (R.lookup($.catalog, $.cat, true) ?? R.record());
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.p = R.copy(_loop14Source[_loop14Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.p, "unlock_only"))))) {
            R.child(R.slot($, "unlock_req"), R.at($.p, "id")).value = R.copy((R.lookup($.p, "label", true) ?? R.at($.p, "id")));
          }
        }
      }
      const _loop15Source = R.list(["hair", "top", "bottom"]);
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.cat = R.copy(_loop15Source[_loop15Key]);
        $.pid = R.copy(R.at(R.at($.next, $.cat), "id"));
        if (R.bool((R.bool((R.lookup($.unlock_req, $.pid) != null)) && R.bool(!R.bool(c.f.in_array($.pid, $.unlocked, true)))))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪024580⟫") + R.str(R.at($.unlock_req, $.pid)))) + R.str("⟪024581⟫"))]);
        }
      }
      const _loop16Source = R.at($.next, "accessories");
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.acc = R.copy(_loop16Source[_loop16Key]);
        $.pid = R.copy(R.at($.acc, "id"));
        if (R.bool((R.bool((R.lookup($.unlock_req, $.pid) != null)) && R.bool(!R.bool(c.f.in_array($.pid, $.unlocked, true)))))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪024582⟫") + R.str(R.at($.unlock_req, $.pid)))) + R.str("⟪024581⟫"))]);
        }
      }
      $.appearance_same = (R.bool((R.bool((R.bool(R.eq(R.at($.old, "hair"), R.at($.next, "hair"), true)) && R.bool(R.eq(R.at($.old, "top"), R.at($.next, "top"), true)))) && R.bool(R.eq(R.at($.old, "bottom"), R.at($.next, "bottom"), true)))) && R.bool(R.eq(R.at($.old, "accessories"), R.at($.next, "accessories"), true)));
      $.changed = R.copy(c.f.paperdoll_changed_count($.old, $.next, $.catalog, $.unlocked));
      if (R.bool((R.bool($.appearance_same) && R.bool(R.eq(R.at($.next, "classic"), R.at($.old, "classic"), true))))) {
        return R.add(c.f.paperdoll_account_state($.user, $.catalog), R.dict(["cost", 0, "changed", 0, "message", "⟪024583⟫"]));
      }
      $.raw = R.str((R.lookup($.user, "paperdoll", true) ?? ""));
      if (R.bool(!R.bool(c.f.hash_equals(c.f.hash("sha256", $.raw), R.at($.input, "base"))))) {
        throw c.create("InvalidArgumentException", ["⟪024584⟫"]);
      }
      $.cost = R.copy((R.bool(R.at($.old, "free_used")) ? (R.num($.changed) * R.num(R.at($.catalog, "unit_price"))) : 0));
      if (R.bool((R.cmp(R.int(R.at($.user, "credits2")), $.cost) < 0))) {
        throw c.create("InvalidArgumentException", ["⟪024585⟫"]);
      }
      if (R.bool((R.cmp($.changed, 0) > 0))) {
        R.child(R.slot($, "next"), "free_used").value = true;
      }
      R.increment(R.child(R.slot($, "next"), "revision"), 1, true);
      $.encoded = R.copy(c.f.paperdoll_json($.next));
      $.query = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET paperdoll=X'")) + R.str(c.f.bin2hex($.encoded)))) + R.str("',credits2=credits2-"))) + R.str($.cost))) + R.str(" WHERE uid="))) + R.str(R.int(R.at($.user, "uid"))))) + R.str(" AND password=X'"))) + R.str(c.f.bin2hex(R.str(R.at($.user, "password")))))) + R.str("' AND groupid>0 AND BINARY COALESCE(paperdoll,'')=X'"))) + R.str(c.f.bin2hex($.raw)))) + R.str("' AND credits2>="))) + R.str($.cost));
      if (R.bool(!R.bool($.db.query($.query, "SILENT")))) {
        throw c.create("RuntimeException", ["⟪024586⟫"]);
      }
      if (R.bool(!R.eq($.db.affected_rows(), 1, true))) {
        throw c.create("InvalidArgumentException", ["⟪024587⟫"]);
      }
      $.user = R.copy(c.f.paperdoll_current_user(R.at($.user, "uid"), R.at($.user, "password")));
      $.message = R.copy((R.bool(R.eq($.changed, 0, true)) ? "⟪024588⟫" : (R.bool(!R.bool(R.at($.old, "free_used"))) ? "⟪024589⟫" : (R.str((R.str("⟪024590⟫ ") + R.str($.cost))) + R.str(" ⟪017386⟫")))));
      return R.add(c.f.paperdoll_account_state($.user, $.catalog), R.dict(["cost", R.copy($.cost), "changed", R.copy($.changed), "message", R.copy($.message)]));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
