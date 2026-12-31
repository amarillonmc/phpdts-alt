import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/event.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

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
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "killnum"), R.slot(c.globals, "killnum"));
      R.alias(R.slot($, "state"), R.slot(c.globals, "state"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      $.had_head_injury = !R.eq(c.f.strpos($.inf, "h"), false, true);
      $.event = 0;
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
        } else if (R.bool((R.cmp($.rp, 45) <= 0))) {
          R.modify(R.slot($,"log"),".","⟪007011⟫<br>"+event("mapWallet",{highlight:'<span class="red">',amount:$.dice2,close:"</span>"})+"<br>");
          $.money = R.add($.money, (R.num($.dice2) * R.num(1)));
          c.f.event_rp_up(15);
        } else {
          $.log = (R.str($.log) + R.str("⟪007014⟫<BR>"));
        }
        $.event = 1;
      } else if (R.bool(R.eq($.pls, 3))) {
        if (R.bool((R.cmp($.rp, 70) <= 0))) {
          $.log = (R.str($.log) + R.str("⟪007063⟫<BR>"));
          if (R.bool(R.eq($.dice1, 2))) {
            $.log = (R.str($.log) + R.str("⟪007065⟫<BR>⟪007064⟫<BR>"));
            c.f.event_rp_up(40);
          } else {
            $.log = (R.str($.log) + R.str("⟪007066⟫<BR>⟪007067⟫"));
            $.inf = R.copy(c.f.str_replace("h", "", $.inf));
            $.inf = (R.str($.inf) + R.str("h"));
            c.f.event_rp_up(25);
            $.log = (R.str($.log) + R.str("⟪007068⟫<BR>⟪007069⟫"));
            $.hp = R.copy($.mhp);
            $.sp = R.copy($.msp);
          }
        } else {
          $.log = (R.str($.log) + R.str("⟪007070⟫<BR>"));
          if (R.bool(R.eq($.dice1, 2))) {
            $.log = (R.str($.log) + R.str("⟪007065⟫<BR>⟪007064⟫<BR>"));
            c.f.event_rp_up(40);
          } else {
            $.log = (R.str($.log) + R.str("⟪007066⟫<BR>⟪007067⟫"));
            $.inf = R.copy(c.f.str_replace("h", "", $.inf));
            $.inf = (R.str($.inf) + R.str("h"));
            c.f.event_rp_up((-R.num(5)));
          }
        }
        $.event = 1;
      } else if (R.bool(R.eq($.pls, 4))) {

      } else if (R.bool(R.eq($.pls, 5))) {
        if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(!R.bool(R.lookup(R.lookup($.pdata, "clbpara", true), "xharmer_event"))))) && R.bool((R.cmp(c.f.rand(1, 100), 25) <= 0))))) {
          R.child(R.child(R.slot($, "pdata"), "clbpara"), "xharmer_event").value = 1;
          R.child(R.child(R.slot($, "pdata"), "clbpara"), "dialogue").value = "xharmer_meet";
          R.child(R.child(R.slot($, "pdata"), "clbpara"), "noskip_dialogue").value = 1;
          $.event = 1;
        }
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
        $.event = 1;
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
        $.event = 1;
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
        $.event = 1;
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
        $.event = 1;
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
        $.event = 1;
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
        $.event = 1;
      } else if (R.bool(R.eq($.pls, 19))) {

      } else if (R.bool(R.eq($.pls, 20))) {

      } else if (R.bool(R.eq($.pls, 21))) {
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        if (R.bool((R.cmp($.gamestate, 50) < 0))) {
          $.log = (R.str($.log) + R.str("⟪007038⟫G⟪007039⟫<BR>⟪007037⟫<BR>"));
          if (R.bool((R.cmp($.dice1, 1) <= 0))) {
            $.log = (R.str($.log) + R.str("⟪007040⟫<BR>"));
            if (R.bool((R.bool((R.bool(R.eq($.dice2, 40)) && R.bool((R.cmp($.rp, 120) > 0)))) && R.bool((R.cmp($.killnum, 0) > 0))))) {
              $.log = (R.str($.log) + R.str("⟪007043⟫<BR>⟪007041⟫<br>⟪007042⟫<br>"));
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
              if (c.mapEvent) c.mapEvent.instant=true; c.f.death("gradius");
              return null;
            } else if (R.bool(R.eq($.dice2, 30))) {
              $.log = (R.str($.log) + R.str("⟪007073⟫<BR>⟪007071⟫<br>⟪007072⟫<br>⟪007074⟫"));
              $.money = R.add($.money, 573);
              c.f.event_rp_up(100);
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
              $.log = (R.str($.log) + R.str("⟪007052⟫<span class=\"blue\">⟪003505⟫</span>⟪007048⟫<BR>"));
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
        $.event = 1;
      } else if (R.bool(R.eq($.pls, 22))) {

      } else if (R.bool(R.eq($.pls, 23))) {

      } else if (R.bool(R.eq($.pls, 24))) {

      } else if (R.bool(R.eq($.pls, 25))) {

      } else if (R.bool(R.eq($.pls, 26))) {
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        $.result = R.copy($.db.query(("SELECT pid,hp FROM " + R.str($.tablepre) + "players WHERE type=4")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          $.flag = 0;
        } else {
          $.flag = 1;
        }
        $.dice = R.copy(c.f.rand(0, 10));
        if (R.bool(!R.bool($.flag))) {
          if (R.bool((R.cmp($.dice, 3) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020025⟫<BR>"));
              c.f.event_rp_up(c.f.rand(10, 25));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020026⟫<BR>"));
              c.f.event_rp_up(c.f.rand(50, 100));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020029⟫<BR>⟪020027⟫<BR>⟪020028⟫<BR>"));
              $.spup = R.copy(c.f.rand(50, 100));
              R.modify(R.slot($, "msp"), "+", $.spup);
              $.sp = R.copy($.msp);
              c.f.event_rp_up((R.num($.spup) * R.num(2)));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007080⟫<BR>"));
              $.spdown = R.copy(c.f.round(R.arithmetic($.rp, "/", 4)));
              R.modify(R.slot($, "sp"), "-", $.spdown);
              if (R.bool((R.cmp($.sp, 0) <= 0))) {
                $.sp = 1;
              }
            } else if (R.bool((R.bool((R.cmp($.rp, 5000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020030⟫Homo⟪020031⟫<BR>"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(c.f.rand(1, 2));
            }
          } else if (R.bool((R.cmp($.dice, 6) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020025⟫<BR>"));
              c.f.event_rp_up(c.f.rand(50, 100));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007080⟫<BR>"));
              $.hpdown = R.copy(c.f.round(R.arithmetic($.rp, "/", 4)));
              R.modify(R.slot($, "hp"), "-", $.hpdown);
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>⟪007084⟫<BR>⟪007083⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("h", "", $.inf));
              $.inf = (R.str($.inf) + R.str("h"));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>⟪007084⟫<BR>⟪007083⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("e", "", $.inf));
              $.inf = (R.str($.inf) + R.str("e"));
            } else if (R.bool((R.bool((R.cmp($.rp, 5000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>⟪007084⟫<BR>⟪007085⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("h", "", $.inf));
              $.inf = R.copy(c.f.str_replace("w", "", $.inf));
              $.inf = (R.str($.inf) + R.str("hw"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(c.f.rand(1, 2));
            }
          } else if (R.bool((R.cmp($.dice, 9) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020033⟫<BR>"));
              c.f.event_rp_up(c.f.rand(200, 400));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020035⟫<BR>⟪020034⟫<BR>⟪007088⟫<BR>"));
              $.mhpup = R.copy(c.f.rand(25, 50));
              $.mhp = R.add($.mhp, $.mhpup);
              $.hp = R.copy($.mhp);
              c.f.event_rp_up((R.num($.mhpup) * R.num(4)));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020037⟫<BR>⟪020036⟫<BR>"));
              $.hp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 10)));
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
              $.sp = R.copy(c.f.round(R.arithmetic($.msp, "/", 10)));
              if (R.bool((R.cmp($.sp, 0) <= 0))) {
                $.sp = 1;
              }
              $.log = (R.str($.log) + R.str("⟪020040⟫<BR>⟪020038⟫<BR>⟪020039⟫<BR>"));
              $.skillupsum = 0;
              const _loop2Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
              _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
                c.tick();
                $.val = R.copy(_loop2Source[_loop2Key]);
                $.up = R.copy(c.f.rand(23, 34));
                R.modify(R.slot($, R.str($.val)), "+", $.up);
                R.modify(R.slot($, "skillupsum"), "+", $.up);
              }
              R.modify(R.slot($, "rp"), "+", (R.num($.skillupsum) * R.num(2)));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007095⟫<BR>⟪007094⟫<BR>"));
              $.hp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 8)));
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
              $.inf = R.copy(c.f.str_replace("f", "", $.inf));
              $.inf = (R.str($.inf) + R.str("f"));
              $.log = (R.str($.log) + R.str("⟪007096⟫<BR>"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else if (R.bool((R.cmp($.rp, 5000) > 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else {
              $.log = (R.str($.log) + R.str("⟪007075⟫<BR>"));
            }
          } else {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020041⟫<BR>⟪007097⟫<BR>"));
              c.f.event_rp_up(c.f.rand(500, 1000));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020042⟫<BR>⟪007097⟫<BR>"));
              $.oldhp = R.copy($.hp);
              $.oldsp = R.copy($.sp);
              $.hp = 1;
              $.sp = 1;
              c.f.event_rp_up((-R.num(c.f.round(R.arithmetic(R.add($.oldhp, $.oldsp), "/", 10)))));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪020042⟫<BR>⟪007097⟫<BR>"));
              $.skilldownsum = 0;
              const _loop3Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
              _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                c.tick();
                $.val = R.copy(_loop3Source[_loop3Key]);
                $.down = R.copy(c.f.rand(1, c.f.round(R.arithmetic($[R.str($.val)], "/", 2))));
                R.modify(R.slot($, R.str($.val)), "-", $.down);
                R.modify(R.slot($, "skilldownsum"), "+", $.down);
              }
              c.f.event_rp_up((-R.num(c.f.round(R.arithmetic($.skilldownsum, "/", 6)))));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020043⟫<BR>⟪007097⟫<BR>"));
              $.mhp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 2)));
              if (R.bool((R.cmp($.mhp, 37) <= 0))) {
                $.mhp = 37;
              }
              if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
                $.hp = R.copy($.mhp);
              }
              $.msp = R.copy(c.f.round(R.arithmetic($.msp, "/", 2)));
              if (R.bool((R.cmp($.msp, 37) <= 0))) {
                $.msp = 37;
              }
              if (R.bool((R.cmp($.sp, $.msp) > 0))) {
                $.sp = R.copy($.msp);
              }
              c.f.event_rp_up((-R.num(37)));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else if (R.bool((R.cmp($.rp, 5000) > 0))) {
              $.log = (R.str($.log) + R.str("⟪020032⟫K.A.G.A.R.I⟪025704⟫<BR>"));
              c.f.death_kagari(3);
            } else {
              $.log = (R.str($.log) + R.str("⟪007075⟫<BR>"));
            }
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪020045⟫<br>⟪020044⟫<br>");
        }
        $.event = 1;
      } else if (R.bool(R.eq($.pls, 27))) {

      } else if (R.bool(R.eq($.pls, 28))) {

      } else if (R.bool(R.eq($.pls, 29))) {

      } else if (R.bool(R.eq($.pls, 30))) {

      } else if (R.bool(R.eq($.pls, 31))) {

      } else if (R.bool(R.eq($.pls, 32))) {

      } else if (R.bool(R.eq($.pls, 33))) {
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        $.result = R.copy($.db.query(("SELECT pid,hp FROM " + R.str($.tablepre) + "players WHERE type=4")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          $.flag = 0;
        } else {
          $.result = R.copy($.db.fetch_array($.result));
          if (R.bool((R.cmp(R.at($.result, "hp"), 0) > 0))) {
            $.flag = 1;
          } else {
            $.flag = 2;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          $.dice = R.copy(c.f.rand(0, 10));
          if (R.bool((R.cmp($.dice, 3) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007075⟫<BR>"));
              c.f.event_rp_up(c.f.rand(10, 25));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007076⟫<BR>"));
              c.f.event_rp_up(c.f.rand(50, 100));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007079⟫<BR>⟪007077⟫<BR>⟪007078⟫<BR>"));
              $.spup = R.copy(c.f.rand(50, 100));
              R.modify(R.slot($, "msp"), "+", $.spup);
              $.sp = R.copy($.msp);
              c.f.event_rp_up((R.num($.spup) * R.num(2)));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007080⟫<BR>"));
              $.spdown = R.copy(c.f.round(R.arithmetic($.rp, "/", 4)));
              R.modify(R.slot($, "sp"), "-", $.spdown);
              if (R.bool((R.cmp($.sp, 0) <= 0))) {
                $.sp = 1;
              }
            } else if (R.bool((R.bool((R.cmp($.rp, 5000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007081⟫<BR>"));
              $.mhp = (R.num($.mhp) - R.num(c.f.rand(5, 10)));
              if (R.bool((R.cmp($.mhp, 37) <= 0))) {
                $.mhp = 37;
              }
              $.hp = 1;
              $.msp = (R.num($.msp) - R.num(c.f.rand(10, 20)));
              if (R.bool((R.cmp($.msp, 37) <= 0))) {
                $.msp = 37;
              }
              $.sp = 1;
              $.inf = R.copy(c.f.str_replace("h", "", $.inf));
              $.inf = R.copy(c.f.str_replace("b", "", $.inf));
              $.inf = R.copy(c.f.str_replace("a", "", $.inf));
              $.inf = R.copy(c.f.str_replace("f", "", $.inf));
              $.inf = (R.str($.inf) + R.str("hbaf"));
              $.log = (R.str($.log) + R.str("⟪007082⟫<BR>"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              c.f.death_kagari(c.f.rand(1, 2));
            } else {
              c.f.death_kagari(3);
            }
          } else if (R.bool((R.cmp($.dice, 6) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007076⟫<BR>"));
              c.f.event_rp_up(c.f.rand(50, 100));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007080⟫<BR>"));
              $.hpdown = R.copy(c.f.round(R.arithmetic($.rp, "/", 4)));
              R.modify(R.slot($, "hp"), "-", $.hpdown);
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007084⟫<BR>⟪007083⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("h", "", $.inf));
              $.inf = (R.str($.inf) + R.str("h"));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007084⟫<BR>⟪007083⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("e", "", $.inf));
              $.inf = (R.str($.inf) + R.str("e"));
            } else if (R.bool((R.bool((R.cmp($.rp, 5000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007084⟫<BR>⟪007085⟫<BR>"));
              $.inf = R.copy(c.f.str_replace("h", "", $.inf));
              $.inf = R.copy(c.f.str_replace("w", "", $.inf));
              $.inf = (R.str($.inf) + R.str("hw"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              c.f.death_kagari(c.f.rand(1, 2));
            } else {
              c.f.death_kagari(3);
            }
          } else if (R.bool((R.cmp($.dice, 9) < 0))) {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007086⟫<BR>"));
              c.f.event_rp_up(c.f.rand(200, 400));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007079⟫<BR>⟪007087⟫<BR>⟪007088⟫<BR>"));
              $.mhpup = R.copy(c.f.rand(25, 50));
              $.mhp = R.add($.mhp, $.mhpup);
              $.hp = R.copy($.mhp);
              c.f.event_rp_up((R.num($.mhpup) * R.num(4)));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007090⟫<BR>⟪007089⟫<BR>"));
              $.hp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 10)));
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
              $.sp = R.copy(c.f.round(R.arithmetic($.msp, "/", 10)));
              if (R.bool((R.cmp($.sp, 0) <= 0))) {
                $.sp = 1;
              }
              $.log = (R.str($.log) + R.str("⟪007093⟫<BR>⟪007091⟫<BR>⟪007092⟫<BR>"));
              $.skillupsum = 0;
              const _loop4Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
              _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
                c.tick();
                $.val = R.copy(_loop4Source[_loop4Key]);
                $.up = R.copy(c.f.rand(23, 34));
                R.modify(R.slot($, R.str($.val)), "+", $.up);
                R.modify(R.slot($, "skillupsum"), "+", $.up);
              }
              R.modify(R.slot($, "rp"), "+", (R.num($.skillupsum) * R.num(2)));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007095⟫<BR>⟪007094⟫<BR>"));
              $.hp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 8)));
              if (R.bool((R.cmp($.hp, 0) <= 0))) {
                $.hp = 1;
              }
              $.inf = R.copy(c.f.str_replace("f", "", $.inf));
              $.inf = (R.str($.inf) + R.str("f"));
              $.log = (R.str($.log) + R.str("⟪007096⟫<BR>"));
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              c.f.death_kagari(1);
            } else if (R.bool((R.cmp($.rp, 5000) > 0))) {
              c.f.death_kagari(2);
            } else {
              $.log = (R.str($.log) + R.str("⟪007075⟫<BR>"));
            }
          } else {
            if (R.bool((R.cmp($.rp, 40) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007098⟫<BR>⟪007097⟫<BR>"));
              c.f.event_rp_up(c.f.rand(500, 1000));
            } else if (R.bool((R.cmp($.rp, 500) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007099⟫<BR>⟪007097⟫<BR>"));
              $.oldhp = R.copy($.hp);
              $.oldsp = R.copy($.sp);
              $.hp = 1;
              $.sp = 1;
              c.f.event_rp_up((-R.num(c.f.round(R.arithmetic(R.add($.oldhp, $.oldsp), "/", 10)))));
            } else if (R.bool((R.bool((R.cmp($.rp, 1000) < 0)) && R.bool(R.eq($.killnum, 0))))) {
              $.log = (R.str($.log) + R.str("⟪007100⟫<BR>⟪007097⟫<BR>"));
              $.skilldownsum = 0;
              const _loop5Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
              _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
                c.tick();
                $.val = R.copy(_loop5Source[_loop5Key]);
                $.down = R.copy(c.f.rand(1, c.f.round(R.arithmetic($[R.str($.val)], "/", 2))));
                R.modify(R.slot($, R.str($.val)), "-", $.down);
                R.modify(R.slot($, "skilldownsum"), "+", $.down);
              }
              c.f.event_rp_up(c.f.round(R.arithmetic($.skilldownsum, "/", 6)));
            } else if (R.bool((R.cmp($.rp, 1000) < 0))) {
              $.log = (R.str($.log) + R.str("⟪007101⟫<BR>⟪007097⟫<BR>"));
              $.mhp = R.copy(c.f.round(R.arithmetic($.mhp, "/", 2)));
              if (R.bool((R.cmp($.mhp, 37) <= 0))) {
                $.mhp = 37;
              }
              if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
                $.hp = R.copy($.mhp);
              }
              $.msp = R.copy(c.f.round(R.arithmetic($.msp, "/", 2)));
              if (R.bool((R.cmp($.msp, 37) <= 0))) {
                $.msp = 37;
              }
              if (R.bool((R.cmp($.sp, $.msp) > 0))) {
                $.sp = R.copy($.msp);
              }
            } else if (R.bool((R.cmp($.rp, 5000) < 0))) {
              c.f.death_kagari(1);
            } else if (R.bool((R.cmp($.rp, 5000) > 0))) {
              c.f.death_kagari(2);
            } else {
              $.log = (R.str($.log) + R.str("⟪007075⟫<BR>"));
            }
          }
        } else if (R.bool(R.eq($.flag, 1))) {
          R.modify(R.slot($, "log"), ".", "⟪020046⟫<BR>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪020048⟫<br>⟪020047⟫<br>");
        }
        $.event = 1;
      } else if (R.bool((R.bool(R.eq($.pls, 34)) && R.bool(!R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))))))) {
        R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
        R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
        R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
        R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
        if (R.bool((R.bool(!R.eq($.art, "⟦i00402⟧")) && R.bool(!R.eq($.gamestate, 50))))) {
          $.rpls = (-R.num(1));
          _loop6: while (R.bool((R.bool((R.cmp($.rpls, 0) < 0)) || R.bool(R.eq(R.at($.arealist, $.rpls), 34))))) {
            c.tick();
            if (R.bool($.hack)) {
              $.rpls = R.copy(c.f.rand(0, (R.num(c.f.sizeof($.plsinfo)) - R.num(1))));
            } else {
              $.rpls = R.copy(c.f.rand(R.add($.areanum, 1), (R.num(c.f.sizeof($.plsinfo)) - R.num(1))));
            }
          }
          $.pls = R.copy(R.at($.arealist, $.rpls));
          R.modify(R.slot($, "log"), ".", ("⟪020051⟫<span class=\"evergreen\">⟪020049⟫</span><br>⟪020050⟫<span class=\"yellow\">" + R.str(R.at($.plsinfo, $.pls)) + "</span>⟪025703⟫<br>"));
        }
        $.event = 1;
      } else {

      }
      if (R.bool((R.bool((R.bool(!R.bool($.had_head_injury)) && R.bool(!R.eq(c.f.strpos($.inf, "h"), false, true)))) && R.bool(!R.bool(!R.bool(R.lookup($.pdata, "arhs"))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_battle.func.php")), $, true, true);
        if (R.bool(c.f.title_helmet_block(R.slot($, "pdata")))) {
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
        }
      }
      if (R.bool((R.bool((R.cmp($.hp, 0) <= 0)) && R.bool((R.cmp($.state, 10) < 0))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        if (!c.mapEvent) c.f.death("event");
      }
      return $.event;
      return null;
    } finally { R.release($); }
  });
  c.declare("death_kagari", function rule_death_kagari(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool(R.eq($.type, 1))) {
        $.log = (R.str($.log) + R.str("⟪007103⟫<BR>⟪007102⟫<BR>"));
        if (R.bool(R.eq($.gamestate, 50))) {
          $.log = (R.str($.log) + R.str("⟪007105⟫<BR>⟪007104⟫<br>"));
          $.inf = R.copy(c.f.str_replace("b", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "b");
          $.hp = R.copy(c.f.round(R.arithmetic($.hp, "/", 100)));
          if (R.bool((R.cmp($.hp, 0) <= 0))) {
            $.hp = 1;
          }
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          if (c.mapEvent) c.mapEvent.instant=true; c.f.death("kagari1");
          return null;
        }
      } else if (R.bool(R.eq($.type, 2))) {
        $.log = (R.str($.log) + R.str("⟪007103⟫<BR>⟪007106⟫<BR>"));
        if (R.bool(R.eq($.gamestate, 50))) {
          $.log = (R.str($.log) + R.str("⟪007107⟫<BR>⟪007104⟫<br>"));
          $.hp = R.copy(c.f.round(R.arithmetic($.hp, "/", 100)));
          $.inf = R.copy(c.f.str_replace("h", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "h");
          if (R.bool((R.cmp($.hp, 0) <= 0))) {
            $.hp = 1;
          }
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          if (c.mapEvent) c.mapEvent.instant=true; c.f.death("kagari2");
          return null;
        }
      } else if (R.bool(R.eq($.type, 3))) {
        $.log = (R.str($.log) + R.str("⟪007103⟫<BR>⟪007108⟫<BR>"));
        if (R.bool(R.eq($.gamestate, 50))) {
          $.log = (R.str($.log) + R.str("⟪007109⟫<BR>⟪007104⟫<br>"));
          $.hp = R.copy(c.f.round(R.arithmetic($.hp, "/", 100)));
          $.inf = R.copy(c.f.str_replace("u", "", $.inf));
          R.modify(R.slot($, "inf"), ".", "u");
          if (R.bool((R.cmp($.hp, 0) <= 0))) {
            $.hp = 1;
          }
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          if (c.mapEvent) c.mapEvent.instant=true; c.f.death("kagari3");
          return null;
        }
      } else {
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("event_rp_up", function rule_event_rp_up(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rpup"]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
      c.f.rpup_rev(R.slot($, "data"), $.rpup);
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
