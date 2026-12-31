import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.ending.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_ending", function rule_item_ending(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "url"), R.slot(c.globals, "url"));
      R.alias(R.slot($, "state"), R.slot(c.globals, "state"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      c.replayEndingItem = R.str($.itm);
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itm, "⟦i00405⟧"))) {
        if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
          $.true_key = !R.eq(c.f.strpos($.itmsk, "Zv"), false, true);
          $.wheelchair_downgrade = false;
          if (R.bool((R.bool($.true_key) && R.bool((R.cmp(c.f.wheelchair_penalty_count($.data), 0) > 0))))) {
            $.true_key = false;
            $.wheelchair_downgrade = true;
            R.modify(R.slot($,"log"),".",event("protocolRedirect",{route:"⟪u00504⟫"})+"<br>");
          }
          R.child(R.slot($, "gamevars"), "ending_subroute").value = R.copy((R.bool($.true_key) ? "jiejin_Zv" : "jiejin_v"));
          R.child(R.slot($, "gamevars"), "ending_wheelchair").value = R.copy((R.bool($.wheelchair_downgrade) ? 1 : 0));
          R.child(R.slot($, "gamevars"), "ending_df_key").value = R.copy((R.bool((R.bool((R.bool(!R.bool($.true_key)) && R.bool(!R.bool($.wheelchair_downgrade)))) && R.bool(!R.eq(c.f.strpos($.itmsk, "x"), false, true)))) ? 1 : 0));
          R.child(R.slot($, "clbpara"), "ending_subroute").value = R.copy(R.at($.gamevars, "ending_subroute"));
          if (R.bool($.wheelchair_downgrade)) {
            R.child(R.slot($, "clbpara"), "ending_wheelchair").value = 1;
          } else {
            R.remove($.clbpara, "ending_wheelchair");
          }
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
          $.state = 6;
          c.f.player_save($.data);
          c.f.save_gameinfo();
        }
        $.state = 6;
        $.url = "end.php";
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        c.f.gameover($.now, "end3", $.name);
      } else if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(c.f.in_array($.itm, R.list(["⟦i00409⟧", "⟦i00410⟧"]), true))))) {
        $.route = R.copy((R.bool(R.eq($.itm, "⟦i00410⟧", true)) ? "true" : "phantom"));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.dissociation_active($.data))) || R.bool(!R.eq((R.lookup($.clbpara, "dissociation_route", true) ?? ""), $.route, true)))) || R.bool(c.f.dissociation_timeout(R.slot($, "data")))))) {
          R.modify(R.slot($, "log"), ".", "⟪021567⟫<br>");
          return null;
        }
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.gamevars, "dissociation", true), $.route, true), "collapsed")))) {
          R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
          R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
          if (R.bool((R.bool((R.bool((R.bool(R.eq($.route, "phantom", true)) && R.bool(R.eq(R.int((R.lookup($.data, "club", true) ?? 0)), 20, true)))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "dissociation", true), "phantom")))))) && R.bool(!R.bool($.db.result($.db.query(("SELECT COUNT(*) FROM " + R.str($.tablepre) + "players WHERE type=37 AND pgroup=3 AND hp>0")), 0)))))) {
            R.child(R.child(R.child(R.slot($, "gamevars"), "dissociation"), "phantom"), "collapsed").value = 1;
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021568⟫<br>");
            return null;
          }
        }
        R.child(R.slot($, "gamevars"), "ending_subroute").value = (R.str("jieli_") + R.str($.route));
        R.child(R.slot($, "clbpara"), "ending_subroute").value = R.copy(R.at($.gamevars, "ending_subroute"));
        c.f.destory_single_item(R.slot($, "data"), $.itmn);
        $.state = 6;
        $.url = "end.php";
        c.f.player_save($.data);
        c.f.save_gameinfo();
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        c.f.gameover($.now, "end7", $.name);
      } else if (R.bool(R.eq($.itm, "⟦i01714⟧"))) {
        R.remove($.gamevars, "ending_subroute");
        $.state = 6;
        $.url = "end.php";
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        c.f.gameover($.now, "end7", $.name);
      } else if (R.bool(R.eq($.itm, "⟦i00710⟧"))) {
        $.button_dice = R.copy(c.f.rand(1, 10));
        if (R.bool((R.cmp($.button_dice, 5) < 0))) {
          R.modify(R.slot($,"log"),".",event("buttonInert",{button:'<span class="yellow">'+R.str($.itm)+'</span>'}));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else if (R.bool((R.cmp($.button_dice, 8) < 0))) {
          $.state = 6;
          $.url = "end.php";
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
          c.f.gameover($.now, "end5", $.name);
        } else {
          R.modify(R.slot($,"log"),".","⟪021571⟫<br>"+event("buttonLabel",{warning:"⟪010223⟫"})+"<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          R.modify(R.slot($, "log"), ".", "⟪019748⟫<br>");
          c.f.death("button", "", 0, $.itm);
        }
      } else if (R.bool(R.eq($.itm, "⟦i01716⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "⟪021573⟫<br>");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
        c.f.death("s_escape", "", 0, $.itm);
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
