import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.dice.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_dice", function rule_item_dice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itm, "⟦i02073⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021543⟫<br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        $.rand_e = R.list([R.copy($.wepe), R.copy($.wep2e), R.copy($.arbe), R.copy($.arhe), R.copy($.arae), R.copy($.arfe)]);
        $.rand_s = R.list([R.copy($.weps), R.copy($.wep2s), R.copy($.arbs), R.copy($.arhs), R.copy($.aras), R.copy($.arfs)]);
        $.etotal = R.copy(c.f.round(R.arithmetic(R.add(R.add(R.add(R.add(R.add($.wepe, $.wep2e), $.arbe), $.arhe), $.arae), $.arfe), "/", 2)));
        $.stotal = R.copy(c.f.round(R.arithmetic(R.add(R.add(R.add(R.add(R.add($.weps, $.wep2s), $.arbs), $.arhs), $.aras), $.arfs), "/", 2)));
        const _loop1Source = $.rand_s;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.key = _loop1Key;
          R.alias(R.slot($, "value"), R.slot(_loop1Source, _loop1Key));
          if (R.bool(!R.eq($.value, 0))) {
            $.value = R.copy(c.f.diceroll($.stotal));
          }
        }
        const _loop2Source = $.rand_e;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = _loop2Key;
          R.alias(R.slot($, "value"), R.slot(_loop2Source, _loop2Key));
          if (R.bool(!R.eq($.value, 0))) {
            $.value = R.copy(c.f.diceroll($.etotal));
          }
        }
        $.wepe = R.copy(R.at($.rand_e, 0));
        $.wep2e = R.copy(R.at($.rand_e, 1));
        $.arbe = R.copy(R.at($.rand_e, 2));
        $.arhe = R.copy(R.at($.rand_e, 3));
        $.arae = R.copy(R.at($.rand_e, 4));
        $.arfe = R.copy(R.at($.rand_e, 5));
        $.weps = R.copy(R.at($.rand_s, 0));
        $.wep2s = R.copy(R.at($.rand_s, 1));
        $.arbs = R.copy(R.at($.rand_s, 2));
        $.arhs = R.copy(R.at($.rand_s, 3));
        $.aras = R.copy(R.at($.rand_s, 4));
        $.arfs = R.copy(R.at($.rand_s, 5));
        R.modify(R.slot($, "log"), ".", "⟪021545⟫<br>");
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 3)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021546⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021547⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02074⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021548⟫<br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        R.modify(R.slot($, "log"), ".", "⟪021549⟫<br>");
        $.randomtype = c.table("BUFFALO/game/item.dice","randomtype");
        $.randomprop = c.table("BUFFALO/game/item.dice","randomprop");
        $.rtype = R.copy(c.f.array_rand($.randomtype));
        $.itm0 = "⟦i02648⟧";
        $.itmpara0 = "";
        $.itmk0 = R.copy(R.at($.randomtype, $.rtype));
        _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.itemrandomproproll = R.copy(c.f.diceroll(c.f.count($.randomprop)));
          R.modify(R.slot($, "itmsk0"), ".", R.at($.randomprop, $.itemrandomproproll));
        }
        $.itme0 = R.copy(c.f.diceroll((R.num(R.at($.clbpara, "randver3")) * R.num(3))));
        $.itms0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver2")));
        if (R.bool(R.eq($.itme0, 0))) {
          $.itme0 = 1;
        }
        if (R.bool(R.eq($.itms0, 0))) {
          $.itms0 = 1;
        }
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 3)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021550⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021547⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i00152⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021551⟫<br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        R.modify(R.slot($, "log"), ".", "⟪021549⟫<br>");
        $.randomtype = c.table("BUFFALO/game/item.dice","randomtype__2");
        $.randomprop = c.table("BUFFALO/game/item.dice","randomprop__2");
        $.rtype = R.copy(c.f.array_rand($.randomtype));
        $.itm0 = "⟦i02649⟧";
        $.itmpara0 = "";
        $.itmk0 = R.copy(R.at($.randomtype, $.rtype));
        _loop4: for (($.i = 0); R.bool(((R.cmp($.i, 10) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.itemrandomproproll = R.copy(c.f.diceroll(c.f.count($.randomprop)));
          R.modify(R.slot($, "itmsk0"), ".", R.at($.randomprop, $.itemrandomproproll));
        }
        $.itme0 = R.copy(c.f.diceroll((R.num(R.at($.clbpara, "randver3")) * R.num(3))));
        $.itms0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver2")));
        if (R.bool(R.eq($.itme0, 0))) {
          $.itme0 = 1;
        }
        if (R.bool(R.eq($.itms0, 0))) {
          $.itms0 = 1;
        }
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 3)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021550⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021547⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02650⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021552⟫<br><br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem WHERE pls = '" + R.str($.pls) + "'")));
        $.itemnum = R.copy($.db.num_rows($.result));
        if (R.bool((R.cmp($.itemnum, 6) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021553⟫<br>");
          $.itm1 = R.copy(($.itm2 = R.copy(($.itm3 = R.copy(($.itm4 = R.copy(($.itm5 = R.copy(($.itm6 = "⟦i02074⟧"))))))))));
          $.itmk1 = R.copy(($.itmk2 = R.copy(($.itmk3 = R.copy(($.itmk4 = R.copy(($.itmk5 = R.copy(($.itmk6 = "🎲"))))))))));
          $.itme1 = R.copy(($.itme2 = R.copy(($.itme3 = R.copy(($.itme4 = R.copy(($.itme5 = R.copy(($.itme6 = 1))))))))));
          $.itms1 = R.copy(($.itms2 = R.copy(($.itms3 = R.copy(($.itms4 = R.copy(($.itms5 = R.copy(($.itms6 = 1))))))))));
          $.itmsk1 = R.copy(($.itmsk2 = R.copy(($.itmsk3 = R.copy(($.itmsk4 = R.copy(($.itmsk5 = R.copy(($.itmsk6 = ""))))))))));
          $.itmpara0 = R.copy(($.itmpara1 = R.copy(($.itmpara2 = R.copy(($.itmpara3 = R.copy(($.itmpara4 = R.copy(($.itmpara5 = R.copy(($.itmpara6 = ""))))))))))));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021554⟫<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm1 = R.copy(R.at($.mi, "itm"));
          $.itmk1 = R.copy(R.at($.mi, "itmk"));
          $.itme1 = R.copy(R.at($.mi, "itme"));
          $.itms1 = R.copy(R.at($.mi, "itms"));
          $.itmsk1 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara1 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm1)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm2 = R.copy(R.at($.mi, "itm"));
          $.itmk2 = R.copy(R.at($.mi, "itmk"));
          $.itme2 = R.copy(R.at($.mi, "itme"));
          $.itms2 = R.copy(R.at($.mi, "itms"));
          $.itmsk2 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara2 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm2)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm3 = R.copy(R.at($.mi, "itm"));
          $.itmk3 = R.copy(R.at($.mi, "itmk"));
          $.itme3 = R.copy(R.at($.mi, "itme"));
          $.itms3 = R.copy(R.at($.mi, "itms"));
          $.itmsk3 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara3 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm3)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm4 = R.copy(R.at($.mi, "itm"));
          $.itmk4 = R.copy(R.at($.mi, "itmk"));
          $.itme4 = R.copy(R.at($.mi, "itme"));
          $.itms4 = R.copy(R.at($.mi, "itms"));
          $.itmsk4 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara4 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm4)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm5 = R.copy(R.at($.mi, "itm"));
          $.itmk5 = R.copy(R.at($.mi, "itmk"));
          $.itme5 = R.copy(R.at($.mi, "itme"));
          $.itms5 = R.copy(R.at($.mi, "itms"));
          $.itmsk5 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara5 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm5)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm6 = R.copy(R.at($.mi, "itm"));
          $.itmk6 = R.copy(R.at($.mi, "itmk"));
          $.itme6 = R.copy(R.at($.mi, "itme"));
          $.itms6 = R.copy(R.at($.mi, "itms"));
          $.itmsk6 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara6 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm6)+'</span>'})+"<br>");
        }
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 3)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021546⟫<br>");
          $.itm0 = "⟦i02650⟧";
          $.itmpara0 = "";
          $.itmk0 = "🎲";
          $.itme0 = R.copy(($.itms0 = 1));
          $.itmsk0 = "";
        }
      } else if (R.bool(R.eq($.itm, "⟦i00154⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021556⟫<br><br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem")));
        $.itemnum = R.copy($.db.num_rows($.result));
        if (R.bool((R.cmp($.itemnum, 6) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021553⟫<br>");
          $.itm1 = R.copy(($.itm2 = R.copy(($.itm3 = R.copy(($.itm4 = R.copy(($.itm5 = R.copy(($.itm6 = "⟦i00152⟧"))))))))));
          $.itmk1 = R.copy(($.itmk2 = R.copy(($.itmk3 = R.copy(($.itmk4 = R.copy(($.itmk5 = R.copy(($.itmk6 = "🎲"))))))))));
          $.itme1 = R.copy(($.itme2 = R.copy(($.itme3 = R.copy(($.itme4 = R.copy(($.itme5 = R.copy(($.itme6 = 1))))))))));
          $.itms1 = R.copy(($.itms2 = R.copy(($.itms3 = R.copy(($.itms4 = R.copy(($.itms5 = R.copy(($.itms6 = 1))))))))));
          $.itmsk1 = R.copy(($.itmsk2 = R.copy(($.itmsk3 = R.copy(($.itmsk4 = R.copy(($.itmsk5 = R.copy(($.itmsk6 = ""))))))))));
          $.itmpara1 = R.copy(($.itmpara2 = R.copy(($.itmpara3 = R.copy(($.itmpara4 = R.copy(($.itmpara5 = R.copy(($.itmpara6 = ""))))))))));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021554⟫<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm1 = R.copy(R.at($.mi, "itm"));
          $.itmk1 = R.copy(R.at($.mi, "itmk"));
          $.itme1 = R.copy(R.at($.mi, "itme"));
          $.itms1 = R.copy(R.at($.mi, "itms"));
          $.itmsk1 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara1 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm1)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm2 = R.copy(R.at($.mi, "itm"));
          $.itmk2 = R.copy(R.at($.mi, "itmk"));
          $.itme2 = R.copy(R.at($.mi, "itme"));
          $.itms2 = R.copy(R.at($.mi, "itms"));
          $.itmsk2 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara2 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm2)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm3 = R.copy(R.at($.mi, "itm"));
          $.itmk3 = R.copy(R.at($.mi, "itmk"));
          $.itme3 = R.copy(R.at($.mi, "itme"));
          $.itms3 = R.copy(R.at($.mi, "itms"));
          $.itmsk3 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara3 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm3)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm4 = R.copy(R.at($.mi, "itm"));
          $.itmk4 = R.copy(R.at($.mi, "itmk"));
          $.itme4 = R.copy(R.at($.mi, "itme"));
          $.itms4 = R.copy(R.at($.mi, "itms"));
          $.itmsk4 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara4 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm4)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm5 = R.copy(R.at($.mi, "itm"));
          $.itmk5 = R.copy(R.at($.mi, "itmk"));
          $.itme5 = R.copy(R.at($.mi, "itme"));
          $.itms5 = R.copy(R.at($.mi, "itms"));
          $.itmsk5 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara5 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm5)+'</span>'})+"<br>");
          $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
          $.db.data_seek($.result, $.itemno);
          $.mi = R.copy($.db.fetch_array($.result));
          $.itm6 = R.copy(R.at($.mi, "itm"));
          $.itmk6 = R.copy(R.at($.mi, "itmk"));
          $.itme6 = R.copy(R.at($.mi, "itme"));
          $.itms6 = R.copy(R.at($.mi, "itms"));
          $.itmsk6 = R.copy(R.at($.mi, "itmsk"));
          $.itmpara6 = R.copy(R.at($.mi,"itmpara") ?? "");
          $.iid = R.copy(R.at($.mi, "iid"));
          $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
          R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm6)+'</span>'})+"<br>");
        }
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 4)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021546⟫<br>");
          $.itm0 = "⟦i00154⟧";
          $.itmpara0 = "";
          $.itmk0 = "🎲";
          $.itme0 = R.copy(($.itms0 = 1));
          $.itmsk0 = "";
        }
      } else if (R.bool(R.eq($.itm, "⟦i00156⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021544⟫<br><br>⟪021557⟫<br><br>");
        c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
        $.chosenone = 1;
        if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver1"), 77)) || R.bool(R.eq(R.at($.clbpara, "randver1"), 111))))) {
          R.modify(R.slot($, "chosenone"), "+", 1);
        }
        if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver2"), 233)) || R.bool(R.eq(R.at($.clbpara, "randver2"), 211))))) {
          R.modify(R.slot($, "chosenone"), "+", 1);
        }
        if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver3"), 573)) || R.bool(R.eq(R.at($.clbpara, "randver2"), 765))))) {
          R.modify(R.slot($, "chosenone"), "+", 1);
        }
        R.modify(R.slot($, "log"), ".", "⟪021558⟫<br>");
        $.tvalue = R.copy(c.f.round(R.arithmetic(R.add(R.add($.mhp, $.msp), $.mss), "/", 2)));
        $.hp = R.copy(($.mhp = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone))));
        $.sp = R.copy(($.msp = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone))));
        $.mss = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone));
        $.ss = R.copy(c.f.round(R.arithmetic($.mss, "/", 2)));
        R.modify(R.slot($, "log"), ".", "⟪021559⟫<br>");
        $.avalue = R.copy(c.f.round(R.arithmetic(R.add($.att, $.def), "/", 1.5)));
        $.att = (R.num(R.add(c.f.diceroll($.avalue), 1)) * R.num($.chosenone));
        $.def = (R.num(R.add(c.f.diceroll($.avalue), 1)) * R.num($.chosenone));
        R.modify(R.slot($, "log"), ".", "⟪021560⟫<br>");
        $.wvalue = R.copy(c.f.round(R.arithmetic(R.add(R.add(R.add(R.add(R.add($.wp, $.wk), $.wd), $.wc), $.wg), $.wf), "/", 4)));
        $.wp = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        $.wk = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        $.wd = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        $.wc = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        $.wg = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        $.wf = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
        R.modify(R.slot($, "log"), ".", "⟪021561⟫<br>");
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver2")));
        if (R.bool((R.cmp($.dicebreak, R.at($.clbpara, "randver1")) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021546⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021547⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i03198⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021563⟫<br>⟪021562⟫<br>");
        if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 64) > 0))) {
          c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
          $.rand_e = R.list([R.copy($.wepe), R.copy($.wep2e), R.copy($.arbe), R.copy($.arhe), R.copy($.arae), R.copy($.arfe)]);
          $.rand_s = R.list([R.copy($.weps), R.copy($.wep2s), R.copy($.arbs), R.copy($.arhs), R.copy($.aras), R.copy($.arfs)]);
          $.etotal = R.copy(c.f.round(R.arithmetic(R.add(R.add(R.add(R.add(R.add($.wepe, $.wep2e), $.arbe), $.arhe), $.arae), $.arfe), "/", 2)));
          $.stotal = R.copy(c.f.round(R.arithmetic(R.add(R.add(R.add(R.add(R.add($.weps, $.wep2s), $.arbs), $.arhs), $.aras), $.arfs), "/", 2)));
          const _loop5Source = $.rand_s;
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.key = _loop5Key;
            R.alias(R.slot($, "value"), R.slot(_loop5Source, _loop5Key));
            if (R.bool(!R.eq($.value, 0))) {
              $.value = R.copy(c.f.diceroll($.stotal));
              if (R.bool(R.eq($.value, 0))) {
                $.value = 1;
              }
            }
          }
          const _loop6Source = $.rand_e;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.key = _loop6Key;
            R.alias(R.slot($, "value"), R.slot(_loop6Source, _loop6Key));
            if (R.bool(!R.eq($.value, 0))) {
              $.value = R.copy(c.f.diceroll($.etotal));
              if (R.bool(R.eq($.value, 0))) {
                $.value = 1;
              }
            }
          }
          $.wepe = (R.num(R.at($.rand_e, 0)) * R.num(2));
          $.wep2e = (R.num(R.at($.rand_e, 1)) * R.num(2));
          $.arbe = (R.num(R.at($.rand_e, 2)) * R.num(2));
          $.arhe = (R.num(R.at($.rand_e, 3)) * R.num(2));
          $.arae = (R.num(R.at($.rand_e, 4)) * R.num(2));
          $.arfe = (R.num(R.at($.rand_e, 5)) * R.num(2));
          $.weps = (R.num(R.at($.rand_s, 0)) * R.num(2));
          $.wep2s = (R.num(R.at($.rand_s, 1)) * R.num(2));
          $.arbs = (R.num(R.at($.rand_s, 2)) * R.num(2));
          $.arhs = (R.num(R.at($.rand_s, 3)) * R.num(2));
          $.aras = (R.num(R.at($.rand_s, 4)) * R.num(2));
          $.arfs = (R.num(R.at($.rand_s, 5)) * R.num(2));
          R.modify(R.slot($, "log"), ".", "⟪021545⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021564⟫<br>");
        }
        if (R.bool((R.cmp(R.at($.clbpara, "randver2"), 128) > 0))) {
          c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "mapitem")));
          $.itemnum = R.copy($.db.num_rows($.result));
          if (R.bool((R.cmp($.itemnum, 6) <= 0))) {
            R.modify(R.slot($, "log"), ".", "⟪021553⟫<br>");
            $.itm1 = R.copy(($.itm2 = R.copy(($.itm3 = R.copy(($.itm4 = R.copy(($.itm5 = R.copy(($.itm6 = "⟦i02074⟧"))))))))));
            $.itmk1 = R.copy(($.itmk2 = R.copy(($.itmk3 = R.copy(($.itmk4 = R.copy(($.itmk5 = R.copy(($.itmk6 = "🎲"))))))))));
            $.itme1 = R.copy(($.itme2 = R.copy(($.itme3 = R.copy(($.itme4 = R.copy(($.itme5 = R.copy(($.itme6 = 1))))))))));
            $.itms1 = R.copy(($.itms2 = R.copy(($.itms3 = R.copy(($.itms4 = R.copy(($.itms5 = R.copy(($.itms6 = 1))))))))));
            $.itmsk1 = R.copy(($.itmsk2 = R.copy(($.itmsk3 = R.copy(($.itmsk4 = R.copy(($.itmsk5 = R.copy(($.itmsk6 = ""))))))))));
            $.itmpara1 = R.copy(($.itmpara2 = R.copy(($.itmpara3 = R.copy(($.itmpara4 = R.copy(($.itmpara5 = R.copy(($.itmpara6 = ""))))))))));
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021554⟫<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm1 = R.copy(R.at($.mi, "itm"));
            $.itmk1 = R.copy(R.at($.mi, "itmk"));
            $.itme1 = R.copy(R.at($.mi, "itme"));
            $.itms1 = R.copy(R.at($.mi, "itms"));
            $.itmsk1 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara1 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm1)+'</span>'})+"<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm2 = R.copy(R.at($.mi, "itm"));
            $.itmk2 = R.copy(R.at($.mi, "itmk"));
            $.itme2 = R.copy(R.at($.mi, "itme"));
            $.itms2 = R.copy(R.at($.mi, "itms"));
            $.itmsk2 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara2 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm2)+'</span>'})+"<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm3 = R.copy(R.at($.mi, "itm"));
            $.itmk3 = R.copy(R.at($.mi, "itmk"));
            $.itme3 = R.copy(R.at($.mi, "itme"));
            $.itms3 = R.copy(R.at($.mi, "itms"));
            $.itmsk3 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara3 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm3)+'</span>'})+"<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm4 = R.copy(R.at($.mi, "itm"));
            $.itmk4 = R.copy(R.at($.mi, "itmk"));
            $.itme4 = R.copy(R.at($.mi, "itme"));
            $.itms4 = R.copy(R.at($.mi, "itms"));
            $.itmsk4 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara4 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm4)+'</span>'})+"<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm5 = R.copy(R.at($.mi, "itm"));
            $.itmk5 = R.copy(R.at($.mi, "itmk"));
            $.itme5 = R.copy(R.at($.mi, "itme"));
            $.itms5 = R.copy(R.at($.mi, "itms"));
            $.itmsk5 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara5 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm5)+'</span>'})+"<br>");
            $.itemno = R.copy(c.f.rand(0, (R.num($.itemnum) - R.num(1))));
            $.db.data_seek($.result, $.itemno);
            $.mi = R.copy($.db.fetch_array($.result));
            $.itm6 = R.copy(R.at($.mi, "itm"));
            $.itmk6 = R.copy(R.at($.mi, "itmk"));
            $.itme6 = R.copy(R.at($.mi, "itme"));
            $.itms6 = R.copy(R.at($.mi, "itms"));
            $.itmsk6 = R.copy(R.at($.mi, "itmsk"));
            $.itmpara6 = R.copy(R.at($.mi,"itmpara") ?? "");
            $.iid = R.copy(R.at($.mi, "iid"));
            $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem WHERE iid='" + R.str($.iid) + "'"));
            R.modify(R.slot($,"log"),".",event("actionGain",{item:'<span class="yellow">'+R.str($.itm6)+'</span>'})+"<br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021564⟫<br>");
        }
        if (R.bool((R.cmp(R.at($.clbpara, "randver3"), 1024) < 0))) {
          c.f.fortunecookie1(c.f.diceroll(R.at($.clbpara, "randver1")));
          $.chosenone = 3;
          if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver1"), 77)) || R.bool(R.eq(R.at($.clbpara, "randver1"), 111))))) {
            R.modify(R.slot($, "chosenone"), "+", 2);
          }
          if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver2"), 233)) || R.bool(R.eq(R.at($.clbpara, "randver2"), 211))))) {
            R.modify(R.slot($, "chosenone"), "+", 2);
          }
          if (R.bool((R.bool(R.eq(R.at($.clbpara, "randver3"), 573)) || R.bool(R.eq(R.at($.clbpara, "randver2"), 765))))) {
            R.modify(R.slot($, "chosenone"), "+", 2);
          }
          R.modify(R.slot($, "log"), ".", "⟪021558⟫<br>");
          $.tvalue = R.add(R.add($.mhp, $.msp), $.mss);
          $.hp = R.copy(($.mhp = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone))));
          $.sp = R.copy(($.msp = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone))));
          $.mss = (R.num(R.add(c.f.diceroll($.tvalue), 1)) * R.num($.chosenone));
          $.ss = R.copy(c.f.round(R.arithmetic($.mss, "/", 2)));
          R.modify(R.slot($, "log"), ".", "⟪021559⟫<br>");
          $.avalue = R.add($.att, $.def);
          $.att = (R.num(R.add(c.f.diceroll($.avalue), 1)) * R.num($.chosenone));
          $.def = (R.num(R.add(c.f.diceroll($.avalue), 1)) * R.num($.chosenone));
          R.modify(R.slot($, "log"), ".", "⟪021560⟫<br>");
          $.wvalue = R.add(R.add(R.add(R.add(R.add($.wp, $.wk), $.wd), $.wc), $.wg), $.wf);
          $.wp = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          $.wk = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          $.wd = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          $.wc = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          $.wg = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          $.wf = (R.num(R.add(c.f.diceroll($.wvalue), 1)) * R.num($.chosenone));
          R.modify(R.slot($, "log"), ".", "⟪021561⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021564⟫<br>");
        }
        $.dicebreak = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.dicebreak, R.arithmetic(R.at($.clbpara, "randver1"), "/", 3)) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021565⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021547⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fortune.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dice.func.php")), $, true, true);
  return 1;
}
