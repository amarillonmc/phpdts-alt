// BUFFALO · include/fcg/draft.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_draft_tiers", function rule_fcg_draft_tiers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "entry", 250,
      0, R.dict(["deck", 0, "upgraded", 0, "rare", 0, "embers", 1]),
      1, R.dict(["deck", 1, "upgraded", 0, "rare", 0, "embers", 1]),
      2, R.dict(["deck", 1, "upgraded", 1, "rare", 0, "embers", 2]),
      3, R.dict(["deck", 2, "upgraded", 1, "rare", 0, "embers", 3]),
      4, R.dict(["deck", 3, "upgraded", 0, "rare", 1, "embers", 4]),
      5, R.dict(["deck", 2, "upgraded", 1, "rare", 1, "embers", 5])
    ]);
    return null;
  });
  c.declare("fcg_draft_deal", function rule_fcg_draft_deal(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.normal = R.copy(($.upgraded = R.copy(($.rare = R.copy(($.plain = R.record()))))));
    const _loop1Source = c.f.fcg_cards();
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.id = _loop1Key;
      $.c = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(!R.bool(R.at($.c, "unlimited")))) {
        if (R.bool(!R.bool(R.at($.c, "upgraded")))) {
          R.child(R.slot($, "plain")).value = R.copy($.id);
        }
        if (R.bool(R.at($.c, "rare"))) {
          R.child(R.slot($, "rare")).value = R.copy($.id);
        } else if (R.bool(R.at($.c, "upgraded"))) {
          R.child(R.slot($, "upgraded")).value = R.copy($.id);
        } else {
          R.child(R.slot($, "normal")).value = R.copy($.id);
        }
      }
    }
    $.packs = R.record();
    _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 24) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.roll = R.copy(c.f.mt_rand(1, 100));
      $.pool = R.copy((R.bool((R.cmp($.roll, 60) <= 0)) ? $.normal : (R.bool((R.cmp($.roll, 90) <= 0)) ? $.upgraded : $.rare)));
      $.pack = R.list([R.copy(R.at($.pool, c.f.mt_rand(0, (R.num(c.f.count($.pool)) - R.num(1)))))]);
      _loop3: for (($.j = 0); R.bool(((R.cmp($.j, 4) < 0))); R.increment(R.slot($, "j"), 1, true)) {
        c.tick();
        R.child(R.slot($, "pack")).value = R.copy(R.at($.plain, c.f.mt_rand(0, (R.num(c.f.count($.plain)) - R.num(1)))));
      }
      R.child(R.slot($, "packs")).value = R.copy($.pack);
    }
    return $.packs;
    return null;
  });
  c.declare("fcg_draft_pack", function rule_fcg_draft_pack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["run"]);
    try {
      c.f.mt_srand(R.at($.run, "seed"), c.constant("MT_RAND_MT19937"));
      try {
        $.packs = R.copy(c.f.fcg_draft_deal());
        $.bots = R.copy(c.f.array_fill(1, 4, R.record()));
        $.cards = R.copy(c.f.fcg_cards());
        $.scores = R.record();
        const _loop4Source = $.cards;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.id = _loop4Key;
          $.c = R.copy(_loop4Source[_loop4Key]);
          R.child(R.slot($, "scores"), $.id).value = R.copy(c.f.fcg_card_prior_score($.c));
        }
        _loop5: for (($.n = 0); R.bool(((R.cmp($.n, 24) < 0))); R.increment(R.slot($, "n"), 1, true)) {
          c.tick();
          $.circle = R.copy(c.f.intdiv($.n, 8));
          $.pick = R.arithmetic($.n, "%", 8);
          $.dir = R.copy((R.bool(R.arithmetic($.circle, "%", 2)) ? (-R.num(1)) : 1));
          $.pack = R.copy(R.at($.packs, R.add((R.num($.circle) * R.num(8)), (R.bool(R.eq($.dir, 1, true)) ? $.pick : (R.num(7) - R.num($.pick))))));
          if (R.bool(R.eq($.n, 2, true))) {
            const _loop6Source = $.bots;
            _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
              c.tick();
              R.alias(R.slot($, "locked"), R.slot(_loop6Source, _loop6Key));
              $.locked = R.copy(c.f.array_values(c.f.array_unique($.locked)));
              if (R.bool((R.cmp(c.f.count($.locked), 2) < 0))) {
                $.other = R.copy(c.f.array_values(c.f.array_diff(c.f.fcg_colors(), $.locked)));
                R.child(R.slot($, "locked")).value = R.copy(R.at($.other, c.f.mt_rand(0, (R.num(c.f.count($.other)) - R.num(1)))));
              }
            }
          }
          R.remove($, "locked");
          _loop7: for (($.step = 0); R.bool(((R.cmp($.step, 5) < 0))); R.increment(R.slot($, "step"), 1, true)) {
            c.tick();
            $.seat = R.arithmetic(R.add(R.add(R.arithmetic($.pick, "%", 5), (R.num($.dir) * R.num($.step))), 5), "%", 5);
            if (R.bool(R.eq($.seat, 0, true))) {
              if (R.bool(R.eq($.n, c.f.count(R.at($.run, "picks")), true))) {
                return c.f.array_values($.pack);
              }
              $.slot = R.copy(c.f.array_search(R.at(R.at($.run, "picks"), $.n), $.pack, true));
              if (R.bool(R.eq($.slot, false, true))) {
                throw c.create("RuntimeException", ["⟪018715⟫"]);
              }
            } else {
              $.slot = R.copy(c.f.mt_rand(0, (R.num(c.f.count($.pack)) - R.num(1))));
              if (R.bool((R.cmp($.n, 2) >= 0))) {
                $.best = (-R.num(c.constant("INF")));
                const _loop8Source = $.pack;
                _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
                  c.tick();
                  $.at = _loop8Key;
                  $.id = R.copy(_loop8Source[_loop8Key]);
                  $.score = R.add(R.add(R.at($.scores, $.id), (R.bool(c.f.in_array(R.at(R.at($.cards, $.id), "color"), R.at($.bots, $.seat), true)) ? 40 : 0)), c.f.mt_rand((-R.num(6)), 6));
                  if (R.bool((R.cmp($.score, $.best) > 0))) {
                    $.best = R.copy($.score);
                    $.slot = R.copy($.at);
                  }
                }
              } else {
                R.child(R.child(R.slot($, "bots"), $.seat)).value = R.copy(R.at(R.at($.cards, R.at($.pack, $.slot)), "color"));
              }
            }
            c.f.array_splice(R.slot($, "pack"), $.slot, 1);
          }
        }
        return R.record();
      } finally {
        c.f.mt_srand();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_draft_energy", function rule_fcg_draft_energy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["picks"]);
    $.counts = R.copy(c.f.array_fill_keys(c.f.fcg_colors(), 0));
    $.cards = R.copy(c.f.fcg_cards());
    const _loop9Source = $.picks;
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.id = R.copy(_loop9Source[_loop9Key]);
      if (R.bool(!R.bool(R.at(R.at($.cards, $.id), "unlimited")))) {
        R.increment(R.child(R.slot($, "counts"), R.at(R.at($.cards, $.id), "color")), 1, true);
      }
    }
    c.f.arsort(R.slot($, "counts"), c.constant("SORT_NUMERIC"));
    $.colors = R.copy(c.f.array_keys(c.f.array_filter($.counts)));
    $.base = R.record();
    $.amounts = R.copy((R.bool(R.eq(c.f.count($.colors), 1, true)) ? R.list([8]) : (R.bool((R.bool((R.lookup($.colors, 2) != null)) && R.bool((R.cmp(R.at($.counts, R.at($.colors, 2)), 4) >= 0)))) ? R.list([3, 3, 2]) : R.list([4, 4]))));
    const _loop10Source = $.amounts;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.i = _loop10Key;
      $.amount = R.copy(_loop10Source[_loop10Key]);
      $.id = (R.num(4) * R.num(c.f.array_search(R.at($.colors, $.i), c.f.fcg_colors(), true)));
      const _loop11Source = c.f.array_slice(R.list([R.add($.id, 1), R.add($.id, 3), R.add($.id, 1), R.add($.id, 3)]), 0, $.amount);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.card = R.copy(_loop11Source[_loop11Key]);
        R.child(R.slot($, "base")).value = R.copy($.card);
      }
      _loop12: for (($.j = 4); R.bool(((R.cmp($.j, $.amount) < 0))); R.increment(R.slot($, "j"), 1, true)) {
        c.tick();
        R.child(R.slot($, "base")).value = R.copy($.id);
      }
    }
    return $.base;
    return null;
  });
  c.declare("fcg_draft_layer_lore", function rule_fcg_draft_layer_lore(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["layer"]);
    $.lore = R.dict([1, "⟪018716⟫", 2, "⟪018717⟫", 3, "⟪018718⟫", 4, "⟪018719⟫", 5, "⟪018720⟫"]);
    return (R.lookup($.lore, R.int($.layer), true) ?? "");
    return null;
  });
  c.declare("fcg_draft_prepare_battle", function rule_fcg_draft_prepare_battle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["run"], [0]);
    try {
      $.layer = R.copy(R.at($.run, "layer"));
      $.pool = R.copy((R.bool((R.cmp($.layer, 2) <= 0)) ? c.f.range(0, 4) : (R.bool(R.eq($.layer, 3, true)) ? c.f.range(5, 10) : (R.bool(R.eq($.layer, 4, true)) ? c.f.range(11, 16) : c.f.range(17, 33)))));
      $.pool = R.copy(c.f.array_values(c.f.array_diff($.pool, R.at($.run, "opponents"))));
      R.child(R.slot($, "run"), "opponent").value = R.copy(R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1)))));
      R.child(R.slot($, "run"), "stage").value = "battle";
      R.child(R.slot($, "run"), "node").value = null;
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_draft_advance", function rule_fcg_draft_advance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["run"], [0]);
    try {
      if (R.bool(R.eq(R.at($.run, "wins"), 5, true))) {
        R.child(R.slot($, "run"), "stage").value = "over";
        R.child(R.slot($, "run"), "node").value = null;
        R.child(R.slot($, "run"), "ending").value = "win";
      } else {
        R.increment(R.child(R.slot($, "run"), "layer"), 1, true);
        c.f.fcg_draft_prepare_battle(R.slot($, "run"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_settle_draft", function rule_fcg_settle_draft(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","m"], [0,1]);
    try {
      if (R.bool((R.bool(R.eq(R.at($.m, "result"), null, true)) || R.bool(R.at($.m, "rewarded"))))) {
        return null;
      }
      R.alias(R.slot($, "r"), R.child(R.slot($, "data"), "run"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.r)) || R.bool(!R.eq(R.at($.r, "id"), R.at($.m, "run_id"), true)))) || R.bool(!R.eq(R.at($.r, "layer"), R.at($.m, "run_layer"), true)))) || R.bool(!R.eq(R.at($.r, "stage"), "battle", true))))) {
        throw c.create("RuntimeException", ["⟪018721⟫"]);
      }
      R.child(R.slot($, "m"), "rewarded").value = true;
      R.child(R.slot($, "r"), "hp").value = R.copy(c.f.max(0, c.f.min(R.at($.r, "mhp"), R.at(R.at(R.at($.m, "sides"), 0), "hp"))));
      if (R.bool(R.eq(R.at($.m, "result"), "win", true))) {
        R.increment(R.child(R.slot($, "r"), "wins"), 1, true);
        R.child(R.slot($, "r"), "mhp").value = R.copy(c.f.min(100, R.add(R.at($.r, "mhp"), 5)));
        R.child(R.slot($, "r"), "hp").value = R.copy(R.at($.r, "mhp"));
        $.cards = R.copy(c.f.fcg_cards());
        $.pool = R.copy(c.f.array_values(c.f.array_unique(c.f.array_filter(R.at($.m, "drop_pool"), (() => {
          const _captured = R.scope();
          _captured.cards = R.copy($.cards);
          return function rule_closure_include_fcg_draft_php_128(..._args) {
            const $ = R.bindArgs(_captured, _args, ["id"]);
            return !R.bool(R.at(R.at($.cards, $.id), "unlimited"));
            return null;
          };
        })()))));
        c.f.shuffle(R.slot($, "pool"));
        R.child(R.slot($, "r"), "stage").value = "node";
        R.child(R.slot($, "r"), "node").value = R.dict(["type", "victory", "removed", 0, "opts", R.copy(c.f.array_slice($.pool, 0, 3))]);
        $.removable = 0;
        $.can_upgrade = false;
        const _loop13Source = R.at($.r, "deck");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.id = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(!R.bool(R.at(R.at($.cards, $.id), "unlimited")))) {
            R.increment(R.slot($, "removable"), 1, true);
            if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.at(R.at($.cards, $.id), "upgraded"))) && R.bool((R.lookup($.cards, R.add($.id, 1)) != null)))) && R.bool(R.at(R.at($.cards, R.add($.id, 1)), "upgraded")))) && R.bool(R.eq(R.at(R.at($.cards, R.add($.id, 1)), "pair"), R.at(R.at($.cards, $.id), "pair"), true))))) {
              $.can_upgrade = true;
            }
          }
        }
        if (R.bool((R.bool((R.bool(!R.bool($.pool)) && R.bool((R.cmp($.removable, 2) < 0)))) && R.bool(!R.bool($.can_upgrade))))) {
          c.f.fcg_draft_advance(R.slot($, "r"));
          c.f.fcg_log(R.slot($, "m"), "⟪018722⟫");
        } else {
          c.f.fcg_log(R.slot($, "m"), "⟪018723⟫");
        }
      } else {
        R.child(R.slot($, "r"), "hp").value = 0;
        R.child(R.slot($, "r"), "stage").value = "over";
        R.child(R.slot($, "r"), "node").value = null;
        R.child(R.slot($, "r"), "ending").value = R.copy((R.bool(R.eq(R.at($.m, "result"), "draw", true)) ? "draw" : "loss"));
        c.f.fcg_log(R.slot($, "m"), "⟪018724⟫");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_draft_action", function rule_fcg_draft_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","user","input","now","in_room"], [0,1]);
    try {
      $.action = R.copy(R.at($.input, "action"));
      if (R.bool(R.eq($.action, "draft_enter", true))) {
        if (R.bool(!R.bool($.in_room))) {
          throw c.create("InvalidArgumentException", ["⟪018725⟫"]);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.data, "run"))))) {
          throw c.create("InvalidArgumentException", ["⟪018630⟫"]);
        }
        if (R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))) {
          throw c.create("InvalidArgumentException", ["⟪018631⟫"]);
        }
        $.entry = R.copy(R.at(c.f.fcg_draft_tiers(), "entry"));
        if (R.bool((R.cmp(R.at($.user, "credits2"), $.entry) < 0))) {
          throw c.create("InvalidArgumentException", [(R.str((R.str("⟪018726⟫ ") + R.str($.entry))) + R.str(" ⟪017386⟫"))]);
        }
        R.child(R.slot($, "data"), "run").value = R.dict([
          "id", R.copy(c.f.bin2hex(c.f.random_bytes(12))),
          "seed", R.copy(c.f.random_int(1, 2147483647)),
          "stage", "draft",
          "entry_cost", R.copy($.entry),
          "picks", R.record(),
          "deck", R.record(),
          "hp", 80,
          "mhp", 80,
          "layer", 1,
          "wins", 0,
          "node", null,
          "opponents", R.record()
        ]);
        R.modify(R.child(R.slot($, "user"), "credits2"), "-", $.entry);
        R.child(R.slot($, "data"), "match").value = null;
        R.child(R.slot($, "data"), "live_match").value = null;
        R.child(R.slot($, "data"), "last_reward").value = null;
        return null;
      }
      R.alias(R.slot($, "r"), R.child(R.slot($, "data"), "run"));
      if (R.bool((R.bool(!R.bool($.r)) || R.bool(!R.eq((R.lookup($.input, "run", true) ?? null), R.at($.r, "id"), true))))) {
        throw c.create("InvalidArgumentException", ["⟪018727⟫"]);
      }
      if (R.bool((R.bool(!R.bool($.in_room)) && R.bool(!R.bool(c.f.in_array($.action, R.list(["draft_reward", "draft_abandon"]), true)))))) {
        throw c.create("InvalidArgumentException", ["⟪018728⟫"]);
      }
      if (R.bool(R.eq($.action, "draft_pick", true))) {
        if (R.bool((R.bool(!R.eq(R.at($.r, "stage"), "draft", true)) || R.bool(!R.eq((R.lookup($.input, "pick", true) ?? null), c.f.count(R.at($.r, "picks")), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018729⟫"]);
        }
        $.pack = R.copy(c.f.fcg_draft_pack($.r));
        $.slot = R.copy((R.lookup($.input, "slot", true) ?? null));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup($.pack, $.slot) != null))))) || R.bool(!R.eq((R.lookup($.input, "card", true) ?? null), R.at($.pack, $.slot), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018730⟫"]);
        }
        R.child(R.child(R.slot($, "r"), "picks")).value = R.copy(R.at($.pack, $.slot));
        if (R.bool(R.eq(c.f.count(R.at($.r, "picks")), 24, true))) {
          R.child(R.slot($, "r"), "deck").value = R.copy(c.f.array_merge(R.at($.r, "picks"), c.f.fcg_draft_energy(R.at($.r, "picks"))));
          c.f.fcg_draft_prepare_battle(R.slot($, "r"));
        }
      } else if (R.bool(R.eq($.action, "draft_node", true))) {
        if (R.bool((R.bool((R.bool(!R.eq(R.at($.r, "stage"), "node", true)) || R.bool(!R.eq(R.at(R.at($.r, "node"), "type"), "victory", true)))) || R.bool(!R.eq((R.lookup($.input, "layer", true) ?? null), R.at($.r, "layer"), true))))) {
          throw c.create("InvalidArgumentException", ["⟪018731⟫"]);
        }
        $.choice = R.copy((R.lookup($.input, "choice", true) ?? null));
        $.slot = R.copy((R.lookup($.input, "slot", true) ?? null));
        $.cards = R.copy(c.f.fcg_cards());
        if (R.bool((R.bool(!R.eq($.choice, "remove", true)) && R.bool((R.cmp(R.at(R.at($.r, "node"), "removed"), 0) > 0))))) {
          throw c.create("InvalidArgumentException", ["⟪018732⟫"]);
        }
        if (R.bool(R.eq($.choice, "pick", true))) {
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup(R.lookup($.r, "node", true), "opts", true), $.slot) != null))))) || R.bool(!R.eq((R.lookup($.input, "card", true) ?? null), R.at(R.at(R.at($.r, "node"), "opts"), $.slot), true))))) {
            throw c.create("InvalidArgumentException", ["⟪018733⟫"]);
          }
          R.child(R.child(R.slot($, "r"), "deck")).value = R.copy(R.at(R.at(R.at($.r, "node"), "opts"), $.slot));
        } else if (R.bool((R.bool(R.eq($.choice, "upgrade", true)) || R.bool(R.eq($.choice, "remove", true))))) {
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.slot))) || R.bool(!R.bool((R.lookup(R.lookup($.r, "deck", true), $.slot) != null))))) || R.bool(!R.eq((R.lookup($.input, "card", true) ?? null), R.at(R.at($.r, "deck"), $.slot), true))))) {
            throw c.create("InvalidArgumentException", ["⟪018734⟫"]);
          }
          $.id = R.copy(R.at(R.at($.r, "deck"), $.slot));
          $.c = R.copy(R.at($.cards, $.id));
          if (R.bool(R.at($.c, "unlimited"))) {
            throw c.create("InvalidArgumentException", ["⟪018735⟫"]);
          }
          if (R.bool(R.eq($.choice, "upgrade", true))) {
            if (R.bool((R.bool((R.bool((R.bool(R.at($.c, "upgraded")) || R.bool(!R.bool((R.lookup($.cards, R.add($.id, 1)) != null))))) || R.bool(!R.bool(R.at(R.at($.cards, R.add($.id, 1)), "upgraded"))))) || R.bool(!R.eq(R.at(R.at($.cards, R.add($.id, 1)), "pair"), R.at($.c, "pair"), true))))) {
              throw c.create("InvalidArgumentException", ["⟪018736⟫"]);
            }
            R.child(R.child(R.slot($, "r"), "deck"), $.slot).value = R.add($.id, 1);
          } else {
            if (R.bool((R.bool((R.cmp(R.at(R.at($.r, "node"), "removed"), 2) >= 0)) || R.bool(!R.eq((R.lookup($.input, "removed", true) ?? null), R.at(R.at($.r, "node"), "removed"), true))))) {
              throw c.create("InvalidArgumentException", ["⟪018737⟫"]);
            }
            $.remaining = R.copy(c.f.count(c.f.array_filter(R.at($.r, "deck"), (() => {
              const _captured = R.scope();
              _captured.cards = R.copy($.cards);
              return function rule_closure_include_fcg_draft_php_189(..._args) {
                const $ = R.bindArgs(_captured, _args, ["id"]);
                return !R.bool(R.at(R.at($.cards, $.id), "unlimited"));
                return null;
              };
            })())));
            if (R.bool((R.cmp($.remaining, (R.num(2) - R.num(R.at(R.at($.r, "node"), "removed")))) < 0))) {
              throw c.create("InvalidArgumentException", ["⟪018738⟫"]);
            }
            c.f.array_splice(R.child(R.slot($, "r"), "deck"), $.slot, 1);
            R.increment(R.child(R.child(R.slot($, "r"), "node"), "removed"), 1, true);
            if (R.bool((R.cmp(R.at(R.at($.r, "node"), "removed"), 2) < 0))) {
              return null;
            }
          }
        } else {
          throw c.create("InvalidArgumentException", ["⟪018739⟫"]);
        }
        c.f.fcg_draft_advance(R.slot($, "r"));
      } else if (R.bool(R.eq($.action, "draft_battle", true))) {
        if (R.bool((R.bool((R.bool(!R.eq(R.at($.r, "stage"), "battle", true)) || R.bool(!R.eq((R.lookup($.input, "layer", true) ?? null), R.at($.r, "layer"), true)))) || R.bool((R.bool(R.at($.data, "match")) && R.bool(R.eq(R.at(R.at($.data, "match"), "result"), null, true))))))) {
          throw c.create("InvalidArgumentException", ["⟪018740⟫"]);
        }
        $.m = R.copy(c.f.fcg_new_match(R.at($.r, "deck"), R.at($.r, "opponent"), $.now, false, null, R.at($.data, "turn_mode")));
        R.child(R.child(R.child(R.slot($, "m"), "sides"), 0), "hp").value = R.copy(R.at($.r, "hp"));
        R.child(R.child(R.child(R.slot($, "m"), "sides"), 0), "mhp").value = R.copy(R.at($.r, "mhp"));
        R.modify(R.child(R.child(R.child(R.slot($, "m"), "sides"), 1), "hp"), "+", (R.num(5) * R.num((R.num(R.at($.r, "layer")) - R.num(1)))));
        R.child(R.slot($, "m"), "draft").value = true;
        R.child(R.slot($, "m"), "run_id").value = R.copy(R.at($.r, "id"));
        R.child(R.slot($, "m"), "run_layer").value = R.copy(R.at($.r, "layer"));
        $.layer_lore = R.copy(c.f.fcg_draft_layer_lore(R.at($.r, "layer")));
        c.f.fcg_log(R.slot($, "m"), (R.str((R.str((R.str((R.str((R.str("⟪018741⟫ ") + R.str(R.at($.r, "layer")))) + R.str(" ⟪018742⟫ "))) + R.str(R.at($.r, "hp")))) + R.str(" ⟪018743⟫"))) + R.str($.layer_lore)));
        R.child(R.slot($, "data"), "match").value = R.copy($.m);
        R.child(R.slot($, "data"), "live_match").value = null;
        R.child(R.child(R.slot($, "r"), "opponents")).value = R.copy(R.at($.r, "opponent"));
      } else if (R.bool(R.eq($.action, "draft_abandon", true))) {
        if (R.bool(R.eq(R.at($.r, "stage"), "over", true))) {
          throw c.create("InvalidArgumentException", ["⟪018744⟫"]);
        }
        if (R.bool((R.bool((R.bool(R.at($.data, "match")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "match", true), "draft")))))) && R.bool(!R.bool(R.at(R.at($.data, "match"), "rewarded")))))) {
          R.child(R.child(R.slot($, "data"), "match"), "result").value = "loss";
          c.f.fcg_settle_draft(R.slot($, "data"), R.child(R.slot($, "data"), "match"));
        }
        R.child(R.slot($, "r"), "hp").value = 0;
        R.child(R.slot($, "r"), "stage").value = "over";
        R.child(R.slot($, "r"), "node").value = null;
        R.child(R.slot($, "r"), "ending").value = "abandoned";
      } else if (R.bool(R.eq($.action, "draft_reward", true))) {
        if (R.bool(!R.eq(R.at($.r, "stage"), "over", true))) {
          throw c.create("InvalidArgumentException", ["⟪018745⟫"]);
        }
        $.tiers = R.copy(c.f.fcg_draft_tiers());
        $.tier = R.copy(R.at($.tiers, c.f.min(R.at($.r, "wins"), 5)));
        $.cards = R.copy(c.f.fcg_cards());
        $.deck = R.copy(c.f.array_values(c.f.array_unique(c.f.array_filter(R.at($.r, "deck"), (() => {
          const _captured = R.scope();
          _captured.cards = R.copy($.cards);
          return function rule_closure_include_fcg_draft_php_214(..._args) {
            const $ = R.bindArgs(_captured, _args, ["id"]);
            return !R.bool(R.at(R.at($.cards, $.id), "unlimited"));
            return null;
          };
        })()))));
        $.reward = R.dict(["draft", true, "wins", R.copy(R.at($.r, "wins")), "cards", R.record(), "embers", R.copy(R.at($.tier, "embers")), "total_cost", R.copy((R.lookup($.r, "entry_cost", true) ?? 500))]);
        const _loop14Source = R.list(["rare", "upgraded", "deck"]);
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.slot = R.copy(_loop14Source[_loop14Key]);
          $.pool = R.copy(c.f.array_values(c.f.array_filter($.deck, (() => {
            const _captured = R.scope();
            _captured.slot = R.copy($.slot);
            _captured.cards = R.copy($.cards);
            return function rule_closure_include_fcg_draft_php_219(..._args) {
              const $ = R.bindArgs(_captured, _args, ["id"]);
              return (R.bool(R.eq($.slot, "deck", true)) || R.bool(R.at(R.at($.cards, $.id), $.slot)));
              return null;
            };
          })())));
          c.f.shuffle(R.slot($, "pool"));
          _loop15: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.tier, $.slot)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool($.pool)) {
              $.id = R.copy(c.f.array_pop(R.slot($, "pool")));
            } else if (R.bool(!R.eq($.slot, "deck", true))) {
              $.fallback = R.copy(c.f.fcg_pack_pool((R.bool(R.eq($.slot, "rare", true)) ? R.dict(["rare", true]) : R.dict(["upgraded", true, "rare", false]))));
              $.fallback = R.copy(c.f.array_values(c.f.array_filter($.fallback, (() => {
                const _captured = R.scope();
                _captured.cards = R.copy($.cards);
                return function rule_closure_include_fcg_draft_php_226(..._args) {
                  const $ = R.bindArgs(_captured, _args, ["id"]);
                  return !R.bool(R.at(R.at($.cards, $.id), "unlimited"));
                  return null;
                };
              })())));
              $.id = R.copy(R.at($.fallback, c.f.random_int(0, (R.num(c.f.count($.fallback)) - R.num(1)))));
            } else {
              break _loop15;
            }
            $.deck = R.copy(c.f.array_values(c.f.array_diff($.deck, R.list([R.copy($.id)]))));
            R.child(R.child(R.slot($, "reward"), "cards")).value = R.copy(c.f.fcg_add_card(R.slot($, "data"), $.id));
          }
        }
        R.modify(R.child(R.slot($, "data"), "embers"), "+", R.at($.tier, "embers"));
        R.child(R.slot($, "data"), "last_reward").value = R.copy($.reward);
        R.child(R.slot($, "data"), "run").value = null;
        R.child(R.slot($, "data"), "match").value = null;
      } else {
        throw c.create("InvalidArgumentException", ["⟪018746⟫"]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_draft_public", function rule_fcg_draft_public(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.r = R.copy((R.lookup($.data, "run", true) ?? null));
    if (R.bool(!R.bool($.r))) {
      return null;
    }
    R.remove($.r, "seed");
    if (R.bool(R.eq(R.at($.r, "stage"), "draft", true))) {
      R.child(R.slot($, "r"), "circle").value = R.copy(c.f.intdiv(c.f.count(R.at($.r, "picks")), 8));
      R.child(R.slot($, "r"), "pick").value = R.arithmetic(c.f.count(R.at($.r, "picks")), "%", 8);
      R.child(R.slot($, "r"), "pack").value = R.copy(c.f.fcg_draft_pack(R.at($.data, "run")));
    }
    return $.r;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
