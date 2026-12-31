import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.trap.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_trap", function rule_item_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
      if (R.bool(R.eq((R.lookup($.data, "club", true) ?? 0), 25))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
        c.f.club25_deploy(R.slot($, "data"), R.str($.itmn), 1);
        return null;
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool(!R.bool(c.f.check_skill_unlock("c13_master", $.data)))) {
        R.modify(R.slot($,"log"),".","⟪022167⟫<br>"+event("bladeEat",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        $.itms = 0;
        c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
        $.mode = "command";
        return null;
      }
      $.trapk = R.copy(c.f.str_replace("TN", "TO", $.itmk));
      if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
        $.trapk = R.copy(c.f.str_replace("TO", "TOr", $.itmk));
        R.modify(R.slot($,"log"),".",event("rngMine",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
      }
      $.trappara = R.copy(c.f.get_itmpara(R.at($.data, (R.str("itmpara") + R.str($.itmn)))));
      $.trap_power = R.copy($.itme);
      if (R.bool((R.bool((R.bool(c.f.function_exists("erc_has")) && R.bool(c.f.erc_has($.data, "npc_stage_mine")))) && R.bool(c.f.erc_pay(R.slot($, "data"), 50))))) {
        $.trap_power = R.int(c.f.ceil((R.num($.itme) * R.num(1.5))));
        if (R.bool((R.bool(c.f.erc_has($.data, "npc_pawn_evolve")) && R.bool((R.cmp(c.f.diceroll(99), 10) < 0))))) {
          $.trapk = "TOc";
        }
      }
      if (R.bool((R.bool((R.bool(c.f.function_exists("erc_has")) && R.bool(c.f.erc_has($.data, "npc_white_phosphorus")))) && R.bool(c.f.erc_pay(R.slot($, "data"), 80))))) {
        R.child(R.slot($, "trappara"), "ai93_inf").value = "u";
        R.child(R.slot($, "trappara"), "phosphorus").value = 1;
      }
      if (R.bool((R.bool((R.bool((R.lookup($.trappara, "ai93_inf") != null)) && R.bool(c.f.in_array(R.at($.trappara, "ai93_inf"), R.list(["b", "h", "a", "f", "i", "u", "e", "p", "w"]))))) || R.bool(!R.bool(!R.bool(R.lookup($.trappara, "sponsor"))))))) {
        $.db.array_insert((R.str($.tablepre) + R.str("maptrap")), R.dict([
          "itm", R.copy($.itm),
          "itmk", R.copy($.trapk),
          "itme", R.copy($.trap_power),
          "itms", 1,
          "itmsk", R.copy($.pid),
          "pls", R.copy($.pls),
          "itmpara", R.copy(c.f.json_encode($.trappara, c.constant("JSON_UNESCAPED_UNICODE")))
        ]));
      } else {
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.itm) + "', '" + R.str($.trapk) + "', '" + R.str($.trap_power) + "', '1', '" + R.str($.pid) + "', '" + R.str($.pls) + "')"));
      }
      if (R.bool(c.f.function_exists("daily_bingo_event"))) {
        c.f.daily_bingo_event(R.slot($, "data"), 711);
      }
      c.f.ai93_trigger(3, $.data);
      R.modify(R.slot($,"log"),".",event("trapPlaced",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>⟪022172⟫"+"<br>");
      if (R.bool(R.eq($.club, 5))) {
        R.modify(R.slot($, "exp"), "+", 2);
        R.modify(R.slot($, "wd"), "+", 2);
      } else {
        R.increment(R.slot($, "exp"), 1, true);
        R.increment(R.slot($, "wd"), 1, true);
      }
      if (R.bool((R.cmp($.exp, $.upexp) >= 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.lvlup_rev(R.slot($, "data"), R.slot($, "data"), 1);
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_trap_detector", function rule_item_trap_detector(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      $.trapresult = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "maptrap WHERE pls = '" + R.str($.pls) + "' AND itme>='" + R.str($.itme) + "'")));
      $.detector = R.str($.itm);
      $.trpnum = R.copy($.db.num_rows($.trapresult));
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      if (R.bool((R.cmp($.trpnum, 0) > 0))) {
        $.itemno = R.copy(c.f.rand(0, (R.num($.trpnum) - R.num(1))));
        $.db.data_seek($.trapresult, $.itemno);
        $.mi = R.copy($.db.fetch_array($.trapresult));
        $.deld = R.copy(R.at($.mi, "itm"));
        $.delp = R.copy(R.at($.mi, "tid"));
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE tid='" + R.str($.delp) + "'"));
        R.modify(R.slot($,"log"),".",event("trapClear",{tool:'<span class="yellow">'+R.str($.detector)+'</span>',mine:'<span class="yellow">'+R.str($.deld)+'</span>'})+"<br>"+'<span class="red">'+R.str("⟪022175⟫")+'</span>'+"<br>");
      } else {
        R.modify(R.slot($,"log"),".",event("trapMiss",{tool:'<span class="yellow">'+R.str($.detector)+'</span>'})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
