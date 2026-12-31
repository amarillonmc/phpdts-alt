import {event} from "../../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ACBRA_2009/include/game/event.func.php · f9b507c
import * as R from "../../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("event", function rule_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      $.dice1 = R.copy(c.f.rand(0, 5));
      $.dice2 = R.copy(c.f.rand(5, 10));
      if (R.bool(R.eq($.pls, 0))) {

      } else if (R.bool(R.eq($.pls, 1))) {
        R.modify(R.slot($, "log"), ".", "⟪006856⟫<BR>");
        if (R.bool((R.cmp($.dice1, 3) <= 0))) {
          R.modify(R.slot($, "dice2"), "+", 10);
          if (R.bool((R.cmp($.sp, $.dice2) <= 0))) {
            $.dice2 = (R.num($.sp) - R.num(1));
          }
          R.modify(R.slot($, "sp"), "-", $.dice2);
          R.modify(R.slot($,"log"),".","⟪006858⟫<br>"+event("oldStamina",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪006859⟫...⟪006860⟫...<BR>");
        }
      } else if (R.bool(R.eq($.pls, 2))) {
        $.log = (R.str($.log) + R.str("⟪006861⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006862⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldCrows",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006865⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 3))) {

      } else if (R.bool(R.eq($.pls, 4))) {

      } else if (R.bool(R.eq($.pls, 5))) {

      } else if (R.bool(R.eq($.pls, 6))) {

      } else if (R.bool(R.eq($.pls, 7))) {
        $.log = (R.str($.log) + R.str("⟪006866⟫<BR>"));
        if (R.bool((R.cmp($.dice1, 3) <= 0))) {
          R.modify(R.slot($, "dice2"), "+", 10);
          if (R.bool((R.cmp($.sp, $.dice2) <= 0))) {
            $.dice2 = (R.num($.sp) - R.num(1));
          }
          R.modify(R.slot($, "sp"), "-", $.dice2);
          R.modify(R.slot($,"log"),".","⟪006867⟫<br>"+event("oldStamina",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
        } else {
          $.log = (R.str($.log) + R.str("⟪006859⟫...⟪006868⟫...<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 8))) {

      } else if (R.bool(R.eq($.pls, 9))) {

      } else if (R.bool(R.eq($.pls, 10))) {
        $.log = (R.str($.log) + R.str("⟪006869⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006870⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("f", "", $.inf));
          $.inf = (R.str($.inf) + R.str("f"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldRocks",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006859⟫...⟪006872⟫...<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 11))) {
        $.log = (R.str($.log) + R.str("⟪006873⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006874⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("f", "", $.inf));
          $.inf = (R.str($.inf) + R.str("f"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldNail",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006859⟫...⟪006872⟫...<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 12))) {
        $.log = (R.str($.log) + R.str("⟪006861⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006862⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldCrows",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006865⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 13))) {

      } else if (R.bool(R.eq($.pls, 14))) {

      } else if (R.bool(R.eq($.pls, 15))) {

      } else if (R.bool(R.eq($.pls, 16))) {
        $.log = (R.str($.log) + R.str("⟪006876⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006877⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("a", "", $.inf));
          $.inf = (R.str($.inf) + R.str("a"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldDog",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006859⟫...⟪006879⟫...<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 17))) {
        $.log = (R.str($.log) + R.str("⟪006866⟫<BR>"));
        if (R.bool((R.cmp($.dice1, 3) <= 0))) {
          R.modify(R.slot($, "dice2"), "+", 10);
          if (R.bool((R.cmp($.sp, $.dice2) <= 0))) {
            $.dice2 = (R.num($.sp) - R.num(1));
          }
          R.modify(R.slot($, "sp"), "-", $.dice2);
          R.modify(R.slot($,"log"),".","⟪006867⟫<br>"+event("oldStamina",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
        } else {
          $.log = (R.str($.log) + R.str("⟪006859⟫...⟪006868⟫...<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 18))) {
        $.log = (R.str($.log) + R.str("⟪006861⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪006862⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("oldCrows",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006865⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 19))) {

      } else if (R.bool(R.eq($.pls, 20))) {

      } else if (R.bool(R.eq($.pls, 21))) {
        R.modify(R.slot($, "log"), ".", "⟪006856⟫<BR>");
        if (R.bool((R.cmp($.dice1, 3) <= 0))) {
          R.modify(R.slot($, "dice2"), "+", 10);
          if (R.bool((R.cmp($.sp, $.dice2) <= 0))) {
            $.dice2 = (R.num($.sp) - R.num(1));
          }
          R.modify(R.slot($, "sp"), "-", $.dice2);
          R.modify(R.slot($,"log"),".","⟪006858⟫<br>"+event("oldStamina",{amount:'<span class="red b">'+R.str($.dice2)+'</span>'})+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪006859⟫...⟪006860⟫...<BR>");
        }
      } else {

      }
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
        R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
        R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
        R.alias(R.slot($, "state"), R.slot(c.globals, "state"));
        $.hp = 0;
        $.state = 13;
        c.f.addnews($.now, "death13", $.name, 0);
        R.increment(R.slot($, "alivenum"), -1, true);
        R.increment(R.slot($, "deathnum"), 1, true);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        c.f.save_gameinfo();
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
