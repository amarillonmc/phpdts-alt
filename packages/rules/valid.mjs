import {event} from "../engine/events.mjs"
// BUFFALO · valid.php · f9b507c
import * as R from "../engine/values.mjs"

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
        $.club = 16;
        $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 15))))))))));
      } else if (R.bool((R.cmp($.dice, 95) < 0))) {
        $.club = 13;
        $.mhp = R.add($.mhp, 200);
        $.hp = R.copy($.mhp);
      } else if (R.bool((R.cmp($.dice, 100) < 0))) {
        $.club = 14;
        $.att = R.add($.att, 200);
        $.def = R.add($.def, 200);
      } else if (R.bool((R.cmp($.dice, 105) <= 0))) {
        $.club = 18;
      } else {
        $.club = R.copy(c.f.makeclub());
      }
      return $.club;
      return null;
    } finally { R.release($); }
  });
  c.f.define("CURSCRIPT", "valid");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/talent.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/race.func.php")), $, true, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/valid.php", 11);
  }
  if (R.bool((R.bool((R.cmp($.gamestate, 20) < 0)) && R.bool(!R.eq($.gruleset, "FCG", true))))) {
    c.f.gexit(R.at($._ERROR, "no_start"), "/valid.php", 12);
  }
  if (R.bool(!R.bool($.udata))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/valid.php", 16);
  }
  $.wingames = R.copy(R.at($.udata, "wingames"));
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/valid.php", 19);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/valid.php", 20);
  }
  $.llm_assist = (R.bool(R.eq($.mode, "enter", true)) && R.bool((R.lookup(c.globals._POST, "llm_assist") != null)));
  if (R.bool((R.bool($.llm_assist) && R.bool((R.bool(!R.eq(R.at(c.globals._POST, "llm_assist"), "1", true)) || R.bool(!R.bool(c.f.wheelchair_supported()))))))) {
    c.f.gexit("⟪024826⟫", "/valid.php", 24);
  }
  if (R.bool((R.bool(c.f.function_exists("ruleset_valid_page_hook")) && R.bool(c.f.ruleset_valid_page_hook())))) {
    c.exit(null);
  }
  if (R.bool((R.bool((R.bool((R.cmp($.gamestate, 30) >= 0)) && R.bool((R.cmp(R.at($.udata, "groupid"), 6) < 0)))) && R.bool(!R.eq($.cuser, $.gamefounder))))) {
    c.f.gexit(R.at($._ERROR, "valid_stop"), "/valid.php", 29);
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
  $.t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
  $.t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
  $.entry_races = R.dict([0, "⟪003297⟫"]);
  if (R.bool(c.f.talent_enabled())) {
    c.f.talent_ensure_storage();
    $.entry_talent_user = R.copy(c.f.talent_current_user(R.at($.udata, "uid"), R.str($.cpass)));
    R.child(R.slot($, "udata"), "talentdata").value = R.copy(R.at($.entry_talent_user, "talentdata"));
    $.entry_talent = R.copy(c.f.talent_load(R.at($.udata, "talentdata")));
    const _loop1Source = R.at($.entry_talent, "unlocked_races");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.entry_race = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.lookup($.raceinfo, $.entry_race) != null))) {
        R.child(R.slot($, "entry_races"), $.entry_race).value = R.copy(R.at($.raceinfo, $.entry_race));
      }
    }
  }
  if (R.bool(R.eq($.mode, "enter"))) {
    $.selected_race = R.copy((R.lookup(c.globals._POST, "race", true) ?? "0"));
    if (R.bool((R.bool((R.bool(!R.bool(c.f.is_scalar($.selected_race))) || R.bool(!R.bool(c.f.preg_match("/\\A[0-5]\\z/", R.str($.selected_race)))))) || R.bool(!R.bool((R.lookup($.entry_races, R.int($.selected_race)) != null)))))) {
      c.f.gexit("⟪024827⟫", "/valid.php", 48);
    }
    $.selected_race = R.int($.selected_race);
    if (R.bool($.iplimit)) {
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users AS u, " + R.str($.tablepre) + "players AS p WHERE u.ip='" + R.str(R.at($.udata, "ip")) + "' AND ( u.username=p.name AND p.type=0)")));
      if (R.bool((R.cmp($.db.num_rows($.result), $.iplimit) > 0))) {
        c.f.gexit(R.at($._ERROR, "ip_limit"), "/valid.php", 52);
      }
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.udata, "achievement")))) && R.bool(!R.bool(R.lookup($.udata, "achrev")))))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      $.alist = R.copy(c.f.get_achlist());
      $.new_ach = R.record();
      $.cpl = R.record();
      $.prc = R.record();
      const _loop2Source = $.alist;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.i = _loop2Key;
        $.iarr = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.cmp($.i, 57) <= 0))) {
          R.child(R.slot($, "cpl"), $.i).value = R.copy(c.f.check_achievement($.i, $.n));
          R.child(R.slot($, "prc"), $.i).value = R.copy(c.f.fetch_achievement($.i, $.n));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cpl, $.i)))) || R.bool(!R.bool(!R.bool(R.lookup($.prc, $.i))))))) {
            if (R.bool(R.eq(R.at($.cpl, $.i), 999))) {
              if (R.bool((R.bool((R.bool((R.bool(R.eq($.i, 16)) || R.bool(R.eq($.i, 17)))) || R.bool(R.eq($.i, 18)))) || R.bool(R.eq($.i, 19))))) {
                R.child(R.slot($, "cpl"), $.i).value = 1;
              } else {
                R.child(R.slot($, "cpl"), $.i).value = R.copy(((_v) => R.bool(_v) ? _v : c.f.count(R.at($.iarr, "name")))(R.at($.iarr, "lvl")));
              }
            }
            R.child(R.child(R.slot($, "new_ach"), $.i), "l").value = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.cpl, $.i)));
            R.child(R.child(R.slot($, "new_ach"), $.i), "v").value = R.copy(((_v) => R.bool(_v) ? _v : 0)(R.at($.prc, $.i)));
          }
        }
      }
      $.new_ach = R.copy(c.f.json_encode($.new_ach));
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET achrev='" + R.str($.new_ach) + "' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
      $.cpl = R.record();
      $.prc = R.record();
    }
    $.ip = R.copy(R.at($.udata, "ip"));
    $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET gender='" + R.str($.gender) + "', nick='" + R.str($.nick) + "', icon='" + R.str($.icon) + "', motto='" + R.str($.motto) + "', killmsg='" + R.str($.killmsg) + "', lastword='" + R.str($.lastword) + "' WHERE username='")) + R.str(R.at($.udata, "username")))) + R.str("'")));
    if (R.bool((R.cmp($.validnum, $.validlimit) >= 0))) {
      c.f.gexit(R.at($._ERROR, "player_limit"), "/valid.php", 97);
    }
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.cuser) + "' AND type = 0")));
    if (R.bool($.db.num_rows($.result))) {
      c.f.gexit(R.at($._ERROR, "player_exist"), "/valid.php", 101);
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
    $.endtime = R.copy(($.validtime = R.copy($.now)));
    $.sNo = R.copy($.validnum);
    $.hp = R.copy(($.mhp = R.copy($.hplimit)));
    $.sp = R.copy(($.msp = R.copy($.splimit)));
    $.ss = R.copy(($.mss = 30));
    $.rand = R.copy(c.f.rand(0, 15));
    $.att = R.add(95, $.rand);
    $.def = (R.num(105) - R.num($.rand));
    $.pls = 0;
    $.killnum = 0;
    $.lvl = 0;
    $.exp = (R.num($.areanum) * R.num(20));
    $.money = 20;
    $.rage = 0;
    $.pose = 3;
    $.tactic = 2;
    $.icon = R.copy((R.bool($.icon) ? $.icon : c.f.rand(1, $.iconlimit)));
    if (R.bool((R.bool((R.bool($.club) && R.bool(!R.bool(c.f.in_array($.club, $.t1_list))))) && R.bool(!R.bool(c.f.in_array($.club, $.t2_list)))))) {
      $.club = 17;
    }
    $.wep2 = "⟦i00428⟧";
    $.wep2k = "WN";
    $.wep2e = 0;
    $.wep2s = R.copy($.nosta);
    $.wep2sk = "";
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
    _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      R.child(R.slot($, "itm"), $.i).value = R.copy((R.child(R.slot($, "itmk"), $.i).value = R.copy((R.child(R.slot($, "itmsk"), $.i).value = R.copy((R.child(R.slot($, "itmpara"), $.i).value = ""))))));
      R.child(R.slot($, "itme"), $.i).value = R.copy((R.child(R.slot($, "itms"), $.i).value = 0));
    }
    $.weppara = "";
    R.child(R.slot($, "itm"), 1).value = "⟦i00947⟧";
    R.child(R.slot($, "itmk"), 1).value = "HH";
    R.child(R.slot($, "itme"), 1).value = 120;
    R.child(R.slot($, "itms"), 1).value = 15;
    R.child(R.slot($, "itm"), 2).value = "⟦i01930⟧";
    R.child(R.slot($, "itmk"), 2).value = "HS";
    R.child(R.slot($, "itme"), 2).value = 140;
    R.child(R.slot($, "itms"), 2).value = 15;
    $.dice3 = R.copy(c.f.rand(1, 3));
    if (R.bool(R.eq($.dice3, 1))) {
      R.child(R.slot($, "itm"), 3).value = "⟦i02692⟧";
    } else if (R.bool(R.eq($.dice3, 2))) {
      R.child(R.slot($, "itm"), 3).value = "⟦i02693⟧";
    } else {
      R.child(R.slot($, "itm"), 3).value = "⟦i02694⟧";
    }
    R.child(R.slot($, "itmk"), 3).value = "HB";
    R.child(R.slot($, "itme"), 3).value = 70;
    R.child(R.slot($, "itms"), 3).value = 15;
    if (R.bool((R.cmp($.wingames, 1) <= 0))) {
      R.child(R.slot($, "itm"), 6).value = "⟦i00005⟧";
      R.child(R.slot($, "itmk"), 6).value = "ps";
      R.child(R.slot($, "itme"), 6).value = 1;
      R.child(R.slot($, "itms"), 6).value = 1;
      R.child(R.slot($, "itmsk"), 6).value = "";
    }
    $.weplist = R.copy(c.f.openfile(c.f.config("stwep", $.gamecfg)));
    _loop4: do {
      c.tick();
      $.index = R.copy(c.f.rand(1, (R.num(c.f.count($.weplist)) - R.num(1))));
      $.wline = R.copy(c.f.rtrim(R.at($.weplist, $.index)));
      $.wline = R.copy(c.f.preg_replace("/,\\s*$/", "", $.wline));
      ((_items5) => {
        $.wep = R.copy(R.at(_items5, 0));
        $.wepk = R.copy(R.at(_items5, 1));
        $.wepe = R.copy(R.at(_items5, 2));
        $.weps = R.copy(R.at(_items5, 3));
        $.wepsk = R.copy(R.at(_items5, 4));
        $.weppara = R.copy(R.at(_items5, 5));
        return _items5;
      })(R.copy(c.f.array_pad(c.f.explode(",", $.wline, 6), 6, "")));
    } while (R.bool(!R.bool($.wepk)));
    $.stitemlist = R.copy(c.f.openfile(c.f.config("stitem", $.gamecfg)));
    _loop6: do {
      c.tick();
      $.index = R.copy(c.f.rand(1, (R.num(c.f.count($.stitemlist)) - R.num(1))));
      $.iline = R.copy(c.f.rtrim(R.at($.stitemlist, $.index)));
      $.iline = R.copy(c.f.preg_replace("/,\\s*$/", "", $.iline));
      ((_items7) => {
        R.child(R.slot($, "itm"), 4).value = R.copy(R.at(_items7, 0));
        R.child(R.slot($, "itmk"), 4).value = R.copy(R.at(_items7, 1));
        R.child(R.slot($, "itme"), 4).value = R.copy(R.at(_items7, 2));
        R.child(R.slot($, "itms"), 4).value = R.copy(R.at(_items7, 3));
        R.child(R.slot($, "itmsk"), 4).value = R.copy(R.at(_items7, 4));
        R.child(R.slot($, "itmpara"), 4).value = R.copy(R.at(_items7, 5));
        return _items7;
      })(R.copy(c.f.array_pad(c.f.explode(",", $.iline, 6), 6, "")));
    } while (R.bool((R.bool(!R.bool(R.at($.itmk, 4))) || R.bool(R.eq(R.at($.itmk, 3), R.at($.itmk, 4))))));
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
    if (R.bool(!R.bool(!R.bool($.itm)))) {
      const _loop8Source = $.itm;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.i = _loop8Key;
        $.value = R.copy(_loop8Source[_loop8Key]);
        $[R.str((R.str("itm") + R.str($.i)))] = R.copy($.value);
        $[R.str((R.str("itmk") + R.str($.i)))] = R.copy(R.at($.itmk, $.i));
        $[R.str((R.str("itme") + R.str($.i)))] = R.copy(R.at($.itme, $.i));
        $[R.str((R.str("itms") + R.str($.i)))] = R.copy(R.at($.itms, $.i));
        if (R.bool((R.lookup($.itmsk, $.i) != null))) {
          $[R.str((R.str("itmsk") + R.str($.i)))] = R.copy(R.at($.itmsk, $.i));
        }
        if (R.bool((R.lookup($.itmpara, $.i) != null))) {
          $[R.str((R.str("itmpara") + R.str($.i)))] = R.copy(R.at($.itmpara, $.i));
        }
      }
    }
    $.state = 0;
    $.bid = 0;
    $.inf = R.copy(($.teamID = R.copy(($.teamPass = ""))));
    c.include(c.f.config("audio", $.gamecfg), $, true, false);
    R.child(R.slot($, "clbpara"), "valid_bgmbook").value = R.copy($.regular_bgm);
    R.child(R.slot($, "clbpara"), "bgmbook").value = R.copy(R.at($.clbpara, "valid_bgmbook"));
    $.ruleset_id = "";
    if (R.bool(($.groomid != null))) {
      $.room_id = R.copy(c.f.intval($.groomid));
      $.result = R.copy($.db.query(("SELECT gruleset FROM " + R.str($.gtablepre) + "game WHERE groomid = " + R.str($.room_id))));
      if (R.bool($.db.num_rows($.result))) {
        $.room_data = R.copy($.db.fetch_array($.result));
        $.ruleset_id = R.copy(R.at($.room_data, "gruleset"));
      }
    }
    if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
      $.active_ruleset_config = R.copy(c.f.get_ruleset_config($.ruleset_id));
      if (R.bool((R.bool($.active_ruleset_config) && R.bool(!R.bool(!R.bool(R.lookup($.active_ruleset_config, "initial_setup"))))))) {
        $.setup = R.copy(R.at($.active_ruleset_config, "initial_setup"));
        if (R.bool((R.lookup($.setup, "hp_limit") != null))) {
          $.mhp = R.copy(($.hp = R.copy(R.at($.setup, "hp_limit"))));
        }
        if (R.bool((R.lookup($.setup, "sp_limit") != null))) {
          $.msp = R.copy(($.sp = R.copy(R.at($.setup, "sp_limit"))));
        }
        if (R.bool((R.lookup($.setup, "base_exp") != null))) {
          $.exp = (R.num($.areanum) * R.num(R.at($.setup, "base_exp")));
        }
        if (R.bool((R.lookup($.setup, "money") != null))) {
          $.money = R.copy(R.at($.setup, "money"));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.setup, "initial_items"))))) {
          const _loop9Source = R.at($.setup, "initial_items");
          _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
            c.tick();
            $.slot = _loop9Key;
            $.item_data = R.copy(_loop9Source[_loop9Key]);
            if (R.bool((R.lookup($.item_data, "name") != null))) {
              R.child(R.slot($, "itm"), $.slot).value = R.copy(R.at($.item_data, "name"));
            }
            if (R.bool((R.lookup($.item_data, "type") != null))) {
              R.child(R.slot($, "itmk"), $.slot).value = R.copy(R.at($.item_data, "type"));
            }
            if (R.bool((R.lookup($.item_data, "effect") != null))) {
              R.child(R.slot($, "itme"), $.slot).value = R.copy(R.at($.item_data, "effect"));
            }
            if (R.bool((R.lookup($.item_data, "durability") != null))) {
              R.child(R.slot($, "itms"), $.slot).value = R.copy(R.at($.item_data, "durability"));
            }
            if (R.bool((R.lookup($.item_data, "special") != null))) {
              R.child(R.slot($, "itmsk"), $.slot).value = R.copy(R.at($.item_data, "special"));
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.setup, "initial_equipment"))))) {
          const _loop10Source = R.at($.setup, "initial_equipment");
          _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
            c.tick();
            $.equip_slot = _loop10Key;
            $.equip_data = R.copy(_loop10Source[_loop10Key]);
            if (R.bool((R.lookup($.equip_data, "name") != null))) {
              $[R.str($.equip_slot)] = R.copy(R.at($.equip_data, "name"));
            }
            if (R.bool((R.lookup($.equip_data, "type") != null))) {
              $[R.str((R.str($.equip_slot) + R.str("k")))] = R.copy(R.at($.equip_data, "type"));
            }
            if (R.bool((R.lookup($.equip_data, "effect") != null))) {
              $[R.str((R.str($.equip_slot) + R.str("e")))] = R.copy(R.at($.equip_data, "effect"));
            }
            if (R.bool((R.lookup($.equip_data, "durability") != null))) {
              $[R.str((R.str($.equip_slot) + R.str("s")))] = R.copy(R.at($.equip_data, "durability"));
            }
            if (R.bool((R.lookup($.equip_data, "special") != null))) {
              $[R.str((R.str($.equip_slot) + R.str("sk")))] = R.copy(R.at($.equip_data, "special"));
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.setup, "clbpara_flags"))))) {
          const _loop11Source = R.at($.setup, "clbpara_flags");
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.key = _loop11Key;
            $.value = R.copy(_loop11Source[_loop11Key]);
            R.child(R.slot($, "clbpara"), $.key).value = R.copy($.value);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.active_ruleset_config, "story_config", true), "opening_story"))))) {
          R.child(R.slot($, "clbpara"), "ruleset_opening_story").value = R.copy(R.at(R.at($.active_ruleset_config, "story_config"), "opening_story"));
        }
      }
    }
    R.child(R.slot($, "clbpara"), "noskip_dialogue").value = "opening";
    $.nicks = R.copy(R.at(R.at($.udata, "nicksrev"), "nicks"));
    if (R.bool((R.bool(!R.bool($.nicks)) || R.bool(!R.bool($.nick))))) {
      c.f.titles_get_new(R.slot($, "udata"), 0);
      $.nick = 0;
      $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET nick='" + R.str($.nick) + "',nicksrev='" + R.str(R.at($.udata, "nicksrev")) + "' WHERE username='")) + R.str($.username))) + R.str("'")));
    }
    $.nick = R.copy((R.bool(c.f.in_array($.nick, $.nicks)) ? $.nick : 120));
    $.nickinfo = R.copy(c.f.titles_get_desc($.nick));
    $.nickarr = R.copy(c.f.get_title_valid($.nick));
    $.title_box = R.copy((R.bool((R.bool((R.lookup($.title_rewards, $.nick) != null && R.lookup($.nickarr, "itm6") != null)) && R.bool(R.eq($.itm6, "⟦i00005⟧", true)))) ? R.dict(["itm", R.copy($.itm6), "itmk", R.copy($.itmk6), "itme", R.copy($.itme6), "itms", R.copy($.itms6), "itmsk", R.copy($.itmsk6), "itmpara", R.copy($.itmpara6)]) : null));
    if (R.bool(!R.bool(!R.bool($.nickarr)))) {
      const _loop12Source = $.nickarr;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.nkey = _loop12Key;
        $.nvue = R.copy(_loop12Source[_loop12Key]);
        if (R.bool(R.eq($.nkey, "clbpara"))) {
          $[R.str($.nkey)] = R.copy(c.f.array_merge(c.f.get_clbpara(($[R.str($.nkey)] ?? "")), $.nvue));
        } else {
          if (R.bool((R.bool(!R.eq(c.f.strpos($.nvue, "[:"), false, true)) && R.bool(!R.eq(c.f.strpos($.nvue, ":]"), false, true))))) {
            if (R.bool(!R.bool(($[R.str($.nkey)] != null)))) {
              $[R.str($.nkey)] = 0;
            }
            $[R.str($.nkey)] = R.copy(c.f.parse_title_valid_operators($[R.str($.nkey)], $.nvue));
          } else {
            $[R.str($.nkey)] = R.copy($.nvue);
          }
        }
      }
    }
    R.child(R.slot($, "clbpara"), "randver1").value = R.copy(c.f.rand(1, 128));
    R.child(R.slot($, "clbpara"), "randver2").value = R.copy(c.f.rand(1, 256));
    R.child(R.slot($, "clbpara"), "randver3").value = R.copy(c.f.rand(1, 1024));
    $.ndata = R.copy(c.f.update_db_player_structure(1));
    const _loop13Source = $.ndata;
    _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
      c.tick();
      $.key = _loop13Key;
      $.ntype = R.copy(_loop13Source[_loop13Key]);
      if (R.bool(($[R.str($.key)] != null))) {
        R.child(R.slot($, "ndata"), $.key).value = R.copy($[R.str($.key)]);
      } else if (R.bool(!R.eq(c.f.strpos($.ntype, "int"), false, true))) {
        R.child(R.slot($, "ndata"), $.key).value = 0;
      } else {
        R.child(R.slot($, "ndata"), $.key).value = "";
      }
    }
    c.f.talent_entry(R.slot($, "ndata"), $.udata, $.selected_race);
    $.wheelchair_depot_items = R.copy(c.f.wheelchair_entry(R.slot($, "ndata"), $.llm_assist));
    $.wheelchair_entry_text = R.copy((R.lookup(R.lookup(R.lookup($.ndata, "clbpara", true), "wheelchair", true), "entry_notice", true) ?? ""));
    $.title_box_notice = "";
    if (R.bool((R.bool($.title_box) && R.bool(!R.bool(c.f.title_reward_keep_box(R.slot($, "ndata"), $.title_box, R.slot($, "wheelchair_depot_items"))))))) {
      $.title_box_notice = "⟪024828⟫";
      R.modify(R.slot($, "wheelchair_entry_text"), ".", $.title_box_notice);
    }
    _loop14: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      R.child(R.slot($, "itm"), $.i).value = R.copy(R.at($.ndata, (R.str("itm") + R.str($.i))));
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
    c.f.reload_set_items(R.slot($, "ndata"));
    if (R.bool(R.at($.ndata, "club"))) {
      c.f.updateskill(R.slot($, "ndata"));
    }
    c.f.fcg_skills_initialize(R.slot($, "ndata"), $.udata);
    c.f.flash_skills_initialize(R.slot($, "ndata"), $.udata, R.slot($, "wheelchair_depot_items"));
    c.f.build_skills_initialize(R.slot($, "ndata"), $.udata, R.slot($, "wheelchair_depot_items"));
    c.f.laika_skills_initialize(R.slot($, "ndata"), $.udata, R.slot($, "wheelchair_depot_items"));
    c.f.raid_skills_initialize(R.slot($, "ndata"), $.udata, R.slot($, "wheelchair_depot_items"));
    c.f.title_search_sync(R.slot($, "ndata"), true);
    _loop15: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      R.child(R.slot($, "itm"), $.i).value = R.copy(R.at($.ndata, (R.str("itm") + R.str($.i))));
    }
    $.ndata = R.copy(c.f.player_format_with_db_structure($.ndata));
    if (R.bool(!R.bool(!R.bool($.ndata)))) {
      $.db.array_insert((R.str($.tablepre) + "players"), $.ndata);
      R.child(R.slot($, "ndata"), "pid").value = R.int($.db.insert_id());
    }
    if (R.bool((R.bool(c.f.talent_enabled()) && R.bool(R.eq($.selected_race, 5, true))))) {
      c.f.race_ai_create_body(R.slot($, "ndata"), true);
    }
    $.entry_boon_notice = "";
    try {
      $.entry_boon_notice = R.copy(c.f.account_boon_enter(R.at($.udata, "uid"), R.slot($, "ndata")));
      const _loop16Source = c.f.array_merge(c.f.array_keys(c.f.account_boon_stats()), R.list(["hp", "sp", "clbpara"]));
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.key = R.copy(_loop16Source[_loop16Key]);
        if (R.bool((R.lookup($.ndata, $.key) != null))) {
          $[R.str($.key)] = R.copy((R.bool(R.eq($.key, "clbpara", true)) ? c.f.get_clbpara(R.at($.ndata, $.key)) : R.at($.ndata, $.key)));
        }
      }
    } catch (_error) {
      if (c.catches(_error, "Throwable")) {
        $.e = _error;
        $.entry_boon_notice = "⟪024829⟫";
        c.f.error_log((R.str("Entry boon: ") + R.str($.e.getMessage())));
      } else throw _error;
    }
    const _loop17Source = $.wheelchair_depot_items;
    _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
      c.tick();
      $.wheelchair_item = R.copy(_loop17Source[_loop17Key]);
      R.child(R.slot($, "wheelchair_item"), "itmpara").value = R.copy(c.f.json_encode(R.at($.wheelchair_item, "itmpara"), c.constant("JSON_UNESCAPED_UNICODE")));
      R.child(R.slot($, "wheelchair_item"), "itmowner").value = R.copy($.name);
      R.child(R.slot($, "wheelchair_item"), "itmpw").value = 0;
      $.db.array_insert((R.str($.tablepre) + "itemdepot"), $.wheelchair_item);
    }
    $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET lastgame='" + R.str($.gamenum) + "' WHERE username='" + R.str($.name) + "'"));
    if (R.bool((R.bool((R.cmp(R.at($.udata, "groupid"), 6) >= 0)) || R.bool(R.eq($.cuser, $.gamefounder))))) {
      c.f.addnews($.now, "newgm", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip, $.nick);
    } else {
      c.f.addnews($.now, "newpc", $.name, event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)}), $.ip, $.nick);
    }
    if (R.bool((R.bool((R.cmp($.validnum, $.validlimit) >= 0)) && R.bool(R.eq($.gamestate, 20))))) {
      $.gamestate = 30;
    }
    c.f.save_gameinfo();
    if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
      c.emit(c.f.json_encode(R.dict([
        "page", "validOver",
        "nick", R.copy($.nickinfo),
        "name", R.copy($.cuser),
        "sub", (R.str((R.str(R.at($.sexinfo, $.gd)) + R.str($.sNo))) + R.str("⟪000055⟫")),
        "avatar", (R.str((R.str((R.str($.gd) + R.str("_"))) + R.str($.icon))) + R.str(".gif")),
        "nowHp", R.copy($.hp),
        "maxHp", R.copy($.mhp),
        "nowMp", R.copy($.sp),
        "maxMp", R.copy($.msp),
        "attack", R.copy($.att),
        "defense", R.copy($.def),
        "gift", R.copy(R.at($.clubinfo, $.club)),
        "weapon", R.copy($.wep),
        "randomItem1", R.copy(R.at($.itm, 3)),
        "randomItem2", R.copy(R.at($.itm, 4)),
        "llmAssist", R.copy($.llm_assist),
        "assistSkills", R.copy((R.bool($.llm_assist) ? c.f.array_keys($.wheelchair_skills) : R.record())),
        "assistNotice", R.copy($.wheelchair_entry_text),
        "boonNotice", R.copy($.entry_boon_notice)
      ])));
    } else {
      c.include(c.f.template("validover"), $, false, false);
    }
  } else if (R.bool(R.eq($.mode, "notice"))) {
    c.f.header("Location: game.php");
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
      c.f.gexit(R.at($._ERROR, "player_limit"), "/valid.php", 462);
    }
    $.iconarray = R.copy(c.f.get_iconlist($.icon));
    $.utlist = R.copy(c.f.get_utitlelist());
    $.select_icon = R.copy($.icon);
    if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
      $.nickList = R.copy(c.f.array_map((() => {
        const _captured = R.scope();
        _captured.titles_list = R.copy($.titles_list);
        _captured.title_desc = R.copy($.title_desc);
        return function rule_closure_valid_php_469(..._args) {
          const $ = R.bindArgs(_captured, _args, ["val"]);
          return R.dict(["id", R.copy($.val), "title", R.copy(R.at($.titles_list, $.val)), "desc", R.copy(R.at(R.at($.title_desc, $.val), "title"))]);
          return null;
        };
      })(), R.at($.nicksrev, "nicks")));
      $.normalGiftList = R.copy(c.f.array_map((() => {
        const _captured = R.scope();
        _captured.clubinfo = R.copy($.clubinfo);
        return function rule_closure_valid_php_477(..._args) {
          const $ = R.bindArgs(_captured, _args, ["val"]);
          return R.dict(["id", R.copy($.val), "title", R.copy(R.at($.clubinfo, $.val))]);
          return null;
        };
      })(), $.t2_list));
      $.specialGiftList = R.copy(c.f.array_map((() => {
        const _captured = R.scope();
        _captured.clubinfo = R.copy($.clubinfo);
        return function rule_closure_valid_php_484(..._args) {
          const $ = R.bindArgs(_captured, _args, ["val"]);
          return R.dict(["id", R.copy($.val), "title", R.copy(R.at($.clubinfo, $.val))]);
          return null;
        };
      })(), $.t1_list));
      c.emit(c.f.json_encode(R.dict([
        "page", "valid",
        "name", R.copy($.username),
        "avatar", R.copy($.select_icon),
        "gender", R.copy($.gender),
        "nick", R.copy(R.at($.udata, "nick")),
        "nickList", R.copy($.nickList),
        "raceList", R.copy($.entry_races),
        "normalGiftList", R.copy($.normalGiftList),
        "specialGiftList", R.copy($.specialGiftList),
        "motto", R.copy($.motto),
        "killMessage", R.copy($.killmsg),
        "lastWord", R.copy($.lastword)
      ])));
    } else {
      c.include(c.f.template("valid"), $, false, false);
    }
  }
  c.emit("\n\n");
  return 1;
}
