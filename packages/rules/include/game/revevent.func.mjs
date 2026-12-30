// BUFFALO · include/game/revevent.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("update_charge_values", function rule_update_charge_values(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(!R.bool((R.lookup($.clbpara, "charge1") != null)))) {
        R.child(R.slot($, "clbpara"), "charge1").value = 0;
      }
      if (R.bool((R.cmp(R.at($.clbpara, "charge1"), 101) < 0))) {
        $.increase = R.copy(c.f.min(4, c.f.max(1, c.f.ceil(R.arithmetic(R.at($.clbpara, "randver1"), "/", 32)))));
        R.child(R.slot($, "clbpara"), "charge1").value = R.copy(c.f.min(101, R.add(R.at($.clbpara, "charge1"), $.increase)));
      }
      if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
        if (R.bool(c.f.is_string($.clbpara))) {
          $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
        }
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          $.clbpara = R.record();
        }
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "charge2") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at($.clbpara, "charge2"))))))) {
        R.child(R.slot($, "clbpara"), "charge2").value = 0;
      }
      $.increase = R.copy(c.f.min(100, c.f.max(1, c.f.ceil(R.arithmetic(R.at($.clbpara, "randver2"), "/", 3)))));
      R.modify(R.child(R.slot($, "clbpara"), "charge2"), "+", $.increase);
      if (R.bool(!R.bool((R.lookup($.clbpara, "charge3") != null)))) {
        R.child(R.slot($, "clbpara"), "charge3").value = 0;
      }
      $.direction = R.copy((R.bool(R.eq(c.f.rand(0, 1), 1)) ? 1 : (-R.num(1))));
      $.change = (R.num(c.f.rand(1, 3)) * R.num($.direction));
      R.child(R.slot($, "clbpara"), "charge3").value = R.copy(c.f.max((-R.num(128)), c.f.min(128, R.add(R.at($.clbpara, "charge3"), $.change))));
      if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "charge4") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at($.clbpara, "charge4"))))))) {
        R.child(R.slot($, "clbpara"), "charge4").value = 0;
      }
      $.direction = R.copy((R.bool(R.eq(c.f.rand(0, 1), 1)) ? 1 : (-R.num(1))));
      $.change = (R.num(c.f.rand(1, 10)) * R.num($.direction));
      R.modify(R.child(R.slot($, "clbpara"), "charge4"), "+", $.change);
      return null;
    } finally { R.release($); }
  });
  c.declare("get_charge_value", function rule_get_charge_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","charge_key"]);
    if (_args.length <= 1) $.charge_key = "";
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      $.clbpara = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.bool($.charge_key))) {
        $.result = R.record();
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 4) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.key = (R.str("charge") + R.str($.i));
          R.child(R.slot($, "result"), $.key).value = R.copy((R.bool((R.lookup($.clbpara, $.key) != null)) ? R.at($.clbpara, $.key) : 0));
        }
        return $.result;
      }
      return (R.bool((R.lookup($.clbpara, $.charge_key) != null)) ? R.at($.clbpara, $.charge_key) : 0);
      return null;
    } finally { R.release($); }
  });
  c.declare("set_charge_value", function rule_set_charge_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","charge_key","value"], [0]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(!R.bool(c.f.in_array($.charge_key, R.list(["charge1", "charge2", "charge3", "charge4"]))))) {
        return false;
      }
      const _loop2Test = $.charge_key;
      _loop2: switch (true) {
        case R.eq(_loop2Test, "charge1"): {
          R.child(R.slot($, "clbpara"), $.charge_key).value = R.copy(c.f.min(101, $.value));
          break _loop2;
        }
        case R.eq(_loop2Test, "charge3"): {
          R.child(R.slot($, "clbpara"), $.charge_key).value = R.copy(c.f.max((-R.num(128)), c.f.min(128, $.value)));
          break _loop2;
        }
        default: {
          R.child(R.slot($, "clbpara"), $.charge_key).value = R.copy($.value);
          break _loop2;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("process_charge_events", function rule_process_charge_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      c.f.update_charge_values(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
