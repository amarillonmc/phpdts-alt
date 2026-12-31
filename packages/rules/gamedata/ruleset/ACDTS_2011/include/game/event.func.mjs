import {event} from "../../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ACDTS_2011/include/game/event.func.php · f9b507c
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
      $.dice2 = R.copy(c.f.rand(20, 40));
      if (R.bool(R.eq($.pls, 0))) {

      } else if (R.bool(R.eq($.pls, 1))) {

      } else if (R.bool(R.eq($.pls, 2))) {
        $.log = (R.str($.log) + R.str("⟪007008⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007011⟫<br>⟪007009⟫<span class=\"red\">⟪007010⟫</span>⟪025704⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".","⟪007011⟫<br>"+event("mapMask",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪007014⟫<BR>"));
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
          R.modify(R.slot($,"log"),".","⟪007016⟫<br>"+event("mapWater",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
        } else {
          $.log = (R.str($.log) + R.str("⟪007018⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 8))) {

      } else if (R.bool(R.eq($.pls, 9))) {

      } else if (R.bool(R.eq($.pls, 10))) {

      } else if (R.bool(R.eq($.pls, 11))) {
        $.log = (R.str($.log) + R.str("⟪007019⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007022⟫<span class=\"red\">⟪007020⟫</span>⟪007021⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("f", "", $.inf));
          $.inf = (R.str($.inf) + R.str("f"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("mapHammer",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪007024⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 12))) {
        $.log = (R.str($.log) + R.str("⟪006861⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007026⟫<span class=\"red\">⟪007025⟫</span>⟪025704⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("mapCrows",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006865⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 13))) {

      } else if (R.bool(R.eq($.pls, 14))) {

      } else if (R.bool(R.eq($.pls, 15))) {
        $.log = (R.str($.log) + R.str("⟪007027⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007029⟫<span class=\"red\">⟪007028⟫</span>⟪025704⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("mapBarrage",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪007031⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 16))) {
        $.log = (R.str($.log) + R.str("⟪007032⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007034⟫<span class=\"red\">⟪007033⟫</span>⟪025704⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("a", "", $.inf));
          $.inf = (R.str($.inf) + R.str("a"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".","⟪007035⟫"+event("mapDash",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪007036⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 17))) {

      } else if (R.bool(R.eq($.pls, 18))) {
        $.log = (R.str($.log) + R.str("⟪006861⟫<BR>"));
        if (R.bool(R.eq($.dice1, 2))) {
          $.log = (R.str($.log) + R.str("⟪007026⟫<span class=\"red\">⟪007025⟫</span>⟪025704⟫<BR>"));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          $.inf = (R.str($.inf) + R.str("h"));
        } else if (R.bool(R.eq($.dice1, 3))) {
          R.modify(R.slot($,"log"),".",event("mapCrows",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          R.modify(R.slot($, "hp"), "-", $.dice2);
        } else {
          $.log = (R.str($.log) + R.str("⟪006865⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 19))) {

      } else if (R.bool(R.eq($.pls, 20))) {

      } else if (R.bool(R.eq($.pls, 21))) {
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        if (R.bool((R.cmp($.gamestate, 50) < 0))) {
          $.log = (R.str($.log) + R.str("⟪007038⟫G⟪007039⟫<BR>⟪007037⟫<BR>"));
          if (R.bool((R.cmp($.dice1, 1) <= 0))) {
            $.log = (R.str($.log) + R.str("⟪007040⟫<BR>"));
            if (R.bool(R.eq($.dice2, 40))) {
              $.log = (R.str($.log) + R.str("⟪007043⟫<BR>⟪007041⟫<br>⟪007042⟫<br>"));
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
              if (c.mapEvent) c.mapEvent.instant=true; c.f.death("gradius");
              return null;
            }
          } else {
            $.log = (R.str($.log) + R.str("⟪007046⟫<BR>⟪007044⟫<BR>⟪007045⟫<BR>"));
            R.alias(R.slot($, "infwords"), R.slot(c.globals, "infwords"));
            $.infcache = "";
            const _loop1Source = R.list(["h", "b", "a", "f"]);
            _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
              c.tick();
              $.value = R.copy(_loop1Source[_loop1Key]);
              $.dice3 = R.copy(c.f.rand(0, 10));
              if (R.bool((R.cmp($.dice3, 6) <= 0))) {
                $.inf = R.copy(c.f.str_replace($.value, "", $.inf));
                R.modify(R.slot($, "infcache"), ".", $.value);
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("mapWound",{injury:$.infwords[$.value]}))+'</span>'+"<br>");
              }
            }
            if (R.bool(!R.bool($.infcache))) {
              $.inf = R.copy(c.f.str_replace("b", "", $.inf));
              R.modify(R.slot($, "inf"), ".", "b");
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪007049⟫</span><br />");
            } else {
              R.modify(R.slot($, "inf"), ".", $.infcache);
            }
            if (R.bool((R.cmp($.dice2, 39) >= 0))) {
              $.log = (R.str($.log) + R.str("⟪007051⟫<BR><span class=\"red\">⟪007050⟫</span>⟪025703⟫<BR>"));
              $.hp = 1;
            } else if (R.bool((R.cmp($.dice2, 36) >= 0))) {
              $.log = (R.str($.log) + R.str("⟪007052⟫<span class=\"clan\">⟪003505⟫</span>⟪007048⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("i", "", $.inf));
              $.inf = (R.str($.inf) + R.str("i"));
            } else if (R.bool((R.cmp($.dice2, 32) >= 0))) {
              $.log = (R.str($.log) + R.str("⟪007053⟫<span class=\"red\">⟪003504⟫</span>⟪007048⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("u", "", $.inf));
              $.inf = (R.str($.inf) + R.str("u"));
            } else if (R.bool((R.cmp($.dice2, 27) >= 0))) {
              $.log = (R.str($.log) + R.str("⟪007055⟫<span class=\"yellow\">⟪007054⟫</span>⟪007048⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("e", "", $.inf));
              $.inf = (R.str($.inf) + R.str("e"));
            } else if (R.bool((R.cmp($.dice2, 23) >= 0))) {
              $.log = (R.str($.log) + R.str("⟪007056⟫<span class=\"grey\">⟪003507⟫</span>⟪007048⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("w", "", $.inf));
              $.inf = (R.str($.inf) + R.str("w"));
            } else {
              $.log = (R.str($.log) + R.str("⟪007057⟫<span class=\"purple\">⟪001616⟫</span>⟪007048⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("p", "", $.inf));
              $.inf = (R.str($.inf) + R.str("p"));
            }
            $.log = (R.str($.log) + R.str("⟪007058⟫<BR>"));
          }
        } else {
          $.log = (R.str($.log) + R.str("⟪007059⟫<BR>"));
        }
      } else if (R.bool(R.eq($.pls, 22))) {

      } else if (R.bool(R.eq($.pls, 23))) {

      } else if (R.bool(R.eq($.pls, 24))) {

      } else if (R.bool(R.eq($.pls, 25))) {

      } else if (R.bool(R.eq($.pls, 26))) {

      } else if (R.bool(R.eq($.pls, 27))) {

      } else if (R.bool(R.eq($.pls, 28))) {

      } else if (R.bool(R.eq($.pls, 29))) {

      } else {

      }
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        if (!c.mapEvent) c.f.death("event");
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
