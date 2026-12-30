// BUFFALO · alive.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.declare("gbnum", function rule_gbnum(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pdata"]);
    try {
      R.alias(R.slot($, "gbnum"), R.slot(c.globals, "gbnum"));
      R.alias(R.slot($, "gbingdata"), R.slot(c.globals, "gbingdata"));
      if (R.bool((R.bool($.gbnum) && R.bool((R.lookup($.gbingdata, R.at($.pdata, "pid")) != null))))) {
        return c.f.count(R.at($.gbingdata, R.at($.pdata, "pid")));
      } else {
        return 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("gbsum", function rule_gbsum(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pdata"]);
    try {
      R.alias(R.slot($, "gbnum"), R.slot(c.globals, "gbnum"));
      R.alias(R.slot($, "gbingdata"), R.slot(c.globals, "gbingdata"));
      if (R.bool((R.bool($.gbnum) && R.bool((R.lookup($.gbingdata, R.at($.pdata, "pid")) != null))))) {
        $.gbsum = 0;
        const _loop1Source = R.at($.gbingdata, R.at($.pdata, "pid"));
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.gad = R.copy(_loop1Source[_loop1Key]);
          R.modify(R.slot($, "gbsum"), "+", R.at($.gad, "wager"));
        }
        return $.gbsum;
      } else {
        return 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("odds", function rule_odds(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "startime"), R.slot(c.globals, "startime"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      $.pasttime = (R.num($.now) - R.num($.starttime));
      if (R.bool((R.cmp($.pasttime, 180) <= 0))) {
        $.timeodds = 5;
      } else {
        $.timeodds = R.arithmetic(5, "/", R.arithmetic($.pasttime, "/", 180));
      }
      $.timeodds = R.arithmetic(c.f.round((R.num($.timeodds) * R.num(100000))), "/", 100000);
      return $.timeodds;
      return null;
    } finally { R.release($); }
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      c.f.define("CURSCRIPT", "alive");
      c.include("./include/common.inc.php", $, false, true);
      c.include("./include/game/special.func.php", $, false, true);
      if (R.bool((R.bool(!R.bool(($.alivemode != null))) || R.bool(R.eq($.alivemode, "last"))))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE " + R.str($.tablepre) + "players.type=0 AND " + R.str($.tablepre) + "players.hp>0 ORDER BY " + R.str($.tablepre) + "players.money DESC, " + R.str($.tablepre) + "players.killnum DESC")));
      } else if (R.bool(R.eq($.alivemode, "all"))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE " + R.str($.tablepre) + "players.type=0 AND " + R.str($.tablepre) + "players.hp>0 ORDER BY " + R.str($.tablepre) + "players.money DESC, " + R.str($.tablepre) + "players.killnum DESC")));
      } else {
        c.emit("error");
        c.exit(null);
      }
      $.alivedata = R.copy(($.apdata = R.record()));
      _loop2: while (R.bool(($.apdata = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.apara = R.copy(c.f.get_clbpara(R.at($.apdata, "clbpara")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.apara, "ai_master"))))) {
          continue _loop2;
        }
        if (R.bool((R.bool((R.bool(!R.bool(($.alivemode != null))) || R.bool(R.eq($.alivemode, "last")))) && R.bool((R.cmp(c.f.count($.alivedata), $.alivelimit) >= 0))))) {
          break _loop2;
        }
        $.uresult = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str(R.at($.apdata, "name")) + "'")));
        $.urdata = R.copy($.db.fetch_array($.uresult));
        if (R.bool(!R.bool($.urdata))) {
          $.urdata = R.dict(["wingames", 0, "validgames", 0, "motto", ""]);
        }
        $.apdata = R.copy(c.f.array_merge($.urdata, $.apdata));
        R.remove($, "uresult");
        R.remove($, "urdata");
        R.child(R.slot($, "apdata"), "iconImg").value = (R.str(R.at($.apdata, "gd")) + "_" + R.str(R.at($.apdata, "icon")) + ".gif");
        R.child(R.slot($, "apdata"), "winrate").value = R.copy((R.bool(R.at($.apdata, "wingames")) ? (R.str(c.f.round((R.num(R.arithmetic(R.at($.apdata, "wingames"), "/", R.at($.apdata, "validgames"))) * R.num(100)))) + R.str("%")) : "0%"));
        if (R.bool((R.cmp((R.num(R.at($.apdata, "endtime")) - R.num(R.at($.apdata, "validtime"))), 0) > 0))) {
          R.child(R.slot($, "apdata"), "apm").value = R.arithmetic(c.f.round((R.num((R.num(R.arithmetic(R.at($.apdata, "cmdnum"), "/", (R.num(R.at($.apdata, "endtime")) - R.num(R.at($.apdata, "validtime"))))) * R.num(60))) * R.num(1000))), "/", 1000);
        } else {
          R.child(R.slot($, "apdata"), "apm").value = 0;
        }
        R.child(R.slot($, "apdata"), "nick").value = R.copy(c.f.titles_get_desc(R.at($.apdata, "nick")));
        R.child(R.slot($, "alivedata"), R.at($.apdata, "pid")).value = R.copy($.apdata);
      }
      $.adata = R.record();
      if (R.bool(!R.bool(($.gbmode != null)))) {
        $.gbmode = "none";
      }
    }
    if (["gb_result"].includes(_jump) || (!_jump && R.bool($.gamblingon))) {
      if (!_jump) {
        R.alias(R.slot($, "gshoplist"), R.slot(c.globals, "gshoplist"));
        R.alias(R.slot($, "credits2_values"), R.slot(c.globals, "credits2_values"));
        R.alias(R.slot($, "no_self_sponsored"), R.slot(c.globals, "no_self_sponsored"));
        R.alias(R.slot($, "sponsor_title"), R.slot(c.globals, "sponsor_title"));
        R.alias(R.slot($, "gnpctype"), R.slot(c.globals, "gnpctype"));
        R.alias(R.slot($, "gnpcsub"), R.slot(c.globals, "gnpcsub"));
        $.gbinfo = "";
        $.gbingdata = R.copy(($.gbeddata = R.copy(($.gambled = R.record()))));
        $.gbpool = 0;
        $.nowodds = R.copy(c.f.odds());
        $.result2 = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "gambling WHERE 1")));
        $.gbnum = R.copy($.db.num_rows($.result2));
        if (R.bool($.gbnum)) {
          _loop3: while (R.bool(($.gbdata = R.copy($.db.fetch_array($.result2))))) {
            c.tick();
            R.child(R.child(R.slot($, "gbingdata"), R.at($.gbdata, "bid")), R.at($.gbdata, "uid")).value = R.copy($.gbdata);
            R.child(R.slot($, "gbeddata"), R.at($.gbdata, "uid")).value = R.copy($.gbdata);
            R.modify(R.slot($, "gbpool"), "+", R.at($.gbdata, "wager"));
          }
        }
        const _loop4Source = $.alivedata;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          R.alias(R.slot($, "ad"), R.slot(_loop4Source, _loop4Key));
          R.child(R.slot($, "ad"), "gbnum").value = R.copy(c.f.gbnum($.ad));
          R.child(R.slot($, "ad"), "gbsum").value = R.copy(c.f.gbsum($.ad));
        }
      }
      if (["gb_result"].includes(_jump) || (!_jump && R.bool((R.bool($.cuser) && R.bool($.cpass))))) {
        if ((!_jump && R.bool((R.cmp($.gamestate, 20) < 0)))) {
          R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "no_start"));
        } else if ((!_jump && R.bool((R.bool(R.eq($.gbmode, "gamble")) && R.bool((R.cmp((R.num($.now) - R.num($.starttime)), 600) >= 0)))))) {
          R.modify(R.slot($, "gbinfo"), ".", "⟪000003⟫");
        } else if ((!_jump && R.bool((R.bool(R.eq($.gbmode, "gamble")) && R.bool((R.cmp($.areanum, $.areaadd) >= 0)))))) {
          R.modify(R.slot($, "gbinfo"), ".", "⟪000004⟫");
        } else if ((!_jump && R.bool((R.cmp($.gamestate, 30) >= 0)))) {
          R.modify(R.slot($, "gbinfo"), ".", "⟪000005⟫");
        } else if ((!_jump && R.bool((R.bool((R.cmp($.gbpool, 8000) >= 0)) && R.bool((R.cmp($.wager, 50) > 0)))))) {
          R.modify(R.slot($, "gbinfo"), ".", "⟪000006⟫");
        } else {
          if (!_jump) {
            $.uresult = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
          }
          if ((!_jump && R.bool(!R.bool($.db.num_rows($.uresult))))) {
            R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "login_check"));
          } else {
            if (!_jump) {
              $.udata = R.copy($.db.fetch_array($.uresult));
            }
            if ((!_jump && R.bool(!R.eq(R.at($.udata, "password"), $.cpass)))) {
              R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "wrong_pw"));
            } else if ((!_jump && R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0)))) {
              R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "user_ban"));
            } else if ((!_jump && R.bool((R.cmp($.alivenum, 0) <= 0)))) {
              R.modify(R.slot($, "gbinfo"), ".", "⟪000007⟫0⟪000008⟫<br>");
            } else {
              if (!_jump) {
                $.uid = R.copy(R.at($.udata, "uid"));
                $.uname = R.copy(R.at($.udata, "username"));
                $.credits2 = R.copy(R.at($.udata, "credits2"));
                if (R.bool((R.bool(($.gbmode != null)) && R.bool(!R.eq($.gbmode, "none", true))))) {
                  if (R.bool((R.bool(!R.bool($.bet)) || R.bool(R.eq($.bet, "none"))))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000009⟫<br>");
                    _jump = "gb_result"; continue _flow;
                  }
                  $.bresult = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players LEFT JOIN " + R.str($.gtablepre) + "users ON " + R.str($.tablepre) + "players.name=" + R.str($.gtablepre) + "users.username WHERE " + R.str($.tablepre) + "players.pid='" + R.str($.bet) + "'")));
                  if (R.bool(!R.bool($.db.num_rows($.bresult)))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000010⟫<br>");
                    _jump = "gb_result"; continue _flow;
                  }
                  $.bdata = R.copy($.db.fetch_array($.bresult));
                  if (R.bool((R.bool((R.cmp(R.at($.bdata, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.bdata, "state"), 10) >= 0))))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000011⟫");
                    _jump = "gb_result"; continue _flow;
                  }
                  if (R.bool((R.cmp(R.at($.bdata, "type"), 1) >= 0))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000012⟫");
                    _jump = "gb_result"; continue _flow;
                  }
                  $.bpara = R.copy(c.f.get_clbpara(R.at($.bdata, "clbpara")));
                  if (R.bool(!R.bool(!R.bool(R.lookup($.bpara, "ai_master"))))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000013⟫");
                    _jump = "gb_result"; continue _flow;
                  }
                  $.bet = R.int($.bet);
                  $.bname = R.copy(R.at($.bdata, "name"));
                  $.bid = R.copy(R.at($.bdata, "pid"));
                  $.gbudata = R.copy(R.at($.gbeddata, R.at($.udata, "uid")));
                  if (R.bool((R.bool($.no_self_sponsored) && R.bool(R.eq($.bname, $.uname))))) {
                    R.modify(R.slot($, "gbinfo"), ".", "⟪000014⟫<br>");
                    _jump = "gb_result"; continue _flow;
                  }
                  if (R.bool(R.eq($.gbmode, "gsponsor"))) {
                    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gbudata, "bitm")))) || R.bool(!R.bool(!R.bool(R.lookup($.gbudata, "bnid"))))))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000015⟫<br>");
                      _jump = "gb_result"; continue _flow;
                    }
                    $.iresult = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "shopitem WHERE sid = '" + R.str($.gbid) + "'")));
                    $.iteminfo = R.copy($.db.fetch_array($.iresult));
                    $.bnum = R.int($.gbinum);
                    if (R.bool(!R.bool($.iteminfo))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000016⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    }
                    if (R.bool((R.cmp(R.at($.iteminfo, "num"), 0) <= 0))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000017⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    } else if (R.bool((R.cmp($.bnum, 0) <= 0))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000018⟫0⟪000019⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    } else if (R.bool((R.cmp($.bnum, R.at($.iteminfo, "num")) > 0))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000020⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    } else if (R.bool((R.cmp((R.num($.credits2) * R.num($.credits2_values)), (R.num(R.at($.iteminfo, "price")) * R.num($.bnum))) < 0))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000021⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    } else if (R.bool((R.bool(!R.bool(c.f.preg_match("/^(WC|WD|WF|Y|B|C|TN|GB|H|V|M)/", R.at($.iteminfo, "itmk")))) && R.bool((R.cmp($.bnum, 1) > 0))))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000022⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    } else if (R.bool((R.cmp(R.at($.iteminfo, "area"), R.arithmetic($.areanum, "/", $.areaadd)) > 0))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000023⟫<br><br>");
                      _jump = "gb_result"; continue _flow;
                    }
                    $.inum = (R.num(R.at($.iteminfo, "num")) - R.num($.bnum));
                    $.sid = R.copy(R.at($.iteminfo, "sid"));
                    $.db.query(("UPDATE " + R.str($.tablepre) + "shopitem SET num = '" + R.str($.inum) + "' WHERE sid = '" + R.str($.sid) + "'"));
                    $.cost_credits2 = R.copy(c.f.round(R.arithmetic((R.num(R.at($.iteminfo, "price")) * R.num($.bnum)), "/", $.credits2_values)));
                    R.modify(R.slot($, "credits2"), "-", $.cost_credits2);
                    $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2='" + R.str($.credits2) + "' WHERE uid='" + R.str($.uid) + "'"));
                    R.modify(R.slot($, "gbinfo"), ".", ("⟪000024⟫" + R.str($.cost_credits2) + "⟪000025⟫" + R.str($.bnum) + "⟪000026⟫" + R.str(R.at($.iteminfo, "item")) + "。<br>"));
                    c.f.addnews($.now, "gpost", (R.str((R.str($.sponsor_title) + R.str(" "))) + R.str(R.at($.udata, "username"))), R.at($.iteminfo, "item"), (R.str((R.str(R.at($.bdata, "nick")) + R.str(" "))) + R.str(R.at($.bdata, "name"))), R.at($.bdata, "pls"), $.bnum);
                    $.gnpcdata = R.record();
                    R.child(R.slot($, "gnpcdata"), "pls").value = R.copy(R.at($.bdata, "pls"));
                    R.child(R.slot($, "gnpcdata"), "clbpara").value = R.dict(["sponsor", R.copy($.uid), "post", R.copy($.bet), "postid", 6]);
                    R.child(R.slot($, "gnpcdata"), "itm6").value = R.copy(R.at($.iteminfo, "item"));
                    R.child(R.slot($, "gnpcdata"), "itmk6").value = R.copy(R.at($.iteminfo, "itmk"));
                    R.child(R.slot($, "gnpcdata"), "itme6").value = R.copy(R.at($.iteminfo, "itme"));
                    R.child(R.slot($, "gnpcdata"), "itms6").value = (R.num(R.at($.iteminfo, "itms")) * R.num($.bnum));
                    R.child(R.slot($, "gnpcdata"), "itmsk6").value = R.copy(R.at($.iteminfo, "itmsk"));
                    $.nid = R.copy(R.at(c.f.addnpc($.gnpctype, $.gnpcsub, 1, $.now, $.gnpcdata), 0));
                    R.modify(R.slot($, "gbinfo"), ".", ("⟪000027⟫" + R.str(R.at($.bdata, "name")) + "⟪000028⟫~<br>"));
                    if (R.bool((R.bool($.gbnum) && R.bool((R.lookup($.gbeddata, R.at($.udata, "uid")) != null))))) {
                      $.db.query(("UPDATE " + R.str($.tablepre) + "gambling SET bnid='" + R.str($.nid) + "' WHERE uid='" + R.str($.uid) + "'"));
                    } else {
                      $.db.query(("INSERT INTO " + R.str($.tablepre) + "gambling (uid,uname,bnid) VALUES ('" + R.str($.uid) + "','" + R.str($.uname) + "','" + R.str($.nid) + "')"));
                    }
                  } else if (R.bool(R.eq($.gbmode, "gamble"))) {
                    $.wager = R.copy(c.f.ceil(R.int($.wager)));
                    if (R.bool((R.bool((R.cmp($.wager, $.credits2) > 0)) || R.bool((R.cmp($.wager, 1000) > 0))))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000029⟫");
                    } else if (R.bool((R.bool((R.cmp($.gbpool, 8000) >= 0)) && R.bool((R.cmp($.wager, 50) > 0))))) {
                      R.modify(R.slot($, "gbinfo"), ".", "⟪000006⟫");
                    } else {
                      if (R.bool((R.cmp($.wager, 0) <= 0))) {
                        R.modify(R.slot($, "gbinfo"), ".", "⟪000030⟫");
                      } else if (R.bool((R.bool($.gbnum) && R.bool((R.lookup($.gbeddata, R.at($.udata, "uid")) != null))))) {
                        if (R.bool((R.cmp(R.add(R.at($.gbudata, "wager"), $.wager), 1000) > 0))) {
                          R.modify(R.slot($, "gbinfo"), ".", "⟪000029⟫");
                        } else if (R.bool((R.bool((R.cmp($.gbpool, 8000) >= 0)) && R.bool((R.cmp(R.add(R.at($.gbudata, "wager"), $.wager), 50) > 0))))) {
                          R.modify(R.slot($, "gbinfo"), ".", "⟪000006⟫");
                        } else if (R.bool((R.bool(!R.eq(R.at($.gbudata, "bid"), $.bet)) && R.bool(!R.eq(R.at($.gbudata, "bid"), 0))))) {
                          R.modify(R.slot($, "gbinfo"), ".", "⟪000031⟫");
                        } else {
                          $.bwager = R.add(R.at($.gbudata, "wager"), $.wager);
                          $.odds = R.arithmetic(R.add((R.num(R.at($.gbudata, "wager")) * R.num(R.at($.gbudata, "odds"))), (R.num($.nowodds) * R.num($.wager))), "/", $.bwager);
                          $.db.query(("UPDATE " + R.str($.tablepre) + "gambling SET bid='" + R.str($.bet) + "',bname='" + R.str($.bname) + "',wager='" + R.str($.bwager) + "',odds='" + R.str($.odds) + "' WHERE uid='" + R.str($.uid) + "'"));
                          if (R.bool(R.eq($.db.affected_rows(), 1))) {
                            R.modify(R.child(R.child(R.slot($, "gbeddata"), R.at($.udata, "uid")), "wager"), "+", $.wager);
                            R.modify(R.slot($, "gbinfo"), ".", (R.str((R.str("⟪000032⟫") + R.str($.bname))) + R.str("⟪000033⟫")));
                            R.modify(R.slot($, "credits2"), "-", $.wager);
                            if (R.bool((R.lookup($.alivedata, $.bet) != null))) {
                              R.modify(R.child(R.child(R.slot($, "alivedata"), $.bet), "gbsum"), "+", $.wager);
                            }
                            $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2='" + R.str($.credits2) + "' WHERE uid='" + R.str($.uid) + "'"));
                          } else {
                            R.modify(R.slot($, "gbinfo"), ".", "⟪000034⟫");
                          }
                        }
                      } else {
                        $.db.query(("INSERT INTO " + R.str($.tablepre) + "gambling (uid,uname,bid,bname,wager,odds) VALUES ('" + R.str($.uid) + "','" + R.str($.uname) + "','" + R.str($.bet) + "','" + R.str($.bname) + "','" + R.str($.wager) + "','" + R.str($.nowodds) + "')"));
                        if (R.bool(R.eq($.db.affected_rows(), 1))) {
                          R.child(R.child(R.slot($, "gbeddata"), R.at($.udata, "uid")), "wager").value = R.copy($.wager);
                          R.child(R.child(R.slot($, "gbeddata"), R.at($.udata, "uid")), "bname").value = R.copy($.bname);
                          R.modify(R.slot($, "gbinfo"), ".", (R.str((R.str("⟪000032⟫") + R.str($.bname))) + R.str("⟪000035⟫")));
                          R.modify(R.slot($, "credits2"), "-", $.wager);
                          R.increment(R.slot($, "gbnum"), 1, true);
                          if (R.bool((R.lookup($.alivedata, $.bet) != null))) {
                            R.increment(R.child(R.child(R.slot($, "alivedata"), $.bet), "gbnum"), 1, true);
                            R.modify(R.child(R.child(R.slot($, "alivedata"), $.bet), "gbsum"), "+", $.wager);
                          }
                          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2='" + R.str($.credits2) + "' WHERE uid='" + R.str($.uid) + "'"));
                        } else {
                          R.modify(R.slot($, "gbinfo"), ".", "⟪000034⟫");
                        }
                      }
                    }
                  }
                }
              }
              if (_jump === "gb_result") _jump = null;
              if (!_jump) {
                if (R.bool((R.bool($.gbnum) && R.bool((R.lookup($.gbeddata, R.at($.udata, "uid")) != null))))) {
                  $.gbudata = R.copy(R.at($.gbeddata, R.at($.udata, "uid")));
                  if (R.bool((R.cmp(R.at($.gbudata, "wager"), 0) > 0))) {
                    R.modify(R.slot($, "gbinfo"), ".", (R.str((R.str((R.str((R.str("<span class='yellow'>⟪000036⟫") + R.str(R.at($.gbudata, "bname")))) + R.str("⟪000037⟫"))) + R.str(R.at($.gbudata, "wager")))) + R.str("；</span><br>")));
                  }
                  if (R.bool((R.cmp(R.at($.gbudata, "bnid"), 0) > 0))) {
                    R.modify(R.slot($, "gbinfo"), ".", "<span class='yellow'>⟪000038⟫</span><br>");
                  }
                  $.gbact = 1;
                } else {
                  R.modify(R.slot($, "gbinfo"), ".", "<span class='grey'>⟪000039⟫</span>");
                  $.gbact = 0;
                }
              }
            }
          }
        }
        if (!_jump) {
          R.child(R.child(R.slot($, "adata"), "innerHTML"), "gbinfo").value = R.copy($.gbinfo);
        }
      } else if (!_jump) {
        R.modify(R.slot($, "gbinfo"), ".", R.at($._ERROR, "no_login"));
      }
    }
    if (!_jump) {
      if (R.bool(!R.bool(($.alivemode != null)))) {
        c.include(c.f.template("alive"), $, false, false);
      } else {
        c.include(c.f.template("alivelist"), $, false, false);
        R.child(R.child(R.slot($, "adata"), "innerHTML"), "alivelist").value = R.copy(c.f.ob_get_contents());
        if (R.bool($.gamblingon)) {
          R.child(R.child(R.slot($, "adata"), "innerHTML"), "gbinfo").value = R.copy($.gbinfo);
          if (R.bool(($.credits2 != null))) {
            R.child(R.child(R.slot($, "adata"), "innerHTML"), "credits2").value = R.copy($.credits2);
          }
        }
        if (R.bool(($.error != null))) {
          R.child(R.child(R.slot($, "adata"), "innerHTML"), "error").value = R.copy($.error);
        }
        c.f.ob_clean();
        $.jgamedata = R.copy(c.f.compatible_json_encode($.adata));
        c.emit($.jgamedata);
        c.f.ob_end_flush();
      }
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
