import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.config.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_config", function rule_elevator_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    if (_args.length <= 0) $.key = "";
    $.cfg = c.table("ELEVATOR/extra/elevator.config","cfg");
    $.zero = c.table("ELEVATOR/extra/elevator.config","zero");
    const _loop1Source = $.cfg;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.name = _loop1Key;
      $.value = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.lookup(c.globals, (R.str("elevator_") + R.str($.name))) != null))) {
        R.child(R.slot($, "cfg"), $.name).value = R.copy(c.f.max((R.bool(c.f.in_array($.name, $.zero, true)) ? 0 : 1), R.int(R.at(c.globals, (R.str("elevator_") + R.str($.name))))));
      }
    }
    return (R.bool(R.eq($.key, "", true)) ? $.cfg : R.at($.cfg, $.key));
    return null;
  });
  c.declare("elevator_armory_codes", function rule_elevator_armory_codes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return (R.lookup(c.globals, "elevator_armory_codes", true) ?? R.list(["light", "home", "listen", "memory", "silver", "promise"]));
    return null;
  });
  c.declare("elevator_pls", function rule_elevator_pls(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor","index"]);
    if (_args.length <= 1) $.index = 0;
    return R.add(R.add(10000, (R.num(R.add((R.num(c.f.abs(R.int($.floor))) * R.num(2)), (R.bool((R.cmp($.floor, 0) < 0)) ? 1 : 0))) * R.num(16))), R.int($.index));
    return null;
  });
  c.declare("elevator_floor_label", function rule_elevator_floor_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    if (R.bool(R.eq($.floor, (-R.num(8)), true))) {
      return "⟪007857⟫";
    }
    return event("elFloor",{level:($.floor>0?"+":"−")+Math.abs($.floor)})+($.floor===7?" ⟪007859⟫":$.floor===-7?" ⟪007860⟫":"");
    return null;
  });
  c.declare("elevator_budget", function rule_elevator_budget(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    return c.f.max(c.f.elevator_config("budget_min"), (R.num(c.f.elevator_config("budget_base")) - R.num((R.num(c.f.max(0, (R.num(c.f.abs($.floor)) - R.num(1)))) * R.num(8)))));
    return null;
  });
  c.declare("elevator_rank", function rule_elevator_rank(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["floor"]);
    return R.int(c.f.ceil((R.num(c.f.min((R.bool((R.cmp($.floor, 7) > 0)) ? 7 : c.f.abs($.floor)), 100000)) * R.num(1.5))));
    return null;
  });
  c.declare("elevator_cipher", function rule_elevator_cipher(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["text"]);
    return c.f.strtr(c.f.strtolower($.text), c.f.array_combine(c.f.preg_split("//u", "abcdefghijklmnopqrstuvwxyzéèœ", (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY")), c.f.preg_split("//u", "ΑΗΛРΨΩΜДВΞЁЙПХЖЫКТЦЩИЛОФΔΘЮЪЭ", (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY"))));
    return null;
  });
  c.declare("elevator_questions", function rule_elevator_questions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([
      R.list([
        "Where did these children come from?",
        R.list(["Creatures born in this dream.", "Words left behind, lamps lit with care.", "Relics of an old laboratory.", "Discarded pieces of data."]),
        1,
        "Every child was once a sentence. Someone left it here, and it learned to shine. Though not every drifting shadow shaped like a flame is truly a fire — some are wandering guests who came with shells of their own."
      ]),
      R.list([
        "What kind of person left the children here?",
        R.list(["Someone afraid of the dark.", "Someone who wanted to open the box.", "A stranger who passed by.", "A dream dreamed by the box."]),
        1,
        "He never finished saying everything. But he wrote down the words that mattered."
      ]),
      R.list([
        "What was the silver box to that person?",
        R.list(["A prison.", "A box that gives back what you put inside.", "A bottomless well.", "A mirror with no reflection."]),
        1,
        "What he put inside was the gentlest part of himself."
      ])
    ]);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
