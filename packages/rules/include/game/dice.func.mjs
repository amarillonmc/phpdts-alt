// BUFFALO · include/game/dice.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("diceroll", function rule_diceroll(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dice"]);
    try {
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nikstatusa"), R.slot(c.globals, "nikstatusa"));
      R.alias(R.slot($, "nikstatuse"), R.slot(c.globals, "nikstatuse"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      if (R.bool(c.f.version_compare(c.constant("PHP_VERSION"), "7.0.0", "<"))) {
        $.result = R.copy(c.f.rand(0, $.dice));
      } else {
        $.result = R.copy(c.f.random_int(0, $.dice));
      }
      if (R.bool(R.eq($.nikstatusa, 1))) {
        $.result = R.copy($.dice);
        $.nikstatusa = R.copy(($.nikstatuse = 0));
      } else if (R.bool(R.eq($.nikstatusa, 2))) {
        $.result = R.copy(c.f.round(R.arithmetic($.dice, "/", 2)));
        $.nikstatusa = R.copy(($.nikstatuse = 0));
      } else if (R.bool(R.eq($.nikstatusa, 3))) {
        $.result = 1;
        $.nikstatusa = R.copy(($.nikstatuse = 0));
      } else if (R.bool((R.bool(R.eq($.nikstatusa, 4)) || R.bool((R.bool(c.f.is_array($.clbpara)) && R.bool((R.lookup($.clbpara, "tl_allin_val") != null))))))) {
        $.allin_val = R.copy((R.bool((R.bool(c.f.is_array($.clbpara)) && R.bool((R.lookup($.clbpara, "tl_allin_val") != null)))) ? c.f.intval(R.at($.clbpara, "tl_allin_val")) : c.f.intval($.nikstatuse)));
        $.result = R.copy(c.f.min($.dice, c.f.max(0, $.allin_val)));
        $.nikstatusa = R.copy(($.nikstatuse = 0));
        if (R.bool(c.f.is_array($.clbpara))) {
          R.remove($.clbpara, "tl_allin_val");
        }
      }
      if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
        if (R.bool((R.cmp(R.add(R.add(R.add($.mhp, $.msp), $.att), $.def), 1333) < 0))) {
          $.rollRandomizer = R.copy(c.f.rand(1, 3));
        } else {
          $.rollRandomizer = R.copy(c.f.rand((-R.num(2)), 3));
        }
        if (R.bool((R.cmp(R.add(R.add(R.add(R.add(R.add($.wc, $.wd), $.wf), $.wp), $.wk), $.wg), 2088) < 0))) {
          $.rollRandomizer2 = R.copy(c.f.rand(1, 4));
        } else {
          $.rollRandomizer2 = R.copy(c.f.rand((-R.num(2)), 2));
        }
        R.modify(R.slot($, "mhp"), "+", $.rollRandomizer);
        if (R.bool((R.cmp($.mhp, 1) < 0))) {
          $.mhp = 1;
        }
        R.modify(R.slot($, "msp"), "+", $.rollRandomizer);
        if (R.bool((R.cmp($.msp, 1) < 0))) {
          $.msp = 1;
        }
        R.modify(R.slot($, "att"), "+", $.rollRandomizer);
        R.modify(R.slot($, "def"), "+", $.rollRandomizer);
        R.modify(R.slot($, "wc"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "wd"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "wp"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "wk"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "wf"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "wg"), "+", $.rollRandomizer2);
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019774⟫<br>");
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          if (R.bool(c.f.is_string($.clbpara))) {
            $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
          }
          if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
            $.clbpara = R.record();
          }
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "traitorRoll") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at($.clbpara, "traitorRoll"))))))) {
          R.child(R.slot($, "clbpara"), "traitorRoll").value = 0;
        }
        R.modify(R.child(R.slot($, "clbpara"), "traitorRoll"), "+", 1);
      }
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal")) && R.bool((R.cmp(R.at($.clbpara, "traitorRoll"), 0) > 0)))) && R.bool(!R.eq($.club, 24))))) {
        R.modify(R.slot($, "mhp"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(2)));
        if (R.bool((R.cmp($.mhp, 1) < 0))) {
          $.mhp = 1;
        }
        R.modify(R.slot($, "msp"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(2)));
        if (R.bool((R.cmp($.msp, 1) < 0))) {
          $.msp = 1;
        }
        R.modify(R.slot($, "att"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(2)));
        R.modify(R.slot($, "def"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(2)));
        R.modify(R.slot($, "wc"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        R.modify(R.slot($, "wd"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        R.modify(R.slot($, "wp"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        R.modify(R.slot($, "wk"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        R.modify(R.slot($, "wf"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        R.modify(R.slot($, "wg"), "-", (R.num(R.at($.clbpara, "traitorRoll")) * R.num(3)));
        $.power = (R.num(R.at($.clbpara, "traitorRoll")) * R.num(26));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪019775⟫<br>⟪019776⟫<span class=\"yellow\">" + R.str($.power) + "</span>⟪019777⟫<br>"));
        R.child(R.slot($, "clbpara"), "traitorRoll").value = 0;
      }
      if (R.bool((R.bool(R.eq($.nick, 69)) || R.bool(R.eq($.nick, 70))))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪019778⟫</span><span class=\"red\">" + R.str($.result) + "</span>＼<span class=\"yellow\">" + R.str($.dice) + "</span>⟪025704⟫<br>"));
      }
      if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
        if (R.bool(c.f.is_string($.clbpara))) {
          $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
        }
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          $.clbpara = R.record();
        }
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "diceRolled") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at($.clbpara, "diceRolled"))))))) {
        R.child(R.slot($, "clbpara"), "diceRolled").value = 0;
      }
      R.modify(R.child(R.slot($, "clbpara"), "diceRolled"), "+", 1);
      return $.result;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include("./include/common.inc.php", $, true, true);
  return 1;
}
