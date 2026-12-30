// BUFFALO · include/game/item.synthesis.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_synthesis", function rule_item_synthesis(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itmk, "ZA"))) {
        if (R.bool(R.eq($.itm, "⟦i02045⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪022022⟫<br>⟪022019⟫<br>⟪022020⟫<br>⟪022021⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022023⟫')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022024⟫')"));
          $.kitm1 = "⟦i02936⟧";
          $.kitm2 = "⟦i02937⟧";
          $.kitm3 = "⟦i02938⟧";
          $.rndpls1 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls2 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls3 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm1) + "', 'XA', '1', '1', '', '" + R.str($.rndpls1) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm2) + "', 'XA', '1', '1', '', '" + R.str($.rndpls2) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm3) + "', 'XA', '1', '1', '', '" + R.str($.rndpls3) + "')"));
          $.plsname1 = R.copy(R.at($.plsinfo, $.rndpls1));
          $.plsname2 = R.copy(R.at($.plsinfo, $.rndpls2));
          $.plsname3 = R.copy(R.at($.plsinfo, $.rndpls3));
          R.modify(R.slot($, "log"), ".", ("⟪022025⟫<br><span class=\"clan\">⟪022026⟫" + R.str($.kitm1) + "⟪025707⟫" + R.str($.kitm2) + "⟪001951⟫" + R.str($.kitm3) + "⟪022027⟫" + R.str($.plsname1) + "⟪025707⟫" + R.str($.plsname2) + "⟪001951⟫" + R.str($.plsname3) + "⟪025703⟫<br>⟪022028⟫</span>"));
          R.modify(R.slot($, "log"), ".", "<br>⟪022029⟫");
        } else if (R.bool(R.eq($.itm, "⟦i01328⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪022032⟫<br>⟪022030⟫<br>⟪022031⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022023⟫')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022024⟫')"));
          $.kitm1 = "⟦i02939⟧";
          $.kitm2 = "⟦i02940⟧";
          $.kitm3 = "⟦i02941⟧";
          $.rndpls1 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls2 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls3 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm1) + "', 'XB', '1', '1', '', '" + R.str($.rndpls1) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm2) + "', 'XB', '1', '1', '', '" + R.str($.rndpls2) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm3) + "', 'XB', '1', '1', '', '" + R.str($.rndpls3) + "')"));
          $.plsname1 = R.copy(R.at($.plsinfo, $.rndpls1));
          $.plsname2 = R.copy(R.at($.plsinfo, $.rndpls2));
          $.plsname3 = R.copy(R.at($.plsinfo, $.rndpls3));
          R.modify(R.slot($, "log"), ".", ("⟪022033⟫<br><span class=\"lime\">⟪022034⟫" + R.str($.kitm1) + "⟪025707⟫" + R.str($.kitm2) + "⟪001951⟫" + R.str($.kitm3) + "⟪022027⟫" + R.str($.plsname1) + "⟪025707⟫" + R.str($.plsname2) + "⟪001951⟫" + R.str($.plsname3) + "⟪025703⟫<br>⟪022035⟫</span>"));
          R.modify(R.slot($, "log"), ".", "<br>⟪022029⟫");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022036⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022023⟫')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021827⟫','','⟪022024⟫')"));
          $.kitm1 = "⟦i02942⟧";
          $.kitm2 = "⟦i02943⟧";
          $.kitm3 = "⟦i02944⟧";
          $.rndpls1 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls2 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.rndpls3 = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm1) + "', 'XC', '1', '1', '', '" + R.str($.rndpls1) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm2) + "', 'XC', '1', '1', '', '" + R.str($.rndpls2) + "')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.kitm3) + "', 'XC', '1', '1', '', '" + R.str($.rndpls3) + "')"));
          $.plsname1 = R.copy(R.at($.plsinfo, $.rndpls1));
          $.plsname2 = R.copy(R.at($.plsinfo, $.rndpls2));
          $.plsname3 = R.copy(R.at($.plsinfo, $.rndpls3));
          R.modify(R.slot($, "log"), ".", ("⟪022033⟫<br><span class=\"lime\">⟪022034⟫" + R.str($.kitm1) + "⟪025707⟫" + R.str($.kitm2) + "⟪001951⟫" + R.str($.kitm3) + "⟪022027⟫" + R.str($.plsname1) + "⟪025707⟫" + R.str($.plsname2) + "⟪001951⟫" + R.str($.plsname3) + "⟪025703⟫<br>⟪022035⟫</span>"));
          R.modify(R.slot($, "log"), ".", "<br>⟪022029⟫");
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
