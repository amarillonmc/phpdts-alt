// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.actions.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_action", function rule_elevator_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["e","p","command","a","at"], [0,1]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool((R.bool(!R.bool(c.f.elevator_active($.p))) || R.bool(R.eq(R.at($.e, "state"), "ended", true))))) {
        throw c.create("RuntimeException", ["⟪007833⟫"]);
      }
      if (R.bool((R.bool((R.cmp((R.lookup($.s, "stun_until", true) ?? 0), $.at) > 0)) && R.bool(!R.eq($.command, "elevator_panel", true))))) {
        throw c.create("RuntimeException", ["⟪007834⟫"]);
      }
      $.floor = R.copy((R.bool(R.at($.s, "in")) ? R.at($.e, "floor") : R.at($.s, "floor")));
      $.arg = R.copy((R.bool((R.lookup($.a, "value") != null)) ? R.str(R.at($.a, "value")) : ""));
      $.slot = R.int((R.lookup($.a, "slot", true) ?? (-R.num(1))));
      $.token = R.str((R.lookup($.a, "token", true) ?? ""));
      if (R.bool(R.eq($.command, "elevator_panel", true))) {
        R.remove($.s, "view");
        return null;
      }
      if (R.bool(R.eq($.command, "elevator_call", true))) {
        if (R.bool((R.bool(R.at($.s, "in")) || R.bool(!R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls(R.at($.s, "floor")), true))))) {
          throw c.create("RuntimeException", ["⟪007835⟫"]);
        }
        if (R.bool(!R.bool(c.f.elevator_request(R.slot($, "e"), $.floor, "call", R.at($.p, "pid"), $.at)))) {
          throw c.create("RuntimeException", ["⟪007836⟫"]);
        }
        R.child(R.slot($, "s"), "board_req").value = R.dict(["ts", R.copy($.at)]);
        R.child(R.slot($, "s"), "protected").value = (R.cmp((R.lookup($.s, "no_protection_until", true) ?? 0), $.at) <= 0);
        R.child(R.slot($, "s"), "budget_start").value = R.copy($.at);
        if (R.bool(R.eq(R.at($.e, "state"), "doors", true))) {
          c.f.elevator_board(R.slot($, "p"), $.e, $.at);
        }
      } else if (R.bool(R.eq($.command, "elevator_board", true))) {
        if (R.bool(!R.bool(c.f.elevator_board(R.slot($, "p"), $.e, $.at)))) {
          throw c.create("RuntimeException", ["⟪007837⟫"]);
        }
      } else if (R.bool(R.eq($.command, "elevator_leave", true))) {
        if (R.bool((R.bool(!R.bool(R.at($.s, "in"))) || R.bool(!R.eq(R.at($.e, "state"), "doors", true))))) {
          throw c.create("RuntimeException", ["⟪007838⟫"]);
        }
        c.f.elevator_trade_cancel(R.slot($, "p"));
        c.f.elevator_entrance(R.slot($, "p"), R.at($.e, "floor"), $.at, false);
      } else if (R.bool(R.eq($.command, "elevator_target", true))) {
        if (R.bool((R.bool(!R.bool(R.at($.s, "in"))) || R.bool(!R.bool(c.f.preg_match("/^-?[1-9][0-9]{0,5}$/", $.arg)))))) {
          throw c.create("RuntimeException", ["⟪007839⟫"]);
        }
        $.dest = R.int($.arg);
        if (R.bool((R.bool(R.eq(R.at($.e, "phase"), "endless", true)) && R.bool((R.bool((R.bool(R.eq(R.at($.e, "endless_dir"), 1, true)) && R.bool((R.cmp($.dest, (-R.num(8))) < 0)))) || R.bool((R.bool(R.eq(R.at($.e, "endless_dir"), (-R.num(1)), true)) && R.bool((R.cmp($.dest, 7) > 0))))))))) {
          throw c.create("RuntimeException", ["⟪007840⟫"]);
        }
        if (R.bool(!R.bool(c.f.elevator_request(R.slot($, "e"), $.dest, "cabin", R.at($.p, "pid"), $.at)))) {
          throw c.create("RuntimeException", ["⟪007841⟫"]);
        }
      } else if (R.bool(R.eq($.command, "elevator_escape", true))) {
        if (R.bool(R.eq(R.at($.e, "phase"), "endless", true))) {
          throw c.create("RuntimeException", ["⟪007842⟫"]);
        }
        if (R.bool((R.bool((R.bool(R.eq(R.at($.e, "state"), "hold", true)) || R.bool((R.bool(!R.bool(R.at($.s, "in"))) && R.bool(!R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls($.floor), true)))))) || R.bool(!R.bool(c.f.in_array($.floor, R.list([3, 5, 7, (-R.num(3)), (-R.num(5)), (-R.num(7)), (-R.num(8))]), true)))))) {
          throw c.create("RuntimeException", ["⟪007843⟫"]);
        }
        if (R.bool((R.bool(R.at($.s, "in")) && R.bool(R.eq(R.at($.e, "state"), "travel", true))))) {
          throw c.create("RuntimeException", ["⟪007844⟫"]);
        }
        if (R.bool((R.bool(R.eq($.floor, (-R.num(8)), true)) && R.bool((R.cmp((R.lookup($.s, "riddle_step", true) ?? 0), 3) < 0))))) {
          throw c.create("RuntimeException", ["⟪007845⟫"]);
        }
        $.copy = R.copy(c.f.elevator_escape_copy($.floor, !R.bool(!R.bool(R.lookup($.s, "perfect_riddle")))));
        c.f.elevator_trade_cancel(R.slot($, "p"));
        c.f.elevator_settle_player(R.slot($, "p"), "escape", $.at, $.e, R.at($.copy, "log"));
      } else if (R.bool(R.eq($.command, "elevator_vote", true))) {
        if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.arg, R.list(["1", "-1"]), true))) || R.bool(!R.eq(R.at($.e, "phase"), "finite", true)))) || R.bool(R.eq(R.at($.e, "state"), "hold", true))))) {
          throw c.create("RuntimeException", ["⟪007846⟫"]);
        }
        if (R.bool(!R.bool(R.at($.e, "endless_vote")))) {
          if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.floor, R.list([7, (-R.num(7)), (-R.num(8))]), true))) || R.bool((R.bool(!R.bool(R.at($.s, "in"))) && R.bool(!R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls($.floor), true)))))) || R.bool(R.eq(R.at($.e, "state"), "travel", true))))) {
            throw c.create("RuntimeException", ["⟪007847⟫"]);
          }
          if (R.bool((R.bool(R.eq($.floor, (-R.num(8)), true)) && R.bool((R.cmp((R.lookup($.s, "riddle_step", true) ?? 0), 3) < 0))))) {
            throw c.create("RuntimeException", ["⟪007848⟫"]);
          }
          R.child(R.slot($, "e"), "endless_vote").value = R.dict([
            "deadline", R.add($.at, c.f.elevator_config("vote_window")),
            "opts", R.record(),
            "dir", R.copy((R.bool((R.cmp($.floor, 0) < 0)) ? (-R.num(1)) : 1)),
            "fireseed", R.eq($.floor, (-R.num(8)), true)
          ]);
          c.f.elevator_notice(R.slot($, "e"), "⟪007849⟫", $.at);
        }
        R.child(R.child(R.child(R.slot($, "e"), "endless_vote"), "opts"), R.at($.p, "pid")).value = R.int($.arg);
        R.child(R.slot($, "s"), "endless_opt").value = R.int($.arg);
      } else if (R.bool(R.eq($.command, "elevator_quit", true))) {
        c.f.elevator_trade_cancel(R.slot($, "p"));
        c.f.elevator_settle_player(R.slot($, "p"), "quit", $.at, $.e, "⟪007850⟫");
      } else if (R.bool(R.eq($.command, "elevator_event", true))) {
        c.f.elevator_intrusion_choice(R.slot($, "e"), R.slot($, "p"), $.arg, R.str((R.lookup($.a, "event", true) ?? "")), $.at);
      } else if (R.bool(R.eq($.command, "elevator_fight", true))) {
        $.id = R.int($.arg);
        $.enemy = R.copy(c.f.fetch_playerdata_by_pid($.id));
        if (R.bool((R.bool(!R.bool($.enemy)) || R.bool(!R.bool(c.f.elevator_can_fight($.p, $.enemy)))))) {
          throw c.create("RuntimeException", ["⟪007851⟫"]);
        }
        c.f.elevator_focus(R.slot($, "p"), $.id);
      } else if (R.bool(R.eq($.command, "elevator_object", true))) {
        if (R.bool((R.bool(R.eq(R.at($.e, "state"), "hold", true)) && R.bool(R.at($.s, "in"))))) {
          throw c.create("RuntimeException", ["⟪007852⟫"]);
        }
        c.f.elevator_interact(R.slot($, "e"), R.slot($, "p"), R.int((R.lookup($.a, "object", true) ?? 0)), $.arg, R.str((R.lookup($.a, "answer", true) ?? "")), $.at);
      } else if (R.bool(R.eq($.command, "elevator_environment", true))) {
        c.f.elevator_environment(R.slot($, "e"), R.slot($, "p"), $.arg, $.at);
      } else if (R.bool(R.eq($.command, "elevator_riddle", true))) {
        c.f.elevator_fireseed(R.slot($, "e"), R.slot($, "p"), $.arg, $.at);
        c.liftChoice = {step:R.int($.s.riddle_step),letter:"ABCD"[R.int($.arg)]};
      } else if (R.bool(R.eq($.command, "elevator_recipe", true))) {
        R.child(R.slot($, "s"), "view").value = R.dict(["kind", "recipes", "key", R.int($.arg), "slot", R.copy($.slot)]);
      } else if (R.bool(R.eq($.command, "elevator_craft", true))) {
        c.f.rr_craft(R.slot($, "p"), R.int($.arg), $.slot, $.token, $.e);
      } else if (R.bool(R.eq($.command, "elevator_quest", true))) {
        c.f.elevator_quest_action(R.slot($, "p"), R.str((R.lookup($.a, "qid", true) ?? "")), $.arg, R.str((R.lookup($.a, "answer", true) ?? "")), $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_endless_skill", true))) {
        c.f.elevator_choose_endless_skill(R.slot($, "p"), /^(?:0|[1-9][0-9]*)$/.test($.arg)?R.int($.arg):-1, $.token, $.e);
      } else if (R.bool(R.eq($.command, "elevator_skill", true))) {
        c.f.elevator_skill_action(R.slot($, "p"), R.int($.arg), $.a, $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_relic", true))) {
        c.f.elevator_choose_relic(R.slot($, "p"), $.slot, R.int($.arg), $.token, $.e);
      } else if (R.bool(R.eq($.command, "elevator_buy", true))) {
        c.f.elevator_buy(R.slot($, "p"), R.int($.arg), R.str((R.lookup($.a, "stock", true) ?? "")), $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_sell", true))) {
        c.f.elevator_sell(R.slot($, "p"), $.slot, $.token, $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_shop", true))) {
        c.f.elevator_shop_talk(R.slot($, "p"), $.arg, R.slot($, "e"), $.at);
      } else if (R.bool(R.eq($.command, "elevator_store", true))) {
        c.f.elevator_store(R.slot($, "p"), $.slot, $.token, $.e);
      } else if (R.bool(R.eq($.command, "elevator_withdraw", true))) {
        c.f.elevator_withdraw(R.slot($, "p"), $.slot, $.token, $.e);
      } else if (R.bool(R.eq($.command, "elevator_offer", true))) {
        c.f.elevator_trade_offer(R.slot($, "p"), $.slot, R.int((R.lookup($.a, "target", true) ?? 0)), R.int((R.lookup($.a, "price", true) ?? 0)), $.token, $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_accept", true))) {
        c.f.elevator_trade_accept(R.slot($, "p"), R.int((R.lookup($.a, "seller", true) ?? 0)), $.arg, $.e, $.at);
      } else if (R.bool(R.eq($.command, "elevator_cancel", true))) {
        c.f.elevator_trade_cancel(R.slot($, "p"));
      } else if (R.bool(R.eq($.command, "elevator_claim", true))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, "itms0")))) || R.bool(!R.bool(R.at($.s, "pending")))))) {
          throw c.create("RuntimeException", ["⟪007853⟫"]);
        }
        $.item = R.copy(c.f.array_shift(R.child(R.slot($, "s"), "pending")));
        c.f.elevator_give(R.slot($, "p"), $.item);
      } else {
        throw c.create("RuntimeException", ["⟪007854⟫"]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_validate_request", function rule_elevator_validate_request(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      $.seq = R.copy((R.lookup(c.globals._POST, "el_seq", true) ?? ""));
      $.csrf = R.copy((R.lookup(c.globals._POST, "el_csrf", true) ?? ""));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.csrf))) || R.bool(!R.bool(c.f.hash_equals(R.at($.s, "csrf"), $.csrf))))) || R.bool(!R.bool(c.f.is_scalar($.seq))))) || R.bool(!R.eq(R.str(R.at($.s, "seq")), R.str($.seq), true))))) {
        throw c.create("RuntimeException", ["⟪007855⟫"]);
      }
      R.increment(R.child(R.slot($, "s"), "seq"), 1, true);
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_check_move", function rule_elevator_check_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","dest"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    if (R.bool((R.bool(R.at($.s, "in")) || R.bool(!R.bool(c.f.elevator_active($.p)))))) {
      return false;
    }
    $.data = R.copy(c.f.elevator_floor_read(R.at($.s, "floor")));
    return (R.bool((R.cmp($.dest, c.f.elevator_pls(R.at($.s, "floor"))) >= 0)) && R.bool((R.cmp($.dest, c.f.elevator_pls(R.at($.s, "floor"), c.f.count((R.lookup($.data, "tpls", true) ?? R.record())))) <= 0)));
    return null;
  });
  c.declare("elevator_record_exploration", function rule_elevator_record_exploration(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","at"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "elevator"));
      if (R.bool(R.at($.s, "in"))) {
        return null;
      }
      $.floor = R.copy(R.at($.s, "floor"));
      $.index = (R.num(R.int(R.at($.p, "pls"))) - R.num(c.f.elevator_pls($.floor)));
      if (R.bool((R.cmp($.index, 0) <= 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "watching")))) && R.bool(!R.eq(R.at(R.at($.s, "watching"), "pls"), R.int(R.at($.p, "pls")), true))))) {
        R.remove($.s, "watching");
      }
      R.child(R.slot($, "s"), "protected").value = false;
      R.child(R.slot($, "s"), "protect_until").value = 0;
      R.child(R.slot($, "s"), "board_req").value = null;
      R.alias(R.slot($, "progress"), R.child(R.child(R.slot($, "s"), "floors"), $.floor));
      if (R.bool(!R.bool(c.f.is_array($.progress)))) {
        $.progress = R.record();
      }
      R.child(R.child(R.slot($, "progress"), "visited"), $.index).value = true;
      if (R.bool((R.bool((R.cmp(c.f.count(R.at($.progress, "visited")), 2) >= 0)) && R.bool(!R.bool(R.lookup($.progress, "rewarded")))))) {
        R.child(R.slot($, "progress"), "rewarded").value = true;
        if (R.bool((R.cmp(c.f.abs($.floor), R.at($.s, "deepest")) > 0))) {
          R.child(R.slot($, "s"), "deepest").value = R.copy(c.f.abs($.floor));
          R.child(R.slot($, "s"), "depth_time").value = R.copy(c.f.max(0, (R.num($.at) - R.num(R.at(R.at($.gamevars, "elevator"), "start_time")))));
        }
        R.child(R.slot($, "s"), "up_depth").value = R.copy(c.f.max((R.lookup($.s, "up_depth", true) ?? 0), (R.num($.floor) - R.num(7))));
        R.child(R.slot($, "s"), "down_depth").value = R.copy(c.f.max((R.lookup($.s, "down_depth", true) ?? 0), (R.num((-R.num($.floor))) - R.num(8))));
        if (R.bool((R.bool((R.cmp($.floor, 7) > 0)) && R.bool((R.cmp($.floor, (R.lookup($.s, "reward_up", true) ?? 7)) <= 0))))) {
          return null;
        }
        if (R.bool((R.bool((R.cmp($.floor, (-R.num(8))) < 0)) && R.bool((R.cmp($.floor, (R.lookup($.s, "reward_down", true) ?? (-R.num(8)))) >= 0))))) {
          return null;
        }
        if (R.bool((R.cmp($.floor, 7) > 0))) {
          R.child(R.slot($, "s"), "reward_up").value = R.copy($.floor);
        }
        if (R.bool((R.cmp($.floor, (-R.num(8))) < 0))) {
          R.child(R.slot($, "s"), "reward_down").value = R.copy($.floor);
        }
        c.f.elevator_give(R.slot($, "p"), c.f.elevator_relic($.floor, R.at(R.at($.gamevars, "elevator"), "round")));
        c.f.elevator_personal(R.slot($, "p"), "⟪007856⟫");
      }
      c.f.elevator_trim_floor_memory(R.slot($, "s"));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
