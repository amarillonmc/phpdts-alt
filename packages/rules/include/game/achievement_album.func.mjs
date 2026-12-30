// BUFFALO · include/game/achievement_album.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("achievement_card_goal", function rule_achievement_card_goal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","stage","desc"]);
    try {
      R.alias(R.slot($, "goals"), c.localStatic("achievement_card_goal", "goals", () => R.dict([
        0, R.list([1, 5, 30]),
        2, R.list([10, 100, 1000]),
        3, R.list([100, 500, 10000]),
        4, R.list([1, 9]),
        13, R.list([1, 3]),
        14, R.list([1, 5, 30]),
        15, R.list([1, 5, 30]),
        16, R.list([1, 17, 177]),
        17, R.list([1, 7]),
        18, R.list([1, 17, 77]),
        19, R.list([1, 17, 77]),
        27, R.list([1, 30, 100]),
        29, R.list([32767, 142857, 999983]),
        30, R.list([5, 133, 365]),
        34, R.list([1, 36, 101]),
        53, R.list([777, 1777, 17777]),
        54, R.list([777, 1777, 17777]),
        55, R.list([777, 1777, 17777]),
        56, R.list([1, 180, 366]),
        57, R.list([1, 52, 103]),
        67, R.list([1, 1, 13]),
        208, R.list([1, 3, 5]),
        600, R.list([1, 10, 100, 1001]),
        611, R.list([1, 50000, 150000]),
        624, R.list([15]),
        626, R.list([3]),
        627, R.list([100]),
        628, R.list([10]),
        649, R.list([2]),
        668, R.list([2]),
        670, R.list([2]),
        671, R.list([20000]),
        674, R.list([100000])
      ])));
      R.alias(R.slot($, "kills"), c.localStatic("achievement_card_goal", "kills", () => R.dict([
        3, "NPC",
        4, "⟦n00032⟧",
        13, "⟦n00033⟧",
        20, "⟦n00138⟧",
        21, "⟦n00139⟧",
        22, "⟦n00147⟧",
        23, "⟦n00148⟧",
        24, "⟦n00140⟧",
        25, "⟦n00145⟧",
        26, "⟦n00023⟧",
        27, "⟪018980⟫",
        56, "⟪000120⟫",
        57, "⟪003334⟫"
      ])));
      R.alias(R.slot($, "mix"), c.localStatic("achievement_card_goal", "mix", () => R.dict([
        14, "⟦i01555⟧",
        15, "⟦i01553⟧",
        33, "⟦i01474⟧",
        35, "⟦i00013⟧",
        null, "⟦i00014⟧",
        null, "⟦i01477⟧",
        null, "⟦i01503⟧",
        null, "⟦i01509⟧",
        null, "⟦i02154⟧",
        null, "⟦i01690⟧",
        null, "⟦i00016⟧",
        null, "⟦i01523⟧",
        null, "⟦i01534⟧",
        null, "⟦i01618⟧",
        null, "⟦i01624⟧",
        null, "⟦i00976⟧",
        null, "⟦i01493⟧"
      ])));
      $.target = R.copy((R.lookup(R.lookup($.goals, $.id, true), $.stage, true) ?? 1));
      if (R.bool((R.bool((R.cmp($.id, 35) >= 0)) && R.bool((R.cmp($.id, 48) <= 0))))) {
        $.target = R.copy(R.at(R.list([1, 51, 111]), $.stage));
      }
      if (R.bool((R.bool((R.cmp($.id, 49) >= 0)) && R.bool((R.cmp($.id, 52) <= 0))))) {
        $.target = R.copy(R.at(R.list([1, 7]), $.stage));
      }
      if (R.bool(c.f.in_array($.id, R.list([60, 61, 62, 63, 65, 66])))) {
        $.target = R.copy(R.at(R.list([1, 10, 100]), $.stage));
      }
      if (R.bool((R.lookup($.kills, $.id) != null))) {
        $.desc = ("⟪018981⟫" + R.str(R.at($.kills, $.id)) + " " + (R.int($.target)===1?"⟪p00001⟫":R.str($.target) + " ⟪000574⟫"));
      }
      if (R.bool((R.lookup($.mix, $.id) != null))) {
        $.desc = ("⟪000614⟫" + R.str(R.at($.mix, $.id)) + " " + (R.int($.target)===1?"⟪p00001⟫":R.str($.target) + " ⟪000574⟫"));
      }
      if (R.bool((R.bool((R.cmp($.id, 53) >= 0)) && R.bool((R.cmp($.id, 55) <= 0))))) {
        $.desc = (R.str(R.at(R.list(["⟪018982⟫", "⟪018983⟫", "⟪018984⟫"]), (R.num($.id) - R.num(53)))) + R.str(("⟪018985⟫ " + R.str($.target) + " ⟪000340⟫")));
      }
      if (R.bool(R.eq($.id, 31))) {
        $.desc = "⟪018986⟫";
      }
      if (R.bool(R.eq($.id, 32))) {
        $.desc = "⟪018987⟫";
      }
      if (R.bool((R.bool(R.eq($.id, 611)) || R.bool((R.cmp($.id, 630) >= 0))))) {
        $.desc = c.albumGoal($.id,$.stage,$.desc);
      }
      return R.list([R.copy($.target), R.copy(c.f.trim(c.f.strip_tags($.desc)))]);
      return null;
    } finally { R.release($); }
  });
  c.declare("achievement_card_icon", function rule_achievement_card_icon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","stage","category"]);
    try {
      R.alias(R.slot($, "files"), c.localStatic("achievement_card_icon", "files", () => null));
      if (R.bool(!R.bool(($.files != null)))) {
        $.files = R.copy(c.f.array_flip(c.f.scandir((R.str(c.constant("GAME_ROOT")) + R.str("./img/ach")))));
      }
      const _loop1Source = R.list([
        (R.str((R.str((R.str($.id) + R.str("_"))) + R.str(R.add($.stage, 1)))) + R.str(".png")),
        (R.str((R.str((R.str($.id) + R.str("_"))) + R.str($.stage))) + R.str(".png")),
        (R.str($.id) + R.str("_1.gif")),
        (R.str($.id) + R.str(".gif")),
        (R.str($.category) + R.str("_D.png")),
        (R.str($.category) + R.str("_N.png")),
        "lifetime_D.png"
      ]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.file = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup($.files, $.file) != null))) {
          return $.file;
        }
      }
      return "D.gif";
      return null;
    } finally { R.release($); }
  });
  c.declare("achievement_album", function rule_achievement_album(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ach"]);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/achievement_1.php")), $, false, false);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/titles_1.php")), $, false, false);
    $.text = c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/achievement_flavor_1.php")), $, false, false);
    $.total = R.copy(($.unlocked = 0));
    $.pages = R.record();
    R.remove($.ach_type, "daily");
    const _loop2Source = $.hidden_ach_type;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.id = _loop2Key;
      $.kind = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.ach, $.id, true), "l"))))) {
        R.child(R.child(R.child(R.slot($, "ach_type"), $.kind), "ach")).value = R.copy($.id);
      }
    }
    const _loop3Source = R.add($.ach_type, $.diary_type);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.kind = _loop3Key;
      $.type = R.copy(_loop3Source[_loop3Key]);
      $.cards = R.record();
      $.done_count = 0;
      const _loop4Source = R.at($.type, "ach");
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.id = R.copy(_loop4Source[_loop4Key]);
        $.a = R.copy(R.at($.ach_list, $.id));
        $.level = R.int((R.lookup(R.lookup($.ach, $.id, true), "l", true) ?? 0));
        $.v = R.copy((R.lookup(R.lookup($.ach, $.id, true), "v", true) ?? 0));
        $.sets = R.copy((R.bool((R.bool(R.eq($.id, 208)) && R.bool($.v))) ? c.f.achievement_set_names($.v) : R.record()));
        $.value = R.copy((R.bool(R.eq($.id, 208)) ? c.f.count($.sets) : (R.bool(c.f.is_array($.v)) ? c.f.count($.v) : R.int($.v))));
        if (R.bool(R.eq($.id, 649))) {
          $.value = R.add(R.int(R.bool(R.arithmetic($.value, "&", 1))), R.int(R.bool(R.arithmetic($.value, "&", 2))));
        }
        $.stages = R.copy((R.bool(R.eq($.id, 32)) ? 1 : c.f.min(R.at($.a, "lvl"), c.f.count(R.at($.a, "name")))));
        _loop5: for (($.i = 0); R.bool(((R.cmp($.i, $.stages) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.stage = R.add($.i, 1);
          $.done = (R.cmp($.level, $.stage) >= 0);
          $.name = R.copy(R.at(R.at($.a, "name"), $.i));
          if (R.bool((R.bool((R.bool($.done) && R.bool(R.eq($.stage, $.stages)))) && R.bool((R.lookup(R.lookup($.a, "name", true), $.stage) != null))))) {
            $.name = R.copy(R.at(R.at($.a, "name"), $.stage));
          }
          ((_items6) => {
            $.target = R.copy(R.at(_items6, 0));
            $.desc = R.copy(R.at(_items6, 1));
            return _items6;
          })(R.copy(c.f.achievement_card_goal($.id, $.i, (R.lookup(R.lookup($.a, "desc", true), $.i, true) ?? ""))));
          $.current = R.copy((R.bool(R.eq($.target, 1)) ? R.int($.done) : $.value));
          $.progress = R.copy((R.bool((R.bool($.done) && R.bool((R.cmp($.current, $.target) < 0)))) ? "⟪018988⟫" : (R.str((R.str($.current) + R.str(" / "))) + R.str($.target))));
          $.request = R.copy((R.lookup($.a, "request", true) ?? ""));
          if (R.bool(c.f.is_array($.request))) {
            $.request = R.copy((R.lookup($.request, $.i, true) ?? ""));
          }
          if (R.bool((R.bool(R.eq($.target, 1)) && R.bool(!R.eq(c.f.strpos($.request, "[:request:]"), false, true))))) {
            $.progress = R.copy((R.bool($.value) ? c.f.str_replace("[:request:]", $.value, $.request) : (R.bool($.done) ? "⟪018988⟫" : "⟪018989⟫")));
          }
          $.percent = R.copy((R.bool($.done) ? 100 : c.f.min(100, c.f.max(0, R.int(R.arithmetic((R.num($.current) * R.num(100)), "/", $.target))))));
          $.reward = R.record();
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.a, "c1", true), $.i))))) {
            R.child(R.slot($, "reward")).value = (R.str(R.at(R.at($.a, "c1"), $.i)) + R.str(" ⟪011294⟫"));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.a, "c2", true), $.i))))) {
            R.child(R.slot($, "reward")).value = (R.str(R.at(R.at($.a, "c2"), $.i)) + R.str(" ⟪008732⟫"));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.a, "talent"))))) {
            R.child(R.slot($, "reward")).value = (R.str(R.at($.a, "talent")) + R.str(" ⟪011473⟫"));
          }
          $.title = R.copy((R.lookup(R.lookup(R.lookup($.text, "titles", true), $.id, true), $.i, true) ?? (R.lookup(R.lookup($.a, "title", true), $.i, true) ?? "")));
          if (R.bool(!R.eq($.title, "", true))) {
            R.child(R.slot($, "reward")).value = (R.str((R.str("⟪018990⟫") + R.str($.title))) + R.str("」"));
          }
          $.reward = R.copy((R.bool($.reward) ? c.f.implode(" · ", $.reward) : "⟪018991⟫"));
          $.flavor = "";
          $.effects = R.record();
          if (R.bool($.done)) {
            R.increment(R.slot($, "done_count"), 1, true);
            $.flavor = R.copy(R.at(R.at($.text, "flavor"), $.id));
            const _loop7Source = c.f.explode(" / ", $.title);
            _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
              c.tick();
              $.t = R.copy(_loop7Source[_loop7Key]);
              if (R.bool(R.eq($.t, "", true))) {
                continue _loop7;
              }
              $.key = R.copy(c.f.array_search($.t, $.titles_list, true));
              $.effect = R.copy((R.lookup(R.lookup($.text, "effects", true), $.t, true) ?? (R.bool(!R.eq($.key, false, true)) ? (R.lookup(R.lookup($.title_desc, $.key, true), "title", true) ?? "") : "")));
              $.effect = c.albumEffect(c.f.strip_tags($.effect),$.key);
              R.child(R.slot($, "effects"), $.t).value = R.copy(c.f.htmlspecialchars(c.f.trim($.effect), c.constant("ENT_QUOTES"), "UTF-8"));
            }
          }
          $.icon = R.copy(c.f.achievement_card_icon($.id, $.i, $.kind));
          $.hidden = (R.lookup($.hidden_ach_type, $.id) != null);
          $.stars = R.copy(c.f.str_repeat("★", $.stage));
          $.detail = R.copy(c.f.htmlspecialchars(c.f.implode("⟪p00002⟫", $.sets), c.constant("ENT_QUOTES"), "UTF-8"));
          R.child(R.slot($, "cards")).value = R.copy(R.compact($, ["id", "stage", "name", "stars", "desc", "reward", "progress", "percent", "detail", "icon", "done", "hidden", "effects", "flavor"]));
        }
      }
      R.child(R.slot($, "pages"), $.kind).value = R.dict([
        "name", R.copy(R.at($.type, "name")),
        "desc", R.copy(c.f.trim(c.f.strip_tags(R.at($.type, "desc")))),
        "cards", R.copy($.cards),
        "done", R.copy($.done_count),
        "count", R.copy(c.f.count($.cards))
      ]);
      if (R.bool(!R.bool((R.lookup($.diary_type, $.kind) != null)))) {
        R.modify(R.slot($, "total"), "+", c.f.count($.cards));
        R.modify(R.slot($, "unlocked"), "+", $.done_count);
      }
    }
    return R.add(R.compact($, ["pages", "unlocked", "total"]), R.dict(["flavor", R.copy(R.at($.text, "flavor"))]));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
