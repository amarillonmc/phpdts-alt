// BUFFALO · include/fcg/engine.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_cards", function rule_fcg_cards(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "cards"), c.localStatic("fcg_cards", "cards", () => null));
      if (R.bool(R.eq($.cards, null, true))) {
        $.cards = c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/FCG/cards.php")), $, false, true);
      }
      return $.cards;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_colors", function rule_fcg_colors(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["W", "R", "Y", "G", "B"]);
    return null;
  });
  c.declare("fcg_npc_decks", function rule_fcg_npc_decks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "decks"), c.localStatic("fcg_npc_decks", "decks", () => null));
      if (R.bool(R.eq($.decks, null, true))) {
        $.decks = R.record();
        $.counts = c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/FCG/npc_decks.php")), $, false, true);
        const _loop1Source = $.counts;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.kind = _loop1Key;
          $.group = R.copy(_loop1Source[_loop1Key]);
          const _loop2Source = $.group;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.key = _loop2Key;
            $.list = R.copy(_loop2Source[_loop2Key]);
            R.child(R.child(R.slot($, "decks"), $.kind), $.key).value = R.record();
            const _loop3Source = $.list;
            _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
              c.tick();
              $.id = _loop3Key;
              $.n = R.copy(_loop3Source[_loop3Key]);
              R.child(R.child(R.slot($, "decks"), $.kind), $.key).value = R.copy(c.f.array_merge(R.at(R.at($.decks, $.kind), $.key), c.f.array_fill(0, $.n, $.id)));
            }
          }
        }
      }
      return $.decks;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_starter_deck", function rule_fcg_starter_deck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([0, 0, 4, 4, 8, 8, 12, 12, 16, 16, 20, 20, 2, 6, 10, 14, 18, 22, 24, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 42]);
    return null;
  });
  c.declare("fcg_validate_deck", function rule_fcg_validate_deck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["deck","collection"]);
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.deck))) || R.bool((R.cmp(c.f.count($.deck), 25) < 0)))) || R.bool((R.cmp(c.f.count($.deck), 100) > 0))))) {
      throw c.create("InvalidArgumentException", ["⟪018747⟫"]);
    }
    $.cards = R.copy(c.f.fcg_cards());
    $.counts = R.record();
    const _loop4Source = $.deck;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.id = R.copy(_loop4Source[_loop4Key]);
      if (R.bool((R.bool(!R.bool(c.f.is_int($.id))) || R.bool(!R.bool((R.lookup($.cards, $.id) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪018748⟫"]);
      }
      R.child(R.slot($, "counts"), $.id).value = R.add((R.lookup($.counts, $.id, true) ?? 0), 1);
      if (R.bool((R.cmp(R.at($.counts, $.id), (R.lookup($.collection, $.id, true) ?? 0)) > 0))) {
        throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018749⟫") + R.str(R.at(R.at($.cards, $.id), "name")))) + R.str("⟪018750⟫"))]);
      }
      if (R.bool((R.bool(!R.bool(R.at(R.at($.cards, $.id), "unlimited"))) && R.bool((R.cmp(R.at($.counts, $.id), 7) > 0))))) {
        throw c.create("InvalidArgumentException", ["⟪018751⟫"]);
      }
    }
    return c.f.array_values($.deck);
    return null;
  });
  c.declare("fcg_side", function rule_fcg_side(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["deck","hp"]);
    if (_args.length <= 1) $.hp = 80;
    c.f.shuffle(R.slot($, "deck"));
    return R.dict([
      "hp", R.copy($.hp),
      "atk", 0,
      "def", 0,
      "regen", 0,
      "energy", R.copy(c.f.array_fill_keys(c.f.fcg_colors(), 1)),
      "gen", R.copy(c.f.array_fill_keys(c.f.fcg_colors(), 1)),
      "hand", R.copy(c.f.array_splice(R.slot($, "deck"), 0, 3)),
      "deck", R.copy($.deck),
      "monster", null,
      "bonus", 0,
      "bonus_amp", 0,
      "strike_boost", 0,
      "pierce", 0,
      "thorns", R.list([0, 0]),
      "evade", 0,
      "free", R.record(),
      "played_this_turn", 0,
      "played_cards", R.record(),
      "last_color", null,
      "disarm", 0,
      "vuln", 0,
      "endure", 0,
      "barrier", 0,
      "field", null,
      "surge", R.record(),
      "discarded_match", 0,
      "sql_inject", 0,
      "last_card", null
    ]);
    return null;
  });
  c.declare("fcg_opponent_lines", function rule_fcg_opponent_lines(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      0, R.dict(["intro", "⟪018752⟫", "on_player_win", "⟪018753⟫", "on_player_loss", "⟪018754⟫"]),
      1, R.dict(["intro", "⟪018755⟫", "on_player_win", "⟪018756⟫", "on_player_loss", "⟪018757⟫"]),
      2, R.dict(["intro", "⟪018758⟫", "on_player_win", "⟪018759⟫", "on_player_loss", "⟪018760⟫"]),
      3, R.dict(["intro", "⟪018761⟫", "on_player_win", "⟪018762⟫", "on_player_loss", "⟪018763⟫"]),
      4, R.dict(["intro", "⟪018764⟫", "on_player_win", "⟪018765⟫", "on_player_loss", "⟪018766⟫"]),
      5, R.dict(["intro", "⟪018767⟫", "on_player_win", "⟪018768⟫", "on_player_loss", "⟪018769⟫"]),
      6, R.dict(["intro", "⟪018770⟫", "on_player_win", "⟪018771⟫", "on_player_loss", "⟪018772⟫"]),
      7, R.dict(["intro", "⟪018773⟫", "on_player_win", "⟪018774⟫", "on_player_loss", "⟪018775⟫"]),
      8, R.dict(["intro", "⟪018776⟫", "on_player_win", "⟪018777⟫", "on_player_loss", "⟪018778⟫"]),
      9, R.dict(["intro", "⟪018779⟫", "on_player_win", "⟪018780⟫", "on_player_loss", "⟪018781⟫"]),
      10, R.dict(["intro", "⟪018782⟫", "on_player_win", "⟪018783⟫", "on_player_loss", "⟪018784⟫"]),
      11, R.dict(["intro", "⟪018785⟫", "on_player_win", "⟪018786⟫", "on_player_loss", "⟪018787⟫"]),
      12, R.dict(["intro", "⟪018788⟫", "on_player_win", "⟪018789⟫", "on_player_loss", "⟪018790⟫"]),
      13, R.dict(["intro", "⟪018791⟫", "on_player_win", "⟪018792⟫", "on_player_loss", "⟪018793⟫"]),
      14, R.dict(["intro", "⟪018794⟫", "on_player_win", "⟪018795⟫", "on_player_loss", "⟪018796⟫"]),
      15, R.dict(["intro", "⟪018797⟫", "on_player_win", "⟪018798⟫", "on_player_loss", "⟪018799⟫"]),
      16, R.dict(["intro", "⟪018800⟫", "on_player_win", "⟪018801⟫", "on_player_loss", "⟪018802⟫"]),
      17, R.dict(["intro", "⟪018803⟫", "on_player_win", "⟪018804⟫", "on_player_loss", "⟪018805⟫"]),
      18, R.dict(["intro", "⟪018806⟫", "on_player_win", "⟪018807⟫", "on_player_loss", "⟪018808⟫"]),
      19, R.dict(["intro", "⟪018809⟫", "on_player_win", "⟪018810⟫", "on_player_loss", "⟪018811⟫"]),
      20, R.dict(["intro", "⟪018812⟫", "on_player_win", "⟪018813⟫", "on_player_loss", "⟪018814⟫"]),
      21, R.dict(["intro", "⟪018815⟫", "on_player_win", "⟪018816⟫", "on_player_loss", "⟪018817⟫"]),
      22, R.dict(["intro", "⟪018818⟫", "on_player_win", "⟪018819⟫", "on_player_loss", "⟪018820⟫"]),
      23, R.dict(["intro", "⟪018821⟫", "on_player_win", "⟪018822⟫", "on_player_loss", "⟪018823⟫"]),
      24, R.dict(["intro", "⟪018824⟫", "on_player_win", "⟪018825⟫", "on_player_loss", "⟪018826⟫"]),
      25, R.dict(["intro", "⟪018827⟫", "on_player_win", "⟪018828⟫", "on_player_loss", "⟪018829⟫"]),
      26, R.dict(["intro", "⟪018830⟫", "on_player_win", "⟪018831⟫", "on_player_loss", "⟪018832⟫"]),
      27, R.dict(["intro", "⟪018833⟫", "on_player_win", "⟪018834⟫", "on_player_loss", "⟪018835⟫"]),
      28, R.dict(["intro", "⟪018836⟫", "on_player_win", "⟪018837⟫", "on_player_loss", "⟪018838⟫"]),
      29, R.dict(["intro", "⟪018839⟫", "on_player_win", "⟪018840⟫", "on_player_loss", "⟪018841⟫"]),
      30, R.dict(["intro", "⟪018842⟫", "on_player_win", "⟪018843⟫", "on_player_loss", "⟪018844⟫"]),
      31, R.dict(["intro", "⟪018845⟫", "on_player_win", "⟪018846⟫", "on_player_loss", "⟪018847⟫"]),
      32, R.dict(["intro", "⟪018848⟫", "on_player_win", "⟪018849⟫", "on_player_loss", "⟪018850⟫"]),
      33, R.dict(["intro", "⟪018851⟫", "on_player_win", "⟪018852⟫", "on_player_loss", "⟪018853⟫"])
    ]);
    return null;
  });
  c.declare("fcg_opponents", function rule_fcg_opponents(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "opponents"), c.localStatic("fcg_opponents", "opponents", () => null));
      if (R.bool(!R.eq($.opponents, null, true))) {
        return $.opponents;
      }
      $.names = c.table("BUFFALO/fcg/engine","names");
      $.cards = R.copy(c.f.fcg_cards());
      $.opponents = R.record();
      const _loop5Source = $.names;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.i = _loop5Key;
        $.name = R.copy(_loop5Source[_loop5Key]);
        $.level = R.copy((R.bool((R.cmp($.i, 5) < 0)) ? (R.bool((R.cmp($.i, 3) < 0)) ? 1 : 2) : R.add(3, c.f.intdiv((R.num($.i) - R.num(5)), 3))));
        $.pairs = R.copy((R.bool((R.cmp($.i, 5) < 0)) ? R.list([R.add(13, $.i), R.add(18, $.i), R.add(23, $.i)]) : c.f.range(R.add(28, (R.num(4) * R.num((R.num($.i) - R.num(5))))), R.add(31, (R.num(4) * R.num((R.num($.i) - R.num(5))))))));
        $.colors = R.record();
        $.deck = R.record();
        const _loop6Source = $.pairs;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.pair = R.copy(_loop6Source[_loop6Key]);
          R.child(R.slot($, "colors"), R.at(R.at($.cards, (R.num(2) * R.num((R.num($.pair) - R.num(1))))), "color")).value = true;
          _loop7: for (($.n = 0); R.bool(((R.cmp($.n, 4) < 0))); R.increment(R.slot($, "n"), 1, true)) {
            c.tick();
            R.child(R.slot($, "deck")).value = (R.num(2) * R.num((R.num($.pair) - R.num(1))));
          }
          if (R.bool((R.cmp($.i, 5) >= 0))) {
            _loop8: for (($.n = 0); R.bool(((R.cmp($.n, 2) < 0))); R.increment(R.slot($, "n"), 1, true)) {
              c.tick();
              R.child(R.slot($, "deck")).value = R.add((R.num(2) * R.num((R.num($.pair) - R.num(1)))), 1);
            }
          }
        }
        const _loop9Source = c.f.array_keys($.colors);
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.color = R.copy(_loop9Source[_loop9Key]);
          $.base = (R.num(4) * R.num(c.f.array_search($.color, c.f.fcg_colors(), true)));
          _loop10: for (($.n = 0); R.bool(((R.cmp($.n, 5) < 0))); R.increment(R.slot($, "n"), 1, true)) {
            c.tick();
            R.child(R.slot($, "deck")).value = R.copy($.base);
          }
          _loop11: for (($.n = 0); R.bool(((R.cmp($.n, 3) < 0))); R.increment(R.slot($, "n"), 1, true)) {
            c.tick();
            R.child(R.slot($, "deck")).value = R.add($.base, 2);
          }
        }
        _loop12: while (R.bool((R.cmp(c.f.count($.deck), 30) < 0))) {
          c.tick();
          R.child(R.slot($, "deck")).value = 20;
        }
        R.child(R.slot($, "opponents"), $.i).value = R.dict([
          "id", R.copy($.i),
          "name", (R.str("✦") + R.str($.name)),
          "level", R.copy($.level),
          "deck", R.copy($.deck),
          "portrait", R.copy((R.bool((R.cmp($.i, 5) < 0)) ? (R.str((R.str("img/n_") + R.str(R.add(34, $.i)))) + R.str(".gif")) : (R.str((R.str("img/fcg/fireseeds/") + R.str(c.f.sprintf("%02d", (R.num($.i) - R.num(4)))))) + R.str(".png")))),
          "hp", R.add(80, (R.num(10) * R.num(c.f.max(0, (R.num($.level) - R.num(2))))))
        ]);
      }
      $.new = R.list([
        R.list(["⟪018870⟫", 5, 110, R.list([76, 77, 80, 81, 99, 103, 113])]),
        R.list(["⟪018871⟫", 6, 115, R.list([86, 87, 90, 91, 94, 108, 109])]),
        R.list(["⟪018872⟫", 6, 115, R.list([82, 83, 88, 89, 97, 102, 107])]),
        R.list(["⟪018873⟫", 7, 120, R.list([78, 79, 84, 85, 92, 93, 95, 105])])
      ]);
      const _loop13Source = $.new;
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.i = _loop13Key;
        $.row = R.copy(_loop13Source[_loop13Key]);
        ((_items14) => {
          $.name = R.copy(R.at(_items14, 0));
          $.level = R.copy(R.at(_items14, 1));
          $.hp = R.copy(R.at(_items14, 2));
          $.pairs = R.copy(R.at(_items14, 3));
          return _items14;
        })(R.copy($.row));
        $.deck = R.record();
        $.colors = R.record();
        const _loop15Source = $.pairs;
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.pair = R.copy(_loop15Source[_loop15Key]);
          $.id = (R.num(2) * R.num((R.num($.pair) - R.num(1))));
          R.child(R.slot($, "colors"), R.at(R.at($.cards, $.id), "color")).value = true;
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.add($.id, 1)])));
        }
        const _loop16Source = c.f.array_keys($.colors);
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.color = R.copy(_loop16Source[_loop16Key]);
          $.id = (R.num(4) * R.num(c.f.array_search($.color, c.f.fcg_colors(), true)));
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.copy($.id), R.add($.id, 2), R.add($.id, 2)])));
        }
        R.child(R.slot($, "opponents"), R.add(17, $.i)).value = R.dict([
          "id", R.add(17, $.i),
          "name", (R.str("✦") + R.str($.name)),
          "level", R.copy($.level),
          "hp", R.copy($.hp),
          "deck", R.copy($.deck),
          "portrait", (R.str((R.str("img/fcg/fireseeds/") + R.str(R.add(13, $.i)))) + R.str(".png"))
        ]);
      }
      const _loop17Source = c.f.range(5, 20);
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.id = R.copy(_loop17Source[_loop17Key]);
        R.child(R.child(R.slot($, "opponents"), $.id), "has_hard").value = true;
        R.child(R.child(R.slot($, "opponents"), $.id), "hard_hp").value = R.add(R.at(R.at($.opponents, $.id), "hp"), 25);
        R.child(R.child(R.slot($, "opponents"), $.id), "hard_level").value = R.add(R.at(R.at($.opponents, $.id), "level"), 2);
      }
      R.child(R.slot($, "opponents"), 21).value = R.dict(["id", 21, "name", "⟪018874⟫", "level", 7, "hp", 120, "deck", R.copy(R.at(R.at(c.f.fcg_npc_decks(), "adaptive"), "W")), "portrait", "img/fcg/fireseeds/17.png", "adaptive", true]);
      $.vol3 = R.list([
        R.list(["⟪018875⟫", 6, 115, R.list([118, 120, 121, 122, 124, 125, 126])]),
        R.list(["⟪018876⟫", 6, 115, R.list([128, 129, 130, 131, 132, 133, 134, 135])]),
        R.list(["⟪018877⟫", 7, 120, R.list([116, 117, 136, 138, 139, 140, 142, 144, 145])]),
        R.list(["⟪018878⟫", 7, 120, R.list([119, 123, 127, 137, 141, 143, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155])])
      ]);
      const _loop18Source = $.vol3;
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.i = _loop18Key;
        $.row = R.copy(_loop18Source[_loop18Key]);
        ((_items19) => {
          $.name = R.copy(R.at(_items19, 0));
          $.level = R.copy(R.at(_items19, 1));
          $.hp = R.copy(R.at(_items19, 2));
          $.pairs = R.copy(R.at(_items19, 3));
          return _items19;
        })(R.copy($.row));
        $.deck = R.record();
        $.colors = R.record();
        const _loop20Source = $.pairs;
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.pair = R.copy(_loop20Source[_loop20Key]);
          $.id = (R.num(2) * R.num((R.num($.pair) - R.num(1))));
          R.child(R.slot($, "colors"), R.at(R.at($.cards, $.id), "color")).value = true;
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.add($.id, 1)])));
        }
        const _loop21Source = c.f.array_keys($.colors);
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.color = R.copy(_loop21Source[_loop21Key]);
          $.id = (R.num(4) * R.num(c.f.array_search($.color, c.f.fcg_colors(), true)));
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.copy($.id), R.add($.id, 2), R.add($.id, 2)])));
        }
        R.child(R.slot($, "opponents"), R.add(22, $.i)).value = R.dict([
          "id", R.add(22, $.i),
          "name", (R.str("✦") + R.str($.name)),
          "level", R.copy($.level),
          "hp", R.copy($.hp),
          "deck", R.copy($.deck),
          "portrait", (R.str((R.str("img/fcg/fireseeds/") + R.str(R.add(18, $.i)))) + R.str(".png")),
          "has_hard", true,
          "hard_hp", R.add($.hp, 25),
          "hard_level", R.add($.level, 2)
        ]);
      }
      $.vol4 = R.list([
        R.list(["⟪018879⟫", 6, 115, R.list([156, 157, 158, 159, 165, 166, 167, 190, 192, 194])]),
        R.list(["⟪018880⟫", 6, 115, R.list([162, 164, 169, 170, 180, 181, 182, 183, 184, 187])]),
        R.list(["⟪018881⟫", 7, 120, R.list([163, 171, 172, 174, 175, 186, 188, 189, 191, 193])]),
        R.list(["⟪018882⟫", 7, 120, R.list([160, 161, 168, 173, 176, 177, 178, 179, 185, 195])])
      ]);
      const _loop22Source = $.vol4;
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.i = _loop22Key;
        $.row = R.copy(_loop22Source[_loop22Key]);
        ((_items23) => {
          $.name = R.copy(R.at(_items23, 0));
          $.level = R.copy(R.at(_items23, 1));
          $.hp = R.copy(R.at(_items23, 2));
          $.pairs = R.copy(R.at(_items23, 3));
          return _items23;
        })(R.copy($.row));
        $.deck = R.record();
        $.colors = R.record();
        const _loop24Source = $.pairs;
        _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
          c.tick();
          $.pair = R.copy(_loop24Source[_loop24Key]);
          $.id = (R.num(2) * R.num((R.num($.pair) - R.num(1))));
          R.child(R.slot($, "colors"), R.at(R.at($.cards, $.id), "color")).value = true;
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.add($.id, 1)])));
        }
        const _loop25Source = c.f.array_keys($.colors);
        _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
          c.tick();
          $.color = R.copy(_loop25Source[_loop25Key]);
          $.id = (R.num(4) * R.num(c.f.array_search($.color, c.f.fcg_colors(), true)));
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.copy($.id), R.add($.id, 2), R.add($.id, 2)])));
        }
        R.child(R.slot($, "opponents"), R.add(26, $.i)).value = R.dict([
          "id", R.add(26, $.i),
          "name", (R.str("✦") + R.str($.name)),
          "level", R.copy($.level),
          "hp", R.copy($.hp),
          "deck", R.copy($.deck),
          "portrait", (R.str((R.str("img/fcg/fireseeds/") + R.str(R.add(22, $.i)))) + R.str(".png")),
          "has_hard", true,
          "hard_hp", R.add($.hp, 25),
          "hard_level", R.add($.level, 2)
        ]);
      }
      $.vol5 = R.list([
        R.list(["⟪018883⟫", 7, 120, R.list([205, 206, 207, 208, 210, 214, 224, 232, 233, 234])]),
        R.list(["⟪018884⟫", 7, 120, R.list([196, 197, 198, 202, 213, 215, 216, 217, 218, 223])]),
        R.list(["⟪018885⟫", 8, 125, R.list([201, 204, 209, 211, 212, 220, 227, 229, 231, 235])]),
        R.list(["⟪018886⟫", 8, 130, R.list([199, 200, 203, 219, 221, 222, 225, 226, 228, 230])])
      ]);
      const _loop26Source = $.vol5;
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.i = _loop26Key;
        $.row = R.copy(_loop26Source[_loop26Key]);
        ((_items27) => {
          $.name = R.copy(R.at(_items27, 0));
          $.level = R.copy(R.at(_items27, 1));
          $.hp = R.copy(R.at(_items27, 2));
          $.pairs = R.copy(R.at(_items27, 3));
          return _items27;
        })(R.copy($.row));
        $.deck = R.record();
        $.colors = R.record();
        const _loop28Source = $.pairs;
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.pair = R.copy(_loop28Source[_loop28Key]);
          $.id = (R.num(2) * R.num((R.num($.pair) - R.num(1))));
          R.child(R.slot($, "colors"), R.at(R.at($.cards, $.id), "color")).value = true;
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.add($.id, 1)])));
        }
        const _loop29Source = c.f.array_keys($.colors);
        _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
          c.tick();
          $.color = R.copy(_loop29Source[_loop29Key]);
          $.id = (R.num(4) * R.num(c.f.array_search($.color, c.f.fcg_colors(), true)));
          $.deck = R.copy(c.f.array_merge($.deck, R.list([R.copy($.id), R.copy($.id), R.copy($.id), R.add($.id, 2), R.add($.id, 2)])));
        }
        R.child(R.slot($, "opponents"), R.add(30, $.i)).value = R.dict([
          "id", R.add(30, $.i),
          "name", (R.str("✦") + R.str($.name)),
          "level", R.copy($.level),
          "hp", R.copy($.hp),
          "deck", R.copy($.deck),
          "portrait", (R.str((R.str("img/fcg/fireseeds/") + R.str(R.add(26, $.i)))) + R.str(".png")),
          "has_hard", true,
          "hard_hp", R.add($.hp, 25),
          "hard_level", R.add($.level, 2)
        ]);
      }
      const _loop30Source = c.f.fcg_opponent_lines();
      _loop30: for (const _loop30Key of R.keys(_loop30Source)) {
        c.tick();
        $.id = _loop30Key;
        $.meta = R.copy(_loop30Source[_loop30Key]);
        if (R.bool((R.lookup($.opponents, $.id) != null))) {
          R.modify(R.child(R.slot($, "opponents"), $.id), "+", $.meta);
        }
      }
      return $.opponents;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_hard_drop_pool", function rule_fcg_hard_drop_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["opponent"]);
    $.cards = R.copy(c.f.fcg_cards());
    $.pool = R.record();
    $.signature = R.copy(c.f.array_filter(c.f.array_unique(R.at(R.at(c.f.fcg_opponents(), $.opponent), "deck")), (() => {
      const _captured = R.scope();
      _captured.cards = R.copy($.cards);
      return function rule_closure_include_fcg_engine_php_347(..._args) {
        const $ = R.bindArgs(_captured, _args, ["id"]);
        return !R.bool(R.at(R.at($.cards, $.id), "unlimited"));
        return null;
      };
    })()));
    const _loop31Source = $.signature;
    _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
      c.tick();
      $.id = R.copy(_loop31Source[_loop31Key]);
      R.child(R.slot($, "pool")).value = R.copy($.id);
      if (R.bool(R.at(R.at($.cards, $.id), "upgraded"))) {
        R.child(R.slot($, "pool")).value = R.copy($.id);
      }
    }
    const _loop32Source = c.f.array_diff(c.f.array_unique(R.at(R.at(c.f.fcg_npc_decks(), "hard"), $.opponent)), $.signature);
    _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
      c.tick();
      $.id = R.copy(_loop32Source[_loop32Key]);
      if (R.bool((R.bool(!R.bool(R.at(R.at($.cards, $.id), "unlimited"))) && R.bool((R.bool(R.at(R.at($.cards, $.id), "upgraded")) || R.bool(R.at(R.at($.cards, $.id), "rare"))))))) {
        R.child(R.slot($, "pool")).value = R.copy($.id);
      }
    }
    return $.pool;
    return null;
  });
  c.declare("fcg_new_match", function rule_fcg_new_match(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["deck","opponent","now","hard","evo","turn_mode"]);
    if (_args.length <= 3) $.hard = false;
    if (_args.length <= 4) $.evo = null;
    if (_args.length <= 5) $.turn_mode = "instinct";
    $.all = R.copy(c.f.fcg_opponents());
    if (R.bool((R.bool(!R.bool(c.f.is_int($.opponent))) || R.bool(!R.bool((R.lookup($.all, $.opponent) != null)))))) {
      throw c.create("InvalidArgumentException", ["⟪018887⟫"]);
    }
    if (R.bool(!R.bool(c.f.is_bool($.hard)))) {
      throw c.create("InvalidArgumentException", ["⟪018633⟫"]);
    }
    $.o = R.copy(R.at($.all, $.opponent));
    if (R.bool((R.bool($.hard) && R.bool(!R.bool(R.lookup($.o, "has_hard")))))) {
      throw c.create("InvalidArgumentException", ["⟪018888⟫"]);
    }
    if (R.bool($.hard)) {
      R.child(R.slot($, "o"), "deck").value = R.copy(R.at(R.at(c.f.fcg_npc_decks(), "hard"), $.opponent));
      R.child(R.slot($, "o"), "hp").value = R.copy(R.at($.o, "hard_hp"));
    }
    if (R.bool(R.eq($.opponent, 21, true))) {
      $.evo = R.copy(($.evo ?? c.f.fcg_evo_initial_state()));
      $.color = R.copy(R.at(c.f.fcg_colors(), c.f.random_int(0, 4)));
      R.child(R.slot($, "o"), "deck").value = R.copy(R.at(R.at($.evo, "decks"), $.color));
    }
    $.m = R.dict([
      "id", R.copy(c.f.bin2hex(c.f.random_bytes(12))),
      "opponent", R.copy($.opponent),
      "hard", R.copy($.hard),
      "turn", 1,
      "deadline", R.add($.now, 10),
      "ai_at", R.add($.now, (R.bool($.hard) ? 1 : 2)),
      "sides", R.list([R.copy(c.f.fcg_side($.deck)), R.copy(c.f.fcg_side(R.at($.o, "deck"), R.at($.o, "hp")))]),
      "drop_pool", R.copy((R.bool($.hard) ? c.f.fcg_hard_drop_pool($.opponent) : R.at($.o, "deck"))),
      "last_spell", null,
      "result", null,
      "rewarded", false,
      "stickers", R.dict([1, R.dict(["id", 1, "at", R.copy($.now)])]),
      "log", R.list([R.copy((R.lookup($.o, "intro", true) ?? "⟪018889⟫"))])
    ]);
    if (R.bool($.hard)) {
      c.f.fcg_log(R.slot($, "m"), "⟪018890⟫");
    }
    if (R.bool(R.eq($.opponent, 21, true))) {
      R.child(R.slot($, "m"), "ai_color").value = R.copy($.color);
      R.child(R.slot($, "m"), "ai_gen").value = R.copy(R.at(R.at($.evo, "gen"), $.color));
      R.child(R.slot($, "m"), "ai_change").value = R.copy(R.at(R.at(R.at($.evo, "deck_stats"), $.color), "last_change"));
      R.child(R.slot($, "m"), "telemetry").value = R.copy(c.f.array_fill(0, 2, R.dict([
        "played", R.record(),
        "solo_played", R.record(),
        "seen_turns", R.record(),
        "stalled_turns", R.record(),
        "seen_this_turn", R.record(),
        "turns", 0,
        "energy_starved", 0,
        "hand_starved", 0
      ])));
      const _loop33Source = R.list([0, 1]);
      _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
        c.tick();
        $.side = R.copy(_loop33Source[_loop33Key]);
        c.f.fcg_evo_observe_hand(R.slot($, "m"), $.side);
      }
      $.label = R.copy(R.at(R.dict(["W", "⟪018195⟫", "R", "⟪018196⟫", "Y", "⟪018197⟫", "G", "⟪018198⟫", "B", "⟪018199⟫"]), $.color));
      c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.str((R.str("⟪018891⟫") + R.str($.label))) + R.str("⟪018892⟫ "))) + R.str(R.at($.m, "ai_gen")))) + R.str(" ⟪018893⟫"))) + R.str(R.at($.m, "ai_change"))));
    }
    R.child(R.slot($, "m"), "turn_modes").value = R.list([R.copy($.turn_mode), "instinct"]);
    c.f.fcg_reset_turn_timers(R.slot($, "m"), $.now);
    return $.m;
    return null;
  });
  c.declare("fcg_has_playable_card", function rule_fcg_has_playable_card(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"]);
    $.s = R.copy(R.at(R.at($.m, "sides"), $.side));
    $.cards = R.copy(c.f.fcg_cards());
    const _loop34Source = R.at($.s, "hand");
    _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
      c.tick();
      $.slot = _loop34Key;
      $.id = R.copy(_loop34Source[_loop34Key]);
      $.c = R.copy(R.at($.cards, $.id));
      if (R.bool((R.bool((R.cmp(R.at(R.at($.s, "energy"), R.at($.c, "color")), c.f.fcg_card_cost($.s, $.slot)) >= 0)) && R.bool((R.bool(!R.eq(R.at($.c, "type"), "monster", true)) || R.bool(c.f.fcg_can_summon($.s, $.c))))))) {
        return true;
      }
    }
    return false;
    return null;
  });
  c.declare("fcg_side_turn_seconds", function rule_fcg_side_turn_seconds(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"]);
    if (R.bool(R.eq((R.lookup(R.lookup($.m, "turn_modes", true), $.side, true) ?? "instinct"), "think", true))) {
      return 180;
    }
    return (R.bool(R.eq(R.at($.m, "turn"), 1, true)) ? 10 : 5);
    return null;
  });
  c.declare("fcg_reset_turn_timers", function rule_fcg_reset_turn_timers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","now"], [0]);
    try {
      R.child(R.slot($, "m"), "turn_modes").value = R.copy((R.lookup($.m, "turn_modes", true) ?? R.list(["instinct", "instinct"])));
      R.child(R.slot($, "m"), "turn_started").value = R.copy($.now);
      R.child(R.slot($, "m"), "turn_done").value = R.list([false, false]);
      R.child(R.slot($, "m"), "no_playable_shortened").value = R.list([false, false]);
      R.child(R.slot($, "m"), "side_deadlines").value = R.list([R.add($.now, c.f.fcg_side_turn_seconds($.m, 0)), R.add($.now, c.f.fcg_side_turn_seconds($.m, 1))]);
      R.child(R.slot($, "m"), "side_extensions").value = R.list([0, 0]);
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_refresh_turn_deadline", function rule_fcg_refresh_turn_deadline(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","now"], [0]);
    try {
      if (R.bool(!R.bool((R.lookup($.m, "side_deadlines") != null)))) {
        R.child(R.slot($, "m"), "turn_modes").value = R.list(["instinct", "instinct"]);
        R.child(R.slot($, "m"), "turn_done").value = R.list([false, false]);
        R.child(R.slot($, "m"), "turn_started").value = (R.num(R.at($.m, "deadline")) - R.num((R.bool(R.eq(R.at($.m, "turn"), 1, true)) ? 10 : 5)));
        R.child(R.slot($, "m"), "side_deadlines").value = R.list([R.copy(R.at($.m, "deadline")), R.copy(R.at($.m, "deadline"))]);
        R.child(R.slot($, "m"), "no_playable_shortened").value = R.list([false, false]);
        R.child(R.slot($, "m"), "side_extensions").value = R.list([0, 0]);
      }
      const _loop35Source = (R.bool(!R.bool(R.lookup($.m, "live"))) ? R.list([0]) : R.list([0, 1]));
      _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
        c.tick();
        $.side = R.copy(_loop35Source[_loop35Key]);
        if (R.bool((R.bool((R.bool(!R.bool(R.at(R.at($.m, "turn_done"), $.side))) && R.bool(R.eq(R.at(R.at($.m, "turn_modes"), $.side), "think", true)))) && R.bool(!R.bool(c.f.fcg_has_playable_card($.m, $.side)))))) {
          R.child(R.child(R.slot($, "m"), "side_deadlines"), $.side).value = R.copy(c.f.min(R.at(R.at($.m, "side_deadlines"), $.side), R.add($.now, 5)));
          R.child(R.child(R.slot($, "m"), "no_playable_shortened"), $.side).value = true;
        }
      }
      $.pending = R.record();
      const _loop36Source = (R.bool(!R.bool(R.lookup($.m, "live"))) ? R.list([0]) : R.list([0, 1]));
      _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
        c.tick();
        $.side = R.copy(_loop36Source[_loop36Key]);
        if (R.bool(!R.bool(R.at(R.at($.m, "turn_done"), $.side)))) {
          R.child(R.slot($, "pending")).value = R.copy(R.at(R.at($.m, "side_deadlines"), $.side));
        }
      }
      R.child(R.slot($, "m"), "deadline").value = R.copy((R.bool($.pending) ? c.f.min($.pending) : $.now));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_set_turn_mode", function rule_fcg_set_turn_mode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","mode","now"], [0]);
    try {
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      if (R.bool(R.eq(R.at(R.at($.m, "turn_modes"), $.side), $.mode, true))) {
        return null;
      }
      R.child(R.child(R.slot($, "m"), "turn_modes"), $.side).value = R.copy($.mode);
      if (R.bool((R.bool(!R.bool(R.at(R.at($.m, "turn_done"), $.side))) && R.bool(!R.bool(R.at(R.at($.m, "no_playable_shortened"), $.side)))))) {
        R.child(R.child(R.slot($, "m"), "side_deadlines"), $.side).value = R.add(R.at($.m, "turn_started"), c.f.fcg_side_turn_seconds($.m, $.side));
      }
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_end_turn", function rule_fcg_end_turn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","now"], [0]);
    try {
      if (R.bool((R.bool(!R.eq(R.at($.m, "result"), null, true)) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.m, "turn_done", true), $.side))))))) {
        return null;
      }
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      R.child(R.child(R.slot($, "m"), "turn_done"), $.side).value = true;
      R.child(R.child(R.slot($, "m"), "side_deadlines"), $.side).value = R.copy($.now);
      if (R.bool(!R.bool(R.lookup($.m, "live")))) {
        $.until = R.copy(c.f.max($.now, R.add(R.at($.m, "turn_started"), (R.bool(R.eq(R.at($.m, "turn"), 1, true)) ? 10 : 5))));
        $.guard = 0;
        _loop37: while (R.bool((R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) && R.bool((R.cmp(R.at($.m, "ai_at"), $.until) < 0)))) && R.bool((R.cmp(R.increment(R.slot($, "guard"), 1, true), 1200) < 0))))) {
          c.tick();
          $.at = R.copy(R.at($.m, "ai_at"));
          $.before = R.copy(R.at(R.at(R.at($.m, "sides"), 1), "played_this_turn"));
          c.f.fcg_ai(R.slot($, "m"));
          R.child(R.slot($, "m"), "ai_at").value = R.add($.at, (R.bool(!R.bool(!R.bool(R.lookup($.m, "hard")))) ? 1 : 2));
          if (R.bool((R.cmp(R.at(R.at(R.at($.m, "sides"), 1), "played_this_turn"), $.before) > 0))) {
            R.increment(R.slot($, "until"), 1, true);
          }
        }
        R.child(R.child(R.slot($, "m"), "turn_done"), 1).value = true;
      }
      if (R.bool((R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) && R.bool(R.at(R.at($.m, "turn_done"), 0)))) && R.bool(R.at(R.at($.m, "turn_done"), 1))))) {
        c.f.fcg_turn(R.slot($, "m"), $.now);
        if (R.bool(!R.bool(R.lookup($.m, "live")))) {
          R.child(R.slot($, "m"), "ai_at").value = R.add($.now, (R.bool(!R.bool(!R.bool(R.lookup($.m, "hard")))) ? 1 : 2));
        }
      } else {
        c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_public_timers", function rule_fcg_public_timers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"], [0]);
    try {
      R.child(R.slot($, "m"), "deadline").value = R.copy((R.lookup(R.lookup($.m, "side_deadlines", true), $.side, true) ?? R.at($.m, "deadline")));
      R.child(R.slot($, "m"), "turn_mode").value = R.copy((R.lookup(R.lookup($.m, "turn_modes", true), $.side, true) ?? "instinct"));
      R.child(R.slot($, "m"), "turn_seconds").value = R.copy(c.f.fcg_side_turn_seconds($.m, $.side));
      R.child(R.slot($, "m"), "my_turn_done").value = !R.bool(!R.bool(R.lookup(R.lookup($.m, "turn_done", true), $.side)));
      R.child(R.slot($, "m"), "opp_turn_done").value = !R.bool(!R.bool(R.lookup(R.lookup($.m, "turn_done", true), (R.num(1) - R.num($.side)))));
      R.child(R.slot($, "m"), "no_playable").value = !R.bool(!R.bool(R.lookup(R.lookup($.m, "no_playable_shortened", true), $.side)));
      R.remove($.m, "turn_modes");
      R.remove($.m, "side_deadlines");
      R.remove($.m, "turn_done");
      R.remove($.m, "no_playable_shortened");
      R.remove($.m, "side_extensions");
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_log", function rule_fcg_log(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","line"], [0]);
    try {
      R.child(R.child(R.slot($, "m"), "log")).value = R.copy($.line);
      if (R.bool((R.cmp(c.f.count(R.at($.m, "log")), 40) > 0))) {
        R.child(R.slot($, "m"), "log").value = R.copy(c.f.array_slice(R.at($.m, "log"), (-R.num(40))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_draw", function rule_fcg_draw(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s","n","safe"], [0]);
    if (_args.length <= 1) $.n = 1;
    if (_args.length <= 2) $.safe = false;
    try {
      _loop38: for (($.i = 0); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.cmp(c.f.count(R.at($.s, "hand")), 6) >= 0)) || R.bool(!R.bool(R.at($.s, "deck")))))) {
          if (R.bool((R.bool(!R.bool($.safe)) || R.bool((R.cmp(c.f.count(R.at($.s, "hand")), 6) < 0))))) {
            R.increment(R.child(R.slot($, "s"), "regen"), -1, true);
          }
        } else {
          R.child(R.child(R.slot($, "s"), "hand")).value = R.copy(c.f.array_shift(R.child(R.slot($, "s"), "deck")));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_energy", function rule_fcg_energy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s","color","n","kind"], [0]);
    if (_args.length <= 3) $.kind = "energy";
    try {
      const _loop39Source = (R.bool(R.eq($.color, "ALL", true)) ? c.f.fcg_colors() : R.list([R.copy($.color)]));
      _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
        c.tick();
        $.c = R.copy(_loop39Source[_loop39Key]);
        R.child(R.child(R.slot($, "s"), $.kind), $.c).value = R.copy(c.f.max((R.bool(R.eq($.kind, "gen", true)) ? 1 : 0), c.f.min(99, R.add(R.at(R.at($.s, $.kind), $.c), $.n))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_steal", function rule_fcg_steal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b","stat","n"], [0,1]);
    try {
      if (R.bool((R.bool(R.eq($.stat, "energy", true)) || R.bool(R.eq($.stat, "gen_max", true))))) {
        $.key = R.copy((R.bool(R.eq($.stat, "energy", true)) ? "energy" : "gen"));
        $.c = R.copy(c.f.array_search(c.f.max(R.at($.b, $.key)), R.at($.b, $.key), true));
        $.n = R.copy(c.f.min($.n, c.f.max(0, (R.num(R.at(R.at($.b, $.key), $.c)) - R.num((R.bool(R.eq($.key, "gen", true)) ? 1 : 0))))));
        c.f.fcg_energy(R.slot($, "b"), $.c, (-R.num($.n)), $.key);
        c.f.fcg_energy(R.slot($, "a"), $.c, $.n, $.key);
      } else {
        $.n = R.copy(c.f.min($.n, c.f.max(0, R.at($.b, $.stat))));
        R.modify(R.child(R.slot($, "b"), $.stat), "-", $.n);
        R.modify(R.child(R.slot($, "a"), $.stat), "+", $.n);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_find_relay", function rule_fcg_find_relay(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ops"]);
    const _loop40Source = c.f.fcg_tokens($.ops);
    _loop40: for (const _loop40Key of R.keys(_loop40Source)) {
      c.tick();
      $.token = R.copy(_loop40Source[_loop40Key]);
      if (R.bool(c.f.preg_match("/^relay\\((ALL|[WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/s", $.token, R.slot($, "p")))) {
        return R.dict(["color", R.copy(R.at($.p, 1)), "cost", R.int(R.at($.p, 2)), "ops", R.copy(c.f.trim(R.at($.p, 3))), "token", R.copy($.token)]);
      }
    }
    return null;
    return null;
  });
  c.declare("fcg_can_pay_relay", function rule_fcg_can_pay_relay(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","relay"]);
    if (R.bool(!R.bool($.relay))) {
      return false;
    }
    return (R.bool(R.eq(R.at($.relay, "color"), "ALL", true)) ? (R.cmp(c.f.min(R.at($.side, "energy")), R.at($.relay, "cost")) >= 0) : (R.cmp((R.lookup(R.lookup($.side, "energy", true), R.at($.relay, "color"), true) ?? 0), R.at($.relay, "cost")) >= 0));
    return null;
  });
  c.declare("fcg_lowest_energy_color", function rule_fcg_lowest_energy_color(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side"]);
    $.best = null;
    $.min = c.constant("PHP_INT_MAX");
    const _loop41Source = c.f.fcg_colors();
    _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
      c.tick();
      $.c = R.copy(_loop41Source[_loop41Key]);
      $.val = R.copy((R.lookup(R.lookup($.side, "energy", true), $.c, true) ?? 0));
      if (R.bool((R.cmp($.val, $.min) < 0))) {
        $.min = R.copy($.val);
        $.best = R.copy($.c);
      }
    }
    return ($.best ?? "W");
    return null;
  });
  c.declare("fcg_trigger_build_mend", function rule_fcg_trigger_build_mend(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side"], [0]);
    try {
      $.mend = R.int(c.f.fcg_aura($.side, "aura_build_mend"));
      if (R.bool((R.cmp($.mend, 0) > 0))) {
        R.child(R.slot($, "side"), "barrier").value = R.add((R.lookup($.side, "barrier", true) ?? 0), $.mend);
        R.child(R.slot($, "side"), "hp").value = R.copy(c.f.min((R.lookup($.side, "mhp", true) ?? 200), R.add(R.at($.side, "hp"), $.mend)));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_strip_refactor", function rule_fcg_strip_refactor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ops"]);
    $.out = R.record();
    const _loop42Source = c.f.fcg_tokens($.ops);
    _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
      c.tick();
      $.token = R.copy(_loop42Source[_loop42Key]);
      if (R.bool(!R.eq(c.f.strpos($.token, "refactor("), 0, true))) {
        R.child(R.slot($, "out")).value = R.copy($.token);
      }
    }
    return c.f.implode("; ", $.out);
    return null;
  });
  c.declare("fcg_card_matches_kw", function rule_fcg_card_matches_kw(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card","kw"]);
    if (R.bool(!R.bool(!R.bool(R.lookup($.card, "unlimited"))))) {
      return false;
    }
    $.ops = R.copy(c.f.fcg_strip_refactor(R.at($.card, "ops")));
    if (R.bool(R.eq($.kw, "strike", true))) {
      return R.bool(c.f.preg_match("/\\bstrike(?:_artillery)?\\(/", $.ops));
    }
    if (R.bool(R.eq($.kw, "trap", true))) {
      return !R.eq(c.f.strpos($.ops, "trap_set("), false, true);
    }
    if (R.bool(R.eq($.kw, "shield_slam", true))) {
      return !R.eq(c.f.strpos($.ops, "shield_slam("), false, true);
    }
    return false;
    return null;
  });
  c.declare("fcg_is_direct_dmg_spell", function rule_fcg_is_direct_dmg_spell(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card","relayed"]);
    if (_args.length <= 1) $.relayed = true;
    if (R.bool((R.bool(!R.eq(R.at($.card, "type"), "spell", true)) || R.bool(!R.bool(!R.bool(R.lookup($.card, "unlimited"))))))) {
      return false;
    }
    $.ops = R.copy(c.f.fcg_tokens(R.at($.card, "ops")));
    $.active = R.record();
    const _loop43Source = $.ops;
    _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
      c.tick();
      $.token = R.copy(_loop43Source[_loop43Key]);
      if (R.bool(R.eq(c.f.strpos($.token, "refactor("), 0, true))) {
        continue _loop43;
      }
      if (R.bool((R.bool(!R.bool($.relayed)) && R.bool(R.eq(c.f.strpos($.token, "relay("), 0, true))))) {
        continue _loop43;
      }
      R.child(R.slot($, "active")).value = R.copy($.token);
    }
    return R.bool(c.f.preg_match("/\\b(?:pierce_enemy|burst_poison|conscience_burst|miracle_ga01)\\(|lose_hp\\(enemy\\b/", c.f.implode("; ", $.active)));
    return null;
  });
  c.declare("fcg_search_kw", function rule_fcg_search_kw(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","kw","n"], [0]);
    try {
      $.cards = R.copy(c.f.fcg_cards());
      $.drawn = 0;
      const _loop44Source = R.at($.a, "deck");
      _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
        c.tick();
        $.i = _loop44Key;
        $.id = R.copy(_loop44Source[_loop44Key]);
        if (R.bool((R.cmp($.drawn, $.n) >= 0))) {
          break _loop44;
        }
        if (R.bool(!R.bool(c.f.fcg_card_matches_kw(R.at($.cards, $.id), $.kw)))) {
          continue _loop44;
        }
        if (R.bool((R.cmp(c.f.count(R.at($.a, "hand")), 6) >= 0))) {
          R.increment(R.child(R.slot($, "a"), "regen"), -1, true);
          R.increment(R.slot($, "drawn"), 1, true);
        } else {
          R.child(R.child(R.slot($, "a"), "hand")).value = R.copy($.id);
          R.remove(R.at($.a, "deck"), $.i);
          R.increment(R.slot($, "drawn"), 1, true);
        }
      }
      if (R.bool((R.cmp($.drawn, 0) > 0))) {
        R.child(R.slot($, "a"), "deck").value = R.copy(c.f.array_values(R.at($.a, "deck")));
        c.f.shuffle(R.child(R.slot($, "a"), "deck"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_tokens", function rule_fcg_tokens(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ops"]);
    $.out = R.record();
    $.buf = "";
    $.depth = 0;
    $.len = R.copy(c.f.strlen($.ops));
    _loop45: for (($.i = 0); R.bool(((R.cmp($.i, $.len) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.ch = R.copy(R.at($.ops, $.i));
      if (R.bool(R.eq($.ch, "(", true))) {
        R.increment(R.slot($, "depth"), 1, true);
      } else if (R.bool((R.bool(R.eq($.ch, ")", true)) && R.bool((R.cmp($.depth, 0) > 0))))) {
        R.increment(R.slot($, "depth"), -1, true);
      }
      if (R.bool((R.bool(R.eq($.ch, ";", true)) && R.bool(R.eq($.depth, 0, true))))) {
        if (R.bool(!R.eq(c.f.trim($.buf), "", true))) {
          R.child(R.slot($, "out")).value = R.copy(c.f.trim($.buf));
        }
        $.buf = "";
      } else {
        R.modify(R.slot($, "buf"), ".", $.ch);
      }
    }
    if (R.bool(!R.eq(c.f.trim($.buf), "", true))) {
      R.child(R.slot($, "out")).value = R.copy(c.f.trim($.buf));
    }
    return $.out;
    return null;
  });
  c.declare("fcg_has_mastery", function rule_fcg_has_mastery(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","color","n"]);
    return (R.bool(!R.bool(!R.bool(R.lookup($.side, "sql_inject")))) || R.bool((R.cmp((R.lookup(R.lookup($.side, "gen", true), $.color, true) ?? 1), $.n) >= 0)));
    return null;
  });
  c.declare("fcg_card_cost", function rule_fcg_card_cost(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","slot"]);
    if (R.bool(!R.bool((R.lookup(R.lookup($.side, "hand", true), $.slot) != null)))) {
      return 99;
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.side, "free", true), $.slot))))) {
      return 0;
    }
    $.card = R.copy(R.at(c.f.fcg_cards(), R.at(R.at($.side, "hand"), $.slot)));
    $.discount = R.int((R.lookup(R.lookup($.side, "surge", true), $.slot, true) ?? 0));
    if (R.bool(c.f.in_array("surge_match", c.f.fcg_tokens(R.at($.card, "ops")), true))) {
      R.modify(R.slot($, "discount"), "+", R.int((R.lookup($.side, "discarded_match", true) ?? 0)));
    }
    return c.f.max(0, (R.num(R.at($.card, "cost")) - R.num($.discount)));
    return null;
  });
  c.declare("fcg_trigger_hand_surge", function rule_fcg_trigger_hand_surge(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","played_card"], [0]);
    try {
      const _loop46Source = R.at($.side, "hand");
      _loop46: for (const _loop46Key of R.keys(_loop46Source)) {
        c.tick();
        $.slot = _loop46Key;
        $.id = R.copy(_loop46Source[_loop46Key]);
        $.card = R.copy(R.at(c.f.fcg_cards(), $.id));
        if (R.bool((R.bool(c.f.in_array("surge_hand", c.f.fcg_tokens(R.at($.card, "ops")), true)) && R.bool((R.bool(!R.eq(R.at($.card, "pair"), 134, true)) || R.bool(R.eq(R.at($.played_card, "type"), "spell", true))))))) {
          R.child(R.child(R.slot($, "side"), "surge"), $.slot).value = R.add((R.lookup(R.lookup($.side, "surge", true), $.slot, true) ?? 0), 1);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_discard_slot", function rule_fcg_discard_slot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","slot","by_gamble"], [0]);
    if (_args.length <= 3) $.by_gamble = false;
    try {
      R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      if (R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup($.a, "hand", true), $.slot) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪018894⟫"]);
      }
      $.card = R.copy(R.at(c.f.fcg_cards(), R.at(R.at($.a, "hand"), $.slot)));
      c.f.fcg_evo_observe_hand(R.slot($, "m"), $.side);
      c.f.fcg_remove_hand(R.slot($, "a"), $.slot);
      R.child(R.slot($, "a"), "discarded_match").value = R.add((R.lookup($.a, "discarded_match", true) ?? 0), 1);
      R.child(R.child(R.slot($, "a"), "played_cards")).value = R.copy(R.at($.card, "id"));
      const _loop47Source = c.f.fcg_tokens(R.at($.card, "ops"));
      _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
        c.tick();
        $.token = R.copy(_loop47Source[_loop47Key]);
        if (R.bool(c.f.preg_match("/^refactor\\((.*)\\)$/", $.token, R.slot($, "p")))) {
          $.sub = R.copy($.card);
          R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 1));
          c.f.fcg_effect(R.slot($, "m"), $.side, $.sub);
          c.f.fcg_trigger_build_mend(R.slot($, "a"));
          c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018895⟫"))) + R.str(R.at($.card, "name")))) + R.str("⟪018896⟫")));
          if (R.bool(!R.bool($.by_gamble))) {
            c.f.fcg_finish(R.slot($, "m"));
          }
          return null;
        }
      }
      if (R.bool(!R.bool($.by_gamble))) {
        R.increment(R.child(R.slot($, "a"), "regen"), -1, true);
      }
      c.f.fcg_log(R.slot($, "m"), (R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018897⟫"))) + R.str((R.bool($.by_gamble) ? "" : "⟪018898⟫"))));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_set_field", function rule_fcg_set_field(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","card","kind","op","turns","trigger"], [0]);
    if (_args.length <= 4) $.turns = 0;
    if (_args.length <= 5) $.trigger = "";
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.side, "field"))))) {
        R.child(R.child(R.slot($, "side"), "played_cards")).value = R.copy(R.at(R.at($.side, "field"), "id"));
      }
      R.child(R.slot($, "side"), "field").value = R.dict(["id", R.copy(R.at($.card, "id")), "kind", R.copy($.kind), "op", R.copy($.op), "turns", R.copy($.turns)]);
      if (R.bool(!R.eq($.trigger, "", true))) {
        R.child(R.child(R.slot($, "side"), "field"), "trigger").value = R.copy($.trigger);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_check_trap", function rule_fcg_check_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","defender_side","trigger","context"], [0]);
    if (_args.length <= 3) $.context = 0;
    try {
      R.alias(R.slot($, "d"), R.child(R.child(R.slot($, "m"), "sides"), $.defender_side));
      R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.defender_side))));
      $.f = R.copy((R.lookup($.d, "field", true) ?? null));
      if (R.bool((R.bool(!R.bool($.f)) || R.bool(!R.eq(R.at($.f, "kind"), "trap", true))))) {
        return false;
      }
      $.matches = (R.bool(R.eq(R.at($.f, "trigger"), $.trigger, true)) || R.bool((R.bool(R.eq(R.at($.f, "trigger"), "on_enemy_summon_or_combo2", true)) && R.bool(c.f.in_array($.trigger, R.list(["on_enemy_summon", "on_enemy_combo2"]), true)))));
      if (R.bool(!R.bool($.matches))) {
        return false;
      }
      R.child(R.slot($, "d"), "field").value = null;
      R.child(R.child(R.slot($, "d"), "played_cards")).value = R.copy(R.at($.f, "id"));
      R.child(R.slot($, "m"), "last_card").value = R.copy(R.at($.f, "id"));
      c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str(c.f.fcg_side_name($.m, $.defender_side)) + R.str("⟪018899⟫"))) + R.str(R.at(R.at(c.f.fcg_cards(), R.at($.f, "id")), "name")))) + R.str("」！")));
      if (R.bool((R.bool(R.eq(R.at($.f, "op"), "funnel_trap_1", true)) || R.bool(R.eq(R.at($.f, "op"), "funnel_trap_2", true))))) {
        c.f.fcg_hurt(R.slot($, "a"), (R.bool(R.eq(R.at($.f, "op"), "funnel_trap_2", true)) ? 14 : 10));
        if (R.bool(R.at($.a, "monster"))) {
          R.child(R.child(R.slot($, "a"), "monster"), "frozen").value = R.copy(c.f.max(R.at(R.at($.a, "monster"), "frozen"), 2));
        }
        return true;
      }
      if (R.bool((R.bool(R.eq(R.at($.f, "op"), "wotosi_trap_1", true)) || R.bool(R.eq(R.at($.f, "op"), "wotosi_trap_2", true))))) {
        $.up = R.eq(R.at($.f, "op"), "wotosi_trap_2", true);
        c.f.fcg_hurt(R.slot($, "a"), (R.bool($.up) ? 16 : 12));
        R.child(R.slot($, "a"), "vuln").value = R.add((R.lookup($.a, "vuln", true) ?? 0), (R.bool($.up) ? 6 : 4));
        return true;
      }
      $.v = R.copy(c.f.explode("_", R.at($.f, "op")));
      const _loop48Test = $.trigger;
      _loop48: switch (true) {
        case R.eq(_loop48Test, "on_enemy_summon"): {
          $.n = R.int(R.at($.v, 2));
          R.child(R.slot($, "a"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.a, "def")) - R.num(R.int(R.at($.v, 3))))));
          if (R.bool(R.at($.a, "monster"))) {
            c.f.fcg_hurt(R.slot($, "a"), c.f.max(0, (R.num($.n) - R.num(R.at(R.at($.a, "monster"), "hp")))));
            R.modify(R.child(R.child(R.slot($, "a"), "monster"), "hp"), "-", $.n);
            c.f.fcg_monster_death(R.slot($, "a"), R.slot($, "d"));
          }
          break _loop48;
        }
        case R.eq(_loop48Test, "on_enemy_combo2"): {
          c.f.fcg_hurt(R.slot($, "a"), R.int(R.at($.v, 1)));
          R.child(R.slot($, "a"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.a, "def")) - R.num(R.int(R.at($.v, 2))))));
          if (R.bool(R.at($.a, "monster"))) {
            R.child(R.child(R.slot($, "a"), "monster"), "def").value = R.copy(c.f.max(0, (R.num(R.at(R.at($.a, "monster"), "def")) - R.num(R.int(R.at($.v, 2))))));
          }
          break _loop48;
        }
        case R.eq(_loop48Test, "on_enemy_big_card"): {
          c.f.fcg_steal(R.slot($, "d"), R.slot($, "a"), "energy", R.int(R.at($.v, 2)));
          if (R.bool(R.at($.a, "monster"))) {
            R.child(R.child(R.slot($, "a"), "monster"), "frozen").value = R.copy(c.f.max(R.at(R.at($.a, "monster"), "frozen"), R.int(R.at($.v, 3))));
          }
          R.child(R.slot($, "a"), "disarm").value = R.add((R.lookup($.a, "disarm", true) ?? 0), R.int(R.at($.v, 4)));
          break _loop48;
        }
        case R.eq(_loop48Test, "on_enemy_heal_or_energy"): {
          R.modify(R.child(R.slot($, "a"), "regen"), "-", R.int(R.at($.v, 2)));
          c.f.fcg_hurt(R.slot($, "a"), R.int(R.at($.v, 3)));
          break _loop48;
        }
        case R.eq(_loop48Test, "on_enemy_heavy_hit"): {
          c.f.fcg_hurt(R.slot($, "a"), R.add($.context, (R.bool(R.eq(R.at($.v, 2), "2", true)) ? 6 : 0)));
          break _loop48;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_ability", function rule_fcg_ability(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["monster","key","default"]);
    if (_args.length <= 2) $.default = 0;
    if (R.bool(!R.bool($.monster))) {
      return $.default;
    }
    $.total = null;
    const _loop49Source = R.at($.monster, "abilities");
    _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
      c.tick();
      $.op = R.copy(_loop49Source[_loop49Key]);
      if (R.bool(R.eq($.op, $.key, true))) {
        return 1;
      }
      if (R.bool(c.f.preg_match((R.str((R.str("/^") + R.str(c.f.preg_quote($.key, "/")))) + R.str("\\(([^)]*)\\)$/")), $.op, R.slot($, "m")))) {
        $.values = R.copy(c.f.explode(",", R.at($.m, 1)));
        if (R.bool((R.cmp(c.f.count($.values), 1) > 0))) {
          return c.f.array_map("floatval", $.values);
        }
        $.total = R.add(($.total ?? 0), R.num(R.at($.values, 0)));
      }
    }
    return ($.total ?? $.default);
    return null;
  });
  c.declare("fcg_aura", function rule_fcg_aura(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","key","default"]);
    if (_args.length <= 2) $.default = 0;
    return (R.bool((R.bool((R.bool(R.at($.side, "monster")) && R.bool(!R.bool(R.at(R.at($.side, "monster"), "frozen"))))) && R.bool((R.cmp(R.at(R.at($.side, "monster"), "hp"), 0) > 0)))) ? c.f.fcg_ability(R.at($.side, "monster"), $.key, $.default) : $.default);
    return null;
  });
  c.declare("fcg_hurt", function rule_fcg_hurt(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","damage"], [0]);
    try {
      $.damage = R.copy(c.f.max(0, $.damage));
      $.shield = R.copy(c.f.min((R.lookup($.side, "barrier", true) ?? 0), $.damage));
      R.child(R.slot($, "side"), "barrier").value = (R.num((R.lookup($.side, "barrier", true) ?? 0)) - R.num($.shield));
      R.modify(R.slot($, "damage"), "-", $.shield);
      R.modify(R.child(R.slot($, "side"), "hp"), "-", $.damage);
      if (R.bool(!R.bool(!R.bool(R.lookup($.side, "endure"))))) {
        R.child(R.slot($, "side"), "hp").value = R.copy(c.f.max(1, R.at($.side, "hp")));
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_monster_death", function rule_fcg_monster_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      if (R.bool((R.bool(!R.bool(R.at($.a, "monster"))) || R.bool((R.cmp(R.at(R.at($.a, "monster"), "hp"), 0) > 0))))) {
        return null;
      }
      $.nine = R.copy((R.bool(!R.bool(R.lookup(R.lookup($.a, "monster", true), "frozen"))) ? R.int(c.f.fcg_ability(R.at($.a, "monster"), "aura_nine_lives")) : 0));
      if (R.bool((R.cmp($.nine, 0) > 0))) {
        R.child(R.slot($, "a"), "hp").value = R.copy(c.f.min((R.lookup($.a, "mhp", true) ?? 200), R.add(R.at($.a, "hp"), (R.bool((R.cmp($.nine, 2) >= 0)) ? 6 : 4))));
        c.f.fcg_energy(R.slot($, "a"), "W", $.nine);
        c.f.fcg_energy(R.slot($, "a"), "G", $.nine);
      }
      c.f.fcg_hurt(R.slot($, "b"), c.f.fcg_ability(R.at($.a, "monster"), "rebirth_dmg_enemy"));
      if (R.bool(c.f.fcg_ability(R.at($.a, "monster"), "clean_self_poison_on_death"))) {
        R.child(R.slot($, "a"), "regen").value = R.copy(c.f.max(0, R.at($.a, "regen")));
      }
      if (R.bool((R.bool(c.f.fcg_ability(R.at($.a, "monster"), "rebirth_once")) && R.bool(!R.bool(R.lookup(R.lookup($.a, "monster", true), "reborn")))))) {
        R.child(R.child(R.slot($, "a"), "monster"), "reborn").value = true;
        R.child(R.child(R.slot($, "a"), "monster"), "hp").value = R.copy(R.at(R.at($.a, "monster"), "maxhp"));
      } else {
        if (R.bool(c.f.preg_match("/^valhalla_(2|3)$/", (R.lookup(R.lookup($.a, "field", true), "op", true) ?? ""), R.slot($, "p")))) {
          R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int(R.at($.p, 1)));
          c.f.fcg_energy(R.slot($, "a"), "W", R.int(R.at($.p, 1)));
        }
        $.tier = R.copy(c.f.fcg_ability(R.at($.a, "monster"), "upload_on_death"));
        if (R.bool($.tier)) {
          c.f.fcg_set_field(R.slot($, "a"), R.at($.a, "monster"), "domain", (R.str("digital_life_") + R.str(R.int($.tier))));
        }
        $.dbt = R.int(c.f.fcg_ability(R.at($.a, "monster"), "death_booby_trap"));
        if (R.bool((R.cmp($.dbt, 0) > 0))) {
          if (R.bool(!R.bool(R.lookup($.a, "field")))) {
            c.f.fcg_set_field(R.slot($, "a"), R.at(c.f.fcg_cards(), R.at(R.at($.a, "monster"), "id")), "trap", (R.bool((R.cmp($.dbt, 2) >= 0)) ? "booby_16_5" : "booby_12_3"), 0, "on_enemy_combo2");
          } else {
            c.f.fcg_hurt(R.slot($, "b"), (R.bool((R.cmp($.dbt, 2) >= 0)) ? 7 : 5));
          }
        }
        R.child(R.child(R.slot($, "a"), "played_cards")).value = R.copy(R.at(R.at($.a, "monster"), "id"));
        R.child(R.slot($, "a"), "monster").value = null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_effect", function rule_fcg_effect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","card","mirroring","relayed"], [0]);
    if (_args.length <= 3) $.mirroring = false;
    if (_args.length <= 4) $.relayed = false;
    try {
      R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      R.alias(R.slot($, "b"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.side))));
      $.dead_monster = null;
      $.relay_deferred = R.record();
      $.relay = R.copy((R.bool($.relayed) ? c.f.fcg_find_relay(R.at($.card, "ops")) : null));
      if (R.bool($.relay)) {
        $.prep = R.record();
        const _loop50Source = c.f.fcg_tokens(R.at($.relay, "ops"));
        _loop50: for (const _loop50Key of R.keys(_loop50Source)) {
          c.tick();
          $.rt = R.copy(_loop50Source[_loop50Key]);
          if (R.bool(c.f.preg_match("/^(?:gain_atk|gain_def|gain_atk_def|sunder_enemy|gain_barrier|strike_boost|vuln_enemy|lock_miracle)\\b/", $.rt))) {
            R.child(R.slot($, "prep")).value = R.copy($.rt);
          } else {
            R.child(R.slot($, "relay_deferred")).value = R.copy($.rt);
          }
        }
        if (R.bool($.prep)) {
          $.sub = R.copy($.card);
          R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.implode("; ", $.prep));
          c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
        }
      }
      const _loop51Source = c.f.fcg_tokens(R.at($.card, "ops"));
      _loop51: for (const _loop51Key of R.keys(_loop51Source)) {
        c.tick();
        $.token = R.copy(_loop51Source[_loop51Key]);
        if (R.bool(c.f.preg_match("/^refactor\\((.*)\\)$/", $.token))) {
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^relay\\(/", $.token))) {
          if (R.bool($.relay_deferred)) {
            $.sub = R.copy($.card);
            R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.implode("; ", $.relay_deferred));
            c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
          }
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^countdown\\((\\d+),\\s*(.*)\\)$/s", $.token, R.slot($, "p")))) {
          c.f.fcg_set_field(R.slot($, "a"), $.card, "countdown", "generic", R.int(R.at($.p, 1)));
          R.child(R.child(R.slot($, "a"), "field"), "sub_ops").value = R.copy(c.f.trim(R.at($.p, 2)));
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^gamble\\((.*)\\)$/", $.token, R.slot($, "p")))) {
          $.min = null;
          const _loop52Source = R.at($.a, "hand");
          _loop52: for (const _loop52Key of R.keys(_loop52Source)) {
            c.tick();
            $.slot = _loop52Key;
            $.id = R.copy(_loop52Source[_loop52Key]);
            if (R.bool((R.bool(R.eq($.min, null, true)) || R.bool((R.cmp(c.f.fcg_card_cost($.a, $.slot), c.f.fcg_card_cost($.a, $.min)) <= 0))))) {
              $.min = R.copy($.slot);
            }
          }
          if (R.bool(!R.eq($.min, null, true))) {
            c.f.fcg_discard_slot(R.slot($, "m"), $.side, $.min, true);
          }
          $.sub = R.copy($.card);
          R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 1));
          c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^mastery\\(([WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/", $.token, R.slot($, "p")))) {
          if (R.bool(c.f.fcg_has_mastery($.a, R.at($.p, 1), R.int(R.at($.p, 2))))) {
            $.sub = R.copy($.card);
            R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 3));
            c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
          }
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^(combo|resonance)\\(([^,]+),\\s*(.*)\\)$/", $.token, R.slot($, "condition")))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))) || R.bool((R.bool(R.eq(R.at($.condition, 1), "combo", true)) ? (R.cmp((R.lookup($.a, "played_this_turn", true) ?? 0), R.int(R.at($.condition, 2))) >= 0) : (R.bool(!R.eq((R.lookup($.a, "last_color", true) ?? null), null, true)) && R.bool((R.bool(R.eq(R.at($.condition, 2), "ANY", true)) || R.bool(R.eq(R.at($.a, "last_color"), R.at($.condition, 2), true)))))))))) {
            $.sub = R.copy($.card);
            R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.condition, 3));
            c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
          }
          continue _loop51;
        }
        if (R.bool(c.f.preg_match("/^combo_(\\d+)_(.*)$/", $.token, R.slot($, "condition")))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))) || R.bool((R.cmp((R.lookup($.a, "played_this_turn", true) ?? 0), R.int(R.at($.condition, 1))) >= 0))))) {
            $.sub = R.copy($.card);
            R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.preg_replace("/^pierce\\(/", "pierce_enemy(", R.at($.condition, 2)));
            c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
          }
          continue _loop51;
        }
        if (R.bool(R.eq(c.f.strpos($.token, "scale_by("), 0, true))) {
          const _loop53Test = R.at($.card, "pair");
          _loop53: switch (true) {
            case R.eq(_loop53Test, 27): {
              $.n = R.copy(c.f.count(c.f.array_filter(R.at($.a, "energy"), function rule_closure_include_fcg_engine_php_795(..._args) {
                const $ = R.bindArgs(R.scope(), _args, ["e"]);
                return (R.cmp($.e, 0) > 0);
                return null;
              })));
              R.modify(R.child(R.slot($, "a"), "atk"), "+", (R.num($.n) * R.num((R.bool(R.at($.card, "upgraded")) ? 3 : 2))));
              R.modify(R.child(R.slot($, "a"), "def"), "+", (R.num($.n) * R.num((R.bool(R.at($.card, "upgraded")) ? 3 : 2))));
              R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.num($.n) * R.num((R.bool(R.at($.card, "upgraded")) ? 6 : 5))));
              if (R.bool(R.at($.card, "upgraded"))) {
                c.f.fcg_draw(R.slot($, "a"), 2);
              }
              break _loop53;
            }
            case R.eq(_loop53Test, 46): {

            }
            case R.eq(_loop53Test, 107): {
              c.f.fcg_hurt(R.slot($, "b"), R.at($.b, "atk"));
              break _loop53;
            }
            case R.eq(_loop53Test, 50): {
              $.n = R.copy(c.f.max(R.at($.b, "atk"), R.at($.b, "def")));
              R.modify(R.child(R.slot($, "a"), "atk"), "+", $.n);
              R.modify(R.child(R.slot($, "a"), "def"), "+", $.n);
              break _loop53;
            }
            case R.eq(_loop53Test, 70): {
              c.f.fcg_hurt(R.slot($, "b"), R.int(c.f.min((R.bool(R.at($.card, "upgraded")) ? 24 : 18), (R.num(c.f.array_sum(R.at($.b, "energy"))) * R.num((R.bool(R.at($.card, "upgraded")) ? R.arithmetic(2, "/", 3) : R.arithmetic(1, "/", 2)))))));
              break _loop53;
            }
            case R.eq(_loop53Test, 75): {
              c.f.fcg_hurt(R.slot($, "b"), R.add(R.add(c.f.array_sum(R.at($.a, "gen")), c.f.array_sum(R.at($.b, "gen"))), (R.bool(R.at($.card, "upgraded")) ? 8 : 0)));
              break _loop53;
            }
            default: {
              throw c.create("LogicException", [(R.str("Unsupported FCG scale: ") + R.str(R.at($.card, "id")))]);
            }
          }
          continue _loop51;
        }
        if (R.bool(!R.bool(c.f.preg_match("/^(\\w+)(?:\\((.*)\\))?$/", $.token, R.slot($, "parts"))))) {
          throw c.create("LogicException", [(R.str("Unsupported FCG effect: ") + R.str($.token))]);
        }
        $.op = R.copy(R.at($.parts, 1));
        $.v = R.copy((R.bool((R.lookup($.parts, 2) != null)) ? c.f.array_map("trim", c.f.explode(",", R.at($.parts, 2))) : R.record()));
        $.n = R.copy((R.bool((R.lookup($.v, 0) != null)) ? R.num(R.at($.v, 0)) : 0));
        const _loop54Test = $.op;
        _loop54: switch (true) {
          case R.eq(_loop54Test, "surge_hand"): {

          }
          case R.eq(_loop54Test, "surge_match"): {
            break _loop54;
          }
          case R.eq(_loop54Test, "field_domain"): {
            c.f.fcg_set_field(R.slot($, "a"), $.card, "domain", R.at($.v, 0));
            if (R.bool(c.f.preg_match("/^valhalla_(2|3)$/", R.at($.v, 0), R.slot($, "p")))) {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int(R.at($.p, 1)));
              R.modify(R.child(R.slot($, "a"), "def"), "+", R.int(R.at($.p, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "field_countdown"): {
            c.f.fcg_set_field(R.slot($, "a"), $.card, "countdown", R.at($.v, 1), R.int($.n));
            break _loop54;
          }
          case R.eq(_loop54Test, "trap_set"): {
            c.f.fcg_set_field(R.slot($, "a"), $.card, "trap", R.at($.v, 1), 0, R.at($.v, 0));
            break _loop54;
          }
          case R.eq(_loop54Test, "clear_enemy_field"): {
            if (R.bool(!R.bool(!R.bool(R.lookup($.b, "field"))))) {
              R.child(R.child(R.slot($, "b"), "played_cards")).value = R.copy(R.at(R.at($.b, "field"), "id"));
              R.child(R.slot($, "b"), "field").value = null;
              c.f.fcg_energy(R.slot($, "a"), "Y", R.int($.n));
              R.modify(R.child(R.slot($, "a"), "def"), "+", R.int(R.at($.v, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "surge_boost_hand"): {
            const _loop55Source = R.at($.a, "hand");
            _loop55: for (const _loop55Key of R.keys(_loop55Source)) {
              c.tick();
              $.slot = _loop55Key;
              $.id = R.copy(_loop55Source[_loop55Key]);
              R.child(R.child(R.slot($, "a"), "surge"), $.slot).value = R.add((R.lookup(R.lookup($.a, "surge", true), $.slot, true) ?? 0), R.int($.n));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "summon_self_or_heal"): {
            if (R.bool(!R.bool(R.at($.a, "monster")))) {
              c.f.fcg_summon(R.slot($, "m"), $.side, R.at(c.f.fcg_cards(), R.at($.card, "id")));
            } else {
              R.modify(R.child(R.slot($, "a"), "hp"), "+", $.n);
              R.modify(R.child(R.slot($, "a"), "def"), "+", 4);
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "desperate_burst"): {
            if (R.bool((R.cmp(R.at($.a, "hp"), $.n) <= 0))) {
              c.f.fcg_hurt(R.slot($, "b"), R.int(R.at($.v, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "steal_valkyrie_soul"): {
            if (R.bool(R.at($.b, "monster"))) {
              const _loop56Source = R.list(["atk", "def"]);
              _loop56: for (const _loop56Key of R.keys(_loop56Source)) {
                c.tick();
                $.stat = R.copy(_loop56Source[_loop56Key]);
                $.gain = R.int(c.f.floor(R.arithmetic(R.at(R.at($.b, "monster"), $.stat), "/", 2)));
                R.modify(R.child(R.child(R.slot($, "b"), "monster"), $.stat), "-", $.gain);
                R.modify(R.child(R.slot($, "a"), $.stat), "+", $.gain);
              }
              if (R.bool(R.at($.a, "monster"))) {
                R.child(R.child(R.slot($, "a"), "monster"), "abilities").value = R.copy(c.f.array_values(c.f.array_unique(c.f.array_merge(R.at(R.at($.a, "monster"), "abilities"), c.f.array_diff(R.at(R.at($.b, "monster"), "abilities"), R.list(["escort", "ephemeral"]))))));
              }
            } else {
              c.f.fcg_steal(R.slot($, "a"), R.slot($, "b"), "energy", (R.bool(R.eq($.n, 2)) ? 6 : 4));
              c.f.fcg_hurt(R.slot($, "b"), (R.bool(R.eq($.n, 2)) ? 14 : 10));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "gain_monster_stats"): {
            const _loop57Source = R.list(["atk", "def", "hp"]);
            _loop57: for (const _loop57Key of R.keys(_loop57Source)) {
              c.tick();
              $.i = _loop57Key;
              $.stat = R.copy(_loop57Source[_loop57Key]);
              if (R.bool(R.at($.a, "monster"))) {
                R.modify(R.child(R.child(R.slot($, "a"), "monster"), $.stat), "+", R.int(R.at($.v, $.i)));
              } else {
                R.modify(R.child(R.slot($, "a"), $.stat), "+", R.int(R.at($.v, $.i)));
              }
            }
            if (R.bool(R.at($.a, "monster"))) {
              R.modify(R.child(R.child(R.slot($, "a"), "monster"), "maxhp"), "+", R.int(R.at($.v, 2)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "miracle_box"): {

          }
          case R.eq(_loop54Test, "miracle_gem"): {
            $.cheat = R.copy(c.f.fcg_aura($.a, "aura_cheat_miracle"));
            $.locked = !R.bool(!R.bool(R.lookup($.a, "miracle_lock")));
            R.child(R.slot($, "a"), "miracle_lock").value = 0;
            $.jackpot = (R.bool((R.bool((R.bool((R.bool($.locked) || R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))))) || R.bool((R.cmp($.cheat, 0) > 0)))) || R.bool((R.cmp(R.at($.a, "hp"), R.at($.b, "hp")) < 0)))) || R.bool((R.cmp(c.f.random_int(1, 100), 50) <= 0)));
            if (R.bool(R.eq($.op, "miracle_box", true))) {
              c.f.fcg_energy(R.slot($, "a"), "ALL", (R.bool(R.eq($.n, 2)) ? 2 : 1));
              R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.bool(R.eq($.n, 2)) ? 14 : 10));
              if (R.bool($.jackpot)) {
                c.f.fcg_energy(R.slot($, "a"), "ALL", 1);
                c.f.fcg_hurt(R.slot($, "b"), (R.bool(R.eq($.n, 2)) ? 20 : 14));
                c.f.fcg_draw(R.slot($, "a"), 2);
              }
            } else {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", (R.bool($.jackpot) ? R.int(R.at($.v, 1)) : $.n));
              R.modify(R.child(R.slot($, "a"), "def"), "+", (R.bool($.jackpot) ? R.int(R.at($.v, 1)) : $.n));
              if (R.bool((R.bool($.jackpot) && R.bool(R.at($.a, "monster"))))) {
                R.modify(R.child(R.child(R.slot($, "a"), "monster"), "atk"), "+", 4);
                R.modify(R.child(R.child(R.slot($, "a"), "monster"), "def"), "+", 4);
                if (R.bool(!R.bool(c.f.in_array("rebirth_once", R.at(R.at($.a, "monster"), "abilities"), true)))) {
                  R.child(R.child(R.child(R.slot($, "a"), "monster"), "abilities")).value = "rebirth_once";
                }
              }
            }
            if (R.bool($.cheat)) {
              c.f.fcg_draw(R.slot($, "a"));
              c.f.fcg_energy(R.slot($, "a"), "Y", $.cheat);
            }
            c.f.fcg_log(R.slot($, "m"), (R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018900⟫"))) + R.str((R.bool($.jackpot) ? "⟪018901⟫" : "⟪018902⟫"))));
            break _loop54;
          }
          case R.eq(_loop54Test, "sql_inject"): {
            R.child(R.slot($, "a"), "sql_inject").value = 1;
            break _loop54;
          }
          case R.eq(_loop54Test, "draw_safe"): {
            c.f.fcg_draw(R.slot($, "a"), R.int($.n), true);
            break _loop54;
          }
          case R.eq(_loop54Test, "hoard_feast"): {
            $.cnt = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))) ? 6 : c.f.count(R.at($.a, "hand"))));
            R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.num($.cnt) * R.num($.n)));
            c.f.fcg_energy(R.slot($, "a"), "G", (R.num($.cnt) * R.num(R.int(R.at($.v, 1)))));
            break _loop54;
          }
          case R.eq(_loop54Test, "programmer_husband"): {
            R.child(R.slot($, "b"), (R.bool((R.cmp(R.at($.b, "atk"), R.at($.b, "def")) >= 0)) ? "atk" : "def")).value = 1;
            if (R.bool(R.at($.b, "monster"))) {
              R.child(R.child(R.slot($, "b"), "monster"), "atk").value = 1;
            }
            if (R.bool(R.eq($.n, 2))) {
              R.child(R.child(R.slot($, "b"), "energy"), c.f.array_search(c.f.max(R.at($.b, "energy")), R.at($.b, "energy"), true)).value = 1;
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "copy_enemy_last_card"): {

          }
          case R.eq(_loop54Test, "rewind_last_played"): {
            $.id = R.copy((R.bool(R.eq($.op, "copy_enemy_last_card", true)) ? (R.lookup($.b, "last_card", true) ?? null) : (R.lookup($.a, "last_card", true) ?? null)));
            if (R.bool((R.bool(R.eq($.op, "rewind_last_played", true)) && R.bool((R.bool(R.eq($.id, null, true)) || R.bool(R.eq($.id, R.at($.card, "id"), true))))))) {
              $.id = null;
              const _loop58Source = c.f.array_reverse((R.lookup($.a, "played_cards", true) ?? R.record()));
              _loop58: for (const _loop58Key of R.keys(_loop58Source)) {
                c.tick();
                $.previous = R.copy(_loop58Source[_loop58Key]);
                if (R.bool(!R.eq($.previous, R.at($.card, "id"), true))) {
                  $.id = R.copy($.previous);
                  break _loop58;
                }
              }
            }
            if (R.bool((R.bool((R.bool(!R.eq($.id, null, true)) && R.bool((R.bool(!R.eq($.op, "rewind_last_played", true)) || R.bool(!R.eq($.id, R.at($.card, "id"), true)))))) && R.bool((R.cmp(c.f.count(R.at($.a, "hand")), 6) < 0))))) {
              R.child(R.child(R.slot($, "a"), "hand")).value = R.copy($.id);
              R.child(R.child(R.slot($, "a"), "surge"), (R.num(c.f.count(R.at($.a, "hand"))) - R.num(1))).value = R.int($.n);
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "add_gen"): {

          }
          case R.eq(_loop54Test, "add_energy"): {
            if (R.bool(R.eq(R.at($.v, 0), "enemy_random", true))) {
              c.f.fcg_energy(R.slot($, "b"), R.at(c.f.fcg_colors(), c.f.random_int(0, 4)), R.int(R.at($.v, 1)));
            } else {
              c.f.fcg_energy(R.slot($, "a"), R.at($.v, 0), R.int(R.at($.v, 1)), (R.bool(R.eq($.op, "add_gen", true)) ? "gen" : "energy"));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "gain_atk"): {

          }
          case R.eq(_loop54Test, "gain_def"): {

          }
          case R.eq(_loop54Test, "gain_hp"): {

          }
          case R.eq(_loop54Test, "lose_hp"): {

          }
          case R.eq(_loop54Test, "add_regen"): {

          }
          case R.eq(_loop54Test, "add_poison"): {
            $.key = R.copy(R.at(R.dict(["gain_atk", "atk", "gain_def", "def", "gain_hp", "hp", "lose_hp", "hp", "add_regen", "regen", "add_poison", "regen"]), $.op));
            $.target = R.copy((R.bool(R.eq(R.at($.v, 0), "enemy", true)) ? (R.num(1) - R.num($.side)) : $.side));
            if (R.bool(R.eq($.op, "lose_hp", true))) {
              c.f.fcg_hurt(R.child(R.child(R.slot($, "m"), "sides"), $.target), R.num(R.at($.v, 1)));
            } else {
              R.modify(R.child(R.child(R.child(R.slot($, "m"), "sides"), $.target), $.key), "+", (R.num(R.num(R.at($.v, 1))) * R.num((R.bool(R.eq($.op, "add_poison", true)) ? (-R.num(1)) : 1))));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "gain_atk_def"): {
            R.modify(R.child(R.slot($, "a"), "atk"), "+", R.num(R.at($.v, 1)));
            R.modify(R.child(R.slot($, "a"), "def"), "+", R.num(R.at($.v, 2)));
            break _loop54;
          }
          case R.eq(_loop54Test, "turn_bonus_dmg"): {
            R.modify(R.child(R.slot($, "a"), "bonus"), "+", $.n);
            break _loop54;
          }
          case R.eq(_loop54Test, "draw"): {
            c.f.fcg_draw(R.slot($, "a"), R.int($.n));
            break _loop54;
          }
          case R.eq(_loop54Test, "weaken_enemy"): {
            R.child(R.slot($, "b"), "atk").value = R.copy(c.f.max(0, (R.num(R.at($.b, "atk")) - R.num($.n))));
            R.child(R.slot($, "b"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.b, "def")) - R.num(R.num(R.at($.v, 1))))));
            break _loop54;
          }
          case R.eq(_loop54Test, "sunder_enemy"): {
            R.child(R.slot($, "b"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.b, "def")) - R.num($.n))));
            if (R.bool(R.at($.b, "monster"))) {
              R.child(R.child(R.slot($, "b"), "monster"), "def").value = R.copy(c.f.max(0, (R.num(R.at(R.at($.b, "monster"), "def")) - R.num($.n))));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "pierce_enemy"): {
            c.f.fcg_hurt(R.slot($, "b"), $.n);
            break _loop54;
          }
          case R.eq(_loop54Test, "disarm_enemy"): {
            R.child(R.slot($, "b"), "bonus").value = 0;
            R.child(R.slot($, "b"), "disarm").value = R.add((R.lookup($.b, "disarm", true) ?? 0), $.n);
            break _loop54;
          }
          case R.eq(_loop54Test, "vuln_enemy"): {
            R.child(R.slot($, "b"), "vuln").value = R.add((R.lookup($.b, "vuln", true) ?? 0), $.n);
            break _loop54;
          }
          case R.eq(_loop54Test, "gain_barrier"): {
            R.child(R.slot($, "a"), "barrier").value = R.add((R.lookup($.a, "barrier", true) ?? 0), R.num(R.at($.v, 1)));
            break _loop54;
          }
          case R.eq(_loop54Test, "endure_lethal"): {
            R.child(R.slot($, "a"), "endure").value = 1;
            break _loop54;
          }
          case R.eq(_loop54Test, "desperate_draw"): {
            if (R.bool((R.cmp(R.at($.a, "hp"), $.n) <= 0))) {
              c.f.fcg_draw(R.slot($, "a"), R.int(R.at($.v, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "burst_poison"): {
            c.f.fcg_hurt(R.slot($, "b"), (R.num(c.f.max(0, (-R.num(R.at($.b, "regen"))))) * R.num($.n)));
            break _loop54;
          }
          case R.eq(_loop54Test, "shuffle_stats"): {
            $.stats = R.list([R.copy(R.at($.a, "atk")), R.copy(R.at($.a, "def")), R.copy(R.at($.b, "atk")), R.copy(R.at($.b, "def"))]);
            c.f.shuffle(R.slot($, "stats"));
            ((_items59) => {
              R.child(R.slot($, "a"), "atk").value = R.copy(R.at(_items59, 0));
              R.child(R.slot($, "a"), "def").value = R.copy(R.at(_items59, 1));
              R.child(R.slot($, "b"), "atk").value = R.copy(R.at(_items59, 2));
              R.child(R.slot($, "b"), "def").value = R.copy(R.at(_items59, 3));
              return _items59;
            })(R.copy($.stats));
            break _loop54;
          }
          case R.eq(_loop54Test, "freeze_enemy_monster"): {
            if (R.bool(R.at($.b, "monster"))) {
              R.child(R.child(R.slot($, "b"), "monster"), "frozen").value = R.copy(c.f.max(R.at(R.at($.b, "monster"), "frozen"), R.int($.n)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "gain_monster_def"): {

          }
          case R.eq(_loop54Test, "gain_monster_hp"): {
            if (R.bool(R.at($.a, "monster"))) {
              R.modify(R.child(R.child(R.slot($, "a"), "monster"), (R.bool(R.eq($.op, "gain_monster_def", true)) ? "def" : "hp")), "+", R.num(R.at($.v, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "lose_monster_hp"): {
            if (R.bool((R.bool(R.at($.b, "monster")) && R.bool(!R.bool(R.lookup(R.lookup($.b, "monster", true), "stealth")))))) {
              R.modify(R.child(R.child(R.slot($, "b"), "monster"), "hp"), "-", (R.num(R.num(R.at($.v, 1))) * R.num((R.bool((R.bool(R.eq(R.at($.card, "color"), "R", true)) && R.bool(c.f.fcg_ability(R.at($.b, "monster"), "weak_to_red")))) ? 2 : 1))));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "steal_energy"): {
            c.f.fcg_steal(R.slot($, "a"), R.slot($, "b"), "energy", $.n);
            break _loop54;
          }
          case R.eq(_loop54Test, "steal_stat"): {
            c.f.fcg_steal(R.slot($, "a"), R.slot($, "b"), R.at($.v, 0), R.num(R.at($.v, 1)));
            break _loop54;
          }
          case R.eq(_loop54Test, "set_thorns"): {
            R.child(R.slot($, "a"), "thorns").value = R.list([R.num(c.f.substr(R.at($.v, 1), 6)), R.num(c.f.substr(R.at($.v, 2), 4))]);
            break _loop54;
          }
          case R.eq(_loop54Test, "set_evade"): {
            R.child(R.slot($, "a"), "evade").value = R.int(R.at($.v, 1));
            break _loop54;
          }
          case R.eq(_loop54Test, "cleanse_flip_self"): {
            R.child(R.slot($, "a"), "regen").value = R.copy(c.f.abs(R.at($.a, "regen")));
            R.child(R.slot($, "a"), "vuln").value = 0;
            if (R.bool(R.at($.a, "monster"))) {
              R.child(R.child(R.slot($, "a"), "monster"), "frozen").value = 0;
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "clean_self_poison"): {
            R.child(R.slot($, "a"), "regen").value = R.copy(c.f.max(0, R.at($.a, "regen")));
            break _loop54;
          }
          case R.eq(_loop54Test, "clean_self_poison_to_enemy"): {
            if (R.bool((R.cmp(R.at($.a, "regen"), 0) < 0))) {
              R.modify(R.child(R.slot($, "b"), "regen"), "+", R.at($.a, "regen"));
              R.child(R.slot($, "a"), "regen").value = 0;
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "invert_enemy_regen"): {
            R.child(R.slot($, "b"), "regen").value = (-R.num(R.at($.b, "regen")));
            break _loop54;
          }
          case R.eq(_loop54Test, "invert_or_burst_poison"): {
            if (R.bool((R.cmp(R.at($.b, "regen"), 0) > 0))) {
              R.child(R.slot($, "b"), "regen").value = (-R.num(R.at($.b, "regen")));
            } else {
              c.f.fcg_hurt(R.slot($, "b"), R.num(R.at($.v, 1)));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "mirror_balance_stats"): {
            R.child(R.slot($, "a"), "atk").value = R.copy((R.child(R.slot($, "b"), "atk").value = R.copy(c.f.max(R.at($.a, "atk"), R.at($.b, "atk")))));
            R.child(R.slot($, "a"), "def").value = R.copy((R.child(R.slot($, "b"), "def").value = R.copy(c.f.max(R.at($.a, "def"), R.at($.b, "def")))));
            break _loop54;
          }
          case R.eq(_loop54Test, "mirror_last_spell"): {
            if (R.bool((R.bool(!R.bool($.mirroring)) && R.bool(!R.eq(R.at($.m, "last_spell"), null, true))))) {
              $.sp = R.copy(R.at(c.f.fcg_cards(), R.at($.m, "last_spell")));
              $.m_relay = R.copy(c.f.fcg_find_relay(R.at($.sp, "ops")));
              $.m_relayed = false;
              if (R.bool(c.f.fcg_can_pay_relay($.a, $.m_relay))) {
                c.f.fcg_energy(R.slot($, "a"), R.at($.m_relay, "color"), (-R.num(R.at($.m_relay, "cost"))));
                $.m_relayed = true;
                c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018903⟫"))) + R.str(R.at($.m_relay, "color")))) + R.str(R.at($.m_relay, "cost")))) + R.str("）。")));
              }
              c.f.fcg_effect(R.slot($, "m"), $.side, $.sp, true, $.m_relayed);
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "mystery_upgraded_zero_cost"): {
            $.pool = R.copy(c.f.array_values(c.f.array_filter(c.f.fcg_cards(), function rule_closure_include_fcg_engine_php_918(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["c"]);
              return R.at($.c, "upgraded");
              return null;
            })));
            if (R.bool((R.cmp(c.f.count(R.at($.a, "hand")), 6) >= 0))) {
              R.increment(R.child(R.slot($, "a"), "regen"), -1, true);
            } else {
              R.child(R.child(R.slot($, "a"), "hand")).value = R.copy(R.at(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))), "id"));
              R.child(R.child(R.slot($, "a"), "free"), (R.num(c.f.count(R.at($.a, "hand"))) - R.num(1))).value = true;
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "code_fu_search"): {
            $.best = null;
            $.cards = R.copy(c.f.fcg_cards());
            const _loop60Source = R.at($.a, "deck");
            _loop60: for (const _loop60Key of R.keys(_loop60Source)) {
              c.tick();
              $.i = _loop60Key;
              $.id = R.copy(_loop60Source[_loop60Key]);
              if (R.bool((R.bool(R.eq(R.at(R.at($.cards, $.id), "type"), "monster", true)) && R.bool((R.bool(R.eq($.best, null, true)) || R.bool((R.cmp(R.at(R.at($.cards, $.id), "cost"), R.at(R.at($.cards, R.at(R.at($.a, "deck"), $.best)), "cost")) > 0))))))) {
                $.best = R.copy($.i);
              }
            }
            if (R.bool((R.cmp(c.f.count(R.at($.a, "hand")), 6) >= 0))) {
              R.increment(R.child(R.slot($, "a"), "regen"), -1, true);
            } else if (R.bool(!R.eq($.best, null, true))) {
              R.child(R.child(R.slot($, "a"), "hand")).value = R.copy(R.at(R.at($.a, "deck"), $.best));
              R.child(R.child(R.slot($, "a"), "free"), (R.num(c.f.count(R.at($.a, "hand"))) - R.num(1))).value = true;
              c.f.array_splice(R.child(R.slot($, "a"), "deck"), $.best, 1);
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "kill_enemy_monster"): {

          }
          case R.eq(_loop54Test, "kill_monster_absorb_hp"): {
            $.dead_monster = R.copy((R.bool(!R.bool(R.lookup(R.lookup($.b, "monster", true), "stealth"))) ? R.at($.b, "monster") : null));
            if (R.bool($.dead_monster)) {
              if (R.bool(R.eq($.op, "kill_monster_absorb_hp", true))) {
                R.modify(R.child(R.slot($, "a"), "hp"), "+", c.f.max(0, R.at($.dead_monster, "hp")));
              }
              R.child(R.child(R.slot($, "b"), "monster"), "hp").value = 0;
              c.f.fcg_monster_death(R.slot($, "b"), R.slot($, "a"));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "steal_monster_atk_to_self"): {
            if (R.bool($.dead_monster)) {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", R.at($.dead_monster, "atk"));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "buff_or_summon_guardian"): {
            $.stats = R.record();
            const _loop61Source = $.v;
            _loop61: for (const _loop61Key of R.keys(_loop61Source)) {
              c.tick();
              $.kv = R.copy(_loop61Source[_loop61Key]);
              ((_items62) => {
                $.k = R.copy(R.at(_items62, 0));
                $.value = R.copy(R.at(_items62, 1));
                return _items62;
              })(R.copy(c.f.explode("=", $.kv)));
              R.child(R.slot($, "stats"), c.f.trim($.k)).value = R.int($.value);
            }
            if (R.bool(!R.bool(R.at($.a, "monster")))) {
              R.child(R.slot($, "a"), "monster").value = R.dict(["id", R.copy(R.at($.card, "id")), "atk", 0, "def", 0, "hp", 0, "maxhp", 0, "frozen", 0, "abilities", R.list(["lure"])]);
            }
            const _loop63Source = R.list(["atk", "def", "hp"]);
            _loop63: for (const _loop63Key of R.keys(_loop63Source)) {
              c.tick();
              $.k = R.copy(_loop63Source[_loop63Key]);
              R.modify(R.child(R.child(R.slot($, "a"), "monster"), $.k), "+", R.at($.stats, $.k));
            }
            R.child(R.child(R.slot($, "a"), "monster"), "maxhp").value = R.copy(c.f.max(R.at(R.at($.a, "monster"), "maxhp"), R.at(R.at($.a, "monster"), "hp")));
            R.child(R.child(R.child(R.slot($, "a"), "monster"), "abilities")).value = (R.str((R.str((R.str((R.str("growth(") + R.str(R.at($.stats, "growth")))) + R.str(","))) + R.str(R.at($.stats, "growth")))) + R.str(",0)"));
            c.f.fcg_check_trap(R.slot($, "m"), (R.num(1) - R.num($.side)), "on_enemy_summon");
            break _loop54;
          }
          case R.eq(_loop54Test, "strike"): {

          }
          case R.eq(_loop54Test, "strike_artillery"): {
            $.eff = R.copy(c.f.max(0, (R.num(R.at($.a, "atk")) - R.num((R.lookup($.a, "disarm", true) ?? 0)))));
            $.raw = R.int(c.f.floor(R.arithmetic((R.num($.eff) * R.num(c.f.max(0, R.add($.n, (R.lookup($.a, "strike_boost", true) ?? 0))))), "/", 10)));
            $.art = (R.bool((R.bool(R.eq($.op, "strike_artillery", true)) || R.bool(!R.bool(!R.bool(R.lookup($.a, "barrier")))))) || R.bool((R.cmp(c.f.fcg_aura($.a, "aura_artillery"), 0) > 0)));
            if (R.bool((R.cmp($.raw, 0) > 0))) {
              $.dealt = R.copy(c.f.fcg_packet(R.slot($, "a"), R.slot($, "b"), $.raw, 0, false, R.at($.card, "color"), $.art, R.slot($, "m"), (R.num(1) - R.num($.side))));
              if (R.bool((R.cmp($.dealt, 0) > 0))) {
                R.modify(R.child(R.slot($, "b"), "regen"), "-", c.f.fcg_aura($.a, "aura_venom"));
              }
            }
            if (R.bool((R.cmp(($.hg = R.copy(c.f.fcg_aura($.a, "aura_strike_hit_grow"))), 0) > 0))) {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int($.hg));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "followup"): {
            if (R.bool((R.bool((R.bool(R.at($.a, "monster")) && R.bool((R.cmp(R.at(R.at($.a, "monster"), "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.a, "monster", true), "frozen")))))) {
              $.attack = R.int(c.f.floor(R.arithmetic((R.num(c.f.max(0, R.at(R.at($.a, "monster"), "atk"))) * R.num($.n)), "/", 10)));
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.a, "monster", true), "stealth"))))) {
                R.modify(R.slot($, "attack"), "*", 2);
                R.child(R.child(R.slot($, "a"), "monster"), "stealth").value = 0;
              }
              if (R.bool((R.cmp($.attack, 0) > 0))) {
                $.art = (R.bool(!R.bool(!R.bool(R.lookup($.a, "barrier")))) || R.bool((R.cmp(c.f.fcg_aura($.a, "aura_artillery"), 0) > 0)));
                c.f.fcg_packet(R.slot($, "a"), R.slot($, "b"), $.attack, c.f.fcg_ability(R.at($.a, "monster"), "pierce"), c.f.fcg_ability(R.at($.a, "monster"), "kill_monsters"), R.at(R.at(c.f.fcg_cards(), R.at(R.at($.a, "monster"), "id")), "color"), $.art, R.slot($, "m"), (R.num(1) - R.num($.side)));
              }
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "shield_slam"): {
            R.modify(R.child(R.slot($, "a"), "bonus"), "+", R.int(c.f.floor(R.arithmetic((R.num(c.f.max(0, R.at($.a, "def"))) * R.num($.n)), "/", 10))));
            break _loop54;
          }
          case R.eq(_loop54Test, "bonus_amp"): {
            R.child(R.slot($, "a"), "bonus_amp").value = R.add((R.lookup($.a, "bonus_amp", true) ?? 0), R.int($.n));
            break _loop54;
          }
          case R.eq(_loop54Test, "strike_boost"): {
            R.child(R.slot($, "a"), "strike_boost").value = R.add((R.lookup($.a, "strike_boost", true) ?? 0), R.int($.n));
            break _loop54;
          }
          case R.eq(_loop54Test, "search_kw"): {
            c.f.fcg_search_kw(R.slot($, "a"), R.at($.v, 0), R.int(R.at($.v, 1)));
            break _loop54;
          }
          case R.eq(_loop54Test, "steal_enemy_field_trap"): {
            if (R.bool(!R.bool(!R.bool(R.lookup($.b, "field"))))) {
              $.f = R.copy(R.at($.b, "field"));
              R.child(R.slot($, "b"), "field").value = null;
              c.f.fcg_energy(R.slot($, "a"), "Y", R.int($.n));
              if (R.bool((R.bool(R.eq(R.at($.f, "kind"), "trap", true)) && R.bool((R.cmp(c.f.count(R.at($.a, "hand")), 6) < 0))))) {
                R.child(R.child(R.slot($, "a"), "hand")).value = R.copy(R.at($.f, "id"));
              } else {
                R.child(R.child(R.slot($, "b"), "played_cards")).value = R.copy(R.at($.f, "id"));
              }
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "miracle_kiko"): {
            $.cheat = R.copy(c.f.fcg_aura($.a, "aura_cheat_miracle"));
            $.locked = !R.bool(!R.bool(R.lookup($.a, "miracle_lock")));
            R.child(R.slot($, "a"), "miracle_lock").value = 0;
            $.jackpot = (R.bool((R.bool((R.bool((R.bool($.locked) || R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))))) || R.bool((R.cmp($.cheat, 0) > 0)))) || R.bool((R.cmp(R.at($.a, "hp"), R.at($.b, "hp")) < 0)))) || R.bool((R.cmp(c.f.random_int(1, 100), 50) <= 0)));
            $.up = (R.cmp($.n, 2) >= 0);
            R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.bool($.up) ? 8 : 6));
            c.f.fcg_energy(R.slot($, "a"), "ALL", 1);
            if (R.bool($.jackpot)) {
              $.d = R.copy((R.bool($.up) ? 3 : 2));
              R.modify(R.child(R.slot($, "a"), "atk"), "+", $.d);
              R.modify(R.child(R.slot($, "a"), "def"), "+", $.d);
              if (R.bool(!R.bool(!R.bool(R.lookup($.b, "field"))))) {
                R.child(R.child(R.slot($, "b"), "played_cards")).value = R.copy(R.at(R.at($.b, "field"), "id"));
                R.child(R.slot($, "b"), "field").value = null;
              }
            }
            if (R.bool($.cheat)) {
              c.f.fcg_draw(R.slot($, "a"));
              c.f.fcg_energy(R.slot($, "a"), "Y", $.cheat);
            }
            c.f.fcg_log(R.slot($, "m"), (R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018900⟫"))) + R.str((R.bool($.jackpot) ? "⟪018901⟫" : "⟪018902⟫"))));
            break _loop54;
          }
          case R.eq(_loop54Test, "set_funnel_trap_if_empty"): {
            if (R.bool(!R.bool(R.lookup($.a, "field")))) {
              c.f.fcg_set_field(R.slot($, "a"), $.card, "trap", (R.str("funnel_trap_") + R.str(R.int($.n))), 0, "on_enemy_summon_or_combo2");
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "lock_miracle"): {
            R.child(R.slot($, "a"), "miracle_lock").value = 1;
            break _loop54;
          }
          case R.eq(_loop54Test, "tick_countdown"): {
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "field")))) && R.bool(R.eq(R.at(R.at($.a, "field"), "kind"), "countdown", true))))) {
              c.f.fcg_field_turn(R.slot($, "m"), $.side);
            } else {
              c.f.fcg_draw(R.slot($, "a"), 1);
              c.f.fcg_energy(R.slot($, "a"), "R", R.int($.n));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "set_wotosi_trap_if_empty"): {
            if (R.bool(!R.bool(R.lookup($.a, "field")))) {
              c.f.fcg_set_field(R.slot($, "a"), $.card, "trap", (R.str("wotosi_trap_") + R.str(R.int($.n))), 0, "on_enemy_big_card");
            } else {
              c.f.fcg_hurt(R.slot($, "b"), (R.bool((R.cmp(R.int($.n), 2) >= 0)) ? 3 : 2));
            }
            break _loop54;
          }
          case R.eq(_loop54Test, "miracle_ga01"): {
            $.up = (R.cmp($.n, 2) >= 0);
            $.cheat = R.copy(c.f.fcg_aura($.a, "aura_cheat_miracle"));
            $.locked = !R.bool(!R.bool(R.lookup($.a, "miracle_lock")));
            R.child(R.slot($, "a"), "miracle_lock").value = 0;
            $.jackpot = (R.bool((R.bool((R.bool((R.bool($.locked) || R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))))) || R.bool((R.cmp($.cheat, 0) > 0)))) || R.bool((R.cmp(R.at($.a, "hp"), R.at($.b, "hp")) < 0)))) || R.bool((R.cmp(c.f.random_int(1, 100), 50) <= 0)));
            c.f.fcg_hurt(R.slot($, "a"), 3);
            c.f.fcg_hurt(R.slot($, "b"), (R.bool($.up) ? 8 : 6));
            if (R.bool($.jackpot)) {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", 2);
              $.sd = R.copy((R.bool($.up) ? 3 : 2));
              R.child(R.slot($, "b"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.b, "def")) - R.num($.sd))));
              if (R.bool(R.at($.b, "monster"))) {
                R.child(R.child(R.slot($, "b"), "monster"), "def").value = R.copy(c.f.max(0, (R.num(R.at(R.at($.b, "monster"), "def")) - R.num($.sd))));
              }
            }
            if (R.bool($.cheat)) {
              c.f.fcg_draw(R.slot($, "a"));
              c.f.fcg_energy(R.slot($, "a"), "Y", $.cheat);
            }
            c.f.fcg_log(R.slot($, "m"), (R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018900⟫"))) + R.str((R.bool($.jackpot) ? "⟪018901⟫" : "⟪018902⟫"))));
            break _loop54;
          }
          case R.eq(_loop54Test, "miracle_elevator"): {
            $.up = (R.cmp($.n, 2) >= 0);
            $.cheat = R.copy(c.f.fcg_aura($.a, "aura_cheat_miracle"));
            $.locked = !R.bool(!R.bool(R.lookup($.a, "miracle_lock")));
            R.child(R.slot($, "a"), "miracle_lock").value = 0;
            $.jackpot = (R.bool((R.bool((R.bool((R.bool($.locked) || R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))))) || R.bool((R.cmp($.cheat, 0) > 0)))) || R.bool((R.cmp(R.at($.a, "hp"), R.at($.b, "hp")) < 0)))) || R.bool((R.cmp(c.f.random_int(1, 100), 50) <= 0)));
            c.f.fcg_energy(R.slot($, "a"), c.f.fcg_lowest_energy_color($.a), (R.bool($.up) ? 3 : 2));
            R.child(R.slot($, "a"), "barrier").value = R.add((R.lookup($.a, "barrier", true) ?? 0), (R.bool($.up) ? 5 : 4));
            if (R.bool($.jackpot)) {
              c.f.fcg_draw(R.slot($, "a"), 1);
              const _loop64Source = R.at($.a, "hand");
              _loop64: for (const _loop64Key of R.keys(_loop64Source)) {
                c.tick();
                $.slot = _loop64Key;
                $.hid = R.copy(_loop64Source[_loop64Key]);
                R.child(R.child(R.slot($, "a"), "surge"), $.slot).value = R.add((R.lookup(R.lookup($.a, "surge", true), $.slot, true) ?? 0), 1);
              }
            }
            if (R.bool($.cheat)) {
              c.f.fcg_draw(R.slot($, "a"));
              c.f.fcg_energy(R.slot($, "a"), "Y", $.cheat);
            }
            c.f.fcg_log(R.slot($, "m"), (R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018900⟫"))) + R.str((R.bool($.jackpot) ? "⟪018901⟫" : "⟪018902⟫"))));
            break _loop54;
          }
          case R.eq(_loop54Test, "hoard_extract"): {
            $.cnt = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))) ? 6 : c.f.count(R.at($.a, "hand"))));
            R.child(R.slot($, "a"), "barrier").value = R.add((R.lookup($.a, "barrier", true) ?? 0), (R.num($.cnt) * R.num(R.int(R.at($.v, 0)))));
            R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.num($.cnt) * R.num(R.int(R.at($.v, 1)))));
            break _loop54;
          }
          case R.eq(_loop54Test, "conscience_burst"): {
            $.up = (R.cmp($.n, 2) >= 0);
            $.dmg = R.copy(c.f.min((R.bool($.up) ? 22 : 16), R.add(R.at($.b, "atk"), (R.num(c.f.max(0, (-R.num(R.at($.b, "regen"))))) * R.num((R.bool($.up) ? 3 : 2))))));
            c.f.fcg_hurt(R.slot($, "b"), $.dmg);
            break _loop54;
          }
          case R.eq(_loop54Test, "wish_summon"): {
            $.cards = R.copy(c.f.fcg_cards());
            $.target_idx = null;
            if (R.bool(R.at($.a, "monster"))) {
              $.cap = R.copy(R.at(R.at($.cards, R.at(R.at($.a, "monster"), "id")), "cost"));
              $.best_cost = (-R.num(1));
              $.pool = R.record();
              const _loop65Source = R.at($.a, "deck");
              _loop65: for (const _loop65Key of R.keys(_loop65Source)) {
                c.tick();
                $.di = _loop65Key;
                $.did = R.copy(_loop65Source[_loop65Key]);
                if (R.bool((R.bool(R.eq(R.at(R.at($.cards, $.did), "type"), "monster", true)) && R.bool((R.cmp(R.at(R.at($.cards, $.did), "cost"), $.cap) <= 0))))) {
                  if (R.bool((R.cmp(R.at(R.at($.cards, $.did), "cost"), $.best_cost) > 0))) {
                    $.best_cost = R.copy(R.at(R.at($.cards, $.did), "cost"));
                    $.pool = R.list([R.copy($.di)]);
                  } else if (R.bool(R.eq(R.at(R.at($.cards, $.did), "cost"), $.best_cost, true))) {
                    R.child(R.slot($, "pool")).value = R.copy($.di);
                  }
                }
              }
              if (R.bool($.pool)) {
                $.target_idx = R.copy(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))));
              }
            }
            if (R.bool(!R.eq($.target_idx, null, true))) {
              $.rel_name = R.copy(R.at(R.at($.cards, R.at(R.at($.a, "monster"), "id")), "name"));
              $.target = R.copy(R.at($.cards, R.at(R.at($.a, "deck"), $.target_idx)));
              R.child(R.child(R.slot($, "a"), "played_cards")).value = R.copy(R.at(R.at($.a, "monster"), "id"));
              R.child(R.slot($, "a"), "monster").value = null;
              c.f.array_splice(R.child(R.slot($, "a"), "deck"), $.target_idx, 1);
              c.f.shuffle(R.child(R.slot($, "a"), "deck"));
              c.f.fcg_summon(R.slot($, "m"), $.side, $.target);
              if (R.bool(R.at($.a, "monster"))) {
                R.child(R.child(R.slot($, "a"), "monster"), "wish_ephemeral").value = 1;
              }
              c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018904⟫"))) + R.str($.rel_name))) + R.str("⟪018905⟫"))) + R.str(R.at($.target, "name")))) + R.str("」！")));
            } else {
              const _loop66Source = c.f.fcg_tokens(R.at($.card, "ops"));
              _loop66: for (const _loop66Key of R.keys(_loop66Source)) {
                c.tick();
                $.rt = R.copy(_loop66Source[_loop66Key]);
                if (R.bool(c.f.preg_match("/^refactor\\((.*)\\)$/", $.rt, R.slot($, "rp")))) {
                  $.sub = R.copy($.card);
                  R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.rp, 1));
                  c.f.fcg_effect(R.slot($, "m"), $.side, $.sub, $.mirroring, false);
                  c.f.fcg_trigger_build_mend(R.slot($, "a"));
                  break _loop66;
                }
              }
            }
            break _loop54;
          }
          default: {
            throw c.create("LogicException", [(R.str("Unsupported FCG spell: ") + R.str($.op))]);
          }
        }
      }
      R.child(R.slot($, "a"), "hp").value = R.copy(c.f.min((R.lookup($.a, "mhp", true) ?? 200), R.at($.a, "hp")));
      R.child(R.slot($, "b"), "hp").value = R.copy(c.f.min((R.lookup($.b, "mhp", true) ?? 200), R.at($.b, "hp")));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_remove_hand", function rule_fcg_remove_hand(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s","slot"], [0]);
    try {
      c.f.array_splice(R.child(R.slot($, "s"), "hand"), $.slot, 1);
      const _loop67Source = R.list(["free", "surge"]);
      _loop67: for (const _loop67Key of R.keys(_loop67Source)) {
        c.tick();
        $.key = R.copy(_loop67Source[_loop67Key]);
        $.next = R.record();
        const _loop68Source = (R.lookup($.s, $.key, true) ?? R.record());
        _loop68: for (const _loop68Key of R.keys(_loop68Source)) {
          c.tick();
          $.i = _loop68Key;
          $.value = R.copy(_loop68Source[_loop68Key]);
          if (R.bool(!R.eq($.i, $.slot, true))) {
            R.child(R.slot($, "next"), (R.bool((R.cmp($.i, $.slot) > 0)) ? (R.num($.i) - R.num(1)) : $.i)).value = R.copy($.value);
          }
        }
        R.child(R.slot($, "s"), $.key).value = R.copy($.next);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_can_summon", function rule_fcg_can_summon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["side","card"]);
    return (R.bool((R.bool(!R.bool(R.at($.side, "monster"))) || R.bool(c.f.in_array("escort", c.f.fcg_tokens(R.at($.card, "ops")), true)))) || R.bool(c.f.fcg_aura($.side, "aura_burn_monster_heal")));
    return null;
  });
  c.declare("fcg_summon", function rule_fcg_summon(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","card"], [0]);
    try {
      R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      R.alias(R.slot($, "b"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.side))));
      $.old = R.copy(R.at($.a, "monster"));
      $.abilities = R.copy(c.f.fcg_tokens(R.at($.card, "ops")));
      $.escort = R.copy(c.f.in_array("escort", $.abilities, true));
      if (R.bool((R.bool((R.bool($.old) && R.bool(!R.bool($.escort)))) && R.bool(c.f.fcg_aura($.a, "aura_burn_monster_heal"))))) {
        R.modify(R.child(R.slot($, "a"), "hp"), "+", R.at($.card, "hp"));
        R.modify(R.child(R.child(R.slot($, "a"), "monster"), "atk"), "+", R.at($.card, "atk"));
        R.modify(R.child(R.child(R.slot($, "a"), "monster"), "maxhp"), "+", 2);
        return null;
      }
      $.unit = R.dict([
        "id", R.copy(R.at($.card, "id")),
        "atk", R.copy(R.at($.card, "atk")),
        "def", R.copy(R.at($.card, "def")),
        "hp", R.copy(R.at($.card, "hp")),
        "maxhp", R.copy(R.at($.card, "hp")),
        "frozen", 0,
        "age", 0,
        "stealth", R.copy((R.bool(c.f.in_array("stealth", $.abilities, true)) ? 1 : 0)),
        "abilities", R.copy($.abilities)
      ]);
      const _loop69Source = $.abilities;
      _loop69: for (const _loop69Key of R.keys(_loop69Source)) {
        c.tick();
        $.op = R.copy(_loop69Source[_loop69Key]);
        if (R.bool((R.bool(c.f.preg_match("/^mastery_mon\\(([WRYGB]),\\s*(\\d+),\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p"))) && R.bool(c.f.fcg_has_mastery($.a, R.at($.p, 1), R.int(R.at($.p, 2))))))) {
          R.modify(R.child(R.slot($, "unit"), "atk"), "+", R.int(R.at($.p, 3)));
          R.modify(R.child(R.slot($, "unit"), "def"), "+", R.int(R.at($.p, 4)));
          R.modify(R.child(R.slot($, "unit"), "hp"), "+", R.int(R.at($.p, 5)));
          R.modify(R.child(R.slot($, "unit"), "maxhp"), "+", R.int(R.at($.p, 5)));
        }
      }
      if (R.bool((R.bool($.old) && R.bool($.escort)))) {
        const _loop70Source = R.list(["atk", "def", "hp", "maxhp"]);
        _loop70: for (const _loop70Key of R.keys(_loop70Source)) {
          c.tick();
          $.key = R.copy(_loop70Source[_loop70Key]);
          R.modify(R.child(R.child(R.slot($, "a"), "monster"), $.key), "+", R.at($.unit, $.key));
        }
        R.child(R.child(R.slot($, "a"), "monster"), "abilities").value = R.copy(c.f.array_merge(R.at($.old, "abilities"), c.f.array_values(c.f.array_diff($.abilities, R.list(["escort"])))));
      } else {
        R.child(R.slot($, "a"), "monster").value = R.copy($.unit);
      }
      const _loop71Source = $.abilities;
      _loop71: for (const _loop71Key of R.keys(_loop71Source)) {
        c.tick();
        $.op = R.copy(_loop71Source[_loop71Key]);
        if (R.bool(c.f.preg_match("/^on_summon_draw\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          c.f.fcg_draw(R.slot($, "a"), R.int(R.at($.p, 1)));
        }
        if (R.bool((R.bool(c.f.preg_match("/^mastery_deathnote\\((\\d+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p"))) && R.bool(c.f.fcg_has_mastery($.a, "B", R.int(R.at($.p, 1))))))) {
          if (R.bool(R.at($.b, "monster"))) {
            R.child(R.child(R.slot($, "b"), "monster"), "hp").value = 0;
            c.f.fcg_monster_death(R.slot($, "b"), R.slot($, "a"));
          }
          c.f.fcg_hurt(R.slot($, "b"), R.int(R.at($.p, 2)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_jinx\\((\\d+),\\s*(\\d+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.modify(R.child(R.slot($, "b"), "atk"), "+", R.int(R.at($.p, 1)));
          c.f.fcg_set_field(R.slot($, "a"), $.card, "countdown", (R.str((R.str((R.str("jinx_") + R.str(R.at($.p, 2)))) + R.str("_"))) + R.str(R.at($.p, 3))), 1);
        }
        if (R.bool(c.f.preg_match("/^hoard_slides\\((\\d+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
          $.n = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.a, "sql_inject")))) ? 6 : c.f.count(R.at($.a, "hand"))));
          R.modify(R.child(R.slot($, "a"), "def"), "+", (R.num($.n) * R.num(R.int(R.at($.p, 1)))));
          R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.num($.n) * R.num(R.int(R.at($.p, 2)))));
          if (R.bool((R.cmp($.n, 4) >= 0))) {
            c.f.fcg_energy(R.slot($, "a"), "W", (R.bool(R.at($.card, "upgraded")) ? 2 : 1), "gen");
          }
        }
        if (R.bool(c.f.preg_match("/^on_summon_(gain_hp|gain_def|dmg_enemy|barrier|eat_poison|chaos_blessing|flatten_def)\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          $.n = R.int(R.at($.p, 2));
          const _loop72Test = R.at($.p, 1);
          _loop72: switch (true) {
            case R.eq(_loop72Test, "gain_hp"): {
              R.modify(R.child(R.slot($, "a"), "hp"), "+", $.n);
              break _loop72;
            }
            case R.eq(_loop72Test, "gain_def"): {
              R.modify(R.child(R.slot($, "a"), "def"), "+", $.n);
              break _loop72;
            }
            case R.eq(_loop72Test, "dmg_enemy"): {
              c.f.fcg_hurt(R.slot($, "b"), $.n);
              break _loop72;
            }
            case R.eq(_loop72Test, "barrier"): {
              R.child(R.slot($, "a"), "barrier").value = R.add((R.lookup($.a, "barrier", true) ?? 0), $.n);
              break _loop72;
            }
            case R.eq(_loop72Test, "eat_poison"): {
              R.modify(R.child(R.slot($, "a"), "hp"), "+", (R.num(c.f.max(0, (-R.num(R.at($.a, "regen"))))) * R.num($.n)));
              R.child(R.slot($, "a"), "regen").value = R.copy(c.f.max(0, R.at($.a, "regen")));
              break _loop72;
            }
            case R.eq(_loop72Test, "chaos_blessing"): {
              R.modify(R.child(R.slot($, "a"), "atk"), "+", $.n);
              R.modify(R.child(R.slot($, "b"), "atk"), "+", $.n);
              R.modify(R.child(R.slot($, "a"), "regen"), "-", $.n);
              R.modify(R.child(R.slot($, "b"), "regen"), "-", $.n);
              break _loop72;
            }
            case R.eq(_loop72Test, "flatten_def"): {
              R.child(R.slot($, "b"), "def").value = R.copy($.n);
              if (R.bool(R.at($.b, "monster"))) {
                R.child(R.child(R.slot($, "b"), "monster"), "def").value = R.copy($.n);
              }
              break _loop72;
            }
          }
        }
        if (R.bool(c.f.preg_match("/^on_summon_steal_stat\\((\\w+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
          c.f.fcg_steal(R.slot($, "a"), R.slot($, "b"), R.at($.p, 1), R.int(R.at($.p, 2)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_search\\((\\w+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
          c.f.fcg_search_kw(R.slot($, "a"), R.at($.p, 1), R.int(R.at($.p, 2)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_energy\\(([WRYGB]|ALL),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
          c.f.fcg_energy(R.slot($, "a"), R.at($.p, 1), R.int(R.at($.p, 2)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_gain_atk\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int(R.at($.p, 1)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_poison_both\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.modify(R.child(R.slot($, "a"), "regen"), "-", R.int(R.at($.p, 1)));
          R.modify(R.child(R.slot($, "b"), "regen"), "-", R.int(R.at($.p, 1)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_disarm\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.child(R.slot($, "b"), "bonus").value = 0;
          R.child(R.slot($, "b"), "disarm").value = R.add((R.lookup($.b, "disarm", true) ?? 0), R.int(R.at($.p, 1)));
        }
        if (R.bool(c.f.preg_match("/^on_summon_evade\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.child(R.slot($, "a"), "evade").value = R.copy(c.f.max((R.lookup($.a, "evade", true) ?? 0), R.int(R.at($.p, 1))));
        }
        if (R.bool(c.f.preg_match("/^on_summon_vuln\\((\\d+)\\)$/", $.op, R.slot($, "p")))) {
          R.child(R.slot($, "b"), "vuln").value = R.add((R.lookup($.b, "vuln", true) ?? 0), R.int(R.at($.p, 1)));
        }
        if (R.bool((R.bool(c.f.preg_match("/^freeze_on_summon\\((\\d+)\\)$/", $.op, R.slot($, "p"))) && R.bool(R.at($.b, "monster"))))) {
          R.child(R.child(R.slot($, "b"), "monster"), "frozen").value = R.copy(c.f.max(R.at(R.at($.b, "monster"), "frozen"), R.int(R.at($.p, 1))));
        }
        if (R.bool((R.bool(c.f.preg_match("/^clone_monster_stats\\(([\\d.]+)\\)$/", $.op, R.slot($, "p"))) && R.bool($.old)))) {
          const _loop73Source = R.list(["atk", "def", "hp", "maxhp"]);
          _loop73: for (const _loop73Key of R.keys(_loop73Source)) {
            c.tick();
            $.key = R.copy(_loop73Source[_loop73Key]);
            R.modify(R.child(R.child(R.slot($, "a"), "monster"), $.key), "+", R.int(c.f.floor((R.num(R.at($.old, $.key)) * R.num(R.num(R.at($.p, 1)))))));
          }
        }
        if (R.bool(R.eq(c.f.strpos($.op, "add_regen("), 0, true))) {
          $.sub = R.copy($.card);
          R.child(R.slot($, "sub"), "ops").value = R.copy($.op);
          c.f.fcg_effect(R.slot($, "m"), $.side, $.sub);
        }
      }
      c.f.fcg_check_trap(R.slot($, "m"), (R.num(1) - R.num($.side)), "on_enemy_summon");
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_play", function rule_fcg_play(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side","slot"], [0]);
    try {
      if (R.bool(!R.eq(R.at($.m, "result"), null, true))) {
        throw c.create("InvalidArgumentException", ["⟪018906⟫"]);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.m, "turn_done", true), $.side))))) {
        throw c.create("InvalidArgumentException", ["⟪018907⟫"]);
      }
      R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      R.alias(R.slot($, "b"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.side))));
      if (R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup($.a, "hand", true), $.slot) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪018908⟫"]);
      }
      $.card = R.copy(R.at(c.f.fcg_cards(), R.at(R.at($.a, "hand"), $.slot)));
      $.cost = R.copy(c.f.fcg_card_cost($.a, $.slot));
      $.trap = R.eq(c.f.strpos(R.at($.card, "ops"), "trap_set("), 0, true);
      if (R.bool((R.cmp(R.at(R.at($.a, "energy"), R.at($.card, "color")), $.cost) < 0))) {
        throw c.create("InvalidArgumentException", ["⟪018909⟫"]);
      }
      if (R.bool((R.bool(R.eq(R.at($.card, "type"), "monster", true)) && R.bool(!R.bool(c.f.fcg_can_summon($.a, $.card)))))) {
        throw c.create("InvalidArgumentException", ["⟪018910⟫"]);
      }
      c.f.fcg_evo_observe_hand(R.slot($, "m"), $.side);
      R.modify(R.child(R.child(R.slot($, "a"), "energy"), R.at($.card, "color")), "-", $.cost);
      c.f.fcg_remove_hand(R.slot($, "a"), $.slot);
      $.relay = R.copy(c.f.fcg_find_relay(R.at($.card, "ops")));
      $.relayed = false;
      $.relay_paid = 0;
      if (R.bool(c.f.fcg_can_pay_relay($.a, $.relay))) {
        c.f.fcg_energy(R.slot($, "a"), R.at($.relay, "color"), (-R.num(R.at($.relay, "cost"))));
        $.relayed = true;
        $.relay_paid = R.copy((R.bool(R.eq(R.at($.relay, "color"), "ALL", true)) ? (R.num(R.at($.relay, "cost")) * R.num(5)) : R.at($.relay, "cost")));
      }
      c.f.fcg_trigger_hand_surge(R.slot($, "a"), $.card);
      R.child(R.slot($, "a"), "discarded_match").value = R.add((R.lookup($.a, "discarded_match", true) ?? 0), 1);
      if (R.bool((R.lookup(R.lookup($.m, "telemetry", true), $.side) != null))) {
        R.alias(R.slot($, "t"), R.child(R.child(R.slot($, "m"), "telemetry"), $.side));
        $.id = R.copy(R.at($.card, "id"));
        R.child(R.child(R.slot($, "t"), "played"), $.id).value = R.add((R.lookup(R.lookup($.t, "played", true), $.id, true) ?? 0), 1);
        if (R.bool((R.bool(!R.bool(c.f.fcg_evo_cross_resonance($.card, (R.lookup($.a, "last_color", true) ?? null)))) && R.bool(!R.bool((R.bool($.relayed) && R.bool(!R.eq(R.at($.relay, "color"), R.at($.card, "color"), true)))))))) {
          R.child(R.child(R.slot($, "t"), "solo_played"), $.id).value = R.add((R.lookup(R.lookup($.t, "solo_played", true), $.id, true) ?? 0), 1);
        }
        R.remove($, "t");
      }
      R.child(R.slot($, "a"), "played_this_turn").value = R.add((R.lookup($.a, "played_this_turn", true) ?? 0), 1);
      $.bug = R.copy(c.f.fcg_aura($.b, "aura_bug_draw", null));
      if (R.bool((R.bool(!R.bool(R.at($.card, "unlimited"))) && R.bool(!R.eq($.bug, null, true))))) {
        if (R.bool(R.eq($.bug, 0))) {
          c.f.fcg_draw(R.slot($, "b"));
        } else {
          c.f.fcg_energy(R.slot($, "b"), "Y", $.bug);
        }
      }
      if (R.bool((R.bool(!R.bool(R.at($.card, "unlimited"))) && R.bool(c.f.in_array((R.lookup(R.lookup($.b, "field", true), "op", true) ?? ""), R.list(["peep_room_1", "peep_room_2"]), true))))) {
        $.max = null;
        const _loop74Source = R.at($.b, "hand");
        _loop74: for (const _loop74Key of R.keys(_loop74Source)) {
          c.tick();
          $.slot = _loop74Key;
          $.id = R.copy(_loop74Source[_loop74Key]);
          if (R.bool((R.bool(R.eq($.max, null, true)) || R.bool((R.cmp(c.f.fcg_card_cost($.b, $.slot), c.f.fcg_card_cost($.b, $.max)) > 0))))) {
            $.max = R.copy($.slot);
          }
        }
        if (R.bool(!R.eq($.max, null, true))) {
          R.child(R.child(R.slot($, "b"), "surge"), $.max).value = R.add((R.lookup(R.lookup($.b, "surge", true), $.max, true) ?? 0), 1);
        }
      }
      c.f.fcg_log(R.slot($, "m"), (R.str(c.f.fcg_side_name($.m, $.side)) + R.str((R.bool($.trap) ? "⟪018911⟫" : (R.str((R.str((R.str("⟪018912⟫") + R.str(R.at($.card, "name")))) + R.str("」。"))) + R.str((R.bool($.relayed) ? (R.str((R.str((R.str("⟪018913⟫ ") + R.str(R.at($.relay, "color")))) + R.str(R.at($.relay, "cost")))) + R.str("）")) : "")))))));
      if (R.bool(!R.bool($.trap))) {
        R.child(R.slot($, "m"), "last_card").value = R.copy(R.at($.card, "id"));
      }
      if (R.bool((R.bool($.relayed) && R.bool(!R.eq(R.at($.relay, "color"), R.at($.card, "color"), true))))) {
        c.f.fcg_trigger_build_mend(R.slot($, "a"));
      }
      if (R.bool((R.bool((R.bool((R.cmp(($.jojo = R.copy(c.f.fcg_aura($.a, "aura_jojo_grow"))), 0) > 0)) && R.bool(!R.bool(R.at($.card, "unlimited"))))) && R.bool((R.bool((R.cmp(R.at($.a, "played_this_turn"), 2) >= 0)) || R.bool((R.bool($.relayed) && R.bool(!R.eq(R.at($.relay, "color"), R.at($.card, "color"), true))))))))) {
        R.modify(R.child(R.child(R.slot($, "a"), "monster"), "atk"), "+", R.int($.jojo));
        if (R.bool((R.cmp(R.int($.jojo), 2) >= 0))) {
          R.increment(R.child(R.child(R.slot($, "a"), "monster"), "hp"), 1, true);
          R.increment(R.child(R.child(R.slot($, "a"), "monster"), "maxhp"), 1, true);
        }
      }
      $.prev_field = R.copy((R.lookup($.a, "field", true) ?? null));
      if (R.bool(R.eq(R.at($.card, "type"), "monster", true))) {
        c.f.fcg_summon(R.slot($, "m"), $.side, $.card);
      } else {
        c.f.fcg_effect(R.slot($, "m"), $.side, $.card, false, $.relayed);
        R.child(R.slot($, "a"), "miracle_lock").value = 0;
        c.f.fcg_hurt(R.slot($, "b"), c.f.fcg_aura($.a, "aura_spell_zap"));
        if (R.bool(c.f.fcg_card_matches_kw($.card, "strike"))) {
          if (R.bool((R.cmp(($.g = R.copy(c.f.fcg_aura($.a, "aura_strike_card_grow"))), 0) > 0))) {
            R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int($.g));
          }
          if (R.bool((R.bool((R.cmp(R.at($.a, "regen"), 0) < 0)) && R.bool((R.cmp(($.p = R.copy(c.f.fcg_aura($.a, "aura_poison_on_strike"))), 0) > 0))))) {
            R.modify(R.child(R.slot($, "b"), "regen"), "-", R.int($.p));
          }
        }
        if (R.bool((R.bool(c.f.fcg_is_direct_dmg_spell($.card, $.relayed)) && R.bool((R.cmp(($.ref = R.copy(c.f.fcg_aura($.a, "aura_refund_direct_spell"))), 0) > 0))))) {
          $.paid = R.add($.cost, $.relay_paid);
          if (R.bool((R.cmp($.paid, 0) > 0))) {
            c.f.fcg_energy(R.slot($, "a"), "B", c.f.min($.paid, R.int($.ref)));
          }
        }
        if (R.bool((R.bool(!R.bool($.trap)) && R.bool(R.eq(c.f.strpos(R.at($.card, "ops"), "mirror_last_spell"), false, true))))) {
          R.child(R.slot($, "m"), "last_spell").value = R.copy(R.at($.card, "id"));
        }
      }
      R.child(R.slot($, "a"), "last_color").value = R.copy(R.at($.card, "color"));
      if (R.bool(!R.bool($.trap))) {
        R.child(R.slot($, "a"), "last_card").value = R.copy(R.at($.card, "id"));
      }
      $.entered_field = (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.a, "field")))) && R.bool(R.eq((R.lookup(R.lookup($.a, "field", true), "id", true) ?? null), R.at($.card, "id"), true)))) && R.bool(!R.eq(R.at($.a, "field"), $.prev_field, true)));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.card, "type"), "monster", true)) && R.bool(!R.bool($.trap)))) && R.bool(!R.bool($.entered_field)))) && R.bool(!R.eq(c.f.strpos(R.at($.card, "ops"), "field_domain("), 0, true)))) && R.bool(!R.eq(c.f.strpos(R.at($.card, "ops"), "field_countdown("), 0, true))))) {
        R.child(R.child(R.slot($, "a"), "played_cards")).value = R.copy(R.at($.card, "id"));
      }
      if (R.bool((R.bool(!R.bool(R.at($.card, "unlimited"))) && R.bool((R.cmp(R.at($.a, "played_this_turn"), 2) >= 0))))) {
        c.f.fcg_check_trap(R.slot($, "m"), (R.num(1) - R.num($.side)), "on_enemy_combo2");
      }
      if (R.bool((R.cmp(R.at($.card, "cost"), 4) >= 0))) {
        c.f.fcg_check_trap(R.slot($, "m"), (R.num(1) - R.num($.side)), "on_enemy_big_card");
      }
      if (R.bool((R.bool(!R.bool(R.at($.card, "unlimited"))) && R.bool(c.f.preg_match("/(?:gain_hp|add_regen|add_energy|add_gen)\\(/", R.at($.card, "ops")))))) {
        c.f.fcg_check_trap(R.slot($, "m"), (R.num(1) - R.num($.side)), "on_enemy_heal_or_energy");
      }
      const _loop75Source = R.list([0, 1]);
      _loop75: for (const _loop75Key of R.keys(_loop75Source)) {
        c.tick();
        $.i = R.copy(_loop75Source[_loop75Key]);
        c.f.fcg_evo_observe_hand(R.slot($, "m"), $.i);
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.side, 1, true)) && R.bool(!R.bool(R.lookup($.m, "live"))))) && R.bool(R.at($.card, "rare")))) && R.bool((R.cmp((R.num(R.at($.m, "ai_at")) - R.num((R.lookup(R.lookup(R.lookup($.m, "stickers", true), 1, true), "at", true) ?? 0))), 3) >= 0))))) {
        R.child(R.child(R.slot($, "m"), "stickers"), 1).value = R.dict(["id", 22, "at", R.copy(R.at($.m, "ai_at"))]);
      }
      if (R.bool((R.lookup($.m, "side_deadlines") != null))) {
        $.clock = R.copy((R.bool(!R.bool(R.lookup($.m, "live"))) ? 0 : $.side));
        if (R.bool((R.bool((R.bool(R.eq(R.at(R.at($.m, "turn_modes"), $.clock), "instinct", true)) && R.bool(!R.bool(R.at(R.at($.m, "turn_done"), $.clock))))) && R.bool((R.bool(!R.bool(R.lookup($.m, "live"))) || R.bool((R.cmp(R.at(R.at($.m, "side_extensions"), $.clock), 4) < 0))))))) {
          R.increment(R.child(R.child(R.slot($, "m"), "side_deadlines"), $.clock), 1, true);
          R.increment(R.child(R.child(R.slot($, "m"), "side_extensions"), $.clock), 1, true);
          R.child(R.slot($, "m"), "deadline").value = R.copy(R.at(R.at($.m, "side_deadlines"), $.clock));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.m, "live")))) && R.bool(!R.bool(R.at(R.at($.m, "turn_done"), (R.num(1) - R.num($.clock)))))))) {
            R.child(R.slot($, "m"), "deadline").value = R.copy(c.f.min(R.at($.m, "deadline"), R.at(R.at($.m, "side_deadlines"), (R.num(1) - R.num($.clock)))));
          }
        }
      } else if (R.bool((R.bool(!R.bool(R.lookup($.m, "live"))) || R.bool((R.cmp((R.lookup($.m, "extension", true) ?? 0), 4) < 0))))) {
        R.increment(R.child(R.slot($, "m"), "deadline"), 1, true);
        R.child(R.slot($, "m"), "extension").value = R.add((R.lookup($.m, "extension", true) ?? 0), 1);
      }
      c.f.fcg_finish(R.slot($, "m"));
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_side_name", function rule_fcg_side_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"]);
    return (R.lookup(R.lookup($.m, "names", true), $.side, true) ?? (R.bool($.side) ? "⟪000120⟫" : "⟪018914⟫"));
    return null;
  });
  c.declare("fcg_packet", function rule_fcg_packet(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","defender","damage","pierce","hunt","color","artillery","m","defender_side"], [0,1,7]);
    if (_args.length <= 5) $.color = null;
    if (_args.length <= 6) $.artillery = false;
    if (_args.length <= 7) $.m = null;
    if (_args.length <= 8) $.defender_side = null;
    try {
      if (R.bool((R.cmp($.damage, 0) <= 0))) {
        return 0;
      }
      $.monster_target = (R.bool((R.bool((R.bool((R.bool(!R.bool($.artillery)) && R.bool(R.at($.defender, "monster")))) && R.bool((R.cmp(R.at(R.at($.defender, "monster"), "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.defender, "monster", true), "stealth"))))) && R.bool((R.bool($.hunt) || R.bool(c.f.fcg_ability(R.at($.defender, "monster"), "lure")))));
      $.armor = R.copy((R.bool($.monster_target) ? R.at(R.at($.defender, "monster"), "def") : R.at($.defender, "def")));
      $.dealt = R.copy(c.f.max(0, R.int(c.f.round((R.num($.damage) - R.num(c.f.max(0, (R.num($.armor) - R.num($.pierce)))))))));
      if (R.bool((R.bool((R.bool($.monster_target) && R.bool(R.eq($.color, "R", true)))) && R.bool(c.f.fcg_ability(R.at($.defender, "monster"), "weak_to_red"))))) {
        R.modify(R.slot($, "dealt"), "*", 2);
      }
      if (R.bool((R.bool(!R.bool($.monster_target)) && R.bool(!R.bool(!R.bool(R.lookup($.defender, "vuln"))))))) {
        R.modify(R.slot($, "dealt"), "+", R.at($.defender, "vuln"));
        R.child(R.slot($, "defender"), "vuln").value = 0;
      }
      if (R.bool(!R.bool($.monster_target))) {
        const _loop76Source = R.list([R.copy($.attacker), R.copy($.defender)]);
        _loop76: for (const _loop76Key of R.keys(_loop76Source)) {
          c.tick();
          $.s = R.copy(_loop76Source[_loop76Key]);
          if (R.bool(R.eq(c.f.strpos((R.lookup(R.lookup($.s, "field", true), "op", true) ?? ""), "stall_eight_zones_"), 0, true))) {
            $.dealt = R.int(c.f.ceil(R.arithmetic($.dealt, "/", 2)));
            break _loop76;
          }
        }
        if (R.bool((R.bool((R.bool((R.cmp($.dealt, 10) >= 0)) && R.bool(!R.eq($.m, null, true)))) && R.bool(c.f.fcg_check_trap(R.slot($, "m"), $.defender_side, "on_enemy_heavy_hit", $.dealt))))) {
          $.dealt = 1;
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool($.monster_target)) && R.bool((R.cmp($.dealt, 0) > 0)))) && R.bool(R.at($.defender, "evade"))))) {
        if (R.bool(R.eq(R.at($.defender, "evade"), 2, true))) {
          c.f.fcg_hurt(R.slot($, "attacker"), $.dealt);
        }
        R.child(R.slot($, "defender"), "evade").value = 0;
        $.dealt = 1;
      }
      if (R.bool($.monster_target)) {
        $.overflow = R.copy(c.f.max(0, (R.num($.dealt) - R.num(R.at(R.at($.defender, "monster"), "hp")))));
        R.modify(R.child(R.child(R.slot($, "defender"), "monster"), "hp"), "-", $.dealt);
        c.f.fcg_hurt(R.slot($, "defender"), $.overflow);
        if (R.bool((R.bool((R.cmp($.dealt, 0) > 0)) && R.bool((R.cmp(R.at(R.at($.defender, "monster"), "hp"), 0) > 0))))) {
          R.child(R.child(R.slot($, "defender"), "monster"), "atk").value = R.add((R.lookup(R.lookup($.defender, "monster", true), "atk", true) ?? 0), c.f.fcg_ability(R.at($.defender, "monster"), "enrage_atk"));
          if (R.bool(c.f.fcg_ability(R.at($.defender, "monster"), "ephemeral"))) {
            R.child(R.child(R.slot($, "defender"), "monster"), "hp").value = 0;
          }
        }
      } else {
        $.dealt = R.copy(c.f.fcg_hurt(R.slot($, "defender"), $.dealt));
      }
      if (R.bool((R.bool((R.cmp($.dealt, 0) > 0)) && R.bool((R.cmp(R.at(R.at($.defender, "thorns"), 0), 0) > 0))))) {
        c.f.fcg_hurt(R.slot($, "attacker"), c.f.min(R.at(R.at($.defender, "thorns"), 1), R.int(c.f.round((R.num($.dealt) * R.num(R.at(R.at($.defender, "thorns"), 0)))))));
      }
      return $.dealt;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_field_turn", function rule_fcg_field_turn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "m"), "sides"), $.side));
      R.alias(R.slot($, "enemy"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.side))));
      $.f = R.copy((R.lookup($.s, "field", true) ?? null));
      if (R.bool((R.bool(!R.bool($.f)) || R.bool(R.eq(R.at($.f, "kind"), "trap", true))))) {
        return null;
      }
      $.op = R.copy(R.at($.f, "op"));
      if (R.bool(R.eq(R.at($.f, "kind"), "countdown", true))) {
        if (R.bool((R.cmp(R.increment(R.child(R.child(R.slot($, "s"), "field"), "turns"), -1, false), 0) > 0))) {
          return null;
        }
        R.child(R.slot($, "s"), "field").value = null;
        R.child(R.child(R.slot($, "s"), "played_cards")).value = R.copy(R.at($.f, "id"));
        R.child(R.slot($, "m"), "last_card").value = R.copy(R.at($.f, "id"));
        c.f.fcg_log(R.slot($, "m"), (R.str((R.str("「") + R.str(R.at(R.at(c.f.fcg_cards(), R.at($.f, "id")), "name")))) + R.str("⟪018915⟫")));
        if (R.bool((R.bool(R.eq($.op, "generic", true)) && R.bool(!R.bool(!R.bool(R.lookup($.f, "sub_ops"))))))) {
          $.sub = R.copy(R.at(c.f.fcg_cards(), R.at($.f, "id")));
          R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.f, "sub_ops"));
          c.f.fcg_effect(R.slot($, "m"), $.side, $.sub);
        } else if (R.bool(c.f.preg_match("/^nuke_(\\d+)_(\\d+)$/", $.op, R.slot($, "p")))) {
          c.f.fcg_hurt(R.slot($, "enemy"), R.int(R.at($.p, 1)));
          c.f.fcg_hurt(R.slot($, "s"), R.int(R.at($.p, 2)));
          if (R.bool(R.at($.enemy, "monster"))) {
            R.modify(R.child(R.child(R.slot($, "enemy"), "monster"), "hp"), "-", R.int(R.at($.p, 1)));
            c.f.fcg_monster_death(R.slot($, "enemy"), R.slot($, "s"));
          }
        } else if (R.bool(R.eq(c.f.strpos($.op, "stall_eight_zones_"), 0, true))) {
          c.f.fcg_hurt(R.slot($, "enemy"), R.add(R.add(c.f.array_sum(R.at($.s, "gen")), c.f.array_sum(R.at($.enemy, "gen"))), (R.bool(R.eq($.op, "stall_eight_zones_2", true)) ? 12 : 6)));
          c.f.fcg_draw(R.slot($, "s"), 2);
        } else if (R.bool(c.f.preg_match("/^jinx_(\\d+)_(\\d+)$/", $.op, R.slot($, "p")))) {
          R.child(R.slot($, "enemy"), "atk").value = R.int(c.f.floor(R.arithmetic(R.at($.enemy, "atk"), "/", 2)));
          c.f.fcg_hurt(R.slot($, "enemy"), R.int(R.at($.p, 1)));
          R.modify(R.child(R.slot($, "enemy"), "regen"), "-", R.int(R.at($.p, 2)));
        }
        return null;
      }
      const _loop77Test = $.op;
      _loop77: switch (true) {
        case R.eq(_loop77Test, "heal_both_4_clean_freeze"): {

        }
        case R.eq(_loop77Test, "heal_both_6_def_1_clean_freeze"): {
          $.n = R.copy((R.bool(R.eq($.op, "heal_both_4_clean_freeze", true)) ? 4 : 6));
          R.modify(R.child(R.slot($, "s"), "hp"), "+", $.n);
          if (R.bool(R.eq($.n, 6, true))) {
            R.increment(R.child(R.slot($, "s"), "def"), 1, true);
          }
          if (R.bool(R.at($.s, "monster"))) {
            R.child(R.child(R.slot($, "s"), "monster"), "hp").value = R.copy(c.f.min(R.at(R.at($.s, "monster"), "maxhp"), R.add(R.at(R.at($.s, "monster"), "hp"), $.n)));
            R.child(R.child(R.slot($, "s"), "monster"), "frozen").value = 0;
          }
          break _loop77;
        }
        case R.eq(_loop77Test, "valhalla_2"): {

        }
        case R.eq(_loop77Test, "valhalla_3"): {
          $.up = R.eq($.op, "valhalla_3", true);
          R.modify(R.child(R.slot($, "s"), "hp"), "+", (R.bool($.up) ? 5 : 3));
          if (R.bool(R.at($.s, "monster"))) {
            R.modify(R.child(R.child(R.slot($, "s"), "monster"), "atk"), "+", (R.bool($.up) ? 2 : 1));
            R.increment(R.child(R.child(R.slot($, "s"), "monster"), "def"), 1, true);
          }
          break _loop77;
        }
        case R.eq(_loop77Test, "peep_room_1"): {

        }
        case R.eq(_loop77Test, "peep_room_2"): {
          c.f.fcg_energy(R.slot($, "s"), "Y", (R.bool(R.eq($.op, "peep_room_2", true)) ? 2 : 1));
          if (R.bool(R.eq($.op, "peep_room_2", true))) {
            c.f.fcg_draw(R.slot($, "s"));
          }
          break _loop77;
        }
        case R.eq(_loop77Test, "viridian_1"): {

        }
        case R.eq(_loop77Test, "viridian_2"): {
          $.up = R.eq($.op, "viridian_2", true);
          R.increment(R.child(R.slot($, "s"), "regen"), 1, true);
          R.modify(R.child(R.slot($, "enemy"), "regen"), "-", (R.bool($.up) ? 2 : 1));
          if (R.bool((R.bool(R.at($.s, "monster")) && R.bool(c.f.fcg_has_mastery($.s, "G", 4))))) {
            R.modify(R.child(R.child(R.slot($, "s"), "monster"), "atk"), "+", (R.bool($.up) ? 3 : 2));
            R.modify(R.child(R.child(R.slot($, "s"), "monster"), "def"), "+", (R.bool($.up) ? 2 : 1));
            R.modify(R.child(R.child(R.slot($, "s"), "monster"), "hp"), "+", (R.bool($.up) ? 3 : 2));
            R.modify(R.child(R.child(R.slot($, "s"), "monster"), "maxhp"), "+", (R.bool($.up) ? 3 : 2));
          }
          break _loop77;
        }
        case R.eq(_loop77Test, "digital_life_1"): {

        }
        case R.eq(_loop77Test, "digital_life_2"): {
          c.f.fcg_energy(R.slot($, "s"), "ALL", 1);
          c.f.fcg_hurt(R.slot($, "enemy"), (R.bool(R.eq($.op, "digital_life_2", true)) ? 6 : 4));
          break _loop77;
        }
        case R.eq(_loop77Test, "baycity_park_1"): {

        }
        case R.eq(_loop77Test, "baycity_park_2"): {
          $.up = R.eq($.op, "baycity_park_2", true);
          c.f.fcg_energy(R.slot($, "s"), c.f.fcg_lowest_energy_color($.s), (R.bool($.up) ? 3 : 2));
          R.increment(R.child(R.slot($, "s"), "def"), 1, true);
          if (R.bool($.up)) {
            R.child(R.slot($, "s"), "hp").value = R.copy(c.f.min((R.lookup($.s, "mhp", true) ?? 200), R.add(R.at($.s, "hp"), 2)));
          }
          break _loop77;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_turn", function rule_fcg_turn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","now"], [0]);
    if (_args.length <= 1) $.now = null;
    try {
      c.f.fcg_evo_end_turn(R.slot($, "m"));
      const _loop78Source = R.at($.m, "sides");
      _loop78: for (const _loop78Key of R.keys(_loop78Source)) {
        c.tick();
        R.alias(R.slot($, "s"), R.slot(_loop78Source, _loop78Key));
        R.child(R.slot($, "s"), "played_cards").value = R.record();
      }
      R.remove($, "s");
      $.before = R.copy(R.at($.m, "sides"));
      $.damage = R.list([0, 0]);
      const _loop79Source = R.list([0, 1]);
      _loop79: for (const _loop79Key of R.keys(_loop79Source)) {
        c.tick();
        $.i = R.copy(_loop79Source[_loop79Key]);
        $.n = R.copy(c.f.fcg_aura(R.at($.before, (R.num(1) - R.num($.i))), "disarm_attack"));
        if (R.bool($.n)) {
          R.child(R.child(R.slot($, "before"), $.i), "bonus").value = 0;
          R.child(R.child(R.slot($, "before"), $.i), "disarm").value = R.add((R.lookup(R.lookup($.before, $.i, true), "disarm", true) ?? 0), $.n);
        }
      }
      const _loop80Source = R.list([0, 1]);
      _loop80: for (const _loop80Key of R.keys(_loop80Source)) {
        c.tick();
        $.i = R.copy(_loop80Source[_loop80Key]);
        R.alias(R.slot($, "a"), R.child(R.child(R.slot($, "m"), "sides"), $.i));
        R.alias(R.slot($, "b"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.i))));
        $.s = R.copy(R.at($.before, $.i));
        $.monster = R.copy(R.at($.s, "monster"));
        $.artillery = (R.bool(!R.bool(!R.bool(R.lookup($.s, "barrier")))) || R.bool(c.f.fcg_aura($.s, "aura_artillery")));
        $.hone = R.copy(c.f.fcg_aura($.s, "hone_skip_attack"));
        if (R.bool((R.cmp($.hone, 0) > 0))) {
          R.modify(R.child(R.slot($, "a"), "atk"), "+", R.int($.hone));
        } else {
          $.amp_bonus = R.int(c.f.floor(R.arithmetic((R.num(R.at($.s, "bonus")) * R.num(R.add(10, (R.lookup($.s, "bonus_amp", true) ?? 0)))), "/", 10)));
          $.direct = R.copy(c.f.fcg_packet(R.slot($, "a"), R.slot($, "b"), c.f.max(0, (R.num(R.add(R.at($.s, "atk"), $.amp_bonus)) - R.num((R.lookup($.s, "disarm", true) ?? 0)))), R.at($.s, "pierce"), false, (R.lookup($.s, "last_color", true) ?? null), $.artillery, R.slot($, "m"), (R.num(1) - R.num($.i))));
          R.modify(R.child(R.slot($, "damage"), $.i), "+", $.direct);
          if (R.bool((R.cmp($.direct, 0) > 0))) {
            R.modify(R.child(R.slot($, "b"), "regen"), "-", c.f.fcg_aura($.s, "aura_venom"));
          }
        }
        if (R.bool((R.bool($.monster) && R.bool(!R.bool(R.at($.monster, "frozen")))))) {
          $.n = R.copy(c.f.fcg_ability($.monster, "sunder"));
          R.child(R.slot($, "b"), "def").value = R.copy(c.f.max(0, (R.num(R.at($.b, "def")) - R.num($.n))));
          if (R.bool(R.at($.b, "monster"))) {
            R.child(R.child(R.slot($, "b"), "monster"), "def").value = R.copy(c.f.max(0, (R.num(R.at(R.at($.b, "monster"), "def")) - R.num($.n))));
          }
          $.attack = R.copy(R.at($.monster, "atk"));
          $.combo = R.copy(c.f.fcg_ability($.monster, "combo_attack_bonus"));
          $.headshot = R.copy(c.f.fcg_ability($.monster, "headshot"));
          if (R.bool((R.bool($.combo) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "sql_inject")))) || R.bool((R.cmp((R.lookup($.s, "played_this_turn", true) ?? 0), R.at($.combo, 0)) >= 0))))))) {
            R.modify(R.slot($, "attack"), "+", R.at($.combo, 1));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.monster, "stealth"))))) {
            R.modify(R.slot($, "attack"), "*", 2);
            if (R.bool(R.at($.a, "monster"))) {
              R.child(R.child(R.slot($, "a"), "monster"), "stealth").value = 0;
            }
          }
          if (R.bool((R.bool($.headshot) && R.bool((R.cmp(R.at(R.at($.before, (R.num(1) - R.num($.i))), "hp"), R.at($.headshot, 0)) <= 0))))) {
            R.modify(R.slot($, "attack"), "+", R.at($.headshot, 1));
          }
          $.hit = R.copy(c.f.fcg_packet(R.slot($, "a"), R.slot($, "b"), $.attack, c.f.fcg_ability($.monster, "pierce"), c.f.fcg_ability($.monster, "kill_monsters"), R.at(R.at(c.f.fcg_cards(), R.at($.monster, "id")), "color"), $.artillery, R.slot($, "m"), (R.num(1) - R.num($.i))));
          if (R.bool(c.f.fcg_ability($.monster, "armor_press"))) {
            c.f.fcg_hurt(R.slot($, "b"), R.at($.monster, "def"));
          }
          R.modify(R.child(R.slot($, "damage"), $.i), "+", $.hit);
          if (R.bool((R.cmp($.hit, 0) > 0))) {
            R.child(R.slot($, "b"), "vuln").value = R.add((R.lookup($.b, "vuln", true) ?? 0), c.f.fcg_ability($.monster, "mark_vuln_on_hit"));
          }
          R.modify(R.child(R.slot($, "b"), "regen"), "-", c.f.fcg_ability($.monster, "poison_enemy"));
          c.f.fcg_steal(R.slot($, "a"), R.slot($, "b"), "energy", c.f.fcg_ability($.monster, "steal_energy"));
        }
      }
      const _loop81Source = R.list([0, 1]);
      _loop81: for (const _loop81Key of R.keys(_loop81Source)) {
        c.tick();
        $.i = R.copy(_loop81Source[_loop81Key]);
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "m"), "sides"), $.i));
        if (R.bool((R.cmp(R.at($.s, "regen"), 0) < 0))) {
          if (R.bool(c.f.fcg_aura($.s, "aura_deadheal"))) {
            R.child(R.slot($, "s"), "hp").value = R.copy(c.f.min((R.lookup($.s, "mhp", true) ?? 200), (R.num(R.at($.s, "hp")) - R.num(R.at($.s, "regen")))));
          } else {
            c.f.fcg_hurt(R.slot($, "s"), (-R.num(R.at($.s, "regen"))));
          }
        } else {
          R.child(R.slot($, "s"), "hp").value = R.copy(c.f.min((R.lookup($.s, "mhp", true) ?? 200), R.add(R.at($.s, "hp"), R.at($.s, "regen"))));
        }
        R.child(R.slot($, "s"), "bonus").value = R.copy((R.child(R.slot($, "s"), "bonus_amp").value = R.copy((R.child(R.slot($, "s"), "pierce").value = R.copy((R.child(R.slot($, "s"), "evade").value = 0))))));
        R.child(R.slot($, "s"), "thorns").value = R.list([0, 0]);
        if (R.bool((R.bool(R.at($.s, "monster")) && R.bool((R.cmp(R.at(R.at($.s, "monster"), "hp"), 0) > 0))))) {
          if (R.bool(R.at(R.at($.s, "monster"), "frozen"))) {
            R.increment(R.child(R.child(R.slot($, "s"), "monster"), "frozen"), -1, true);
          } else {
            const _loop82Source = R.at(R.at($.s, "monster"), "abilities");
            _loop82: for (const _loop82Key of R.keys(_loop82Source)) {
              c.tick();
              $.op = R.copy(_loop82Source[_loop82Key]);
              if (R.bool(c.f.preg_match("/^gen\\((ALL|[WRYGB]),\\s*(-?\\d+)\\)$/", $.op, R.slot($, "p")))) {
                c.f.fcg_energy(R.slot($, "s"), R.at($.p, 1), R.int(R.at($.p, 2)));
              }
              if (R.bool(c.f.preg_match("/^growth\\((\\d+),\\s*(\\d+),\\s*(\\d+)\\)$/", $.op, R.slot($, "p")))) {
                R.modify(R.child(R.child(R.slot($, "s"), "monster"), "atk"), "+", R.int(R.at($.p, 1)));
                R.modify(R.child(R.child(R.slot($, "s"), "monster"), "def"), "+", R.int(R.at($.p, 2)));
                R.modify(R.child(R.child(R.slot($, "s"), "monster"), "hp"), "+", R.int(R.at($.p, 3)));
                R.modify(R.child(R.child(R.slot($, "s"), "monster"), "maxhp"), "+", R.int(R.at($.p, 3)));
              }
            }
            if (R.bool((R.bool((R.cmp(($.bb = R.int(c.f.fcg_ability(R.at($.s, "monster"), "aura_barrier_battery"))), 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.s, "barrier"))))))) {
              $.up = (R.cmp($.bb, 2) >= 0);
              R.modify(R.child(R.slot($, "s"), "barrier"), "+", (R.bool($.up) ? 3 : 2));
              c.f.fcg_energy(R.slot($, "s"), "B", 2);
              c.f.fcg_energy(R.slot($, "s"), "W", (R.bool($.up) ? 2 : 1));
            }
            R.child(R.child(R.slot($, "s"), "monster"), "age").value = R.add((R.lookup(R.lookup($.s, "monster", true), "age", true) ?? 0), 1);
            $.promote = R.copy(c.f.fcg_ability(R.at($.s, "monster"), "promote"));
            if (R.bool((R.bool((R.bool($.promote) && R.bool(!R.bool(R.lookup(R.lookup($.s, "monster", true), "promoted"))))) && R.bool((R.bool((R.cmp(R.at(R.at($.s, "monster"), "age"), 2) >= 0)) || R.bool((R.cmp(R.at($.s, "hp"), 45) <= 0))))))) {
              R.child(R.child(R.slot($, "s"), "monster"), "promoted").value = true;
              const _loop83Source = R.list(["atk", "def", "hp"]);
              _loop83: for (const _loop83Key of R.keys(_loop83Source)) {
                c.tick();
                $.k = _loop83Key;
                $.stat = R.copy(_loop83Source[_loop83Key]);
                R.modify(R.child(R.child(R.slot($, "s"), "monster"), $.stat), "+", R.at($.promote, $.k));
              }
              R.modify(R.child(R.child(R.slot($, "s"), "monster"), "maxhp"), "+", R.at($.promote, 2));
            }
            if (R.bool((R.bool($.promote) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.s, "monster", true), "promoted"))))))) {
              c.f.fcg_hurt(R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.i))), R.at($.promote, 3));
            }
          }
          if (R.bool(c.f.fcg_ability(R.at($.s, "monster"), "ephemeral"))) {
            R.child(R.child(R.slot($, "s"), "monster"), "hp").value = 0;
            c.f.fcg_monster_death(R.slot($, "s"), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.i))));
          }
        }
      }
      const _loop84Source = R.list([0, 1]);
      _loop84: for (const _loop84Key of R.keys(_loop84Source)) {
        c.tick();
        $.i = R.copy(_loop84Source[_loop84Key]);
        c.f.fcg_monster_death(R.child(R.child(R.slot($, "m"), "sides"), $.i), R.child(R.child(R.slot($, "m"), "sides"), (R.num(1) - R.num($.i))));
      }
      const _loop85Source = R.list([0, 1]);
      _loop85: for (const _loop85Key of R.keys(_loop85Source)) {
        c.tick();
        $.i = R.copy(_loop85Source[_loop85Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.m, "sides", true), $.i, true), "monster", true), "wish_ephemeral"))))) {
          R.child(R.child(R.child(R.child(R.slot($, "m"), "sides"), $.i), "played_cards")).value = R.copy(R.at(R.at(R.at(R.at($.m, "sides"), $.i), "monster"), "id"));
          R.child(R.child(R.child(R.slot($, "m"), "sides"), $.i), "monster").value = null;
        }
      }
      const _loop86Source = R.list([0, 1]);
      _loop86: for (const _loop86Key of R.keys(_loop86Source)) {
        c.tick();
        $.i = R.copy(_loop86Source[_loop86Key]);
        c.f.fcg_field_turn(R.slot($, "m"), $.i);
      }
      c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪007132⟫ ") + R.str(R.at($.m, "turn")))) + R.str(" ⟪018916⟫"))) + R.str(c.f.fcg_side_name($.m, 0)))) + R.str("⟪018917⟫ "))) + R.str(R.at($.damage, 0)))) + R.str(" ⟪018918⟫"))) + R.str(c.f.fcg_side_name($.m, 1)))) + R.str("⟪018917⟫ "))) + R.str(R.at($.damage, 1)))) + R.str(" ⟪007189⟫")));
      c.f.fcg_finish(R.slot($, "m"));
      const _loop87Source = R.at($.m, "sides");
      _loop87: for (const _loop87Key of R.keys(_loop87Source)) {
        c.tick();
        R.alias(R.slot($, "s"), R.slot(_loop87Source, _loop87Key));
        if (R.bool(!R.bool(R.lookup($.s, "played_this_turn")))) {
          R.child(R.slot($, "s"), "vuln").value = 0;
        }
        R.child(R.slot($, "s"), "played_this_turn").value = R.copy((R.child(R.slot($, "s"), "disarm").value = R.copy((R.child(R.slot($, "s"), "endure").value = R.copy((R.child(R.slot($, "s"), "sql_inject").value = R.copy((R.child(R.slot($, "s"), "strike_boost").value = 0))))))));
      }
      R.remove($, "s");
      if (R.bool(!R.eq(R.at($.m, "result"), null, true))) {
        return null;
      }
      $.now = R.copy(($.now ?? R.at($.m, "deadline")));
      R.increment(R.child(R.slot($, "m"), "turn"), 1, true);
      R.child(R.slot($, "m"), "extension").value = 0;
      const _loop88Source = R.at($.m, "sides");
      _loop88: for (const _loop88Key of R.keys(_loop88Source)) {
        c.tick();
        R.alias(R.slot($, "s"), R.slot(_loop88Source, _loop88Key));
        const _loop89Source = c.f.fcg_colors();
        _loop89: for (const _loop89Key of R.keys(_loop89Source)) {
          c.tick();
          $.c = R.copy(_loop89Source[_loop89Key]);
          c.f.fcg_energy(R.slot($, "s"), $.c, R.at(R.at($.s, "gen"), $.c));
        }
        c.f.fcg_draw(R.slot($, "s"));
      }
      R.remove($, "s");
      c.f.fcg_reset_turn_timers(R.slot($, "m"), $.now);
      if (R.bool((R.lookup($.m, "telemetry") != null))) {
        const _loop90Source = R.list([0, 1]);
        _loop90: for (const _loop90Key of R.keys(_loop90Source)) {
          c.tick();
          $.i = R.copy(_loop90Source[_loop90Key]);
          R.child(R.child(R.child(R.slot($, "m"), "telemetry"), $.i), "seen_this_turn").value = R.record();
          c.f.fcg_evo_observe_hand(R.slot($, "m"), $.i);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_ai", function rule_fcg_ai(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"], [0]);
    if (_args.length <= 1) $.side = 1;
    try {
      $.s = R.copy(R.at(R.at($.m, "sides"), $.side));
      $.cards = R.copy(c.f.fcg_cards());
      $.best = null;
      $.score = (-R.num(c.constant("INF")));
      if (R.bool((R.bool((R.bool((R.bool(R.at($.s, "monster")) && R.bool((R.cmp(c.f.fcg_ability(R.at($.s, "monster"), "hone_skip_attack"), 0) > 0)))) && R.bool((R.cmp(R.at($.s, "atk"), 12) >= 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.s, "monster", true), "frozen")))))) {
        $.has_strike = false;
        const _loop91Source = R.at($.s, "hand");
        _loop91: for (const _loop91Key of R.keys(_loop91Source)) {
          c.tick();
          $.hid = R.copy(_loop91Source[_loop91Key]);
          if (R.bool(c.f.fcg_card_matches_kw(R.at($.cards, $.hid), "strike"))) {
            $.has_strike = true;
            break _loop91;
          }
        }
        if (R.bool(!R.bool($.has_strike))) {
          R.child(R.child(R.child(R.child(R.slot($, "m"), "sides"), $.side), "played_cards")).value = R.copy(R.at(R.at($.s, "monster"), "id"));
          R.child(R.child(R.child(R.slot($, "m"), "sides"), $.side), "monster").value = null;
          c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str(c.f.fcg_side_name($.m, $.side)) + R.str("⟪018904⟫"))) + R.str(R.at(R.at($.cards, R.at(R.at($.s, "monster"), "id")), "name")))) + R.str("⟪018919⟫")));
          return null;
        }
      }
      $.refactor_atk = null;
      $.has_gain_atk = false;
      $.has_strike_hand = false;
      const _loop92Source = R.at($.s, "hand");
      _loop92: for (const _loop92Key of R.keys(_loop92Source)) {
        c.tick();
        $.slot = _loop92Key;
        $.id = R.copy(_loop92Source[_loop92Key]);
        $.c = R.copy(R.at($.cards, $.id));
        if (R.bool(c.f.fcg_card_matches_kw($.c, "strike"))) {
          $.has_strike_hand = true;
        }
        const _loop93Source = c.f.fcg_tokens(R.at($.c, "ops"));
        _loop93: for (const _loop93Key of R.keys(_loop93Source)) {
          c.tick();
          $.rt = R.copy(_loop93Source[_loop93Key]);
          if (R.bool((R.bool(c.f.preg_match("/^refactor\\((.*)\\)$/", $.rt, R.slot($, "rp"))) && R.bool(c.f.preg_match("/\\bgain_atk\\(/", R.at($.rp, 1)))))) {
            $.refactor_atk = R.copy($.slot);
            break _loop93;
          }
        }
        $.cost = R.copy(c.f.fcg_card_cost($.s, $.slot));
        if (R.bool((R.bool((R.cmp(R.at(R.at($.s, "energy"), R.at($.c, "color")), $.cost) < 0)) || R.bool((R.bool(R.eq(R.at($.c, "type"), "monster", true)) && R.bool(!R.bool(c.f.fcg_can_summon($.s, $.c)))))))) {
          continue _loop92;
        }
        if (R.bool(c.f.preg_match("/\\bgain_atk\\(|on_summon_gain_atk\\(/", c.f.fcg_strip_refactor(R.at($.c, "ops"))))) {
          $.has_gain_atk = true;
        }
        $.value = R.add(R.at($.c, "cost"), c.f.random_int(0, 3));
        if (R.bool(R.eq(R.at($.c, "type"), "monster", true))) {
          R.modify(R.slot($, "value"), "+", 8);
        }
        if (R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "aura_"), false, true))) {
          R.modify(R.slot($, "value"), "+", 6);
        }
        if (R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "combo"), false, true))) {
          R.modify(R.slot($, "value"), "+", (R.bool((R.cmp((R.lookup($.s, "played_this_turn", true) ?? 0), 1) >= 0)) ? 6 : (-R.num(4))));
        }
        if (R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), (R.str("resonance(") + R.str((R.lookup($.s, "last_color", true) ?? "-")))), false, true))) {
          R.modify(R.slot($, "value"), "+", 5);
        }
        if (R.bool(($.relay = R.copy(c.f.fcg_find_relay(R.at($.c, "ops")))))) {
          if (R.bool(R.eq(R.at($.relay, "color"), "ALL", true))) {
            $.can_r = (R.bool((R.cmp(c.f.min(R.at($.s, "energy")), R.at($.relay, "cost")) >= 0)) && R.bool((R.cmp(R.at(R.at($.s, "energy"), R.at($.c, "color")), R.add($.cost, R.at($.relay, "cost"))) >= 0)));
          } else {
            $.need = R.add(R.at($.relay, "cost"), (R.bool(R.eq(R.at($.relay, "color"), R.at($.c, "color"), true)) ? $.cost : 0));
            $.can_r = (R.cmp(R.at(R.at($.s, "energy"), R.at($.relay, "color")), $.need) >= 0);
          }
          R.modify(R.slot($, "value"), "+", (R.bool($.can_r) ? 5 : (-R.num(2))));
        }
        if (R.bool((R.bool((R.cmp(R.at($.c, "cost"), 2) <= 0)) && R.bool((R.cmp((R.lookup($.s, "played_this_turn", true) ?? 0), 2) < 0))))) {
          R.modify(R.slot($, "value"), "+", 3);
        }
        if (R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "add_gen"), false, true))) {
          R.modify(R.slot($, "value"), "+", (R.bool((R.cmp(R.at($.m, "turn"), 10) < 0)) ? 12 : 1));
        }
        if (R.bool((R.bool((R.cmp(R.at($.s, "hp"), 45) < 0)) && R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "gain_hp"), false, true))))) {
          R.modify(R.slot($, "value"), "+", 8);
        }
        if (R.bool((R.bool((R.bool(R.eq(c.f.strpos(R.at($.c, "ops"), "field_"), 0, true)) || R.bool(R.eq(c.f.strpos(R.at($.c, "ops"), "trap_set("), 0, true)))) || R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "countdown("), false, true))))) {
          R.modify(R.slot($, "value"), "+", (R.bool(!R.bool(R.lookup($.s, "field"))) ? 6 : (-R.num(8))));
        }
        if (R.bool((R.bool(!R.eq(c.f.strpos(R.at($.c, "ops"), "sql_inject"), false, true)) && R.bool((R.cmp(c.f.count(R.at($.s, "hand")), 3) >= 0))))) {
          R.modify(R.slot($, "value"), "+", 7);
        }
        if (R.bool((R.cmp($.value, $.score) > 0))) {
          $.best = R.copy($.slot);
          $.score = R.copy($.value);
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.s, "atk"), 0, true)) && R.bool(!R.eq($.refactor_atk, null, true)))) && R.bool(!R.bool($.has_gain_atk)))) && R.bool((R.bool(R.eq($.best, null, true)) || R.bool($.has_strike_hand)))))) {
        c.f.fcg_discard_slot(R.slot($, "m"), $.side, $.refactor_atk);
        return null;
      }
      if (R.bool(!R.eq($.best, null, true))) {
        c.f.fcg_play(R.slot($, "m"), $.side, $.best);
      } else if (R.bool(R.eq(c.f.count(R.at($.s, "hand")), 6, true))) {
        $.worst = 0;
        const _loop94Source = R.at($.s, "hand");
        _loop94: for (const _loop94Key of R.keys(_loop94Source)) {
          c.tick();
          $.slot = _loop94Key;
          $.id = R.copy(_loop94Source[_loop94Key]);
          if (R.bool((R.cmp(c.f.fcg_card_cost($.s, $.slot), c.f.fcg_card_cost($.s, $.worst)) > 0))) {
            $.worst = R.copy($.slot);
          }
        }
        const _loop95Source = R.at($.s, "hand");
        _loop95: for (const _loop95Key of R.keys(_loop95Source)) {
          c.tick();
          $.slot = _loop95Key;
          $.id = R.copy(_loop95Source[_loop95Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at(R.at($.cards, $.id), "ops"), "refactor("), false, true))) {
            $.worst = R.copy($.slot);
            break _loop95;
          }
        }
        c.f.fcg_discard_slot(R.slot($, "m"), $.side, $.worst);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_advance", function rule_fcg_advance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","now"], [0]);
    try {
      c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.now);
      $.steps = 0;
      _loop96: while (R.bool((R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) && R.bool((R.cmp(c.f.min(R.at($.m, "deadline"), R.at($.m, "ai_at")), $.now) <= 0)))) && R.bool((R.cmp(R.increment(R.slot($, "steps"), 1, true), 1200) < 0))))) {
        c.tick();
        if (R.bool((R.cmp(R.at($.m, "ai_at"), R.at($.m, "deadline")) < 0))) {
          $.at = R.copy(R.at($.m, "ai_at"));
          c.f.fcg_ai(R.slot($, "m"));
          R.child(R.slot($, "m"), "ai_at").value = R.add($.at, (R.bool(!R.bool(!R.bool(R.lookup($.m, "hard")))) ? 1 : 2));
          c.f.fcg_refresh_turn_deadline(R.slot($, "m"), $.at);
        } else {
          $.at = R.copy(R.at($.m, "deadline"));
          c.f.fcg_turn(R.slot($, "m"), $.at);
        }
        if (R.bool(!R.eq(R.at($.m, "result"), null, true))) {
          R.child(R.child(R.slot($, "m"), "stickers"), 1).value = R.dict(["id", R.copy((R.bool(R.eq(R.at($.m, "result"), "loss", true)) ? 28 : 12)), "at", R.copy($.at)]);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_finish", function rule_fcg_finish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m"], [0]);
    try {
      const _loop97Source = R.at($.m, "sides");
      _loop97: for (const _loop97Key of R.keys(_loop97Source)) {
        c.tick();
        R.alias(R.slot($, "s"), R.slot(_loop97Source, _loop97Key));
        R.child(R.slot($, "s"), "hp").value = R.copy(c.f.min((R.lookup($.s, "mhp", true) ?? 200), R.at($.s, "hp")));
        R.child(R.slot($, "s"), "atk").value = R.copy(c.f.max(0, R.at($.s, "atk")));
        R.child(R.slot($, "s"), "def").value = R.copy(c.f.max(0, R.at($.s, "def")));
      }
      R.remove($, "s");
      c.f.fcg_monster_death(R.child(R.child(R.slot($, "m"), "sides"), 0), R.child(R.child(R.slot($, "m"), "sides"), 1));
      c.f.fcg_monster_death(R.child(R.child(R.slot($, "m"), "sides"), 1), R.child(R.child(R.slot($, "m"), "sides"), 0));
      const _loop98Source = R.at($.m, "sides");
      _loop98: for (const _loop98Key of R.keys(_loop98Source)) {
        c.tick();
        R.alias(R.slot($, "s"), R.slot(_loop98Source, _loop98Key));
        if (R.bool(!R.bool(!R.bool(R.lookup($.s, "endure"))))) {
          R.child(R.slot($, "s"), "hp").value = R.copy(c.f.max(1, R.at($.s, "hp")));
        }
      }
      R.remove($, "s");
      if (R.bool((R.bool((R.cmp(R.at(R.at(R.at($.m, "sides"), 0), "hp"), 0) <= 0)) || R.bool((R.cmp(R.at(R.at(R.at($.m, "sides"), 1), "hp"), 0) <= 0))))) {
        $.prev = R.copy(R.at($.m, "result"));
        R.child(R.slot($, "m"), "result").value = R.copy((R.bool((R.cmp(R.at(R.at(R.at($.m, "sides"), 0), "hp"), 0) <= 0)) ? (R.bool((R.cmp(R.at(R.at(R.at($.m, "sides"), 1), "hp"), 0) <= 0)) ? "draw" : "loss") : "win"));
        if (R.bool((R.bool((R.bool(R.eq($.prev, null, true)) && R.bool(!R.bool(R.lookup($.m, "pvp"))))) && R.bool((R.lookup($.m, "opponent") != null))))) {
          $.opp = R.copy((R.lookup(c.f.fcg_opponents(), R.at($.m, "opponent"), true) ?? null));
          if (R.bool($.opp)) {
            if (R.bool((R.bool(R.eq(R.at($.m, "result"), "win", true)) && R.bool(!R.bool(!R.bool(R.lookup($.opp, "on_player_win"))))))) {
              c.f.fcg_log(R.slot($, "m"), R.at($.opp, "on_player_win"));
            } else if (R.bool((R.bool(R.eq(R.at($.m, "result"), "loss", true)) && R.bool(!R.bool(!R.bool(R.lookup($.opp, "on_player_loss"))))))) {
              c.f.fcg_log(R.slot($, "m"), R.at($.opp, "on_player_loss"));
            }
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/fcg/adaptive.php")), $, true, true);
  return 1;
}
