// BUFFALO · gamedata/cache/daily_bingo.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.tasks = c.table("BUFFALO/daily_bingo","tasks");
  $.rewards = c.table("BUFFALO/daily_bingo","rewards");
  const _loop1Source = $.tasks;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.id = _loop1Key;
    $.row = R.copy(_loop1Source[_loop1Key]);
    ((_items2) => {
      $.name = R.copy(R.at(_items2, 0));
      $.desc = R.copy(R.at(_items2, 1));
      $.target = R.copy(R.at(_items2, 2));
      $.tier = R.copy(R.at(_items2, 3));
      return _items2;
    })(R.copy($.row));
    ((_items3) => {
      $.c1 = R.copy(R.at(_items3, 0));
      $.c2 = R.copy(R.at(_items3, 1));
      return _items3;
    })(R.copy(R.at($.rewards, $.tier)));
    R.child(R.slot($, "tasks"), $.id).value = R.copy(R.compact($, ["id", "name", "desc", "target", "tier", "c1", "c2"]));
  }
  return $.tasks;
  return 1;
}
