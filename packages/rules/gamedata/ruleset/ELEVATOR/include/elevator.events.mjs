// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.events.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_intrusion_names", function rule_elevator_intrusion_names(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["echo", "⟪008156⟫", "watcher", "⟪008157⟫", "rule", "⟪008158⟫", "fans", "⟪008159⟫", "fragment", "⟪008160⟫", "overflow", "⟪008161⟫", "passenger", "⟪008162⟫"]);
    return null;
  });
  c.declare("elevator_intrusion_arbiter", function rule_elevator_intrusion_arbiter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at","force"], [0,1]);
    if (_args.length <= 3) $.force = "";
    try {
      if (R.bool((R.bool((R.bool(R.at($.e, "event")) || R.bool(R.eq(R.at($.e, "floor"), (-R.num(8)), true)))) || R.bool(R.eq(R.at($.e, "state"), "ended", true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool($.force)) && R.bool((R.bool((R.cmp((R.num(R.at($.e, "stops")) - R.num(R.at($.e, "last_event_stop"))), 2) < 0)) || R.bool((R.cmp((R.num($.at) - R.num(R.at($.e, "last_event_time"))), 60) < 0))))))) {
        return false;
      }
      $.ids = R.record();
      $.curse = false;
      const _loop1Source = $.players;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = _loop1Key;
        $.p = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in"))))) {
          R.child(R.slot($, "ids")).value = R.copy($.id);
          const _loop2Source = R.list(["wepsk", "arbsk", "arhsk", "arask", "arfsk", "artsk", "itmsk1", "itmsk2", "itmsk3", "itmsk4", "itmsk5", "itmsk6"]);
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.k = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(!R.eq(c.f.strpos((R.lookup($.p, $.k, true) ?? ""), "V"), false, true))) {
              $.curse = true;
            }
          }
        }
      }
      $.attention = R.add(R.add(R.add(R.at($.e, "attention"), R.int(c.f.floor(R.arithmetic((R.num($.at) - R.num((R.lookup($.e, "attention_since", true) ?? R.at($.e, "start_time")))), "/", 30)))), (R.bool($.curse) ? 3 : 0)), (R.bool((R.cmp(c.f.count($.ids), 3) > 0)) ? 2 : 0));
      if (R.bool((R.bool(!R.bool($.force)) && R.bool((R.cmp(c.f.mt_rand(1, 100), (R.bool((R.cmp($.attention, 6) >= 0)) ? 75 : R.add(8, (R.num($.attention) * R.num(6))))) > 0))))) {
        return false;
      }
      $.types = R.copy((R.bool($.ids) ? c.f.array_keys(c.f.elevator_intrusion_names()) : R.list(["overflow", "passenger"])));
      if (R.bool((R.bool((R.cmp(R.at($.e, "floor"), 0) > 0)) && R.bool($.ids)))) {
        $.types = R.copy(c.f.array_merge($.types, R.list(["fans", "fans"])));
      }
      $.type = R.copy(((_v) => R.bool(_v) ? _v : c.f.rr_pick($.types))($.force));
      if (R.bool(!R.bool((R.lookup(c.f.elevator_intrusion_names(), $.type) != null)))) {
        return false;
      }
      R.child(R.slot($, "e"), "event").value = R.dict([
        "id", R.copy(c.f.bin2hex(c.f.random_bytes(8))),
        "type", R.copy($.type),
        "stage", "announce",
        "deadline", R.add($.at, c.f.elevator_config("announce")),
        "participants", R.copy(c.f.array_fill_keys($.ids, "")),
        "actions", 0,
        "npcs", R.record(),
        "next_action", R.record(),
        "result", null
      ]);
      R.child(R.slot($, "e"), "state").value = "hold";
      R.child(R.slot($, "e"), "door").value = "closed";
      R.child(R.slot($, "e"), "attention").value = 0;
      R.child(R.slot($, "e"), "attention_since").value = R.copy($.at);
      const _loop3Source = $.players;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        R.alias(R.slot($, "p"), R.slot(_loop3Source, _loop3Key));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "trade"))))) {
          c.f.elevator_trade_cancel(R.slot($, "p"));
        }
      }
      R.remove($, "p");
      c.f.elevator_notice(R.slot($, "e"), (R.str((R.str("⟪008163⟫") + R.str(R.at(c.f.elevator_intrusion_names(), $.type)))) + R.str("⟪008164⟫")), $.at);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_intrusion_reward", function rule_elevator_intrusion_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e","kind"], [0]);
    if (_args.length <= 2) $.kind = "supply";
    try {
      if (R.bool(R.eq($.kind, "relic", true))) {
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_relic(R.at($.e, "floor"), R.at($.e, "round")));
      } else {
        $.pool = R.record();
        if (R.bool(c.f.is_array($.kind))) {
          const _loop4Source = c.f.elevator_catalog();
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.id = _loop4Key;
            $.spec = R.copy(_loop4Source[_loop4Key]);
            if (R.bool((R.bool(!R.bool(R.at($.spec, "unique"))) && R.bool(c.f.in_array(R.at($.spec, "pool"), $.kind, true))))) {
              R.child(R.slot($, "pool")).value = R.copy(c.f.elevator_item($.id, R.at($.e, "round")));
            }
          }
        } else {
          $.pool = R.copy(c.f.elevator_reward_pool(R.at($.e, "floor"), $.e));
        }
        c.f.elevator_give(R.slot($, "p"), c.f.rr_pick($.pool));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_intrusion_finish", function rule_elevator_intrusion_finish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at","won"], [0,1]);
    if (_args.length <= 3) $.won = true;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.event = R.copy(R.at($.e, "event"));
      if (R.bool(!R.bool($.event))) {
        return null;
      }
      $.battle = !R.bool(!R.bool(R.lookup($.event, "npcs")));
      if (R.bool($.battle)) {
        const _loop5Source = R.at($.event, "npcs");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.id = R.copy(_loop5Source[_loop5Key]);
          $.db.query((R.str((R.str(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid=")) + R.str(R.int($.id)))) + R.str(" AND type=97")));
        }
        const _loop6Source = $.players;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          R.alias(R.slot($, "p"), R.slot(_loop6Source, _loop6Key));
          if (R.bool((R.bool(c.f.elevator_active($.p)) && R.bool((R.lookup(R.lookup($.event, "participants", true), R.at($.p, "pid")) != null))))) {
            R.child(R.slot($, "p"), "action").value = "";
            R.child(R.slot($, "p"), "bid").value = 0;
            if (R.bool($.won)) {
              $.loot = R.record();
              const _loop7Source = c.f.elevator_catalog();
              _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                c.tick();
                $.key = _loop7Key;
                $.spec = R.copy(_loop7Source[_loop7Key]);
                if (R.bool((R.bool(R.eq(R.at($.spec, "pool"), 8, true)) && R.bool(!R.bool(R.at($.spec, "unique")))))) {
                  R.child(R.slot($, "loot")).value = R.copy($.key);
                }
              }
              _loop8: for (($.i = 0), ($.n = R.copy(c.f.mt_rand(1, 2))); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                c.f.elevator_give(R.slot($, "p"), c.f.elevator_item(c.f.rr_pick($.loot), R.at($.e, "round")));
              }
              R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"), "buff_until").value = R.add($.at, 30);
            } else {
              R.child(R.slot($, "p"), "hp").value = R.copy(c.f.max(1, (R.num(R.at($.p, "hp")) - R.num(R.int(c.f.ceil((R.num(R.at($.p, "mhp")) * R.num(.3))))))));
              c.f.elevator_personal(R.slot($, "p"), "⟪008165⟫");
            }
          }
        }
        R.remove($, "p");
        R.child(R.slot($, "e"), "last_event_stop").value = R.copy(R.at($.e, "stops"));
        R.child(R.slot($, "e"), "last_event_time").value = R.copy($.at);
      }
      R.child(R.slot($, "e"), "event").value = null;
      c.f.elevator_notice(R.slot($, "e"), (R.bool($.won) ? "⟪008166⟫" : "⟪008167⟫"), $.at);
      c.f.elevator_open(R.slot($, "e"), R.slot($, "players"), $.at);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_intrusion_spawn", function rule_elevator_intrusion_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","at","count"], [0]);
    try {
      _loop9: for (($.i = 0); R.bool(((R.cmp($.i, $.count) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.npc = R.copy(c.f.rr_generate_npc(c.f.max(1, (R.num(c.f.elevator_rank(R.at($.e, "floor"))) - R.num(1))), (R.bool((R.cmp(R.at($.e, "floor"), 0) < 0)) ? 25 : 0), 0, 10));
        R.child(R.slot($, "npc"), "type").value = 97;
        R.child(R.slot($, "npc"), "name").value = (R.str((R.str((R.bool(R.eq(R.at(R.at($.e, "event"), "type"), "rule", true)) ? "⟪008168⟫" : "⟪008169⟫")) + R.str("·"))) + R.str(R.add($.i, 1)));
        R.child(R.slot($, "npc"), "pls").value = 9000;
        R.child(R.slot($, "npc"), "pgroup").value = 250;
        R.child(R.child(R.child(R.slot($, "npc"), "clbpara"), "elevator_npc"), "event").value = R.copy(R.at(R.at($.e, "event"), "id"));
        _loop10: for (($.s = 1); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          c.f.elevator_set_slot(R.slot($, "npc"), $.s);
        }
        R.child(R.child(R.child(R.slot($, "e"), "event"), "npcs")).value = R.copy(c.f.elevator_insert_npc($.npc, $.at));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_intrusion_tick", function rule_elevator_intrusion_tick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","players","at"], [0,1]);
    try {
      R.alias(R.slot($, "v"), R.child(R.slot($, "e"), "event"));
      if (R.bool(!R.bool($.v))) {
        return null;
      }
      if (R.bool(R.eq(R.at($.v, "stage"), "announce", true))) {
        R.child(R.slot($, "v"), "stage").value = "resolve";
        R.child(R.slot($, "v"), "deadline").value = R.add($.at, 30);
        if (R.bool(R.eq(R.at($.v, "type"), "echo", true))) {
          c.f.elevator_intrusion_spawn(R.slot($, "e"), $.at, c.f.mt_rand(2, 3));
          R.child(R.slot($, "v"), "deadline").value = R.add($.at, c.f.elevator_config("event_limit"));
          return null;
        }
        if (R.bool(R.eq(R.at($.v, "type"), "rule", true))) {
          $.paid = false;
          const _loop11Source = R.at($.v, "participants");
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.id = _loop11Key;
            $.choice = R.copy(_loop11Source[_loop11Key]);
            if (R.bool((R.bool(!R.bool((R.lookup($.players, $.id) != null))) || R.bool(!R.bool(c.f.elevator_active(R.at($.players, $.id))))))) {
              continue _loop11;
            }
            if (R.bool(R.eq($.choice, "volunteer", true))) {
              c.f.elevator_entrance(R.child(R.slot($, "players"), $.id), R.at($.e, "floor"), $.at, false);
              R.child(R.child(R.child(R.child(R.slot($, "players"), $.id), "clbpara"), "elevator"), "no_protection_until").value = R.add($.at, 60);
              c.f.elevator_personal(R.child(R.slot($, "players"), $.id), "⟪008170⟫");
              $.paid = true;
              break _loop11;
            }
            if (R.bool(R.eq($.choice, "offer", true))) {
              _loop12: for (($.s = 0); R.bool(((R.cmp($.s, 6) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
                c.tick();
                $.item = R.copy(c.f.elevator_slot(R.at($.players, $.id), $.s));
                $.key = R.copy((R.lookup(R.lookup($.item, "itmpara", true), "elevator_item", true) ?? 0));
                $.catalog = R.copy(c.f.elevator_catalog());
                if (R.bool((R.bool((R.bool($.key) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.catalog, $.key, true), "unique")))))) && R.bool(!R.bool(!R.bool(R.lookup($.item, "itms"))))))) {
                  c.f.elevator_consume(R.child(R.slot($, "players"), $.id), $.s);
                  c.f.elevator_personal(R.child(R.slot($, "players"), $.id), (R.str((R.str("⟪008171⟫") + R.str(R.at($.item, "itm")))) + R.str("⟪008172⟫")));
                  $.paid = true;
                  break _loop11;
                }
              }
            }
          }
          if (R.bool($.paid)) {
            c.f.elevator_intrusion_finish(R.slot($, "e"), R.slot($, "players"), $.at, true);
            return null;
          }
          const _loop13Source = R.at($.v, "participants");
          _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
            c.tick();
            $.id = _loop13Key;
            $.choice = R.copy(_loop13Source[_loop13Key]);
            if (R.bool((R.bool((R.lookup($.players, $.id) != null)) && R.bool(c.f.elevator_active(R.at($.players, $.id)))))) {
              c.f.elevator_personal(R.child(R.slot($, "players"), $.id), "⟪008173⟫");
            }
          }
          c.f.elevator_intrusion_spawn(R.slot($, "e"), $.at, 1);
          R.child(R.child(R.slot($, "e"), "event"), "deadline").value = R.add($.at, c.f.elevator_config("event_limit"));
          return null;
        }
        if (R.bool(R.eq(R.at($.v, "type"), "passenger", true))) {
          $.hint = R.copy(c.f.elevator_next_hint($.e));
          const _loop14Source = R.at($.v, "participants");
          _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
            c.tick();
            $.id = _loop14Key;
            $.choice = R.copy(_loop14Source[_loop14Key]);
            if (R.bool((R.lookup($.players, $.id) != null))) {
              c.f.elevator_personal(R.child(R.slot($, "players"), $.id), (R.str("⟪008174⟫") + R.str($.hint)));
            }
          }
        }
        return null;
      }
      if (R.bool(R.at($.v, "npcs"))) {
        c.f.elevator_intrusion_finish(R.slot($, "e"), R.slot($, "players"), $.at, false);
        return null;
      }
      $.success = true;
      const _loop15Source = R.at($.v, "participants");
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.id = _loop15Key;
        $.choice = R.copy(_loop15Source[_loop15Key]);
        if (R.bool((R.bool(!R.bool((R.lookup($.players, $.id) != null))) || R.bool(!R.bool(c.f.elevator_active(R.at($.players, $.id))))))) {
          continue _loop15;
        }
        R.alias(R.slot($, "p"), R.child(R.slot($, "players"), $.id));
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
        if (R.bool(R.eq(R.at($.v, "type"), "watcher", true))) {
          if (R.bool(R.eq($.choice, "look", true))) {
            if (R.bool((R.cmp(c.f.mt_rand(1, 100), 30) <= 0))) {
              c.f.elevator_personal(R.slot($, "p"), (R.str("⟪008175⟫") + R.str(c.f.elevator_next_hint($.e))));
            } else {
              c.f.elevator_personal(R.slot($, "p"), "⟪008176⟫");
            }
          } else if (R.bool(R.eq($.choice, "touch", true))) {
            R.child(R.slot($, "s"), "blind_until").value = R.add($.at, 30);
            if (R.bool((R.cmp(c.f.mt_rand(1, 100), 10) <= 0))) {
              c.f.elevator_intrusion_reward(R.slot($, "p"), $.e);
              c.f.elevator_personal(R.slot($, "p"), "⟪008177⟫");
            } else {
              c.f.elevator_personal(R.slot($, "p"), "⟪008178⟫");
            }
          } else if (R.bool(R.eq($.choice, "away", true))) {
            c.f.elevator_personal(R.slot($, "p"), "⟪008179⟫");
          } else {
            c.f.elevator_personal(R.slot($, "p"), "⟪008180⟫");
          }
        } else if (R.bool(R.eq(R.at($.v, "type"), "fans", true))) {
          if (R.bool(R.eq($.choice, "pose", true))) {
            c.f.elevator_intrusion_reward(R.slot($, "p"), $.e);
            R.child(R.slot($, "s"), "buff_until").value = R.add($.at, 30);
            c.f.elevator_personal(R.slot($, "p"), "⟪008181⟫");
          } else {
            R.child(R.slot($, "e"), "slow_buttons").value = 2;
            c.f.elevator_personal(R.slot($, "p"), "⟪008182⟫");
          }
        } else if (R.bool(R.eq(R.at($.v, "type"), "fragment", true))) {
          if (R.bool((R.cmp(R.at($.v, "actions"), c.f.max(3, (R.num(c.f.count(R.at($.v, "participants"))) * R.num(2)))) >= 0))) {
            _loop16: for (($.i = 0), ($.n = R.copy(c.f.mt_rand(1, 2))); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              c.f.elevator_intrusion_reward(R.slot($, "p"), $.e, R.list([5, 6]));
            }
            c.f.elevator_personal(R.slot($, "p"), "⟪008183⟫");
          } else {
            R.child(R.slot($, "s"), "stun_until").value = R.add($.at, 5);
            $.success = false;
            c.f.elevator_personal(R.slot($, "p"), "⟪008184⟫");
          }
        } else if (R.bool(R.eq(R.at($.v, "type"), "overflow", true))) {
          if (R.bool((R.bool(R.eq($.choice, "take", true)) || R.bool(R.eq($.choice, "expel", true))))) {
            c.f.elevator_intrusion_reward(R.slot($, "p"), $.e, R.list([8]));
            if (R.bool((R.bool(R.eq($.choice, "expel", true)) && R.bool((R.cmp(c.f.mt_rand(1, 100), 40) <= 0))))) {
              c.f.elevator_intrusion_reward(R.slot($, "p"), $.e, R.list([8]));
              c.f.elevator_personal(R.slot($, "p"), "⟪008185⟫");
            } else {
              c.f.elevator_personal(R.slot($, "p"), (R.bool(R.eq($.choice, "expel", true)) ? "⟪008186⟫" : "⟪008187⟫"));
            }
          } else {
            R.child(R.slot($, "e"), "pollution").value = 6;
            c.f.elevator_personal(R.slot($, "p"), "⟪008188⟫");
          }
        } else if (R.bool(R.eq(R.at($.v, "type"), "passenger", true))) {
          c.f.elevator_personal(R.slot($, "p"), (R.bool(R.eq($.choice, "listen", true)) ? "⟪008189⟫" : "⟪008190⟫"));
        }
        R.remove($, "p");
        R.remove($, "s");
      }
      if (R.bool((R.bool(!R.bool(R.at($.v, "participants"))) && R.bool(R.eq(R.at($.v, "type"), "overflow", true))))) {
        R.child(R.slot($, "e"), "pollution").value = 6;
      }
      c.f.elevator_intrusion_finish(R.slot($, "e"), R.slot($, "players"), $.at, $.success);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_intrusion_choice", function rule_elevator_intrusion_choice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","choice","id","at"], [0,1]);
    try {
      R.alias(R.slot($, "v"), R.child(R.slot($, "e"), "event"));
      $.pid = R.copy(R.at($.p, "pid"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.v)) || R.bool(!R.eq(R.at($.v, "id"), $.id, true)))) || R.bool(!R.bool((R.lookup(R.lookup($.v, "participants", true), $.pid) != null))))) || R.bool(!R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in")))))) {
        throw c.create("RuntimeException", ["⟪008191⟫"]);
      }
      $.allowed = R.dict([
        "echo", R.record(),
        "watcher", R.list(["look", "away", "touch"]),
        "rule", R.list(["volunteer", "offer", "refuse"]),
        "fans", R.list(["pose", "refuse"]),
        "fragment", R.list(["hit"]),
        "overflow", R.list(["take", "expel", "ignore"]),
        "passenger", R.list(["listen"])
      ]);
      if (R.bool(!R.bool(c.f.in_array($.choice, R.at($.allowed, R.at($.v, "type")), true)))) {
        throw c.create("RuntimeException", ["⟪008192⟫"]);
      }
      if (R.bool(R.eq($.choice, "hit", true))) {
        if (R.bool(!R.eq(R.at($.v, "stage"), "resolve", true))) {
          throw c.create("RuntimeException", ["⟪008193⟫"]);
        }
        if (R.bool((R.cmp((R.lookup(R.lookup($.v, "next_action", true), $.pid, true) ?? 0), $.at) > 0))) {
          throw c.create("RuntimeException", ["⟪008194⟫"]);
        }
        R.increment(R.child(R.slot($, "v"), "actions"), 1, true);
        R.child(R.child(R.slot($, "v"), "next_action"), $.pid).value = R.add($.at, 1);
        $.need = R.copy(c.f.max(3, (R.num(c.f.count(R.at($.v, "participants"))) * R.num(2))));
        c.f.elevator_personal(R.slot($, "p"), (R.str((R.str((R.str((R.str("⟪008195⟫") + R.str(R.at($.v, "actions")))) + R.str(" / "))) + R.str($.need))) + R.str("）。")));
        if (R.bool((R.cmp(R.at($.v, "actions"), $.need) >= 0))) {
          R.child(R.slot($, "v"), "deadline").value = R.copy($.at);
        }
      } else {
        R.child(R.child(R.slot($, "v"), "participants"), $.pid).value = R.copy($.choice);
        $.notes = c.table("ELEVATOR/extra/elevator.events","notes");
        $.note = R.copy((R.lookup($.notes, (R.str((R.str(R.at($.v, "type")) + R.str(":"))) + R.str($.choice)), true) ?? ""));
        if (R.bool(!R.eq($.note, "", true))) {
          c.f.elevator_personal(R.slot($, "p"), $.note);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_next_hint", function rule_elevator_next_hint(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e"]);
    $.next = R.add(R.at($.e, "floor"), ((_v) => R.bool(_v) ? _v : 1)(R.at($.e, "dir")));
    if (R.bool(R.eq($.next, 0, true))) {
      $.next = R.copy(((_v) => R.bool(_v) ? _v : 1)(R.at($.e, "dir")));
    }
    if (R.bool(R.eq($.next, (-R.num(8)), true))) {
      return "⟪008208⟫";
    }
    $.plan = R.copy((R.lookup(R.lookup($.e, "plan", true), $.next, true) ?? R.record()));
    $.maps = R.copy(c.f.elevator_maps());
    if (R.bool(!R.bool(R.lookup($.plan, "tpls")))) {
      return "⟪008209⟫";
    }
    $.names = R.record();
    const _loop17Source = R.at($.plan, "tpls");
    _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
      c.tick();
      $.tpl = R.copy(_loop17Source[_loop17Key]);
      R.child(R.slot($, "names")).value = R.copy(R.at(R.at($.maps, $.tpl), "name"));
    }
    return (R.str((R.str((R.str((R.str((R.str(c.f.elevator_floor_label($.next)) + R.str("："))) + R.str(c.f.implode("、", $.names)))) + R.str("⟪008210⟫ "))) + R.str(c.f.elevator_rank($.next)))) + R.str("。"));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
