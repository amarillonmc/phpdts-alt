// BUFFALO · include/build/selfy.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("build_config", function rule_build_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["reset"]);
    if (_args.length <= 0) $.reset = false;
    try {
      R.alias(R.slot($, "cfg"), c.localStatic("build_config", "cfg", () => null));
      if (R.bool((R.bool(!R.eq($.cfg, null, true)) && R.bool(!R.bool($.reset))))) {
        return $.cfg;
      }
      $.file = R.copy((R.bool(c.f.function_exists("config")) ? c.f.config("buildcfg", 1) : (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/buildcfg_1.php"))));
      $.loaded = R.copy((R.bool(c.f.is_file($.file)) ? c.include($.file, $, false, false) : R.record()));
      $.cfg = R.copy((R.bool(c.f.is_array($.loaded)) ? $.loaded : R.record()));
      if (R.bool((R.bool(c.f.array_key_exists("build_selfy_url", c.globals)) && R.bool(c.f.is_string(R.at(c.globals, "build_selfy_url")))))) {
        R.child(R.slot($, "cfg"), "selfy_url").value = R.copy(R.at(c.globals, "build_selfy_url"));
      } else if (R.bool(!R.eq(($.env_url = R.copy(c.f.getenv("DTS_SELFY_URL"))), false, true))) {
        R.child(R.slot($, "cfg"), "selfy_url").value = R.str($.env_url);
      }
      if (R.bool((R.bool(c.f.array_key_exists("build_selfy_public_url", c.globals)) && R.bool(c.f.is_string(R.at(c.globals, "build_selfy_public_url")))))) {
        R.child(R.slot($, "cfg"), "selfy_public_url").value = R.copy(R.at(c.globals, "build_selfy_public_url"));
      } else if (R.bool(!R.eq(($.env_pub = R.copy(c.f.getenv("DTS_SELFY_PUBLIC_URL"))), false, true))) {
        R.child(R.slot($, "cfg"), "selfy_public_url").value = R.str($.env_pub);
      }
      if (R.bool((R.bool(c.f.array_key_exists("build_selfy_token", c.globals)) && R.bool(c.f.is_string(R.at(c.globals, "build_selfy_token")))))) {
        R.child(R.slot($, "cfg"), "selfy_token").value = R.copy(R.at(c.globals, "build_selfy_token"));
      } else if (R.bool(!R.eq(($.env_tok = R.copy(c.f.getenv("DTS_SELFY_TOKEN"))), false, true))) {
        R.child(R.slot($, "cfg"), "selfy_token").value = R.str($.env_tok);
      }
      R.child(R.slot($, "cfg"), "selfy_url").value = R.copy(c.f.rtrim(c.f.trim(R.str((R.lookup($.cfg, "selfy_url", true) ?? ""))), "/"));
      $.pub = R.copy(c.f.rtrim(c.f.trim(R.str((R.lookup($.cfg, "selfy_public_url", true) ?? ""))), "/"));
      R.child(R.slot($, "cfg"), "selfy_public_url").value = R.copy((R.bool(!R.eq($.pub, "", true)) ? $.pub : R.at($.cfg, "selfy_url")));
      if (R.bool(R.eq(R.at($.cfg, "selfy_url"), "", true))) {
        R.child(R.slot($, "cfg"), "selfy_public_url").value = R.copy($.pub);
      }
      return $.cfg;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_selfy_studio_url", function rule_build_selfy_studio_url(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sf1_code"]);
    $.cfg = R.copy(c.f.build_config());
    $.base = R.copy((R.lookup($.cfg, "selfy_public_url", true) ?? ""));
    if ($.base !== "/studio" && !/^https?:\/\//i.test($.base)) {
      return "";
    }
    $.items = R.copy(c.f.build_selfy_decode($.sf1_code));
    R.remove($.items, "bg");
    $.canonical = R.copy(c.f.build_selfy_encode($.items));
    return (R.str((R.str($.base) + R.str("/#look="))) + R.str(c.f.rawurlencode($.canonical)));
    return null;
  });
  c.declare("build_selfy_encode", function rule_build_selfy_encode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["items"]);
    if (R.bool(!R.bool(c.f.is_array($.items)))) {
      throw c.create("InvalidArgumentException", ["⟪018566⟫"]);
    }
    $.unknown = R.copy(c.f.array_diff(c.f.array_keys($.items), c.constant("BUILD_SELFY_SLOTS")));
    if (R.bool($.unknown)) {
      throw c.create("InvalidArgumentException", ["⟪018567⟫"]);
    }
    $.mask = 0;
    $.body = "";
    const _loop1Source = c.constant("BUILD_SELFY_SLOTS");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.idx = _loop1Key;
      $.slot = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.bool((R.bool((R.lookup($.items, $.slot) != null)) && R.bool(!R.eq(R.at($.items, $.slot), null, true)))) && R.bool(!R.eq(R.at($.items, $.slot), "", true))))) {
        $.val = R.copy(R.at($.items, $.slot));
        if (R.bool((R.bool(!R.bool(c.f.is_int($.val))) && R.bool(!R.bool(c.f.ctype_digit(R.str($.val))))))) {
          throw c.create("InvalidArgumentException", ["⟪018568⟫"]);
        }
        $.id = R.int($.val);
        $.min = R.copy((R.bool(R.eq($.slot, "motion", true)) ? 0 : 1));
        if (R.bool((R.bool((R.cmp($.id, $.min) < 0)) || R.bool((R.cmp($.id, 2147483647) > 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018569⟫"]);
        }
        R.modify(R.slot($, "mask"), "|", R.arithmetic(1, "<<", $.idx));
        R.modify(R.slot($, "body"), ".", c.f.pack("N", $.id));
      }
    }
    $.packet = (R.str(c.f.pack("n", $.mask)) + R.str($.body));
    $.crc = R.copy(c.f.crc32($.packet));
    if (R.bool((R.cmp($.crc, 0) < 0))) {
      R.modify(R.slot($, "crc"), "+", 4294967296);
    }
    $.raw = (R.str($.packet) + R.str(c.f.pack("N", $.crc)));
    return (R.str("SF1-") + R.str(c.f.rtrim(c.f.strtr(c.f.base64_encode($.raw), "+/", "-_"), "=")));
    return null;
  });
  c.declare("build_selfy_decode", function rule_build_selfy_decode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["code"]);
    if (R.bool(!R.bool(c.f.is_string($.code)))) {
      throw c.create("InvalidArgumentException", ["⟪018570⟫"]);
    }
    $.code = R.copy(c.f.trim($.code));
    if (R.bool((R.bool((R.cmp(c.f.strlen($.code), 92) > 0)) || R.bool(!R.bool(c.f.preg_match("/\\ASF([0-9]+)-([A-Za-z0-9_-]{8,})\\z/i", $.code, R.slot($, "m"))))))) {
      throw c.create("InvalidArgumentException", ["⟪018570⟫"]);
    }
    if (R.bool(!R.eq(R.at($.m, 1), "1", true))) {
      throw c.create("InvalidArgumentException", ["⟪018571⟫"]);
    }
    $.payload = R.copy(R.at($.m, 2));
    if (R.bool(R.eq(R.arithmetic(c.f.strlen($.payload), "%", 4), 1, true))) {
      throw c.create("InvalidArgumentException", ["⟪018572⟫"]);
    }
    $.padded = (R.str(c.f.strtr($.payload, "-_", "+/")) + R.str(c.f.str_repeat("=", R.arithmetic((R.num(4) - R.num(R.arithmetic(c.f.strlen($.payload), "%", 4))), "%", 4))));
    $.raw = R.copy(c.f.base64_decode($.padded, true));
    if (R.bool((R.bool(R.eq($.raw, false, true)) || R.bool((R.cmp(c.f.strlen($.raw), 6) < 0))))) {
      throw c.create("InvalidArgumentException", ["⟪018573⟫"]);
    }
    if (R.bool(!R.eq(c.f.rtrim(c.f.strtr(c.f.base64_encode($.raw), "+/", "-_"), "="), $.payload, true))) {
      throw c.create("InvalidArgumentException", ["⟪018574⟫"]);
    }
    $.packet = R.copy(c.f.substr($.raw, 0, (-R.num(4))));
    $.crc = R.copy(c.f.crc32($.packet));
    if (R.bool((R.cmp($.crc, 0) < 0))) {
      R.modify(R.slot($, "crc"), "+", 4294967296);
    }
    if (R.bool(!R.eq(c.f.pack("N", $.crc), c.f.substr($.raw, (-R.num(4))), true))) {
      throw c.create("InvalidArgumentException", ["⟪018575⟫"]);
    }
    $.mask = R.copy(R.at(c.f.unpack("n", c.f.substr($.packet, 0, 2)), 1));
    if (R.bool(!R.eq(R.arithmetic($.mask, ">>", c.f.count(c.constant("BUILD_SELFY_SLOTS"))), 0, true))) {
      throw c.create("InvalidArgumentException", ["⟪018576⟫"]);
    }
    $.bits = 0;
    _loop2: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count(c.constant("BUILD_SELFY_SLOTS"))) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(R.arithmetic($.mask, "&", R.arithmetic(1, "<<", $.i)))) {
        R.increment(R.slot($, "bits"), 1, true);
      }
    }
    if (R.bool(!R.eq(c.f.strlen($.packet), R.add(2, (R.num(4) * R.num($.bits))), true))) {
      throw c.create("InvalidArgumentException", ["⟪018577⟫"]);
    }
    $.items = R.record();
    $.off = 2;
    const _loop3Source = c.constant("BUILD_SELFY_SLOTS");
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.idx = _loop3Key;
      $.slot = R.copy(_loop3Source[_loop3Key]);
      if (R.bool(R.arithmetic($.mask, "&", R.arithmetic(1, "<<", $.idx)))) {
        $.id = R.copy(R.at(c.f.unpack("N", c.f.substr($.packet, $.off, 4)), 1));
        $.min = R.copy((R.bool(R.eq($.slot, "motion", true)) ? 0 : 1));
        if (R.bool((R.bool((R.cmp($.id, $.min) < 0)) || R.bool((R.cmp($.id, 2147483647) > 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018578⟫"]);
        }
        R.child(R.slot($, "items"), $.slot).value = R.int($.id);
        R.modify(R.slot($, "off"), "+", 4);
      }
    }
    return $.items;
    return null;
  });
  c.declare("build_selfy_seeds", function rule_build_selfy_seeds(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "seeds"), c.localStatic("build_selfy_seeds", "seeds", () => null));
      if (R.bool(R.eq($.seeds, null, true))) {
        $.seeds = c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/selfy_seeds.php")), $, false, true);
      }
      return $.seeds;
      return null;
    } finally { R.release($); }
  });
  c.declare("build_selfy_local_random_items", function rule_build_selfy_local_random_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["color","rarity"]);
    if (_args.length <= 0) $.color = "";
    if (_args.length <= 1) $.rarity = "N";
    $.seeds = R.copy(c.f.build_selfy_seeds());
    $.gen = R.copy(R.at($.seeds, "general"));
    $.themed = R.copy((R.bool((R.bool(!R.eq($.color, "", true)) && R.bool((R.lookup(R.lookup($.seeds, "by_color", true), $.color) != null)))) ? R.at(R.at($.seeds, "by_color"), $.color) : R.record()));
    $.theme_chance = R.copy((R.bool(R.eq($.rarity, "SSR", true)) ? 85 : (R.bool(R.eq($.rarity, "SR", true)) ? 60 : 35)));
    $.chances = R.dict([
      "hair", 100,
      "face", 100,
      "top", 100,
      "bottom", 100,
      "shoe", 100,
      "hat", R.copy((R.bool(R.eq($.rarity, "SSR", true)) ? 80 : 50)),
      "coat", R.copy((R.bool(R.eq($.rarity, "SSR", true)) ? 55 : 25)),
      "back", R.copy((R.bool(R.eq($.rarity, "SSR", true)) ? 75 : (R.bool(R.eq($.rarity, "SR", true)) ? 45 : 22))),
      "accef", 20,
      "accen", 38,
      "acceh", 38,
      "motion", 45
    ]);
    $.items = R.record();
    const _loop4Source = $.chances;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.slot = _loop4Key;
      $.pct = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.cmp(c.f.random_int(1, 100), $.pct) > 0))) {
        continue _loop4;
      }
      $.pool = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.themed, $.slot)))) && R.bool((R.cmp(c.f.random_int(1, 100), $.theme_chance) <= 0)))) ? R.at($.themed, $.slot) : (R.lookup($.gen, $.slot, true) ?? R.record())));
      if (R.bool($.pool)) {
        R.child(R.slot($, "items"), $.slot).value = R.int(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))));
      }
    }
    return $.items;
    return null;
  });
  c.declare("build_selfy_random_code", function rule_build_selfy_random_code(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["color","rarity"]);
    if (_args.length <= 0) $.color = "";
    if (_args.length <= 1) $.rarity = "N";
    $.cfg = R.copy(c.f.build_config());
    $.base = R.copy((R.lookup($.cfg, "selfy_url", true) ?? ""));
    $.local_seed = R.copy(c.f.build_selfy_local_random_items($.color, $.rarity));
    if (R.bool((R.bool((R.bool(!R.eq($.base, "", true)) && R.bool(c.f.preg_match("/\\Ahttps?:\\/\\//i", $.base)))) && R.bool(!R.bool(R.lookup(c.globals, "BUILD_TEST_OFFLINE")))))) {
      $.req_items = R.record();
      $.locked = R.list(["bg"]);
      if (R.bool((R.bool(R.eq($.rarity, "SSR", true)) && R.bool((R.lookup($.local_seed, "hair") != null))))) {
        R.child(R.slot($, "req_items"), "hair").value = R.copy(R.at($.local_seed, "hair"));
        R.child(R.slot($, "locked")).value = "hair";
      }
      $.payload = R.copy(c.f.json_encode(R.dict(["items", c.asObject($.req_items), "locked", R.copy($.locked)])));
      $.ctx = R.copy(c.f.stream_context_create(R.dict([
        "http", R.dict([
          "method", "POST",
          "header", "Content-Type: application/json\r\nAccept: application/json\r\n",
          "content", R.copy($.payload),
          "timeout", R.copy(c.f.max(1, c.f.min(5, R.int((R.lookup($.cfg, "selfy_timeout", true) ?? 3))))),
          "ignore_errors", true
        ])
      ])));
      $.resp = R.copy(c.f.file_get_contents((R.str($.base) + R.str("/api/random-look")), false, $.ctx));
      if (R.bool((R.bool(c.f.is_string($.resp)) && R.bool(!R.eq($.resp, "", true))))) {
        $.json = R.copy(c.f.json_decode($.resp, true));
        if (R.bool((R.bool((R.bool(c.f.is_array($.json)) && R.bool(!R.bool(!R.bool(R.lookup($.json, "items")))))) && R.bool(c.f.is_array(R.at($.json, "items")))))) {
          $.clean = R.record();
          const _loop5Source = R.at($.json, "items");
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.k = _loop5Key;
            $.v = R.copy(_loop5Source[_loop5Key]);
            if (R.bool((R.bool(!R.eq($.k, "bg", true)) && R.bool(c.f.in_array($.k, c.constant("BUILD_SELFY_SLOTS"), true))))) {
              R.child(R.slot($, "clean"), $.k).value = R.int($.v);
            }
          }
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clean, "hair")))) && R.bool(!R.bool(!R.bool(R.lookup($.clean, "top"))))))) {
            return c.f.build_selfy_encode($.clean);
          }
        }
      }
    }
    return c.f.build_selfy_encode($.local_seed);
    return null;
  });
  c.declare("build_selfy_breed_codes", function rule_build_selfy_breed_codes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["code_a","code_b","locked_slots"]);
    if (_args.length <= 2) $.locked_slots = R.record();
    $.a = R.copy(c.f.build_selfy_decode($.code_a));
    $.b = R.copy(c.f.build_selfy_decode($.code_b));
    R.remove($.a, "bg");
    R.remove($.b, "bg");
    $.locked_map = R.record();
    const _loop6Source = $.locked_slots;
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.entry = R.copy(_loop6Source[_loop6Key]);
      if (R.bool((R.bool(c.f.is_string($.entry)) && R.bool(c.f.in_array($.entry, c.constant("BUILD_BREEDABLE_SLOTS"), true))))) {
        R.child(R.slot($, "locked_map"), $.entry).value = "a";
        continue _loop6;
      }
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.entry))) || R.bool(!R.bool(R.lookup($.entry, "slot"))))) || R.bool(!R.bool(c.f.in_array(R.at($.entry, "slot"), c.constant("BUILD_BREEDABLE_SLOTS"), true)))))) {
        throw c.create("InvalidArgumentException", ["⟪018579⟫"]);
      }
      R.child(R.slot($, "locked_map"), R.at($.entry, "slot")).value = R.copy((R.bool(R.eq((R.lookup($.entry, "from", true) ?? "a"), "b", true)) ? "b" : "a"));
    }
    if (R.bool((R.cmp(c.f.count($.locked_map), 2) > 0))) {
      throw c.create("InvalidArgumentException", ["⟪018580⟫"]);
    }
    $.child = R.record();
    $.seeds = R.copy(R.at(c.f.build_selfy_seeds(), "general"));
    const _loop7Source = c.constant("BUILD_BREEDABLE_SLOTS");
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.slot = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.lookup($.locked_map, $.slot) != null))) {
        $.src = R.copy((R.bool(R.eq(R.at($.locked_map, $.slot), "b", true)) ? $.b : $.a));
        if (R.bool((R.lookup($.src, $.slot) != null))) {
          R.child(R.slot($, "child"), $.slot).value = R.copy(R.at($.src, $.slot));
        }
        continue _loop7;
      }
      if (R.bool((R.bool((R.bool(c.f.in_array($.slot, R.list(["hat", "accef", "accen", "acceh", "back", "motion"]), true)) && R.bool((R.cmp(c.f.random_int(1, 100), 6) <= 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.seeds, $.slot))))))) {
        R.child(R.slot($, "child"), $.slot).value = R.int(R.at(R.at($.seeds, $.slot), c.f.random_int(0, (R.num(c.f.count(R.at($.seeds, $.slot))) - R.num(1)))));
        continue _loop7;
      }
      $.pick_a = R.eq(c.f.random_int(0, 1), 0, true);
      $.primary = R.copy((R.bool($.pick_a) ? $.a : $.b));
      $.secondary = R.copy((R.bool($.pick_a) ? $.b : $.a));
      if (R.bool((R.lookup($.primary, $.slot) != null))) {
        R.child(R.slot($, "child"), $.slot).value = R.copy(R.at($.primary, $.slot));
      } else if (R.bool((R.bool((R.lookup($.secondary, $.slot) != null)) && R.bool(c.f.in_array($.slot, R.list(["hair", "face", "top", "bottom", "shoe"]), true))))) {
        R.child(R.slot($, "child"), $.slot).value = R.copy(R.at($.secondary, $.slot));
      }
    }
    const _loop8Source = R.list(["hair", "face", "top", "bottom", "shoe"]);
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.req = R.copy(_loop8Source[_loop8Key]);
      if (R.bool((R.bool(!R.bool(R.lookup($.child, $.req))) && R.bool(!R.bool(!R.bool(R.lookup($.seeds, $.req))))))) {
        R.child(R.slot($, "child"), $.req).value = R.int(R.at(R.at($.seeds, $.req), 0));
      }
    }
    return c.f.build_selfy_encode($.child);
    return null;
  });
  c.declare("build_selfy_cache_path", function rule_build_selfy_cache_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["canonical_code","ext"]);
    if (_args.length <= 1) $.ext = "png";
    $.hash = R.copy(c.f.sha1($.canonical_code));
    return (R.str((R.str((R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/selfy_cache/"))) + R.str(c.f.substr($.hash, 0, 2)))) + R.str("/"))) + R.str($.hash))) + R.str("."))) + R.str($.ext));
    return null;
  });
  c.declare("build_selfy_unlink_if_unused", function rule_build_selfy_unlink_if_unused(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["code","keep_codes"]);
    if (_args.length <= 1) $.keep_codes = R.record();
    try {
      $.items = R.copy(c.f.build_selfy_decode($.code));
      R.remove($.items, "bg");
      $.canonical = R.copy(c.f.build_selfy_encode($.items));
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        return null;
      } else throw _error;
    }
    if (R.bool((R.bool(c.f.in_array($.canonical, $.keep_codes, true)) || R.bool(c.f.in_array($.code, $.keep_codes, true))))) {
      return null;
    }
    const _loop9Source = R.list(["webp", "png"]);
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.ext = R.copy(_loop9Source[_loop9Key]);
      $.path = R.copy(c.f.build_selfy_cache_path($.canonical, $.ext));
      if (R.bool(c.f.is_file($.path))) {
        c.f.unlink($.path);
      }
    }
    return null;
  });
  c.declare("build_selfy_fallback_svg", function rule_build_selfy_fallback_svg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["items","canonical_code"]);
    if (_args.length <= 1) $.canonical_code = "";
    if (R.bool(c.f.is_string($.items))) {
      if (R.bool(R.eq($.canonical_code, "", true))) {
        $.canonical_code = R.copy($.items);
      }
      $.items = R.copy(c.f.build_selfy_decode($.items));
    }
    $.hair_id = R.int((R.lookup($.items, "hair", true) ?? 1001));
    $.face_id = R.int((R.lookup($.items, "face", true) ?? 2001));
    $.top_id = R.int((R.lookup($.items, "top", true) ?? 3001));
    $.bot_id = R.int((R.lookup($.items, "bottom", true) ?? 4001));
    $.shoe_id = R.int((R.lookup($.items, "shoe", true) ?? 5001));
    $.coat_id = R.int((R.lookup($.items, "coat", true) ?? 0));
    $.hat_id = R.int((R.lookup($.items, "hat", true) ?? 0));
    $.back_id = R.int((R.lookup($.items, "back", true) ?? 0));
    $.accef_id = R.int((R.lookup($.items, "accef", true) ?? 0));
    $.accen_id = R.int((R.lookup($.items, "accen", true) ?? 0));
    $.acceh_id = R.int((R.lookup($.items, "acceh", true) ?? 0));
    $.motion_id = R.int((R.lookup($.items, "motion", true) ?? 0));
    $.hair_palettes = c.table("BUFFALO/build/selfy","hair_palettes");
    $.eye_colors = c.table("BUFFALO/build/selfy","eye_colors");
    $.cloth_palettes = c.table("BUFFALO/build/selfy","cloth_palettes");
    $.skin_tones = R.list([R.list(["#ffe5d4", "#f2c6ad"]), R.list(["#fff0e5", "#f5d3be"]), R.list(["#f7d7c1", "#e3b598"]), R.list(["#fce8dc", "#ebc5b0"])]);
    $.hp = R.copy(R.at($.hair_palettes, R.arithmetic(c.f.abs(R.add((R.num($.hair_id) * R.num(7)), c.f.intdiv($.hair_id, 13))), "%", c.f.count($.hair_palettes))));
    $.ec = R.copy(R.at($.eye_colors, R.arithmetic(c.f.abs(R.add((R.num($.face_id) * R.num(5)), c.f.intdiv($.face_id, 7))), "%", c.f.count($.eye_colors))));
    $.ec2 = R.copy((R.bool(R.eq(R.arithmetic($.face_id, "%", 17), 0, true)) ? R.at($.eye_colors, R.arithmetic(R.add($.face_id, 5), "%", c.f.count($.eye_colors))) : $.ec));
    $.tp = R.copy(R.at($.cloth_palettes, R.arithmetic(c.f.abs(R.add((R.num($.top_id) * R.num(3)), c.f.intdiv($.top_id, 11))), "%", c.f.count($.cloth_palettes))));
    $.bp = R.copy(R.at($.cloth_palettes, R.arithmetic(c.f.abs(R.add((R.num($.bot_id) * R.num(5)), c.f.intdiv($.bot_id, 9))), "%", c.f.count($.cloth_palettes))));
    $.cp = R.copy((R.bool($.coat_id) ? R.at($.cloth_palettes, R.arithmetic(c.f.abs((R.num($.coat_id) * R.num(11))), "%", c.f.count($.cloth_palettes))) : $.tp));
    $.hatp = R.copy((R.bool($.hat_id) ? R.at($.cloth_palettes, R.arithmetic(c.f.abs((R.num($.hat_id) * R.num(13))), "%", c.f.count($.cloth_palettes))) : $.tp));
    $.sk = R.copy(R.at($.skin_tones, R.arithmetic(c.f.abs($.face_id), "%", c.f.count($.skin_tones))));
    $.tilt = R.copy((R.bool((R.cmp($.motion_id, 0) > 0)) ? (R.num((R.num(R.arithmetic($.motion_id, "%", 5)) - R.num(2))) * R.num(2.2)) : 0));
    $.bob_y = R.copy((R.bool((R.cmp($.motion_id, 0) > 0)) ? (R.num((R.num(R.arithmetic($.motion_id, "%", 3)) - R.num(1))) * R.num(3)) : 0));
    $.hair_back_style = R.arithmetic(c.f.abs($.hair_id), "%", 6);
    $.bang_style = R.arithmetic(c.f.abs(c.f.intdiv($.hair_id, 6)), "%", 5);
    $.eye_style = R.arithmetic(c.f.abs($.face_id), "%", 4);
    $.mouth_style = R.arithmetic(c.f.abs(c.f.intdiv($.face_id, 4)), "%", 4);
    $.top_style = R.arithmetic(c.f.abs($.top_id), "%", 5);
    $.bot_style = R.arithmetic(c.f.abs($.bot_id), "%", 4);
    $.hat_style = R.copy((R.bool($.hat_id) ? R.add(R.arithmetic(c.f.abs($.hat_id), "%", 5), 1) : 0));
    $.back_style = R.copy((R.bool($.back_id) ? R.add(R.arithmetic(c.f.abs($.back_id), "%", 4), 1) : 0));
    $.svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 380\" width=\"260\" height=\"380\">";
    R.modify(R.slot($, "svg"), ".", "<defs>");
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<radialGradient id=\"aura\" cx=\"50%\" cy=\"46%\" r=\"48%\"><stop offset=\"0%\" stop-color=\"") + R.str(R.at($.hp, 2)))) + R.str("\" stop-opacity=\"0.30\"/><stop offset=\"100%\" stop-color=\""))) + R.str(R.at($.tp, 0)))) + R.str("\" stop-opacity=\"0\"/></radialGradient>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<linearGradient id=\"hairG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"") + R.str(R.at($.hp, 2)))) + R.str("\"/><stop offset=\"35%\" stop-color=\""))) + R.str(R.at($.hp, 0)))) + R.str("\"/><stop offset=\"100%\" stop-color=\""))) + R.str(R.at($.hp, 1)))) + R.str("\"/></linearGradient>")));
    R.modify(R.slot($, "svg"), ".", "</defs>");
    R.modify(R.slot($, "svg"), ".", "<ellipse cx=\"130\" cy=\"350\" rx=\"54\" ry=\"12\" fill=\"#0b0f19\" opacity=\"0.32\"/>");
    R.modify(R.slot($, "svg"), ".", "<circle cx=\"130\" cy=\"180\" r=\"112\" fill=\"url(#aura)\"/>");
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<g transform=\"translate(0,") + R.str($.bob_y))) + R.str(") rotate("))) + R.str($.tilt))) + R.str(",130,210)\" stroke=\"#1a1d29\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\">")));
    if (R.bool(R.eq($.back_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M98,195 C52,155 40,210 82,232 C62,248 76,272 104,242 Z\" fill=\"") + R.str(R.at($.hp, 2)))) + R.str("\" fill-opacity=\"0.82\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M162,195 C208,155 220,210 178,232 C198,248 184,272 156,242 Z\" fill=\"") + R.str(R.at($.hp, 2)))) + R.str("\" fill-opacity=\"0.82\"/>")));
    } else if (R.bool(R.eq($.back_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M92,186 L68,312 L108,298 L130,315 L152,298 L192,312 L168,186 Z\" fill=\"") + R.str(R.at($.tp, 1)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.back_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<circle cx=\"130\" cy=\"175\" r=\"76\" fill=\"none\" stroke=\"") + R.str(R.at($.hp, 2)))) + R.str("\" stroke-width=\"3.5\" stroke-dasharray=\"10 6\"/>")));
    } else if (R.bool(R.eq($.back_style, 4, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"82\" y=\"188\" width=\"96\" height=\"68\" rx=\"10\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
    }
    if (R.bool(R.eq($.hair_back_style, 0, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,118 C68,162 78,196 92,202 L168,202 C182,196 192,162 186,118 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.hair_back_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M72,115 C64,185 66,265 82,296 L105,284 L130,298 L155,284 L178,296 C194,265 196,185 188,115 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.hair_back_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M78,112 C42,120 34,205 52,262 C64,254 74,235 78,196 Z\" fill=\"url(#hairG)\"/>");
      R.modify(R.slot($, "svg"), ".", "<path d=\"M182,112 C218,120 226,205 208,262 C196,254 186,235 182,196 Z\" fill=\"url(#hairG)\"/>");
      R.modify(R.slot($, "svg"), ".", "<path d=\"M78,118 C74,158 82,188 94,194 L166,194 C178,188 186,158 182,118 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.hair_back_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M68,120 C52,168 62,238 86,268 C104,282 156,282 174,268 C198,238 208,168 192,120 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.hair_back_style, 4, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M164,88 C212,86 226,165 202,232 C188,218 182,185 174,148 Z\" fill=\"url(#hairG)\"/>");
      R.modify(R.slot($, "svg"), ".", "<path d=\"M76,118 C72,158 82,188 94,194 L166,194 C178,188 188,158 184,118 Z\" fill=\"url(#hairG)\"/>");
    } else {
      R.modify(R.slot($, "svg"), ".", "<circle cx=\"76\" cy=\"82\" r=\"22\" fill=\"url(#hairG)\"/><circle cx=\"184\" cy=\"82\" r=\"22\" fill=\"url(#hairG)\"/>");
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,118 C68,175 74,232 90,252 L170,252 C186,232 192,175 186,118 Z\" fill=\"url(#hairG)\"/>");
    }
    $.sock_col = R.copy((R.bool(R.eq(R.arithmetic($.shoe_id, "%", 2), 0, true)) ? "#f5f6fa" : "#2b2f3d"));
    $.shoe_col = R.copy(R.at(R.at($.cloth_palettes, R.arithmetic(c.f.abs($.shoe_id), "%", c.f.count($.cloth_palettes))), 0));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"105\" y=\"266\" width=\"17\" height=\"68\" rx=\"7\" fill=\"") + R.str(R.at($.sk, 0)))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"138\" y=\"266\" width=\"17\" height=\"68\" rx=\"7\" fill=\"") + R.str(R.at($.sk, 0)))) + R.str("\"/>")));
    $.sock_y = R.copy((R.bool(R.eq(R.arithmetic($.shoe_id, "%", 3), 0, true)) ? 282 : 302));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<rect x=\"104\" y=\"") + R.str($.sock_y))) + R.str("\" width=\"19\" height=\""))) + R.str((R.num(336) - R.num($.sock_y))))) + R.str("\" rx=\"6\" fill=\""))) + R.str($.sock_col))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<rect x=\"137\" y=\"") + R.str($.sock_y))) + R.str("\" width=\"19\" height=\""))) + R.str((R.num(336) - R.num($.sock_y))))) + R.str("\" rx=\"6\" fill=\""))) + R.str($.sock_col))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"113\" cy=\"340\" rx=\"14\" ry=\"9\" fill=\"") + R.str($.shoe_col))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"147\" cy=\"340\" rx=\"14\" ry=\"9\" fill=\"") + R.str($.shoe_col))) + R.str("\"/>")));
    if (R.bool(R.eq($.bot_style, 0, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M96,242 L82,284 L178,284 L164,242 Z\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"108\" y1=\"246\" x2=\"100\" y2=\"283\" stroke=\"") + R.str(R.at($.bp, 1)))) + R.str("\" stroke-width=\"2\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"130\" y1=\"246\" x2=\"130\" y2=\"283\" stroke=\"") + R.str(R.at($.bp, 1)))) + R.str("\" stroke-width=\"2\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"152\" y1=\"246\" x2=\"160\" y2=\"283\" stroke=\"") + R.str(R.at($.bp, 1)))) + R.str("\" stroke-width=\"2\"/>")));
    } else if (R.bool(R.eq($.bot_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M95,242 C76,258 82,288 112,288 L126,278 L134,278 L148,288 C178,288 184,258 165,242 Z\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.bot_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M96,240 L74,306 C105,316 155,316 186,306 L164,240 Z\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M80,296 C108,306 152,306 180,296\" fill=\"none\" stroke=\"") + R.str(R.at($.bp, 2)))) + R.str("\" stroke-width=\"3\"/>")));
    } else {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M98,242 L96,278 L125,278 L130,264 L135,278 L164,278 L162,242 Z\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
    }
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M96,190 L74,244 C72,250 80,255 85,249 L104,206 Z\" fill=\"") + R.str(R.at($.sk, 0)))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M164,190 L186,244 C188,250 180,255 175,249 L156,206 Z\" fill=\"") + R.str(R.at($.sk, 0)))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M98,184 L94,248 L166,248 L162,184 Q130,192 98,184 Z\" fill=\"") + R.str(R.at($.tp, 0)))) + R.str("\"/>")));
    if (R.bool(R.eq($.top_style, 0, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M98,185 L130,214 L162,185 L150,182 L130,198 L110,182 Z\" fill=\"") + R.str(R.at($.tp, 2)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", "<polygon points=\"130,210 116,204 120,220 130,214 140,220 144,204\" fill=\"#d9485f\"/>");
    } else if (R.bool(R.eq($.top_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M104,184 Q130,204 156,184\" fill=\"none\" stroke=\"") + R.str(R.at($.tp, 2)))) + R.str("\" stroke-width=\"5\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"108\" y=\"220\" width=\"44\" height=\"20\" rx=\"6\" fill=\"") + R.str(R.at($.tp, 1)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.top_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"116\" y=\"186\" width=\"28\" height=\"60\" fill=\"") + R.str(R.at($.tp, 2)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"122\" y1=\"196\" x2=\"138\" y2=\"208\" stroke=\"") + R.str(R.at($.tp, 0)))) + R.str("\" stroke-width=\"2\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"138\" y1=\"196\" x2=\"122\" y2=\"208\" stroke=\"") + R.str(R.at($.tp, 0)))) + R.str("\" stroke-width=\"2\"/>")));
    } else if (R.bool(R.eq($.top_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<line x1=\"112\" y1=\"184\" x2=\"144\" y2=\"246\" stroke=\"") + R.str(R.at($.tp, 2)))) + R.str("\" stroke-width=\"4\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"96\" y=\"236\" width=\"68\" height=\"12\" fill=\"") + R.str(R.at($.bp, 0)))) + R.str("\"/>")));
    } else {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<circle cx=\"94\" cy=\"198\" r=\"13\" fill=\"") + R.str(R.at($.tp, 0)))) + R.str("\"/><circle cx=\"166\" cy=\"198\" r=\"13\" fill=\""))) + R.str(R.at($.tp, 0)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<circle cx=\"130\" cy=\"204\" r=\"4\" fill=\"") + R.str(R.at($.tp, 2)))) + R.str("\"/><circle cx=\"130\" cy=\"222\" r=\"4\" fill=\""))) + R.str(R.at($.tp, 2)))) + R.str("\"/>")));
    }
    if (R.bool((R.cmp($.coat_id, 0) > 0))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M95,184 L74,242 L92,256 L108,256 L112,190 Z\" fill=\"") + R.str(R.at($.cp, 0)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M165,184 L186,242 L168,256 L152,256 L148,190 Z\" fill=\"") + R.str(R.at($.cp, 0)))) + R.str("\"/>")));
    }
    if (R.bool((R.cmp($.accen_id, 0) > 0))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M108,180 Q130,194 152,180 L146,198 Q130,206 114,198 Z\" fill=\"") + R.str(R.at($.hatp, 0)))) + R.str("\"/>")));
    }
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<rect x=\"121\" y=\"168\" width=\"18\" height=\"20\" rx=\"5\" fill=\"") + R.str(R.at($.sk, 1)))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M78,122 C78,78 182,78 182,122 C182,158 158,176 130,176 C102,176 78,158 78,122 Z\" fill=\"") + R.str(R.at($.sk, 0)))) + R.str("\"/>")));
    R.modify(R.slot($, "svg"), ".", "<ellipse cx=\"98\" cy=\"148\" rx=\"9\" ry=\"4.5\" fill=\"#ff8da1\" opacity=\"0.48\" stroke=\"none\"/>");
    R.modify(R.slot($, "svg"), ".", "<ellipse cx=\"162\" cy=\"148\" rx=\"9\" ry=\"4.5\" fill=\"#ff8da1\" opacity=\"0.48\" stroke=\"none\"/>");
    if (R.bool(R.eq($.eye_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M94,136 Q105,128 116,136\" fill=\"none\" stroke=\"#1a1d29\" stroke-width=\"3.2\"/>");
    } else {
      $.ry = R.copy((R.bool(R.eq($.eye_style, 1, true)) ? 10 : 13));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"105\" cy=\"136\" rx=\"10.5\" ry=\"") + R.str($.ry))) + R.str("\" fill=\"#ffffff\" stroke-width=\"2.2\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<ellipse cx=\"106\" cy=\"137\" rx=\"7.5\" ry=\"") + R.str((R.num($.ry) - R.num(2))))) + R.str("\" fill=\""))) + R.str($.ec))) + R.str("\" stroke=\"none\"/>")));
      R.modify(R.slot($, "svg"), ".", "<circle cx=\"106\" cy=\"138\" r=\"3.5\" fill=\"#1a1d29\" stroke=\"none\"/>");
      R.modify(R.slot($, "svg"), ".", "<circle cx=\"102\" cy=\"132\" r=\"3.0\" fill=\"#ffffff\" stroke=\"none\"/>");
    }
    $.ry2 = R.copy((R.bool(R.eq($.eye_style, 1, true)) ? 10 : 13));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"155\" cy=\"136\" rx=\"10.5\" ry=\"") + R.str($.ry2))) + R.str("\" fill=\"#ffffff\" stroke-width=\"2.2\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<ellipse cx=\"154\" cy=\"137\" rx=\"7.5\" ry=\"") + R.str((R.num($.ry2) - R.num(2))))) + R.str("\" fill=\""))) + R.str($.ec2))) + R.str("\" stroke=\"none\"/>")));
    R.modify(R.slot($, "svg"), ".", "<circle cx=\"154\" cy=\"138\" r=\"3.5\" fill=\"#1a1d29\" stroke=\"none\"/>");
    R.modify(R.slot($, "svg"), ".", "<circle cx=\"150\" cy=\"132\" r=\"3.0\" fill=\"#ffffff\" stroke=\"none\"/>");
    if (R.bool(R.eq($.mouth_style, 0, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M124,157 Q130,163 136,157\" fill=\"none\" stroke=\"#a34b56\" stroke-width=\"2.4\"/>");
    } else if (R.bool(R.eq($.mouth_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M122,157 Q126,162 130,157 Q134,162 138,157\" fill=\"none\" stroke=\"#a34b56\" stroke-width=\"2.2\"/>");
    } else if (R.bool(R.eq($.mouth_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M124,155 Q130,166 136,155 Z\" fill=\"#e06c78\" stroke=\"#8c3540\" stroke-width=\"1.8\"/>");
    } else {
      R.modify(R.slot($, "svg"), ".", "<line x1=\"126\" y1=\"158\" x2=\"134\" y2=\"158\" stroke=\"#a34b56\" stroke-width=\"2.2\"/>");
    }
    if (R.bool((R.cmp($.accef_id, 0) > 0))) {
      if (R.bool(R.eq(R.arithmetic($.accef_id, "%", 2), 0, true))) {
        R.modify(R.slot($, "svg"), ".", "<circle cx=\"105\" cy=\"136\" r=\"14\" fill=\"none\" stroke=\"#42495c\" stroke-width=\"2.2\"/>");
        R.modify(R.slot($, "svg"), ".", "<circle cx=\"155\" cy=\"136\" r=\"14\" fill=\"none\" stroke=\"#42495c\" stroke-width=\"2.2\"/>");
        R.modify(R.slot($, "svg"), ".", "<line x1=\"119\" y1=\"136\" x2=\"141\" y2=\"136\" stroke=\"#42495c\" stroke-width=\"2.2\"/>");
      } else {
        R.modify(R.slot($, "svg"), ".", "<polygon points=\"168,146 171,151 176,151 172,154 174,159 168,156 162,159 164,154 160,151 165,151\" fill=\"#ffd166\" stroke=\"none\"/>");
      }
    }
    if (R.bool(R.eq($.bang_style, 0, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,118 C76,72 184,72 186,118 L182,162 L170,158 L170,120 L90,120 L90,158 L78,162 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.bang_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M130,72 C124,52 142,46 146,60\" fill=\"none\" stroke=\"") + R.str(R.at($.hp, 0)))) + R.str("\" stroke-width=\"4\"/>")));
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,118 C78,70 182,70 186,118 L176,150 L166,116 L150,128 L138,112 L126,128 L110,114 L94,126 L84,150 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.bang_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,120 C76,70 184,70 186,120 L176,156 L166,122 C142,126 114,116 92,102 L86,156 Z\" fill=\"url(#hairG)\"/>");
    } else if (R.bool(R.eq($.bang_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M74,120 C76,70 184,70 186,120 L178,158 C170,122 152,104 130,100 C108,104 90,122 82,158 Z\" fill=\"url(#hairG)\"/>");
    } else {
      R.modify(R.slot($, "svg"), ".", "<path d=\"M75,116 C78,68 182,68 185,116 L174,136 L158,108 L130,124 L102,108 L86,136 Z\" fill=\"url(#hairG)\"/>");
    }
    if (R.bool(R.eq($.hat_style, 1, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<polygon points=\"130,74 100,56 106,86 130,78 154,86 160,56\" fill=\"") + R.str(R.at($.hatp, 0)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.hat_style, 2, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"136\" cy=\"76\" rx=\"48\" ry=\"18\" transform=\"rotate(-10,136,76)\" fill=\"") + R.str(R.at($.hatp, 0)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.hat_style, 3, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<ellipse cx=\"130\" cy=\"84\" rx=\"58\" ry=\"12\" fill=\"") + R.str(R.at($.hatp, 1)))) + R.str("\"/>")));
      R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M96,82 L134,26 L164,82 Z\" fill=\"") + R.str(R.at($.hatp, 0)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.hat_style, 4, true))) {
      R.modify(R.slot($, "svg"), ".", (R.str((R.str((R.str((R.str("<polygon points=\"88,84 96,54 116,74\" fill=\"") + R.str(R.at($.hatp, 0)))) + R.str("\"/><polygon points=\"172,84 164,54 144,74\" fill=\""))) + R.str(R.at($.hatp, 0)))) + R.str("\"/>")));
    } else if (R.bool(R.eq($.hat_style, 5, true))) {
      R.modify(R.slot($, "svg"), ".", "<polygon points=\"110,74 115,54 130,66 145,54 150,74\" fill=\"#ffd166\"/>");
    }
    $.wisp_col = R.copy((R.bool((R.cmp($.acceh_id, 0) > 0)) ? R.at($.eye_colors, R.arithmetic(c.f.abs($.acceh_id), "%", c.f.count($.eye_colors))) : R.at($.hp, 2)));
    R.modify(R.slot($, "svg"), ".", "<g transform=\"translate(204,218)\" stroke=\"none\">");
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"") + R.str($.wisp_col))) + R.str("\" opacity=\"0.32\"/>")));
    R.modify(R.slot($, "svg"), ".", (R.str((R.str("<path d=\"M0,-16 C9,-6 12,6 0,13 C-12,6 -9,-6 0,-16 Z\" fill=\"") + R.str($.wisp_col))) + R.str("\" stroke=\"#1a1d29\" stroke-width=\"2\"/>")));
    R.modify(R.slot($, "svg"), ".", "<circle cx=\"0\" cy=\"2\" r=\"4.5\" fill=\"#ffffff\"/>");
    R.modify(R.slot($, "svg"), ".", "</g>");
    R.modify(R.slot($, "svg"), ".", "</g></svg>");
    return $.svg;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.f.define("BUILD_SELFY_SLOTS", R.list(["hair", "face", "top", "bottom", "coat", "shoe", "hat", "accef", "accen", "acceh", "back", "bg", "fg", "ffg", "motion"]));
  c.f.define("BUILD_BREEDABLE_SLOTS", R.list(["hair", "face", "top", "bottom", "coat", "shoe", "hat", "accef", "accen", "acceh", "back", "motion"]));
  return 1;
}
