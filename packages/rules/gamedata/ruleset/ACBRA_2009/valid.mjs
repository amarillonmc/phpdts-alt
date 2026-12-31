import {event} from "../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ACBRA_2009/valid.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("makeclub", function rule_makeclub(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 0))))))))));
      $.dice = R.copy(c.f.rand(0, 149));
      if (R.bool((R.cmp($.dice, 15) < 0))) {
        $.club = 1;
        $.wp = 25;
      } else if (R.bool((R.cmp($.dice, 30) < 0))) {
        $.club = 2;
        $.wk = 25;
      } else if (R.bool((R.cmp($.dice, 45) < 0))) {
        $.club = 3;
        $.wc = 25;
      } else if (R.bool((R.cmp($.dice, 60) < 0))) {
        $.club = 4;
        $.wg = 25;
      } else if (R.bool((R.cmp($.dice, 75) < 0))) {
        $.club = 5;
        $.wd = 25;
      } else if (R.bool((R.cmp($.dice, 80) < 0))) {
        $.club = 6;
      } else if (R.bool((R.cmp($.dice, 85) < 0))) {
        $.club = 7;
      } else if (R.bool((R.cmp($.dice, 90) < 0))) {
        $.club = 8;
      } else if (R.bool((R.cmp($.dice, 115) < 0))) {
        $.club = 9;
        $.wf = 25;
      } else if (R.bool((R.cmp($.dice, 120) < 0))) {
        $.club = 10;
      } else if (R.bool((R.cmp($.dice, 125) < 0))) {
        $.club = 11;
        $.money = 5000;
      } else if (R.bool((R.cmp($.dice, 135) < 0))) {
        $.club = 12;
        $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 10))))))))));
      } else if (R.bool((R.cmp($.dice, 145) < 0))) {
        $.club = 13;
        $.mhp = R.add($.mhp, 100);
      } else if (R.bool((R.cmp($.dice, 150) < 0))) {
        $.club = 14;
        $.msp = R.add($.msp, 150);
      } else {
        $.club = R.copy(c.f.makeclub());
      }
      return $.club;
      return null;
    } finally { R.release($); }
  });
  c.f.define("CURSCRIPT", "valid");
  c.include("./include/common.inc.php", $, true, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/gamedata/ruleset/ACBRA_2009/valid.php", 7);
  }
  if (R.bool((R.cmp($.gamestate, 20) < 0))) {
    c.f.gexit(R.at($._ERROR, "no_start"), "/gamedata/ruleset/ACBRA_2009/valid.php", 8);
  }
  if (R.bool((R.cmp($.gamestate, 30) >= 0))) {
    c.f.gexit(R.at($._ERROR, "valid_stop"), "/gamedata/ruleset/ACBRA_2009/valid.php", 9);
  }
  $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
  if (R.bool(!R.bool($.db.num_rows($.result)))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/gamedata/ruleset/ACBRA_2009/valid.php", 12);
  }
  $.udata = R.copy($.db.fetch_array($.result));
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/gamedata/ruleset/ACBRA_2009/valid.php", 14);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/gamedata/ruleset/ACBRA_2009/valid.php", 15);
  }
  if (R.bool(R.eq($.mode, "enter"))) {
    if (R.bool($.iplimit)) {
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "users AS u, " + R.str($.tablepre) + "players AS p WHERE u.ip='" + R.str(R.at($.udata, "ip")) + "' AND ( u.username=p.name AND p.type=0 AND p.hp>0)")));
      if (R.bool((R.cmp($.db.num_rows($.result), $.iplimit) >= 0))) {
        c.f.gexit(R.at($._ERROR, "ip_limit"), "/gamedata/ruleset/ACBRA_2009/valid.php", 20);
      }
    }
    $.motto = R.copy(c.f.addslashes($.motto));
    $.killmsg = R.copy(c.f.addslashes($.killmsg));
    $.lastword = R.copy(c.f.addslashes($.lastword));
    $.db.query((R.str((R.str(("UPDATE " + R.str($.tablepre) + "users SET gender='" + R.str($.gender) + "', icon='" + R.str($.icon) + "', motto='" + R.str($.motto) + "', killmsg='" + R.str($.killmsg) + "', lastword='" + R.str($.lastword) + "' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
    if (R.bool((R.cmp($.validnum, $.validlimit) >= 0))) {
      c.f.gexit(R.at($._ERROR, "player_limit"), "/gamedata/ruleset/ACBRA_2009/valid.php", 28);
    }
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
    if (R.bool($.db.num_rows($.result))) {
      c.f.gexit(R.at($._ERROR, "player_exist"), "/gamedata/ruleset/ACBRA_2009/valid.php", 32);
    }
    R.increment(R.slot($, "validnum"), 1, true);
    R.increment(R.slot($, "alivenum"), 1, true);
    $.name = R.copy($.cuser);
    $.pass = R.copy($.cpass);
    $.gd = R.copy($.gender);
    $.type = 0;
    $.endtime = R.copy($.now);
    $.sNo = R.copy($.validnum);
    $.hp = R.copy(($.mhp = R.copy($.hplimit)));
    $.sp = R.copy(($.msp = R.copy($.splimit)));
    $.rand = R.copy(c.f.rand(0, 15));
    $.att = R.add(95, $.rand);
    $.def = (R.num(105) - R.num($.rand));
    $.pls = 0;
    $.killnum = 0;
    $.lvl = 0;
    $.exp = (R.num($.areanum) * R.num(10));
    $.money = 200;
    $.rage = 0;
    $.pose = 0;
    $.tactic = 0;
    $.icon = R.copy((R.bool($.icon) ? $.icon : c.f.rand(1, $.iconlimit)));
    $.club = R.copy(c.f.makeclub());
    $.arb = R.copy((R.bool(R.eq($.gd, "m")) ? "⟦i03290⟧" : "⟦i03291⟧"));
    $.arbk = "DB";
    $.arbe = 5;
    $.arbs = 30;
    $.arh = R.copy(($.ara = R.copy(($.arf = R.copy(($.art = ""))))));
    $.arhk = R.copy(($.arak = R.copy(($.arfk = R.copy(($.artk = ""))))));
    $.arhe = R.copy(($.arae = R.copy(($.arfe = R.copy(($.arte = 0))))));
    $.arhs = R.copy(($.aras = R.copy(($.arfs = R.copy(($.arts = 0))))));
    _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 6) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      R.child(R.slot($, "itm"), $.i).value = R.copy((R.child(R.slot($, "itmk"), $.i).value = R.copy((R.child(R.slot($, "itmsk"), $.i).value = ""))));
      R.child(R.slot($, "itme"), $.i).value = R.copy((R.child(R.slot($, "itms"), $.i).value = 0));
    }
    R.child(R.slot($, "itm"), 1).value = "⟦i00947⟧";
    R.child(R.slot($, "itmk"), 1).value = "HH";
    R.child(R.slot($, "itme"), 1).value = 100;
    R.child(R.slot($, "itms"), 1).value = 30;
    R.child(R.slot($, "itm"), 2).value = "⟦i01930⟧";
    R.child(R.slot($, "itmk"), 2).value = "HS";
    R.child(R.slot($, "itme"), 2).value = 100;
    R.child(R.slot($, "itms"), 2).value = 30;
    $.weplist = R.copy(c.f.openfile(c.f.config("stwep", $.gamecfg)));
    _loop2: do {
      c.tick();
      $.index = R.copy(c.f.rand(1, (R.num(c.f.count($.weplist)) - R.num(1))));
      ((_items3) => {
        $.wep = R.copy(R.at(_items3, 0));
        $.wepk = R.copy(R.at(_items3, 1));
        $.wepe = R.copy(R.at(_items3, 2));
        $.weps = R.copy(R.at(_items3, 3));
        return _items3;
      })(R.copy(c.f.explode(",", R.at($.weplist, $.index))));
    } while (R.bool(!R.bool($.wepk)));
    $.stitemlist = R.copy(c.f.openfile(c.f.config("stitem", $.gamecfg)));
    _loop4: do {
      c.tick();
      $.index = R.copy(c.f.rand(1, (R.num(c.f.count($.stitemlist)) - R.num(1))));
      ((_items5) => {
        R.child(R.slot($, "itm"), 3).value = R.copy(R.at(_items5, 0));
        R.child(R.slot($, "itmk"), 3).value = R.copy(R.at(_items5, 1));
        R.child(R.slot($, "itme"), 3).value = R.copy(R.at(_items5, 2));
        R.child(R.slot($, "itms"), 3).value = R.copy(R.at(_items5, 3));
        return _items5;
      })(R.copy(c.f.explode(",", R.at($.stitemlist, $.index))));
    } while (R.bool(!R.bool(R.at($.itmk, 3))));
    _loop6: do {
      c.tick();
      $.index = R.copy(c.f.rand(1, (R.num(c.f.count($.stitemlist)) - R.num(1))));
      ((_items7) => {
        R.child(R.slot($, "itm"), 4).value = R.copy(R.at(_items7, 0));
        R.child(R.slot($, "itmk"), 4).value = R.copy(R.at(_items7, 1));
        R.child(R.slot($, "itme"), 4).value = R.copy(R.at(_items7, 2));
        R.child(R.slot($, "itms"), 4).value = R.copy(R.at(_items7, 3));
        return _items7;
      })(R.copy(c.f.explode(",", R.at($.stitemlist, $.index))));
    } while (R.bool((R.bool(!R.bool(R.at($.itmk, 4))) || R.bool(R.eq(R.at($.itmk, 3), R.at($.itmk, 4))))));
    if (R.bool(R.eq(c.f.strpos($.wepk, "WG"), 0, true))) {
      R.child(R.slot($, "itm"), 3).value = "⟦i01331⟧";
      R.child(R.slot($, "itmk"), 3).value = "GB";
      R.child(R.slot($, "itme"), 3).value = 1;
      R.child(R.slot($, "itms"), 3).value = 12;
    }
    $.state = 0;
    $.bid = 0;
    $.inf = R.copy(($.teamID = R.copy(($.teamPass = ""))));
    $.db.query(("INSERT INTO " + R.str($.tablepre) + "players (name,pass,type,endtime,gd,sNo,icon,club,hp,mhp,sp,msp,att,def,pls,lvl,`exp`,money,bid,inf,rage,pose,tactic,killnum,state,wp,wk,wg,wc,wd,teamID,teamPass,wep,wepk,wepe,weps,arb,arbk,arbe,arbs,arh,arhk,arhe,arhs,ara,arak,arae,aras,arf,arfk,arfe,arfs,art,artk,arte,arts,itm0,itmk0,itme0,itms0,itm1,itmk1,itme1,itms1,itm2,itmk2,itme2,itms2,itm3,itmk3,itme3,itms3,itm4,itmk4,itme4,itms4,itm5,itmk5,itme5,itms5) VALUES ('" + R.str($.name) + "','" + R.str($.pass) + "','" + R.str($.type) + "','" + R.str($.endtime) + "','" + R.str($.gd) + "','" + R.str($.sNo) + "','" + R.str($.icon) + "','" + R.str($.club) + "','" + R.str($.hp) + "','" + R.str($.mhp) + "','" + R.str($.sp) + "','" + R.str($.msp) + "','" + R.str($.att) + "','" + R.str($.def) + "','" + R.str($.pls) + "','" + R.str($.lvl) + "','" + R.str($.exp) + "','" + R.str($.money) + "','" + R.str($.bid) + "','" + R.str($.inf) + "','" + R.str($.rage) + "','" + R.str($.pose) + "','" + R.str($.tactic) + "','" + R.str($.state) + "','" + R.str($.killnum) + "','" + R.str($.wp) + "','" + R.str($.wk) + "','" + R.str($.wg) + "','" + R.str($.wc) + "','" + R.str($.wd) + "','" + R.str($.teamID) + "','" + R.str($.teamPass) + "','" + R.str($.wep) + "','" + R.str($.wepk) + "','" + R.str($.wepe) + "','" + R.str($.weps) + "','" + R.str($.arb) + "','" + R.str($.arbk) + "','" + R.str($.arbe) + "','" + R.str($.arbs) + "','" + R.str($.arh) + "','" + R.str($.arhk) + "','" + R.str($.arhe) + "','" + R.str($.arhs) + "','" + R.str($.ara) + "','" + R.str($.arak) + "','" + R.str($.arae) + "','" + R.str($.aras) + "','" + R.str($.arf) + "','" + R.str($.arfk) + "','" + R.str($.arfe) + "','" + R.str($.arfs) + "','" + R.str($.art) + "','" + R.str($.artk) + "','" + R.str($.arte) + "','" + R.str($.arts) + "','" + R.str(R.at($.itm, 0)) + "','" + R.str(R.at($.itmk, 0)) + "','" + R.str(R.at($.itme, 0)) + "','" + R.str(R.at($.itms, 0)) + "','" + R.str(R.at($.itm, 1)) + "','" + R.str(R.at($.itmk, 1)) + "','" + R.str(R.at($.itme, 1)) + "','" + R.str(R.at($.itms, 1)) + "','" + R.str(R.at($.itm, 2)) + "','" + R.str(R.at($.itmk, 2)) + "','" + R.str(R.at($.itme, 2)) + "','" + R.str(R.at($.itms, 2)) + "','" + R.str(R.at($.itm, 3)) + "','" + R.str(R.at($.itmk, 3)) + "','" + R.str(R.at($.itme, 3)) + "','" + R.str(R.at($.itms, 3)) + "','" + R.str(R.at($.itm, 4)) + "','" + R.str(R.at($.itmk, 4)) + "','" + R.str(R.at($.itme, 4)) + "','" + R.str(R.at($.itms, 4)) + "','" + R.str(R.at($.itm, 5)) + "','" + R.str(R.at($.itmk, 5)) + "','" + R.str(R.at($.itme, 5)) + "','" + R.str(R.at($.itms, 5)) + "')"));
    $.db.query(("UPDATE " + R.str($.tablepre) + "users SET lastgame='" + R.str($.gamenum) + "' WHERE username='" + R.str($.name) + "'"));
    c.f.addnews($.now, "newpc", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip);
    $.gamestate = R.copy((R.bool((R.cmp($.validnum, $.validlimit) < 0)) ? 20 : 30));
    c.f.save_gameinfo();
    c.include(c.f.template("validover"), $, false, false);
  } else if (R.bool(R.eq($.mode, "notice"))) {
    c.include(c.f.template("notice"), $, false, false);
  } else {
    R.extract($, $.udata);
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
    if (R.bool($.db.num_rows($.result))) {
      c.f.header("Location: game.php");
      c.exit(null);
    }
    if (R.bool((R.cmp($.validnum, $.validlimit) >= 0))) {
      c.f.gexit(R.at($._ERROR, "player_limit"), "/gamedata/ruleset/ACBRA_2009/valid.php", 112);
    }
    $.iconarray = R.record();
    _loop8: for (($.n = 0); R.bool(((R.cmp($.n, $.iconlimit) <= 0))); R.increment(R.slot($, "n"), 1, true)) {
      c.tick();
      if (R.bool(R.eq($.icon, $.n))) {
        R.child(R.slot($, "iconarray")).value = (R.str((R.str((R.str((R.str("<OPTION value=") + R.str($.n))) + R.str(" selected>"))) + R.str($.n))) + R.str("</OPTION>"));
      } else {
        R.child(R.slot($, "iconarray")).value = (R.str((R.str((R.str((R.str("<OPTION value=") + R.str($.n))) + R.str(" >"))) + R.str($.n))) + R.str("</OPTION>"));
      }
    }
    c.include(c.f.template("valid"), $, false, false);
  }
  c.emit("\n\n");
  return 1;
}
