import {event} from "../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ACDTS_298SP4_AR/valid.php · f9b507c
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
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 0))))))))));
      $.dice = R.copy(c.f.rand(0, 105));
      if (R.bool((R.cmp($.dice, 10) < 0))) {
        $.club = 1;
        $.wp = 30;
      } else if (R.bool((R.cmp($.dice, 20) < 0))) {
        $.club = 2;
        $.wk = 30;
      } else if (R.bool((R.cmp($.dice, 30) < 0))) {
        $.club = 3;
        $.wc = 30;
      } else if (R.bool((R.cmp($.dice, 40) < 0))) {
        $.club = 4;
        $.wg = 30;
      } else if (R.bool((R.cmp($.dice, 50) < 0))) {
        $.club = 5;
        $.wd = 20;
      } else if (R.bool((R.cmp($.dice, 55) < 0))) {
        $.club = 6;
      } else if (R.bool((R.cmp($.dice, 60) < 0))) {
        $.club = 7;
      } else if (R.bool((R.cmp($.dice, 65) < 0))) {
        $.club = 8;
      } else if (R.bool((R.cmp($.dice, 75) < 0))) {
        $.club = 9;
        $.wf = 20;
      } else if (R.bool((R.cmp($.dice, 80) < 0))) {
        $.club = 10;
      } else if (R.bool((R.cmp($.dice, 85) < 0))) {
        $.club = 11;
        $.money = 500;
      } else if (R.bool((R.cmp($.dice, 90) < 0))) {
        $.club = 12;
        $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 50))))))))));
      } else if (R.bool((R.cmp($.dice, 95) < 0))) {
        $.club = 13;
        $.mhp = R.add($.mhp, 200);
        $.hp = R.copy($.mhp);
      } else if (R.bool((R.cmp($.dice, 100) < 0))) {
        $.club = 14;
        $.att = R.add($.att, 200);
        $.def = R.add($.def, 200);
      } else if (R.bool((R.cmp($.dice, 105) <= 0))) {
        $.club = 16;
      } else {
        $.club = R.copy(c.f.makeclub());
      }
      return $.club;
      return null;
    } finally { R.release($); }
  });
  c.f.define("CURSCRIPT", "valid");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/user.func.php", $, false, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 8);
  }
  if (R.bool((R.cmp($.gamestate, 20) < 0))) {
    c.f.gexit(R.at($._ERROR, "no_start"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 9);
  }
  $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
  if (R.bool(!R.bool($.db.num_rows($.result)))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 13);
  }
  $.udata = R.copy($.db.fetch_array($.result));
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 15);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 16);
  }
  if (R.bool((R.bool((R.bool((R.cmp($.gamestate, 30) >= 0)) && R.bool((R.cmp(R.at($.udata, "groupid"), 6) < 0)))) && R.bool(!R.eq($.cuser, $.gamefounder))))) {
    c.f.gexit(R.at($._ERROR, "valid_stop"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 19);
  }
  if (R.bool(R.eq($.mode, "enter"))) {
    if (R.bool($.iplimit)) {
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "users AS u, " + R.str($.tablepre) + "players AS p WHERE u.ip='" + R.str(R.at($.udata, "ip")) + "' AND ( u.username=p.name AND p.type=0)")));
      if (R.bool((R.cmp($.db.num_rows($.result), $.iplimit) > 0))) {
        c.f.gexit(R.at($._ERROR, "ip_limit"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 25);
      }
    }
    $.ip = R.copy(c.f.real_ip());
    $.db.query((R.str((R.str(("UPDATE " + R.str($.tablepre) + "users SET gender='" + R.str($.gender) + "', icon='" + R.str($.icon) + "', motto='" + R.str($.motto) + "', killmsg='" + R.str($.killmsg) + "', lastword='" + R.str($.lastword) + "' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
    if (R.bool((R.cmp($.validnum, $.validlimit) >= 0))) {
      c.f.gexit(R.at($._ERROR, "player_limit"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 31);
    }
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
    if (R.bool($.db.num_rows($.result))) {
      c.f.gexit(R.at($._ERROR, "player_exist"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 35);
    }
    if (R.bool((R.bool(!R.eq($.gender, "m", true)) && R.bool(!R.eq($.gender, "f", true))))) {
      $.gender = "m";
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
    $.exp = (R.num($.areanum) * R.num(20));
    $.money = 20;
    $.rage = 0;
    $.pose = 0;
    $.tactic = 0;
    $.icon = R.copy((R.bool($.icon) ? $.icon : c.f.rand(1, $.iconlimit)));
    $.club = R.copy(c.f.makeclub());
    $.arb = R.copy((R.bool(R.eq($.gd, "m")) ? "⟦i00007⟧" : "⟦i00009⟧"));
    $.arbk = "DB";
    $.arbe = 5;
    $.arbs = 15;
    $.arbsk = "";
    $.arh = R.copy(($.ara = R.copy(($.arf = R.copy(($.art = ""))))));
    $.arhk = R.copy(($.arak = R.copy(($.arfk = R.copy(($.artk = ""))))));
    $.arhsk = R.copy(($.arask = R.copy(($.arfsk = R.copy(($.artsk = ""))))));
    $.arhe = R.copy(($.arae = R.copy(($.arfe = R.copy(($.arte = 0))))));
    $.arhs = R.copy(($.aras = R.copy(($.arfs = R.copy(($.arts = 0))))));
    _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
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
        $.wepsk = R.copy(R.at(_items3, 4));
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
        R.child(R.slot($, "itmsk"), 3).value = R.copy(R.at(_items5, 4));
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
        R.child(R.slot($, "itmsk"), 4).value = R.copy(R.at(_items7, 4));
        return _items7;
      })(R.copy(c.f.explode(",", R.at($.stitemlist, $.index))));
    } while (R.bool((R.bool(!R.bool(R.at($.itmk, 4))) || R.bool(R.eq(R.at($.itmk, 3), R.at($.itmk, 4))))));
    if (R.bool(R.eq(c.f.strpos($.wepk, "WG"), 0, true))) {
      R.child(R.slot($, "itm"), 3).value = "⟦i00543⟧";
      R.child(R.slot($, "itmk"), 3).value = "GB";
      R.child(R.slot($, "itme"), 3).value = 1;
      R.child(R.slot($, "itms"), 3).value = 12;
      R.child(R.slot($, "itmsk"), 3).value = "";
    }
    if (R.bool(c.hasGrant("sandbox"))) {
      R.modify(R.slot($, "msp"), "+", 500);
      R.modify(R.slot($, "mhp"), "+", 500);
      R.modify(R.slot($, "hp"), "+", 500);
      R.modify(R.slot($, "sp"), "+", 500);
      R.modify(R.slot($, "att"), "+", 200);
      R.modify(R.slot($, "def"), "+", 200);
      R.modify(R.slot($, "exp"), "+", 3000);
      $.money = 20000;
      $.rage = 255;
      $.pose = 1;
      $.tactic = 3;
      R.child(R.slot($, "itm"), 1).value = "⟦i02566⟧";
      R.child(R.slot($, "itmk"), 1).value = "HB";
      R.child(R.slot($, "itme"), 1).value = 2000;
      R.child(R.slot($, "itms"), 1).value = 400;
      R.child(R.slot($, "itmsk"), 1).value = "";
      R.child(R.slot($, "itm"), 2).value = "⟦i01152⟧";
      R.child(R.slot($, "itmk"), 2).value = "EE";
      R.child(R.slot($, "itme"), 2).value = 50;
      R.child(R.slot($, "itms"), 2).value = 1;
      R.child(R.slot($, "itm"), 3).value = "⟦i02567⟧";
      R.child(R.slot($, "itmk"), 3).value = "ER";
      R.child(R.slot($, "itme"), 3).value = 32;
      R.child(R.slot($, "itms"), 3).value = 1;
      R.child(R.slot($, "itmsk"), 3).value = 2;
      R.child(R.slot($, "itm"), 4).value = "⟦i02019⟧";
      R.child(R.slot($, "itmk"), 4).value = "Y";
      R.child(R.slot($, "itme"), 4).value = 1;
      R.child(R.slot($, "itms"), 4).value = 30;
      R.child(R.slot($, "itmsk"), 4).value = "";
      R.child(R.slot($, "itm"), 5).value = "⟦i02568⟧";
      R.child(R.slot($, "itmk"), 5).value = "ME";
      R.child(R.slot($, "itme"), 5).value = 50;
      R.child(R.slot($, "itms"), 5).value = 12;
      R.child(R.slot($, "itm"), 6).value = "⟦i02569⟧";
      R.child(R.slot($, "itmk"), 6).value = "ME";
      R.child(R.slot($, "itme"), 6).value = 50;
      R.child(R.slot($, "itms"), 6).value = 12;
      $.wep = "⟦i02570⟧";
      $.wepk = "WC";
      $.wepe = 8765;
      $.weps = 876;
      $.wepsk = "d";
      $.arb = "⟦i02571⟧";
      $.arbk = "DB";
      $.arbe = 3200;
      $.arbs = 100;
      $.arbsk = "A";
      $.arh = "⟦i00267⟧";
      $.arhk = "DH";
      $.arhe = 1600;
      $.arhs = 120;
      $.arhsk = "c";
      $.ara = "⟦i02572⟧";
      $.arak = "DA";
      $.arae = 1600;
      $.aras = 120;
      $.arask = "a";
      $.arf = "⟦i02573⟧";
      $.arfk = "DF";
      $.arfe = 1600;
      $.arfs = 120;
      $.arfsk = "M";
      $.art = "⟦i02574⟧";
      $.artk = "A";
      $.arte = 9999;
      $.arts = 999;
      $.artsk = "H";
      $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 600))))))))));
    } else if (R.bool(c.hasGrant(undefined))) {
      $.art = "⟦i02575⟧";
      $.artk = "A";
      $.arte = 1;
      $.arts = 1;
      $.artsk = "zZ";
    } else if (R.bool(c.hasGrant(undefined))) {
      $.art = "⟦i02576⟧";
      $.artk = "A";
      $.arte = 1;
      $.arts = 1;
      $.artsk = "zZ";
    } else if (R.bool((R.bool(c.hasGrant(undefined)) || R.bool(c.hasGrant(undefined))))) {
      $.art = "⟦i02577⟧";
      $.artk = "A";
      $.arte = 1;
      $.arts = 1;
      $.artsk = "zZ";
    }
    $.state = 0;
    $.bid = 0;
    $.inf = R.copy(($.teamID = R.copy(($.teamPass = ""))));
    $.db.query(("INSERT INTO " + R.str($.tablepre) + "players (name,pass,type,endtime,gd,sNo,icon,club,hp,mhp,sp,msp,att,def,pls,lvl,`exp`,money,bid,inf,rage,pose,tactic,killnum,state,wp,wk,wg,wc,wd,wf,teamID,teamPass,wep,wepk,wepe,weps,arb,arbk,arbe,arbs,arh,arhk,arhe,arhs,ara,arak,arae,aras,arf,arfk,arfe,arfs,art,artk,arte,arts,itm0,itmk0,itme0,itms0,itm1,itmk1,itme1,itms1,itm2,itmk2,itme2,itms2,itm3,itmk3,itme3,itms3,itm4,itmk4,itme4,itms4,itm5,itmk5,itme5,itms5,itm6,itmk6,itme6,itms6,wepsk,arbsk,arhsk,arask,arfsk,artsk,itmsk0,itmsk1,itmsk2,itmsk3,itmsk4,itmsk5,itmsk6) VALUES ('" + R.str($.name) + "','" + R.str($.pass) + "','" + R.str($.type) + "','" + R.str($.endtime) + "','" + R.str($.gd) + "','" + R.str($.sNo) + "','" + R.str($.icon) + "','" + R.str($.club) + "','" + R.str($.hp) + "','" + R.str($.mhp) + "','" + R.str($.sp) + "','" + R.str($.msp) + "','" + R.str($.att) + "','" + R.str($.def) + "','" + R.str($.pls) + "','" + R.str($.lvl) + "','" + R.str($.exp) + "','" + R.str($.money) + "','" + R.str($.bid) + "','" + R.str($.inf) + "','" + R.str($.rage) + "','" + R.str($.pose) + "','" + R.str($.tactic) + "','" + R.str($.state) + "','" + R.str($.killnum) + "','" + R.str($.wp) + "','" + R.str($.wk) + "','" + R.str($.wg) + "','" + R.str($.wc) + "','" + R.str($.wd) + "','" + R.str($.wf) + "','" + R.str($.teamID) + "','" + R.str($.teamPass) + "','" + R.str($.wep) + "','" + R.str($.wepk) + "','" + R.str($.wepe) + "','" + R.str($.weps) + "','" + R.str($.arb) + "','" + R.str($.arbk) + "','" + R.str($.arbe) + "','" + R.str($.arbs) + "','" + R.str($.arh) + "','" + R.str($.arhk) + "','" + R.str($.arhe) + "','" + R.str($.arhs) + "','" + R.str($.ara) + "','" + R.str($.arak) + "','" + R.str($.arae) + "','" + R.str($.aras) + "','" + R.str($.arf) + "','" + R.str($.arfk) + "','" + R.str($.arfe) + "','" + R.str($.arfs) + "','" + R.str($.art) + "','" + R.str($.artk) + "','" + R.str($.arte) + "','" + R.str($.arts) + "','" + R.str(R.at($.itm, 0)) + "','" + R.str(R.at($.itmk, 0)) + "','" + R.str(R.at($.itme, 0)) + "','" + R.str(R.at($.itms, 0)) + "','" + R.str(R.at($.itm, 1)) + "','" + R.str(R.at($.itmk, 1)) + "','" + R.str(R.at($.itme, 1)) + "','" + R.str(R.at($.itms, 1)) + "','" + R.str(R.at($.itm, 2)) + "','" + R.str(R.at($.itmk, 2)) + "','" + R.str(R.at($.itme, 2)) + "','" + R.str(R.at($.itms, 2)) + "','" + R.str(R.at($.itm, 3)) + "','" + R.str(R.at($.itmk, 3)) + "','" + R.str(R.at($.itme, 3)) + "','" + R.str(R.at($.itms, 3)) + "','" + R.str(R.at($.itm, 4)) + "','" + R.str(R.at($.itmk, 4)) + "','" + R.str(R.at($.itme, 4)) + "','" + R.str(R.at($.itms, 4)) + "','" + R.str(R.at($.itm, 5)) + "','" + R.str(R.at($.itmk, 5)) + "','" + R.str(R.at($.itme, 5)) + "','" + R.str(R.at($.itms, 5)) + "','" + R.str(R.at($.itm, 6)) + "','" + R.str(R.at($.itmk, 6)) + "','" + R.str(R.at($.itme, 6)) + "','" + R.str(R.at($.itms, 6)) + "','" + R.str($.wepsk) + "','" + R.str($.arbsk) + "','" + R.str($.arhsk) + "','" + R.str($.arask) + "','" + R.str($.arfsk) + "','" + R.str($.artsk) + "','" + R.str(R.at($.itmsk, 0)) + "','" + R.str(R.at($.itmsk, 1)) + "','" + R.str(R.at($.itmsk, 2)) + "','" + R.str(R.at($.itmsk, 3)) + "','" + R.str(R.at($.itmsk, 4)) + "','" + R.str(R.at($.itmsk, 5)) + "','" + R.str(R.at($.itmsk, 6)) + "')"));
    $.db.query(("UPDATE " + R.str($.tablepre) + "users SET lastgame='" + R.str($.gamenum) + "' WHERE username='" + R.str($.name) + "'"));
    if (R.bool((R.bool((R.cmp(R.at($.udata, "groupid"), 6) >= 0)) || R.bool(R.eq($.cuser, $.gamefounder))))) {
      c.f.addnews($.now, "newgm", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip);
    } else {
      c.f.addnews($.now, "newpc", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip);
    }
    if (R.bool((R.bool((R.cmp($.validnum, $.validlimit) >= 0)) && R.bool(R.eq($.gamestate, 20))))) {
      $.gamestate = 30;
    }
    c.f.save_gameinfo();
    c.include(c.f.template("validover"), $, false, false);
  } else if (R.bool(R.eq($.mode, "notice"))) {
    c.include(c.f.template("notice"), $, false, false);
  } else if (R.bool(R.eq($.mode, "tutorial"))) {
    if (R.bool(!R.bool(($.tmode != null)))) {
      $.tmode = 0;
    }
    $.nexttmode = R.add($.tmode, 1);
    c.include(c.f.template("tutorial"), $, false, false);
  } else {
    R.extract($, $.udata);
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
    if (R.bool($.db.num_rows($.result))) {
      c.f.header("Location: game.php");
      c.exit(null);
    }
    if (R.bool((R.cmp($.validnum, $.validlimit) >= 0))) {
      c.f.gexit(R.at($._ERROR, "player_limit"), "/gamedata/ruleset/ACDTS_298SP4_AR/valid.php", 219);
    }
    $.iconarray = R.copy(c.f.get_iconlist($.icon));
    $.select_icon = R.copy($.icon);
    c.include(c.f.template("valid"), $, false, false);
  }
  c.emit("\n\n");
  return 1;
}
