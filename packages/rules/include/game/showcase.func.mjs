// BUFFALO · include/game/showcase.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("showcase_ensure_storage", function rule_showcase_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("showcase_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return true;
      }
      $.sql = ("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'showcase'");
      $.r = R.copy($.db.query($.sql, "SILENT"));
      if (R.bool(!R.bool($.r))) {
        return false;
      }
      if (R.bool($.db.num_rows($.r))) {
        return ($.ready = true);
      }
      if (R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD showcase TEXT NULL"), "SILENT"))) {
        return ($.ready = true);
      }
      $.r = R.copy($.db.query($.sql, "SILENT"));
      return ($.ready = (R.bool($.r) && R.bool($.db.num_rows($.r))));
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_state", function rule_showcase_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw"]);
    if (R.bool((R.bool(R.eq($.raw, null, true)) || R.bool(R.eq($.raw, "", true))))) {
      return R.dict(["items", R.record(), "slots", R.record()]);
    }
    $.s = R.copy(c.f.json_decode($.raw, true));
    if (R.bool((R.bool(!R.bool(c.f.is_array((R.lookup($.s, "items", true) ?? null)))) || R.bool(!R.bool(c.f.is_array((R.lookup($.s, "slots", true) ?? null))))))) {
      return false;
    }
    return $.s;
    return null;
  });
  c.declare("showcase_write", function rule_showcase_write(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","state","cost"]);
    if (_args.length <= 2) $.cost = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.raw = R.copy(c.f.bin2hex((R.lookup($.user, "showcase", true) ?? "")));
      $.data = R.copy(c.f.bin2hex(c.f.json_encode($.state, c.constant("JSON_THROW_ON_ERROR"))));
      $.charge = R.copy((R.bool($.cost) ? (R.str(", credits2=credits2-") + R.str($.cost)) : ""));
      $.guard = R.copy((R.bool($.cost) ? (R.str(" AND credits2>=") + R.str($.cost)) : ""));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET showcase=X'" + R.str($.data) + "'" + R.str($.charge) + " WHERE uid=")) + R.str(R.int(R.at($.user, "uid"))))) + R.str((" AND BINARY COALESCE(showcase,'')=X'" + R.str($.raw) + "'" + R.str($.guard)))));
      return R.eq($.db.affected_rows(), 1);
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_collect", function rule_showcase_collect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["account","ids","gid","mode","time"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool((R.bool((R.bool(!R.bool($.ids)) || R.bool((R.cmp($.gid, 0) <= 0)))) || R.bool(!R.bool(c.f.showcase_ensure_storage()))))) {
        return false;
      }
      $.catalog = R.copy(c.f.showcase_catalog());
      _loop1: for (($.attempt = 0); R.bool(((R.cmp($.attempt, 3) < 0))); R.increment(R.slot($, "attempt"), 1, true)) {
        c.tick();
        $.r = R.copy($.db.query((R.str((R.str(("SELECT uid,showcase FROM " + R.str($.gtablepre) + "users WHERE username=X'")) + R.str(c.f.bin2hex($.account)))) + R.str("'"))));
        $.user = R.copy($.db.fetch_array($.r));
        if (R.bool((R.bool(!R.bool($.user)) || R.bool(!R.bool(($.state = R.copy(c.f.showcase_state(R.at($.user, "showcase"))))))))) {
          return false;
        }
        $.changed = false;
        const _loop2Source = c.f.array_unique($.ids);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.id = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.bool((R.lookup(R.lookup($.catalog, $.id, true), "kind") != null)))) {
            continue _loop2;
          }
          $.item = R.copy((R.lookup(R.lookup($.state, "items", true), $.id, true) ?? R.dict(["count", 0, "first", R.int($.gid), "mode", R.int($.mode), "time", R.int($.time)])));
          if (R.bool((R.cmp((R.lookup($.item, "last", true) ?? 0), $.gid) >= 0))) {
            continue _loop2;
          }
          R.child(R.slot($, "item"), "last").value = R.int($.gid);
          R.increment(R.child(R.slot($, "item"), "count"), 1, true);
          R.child(R.child(R.slot($, "state"), "items"), $.id).value = R.copy($.item);
          $.changed = true;
        }
        if (R.bool((R.bool(!R.bool($.changed)) || R.bool(c.f.showcase_write($.user, $.state))))) {
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_inventory", function rule_showcase_inventory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","state","owner"]);
    try {
      R.alias(R.slot($, "gwin"), R.slot(c.globals, "gwin"));
      $.items = R.record();
      $.slots = R.copy(R.at($.state, "slots"));
      $.counts = R.record();
      const _loop3Source = c.f.showcase_catalog();
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.id = _loop3Key;
        $.item = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool(!R.bool($.owner)) && R.bool(!R.bool(c.f.in_array($.id, $.slots, true)))))) {
          continue _loop3;
        }
        $.record = R.copy((R.lookup(R.lookup($.state, "items", true), $.id, true) ?? R.record()));
        if (R.bool((R.lookup($.item, "aid") != null))) {
          if (R.bool(!R.bool($.counts))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/showcase_achievement.func.php")), $, true, true);
            $.counts = R.copy(c.f.showcase_achievement_counts($.user));
          }
          $.n = R.int((R.lookup($.counts, R.at($.item, "aid"), true) ?? 0));
        } else {
          $.n = R.int((R.lookup($.record, "count", true) ?? 0));
          R.child(R.slot($, "item"), "steps").value = R.list([1, 3, 7]);
        }
        ((_items4) => {
          $.first = R.copy(R.at(_items4, 0));
          $.second = R.copy(R.at(_items4, 1));
          $.third = R.copy(R.at(_items4, 2));
          return _items4;
        })(R.copy(R.at($.item, "steps")));
        if (R.bool((R.cmp($.n, $.first) < 0))) {
          continue _loop3;
        }
        R.child(R.slot($, "item"), "count").value = R.copy($.n);
        R.child(R.slot($, "item"), "tier").value = R.copy((R.bool((R.cmp($.n, $.third) >= 0)) ? 3 : (R.bool((R.cmp($.n, $.second) >= 0)) ? 2 : 1)));
        if (R.bool(!R.bool(!R.bool(R.lookup($.record, "first"))))) {
          R.child(R.slot($, "item"), "history").value = (R.str((R.str((R.str((R.str((R.str("⟪007132⟫ ") + R.str(R.at($.record, "first")))) + R.str(" ⟪023568⟫ "))) + R.str((R.lookup($.gwin, R.at($.record, "mode"), true) ?? "⟪023569⟫")))) + R.str(" · "))) + R.str(c.f.date("Y.m.d", R.at($.record, "time"))));
        }
        R.child(R.slot($, "items"), $.id).value = R.copy($.item);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.user, "citydata"))))) {
        $.city = R.copy(c.f.json_decode(R.at($.user, "citydata"), true));
        $.seeds = R.copy((R.lookup($.city, "fireseeds", true) ?? R.record()));
        $.ach = R.copy((R.lookup($.user, "achrev", true) ?? R.record()));
        if (R.bool(!R.bool(c.f.is_array($.ach)))) {
          $.ach = R.copy(c.f.json_decode($.ach, true));
        }
        $.flames = R.dict(["W", "#eee9fc", "R", "#ff7862", "Y", "#ffc052", "G", "#7ae896", "B", "#63cbff"]);
        $.sec = R.copy((R.lookup($.city, "secretary_fid", true) ?? 0));
        if (R.bool((R.lookup($.seeds, $.sec) != null))) {
          $.seeds = R.add(R.dict([$.sec, R.copy(R.at($.seeds, $.sec))]), $.seeds);
        }
        const _loop5Source = $.seeds;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.fid = _loop5Key;
          $.s = R.copy(_loop5Source[_loop5Key]);
          $.id = (R.str("seed") + R.str(R.int($.fid)));
          if (R.bool((R.bool(!R.bool(R.lookup($.s, "sf1"))) || R.bool((R.bool(!R.bool($.owner)) && R.bool(!R.bool(c.f.in_array($.id, $.slots, true)))))))) {
            continue _loop5;
          }
          R.child(R.slot($, "items"), $.id).value = R.dict([
            "name", R.copy(R.at($.s, "name")),
            "source", "⟪023570⟫",
            "seed", true,
            "detail", (R.str((R.str((R.str((R.str((R.str(R.at($.s, "serial")) + R.str(" · "))) + R.str(R.at($.s, "rarity")))) + R.str(" ⟪023571⟫ "))) + R.str(R.int(R.at($.s, "gen"))))) + R.str(" ⟪023572⟫")),
            "image", (R.str("build_avatar.php?code=") + R.str(c.f.rawurlencode(R.at($.s, "sf1"))))
          ]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, 663, true), "l"))))) {
            R.child(R.child(R.slot($, "items"), $.id), "flame").value = R.copy((R.lookup($.flames, (R.lookup($.s, "color", true) ?? "W"), true) ?? R.at($.flames, "W")));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, 664, true), "l"))))) {
            R.child(R.child(R.slot($, "items"), $.id), "city").value = (R.str((R.str((R.str("build.php?city_img=1&uid=") + R.str(R.int(R.at($.user, "uid"))))) + R.str("&rev="))) + R.str(R.int((R.lookup($.city, "layout_rev", true) ?? 1))));
          }
        }
      }
      const _loop6Source = $.slots;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.i = _loop6Key;
        $.id = R.copy(_loop6Source[_loop6Key]);
        if (R.bool(!R.bool((R.lookup($.items, $.id) != null)))) {
          R.child(R.slot($, "slots"), $.i).value = "";
        }
      }
      return R.dict(["items", R.copy($.items), "slots", R.copy((R.bool($.owner) ? $.slots : c.f.array_values(c.f.array_filter($.slots))))]);
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_token", function rule_showcase_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user"]);
    return c.f.hash_hmac("sha256", (R.str((R.str((R.str((R.str((R.str("showcase:") + R.str(R.at($.user, "uid")))) + R.str(":"))) + R.str(c.constant("SHOWCASE_SLOT_PRICE")))) + R.str(":"))) + R.str((R.lookup($.user, "showcase", true) ?? ""))), R.at($.user, "password"));
    return null;
  });
  c.declare("showcase_edit", function rule_showcase_edit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["user","state","inventory","post"]);
    $.stale = "⟪023573⟫";
    if (R.bool((R.bool(!R.bool(c.f.is_string((R.lookup($.post, "token", true) ?? null)))) || R.bool(!R.bool(c.f.hash_equals(c.f.showcase_token($.user), R.at($.post, "token"))))))) {
      return $.stale;
    }
    $.slots = R.copy((R.bool(c.f.is_string((R.lookup($.post, "layout", true) ?? null))) ? c.f.json_decode(R.at($.post, "layout"), true) : null));
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.slots))) || R.bool(!R.eq(c.f.count($.slots), c.f.count(R.at($.state, "slots")), true)))) || R.bool(!R.eq(c.f.array_values($.slots), $.slots, true))))) {
      return $.stale;
    }
    $.seen = R.record();
    const _loop7Source = $.slots;
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.id = R.copy(_loop7Source[_loop7Key]);
      if (R.bool(R.eq($.id, "", true))) {
        continue _loop7;
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string($.id))) || R.bool(!R.bool((R.lookup(R.lookup($.inventory, "items", true), $.id) != null)))))) {
        return "⟪023574⟫";
      }
      $.key = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.inventory, "items", true), $.id, true), "seed")))) ? "seed" : $.id));
      if (R.bool((R.lookup($.seen, $.key) != null))) {
        return "⟪023575⟫";
      }
      R.child(R.slot($, "seen"), $.key).value = true;
    }
    $.cost = 0;
    if (R.bool(R.eq(R.at($.post, "action"), "showcase_buy", true))) {
      if (R.bool((R.cmp(c.f.count($.slots), R.add(c.f.count(c.f.showcase_catalog()), 1)) >= 0))) {
        return "⟪023576⟫";
      }
      $.cost = R.int(c.constant("SHOWCASE_SLOT_PRICE"));
      if (R.bool((R.bool((R.cmp($.cost, 0) < 0)) || R.bool(!R.eq(R.str($.cost), R.str(c.constant("SHOWCASE_SLOT_PRICE")), true))))) {
        return "⟪023577⟫";
      }
      if (R.bool((R.cmp($.cost, R.int(R.at($.user, "credits2"))) > 0))) {
        return "⟪023578⟫";
      }
      R.child(R.slot($, "slots")).value = "";
    } else if (R.bool(!R.eq(R.at($.post, "action"), "showcase_save", true))) {
      return $.stale;
    }
    if (R.bool(R.eq($.slots, R.at($.state, "slots"), true))) {
      return "";
    }
    R.child(R.slot($, "state"), "slots").value = R.copy($.slots);
    if (R.bool((R.bool(!R.bool(c.f.array_key_exists("showcase", $.user))) && R.bool(!R.bool(c.f.showcase_ensure_storage()))))) {
      return "⟪023579⟫";
    }
    return (R.bool(c.f.showcase_write($.user, $.state, $.cost)) ? "" : $.stale);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/showcase.php")), $, true, true);
  return 1;
}
