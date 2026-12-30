// BUFFALO · gamedata/cache/titles_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.titles_list = c.table("BUFFALO/titles_1","titles_list");
  $.title_desc = c.table("BUFFALO/titles_1","title_desc");
  $.title_valid = c.table("BUFFALO/titles_1","title_valid");
  c.include((R.str("/gamedata/cache") + R.str("/title_entry.php")), $, true, true);
  $.title_quotes = c.table("BUFFALO/titles_1","title_quotes");
  $.title_rewards = c.include((R.str("/gamedata/cache") + R.str("/title_rewards_1.php")), $, false, true);
  const _loop1Source = $.title_rewards;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.tid = _loop1Key;
    $.reward = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "title_desc"), $.tid).value = R.dict([
      "class", R.copy((R.bool(R.eq($.tid, 122)) ? "tlime" : (R.bool((R.lookup($.title_quotes, $.tid) != null)) ? "tmagenta" : "tclan"))),
      "title", (R.str((R.str((R.str((R.str((R.lookup($.title_quotes, $.tid, true) ?? "")) + R.str((R.bool(R.at($.reward, 0)) ? (R.str((R.str("「") + R.str(R.at($.reward, 0)))) + R.str("」")) : "")))) + R.str(R.at($.reward, 1)))) + R.str("\n⟪005962⟫"))) + R.str(R.at($.reward, 2)))
    ]);
    if (R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) < 0))) {
      continue _loop1;
    }
    R.child(R.slot($, "title_valid"), $.tid).value = R.copy((R.bool(c.f.in_array($.tid, c.constant("TITLE_RANDOM_ENTRIES"), true)) ? R.record() : c.f.title_reward_entry($.tid)));
    if (R.bool(R.at($.reward, 0))) {
      R.child(R.child(R.child(R.slot($, "title_valid"), $.tid), "clbpara"), "skill").value = R.list([(R.str("tl_reward_") + R.str($.tid))]);
    }
  }
  R.remove($, "tid");
  R.remove($, "reward");
  R.remove($, "title_quotes");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fcg_titles.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/mianhuping.php")), $, false, true);
  if (R.bool((R.lookup(R.lookup($.title_desc, 9302, true), "title") != null))) {
    R.child(R.child(R.slot($, "title_desc"), 9302), "title").value = (R.str(" ⟪005963⟫\n      - ") + R.str(R.at(R.at($.title_desc, 9302), "title")));
  }
  if (R.bool((R.lookup(R.lookup($.cskills, "tl_binglai", true), "desc") != null))) {
    R.child(R.child(R.slot($, "cskills"), "tl_binglai"), "desc").value = (R.str("<span class=\"grey\">⟪005964⟫</span><br>") + R.str(R.at(R.at($.cskills, "tl_binglai"), "desc")));
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/talent_titles.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/flash_titles.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/build_titles.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php")), $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/raid_titles.php")), $, false, true);
  R.child(R.slot($, "title_valid"), 123).value = R.dict(["itm6", "⟦i02204⟧", "itmk6", "ZB", "itme6", 24, "itms6", 1, "itmsk6", "v"]);
  R.child(R.slot($, "title_valid"), 124).value = R.dict(["itm6", "⟦i02062⟧", "itmk6", "ZB", "itme6", 25, "itms6", 1, "itmsk6", "v"]);
  R.modify(R.slot($, "titles_list"), "+", R.dict([9201, "⟪005965⟫", 9202, "⟪000871⟫", 9203, "⟪000872⟫", 9204, "⟪005966⟫", 9205, "⟪005967⟫"]));
  R.modify(R.slot($, "title_desc"), "+", R.dict([
    9201, R.dict(["class", "tclan", "title", "⟪005968⟫"]),
    9202, R.dict(["class", "tlime", "title", "⟪005969⟫"]),
    9203, R.dict(["class", "tclan", "title", "⟪005970⟫"]),
    9204, R.dict(["class", "tmagenta", "title", "⟪005971⟫"]),
    9205, R.dict(["class", "tmagenta", "title", "⟪005972⟫"])
  ]));
  return 1;
}
