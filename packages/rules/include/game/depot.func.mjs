import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/depot.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("depot_getlist", function rule_depot_getlist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n","t"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.iarr = R.record();
      $.depot = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "itemdepot WHERE itmowner='" + R.str($.n) + "' AND itmpw='" + R.str($.t) + "'")));
      _loop1: while (R.bool(($.i = R.copy($.db.fetch_array($.depot))))) {
        c.tick();
        R.child(R.slot($, "iarr")).value = R.copy($.i);
      }
      return $.iarr;
      return null;
    } finally { R.release($); }
  });
  c.declare("depot_changeowner", function rule_depot_changeowner(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n","t","tn","tt"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.db.query(("UPDATE " + R.str($.tablepre) + "itemdepot SET itmowner='" + R.str($.tn) + "',itmpw='" + R.str($.tt) + "' WHERE itmowner='" + R.str($.n) + "' AND itmpw=" + R.str($.t)));
      return null;
    } finally { R.release($); }
  });
  c.declare("loot_depot", function rule_loot_depot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n","t","tn","tt"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "can_lootdepot_type"), R.slot(c.globals, "can_lootdepot_type"));
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      if (R.bool(!R.bool(c.f.in_array($.tt, $.can_lootdepot_type)))) {
        R.modify(R.slot($, "log"), ".", "⟪019754⟫<br>");
        return null;
      }
      if (R.bool((R.cmp(c.f.count(c.f.depot_getlist($.tn, $.tt)), 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019755⟫<br>");
        return null;
      }
      c.f.depot_changeowner($.tn, $.tt, $.n, $.t);
      R.modify(R.slot($, "rp"), "+", 233);
      R.modify(R.slot($,"log"),".",event("lockerTransfer",{name:$.tn})+"<br>");
      c.f.addnews(0, "loot_depot", $.n, $.tn);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("depot_save", function rule_depot_save(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["i"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "type"), R.slot(c.globals, "type"));
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "max_saveitem_num"), R.slot(c.globals, "max_saveitem_num"));
      R.alias(R.slot($, "saveitem_cost"), R.slot(c.globals, "saveitem_cost"));
      R.alias(R.slot($, "loaditem_cost"), R.slot(c.globals, "loaditem_cost"));
      R.alias(R.slot($, "depots"), R.slot(c.globals, "depots"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.i)))));
      $.i = R.int($.i);
      if (R.bool(!R.bool(c.f.in_array($.pls, $.depots)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019757⟫</span><br>");
        return null;
      }
      if (R.bool((R.bool((R.cmp(c.f.array_search($.pls, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019758⟫</span><br>");
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.i)) || R.bool((R.cmp($.i, 6) > 0)))) || R.bool((R.cmp($.i, 1) < 0)))) || R.bool((R.bool((R.cmp($[R.str((R.str("itms") + R.str($.i)))], 0) <= 0)) && R.bool(!R.eq($[R.str((R.str("itms") + R.str($.i)))], "∞", true))))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019759⟫</span><br>");
        return null;
      }
      if (R.bool((R.cmp($.money, $.saveitem_cost) < 0))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019760⟫</span><br>");
        return null;
      }
      if (R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.i)))], "V"), false, true))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019761⟫</span><br>");
        return null;
      }
      if (R.bool((R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.i)))], "v"), false, true)) || R.bool(c.f.fcg_phantom($[R.str((R.str("itmpara") + R.str($.i)))]))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019762⟫</span><br>");
        return null;
      }
      $.idpt = R.copy(c.f.depot_getlist($.name, $.type));
      $.idpt_num = R.copy(c.f.sizeof($.idpt));
      if (R.bool((R.bool((R.cmp(R.add($.idpt_num, 1), $.max_saveitem_num) > 0)) && R.bool((R.cmp($.max_saveitem_num, 0) > 0))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019763⟫</span><br>");
        return null;
      }
      R.modify(R.slot($, "money"), "-", $.saveitem_cost);
      R.modify(R.slot($,"log"),".",event("lockerStore",{item:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'})+"<br>"+event("lockerFee",{amount:'<span class="yellow">'+R.str($.saveitem_cost)+'</span>'})+"<br>");
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
      $.itmpara = R.copy($[R.str((R.str("itmpara") + R.str($.i)))]);
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
      c.f.addnews($.now, "depot_save", $.name, $[R.str((R.str("itm") + R.str($.i)))]);
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "itemdepot (itm, itmk, itme, itms, itmsk , itmpara ,itmowner, itmpw) VALUES ('" + R.str($.itm) + "', '" + R.str($.itmk) + "', '" + R.str($.itme) + "', '" + R.str($.itms) + "', '" + R.str($.itmsk) + "', '" + R.str($.itmpara) + "', '" + R.str($.name) + "', '" + R.str($.type) + "')"));
      $.itm = "";
      $.itmk = "";
      $.itmsk = "";
      $.itmpara = "";
      $.itme = 0;
      $.itms = 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("depot_load", function rule_depot_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["i"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "type"), R.slot(c.globals, "type"));
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "max_saveitem_num"), R.slot(c.globals, "max_saveitem_num"));
      R.alias(R.slot($, "saveitem_cost"), R.slot(c.globals, "saveitem_cost"));
      R.alias(R.slot($, "loaditem_cost"), R.slot(c.globals, "loaditem_cost"));
      R.alias(R.slot($, "depots"), R.slot(c.globals, "depots"));
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itmpara0"), R.slot(c.globals, "itmpara0"));
      $.i = R.int($.i);
      if (R.bool(!R.bool(c.f.in_array($.pls, $.depots)))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019757⟫</span><br>");
        return null;
      }
      if (R.bool((R.bool((R.cmp(c.f.array_search($.pls, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019767⟫</span><br>");
        return null;
      }
      $.idpt = R.copy(c.f.depot_getlist($.name, $.type));
      $.idpt_num = R.copy(c.f.sizeof($.idpt));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool((R.lookup($.idpt, $.i) != null))) || R.bool((R.bool((R.cmp($.max_saveitem_num, 0) > 0)) && R.bool((R.cmp($.i, $.max_saveitem_num) >= 0)))))) || R.bool((R.cmp($.i, 0) < 0)))) || R.bool((R.bool((R.cmp(R.at(R.at($.idpt, $.i), "itms"), 0) <= 0)) && R.bool(!R.eq(R.at(R.at($.idpt, $.i), "itms"), "∞", true))))))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019768⟫</span><br>");
        return null;
      }
      if (R.bool(!R.bool(!R.bool($.itms0)))) {
        R.modify(R.slot($, "log"), ".", "⟪019769⟫<br>");
        return null;
      }
      $.depot_para = R.copy(c.f.get_clbpara(R.at(R.at($.idpt, $.i), "itmpara")));
      $.cost = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.depot_para, "wheelchair_free_depot")))) ? 0 : $.loaditem_cost));
      if (R.bool((R.cmp($.money, $.cost) < 0))) {
        R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019770⟫</span><br>");
        return null;
      }
      R.remove($.depot_para, "wheelchair_free_depot");
      $.itm0 = R.copy(R.at(R.at($.idpt, $.i), "itm"));
      $.itmk0 = R.copy(R.at(R.at($.idpt, $.i), "itmk"));
      $.itme0 = R.copy(R.at(R.at($.idpt, $.i), "itme"));
      $.itms0 = R.copy(R.at(R.at($.idpt, $.i), "itms"));
      $.itmsk0 = R.copy(R.at(R.at($.idpt, $.i), "itmsk"));
      $.itmpara0 = R.copy($.depot_para);
      $.iid = R.copy(R.at(R.at($.idpt, $.i), "iid"));
      c.f.addnews($.now, "depot_load", $.name, $.itm0);
      R.modify(R.slot($,"log"),".",event("lockerGet",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
      R.modify(R.slot($,"log"),".",($.cost?event("lockerCollect",{amount:'<span class="yellow">'+R.str($.cost)+'</span>'}):'<span class="lime">'+R.str("⟪019773⟫")+'</span>')+"<br>");
      R.modify(R.slot($, "money"), "-", $.cost);
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "itemdepot WHERE iid='" + R.str($.iid) + "'"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget();
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "can_lootdepot_type"), R.slot(c.globals, "can_lootdepot_type"));
  $.max_saveitem_num = 6;
  $.saveitem_cost = 20;
  $.loaditem_cost = 220;
  $.npc_depot = R.record();
  $.can_lootdepot_type = R.list([0]);
  return 1;
}
