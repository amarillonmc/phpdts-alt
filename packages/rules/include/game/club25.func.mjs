import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/club25.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("club25_config", function rule_club25_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.include(c.f.config("club25cfg", 1), $, false, false);
    return null;
  });
  c.declare("club25_slot_item", function rule_club25_slot_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"]);
    $.prefix = R.copy((R.bool(R.eq($.slot, "wep", true)) ? "wep" : (R.str("itm") + R.str($.slot))));
    $.row = R.record();
    const _loop1Source = R.dict(["itm", "", "itmk", "k", "itme", "e", "itms", "s", "itmsk", "sk", "itmpara", "para"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.suffix = R.copy(_loop1Source[_loop1Key]);
      R.child(R.slot($, "row"), $.key).value = R.copy((R.lookup($.data, (R.bool(R.eq($.slot, "wep", true)) ? (R.str($.prefix) + R.str($.suffix)) : (R.str($.key) + R.str($.slot))), true) ?? ""));
    }
    return $.row;
    return null;
  });
  c.declare("club25_consume_slot", function rule_club25_consume_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","amount"], [0]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.key = R.copy((R.bool(R.eq($.slot, "wep", true)) ? "weps" : (R.str("itms") + R.str($.slot))));
      if (R.bool((R.bool(!R.eq(R.at($.data, $.key), $.nosta, true)) && R.bool((R.cmp(R.at($.data, $.key), $.amount) > 0))))) {
        R.modify(R.child(R.slot($, "data"), $.key), "-", $.amount);
        return null;
      }
      const _loop2Source = R.dict(["itm", "", "itmk", "k", "itme", "e", "itms", "s", "itmsk", "sk", "itmpara", "para"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.field = _loop2Key;
        $.suffix = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "data"), (R.bool(R.eq($.slot, "wep", true)) ? (R.str("wep") + R.str($.suffix)) : (R.str($.field) + R.str($.slot)))).value = R.copy((R.bool(c.f.in_array($.field, R.list(["itme", "itms"]))) ? 0 : ""));
      }
      if (R.bool(R.eq($.slot, "wep", true))) {
        c.f.reload_equip_items(R.slot($, "data"));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "setitems"))))) {
          c.f.process_set_item_effects(R.slot($, "data"));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_owned", function rule_club25_owned(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","pid"]);
    $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
    if (R.bool((R.lookup($.para, "c25_ground_owner") != null))) {
      return R.eq(R.int(R.at($.para, "c25_ground_owner")), R.int($.pid), true);
    }
    const _loop3Source = R.list(["c25_mine", "c25_hide", "c25_trip"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.key = R.copy(_loop3Source[_loop3Key]);
      if (R.bool((R.bool((R.lookup(R.lookup($.para, $.key, true), "owner") != null)) && R.bool(R.eq(R.int(R.at(R.at($.para, $.key), "owner")), R.int($.pid), true))))) {
        return true;
      }
    }
    return (R.bool((R.bool(c.f.preg_match("/^(TO|P)/", R.at($.item, "itmk"))) && R.bool(c.f.is_numeric(R.at($.item, "itmsk"))))) && R.bool(R.eq(R.int(R.at($.item, "itmsk")), R.int($.pid), true)));
    return null;
  });
  c.declare("club25_food", function rule_club25_food(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
    return (R.bool(c.f.preg_match("/^P[HSB][12]?$/", R.at($.item, "itmk"))) || R.bool((R.bool(c.f.in_array(R.at($.item, "itmk"), R.list(["HH", "HS", "HB"]))) && R.bool(!R.bool(!R.bool(R.lookup($.para, "c25_hide")))))));
    return null;
  });
  c.declare("club25_place_trap", function rule_club25_place_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","item"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.cfg = R.copy(c.f.club25_config());
      $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
      R.child(R.slot($, "item"), "itmk").value = R.copy(c.f.str_replace("TN", "TO", R.at($.item, "itmk")));
      R.child(R.slot($, "item"), "itms").value = 1;
      R.child(R.slot($, "item"), "itmsk").value = R.int(R.at($.data, "pid"));
      R.child(R.slot($, "item"), "pls").value = R.int(R.at($.data, "pls"));
      $.copies = 0;
      if (R.bool(R.eq(R.at($.item, "itmk"), "TO", true))) {
        $.old = R.copy((R.lookup($.para, "c25_mine", true) ?? R.record()));
        R.child(R.slot($, "para"), "c25_mine").value = R.dict([
          "owner", R.int(R.at($.data, "pid")),
          "bonus", R.copy((R.bool((R.lookup($.old, "bonus") != null)) ? R.int(R.at($.old, "bonus")) : c.f.max(0, R.int(c.f.floor((R.num(R.at($.data, "wd")) * R.num(R.at($.cfg, "trap_wd_rate")))))))),
          "copy", R.copy((R.bool(!R.bool(!R.bool(R.lookup($.old, "copy")))) ? 1 : 0)),
          "pgroup", R.int(R.at($.data, "pgroup"))
        ]);
        if (R.bool((R.bool(!R.bool(R.lookup($.old, "spread"))) && R.bool(!R.bool(R.lookup($.old, "copy")))))) {
          $.copies = R.copy(R.at($.cfg, "copy_count"));
        }
        R.child(R.child(R.slot($, "para"), "c25_mine"), "spread").value = 1;
      }
      R.child(R.slot($, "item"), "itmpara").value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
      $.db.array_insert((R.str($.tablepre) + R.str("maptrap")), $.item);
      _loop4: for (($.i = 0); R.bool(((R.cmp($.i, $.copies) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.child = R.copy($.item);
        R.child(R.slot($, "child"), "itm").value = "⟦i02633⟧";
        R.child(R.slot($, "child"), "itme").value = R.copy(c.f.max(1, R.int(c.f.floor((R.num(R.at($.item, "itme")) * R.num(R.at($.cfg, "copy_rate")))))));
        R.child(R.child(R.slot($, "para"), "c25_mine"), "copy").value = 1;
        R.child(R.child(R.slot($, "para"), "c25_mine"), "bonus").value = R.int(c.f.floor((R.num(R.at(R.at(c.f.get_itmpara(R.at($.item, "itmpara")), "c25_mine"), "bonus")) * R.num(R.at($.cfg, "copy_rate")))));
        R.child(R.slot($, "child"), "itmpara").value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
        $.db.array_insert((R.str($.tablepre) + R.str("maptrap")), $.child);
      }
      if (R.bool(c.f.function_exists("daily_bingo_event"))) {
        c.f.daily_bingo_event(R.slot($, "data"), 711);
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "c25_catstep").value = 1;
      R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪019409⟫") + R.str(c.f.htmlspecialchars(R.at($.item, "itm"), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("⟪019410⟫"))) + R.str((R.bool($.copies) ? (R.str((R.str("⟪019411⟫") + R.str($.copies))) + R.str("⟪019412⟫")) : "")))) + R.str("⟪019413⟫<br>")));
      if (R.bool(c.f.function_exists("ai93_trigger"))) {
        c.f.ai93_trigger(3, $.data);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_deploy", function rule_club25_deploy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","count"], [0]);
    if (_args.length <= 2) $.count = 1;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.preg_match("/^[0-6]$/", R.str($.slot)))) || R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot)))))))) {
        return false;
      }
      $.item = R.copy(c.f.club25_slot_item($.data, $.slot));
      $.para = R.copy(c.f.get_itmpara(R.at($.item, "itmpara")));
      if (R.bool((R.bool(c.f.in_array("v", c.f.get_itmsk_array(R.at($.item, "itmsk")))) || R.bool(c.f.in_array("V", c.f.get_itmsk_array(R.at($.item, "itmsk"))))))) {
        R.modify(R.slot($, "log"), ".", "⟪019414⟫<br>");
        return false;
      }
      $.count = R.copy(c.f.max(1, c.f.min(3, R.int($.count))));
      if (R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "TN"), 0, true))) {
        if (R.bool(R.eq(R.at($.item, "itms"), $.nosta, true))) {
          $.count = 1;
        } else {
          $.count = R.copy(c.f.min($.count, R.int(R.at($.item, "itms"))));
        }
        _loop5: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          c.f.club25_place_trap(R.slot($, "data"), $.item);
        }
        if (R.bool(!R.eq(R.at($.item, "itms"), $.nosta, true))) {
          c.f.club25_consume_slot(R.slot($, "data"), $.slot, $.count);
        }
      } else {
        if (R.bool((R.bool(!R.bool(c.f.club25_food($.item))) && R.bool(!R.bool(R.lookup($.para, "c25_trip")))))) {
          R.modify(R.slot($, "log"), ".", "⟪019415⟫<br>");
          return false;
        }
        R.child(R.slot($, "para"), "c25_ground_group").value = R.int(R.at($.data, "pgroup"));
        R.child(R.slot($, "para"), "c25_ground_owner").value = R.int(R.at($.data, "pid"));
        R.child(R.slot($, "item"), "itmpara").value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
        R.child(R.slot($, "item"), "pls").value = R.int(R.at($.data, "pls"));
        $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.item);
        c.f.club25_consume_slot(R.slot($, "data"), $.slot, (R.bool(R.eq(R.at($.item, "itms"), $.nosta, true)) ? 1 : R.at($.item, "itms")));
        R.child(R.child(R.slot($, "data"), "clbpara"), "c25_catstep").value = 1;
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪019416⟫") + R.str(c.f.htmlspecialchars(R.at($.item, "itm"), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("⟪019417⟫<br>")));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_board", function rule_club25_board(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      if (R.bool(!R.eq((R.lookup($.data, "club", true) ?? 0), 25))) {
        return R.record();
      }
      $.rows = R.record();
      const _loop6Source = R.dict(["trap", "maptrap", "item", "mapitem"]);
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.source = _loop6Key;
        $.table = R.copy(_loop6Source[_loop6Key]);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + R.str($.table) + " WHERE itms != '0'")));
        _loop7: while (R.bool(($.item = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
          $.owned = R.copy(c.f.club25_owned($.item, R.at($.data, "pid")));
          $.group = R.copy((R.lookup(R.lookup($.para, "c25_mine", true), "pgroup", true) ?? (R.lookup($.para, "c25_ground_group", true) ?? null)));
          $.local = (R.bool(R.eq(R.int(R.at($.item, "pls")), R.int(R.at($.data, "pls")), true)) && R.bool((R.bool(R.eq($.group, null, true)) || R.bool(R.eq(R.int($.group), R.int(R.at($.data, "pgroup")), true)))));
          $.food = (R.bool(R.eq($.source, "item", true)) && R.bool(c.f.club25_food($.item)));
          $.net = (R.bool($.local) && R.bool((R.bool((R.bool(R.eq($.source, "trap", true)) && R.bool(R.eq(R.at($.item, "itmk"), "TO", true)))) || R.bool($.food))));
          if (R.bool((R.bool(!R.bool($.owned)) && R.bool(!R.bool($.net))))) {
            continue _loop7;
          }
          $.labels = R.record();
          if (R.bool(R.eq($.source, "trap", true))) {
            R.child(R.slot($, "labels")).value = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "c25_mine", true), "copy")))) ? "⟪019418⟫" : "⟦i00567⟧"));
          }
          if (R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "P"), 0, true))) {
            R.child(R.slot($, "labels")).value = "⟪019419⟫";
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.para, "c25_hide"))))) {
            R.child(R.slot($, "labels")).value = "⟪001140⟫";
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.para, "c25_trip"))))) {
            R.child(R.slot($, "labels")).value = "⟪001156⟫";
          }
          $.place = R.copy((R.lookup($.plsinfo, R.at($.item, "pls"), true) ?? "⟪019139⟫"));
          if (R.bool(($.group != null && R.lookup(R.lookup($.hplsinfo, $.group, true), R.at($.item, "pls")) != null))) {
            $.place = R.copy(R.at(R.at($.hplsinfo, $.group), R.at($.item, "pls")));
          }
          R.child(R.slot($, "rows")).value = R.dict([
            "key", R.copy((R.bool(R.eq($.source, "trap", true)) ? (R.str("t") + R.str(R.at($.item, "tid"))) : (R.str("i") + R.str(R.at($.item, "iid"))))),
            "kind", R.copy(c.f.implode(" / ", $.labels)),
            "source", R.copy((R.bool(R.eq($.source, "trap", true)) ? "trap" : (R.bool($.food) ? "food" : "item"))),
            "name", R.copy(R.at($.item, "itm")),
            "effect", R.copy(R.at($.item, "itme")),
            "count", R.copy(R.at($.item, "itms")),
            "place", R.copy($.place),
            "pls", R.int(R.at($.item, "pls")),
            "local", R.copy($.local),
            "owned", R.copy($.owned),
            "can_net", R.copy($.net)
          ]);
        }
      }
      return $.rows;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_ground_take", function rule_club25_ground_take(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","data","owned","one"]);
    if (_args.length <= 2) $.owned = false;
    if (_args.length <= 3) $.one = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.key))) || R.bool(!R.bool(c.f.preg_match("/^([ti])([1-9][0-9]*)$/", $.key, R.slot($, "m"))))))) {
        return false;
      }
      $.table = R.copy((R.bool(R.eq(R.at($.m, 1), "t", true)) ? "maptrap" : "mapitem"));
      $.field = R.copy((R.bool(R.eq(R.at($.m, 1), "t", true)) ? "tid" : "iid"));
      $.id = R.int(R.at($.m, 2));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + R.str($.table) + " WHERE " + R.str($.field) + "='" + R.str($.id) + "'")));
      $.item = R.copy($.db.fetch_array($.result));
      if (R.bool((R.bool((R.bool(!R.bool($.item)) || R.bool(!R.bool(R.lookup($.item, "itms"))))) || R.bool(!R.eq(R.int(R.at($.item, "pls")), R.int(R.at($.data, "pls")), true))))) {
        return false;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
      $.group = R.copy((R.lookup(R.lookup($.para, "c25_mine", true), "pgroup", true) ?? (R.lookup($.para, "c25_ground_group", true) ?? null)));
      if (R.bool((R.bool(!R.eq($.group, null, true)) && R.bool(!R.eq(R.int($.group), R.int(R.at($.data, "pgroup")), true))))) {
        return false;
      }
      if (R.bool((R.bool($.owned) && R.bool(!R.bool(c.f.club25_owned($.item, R.at($.data, "pid"))))))) {
        return false;
      }
      $.db.query((R.str((R.str(("DELETE FROM " + R.str($.tablepre) + R.str($.table) + " WHERE " + R.str($.field) + "='" + R.str($.id) + "' AND pls='")) + R.str(R.int(R.at($.data, "pls"))))) + R.str("'")));
      if (R.bool(!R.bool($.db.affected_rows()))) {
        return false;
      }
      R.remove($.item, $.field);
      if (R.bool((R.bool((R.bool($.one) && R.bool(R.eq($.table, "mapitem", true)))) && R.bool((R.bool(R.eq(R.at($.item, "itms"), $.nosta, true)) || R.bool((R.cmp(R.int(R.at($.item, "itms")), 1) > 0))))))) {
        $.rest = R.copy($.item);
        if (R.bool(!R.eq(R.at($.rest, "itms"), $.nosta, true))) {
          R.increment(R.child(R.slot($, "rest"), "itms"), -1, true);
        }
        R.remove($.para, "c25_hide");
        R.child(R.slot($, "para"), "c25_poison_done").value = 1;
        R.child(R.slot($, "rest"), "itmpara").value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
        $.db.array_insert((R.str($.tablepre) + R.str($.table)), $.rest);
        R.child(R.slot($, "item"), "itms").value = 1;
      }
      R.child(R.slot($, "item"), "source").value = R.copy((R.bool(R.eq($.table, "maptrap", true)) ? "trap" : "food"));
      return $.item;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_net_take", function rule_club25_net_take(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","target","input"], [0,1]);
    if (_args.length <= 2) $.input = "";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq((R.lookup($.actor, "club", true) ?? 0), 25)) || R.bool((R.cmp(R.at($.actor, "hp"), 0) <= 0)))) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)))) || R.bool(!R.eq(R.int(R.at($.actor, "pls")), R.int(R.at($.target, "pls")), true)))) || R.bool(!R.eq(R.int(R.at($.actor, "pgroup")), R.int(R.at($.target, "pgroup")), true)))) || R.bool(R.eq(R.int(R.at($.actor, "pid")), R.int(R.at($.target, "pid")), true)))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.actor, "teamID")))) && R.bool(R.eq(R.at($.actor, "teamID"), R.at($.target, "teamID"), true))))))) {
        return false;
      }
      $.chosen = null;
      const _loop8Source = c.f.club25_board($.actor);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.row = R.copy(_loop8Source[_loop8Key]);
        if (R.bool((R.bool(!R.bool(R.at($.row, "can_net"))) || R.bool((R.bool(!R.bool(R.at($.target, "type"))) && R.bool(!R.eq(R.at($.row, "source"), "trap", true))))))) {
          continue _loop8;
        }
        if (R.bool((R.bool(!R.eq($.input, "", true)) && R.bool(!R.eq($.input, R.at($.row, "key"), true))))) {
          continue _loop8;
        }
        $.chosen = R.copy($.row);
        break _loop8;
      }
      if (R.bool(!R.bool($.chosen))) {
        R.modify(R.slot($, "log"), ".", "⟪019420⟫<br>");
        return false;
      }
      return c.f.club25_ground_take(R.at($.chosen, "key"), $.actor, false, true);
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_skill", function rule_club25_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data","input"], [1]);
    if (_args.length <= 2) $.input = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "c25_count"), R.slot(c.globals, "c25_count"));
      R.alias(R.slot($, "c25_kind"), R.slot(c.globals, "c25_kind"));
      R.alias(R.slot($, "c25_target"), R.slot(c.globals, "c25_target"));
      $.actions = R.dict(["c25_modify", "modify", "c25_hide", "hide", "c25_feed", "feed", "c25_field", "board", "c25_trip", "trip"]);
      $.action = R.copy((R.lookup($.actions, $.sk, true) ?? $.sk));
      if (R.bool(R.eq($.input, "", true))) {
        $.input = R.copy((R.bool((R.bool(($.c25_target != null)) && R.bool(c.f.is_scalar($.c25_target)))) ? R.str($.c25_target) : ""));
      }
      if (R.bool((R.bool((R.bool(!R.eq((R.lookup($.data, "club", true) ?? 0), 25)) || R.bool(R.at($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019421⟫<br>");
        return 0;
      }
      if (R.bool(R.eq($.action, "board", true))) {
        return 1;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "action")))) && R.bool(!R.bool(c.f.in_array(R.at($.data, "action"), R.list(["corpse", "pacorpse", "focus"]), true)))))) {
        R.modify(R.slot($, "log"), ".", "⟪019422⟫<br>");
        return 0;
      }
      if (R.bool((R.bool(R.eq((R.lookup($.data, "action", true) ?? ""), "focus", true)) && R.bool(!R.bool(!R.bool(R.lookup($.data, "bid"))))))) {
        $.focus = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.data, "bid"))));
        if (R.bool((R.bool($.focus) && R.bool((R.cmp(R.at($.focus, "hp"), 0) > 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019422⟫<br>");
          return 0;
        }
      }
      $.cfg = R.copy(c.f.club25_config());
      if (R.bool(R.eq($.action, "feed", true))) {
        if (R.bool((R.cmp(R.at($.data, "rage"), R.at($.cfg, "feed_rage")) < 0))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪019423⟫") + R.str(R.at($.cfg, "feed_rage")))) + R.str("⟪001308⟫<br>")));
          return 0;
        }
        $.slot = 0;
        _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
            $.slot = R.copy($.i);
            break _loop9;
          }
        }
        if (R.bool(!R.bool($.slot))) {
          R.modify(R.slot($, "log"), ".", "⟪019424⟫<br>");
          return 0;
        }
        R.child(R.slot($, "data"), (R.str("itm") + R.str($.slot))).value = R.copy(R.at(R.at($.cfg, "feed_names"), c.f.array_rand(R.at($.cfg, "feed_names"))));
        R.child(R.slot($, "data"), (R.str("itmk") + R.str($.slot))).value = "HB";
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.cfg, "feed_effect"));
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.cfg, "feed_count"));
        R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.slot))).value = ""));
        R.modify(R.child(R.slot($, "data"), "rage"), "-", R.at($.cfg, "feed_rage"));
        R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪019425⟫") + R.str(R.at($.cfg, "feed_count")))) + R.str("⟪000026⟫"))) + R.str(c.f.htmlspecialchars(R.at($.data, (R.str("itm") + R.str($.slot))), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("⟪019426⟫<br>")));
        return 1;
      }
      if (R.bool(R.eq($.action, "withdraw", true))) {
        $.slot = 0;
        _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
            $.slot = R.copy($.i);
            break _loop10;
          }
        }
        if (R.bool(!R.bool($.slot))) {
          R.modify(R.slot($, "log"), ".", "⟪019427⟫<br>");
          return 0;
        }
        $.item = R.copy(c.f.club25_ground_take($.input, $.data, true));
        if (R.bool(!R.bool($.item))) {
          R.modify(R.slot($, "log"), ".", "⟪019428⟫<br>");
          return 0;
        }
        R.child(R.slot($, "item"), "itmk").value = R.copy(c.f.str_replace("TO", "TN", R.at($.item, "itmk")));
        const _loop11Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.key = R.copy(_loop11Source[_loop11Key]);
          R.child(R.slot($, "data"), (R.str($.key) + R.str($.slot))).value = R.copy(R.at($.item, $.key));
        }
        R.modify(R.slot($, "log"), ".", "⟪019429⟫<br>");
        return 1;
      }
      if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.input))) || R.bool(!R.bool(c.f.preg_match("/^(wep|[0-6])$/", $.input))))) || R.bool((R.bool(R.eq($.input, "wep", true)) && R.bool(!R.eq($.action, "modify", true))))))) {
        R.modify(R.slot($, "log"), ".", "⟪019430⟫0～6⟪019431⟫<br>");
        return 0;
      }
      $.item = R.copy(c.f.club25_slot_item($.data, $.input));
      if (R.bool(!R.bool(R.lookup($.item, "itms")))) {
        R.modify(R.slot($, "log"), ".", "⟪019432⟫<br>");
        return 0;
      }
      $.para = R.copy(c.f.get_itmpara(R.at($.item, "itmpara")));
      if (R.bool(R.eq($.action, "modify", true))) {
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos(R.at($.item, "itmk"), "W"), 0, true)) || R.bool(R.eq(R.at($.item, "itmk"), "WN", true)))) || R.bool((R.cmp(R.at($.item, "itme"), 0) <= 0)))) || R.bool(c.f.in_array("v", c.f.get_itmsk_array(R.at($.item, "itmsk")))))) || R.bool(c.f.in_array("V", c.f.get_itmsk_array(R.at($.item, "itmsk")))))) || R.bool((R.bool(c.f.function_exists("fcg_phantom")) && R.bool(c.f.fcg_phantom(R.at($.item, "itmpara")))))))) {
          R.modify(R.slot($, "log"), ".", "⟪019433⟫<br>");
          return 0;
        }
        $.cost = R.copy(R.at($.cfg, "modify_durability"));
        if (R.bool((R.bool(!R.eq(R.at($.item, "itms"), $.nosta, true)) && R.bool((R.cmp(R.at($.item, "itms"), $.cost) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019434⟫<br>");
          return 0;
        }
        $.kind = R.copy(c.f.substr(R.at($.item, "itmk"), 1, 1));
        $.rate = R.copy((R.lookup(R.lookup($.cfg, "weapon_rates", true), $.kind, true) ?? 1));
        $.trap = R.dict([
          "itm", "⟦i02634⟧",
          "itmk", "TN",
          "itme", R.copy(c.f.max(1, c.f.min(65535, R.int(c.f.round((R.num((R.num(R.at($.item, "itme")) * R.num($.cost))) * R.num($.rate))))))),
          "itms", 1,
          "itmsk", "",
          "itmpara", ""
        ]);
        c.f.club25_consume_slot(R.slot($, "data"), $.input, $.cost);
        c.f.club25_place_trap(R.slot($, "data"), $.trap);
        return 1;
      }
      if (R.bool(c.f.in_array($.action, R.list(["hide", "trip", "hide_deploy", "trip_deploy"]), true))) {
        $.hide = R.eq(c.f.strpos($.action, "hide"), 0, true);
        $.key = R.copy((R.bool($.hide) ? "c25_hide" : "c25_trip"));
        if (R.bool((R.lookup($.para, $.key) != null))) {
          R.modify(R.slot($, "log"), ".", "⟪019435⟫<br>");
          return 0;
        }
        if (R.bool((R.bool($.hide) && R.bool(!R.bool(c.f.preg_match("/^[HP][HSB][12]?$/", R.at($.item, "itmk"))))))) {
          R.modify(R.slot($, "log"), ".", "⟪019436⟫<br>");
          return 0;
        }
        $.cost = R.copy(R.at($.cfg, (R.bool($.hide) ? "hide_sp" : "trip_sp")));
        if (R.bool((R.cmp(R.at($.data, "sp"), $.cost) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019437⟫<br>");
          return 0;
        }
        if (R.bool((R.bool(!R.bool($.hide)) && R.bool(!R.bool(c.f.in_array(($.c25_kind ?? "damage"), R.list(["damage", "poison"]), true)))))) {
          return 0;
        }
        if (R.bool((R.bool(!R.eq(c.f.strpos($.action, "_deploy"), false, true)) && R.bool((R.bool(c.f.in_array("v", c.f.get_itmsk_array(R.at($.item, "itmsk")))) || R.bool(c.f.in_array("V", c.f.get_itmsk_array(R.at($.item, "itmsk"))))))))) {
          R.modify(R.slot($, "log"), ".", "⟪019414⟫<br>");
          return 0;
        }
        $.damage = R.copy(c.f.max(1, R.int(c.f.floor(R.add((R.num(c.f.max(0, R.at($.data, "att"))) * R.num(R.at($.cfg, "hide_att_rate"))), (R.num(c.f.max(0, R.at($.data, "wd"))) * R.num(R.at($.cfg, "hide_wd_rate"))))))));
        R.child(R.slot($, "para"), $.key).value = R.dict([
          "owner", R.int(R.at($.data, "pid")),
          "name", R.copy(R.at($.data, "name")),
          "damage", R.copy((R.bool($.hide) ? $.damage : c.f.max(1, R.int(c.f.floor((R.num($.damage) * R.num(R.at($.cfg, "trip_damage_rate"))))))))
        ]);
        if (R.bool(!R.bool($.hide))) {
          R.child(R.child(R.slot($, "para"), $.key), "mode").value = R.copy(($.c25_kind ?? "damage"));
        }
        R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.input))).value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
        R.modify(R.child(R.slot($, "data"), "sp"), "-", $.cost);
        R.modify(R.slot($, "log"), ".", (R.bool($.hide) ? "⟪019438⟫<br>" : "⟪019439⟫<br>"));
        if (R.bool(!R.eq(c.f.strpos($.action, "_deploy"), false, true))) {
          c.f.club25_deploy(R.slot($, "data"), $.input, 1);
        }
        return 1;
      }
      if (R.bool(R.eq($.action, "deploy", true))) {
        return (R.bool(c.f.club25_deploy(R.slot($, "data"), $.input, ($.c25_count ?? 1))) ? 1 : 0);
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_effect_reward", function rule_club25_effect_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","owner","kind","damage","new_poison","source_item","owner_data"], [0,6]);
    if (_args.length <= 4) $.new_poison = false;
    if (_args.length <= 5) $.source_item = "";
    if (_args.length <= 6) $.owner_data = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool((R.bool(!R.bool($.owner)) || R.bool(R.eq(R.int($.owner), R.int(R.at($.victim, "pid")), true)))) || R.bool((R.bool((R.cmp($.damage, 0) <= 0)) && R.bool(!R.bool($.new_poison))))))) {
        return null;
      }
      $.save = R.eq($.owner_data, null, true);
      if (R.bool($.save)) {
        $.owner_data = R.copy(c.f.fetch_playerdata_by_pid(R.int($.owner)));
      }
      if (R.bool((R.bool((R.bool(!R.bool($.owner_data)) || R.bool(R.at($.owner_data, "type")))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.owner_data, "teamID")))) && R.bool(R.eq(R.at($.owner_data, "teamID"), R.at($.victim, "teamID"), true))))))) {
        return null;
      }
      R.child(R.slot($, "owner_data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.owner_data, "clbpara")));
      if (R.bool((R.bool((R.bool(!R.bool(R.at($.victim, "type"))) && R.bool((R.cmp($.damage, 0) > 0)))) && R.bool(c.f.in_array($.kind, R.list(["food", "trap"]), true))))) {
        R.child(R.child(R.child(R.slot($, "owner_data"), "clbpara"), "achvars"), (R.str((R.str("c25_") + R.str($.kind))) + R.str("_hit"))).value = 1;
      }
      if (R.bool((R.bool((R.bool(R.eq(R.at($.owner_data, "club"), 25)) && R.bool((R.cmp(R.at($.owner_data, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.victim, "c25_net_active")))))) {
        $.cfg = R.copy(c.f.club25_config());
        R.modify(R.child(R.slot($, "owner_data"), "exp"), "+", c.f.max(1, R.int(c.f.round(R.arithmetic((R.num(R.at($.victim, "lvl")) - R.num(R.at($.owner_data, "lvl"))), "/", 3)))));
        R.modify(R.child(R.slot($, "owner_data"), "wd"), "+", R.at($.cfg, "reward_wd"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.lvlup_rev(R.slot($, "owner_data"), R.slot($, "victim"), 0);
      }
      $.notice = R.cmp($.damage,0)>0?event("effectHurt",{victim:c.f.htmlspecialchars(R.at($.victim,"name"),c.constant("ENT_QUOTES"),"UTF-8"),item:c.f.htmlspecialchars($.source_item,c.constant("ENT_QUOTES"),"UTF-8"),damage:$.damage}):event("effectInfected",{victim:c.f.htmlspecialchars(R.at($.victim,"name"),c.constant("ENT_QUOTES"),"UTF-8"),item:c.f.htmlspecialchars($.source_item,c.constant("ENT_QUOTES"),"UTF-8")});

      c.f.logsave(R.int($.owner), $.now, (R.str($.notice) + R.str("<br>")), "b");
      if (R.bool($.save)) {
        c.f.player_save($.owner_data);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.items.php")), $, true, false);
  return 1;
}
