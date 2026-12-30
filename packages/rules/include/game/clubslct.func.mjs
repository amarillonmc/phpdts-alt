// BUFFALO · include/game/clubslct.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("calc", function rule_calc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["modval","baseval","curgid","curuid","curpid","sttime","vatime"]);
    R.modify(R.slot($, "curgid"), "%", $.modval);
    $.curgid = R.arithmetic(R.add(R.add((R.num($.curgid) * R.num($.curgid)), $.curgid), 10234), "%", $.modval);
    $.curuid = R.arithmetic(R.add(R.add(R.arithmetic(R.arithmetic($.curuid, "^", 183658692), "%", $.modval), (R.num(R.arithmetic($.curuid, "%", $.modval)) * R.num(1901))), 999), "%", $.modval);
    $.curpid = R.arithmetic(R.add(R.arithmetic(R.arithmetic($.curpid, "^", 10294888), "%", $.modval), (R.num(R.arithmetic($.curpid, "%", $.modval)) * R.num($.curgid))), "%", $.modval);
    $.hashval = R.arithmetic(R.add((R.num(R.arithmetic((R.num(R.arithmetic($.sttime, "%", $.modval)) * R.num($.baseval)), "%", $.modval)) * R.num($.baseval)), R.arithmetic($.vatime, "%", $.modval)), "%", $.modval);
    $.hashval = R.arithmetic(R.add((R.num(R.arithmetic(R.add((R.num($.hashval) * R.num($.curgid)), $.curuid), "%", $.modval)) * R.num($.baseval)), $.curpid), "%", $.modval);
    R.modify(R.slot($, "hashval"), "^", $.vatime);
    R.modify(R.slot($, "hashval"), "%", $.modval);
    return $.hashval;
    return null;
  });
  c.declare("swap", function rule_swap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a","b"], [0,1]);
    try {
      $.t = R.copy($.a);
      $.a = R.copy($.b);
      $.b = R.copy($.t);
      return null;
    } finally { R.release($); }
  });
  c.declare("getrandclbkeys", function rule_getrandclbkeys(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["randclblist","mkey1","mkey2","uid","gid","gamenum"]);
    $.keys = R.record();
    $.key1 = R.arithmetic(R.add(R.add($.mkey1, $.uid), $.gid), "%", c.f.count($.randclblist));
    R.child(R.slot($, "keys")).value = R.copy(R.at($.randclblist, $.key1));
    $.key2 = R.arithmetic(R.add(R.add($.mkey2, $.uid), $.gamenum), "%", c.f.count($.randclblist));
    _loop1: while (R.bool(R.eq($.key2, $.key1))) {
      c.tick();
      R.increment(R.slot($, "key2"), 1, true);
      if (R.bool((R.cmp($.key2, c.f.count($.randclblist)) >= 0))) {
        $.key2 = 0;
      }
    }
    R.child(R.slot($, "keys")).value = R.copy(R.at($.randclblist, $.key2));
    $.key3 = R.arithmetic(R.add(R.add(R.add($.mkey1, $.mkey2), $.gid), $.gamenum), "%", c.f.count($.randclblist));
    _loop2: while (R.bool((R.bool(R.eq($.key3, $.key1)) || R.bool(R.eq($.key3, $.key2))))) {
      c.tick();
      R.increment(R.slot($, "key3"), 1, true);
      if (R.bool((R.cmp($.key3, c.f.count($.randclblist)) >= 0))) {
        $.key3 = 0;
      }
    }
    R.child(R.slot($, "keys")).value = R.copy(R.at($.randclblist, $.key3));
    return $.keys;
    return null;
  });
  c.declare("valid_getclublist_t2", function rule_valid_getclublist_t2(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata"]);
    $.t2_list = R.list([0, 1, 2, 3, 4, 5, 9, 7, 8]);
    return $.t2_list;
    return null;
  });
  c.declare("valid_getclublist_t1", function rule_valid_getclublist_t1(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata"]);
    try {
      $.temp_t1_list = R.list([6, 10, 11, 12, 13, 19]);
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.mkey1 = 11131;
      $.mkey2 = 6397;
      $.uid = R.add(R.at($.udata, "uid"), 1);
      $.result = R.copy($.db.query(("SELECT gid FROM " + R.str($.gtablepre) + "winners ORDER BY gid desc LIMIT 1")));
      $.gid = R.add(R.at($.db.fetch_array($.result), "gid"), 2);
      $.result = R.copy($.db.query(("SELECT gamenum FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str(R.at($.udata, "roomid")) + "'")));
      $.gamenum = R.add(R.at($.db.fetch_array($.result), "gamenum"), 3);
      $.t1_list = R.copy(c.f.getrandclbkeys($.temp_t1_list, $.mkey1, $.mkey2, $.uid, $.gid, $.gamenum));
      return $.t1_list;
      return null;
    } finally { R.release($); }
  });
  c.declare("getclub", function rule_getclub(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["who","c1","c2","c3"], [1,2,3]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "validtime"), R.slot(c.globals, "validtime"));
      $.result = R.copy($.db.query(("SELECT gid FROM " + R.str($.gtablepre) + "winners ORDER BY gid desc LIMIT 1")));
      $.t = R.copy($.db.fetch_array($.result));
      $.curgid = R.add(R.at($.t, "gid"), 1);
      $.result = R.copy($.db.query(("SELECT uid FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.who) + "'")));
      $.t = R.copy($.db.fetch_array($.result));
      $.curuid = R.add(R.at($.t, "uid"), 2);
      $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.who) + "' AND type=0")));
      $.t = R.copy($.db.fetch_array($.result));
      $.curpid = R.add(R.at($.t, "pid"), 3);
      $.c1 = R.copy(c.f.calc(12347, 10007, $.curgid, $.curuid, $.curpid, $.starttime, $.validtime));
      R.modify(R.slot($, "c1"), "%", 6);
      if (R.bool(R.eq($.c1, 0))) {
        $.c1 = 9;
      }
      $.delt = 0;
      _loop3: while (R.bool((R.cmp($.delt, 30) <= 0))) {
        c.tick();
        $.c2 = R.copy(c.f.calc(10009, R.add(7789, $.delt), $.curgid, $.curuid, $.curpid, $.starttime, $.validtime));
        R.modify(R.slot($, "c2"), "%", 5);
        R.increment(R.slot($, "c2"), 1, true);
        if (R.bool(!R.eq($.c1, $.c2))) {
          break _loop3;
        }
        R.increment(R.slot($, "delt"), 1, true);
      }
      if (R.bool((R.cmp($.delt, 30) > 0))) {
        if (R.bool(R.eq($.c1, 1))) {
          $.c2 = 2;
        } else {
          $.c2 = 1;
        }
      }
      $.c3 = R.copy(c.f.calc(11131, 6397, $.curgid, $.curuid, $.curpid, $.starttime, $.validtime));
      $.clubid = c.table("BUFFALO/game/clubslct.func","clubid");
      R.modify(R.slot($, "c3"), "%", 14);
      $.c3 = R.copy(R.at($.clubid, $.c3));
      if (R.bool((R.bool(R.eq($.c1, $.c3)) || R.bool(R.eq($.c2, $.c3))))) {
        $.c3 = 19;
      }
      if (R.bool((R.cmp($.c1, $.c2) > 0))) {
        c.f.swap(R.slot($, "c1"), R.slot($, "c2"));
      }
      if (R.bool((R.cmp($.c1, $.c3) > 0))) {
        c.f.swap(R.slot($, "c1"), R.slot($, "c3"));
      }
      if (R.bool((R.cmp($.c2, $.c3) > 0))) {
        c.f.swap(R.slot($, "c2"), R.slot($, "c3"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("changeclub", function rule_changeclub(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb","data"], [1]);
    try {
      if (R.bool((R.bool(R.eq(R.at($.data, "club"), 24)) && R.bool(!R.eq($.clb, 24))))) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.modify(R.slot($, "log"), ".", "⟪019468⟫<br>");
        return null;
      }
      c.f.lostclub(R.slot($, "data"));
      R.child(R.slot($, "data"), "club").value = R.copy($.clb);
      c.f.updateskill(R.slot($, "data"));
      return null;
    } finally { R.release($); }
  });
  c.declare("updateskill", function rule_updateskill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(R.eq($.club, 1)) || R.bool(R.eq($.club, 13))))) {
        R.modify(R.slot($, "wp"), "+", 50);
      }
      if (R.bool(R.eq($.club, 2))) {
        R.modify(R.slot($, "wk"), "+", 50);
      }
      if (R.bool(R.eq($.club, 3))) {
        R.modify(R.slot($, "wc"), "+", 50);
      }
      if (R.bool(R.eq($.club, 4))) {
        R.modify(R.slot($, "wg"), "+", 50);
      }
      if (R.bool(R.eq($.club, 5))) {
        R.modify(R.slot($, "wd"), "+", 50);
      }
      if (R.bool(R.eq($.club, 9))) {
        R.modify(R.slot($, "wf"), "+", 40);
      }
      if (R.bool(R.eq($.club, 11))) {
        R.modify(R.slot($, "money"), "+", 680);
      }
      if (R.bool(R.eq($.club, 12))) {
        R.modify(R.slot($, "wp"), "+", 25);
        R.modify(R.slot($, "wk"), "+", 25);
        R.modify(R.slot($, "wc"), "+", 25);
        R.modify(R.slot($, "wg"), "+", 25);
        R.modify(R.slot($, "wd"), "+", 25);
        R.modify(R.slot($, "wf"), "+", 25);
        R.modify(R.slot($, "mhp"), "+", 250);
        R.modify(R.slot($, "hp"), "+", 250);
        R.modify(R.slot($, "att"), "+", 300);
        R.modify(R.slot($, "def"), "+", 300);
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, $.club))))) {
        $.cks = R.copy(R.at($.club_skillslist, $.club));
        const _loop4Source = $.cks;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.sk = R.copy(_loop4Source[_loop4Key]);
          if (R.bool((R.bool(c.f.get_skilltags($.sk, "player")) && R.bool($.type)))) {
            continue _loop4;
          }
          c.f.getclubskill($.sk, R.slot($, "clbpara"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("lostclub", function rule_lostclub(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
      if (R.bool(!R.bool($.club))) {
        return 0;
      }
      if (R.bool(!R.bool(($.data != null)))) {
        $.cks = R.copy(R.at($.club_skillslist, $.club));
        const _loop5Source = $.cks;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.sk = R.copy(_loop5Source[_loop5Key]);
          c.f.lostclubskill($.sk, R.slot($, "clbpara"));
        }
        $.club = 0;
      } else {
        $.cks = R.copy(R.at($.club_skillslist, R.at($.data, "club")));
        const _loop6Source = $.cks;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.sk = R.copy(_loop6Source[_loop6Key]);
          c.f.lostclubskill($.sk, R.child(R.slot($, "data"), "clbpara"));
        }
        R.child(R.slot($, "data"), "club").value = 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("selectclub", function rule_selectclub(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    try {
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      if (R.bool(!R.eq($.club, 0))) {
        return 1;
      }
      if (R.bool(!R.bool($.id))) {
        return 2;
      }
      $.t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
      $.t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
      if (R.bool((R.bool(c.f.in_array($.id, $.t1_list)) || R.bool(c.f.in_array($.id, $.t2_list))))) {
        $.club = R.copy($.id);
        c.f.updateskill();
        return 0;
      }
      return 3;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
