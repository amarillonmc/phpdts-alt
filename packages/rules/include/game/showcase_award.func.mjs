// BUFFALO · include/game/showcase_award.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("showcase_item_id", function rule_showcase_item_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","kind"]);
    try {
      R.alias(R.slot($, "items"), c.localStatic("showcase_item_id", "items", () => null));
      if (R.bool(!R.bool(($.items != null)))) {
        $.items = R.record();
        const _loop1Source = c.f.showcase_catalog();
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.id = _loop1Key;
          $.item = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.lookup($.item, "kind") != null))) {
            R.child(R.child(R.slot($, "items"), R.at($.item, "name")), R.at($.item, "kind")).value = R.copy($.id);
          }
        }
      }
      $.name = R.copy(c.f.preg_replace("/\\[\\+\\d+\\]$/D", "", $.name));
      return (R.lookup(R.lookup($.items, $.name, true), $.kind, true) ?? "");
      return null;
    } finally { R.release($); }
  });
  c.declare("showcase_award_winners", function rule_showcase_award_winners(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["winner","team","gid","mode","time"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.players = R.list([R.copy($.winner)]);
      $.another = (R.bool(c.f.function_exists("another_read_players")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.gamevars, "another", true), "result", true), "winners")))));
      if (R.bool($.another)) {
        $.players = R.copy(c.f.array_intersect_key(c.f.another_read_players(), c.f.array_flip(R.at(R.at(R.at($.gamevars, "another"), "result"), "winners"))));
      } else if (R.bool((R.cmp(c.f.count($.team), 1) > 0))) {
        $.names = R.copy(c.f.array_diff($.team, R.list([R.copy(R.at($.winner, "name"))])));
        $.sql = (R.str((R.str("X'") + R.str(c.f.implode("',X'", c.f.array_map("bin2hex", $.names))))) + R.str("'"));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND name IN (" + R.str($.sql) + ")")));
        _loop2: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "players")).value = R.copy($.row);
        }
      }
      $.awards = R.record();
      $.slots = R.copy(c.f.array_merge(c.f.get_equip_list(), R.list(["itm1", "itm2", "itm3", "itm4", "itm5", "itm6"])));
      const _loop3Source = $.players;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.p = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, "type"))))) {
          continue _loop3;
        }
        $.account = R.copy((R.bool($.another) ? c.f.another_owner($.p) : c.f.race_account_name($.p)));
        if (R.bool(R.eq($.account, "", true))) {
          continue _loop3;
        }
        const _loop4Source = $.slots;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.slot = R.copy(_loop4Source[_loop4Key]);
          $.item = R.copy(c.f.wheelchair_item($.p, $.slot));
          if (R.bool((R.bool(!R.eq(R.at($.item, "itms"), $.nosta, true)) && R.bool((R.cmp(R.int(R.at($.item, "itms")), 0) <= 0))))) {
            continue _loop4;
          }
          $.id = R.copy(c.f.showcase_item_id(R.at($.item, "itm"), R.at($.item, "itmk")));
          if (R.bool(R.eq($.id, "", true))) {
            continue _loop4;
          }
          $.para = R.copy(c.f.get_itmpara(R.at($.item, "itmpara")));
          if (R.bool(!R.bool(R.lookup($.para, "showcase_renamed")))) {
            R.child(R.child(R.slot($, "awards"), $.account), $.id).value = true;
          }
        }
      }
      const _loop5Source = $.awards;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.account = _loop5Key;
        $.ids = R.copy(_loop5Source[_loop5Key]);
        c.f.showcase_collect(R.str($.account), c.f.array_keys($.ids), $.gid, $.mode, $.time);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/showcase.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair.func.php")), $, true, true);
  return 1;
}
