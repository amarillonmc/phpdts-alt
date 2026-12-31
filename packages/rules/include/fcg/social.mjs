import {event} from "../../../engine/events.mjs"
import {cardLine} from "../../../engine/cards.mjs"
// BUFFALO · include/fcg/social.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_ensure_social_storage", function rule_fcg_ensure_social_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.exists = R.copy($.db.query((R.str("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME=") + R.str(c.f.fcg_sql((R.str($.gtablepre) + R.str("fcg_mirrors")))))));
      $.install = !R.bool($.db.num_rows($.exists));
      $.db.query(("CREATE TABLE IF NOT EXISTS " + R.str($.gtablepre) + "fcg_mirrors (uid INT UNSIGNED PRIMARY KEY, updated INT NOT NULL, data MEDIUMTEXT NOT NULL) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4"));
      $.db.query(("CREATE TABLE IF NOT EXISTS " + R.str($.gtablepre) + "fcg_matches (id CHAR(24) PRIMARY KEY, roomid INT NOT NULL, roomkey VARCHAR(80) NOT NULL, p0 INT UNSIGNED NOT NULL, p1 INT UNSIGNED NOT NULL, updated INT NOT NULL, data MEDIUMTEXT NOT NULL, KEY p0 (p0), KEY p1 (p1), KEY updated (updated)) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4"));
      $.db.query((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "shop_items SET name=")) + R.str(c.f.fcg_sql("⟪002488⟫")))) + R.str(" WHERE reward_type='title' AND reward_payload="))) + R.str(c.f.fcg_sql(c.f.fcg_json(R.dict(["title", 9105])))))) + R.str(" AND name IN (X'e2809ce585b1e78aafe2809d',X'e998bfe58da1e5a48fe79a84e585b1e78aaf')")));
      $.seeds = c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/fcg_shop.php")), $, false, true);
      $.legacy_pack_descs = c.table("BUFFALO/fcg/social","legacy_pack_descs");
      const _loop1Source = $.seeds;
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
        if (R.bool((R.lookup($.legacy_pack_descs, $.id) != null))) {
          $.db.query((R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "shop_items SET description=")) + R.str(c.f.fcg_sql($.description)))) + R.str(" WHERE reward_type='fcg_pack' AND reward_payload="))) + R.str(c.f.fcg_sql(c.f.fcg_json($.payload))))) + R.str(" AND description="))) + R.str(c.f.fcg_sql(R.at($.legacy_pack_descs, $.id)))));
        }
        if (R.bool((R.bool((R.bool(R.eq((R.lookup(R.lookup($.row, 6, true), "title", true) ?? 0), 9301, true)) || R.bool(c.f.in_array((R.lookup(R.lookup($.row, 6, true), "series", true) ?? ""), R.list(["vol3", "vol4", "vol5"]), true)))) || R.bool((R.bool($.install) && R.bool(R.eq((R.lookup(R.lookup($.row, 6, true), "series", true) ?? ""), "vol2", true))))))) {
          $.check = R.copy($.db.query((R.str((R.str((R.str((R.str(("SELECT item_id FROM " + R.str($.gtablepre) + "shop_items WHERE reward_type=")) + R.str(c.f.fcg_sql($.type)))) + R.str(" AND reward_payload="))) + R.str(c.f.fcg_sql(c.f.fcg_json($.payload))))) + R.str(" LIMIT 1"))));
          if (R.bool(!R.bool($.db.num_rows($.check)))) {
            $.db.query((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("INSERT INTO " + R.str($.gtablepre) + "shop_items (category,name,description,price_credits2,reward_type,reward_payload,daily_limit,total_limit,sort_order) VALUES (")) + R.str(c.f.fcg_sql($.category)))) + R.str(","))) + R.str(c.f.fcg_sql($.name)))) + R.str(","))) + R.str(c.f.fcg_sql($.description)))) + R.str(","))) + R.str($.price))) + R.str(","))) + R.str(c.f.fcg_sql($.type)))) + R.str(","))) + R.str(c.f.fcg_sql(c.f.fcg_json($.payload))))) + R.str(("," + R.str($.daily) + "," + R.str($.total) + "," + R.str($.id) + ")"))));
          }
        }
      }
      $.slot_item = false;
      const _loop3Source = c.f.fcg_catalog(true);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.item = R.copy(_loop3Source[_loop3Key]);
        $.payload = R.copy(c.f.json_decode(R.at($.item, "reward_payload"), true));
        if (R.bool((R.bool(R.eq(R.at($.item, "reward_type"), "custom", true)) && R.bool(R.eq((R.lookup($.payload, "kind", true) ?? ""), "deck_slot", true))))) {
          $.slot_item = true;
        }
      }
      if (R.bool(!R.bool($.slot_item))) {
        $.db.query((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("INSERT INTO " + R.str($.gtablepre) + "shop_items (category,name,description,price_credits2,reward_type,reward_payload,total_limit,sort_order) VALUES (")) + R.str(c.f.fcg_sql("special")))) + R.str(","))) + R.str(c.f.fcg_sql("⟪006556⟫")))) + R.str(","))) + R.str(c.f.fcg_sql("⟪006557⟫")))) + R.str(",500,'custom',"))) + R.str(c.f.fcg_sql("{\"kind\":\"deck_slot\",\"count\":1}")))) + R.str(",9,35)")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_room_key", function rule_fcg_room_key(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room"]);
    return (R.str((R.str((R.str((R.str(R.at($.room, "groomid")) + R.str(":"))) + R.str(R.at($.room, "gamenum")))) + R.str(":"))) + R.str(R.at($.room, "starttime"))) + ($.room?.roominstance?":"+$.room.roominstance:"");
    return null;
  });
  c.declare("fcg_collection", function rule_fcg_collection(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.collection = R.copy(R.at($.data, "collection"));
    const _loop4Source = (R.lookup(R.lookup($.data, "temp_cards", true), "cards", true) ?? R.record());
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.id = _loop4Key;
      $.count = R.copy(_loop4Source[_loop4Key]);
      R.child(R.slot($, "collection"), $.id).value = R.copy(c.f.min(7, R.add((R.lookup($.collection, $.id, true) ?? 0), $.count)));
    }
    return $.collection;
    return null;
  });
  c.declare("fcg_expire_temp", function rule_fcg_expire_temp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","now","room_key"], [0]);
    try {
      $.t = R.copy((R.lookup($.data, "temp_cards", true) ?? R.record()));
      if (R.bool((R.bool(!R.bool($.t)) || R.bool((R.bool((R.bool(R.eq(R.at($.t, "room"), R.int(R.at($.user, "roomid")), true)) && R.bool(R.eq(R.at($.t, "key"), $.room_key, true)))) && R.bool(R.eq(R.at($.t, "day"), c.f.date("Y-m-d", $.now), true))))))) {
        return null;
      }
      R.child(R.slot($, "data"), "temp_cards").value = R.record();
      const _loop5Source = R.at($.data, "decks");
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        R.alias(R.slot($, "deck"), R.slot(_loop5Source, _loop5Key));
        if (R.bool(!R.bool(R.at($.deck, "cards")))) {
          continue _loop5;
        }
        $.kept = R.record();
        $.counts = R.record();
        const _loop6Source = R.at($.deck, "cards");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.id = R.copy(_loop6Source[_loop6Key]);
          R.child(R.slot($, "counts"), $.id).value = R.add((R.lookup($.counts, $.id, true) ?? 0), 1);
          if (R.bool((R.cmp(R.at($.counts, $.id), (R.lookup(R.lookup($.data, "collection", true), $.id, true) ?? 0)) <= 0))) {
            R.child(R.slot($, "kept")).value = R.copy($.id);
          }
        }
        R.child(R.slot($, "deck"), "cards").value = R.copy((R.bool((R.cmp(c.f.count($.kept), 25) >= 0)) ? $.kept : c.f.fcg_starter_deck()));
      }
      R.remove($, "deck");
      R.child(R.slot($, "data"), "deck").value = R.copy(R.at(R.at(R.at($.data, "decks"), R.at($.data, "active_deck")), "cards"));
      R.child(R.slot($, "data"), "temp_expired").value = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_pvp_reward", function rule_fcg_pvp_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","opponent","deck","now","room_key"], [0,1]);
    try {
      R.child(R.slot($, "data"), "pvp_wins").value = R.add((R.lookup($.data, "pvp_wins", true) ?? 0), 1);
      $.today = R.copy(c.f.date("Y-m-d", $.now));
      $.daily = R.copy((R.lookup($.data, "pvp_daily", true) ?? R.record()));
      if (R.bool(!R.eq((R.lookup($.daily, "day", true) ?? ""), $.today, true))) {
        $.daily = R.dict(["day", R.copy($.today), "opponents", R.record()]);
      }
      $.reward = R.dict(["pvp", true, "embers", 0, "temp_card", null]);
      if (R.bool((R.bool((R.cmp(c.f.count(R.at($.daily, "opponents")), 3) < 0)) && R.bool(!R.bool(c.f.in_array(R.int($.opponent), R.at($.daily, "opponents"), true)))))) {
        R.modify(R.child(R.slot($, "data"), "embers"), "+", 2);
        R.child(R.slot($, "reward"), "embers").value = 2;
        R.child(R.child(R.slot($, "daily"), "opponents")).value = R.int($.opponent);
      }
      R.child(R.slot($, "data"), "pvp_daily").value = R.copy($.daily);
      if (R.bool(!R.eq($.room_key, "", true))) {
        $.available = R.copy(c.f.fcg_collection($.data));
        $.pool = R.record();
        $.best = (-R.num(1));
        $.cards = R.copy(c.f.fcg_cards());
        const _loop7Source = c.f.array_unique($.deck);
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.id = R.copy(_loop7Source[_loop7Key]);
          if (R.bool((R.bool((R.lookup($.cards, $.id) != null)) && R.bool((R.cmp((R.lookup($.available, $.id, true) ?? 0), 7) < 0))))) {
            $.value = R.add((R.bool(R.at(R.at($.cards, $.id), "rare")) ? 2 : 0), (R.bool(R.at(R.at($.cards, $.id), "upgraded")) ? 1 : 0));
            if (R.bool((R.cmp($.value, $.best) > 0))) {
              $.pool = R.record();
              $.best = R.copy($.value);
            }
            if (R.bool(R.eq($.value, $.best, true))) {
              R.child(R.slot($, "pool")).value = R.copy($.id);
            }
          }
        }
        if (R.bool($.pool)) {
          $.id = R.copy(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))));
          if (R.bool(!R.bool(R.lookup($.data, "temp_cards")))) {
            R.child(R.slot($, "data"), "temp_cards").value = R.dict(["room", R.int(R.at($.user, "roomid")), "key", R.copy($.room_key), "day", R.copy($.today), "cards", R.record()]);
          }
          R.child(R.child(R.child(R.slot($, "data"), "temp_cards"), "cards"), $.id).value = R.add((R.lookup(R.lookup(R.lookup($.data, "temp_cards", true), "cards", true), $.id, true) ?? 0), 1);
          R.child(R.slot($, "reward"), "temp_card").value = R.copy($.id);
          R.child(R.slot($, "data"), "temp_expired").value = false;
        }
      }
      if (R.bool((R.cmp(R.at($.data, "pvp_wins"), 10) >= 0))) {
        c.f.fcg_award_title(R.slot($, "user"), 9121);
      }
      if (R.bool((R.cmp(R.at($.data, "pvp_wins"), 50) >= 0))) {
        c.f.fcg_award_title(R.slot($, "user"), 9122);
      }
      return $.reward;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_publish_mirror", function rule_fcg_publish_mirror(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","room_key","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      try {
        c.f.fcg_validate_deck(R.at($.data, "deck"), c.f.fcg_collection($.data));
      } catch (_error) {
        if (c.catches(_error, "InvalidArgumentException")) {
          $.e = _error;
          return null;
        } else throw _error;
      }
      $.borrowed = false;
      const _loop8Source = c.f.array_count_values(R.at($.data, "deck"));
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.id = _loop8Key;
        $.n = R.copy(_loop8Source[_loop8Key]);
        if (R.bool((R.cmp($.n, (R.lookup(R.lookup($.data, "collection", true), $.id, true) ?? 0)) > 0))) {
          $.borrowed = true;
        }
      }
      $.mirror = R.dict(["uid", R.int(R.at($.user, "uid")), "name", R.copy(R.at($.user, "username")), "nick", R.copy(R.at($.user, "nick")), "deck", R.copy(R.at($.data, "deck"))]);
      if (R.bool($.borrowed)) {
        R.child(R.slot($, "mirror"), "scope").value = R.dict(["key", R.copy($.room_key), "day", R.copy(c.f.date("Y-m-d", $.now))]);
      }
      $.db.query((R.str((R.str((R.str((R.str((R.str((R.str(("REPLACE INTO " + R.str($.gtablepre) + "fcg_mirrors (uid,updated,data) VALUES (")) + R.str(R.int(R.at($.user, "uid"))))) + R.str(","))) + R.str(R.int($.now)))) + R.str(","))) + R.str(c.f.fcg_sql(c.f.fcg_json($.mirror))))) + R.str(")")));
      $.result = R.copy($.db.query(("SELECT uid FROM " + R.str($.gtablepre) + "fcg_mirrors WHERE uid>0 ORDER BY updated DESC,uid DESC LIMIT 20,1000")));
      $.remove = R.record();
      _loop9: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "remove")).value = R.int(R.at($.row, "uid"));
      }
      if (R.bool($.remove)) {
        $.db.query((R.str((R.str(("DELETE FROM " + R.str($.gtablepre) + "fcg_mirrors WHERE uid>0 AND uid IN (")) + R.str(c.f.implode(",", $.remove)))) + R.str(")")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_mirrors", function rule_fcg_mirrors(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query((R.str((R.str(("SELECT m.data,g.groomid,g.gamenum,g.starttime,g.gruleset,g.roominstance FROM " + R.str($.gtablepre) + "fcg_mirrors m JOIN " + R.str($.gtablepre) + "users u ON u.uid=m.uid LEFT JOIN " + R.str($.gtablepre) + "game g ON g.groomid=u.roomid WHERE m.uid>0 AND m.uid<>")) + R.str(R.int($.uid)))) + R.str(" AND u.groupid>0 ORDER BY m.updated DESC LIMIT 20"))));
      $.out = R.record();
      _loop10: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.m = R.copy(c.f.json_decode(R.at($.row, "data"), true));
        if (R.bool(!R.bool($.m))) {
          continue _loop10;
        }
        if (R.bool((R.bool((R.lookup($.m, "scope") != null)) && R.bool((R.bool((R.bool(!R.eq(R.at($.row, "gruleset"), "FCG", true)) || R.bool(!R.eq(R.at(R.at($.m, "scope"), "day"), c.f.date("Y-m-d", $.now), true)))) || R.bool(!R.eq(R.at(R.at($.m, "scope"), "key"), c.f.fcg_room_key($.row), true))))))) {
          continue _loop10;
        }
        R.child(R.slot($, "out"), R.at($.m, "uid")).value = R.copy($.m);
      }
      return $.out;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_live_write", function rule_fcg_live_write(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","room","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.db.query((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(("REPLACE INTO " + R.str($.gtablepre) + "fcg_matches (id,roomid,roomkey,p0,p1,updated,data) VALUES (")) + R.str(c.f.fcg_sql(R.at($.m, "id"))))) + R.str(","))) + R.str(R.int(R.at($.room, "groomid"))))) + R.str(","))) + R.str(c.f.fcg_sql(c.f.fcg_room_key($.room))))) + R.str(","))) + R.str(R.int(R.at(R.at($.m, "uids"), 0))))) + R.str(","))) + R.str(R.int(R.at(R.at($.m, "uids"), 1))))) + R.str(","))) + R.str(R.int($.now)))) + R.str(","))) + R.str(c.f.fcg_sql(c.f.fcg_json($.m))))) + R.str(")")));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_live_advance", function rule_fcg_live_advance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","now"], [0]);
    try {
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      $.steps = 0;
      _loop11: while (R.bool((R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) && R.bool((R.cmp(R.at($.m, "deadline"), $.now) <= 0)))) && R.bool((R.cmp(R.increment(R.slot($, "steps"), 1, true), 1200) < 0))))) {
        c.tick();
        $.at = R.copy(R.at($.m, "deadline"));
        const _loop12Source = R.list([0, 1]);
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.side = R.copy(_loop12Source[_loop12Key]);
          if (R.bool((R.bool(!R.bool(R.at(R.at($.m, "turn_done"), $.side))) && R.bool((R.cmp(R.at(R.at($.m, "side_deadlines"), $.side), $.at) <= 0))))) {
            if (R.bool((R.bool((R.cmp((R.num($.at) - R.num(R.at(R.at($.m, "seen"), $.side))), 15) > 0)) && R.bool(!R.eq((R.lookup(R.lookup($.m, "auto_turn", true), $.side, true) ?? 0), R.at($.m, "turn"), true))))) {
              R.child(R.child(R.slot($, "m"), "auto_turn"), $.side).value = R.copy(R.at($.m, "turn"));
              c.f.fcg_ai(R.slot($, "m"), $.side);
            }
            if (R.bool((R.cmp(R.at(R.at($.m, "side_deadlines"), $.side), $.at) <= 0))) {
              R.child(R.child(R.slot($, "m"), "turn_done"), $.side).value = true;
            }
          }
        }
        if (R.bool(!R.eq(R.at($.m, "result"), null, true))) {
          break _loop11;
        }
        if (R.bool((R.bool(R.at(R.at($.m, "turn_done"), 0)) && R.bool(R.at(R.at($.m, "turn_done"), 1))))) {
          c.f.fcg_turn(R.slot($, "m"), $.at);
        } else {
          c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.at);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_social_load", function rule_fcg_social_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","room","now"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.uid = R.int(R.at($.user, "uid"));
      $.social = R.dict(["match", null, "vars", R.record(), "mirrors", R.copy(c.f.fcg_mirrors($.uid, $.now))]);
      if (R.bool((R.bool(!R.bool($.room)) || R.bool(!R.eq(R.at($.room, "gruleset"), "FCG", true))))) {
        R.child(R.slot($, "data"), "live_match").value = null;
        return $.social;
      }
      $.vars = R.copy(c.f.json_decode(R.at($.room, "gamevars"), true));
      if (R.bool(!R.bool(c.f.is_array($.vars)))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.room, "gamevars"))))) {
          throw c.create("RuntimeException", ["⟪018932⟫"]);
        }
        $.vars = R.record();
      }
      R.modify(R.slot($, "vars"), "+", R.dict(["fcg_online", R.record(), "fcg_invites", R.record(), "fcg_reports", R.record()]));
      const _loop13Source = R.at($.vars, "fcg_online");
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.id = _loop13Key;
        $.p = R.copy(_loop13Source[_loop13Key]);
        if (R.bool((R.cmp(R.at($.p, "at"), (R.num($.now) - R.num(30))) < 0))) {
          R.remove(R.at($.vars, "fcg_online"), $.id);
        }
      }
      const _loop14Source = R.at($.vars, "fcg_invites");
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.id = _loop14Key;
        $.p = R.copy(_loop14Source[_loop14Key]);
        if (R.bool((R.cmp(R.at($.p, "expires"), $.now) < 0))) {
          R.remove(R.at($.vars, "fcg_invites"), $.id);
        }
      }
      R.child(R.child(R.slot($, "vars"), "fcg_online"), $.uid).value = R.dict([
        "uid", R.copy($.uid),
        "name", R.copy(R.at($.user, "username")),
        "at", R.copy($.now),
        "busy", (R.bool(!R.bool(!R.bool(R.lookup($.data, "run")))) || R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true)))))
      ]);
      R.child(R.slot($, "social"), "vars").value = R.copy($.vars);
      $.result = R.copy($.db.query((R.str((R.str(("SELECT data FROM " + R.str($.gtablepre) + "fcg_matches WHERE roomkey=")) + R.str(c.f.fcg_sql(c.f.fcg_room_key($.room))))) + R.str((" AND (p0=" + R.str($.uid) + " OR p1=" + R.str($.uid) + ") ORDER BY updated DESC,id DESC LIMIT 20")))));
      $.fallback = null;
      _loop15: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.m = R.copy(c.f.json_decode(R.at($.row, "data"), true));
        if (R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) || R.bool(!R.bool(R.lookup(R.lookup($.m, "ack", true), $.uid)))))) {
          R.child(R.slot($, "social"), "match").value = R.copy($.m);
          break _loop15;
        }
        if (R.bool(R.eq((R.lookup($.data, "live_match", true) ?? ""), R.at($.m, "id"), true))) {
          $.fallback = R.copy($.m);
        }
      }
      if (R.bool(!R.bool(R.at($.social, "match")))) {
        R.child(R.slot($, "social"), "match").value = R.copy($.fallback);
      }
      if (R.bool(R.at($.social, "match"))) {
        R.child(R.slot($, "data"), "live_match").value = R.copy(R.at(R.at($.social, "match"), "id"));
        R.alias(R.slot($, "m"), R.child(R.slot($, "social"), "match"));
        c.f.fcg_live_advance(R.slot($, "m"), $.now);
        $.side = R.copy(c.f.array_search($.uid, R.at($.m, "uids"), true));
        R.child(R.child(R.slot($, "m"), "seen"), $.side).value = R.copy($.now);
        if (R.bool(R.eq(R.at($.m, "result"), null, true))) {
          R.child(R.child(R.child(R.child(R.slot($, "social"), "vars"), "fcg_online"), $.uid), "busy").value = true;
        }
        c.f.fcg_live_write($.m, $.room, $.now);
      }
      return $.social;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_social_action", function rule_fcg_social_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["social","data","user","input","room","now"], [0,1,2]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.action = R.copy((R.lookup($.input, "action", true) ?? "status"));
      $.uid = R.int(R.at($.user, "uid"));
      R.alias(R.slot($, "m"), R.child(R.slot($, "social"), "match"));
      $.in_room = (R.bool($.room) && R.bool(R.eq(R.at($.room, "gruleset"), "FCG", true)));
      $.active = (R.bool($.m) && R.bool(R.eq(R.at($.m, "result"), null, true)));
      if (R.bool((R.bool(R.eq($.action, "set_options", true)) && R.bool($.active)))) {
        $.mode = R.copy((R.lookup($.input, "turn_mode", true) ?? null));
        if (R.bool(!R.bool(c.f.in_array($.mode, R.list(["instinct", "think"]), true)))) {
          throw c.create("InvalidArgumentException", ["⟪018628⟫"]);
        }
        R.child(R.slot($, "data"), "turn_mode").value = R.copy($.mode);
        c.f.fcg_set_turn_mode(R.slot($, "m"), c.f.array_search($.uid, R.at($.m, "uids"), true), $.mode, $.now);
        c.f.fcg_live_advance(R.slot($, "m"), $.now);
        c.f.fcg_live_write($.m, $.room, $.now);
        return true;
      }
      if (R.bool((R.bool((R.bool(R.eq($.action, "accept", true)) && R.bool($.m))) && R.bool(c.f.in_array((R.lookup($.input, "token", true) ?? ""), (R.lookup(R.lookup($.m, "recent", true), $.uid, true) ?? R.record()), true))))) {
        R.child(R.slot($, "data"), "match").value = null;
        return true;
      }
      if (R.bool((R.bool($.active) && R.bool(c.f.in_array($.action, R.list(["start", "mirror", "invite", "accept", "draft_enter"]), true))))) {
        throw c.create("InvalidArgumentException", ["⟪018933⟫"]);
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.action, "draft_enter", true)) && R.bool($.m))) && R.bool(!R.bool($.active)))) && R.bool(!R.eq((R.lookup($.data, "live_settled", true) ?? ""), R.at($.m, "id"), true))))) {
        throw c.create("InvalidArgumentException", ["⟪018934⟫"]);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "run")))) && R.bool(c.f.in_array($.action, R.list(["start", "mirror", "invite", "accept"]), true))))) {
        throw c.create("InvalidArgumentException", ["⟪018630⟫"]);
      }
      if (R.bool((R.bool(c.f.in_array($.action, R.list(["invite", "accept", "decline", "mirror", "sticker"]), true)) && R.bool(!R.bool($.in_room))))) {
        throw c.create("InvalidArgumentException", ["⟪018935⟫"]);
      }
      if (R.bool((R.bool((R.bool(c.f.in_array($.action, R.list(["invite", "accept", "mirror"]), true)) && R.bool(R.at($.data, "match")))) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))) {
        throw c.create("InvalidArgumentException", ["⟪018631⟫"]);
      }
      if (R.bool(c.f.in_array($.action, R.list(["invite", "accept", "decline"]), true))) {
        $.target = R.copy((R.lookup($.input, "uid", true) ?? null));
        if (R.bool((R.bool(!R.bool(c.f.is_int($.target))) || R.bool(R.eq($.target, $.uid, true))))) {
          throw c.create("InvalidArgumentException", ["⟪018936⟫"]);
        }
        if (R.bool(R.eq($.action, "decline", true))) {
          if (R.bool(R.eq((R.lookup(R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_invites", true), $.uid, true), "from", true) ?? null), $.target, true))) {
            R.remove(R.at(R.at($.social, "vars"), "fcg_invites"), $.uid);
          }
          return true;
        }
        $.peer = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.target) + " AND groupid>0 AND roomid=")) + R.str(R.int(R.at($.user, "roomid")))))));
        if (R.bool((R.bool(!R.bool($.peer)) || R.bool((R.cmp((R.lookup(R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_online", true), $.target, true), "at", true) ?? 0), (R.num($.now) - R.num(30))) < 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018937⟫"]);
        }
        $.peer_data = R.copy(c.f.fcg_load_account(R.at($.peer, "fcgdata")));
        c.f.fcg_expire_temp(R.slot($, "peer_data"), $.peer, $.now, c.f.fcg_room_key($.room));
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.peer_data, "run")))) || R.bool((R.bool(R.at($.peer_data, "match")) && R.bool(R.eq(R.at(R.at($.peer_data, "match"), "result"), null, true)))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_online", true), $.target, true), "busy"))))))) {
          throw c.create("InvalidArgumentException", ["⟪018938⟫"]);
        }
        c.f.fcg_validate_deck(R.at($.data, "deck"), c.f.fcg_collection($.data));
        c.f.fcg_validate_deck(R.at($.peer_data, "deck"), c.f.fcg_collection($.peer_data));
        if (R.bool(R.eq($.action, "invite", true))) {
          const _loop16Source = R.at(R.at($.social, "vars"), "fcg_invites");
          _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
            c.tick();
            $.invite = R.copy(_loop16Source[_loop16Key]);
            if (R.bool(R.eq(R.at($.invite, "from"), $.uid, true))) {
              throw c.create("InvalidArgumentException", ["⟪018939⟫"]);
            }
          }
          if (R.bool((R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_invites", true), $.target) != null))) {
            throw c.create("InvalidArgumentException", ["⟪018940⟫"]);
          }
          R.child(R.child(R.child(R.slot($, "social"), "vars"), "fcg_invites"), $.target).value = R.dict(["from", R.copy($.uid), "name", R.copy(R.at($.user, "username")), "expires", R.add($.now, 30)]);
        } else {
          $.invite = R.copy((R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_invites", true), $.uid, true) ?? null));
          if (R.bool((R.bool(!R.bool($.invite)) || R.bool(!R.eq(R.at($.invite, "from"), $.target, true))))) {
            throw c.create("InvalidArgumentException", ["⟪018941⟫"]);
          }
          $.m = R.dict([
            "id", R.copy(c.f.bin2hex(c.f.random_bytes(12))),
            "live", true,
            "pvp", true,
            "uids", R.list([R.copy($.target), R.copy($.uid)]),
            "names", R.list([R.copy(R.at($.peer, "username")), R.copy(R.at($.user, "username"))]),
            "turn", 1,
            "deadline", R.add($.now, 10),
            "extension", 0,
            "sides", R.list([R.copy(c.f.fcg_side(R.at($.peer_data, "deck"), 100)), R.copy(c.f.fcg_side(R.at($.data, "deck"), 100))]),
            "decks", R.list([R.copy(R.at($.peer_data, "deck")), R.copy(R.at($.data, "deck"))]),
            "seen", R.list([R.copy($.now), R.copy($.now)]),
            "last_spell", null,
            "result", null,
            "ack", R.record(),
            "recent", R.record(),
            "log", R.list(["⟪018942⟫"]),
            "stickers", R.record()
          ]);
          R.child(R.slot($, "m"), "turn_modes").value = R.list([R.copy(R.at($.peer_data, "turn_mode")), R.copy(R.at($.data, "turn_mode"))]);
          c.f.fcg_reset_turn_timers(R.slot($, "m"), $.now);
          R.child(R.child(R.slot($, "m"), "recent"), $.uid).value = R.list([R.copy(R.at($.input, "token"))]);
          R.child(R.slot($, "data"), "live_match").value = R.copy(R.at($.m, "id"));
          R.child(R.slot($, "data"), "match").value = null;
          R.child(R.slot($, "data"), "live_reward").value = null;
          const _loop17Source = R.at(R.at($.social, "vars"), "fcg_invites");
          _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
            c.tick();
            $.to = _loop17Key;
            $.pending = R.copy(_loop17Source[_loop17Key]);
            if (R.bool((R.bool(c.f.in_array(R.int($.to), R.at($.m, "uids"), true)) || R.bool(c.f.in_array(R.at($.pending, "from"), R.at($.m, "uids"), true))))) {
              R.remove(R.at(R.at($.social, "vars"), "fcg_invites"), $.to);
            }
          }
          const _loop18Source = R.at($.m, "uids");
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.id = R.copy(_loop18Source[_loop18Key]);
            R.child(R.child(R.child(R.child(R.slot($, "social"), "vars"), "fcg_online"), $.id), "busy").value = true;
          }
          c.f.fcg_live_write($.m, $.room, $.now);
        }
        return true;
      }
      if (R.bool(R.eq($.action, "mirror", true))) {
        $.id = R.copy((R.lookup($.input, "uid", true) ?? null));
        $.mirror = R.copy((R.bool(c.f.is_int($.id)) ? (R.lookup(R.lookup($.social, "mirrors", true), $.id, true) ?? null) : null));
        if (R.bool(!R.bool($.mirror))) {
          throw c.create("InvalidArgumentException", ["⟪018943⟫"]);
        }
        c.f.fcg_validate_deck(R.at($.data, "deck"), c.f.fcg_collection($.data));
        R.child(R.slot($, "data"), "match").value = R.copy(c.f.fcg_new_match(R.at($.data, "deck"), 0, $.now, false, null, R.at($.data, "turn_mode")));
        R.alias(R.slot($, "solo"), R.child(R.slot($, "data"), "match"));
        R.child(R.slot($, "solo"), "sides").value = R.list([R.copy(c.f.fcg_side(R.at($.data, "deck"), 100)), R.copy(c.f.fcg_side(R.at($.mirror, "deck"), 100))]);
        R.child(R.slot($, "solo"), "drop_pool").value = R.copy(R.at($.mirror, "deck"));
        R.child(R.slot($, "solo"), "pvp").value = true;
        R.child(R.slot($, "solo"), "opponent_uid").value = R.copy($.id);
        R.child(R.slot($, "solo"), "names").value = R.list([R.copy(R.at($.user, "username")), (R.str((R.str("✦") + R.str(R.at($.mirror, "name")))) + R.str("⟪018944⟫"))]);
        c.f.fcg_reset_turn_timers(R.slot($, "solo"), $.now);
        R.child(R.slot($, "solo"), "log").value = R.list(["⟪018945⟫"]);
        R.child(R.slot($, "data"), "live_match").value = null;
        $.m = null;
        R.child(R.slot($, "data"), "last_reward").value = null;
        return true;
      }
      if (R.bool((R.bool(c.f.in_array($.action, R.list(["start", "draft_enter"]), true)) && R.bool(!R.bool($.active))))) {
        $.m = null;
        return false;
      }
      if (R.bool((R.bool($.m) && R.bool(c.f.in_array($.action, R.list(["play", "discard", "destroy", "surrender", "sticker", "end_turn"]), true))))) {
        if (R.bool(!R.eq((R.lookup($.input, "match", true) ?? ""), R.at($.m, "id"), true))) {
          throw c.create("InvalidArgumentException", ["⟪018946⟫"]);
        }
        if (R.bool(c.f.in_array(R.at($.input, "token"), (R.lookup(R.lookup($.m, "recent", true), $.uid, true) ?? R.record()), true))) {
          return true;
        }
        if (R.bool((R.bool(!R.eq(R.at($.m, "result"), null, true)) && R.bool(!R.eq($.action, "sticker", true))))) {
          throw c.create("InvalidArgumentException", ["⟪018947⟫"]);
        }
        $.side = R.copy(c.f.array_search($.uid, R.at($.m, "uids"), true));
        c.f.fcg_duel_action(R.slot($, "m"), $.side, $.input, $.now);
        R.child(R.child(R.child(R.slot($, "m"), "recent"), $.uid)).value = R.copy(R.at($.input, "token"));
        R.child(R.child(R.slot($, "m"), "recent"), $.uid).value = R.copy(c.f.array_slice(R.at(R.at($.m, "recent"), $.uid), (-R.num(20))));
        c.f.fcg_live_write($.m, $.room, $.now);
        return true;
      }
      if (R.bool(R.eq($.action, "sticker", true))) {
        if (R.bool((R.bool(!R.bool(R.at($.data, "match"))) || R.bool(!R.eq((R.lookup($.input, "match", true) ?? ""), R.at(R.at($.data, "match"), "id"), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018948⟫"]);
        }
        c.f.fcg_duel_action(R.child(R.slot($, "data"), "match"), 0, $.input, $.now);
        return true;
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_duel_action", function rule_fcg_duel_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","input","now"], [0]);
    try {
      $.action = R.copy(R.at($.input, "action"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      if (R.bool(c.f.in_array($.action, R.list(["play", "discard", "destroy", "end_turn"]), true))) {
        if (R.bool(!R.eq((R.lookup($.input, "turn", true) ?? null), R.at($.m, "turn"), true))) {
          throw c.create("InvalidArgumentException", ["⟪018949⟫"]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.m, "turn_done", true), $.side))))) {
          throw c.create("InvalidArgumentException", ["⟪018907⟫"]);
        }
      }
      if (R.bool((R.bool(R.eq($.action, "play", true)) || R.bool(R.eq($.action, "discard", true))))) {
        $.slot = R.copy((R.lookup($.input, "slot", true) ?? null));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup($.s, "hand", true), $.slot) != null))))) || R.bool(!R.eq((R.lookup($.input, "turn", true) ?? null), R.at($.m, "turn"), true)))) || R.bool(!R.eq((R.lookup($.input, "card", true) ?? null), R.at(R.at($.s, "hand"), $.slot), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018950⟫"]);
        }
        if (R.bool(R.eq($.action, "play", true))) {
          c.f.fcg_play(R.slot($, "m"), $.side, $.slot);
        } else {
          c.f.fcg_discard_slot(R.slot($, "m"), $.side, $.slot);
        }
      } else if (R.bool(R.eq($.action, "destroy", true))) {
        R.child(R.slot($, "s"), "monster").value = null;
        c.f.fcg_log(R.slot($,"m"),cardLine(c,$.m,$.side,"fcgDismiss"));
      } else if (R.bool(R.eq($.action, "end_turn", true))) {
        c.f.fcg_end_turn(R.slot($, "m"), $.side, $.now);
      } else if (R.bool(R.eq($.action, "surrender", true))) {
        R.child(R.slot($, "m"), "result").value = R.copy((R.bool(R.eq($.side, 0, true)) ? "loss" : "win"));
        c.f.fcg_log(R.slot($,"m"),cardLine(c,$.m,$.side,"fcgSurrender"));
        if (R.bool((R.bool(!R.bool(R.lookup($.m, "pvp"))) && R.bool((R.lookup($.m, "opponent") != null))))) {
          $.opp = R.copy((R.lookup(c.f.fcg_opponents(), R.at($.m, "opponent"), true) ?? null));
          if (R.bool((R.bool($.opp) && R.bool(!R.bool(!R.bool(R.lookup($.opp, "on_player_loss"))))))) {
            c.f.fcg_log(R.slot($, "m"), R.at($.opp, "on_player_loss"));
          }
        }
      } else if (R.bool(R.eq($.action, "sticker", true))) {
        $.id = R.copy((R.lookup($.input, "sticker", true) ?? null));
        if (R.bool((R.bool(!R.bool(c.f.is_int($.id))) || R.bool(!R.bool((R.lookup(c.f.fcg_stickers(), $.id) != null)))))) {
          throw c.create("InvalidArgumentException", ["⟪018953⟫"]);
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.m, "stickers", true), $.side) != null)) && R.bool((R.cmp((R.num($.now) - R.num(R.at(R.at(R.at($.m, "stickers"), $.side), "at"))), 3) < 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018954⟫"]);
        }
        R.child(R.child(R.slot($, "m"), "stickers"), $.side).value = R.dict(["id", R.copy($.id), "at", R.copy($.now)]);
      }
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_social_settle", function rule_fcg_social_settle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["social","data","user","room","now"], [0,1,2]);
    try {
      R.alias(R.slot($, "m"), R.child(R.slot($, "social"), "match"));
      if (R.bool((R.bool((R.bool(!R.bool($.m)) || R.bool(R.eq(R.at($.m, "result"), null, true)))) || R.bool(R.eq((R.lookup($.data, "live_settled", true) ?? ""), R.at($.m, "id"), true))))) {
        return null;
      }
      $.side = R.copy(c.f.array_search(R.int(R.at($.user, "uid")), R.at($.m, "uids"), true));
      R.child(R.slot($, "data"), "live_settled").value = R.copy(R.at($.m, "id"));
      R.increment(R.child(R.slot($, "data"), "played"), 1, true);
      $.win = R.eq(R.at($.m, "result"), (R.bool(R.eq($.side, 0, true)) ? "win" : "loss"), true);
      if (R.bool($.win)) {
        R.child(R.slot($, "data"), "live_reward").value = R.copy(c.f.fcg_pvp_reward(R.slot($, "data"), R.slot($, "user"), R.at(R.at($.m, "uids"), (R.num(1) - R.num($.side))), R.at(R.at($.m, "decks"), (R.num(1) - R.num($.side))), $.now, c.f.fcg_room_key($.room)));
      } else {
        R.child(R.slot($, "data"), "live_reward").value = null;
      }
      $.uid = R.int(R.at($.user, "uid"));
      R.alias(R.slot($, "online"), R.child(R.child(R.child(R.slot($, "social"), "vars"), "fcg_online"), $.uid));
      $.streak = R.copy((R.lookup($.data, "pvp_streak", true) ?? R.dict(["key", "", "wins", 0])));
      if (R.bool(!R.eq(R.at($.streak, "key"), c.f.fcg_room_key($.room), true))) {
        $.streak = R.dict(["key", R.copy(c.f.fcg_room_key($.room)), "wins", 0]);
      }
      R.child(R.slot($, "streak"), "wins").value = R.copy((R.bool($.win) ? R.add(R.at($.streak, "wins"), 1) : 0));
      R.child(R.slot($, "data"), "pvp_streak").value = R.copy($.streak);
      if (R.bool((R.cmp(R.at($.streak, "wins"), 3) >= 0))) {
        R.child(R.child(R.child(R.slot($,"social"),"vars"),"fcg_reports")).value=R.dict(["at",$.now,"text",event("fcgStreak",{actor:$.user.username,wins:$.streak.wins})]);
        R.child(R.child(R.slot($, "social"), "vars"), "fcg_reports").value = R.copy(c.f.array_slice(R.at(R.at($.social, "vars"), "fcg_reports"), (-R.num(5))));
      }
      R.child(R.slot($, "online"), "busy").value = false;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_social_save", function rule_fcg_social_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["social","data","user","room","now"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool((R.bool(!R.bool($.room)) || R.bool(!R.eq(R.at($.room, "gruleset"), "FCG", true))))) {
        return null;
      }
      R.child(R.child(R.child(R.child(R.slot($, "social"), "vars"), "fcg_online"), R.int(R.at($.user, "uid"))), "busy").value = (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "run")))) || R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true)))))) || R.bool((R.bool(R.at($.social, "match")) && R.bool(R.eq(R.at(R.at($.social, "match"), "result"), null, true)))));
      if (R.bool((R.bool(R.at($.social, "match")) && R.bool(R.eq((R.lookup($.data, "live_settled", true) ?? ""), R.at(R.at($.social, "match"), "id"), true))))) {
        R.child(R.child(R.child(R.slot($, "social"), "match"), "ack"), R.int(R.at($.user, "uid"))).value = true;
        c.f.fcg_live_write(R.at($.social, "match"), $.room, $.now);
      }
      $.db.query((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "game SET gamevars=")) + R.str(c.f.fcg_sql(c.f.fcg_json(R.at($.social, "vars")))))) + R.str(" WHERE groomid="))) + R.str(R.int(R.at($.room, "groomid")))));
      $.db.query((R.str(("DELETE FROM " + R.str($.gtablepre) + "fcg_matches WHERE updated<")) + R.str((R.num($.now) - R.num(86400)))));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_social_public", function rule_fcg_social_public(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","social","data","user","room","now"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.child(R.slot($, "state"), "online").value = R.record();
      R.child(R.slot($, "state"), "invite").value = R.copy((R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_invites", true), R.int(R.at($.user, "uid")), true) ?? null));
      R.child(R.slot($, "state"), "reports").value = R.copy((R.lookup(R.lookup($.social, "vars", true), "fcg_reports", true) ?? R.record()));
      if (R.bool((R.bool($.room) && R.bool(R.eq(R.at($.room, "gruleset"), "FCG", true))))) {
        $.members = R.copy($.db.query((R.str((R.str(("SELECT uid FROM " + R.str($.gtablepre) + "users WHERE roomid=")) + R.str(R.int(R.at($.user, "roomid"))))) + R.str(" AND groupid>0"))));
        _loop19: while (R.bool(($.row = R.copy($.db.fetch_array($.members))))) {
          c.tick();
          if (R.bool((R.bool(!R.eq(R.int(R.at($.row, "uid")), R.int(R.at($.user, "uid")), true)) && R.bool((R.lookup(R.lookup(R.lookup($.social, "vars", true), "fcg_online", true), R.at($.row, "uid")) != null))))) {
            R.child(R.child(R.slot($, "state"), "online")).value = R.copy(R.at(R.at(R.at($.social, "vars"), "fcg_online"), R.at($.row, "uid")));
          }
        }
      }
      $.mirrors = R.copy(c.f.array_values(R.at($.social, "mirrors")));
      c.f.usort(R.slot($, "mirrors"), (() => {
        const _captured = R.scope();
        _captured.now = R.copy($.now);
        _captured.user = R.copy($.user);
        return function rule_closure_include_fcg_social_php_344(..._args) {
          const $ = R.bindArgs(_captured, _args, ["a","b"]);
          return c.f.strcmp(c.f.md5((R.str((R.str((R.str((R.str(R.at($.a, "uid")) + R.str(":"))) + R.str(R.at($.user, "uid")))) + R.str(":"))) + R.str(c.f.intdiv($.now, 60)))), c.f.md5((R.str((R.str((R.str((R.str(R.at($.b, "uid")) + R.str(":"))) + R.str(R.at($.user, "uid")))) + R.str(":"))) + R.str(c.f.intdiv($.now, 60)))));
          return null;
        };
      })());
      R.child(R.slot($, "state"), "mirrors").value = R.record();
      const _loop20Source = c.f.array_slice($.mirrors, 0, 4);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.mirror = R.copy(_loop20Source[_loop20Key]);
        R.child(R.slot($, "mirror"), "count").value = R.copy(c.f.count(R.at($.mirror, "deck")));
        R.remove($.mirror, "deck");
        R.remove($.mirror, "scope");
        R.child(R.child(R.slot($, "state"), "mirrors")).value = R.copy($.mirror);
      }
      if (R.bool(R.at($.social, "match"))) {
        $.m = R.copy(R.at($.social, "match"));
        $.side = R.copy(c.f.array_search(R.int(R.at($.user, "uid")), R.at($.m, "uids"), true));
        c.f.fcg_public_timers(R.slot($, "m"), $.side);
        if (R.bool(R.eq($.side, 1, true))) {
          R.child(R.slot($, "m"), "sides").value = R.list([R.copy(R.at(R.at($.m, "sides"), 1)), R.copy(R.at(R.at($.m, "sides"), 0))]);
          R.child(R.slot($, "m"), "names").value = R.list([R.copy(R.at(R.at($.m, "names"), 1)), R.copy(R.at(R.at($.m, "names"), 0))]);
          R.child(R.slot($, "m"), "stickers").value = R.list([R.copy((R.lookup(R.lookup($.m, "stickers", true), 1, true) ?? null)), R.copy((R.lookup(R.lookup($.m, "stickers", true), 0, true) ?? null))]);
          if (R.bool((R.bool(R.at($.m, "result")) && R.bool(!R.eq(R.at($.m, "result"), "draw", true))))) {
            R.child(R.slot($, "m"), "result").value = R.copy((R.bool(R.eq(R.at($.m, "result"), "win", true)) ? "loss" : "win"));
          }
        }
        R.child(R.slot($, "m"), "reward").value = R.copy((R.bool(R.eq(R.at($.m, "result"), "win", true)) ? (R.lookup($.data, "live_reward", true) ?? null) : null));
        const _loop21Source = R.at($.m, "sides");
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.i = _loop21Key;
          R.alias(R.slot($, "s"), R.slot(_loop21Source, _loop21Key));
          c.f.fcg_public_side(R.slot($, "s"), R.eq($.i, 1, true));
        }
        R.remove($, "s");
        R.remove($.m, "uids");
        R.remove($.m, "decks");
        R.remove($.m, "seen");
        R.remove($.m, "recent");
        R.remove($.m, "ack");
        R.remove($.m, "auto_turn");
        R.child(R.slot($, "state"), "match").value = R.copy($.m);
      }
      return $.state;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_stickers", function rule_fcg_stickers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      1, "⟪018957⟫",
      2, "⟪018958⟫",
      8, "⟪018959⟫",
      9, "⟪018960⟫",
      12, "⟪018961⟫",
      16, "⟪018962⟫",
      22, "⟪018963⟫",
      24, "⟪018964⟫",
      28, "⟪018965⟫",
      30, "⟪018966⟫",
      33, "⟪001019⟫",
      36, "⟪018967⟫"
    ]);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
