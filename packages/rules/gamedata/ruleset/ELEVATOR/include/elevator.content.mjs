// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.content.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_maps", function rule_elevator_maps(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "maps"), c.localStatic("elevator_maps", "maps", () => null));
      if (R.bool(($.maps != null))) {
        return $.maps;
      }
      $.names = c.table("ELEVATOR/extra/elevator.content","names");
      $.copy = c.table("ELEVATOR/extra/elevator.content","copy");
      $.maps = R.record();
      const _loop1Source = $.names;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.pool = _loop1Key;
        $.list = R.copy(_loop1Source[_loop1Key]);
        const _loop2Source = $.list;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.i = _loop2Key;
          $.name = R.copy(_loop2Source[_loop2Key]);
          R.child(R.slot($, "maps"), R.add(R.add((R.num($.pool) * R.num(100)), $.i), 1)).value = R.dict(["name", R.copy($.name), "text", R.copy(R.at(R.at($.copy, $.pool), $.i)), "pool", R.copy($.pool)]);
        }
      }
      return $.maps;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_objects", function rule_elevator_objects(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.table("ELEVATOR/extra/elevator.content","interactions");
    return null;
  });
  c.declare("elevator_catalog", function rule_elevator_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "items"), c.localStatic("elevator_catalog", "items", () => null));
      if (R.bool(!R.bool(($.items != null)))) {
        $.items = R.copy(c.f.json_decode(c.f.file_get_contents((R.str("/gamedata/ruleset/ELEVATOR/include") + R.str("/../cache/items.json"))), true));
      }
      return $.items;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_item", function rule_elevator_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","round"]);
    if (_args.length <= 1) $.round = "";
    $.c = R.copy(c.f.elevator_catalog());
    $.s = R.copy(R.at($.c, $.id));
    return R.dict([
      "itm", R.copy(R.at($.s, "name")),
      "itmk", R.copy(R.at($.s, "kind")),
      "itme", R.copy(R.at($.s, "effect")),
      "itms", R.copy(R.at($.s, "quantity")),
      "itmsk", "",
      "itmpara", R.dict(["elevator_item", R.int($.id), "elevator_round", R.copy($.round)])
    ]);
    return null;
  });
  c.declare("elevator_item_id", function rule_elevator_item_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name"]);
    const _loop3Source = c.f.elevator_catalog();
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.id = _loop3Key;
      $.item = R.copy(_loop3Source[_loop3Key]);
      if (R.bool(R.eq(R.at($.item, "name"), $.name, true))) {
        return $.id;
      }
    }
    return 0;
    return null;
  });
  c.declare("elevator_item_text", function rule_elevator_item_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    $.c = R.copy(c.f.elevator_catalog());
    if (R.bool(!R.bool((R.lookup($.c, $.id) != null)))) {
      return "";
    }
    $.name = R.copy(R.at(R.at($.c, $.id), "name"));
    $.texts = c.table("ELEVATOR/extra/elevator.content","texts");
    if (R.bool((R.lookup($.texts, $.name) != null))) {
      return R.at($.texts, $.name);
    }
    $.map = R.copy(c.f.elevator_maps());
    $.site = R.copy(R.at($.map, R.at(R.at($.c, $.id), "map")));
    return (R.str((R.str((R.str("⟪008117⟫") + R.str($.name))) + R.str("⟪008118⟫"))) + R.str(R.at($.site, "text")));
    return null;
  });
  c.declare("elevator_escape_copy", function rule_elevator_escape_copy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","perfect"]);
    if (_args.length <= 1) $.perfect = false;
    $.floor = R.int($.floor);
    if (R.bool(R.eq($.floor, 7, true))) {
      return R.dict(["log", "⟪008119⟫", "title", "⟪008120⟫", "afterglow", "⟪008121⟫"]);
    }
    if (R.bool(R.eq($.floor, (-R.num(7)), true))) {
      return R.dict(["log", "⟪008122⟫", "title", "⟪008123⟫", "afterglow", "⟪008124⟫"]);
    }
    if (R.bool(R.eq($.floor, (-R.num(8)), true))) {
      return R.dict(["log", "⟪008125⟫", "title", "⟪008126⟫", "afterglow", R.copy((R.bool($.perfect) ? "⟪008127⟫" : "⟪008128⟫"))]);
    }
    return R.dict(["log", "⟪008129⟫", "title", "⟪008130⟫", "afterglow", "⟪008131⟫"]);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
