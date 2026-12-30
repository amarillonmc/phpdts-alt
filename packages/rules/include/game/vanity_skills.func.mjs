// BUFFALO · include/game/vanity_skills.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("vanity_graffiti_words", function rule_vanity_graffiti_words(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "heads", R.dict([0, "⟪024001⟫", 1, "⟪024002⟫", 2, "⟪024003⟫", 3, "⟪024004⟫", 4, "⟪024005⟫", 5, "⟪024006⟫", 6, "⟪024007⟫", 7, "⟪024008⟫"]),
      "tails", R.dict([0, "⟪024009⟫", 1, "⟪024010⟫", 2, "⟪024011⟫", 3, "⟪024012⟫", 4, "⟪024013⟫", 5, "⟪024014⟫", 6, "⟪024015⟫", 7, "⟪024016⟫"])
    ]);
    return null;
  });
  c.declare("vanity_ventrilo_sounds", function rule_vanity_ventrilo_sounds(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["G", "⟪024017⟫", "D", "⟪024018⟫", "F", "⟪024019⟫", "⟦s00002⟧", "⟪024020⟫", "⟦s00003⟧", "⟪024021⟫", "birdsong", "⟪024022⟫"]);
    return null;
  });
  c.declare("vanity_sponsor_slots", function rule_vanity_sponsor_slots(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uidata"]);
    $.slots = R.record();
    _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      $.has = (R.bool(!R.bool(!R.bool(R.lookup($.uidata, (R.str("itms") + R.str($.i)))))) && R.bool(!R.bool(!R.bool(R.lookup($.uidata, (R.str("itm") + R.str($.i)))))));
      $.label = R.copy((R.bool($.has) ? c.f.htmlspecialchars(R.at($.uidata, (R.str("itm") + R.str($.i))), c.constant("ENT_QUOTES"), "UTF-8") : "⟪024023⟫"));
      R.child(R.slot($, "slots"), $.i).value = ("⟪010146⟫" + R.str($.i) + "：" + R.str($.label));
    }
    return $.slots;
    return null;
  });
  c.declare("vanity_build_confess_line", function rule_vanity_build_confess_line(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pd"]);
    try {
      R.alias(R.slot($, "poseinfo"), R.slot(c.globals, "poseinfo"));
      $.live_pool = R.record();
      $.money = R.copy((R.bool((R.lookup($.pd, "money") != null)) ? R.int(R.at($.pd, "money")) : 0));
      if (R.bool((R.cmp($.money, 3000) >= 0))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024024⟫ " + R.str($.money) + " ⟪024025⟫");
      } else if (R.bool(R.eq($.money, 0, true))) {
        R.child(R.slot($, "live_pool")).value = "⟪024026⟫";
      }
      $.bag_items = R.record();
      $.hazard_items = R.record();
      _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itms") + R.str($.i)))))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itm") + R.str($.i))))))))) {
          $.iname = R.copy(R.at($.pd, (R.str("itm") + R.str($.i))));
          $.ikind = R.copy((R.bool((R.lookup($.pd, (R.str("itmk") + R.str($.i))) != null)) ? R.str(R.at($.pd, (R.str("itmk") + R.str($.i)))) : ""));
          R.child(R.slot($, "bag_items")).value = R.copy($.iname);
          if (R.bool((R.bool((R.bool(R.eq($.iname, "⟦i00751⟧", true)) || R.bool(R.eq(c.f.strpos($.ikind, "P"), 0, true)))) || R.bool(R.eq(c.f.strpos($.ikind, "T"), 0, true))))) {
            R.child(R.slot($, "hazard_items")).value = R.copy($.iname);
          }
        }
      }
      if (R.bool(!R.bool(!R.bool($.hazard_items)))) {
        $.h_itm = R.copy(R.at($.hazard_items, c.f.array_rand($.hazard_items)));
        R.child(R.slot($, "live_pool")).value = ("⟪024027⟫" + R.str($.h_itm) + "⟪024028⟫");
      }
      if (R.bool(!R.bool(!R.bool($.bag_items)))) {
        $.b_itm = R.copy(R.at($.bag_items, c.f.array_rand($.bag_items)));
        R.child(R.slot($, "live_pool")).value = ("⟪024029⟫" + R.str($.b_itm) + "】！");
        R.child(R.slot($, "live_pool")).value = ("⟪024030⟫" + R.str($.b_itm) + "⟪024031⟫");
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "weps")))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "wep")))))) && R.bool(!R.eq((R.bool((R.lookup($.pd, "wepk") != null)) ? R.at($.pd, "wepk") : ""), "WN", true))))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024032⟫" + R.str(R.at($.pd, "wep")) + "⟪024033⟫");
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.pd, "arbs"))) || R.bool((R.bool((R.lookup($.pd, "arbk") != null)) && R.bool(R.eq(R.at($.pd, "arbk"), "DN", true))))))) {
        R.child(R.slot($, "live_pool")).value = "⟪024034⟫";
      } else if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "arb"))))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024035⟫" + R.str(R.at($.pd, "arb")) + "⟪024036⟫");
      }
      $.hp = R.copy((R.bool((R.lookup($.pd, "hp") != null)) ? R.int(R.at($.pd, "hp")) : 0));
      $.mhp = R.copy((R.bool((R.lookup($.pd, "mhp") != null)) ? R.int(R.at($.pd, "mhp")) : 1));
      if (R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool((R.cmp($.mhp, 0) > 0)))) && R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.3))) <= 0))))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024037⟫ " + R.str($.hp) + " ⟪024038⟫");
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pd, "type"))) && R.bool((R.lookup($.pd, "sp") != null)))) && R.bool((R.cmp(R.int(R.at($.pd, "sp")), 50) < 0))))) {
        R.child(R.slot($, "live_pool")).value = "⟪024039⟫";
      }
      if (R.bool((R.bool((R.lookup($.pd, "rage") != null)) && R.bool((R.cmp(R.int(R.at($.pd, "rage")), 100) >= 0))))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024040⟫ " + R.str(R.at($.pd, "rage")) + "⟪024041⟫");
      }
      $.kills = R.copy((R.bool((R.lookup($.pd, "killnum") != null)) ? R.int(R.at($.pd, "killnum")) : 0));
      if (R.bool((R.cmp($.kills, 5) >= 0))) {
        R.child(R.slot($, "live_pool")).value = ("⟪024042⟫ " + R.str($.kills) + " ⟪024043⟫");
      } else if (R.bool((R.bool(R.eq($.kills, 0, true)) && R.bool(!R.bool(R.lookup($.pd, "type")))))) {
        R.child(R.slot($, "live_pool")).value = "⟪024044⟫";
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "pose")))) && R.bool((R.lookup($.poseinfo, R.at($.pd, "pose")) != null))))) {
        $.pose_clean = R.copy(c.f.strip_tags(R.at($.poseinfo, R.at($.pd, "pose"))));
        R.child(R.slot($, "live_pool")).value = ("⟪024045⟫" + R.str($.pose_clean) + "⟪024046⟫");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "inf"))))) {
        R.child(R.slot($, "live_pool")).value = "⟪024047⟫";
      }
      $.generic_pool = c.table("BUFFALO/game/vanity_skills.func","generic_pool");
      $.npc_pool = R.record();
      $.char_pool = R.record();
      $.ptype = R.copy((R.bool((R.lookup($.pd, "type") != null)) ? R.int(R.at($.pd, "type")) : 0));
      $.pname = R.copy((R.bool((R.lookup($.pd, "name") != null)) ? R.str(R.at($.pd, "name")) : ""));
      if (R.bool((R.cmp($.ptype, 0) > 0))) {
        if (R.bool(c.f.in_array($.ptype, R.list([90, 91, 93]), true))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024060⟫";
        }
        if (R.bool(R.eq($.ptype, 93, true))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024061⟫";
        }
        if (R.bool(R.eq($.ptype, 92, true))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024062⟫";
          R.child(R.slot($, "npc_pool")).value = "⟪024063⟫";
        }
        if (R.bool((R.bool(R.eq($.ptype, 7, true)) || R.bool(R.eq($.ptype, 14, true))))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024064⟫";
          R.child(R.slot($, "npc_pool")).value = "⟪024065⟫";
        }
        if (R.bool(c.f.in_array($.ptype, R.list([20, 21, 22, 23, 24]), true))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024066⟫";
          R.child(R.slot($, "npc_pool")).value = "⟪024067⟫";
        }
        if (R.bool(R.eq($.ptype, 25, true))) {
          R.child(R.slot($, "npc_pool")).value = "⟪024068⟫";
        }
        $.char_lines = c.table("BUFFALO/game/vanity_skills.func","char_lines");
        if (R.bool((R.lookup($.char_lines, $.pname) != null))) {
          $.char_pool = R.copy(R.at($.char_lines, $.pname));
        } else if (R.bool(!R.eq(c.objects.position($.pname, "shizuru"), false, true))) {
          R.child(R.slot($, "char_pool")).value = "⟪024129⟫";
        } else if (R.bool(!R.eq(c.objects.position($.pname, "steamSheep"), false, true))) {
          R.child(R.slot($, "char_pool")).value = "⟪024130⟫";
          R.child(R.slot($, "char_pool")).value = "⟪024131⟫";
        } else if (R.bool(!R.eq(c.objects.position($.pname, "mina"), false, true))) {
          R.child(R.slot($, "char_pool")).value = "⟪024133⟫";
        } else if (R.bool(!R.eq(c.objects.position($.pname, "shirakami"), false, true))) {
          R.child(R.slot($, "char_pool")).value = "⟪024135⟫";
          R.child(R.slot($, "char_pool")).value = "⟪024136⟫";
        } else if (R.bool(!R.eq(c.objects.position($.pname, "sanma"), false, true))) {
          R.child(R.slot($, "char_pool")).value = "⟪024137⟫";
        } else if (R.bool(R.eq(c.objects.position($.pname, "whitePhoenix"), 0, true))) {
          $.char_pool = R.copy(R.at($.char_lines, "⟦n00219⟧"));
        }
      }
      $.roll = R.copy(c.f.rand(1, 100));
      if (R.bool(!R.bool(!R.bool($.char_pool)))) {
        if (R.bool((R.cmp($.roll, 65) <= 0))) {
          return R.at($.char_pool, c.f.array_rand($.char_pool));
        }
      } else if (R.bool((R.bool(!R.bool(!R.bool($.npc_pool))) && R.bool((R.cmp($.roll, 40) <= 0))))) {
        return R.at($.npc_pool, c.f.array_rand($.npc_pool));
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.live_pool))) && R.bool((R.cmp($.roll, (R.bool((R.bool(!R.bool(!R.bool($.char_pool))) || R.bool(!R.bool(!R.bool($.npc_pool))))) ? 85 : 55)) <= 0))))) {
        return R.at($.live_pool, c.f.array_rand($.live_pool));
      }
      return R.at($.generic_pool, c.f.array_rand($.generic_pool));
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_confess_hit", function rule_vanity_confess_hit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "askill_tl_confess"))) || R.bool(!R.bool(R.lookup($.pa, "hitrate_times"))))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "tl_confess_done")))))) || R.bool((R.cmp(R.at($.pd, "hp"), 0) <= 0))))) {
        return null;
      }
      $.obbs = R.copy((R.bool(!R.bool(R.lookup($.pd, "type"))) ? R.int(c.f.get_skillvars("tl_confess", "pc_obbs")) : R.int(c.f.get_skillvars("tl_confess", "npc_obbs"))));
      if (R.bool((R.cmp(c.f.diceroll(99), $.obbs) >= 0))) {
        return null;
      }
      R.child(R.slot($, "pa"), "tl_confess_done").value = 1;
      $.line = R.copy(c.f.vanity_build_confess_line($.pd));
      $.ptype = R.copy((R.bool((R.lookup($.pd, "type") != null)) ? R.int(R.at($.pd, "type")) : 0));
      $.prefix = R.copy((R.bool((R.bool((R.lookup($.typeinfo, $.ptype) != null)) && R.bool(!R.eq(R.at($.typeinfo, $.ptype), "", true)))) ? (R.str(R.at($.typeinfo, $.ptype)) + R.str(" ")) : ""));
      $.send_name = (R.str($.prefix) + R.str(R.at($.pd, "name")));
      $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", "3", "time", R.copy($.now), "send", R.copy($.send_name), "recv", R.str(R.int(R.at($.pd, "pls"))), "msg", R.copy($.line)]));
      $.safe_line = R.copy(c.f.htmlspecialchars($.line, c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪024138⟫" + R.str(R.at($.pd, "nm")) + "⟪024139⟫" + R.str($.safe_line) + "」</span><br>"));
      if (R.bool((R.bool(!R.bool($.ptype)) && R.bool(!R.eq((R.bool((R.lookup($.pd, "nm") != null)) ? R.at($.pd, "nm") : ""), "⟦v00003⟧", true))))) {
        R.child(R.slot($, "pd"), "logsave").value = (R.str((R.bool((R.lookup($.pd, "logsave") != null)) ? R.at($.pd, "logsave") : "")) + R.str(("<span class=\"yellow\">" + R.str(R.at($.pa, "name")) + "⟪024140⟫</span><br>")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_skill_fakedeath", function rule_vanity_skill_fakedeath(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      $.times = R.int(c.f.get_skillpara("tl_fakedeath", "times", R.at($.data, "clbpara")));
      if (R.bool((R.cmp($.times, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪024141⟫</span><br>");
        return 0;
      }
      $.ragecost = R.int(c.f.get_skillvars("tl_fakedeath", "ragecost"));
      if (R.bool((R.cmp(R.at($.data, "rage"), $.ragecost) < 0))) {
        R.modify(R.slot($, "log"), ".", ("⟪019380⟫<span class=\"yellow\">" + R.str($.ragecost) + "</span>⟪019381⟫<br>"));
        return 0;
      }
      R.modify(R.child(R.slot($, "data"), "rage"), "-", $.ragecost);
      $.left = (R.num($.times) - R.num(1));
      c.f.set_skillpara("tl_fakedeath", "times", $.left, R.child(R.slot($, "data"), "clbpara"));
      $.lastword = "";
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($.udata))) && R.bool((R.lookup($.udata, "username") != null)))) && R.bool(R.eq(R.at($.udata, "username"), R.at($.data, "name"), true)))) && R.bool((R.lookup($.udata, "lastword") != null))))) {
        $.lastword = R.str(R.at($.udata, "lastword"));
      } else {
        $.res = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str(R.at($.data, "name")) + "'")));
        if (R.bool((R.bool($.res) && R.bool($.db.num_rows($.res))))) {
          $.row = R.copy($.db.fetch_array($.res));
          $.lastword = R.copy((R.bool((R.lookup($.row, "lastword") != null)) ? R.str(R.at($.row, "lastword")) : ""));
        }
      }
      $.nick = R.copy((R.bool((R.lookup($.data, "nick") != null)) ? R.at($.data, "nick") : ""));
      $.dname = R.copy((R.bool((R.bool((R.bool(!R.bool(!R.bool($.nick))) || R.bool(R.eq($.nick, 0, true)))) || R.bool(R.eq($.nick, "0", true)))) ? (R.str((R.str($.nick) + R.str("|"))) + R.str(R.at($.data, "name"))) : R.at($.data, "name")));
      $.lwname = (R.str((R.bool((R.lookup($.typeinfo, 0) != null)) ? (R.str(R.at($.typeinfo, 0)) + R.str(" ")) : "")) + R.str(R.at($.data, "name")));
      $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", "3", "time", R.copy($.now), "send", R.copy($.lwname), "recv", R.str(R.int(R.at($.data, "pls"))), "msg", R.copy($.lastword)]));
      $.fake_cases = R.list([R.list(["death12", ""]), R.list(["death13", ""]), R.list(["death18", ""]), R.list(["death27", "⟦i00892⟧"])]);
      $.picked = R.copy(R.at($.fake_cases, c.f.array_rand($.fake_cases)));
      c.f.addnews($.now, R.at($.picked, 0), $.dname, 0, "", R.at($.picked, 1), $.lastword);
      R.modify(R.slot($, "log"), ".", ("⟪024143⟫<br><span class=\"lime\">⟪024142⟫<span class=\"yellow\">" + R.str($.left) + "</span>⟪010329⟫</span><br>"));
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_skill_graffiti", function rule_vanity_skill_graffiti(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","head_in","tail_in"], [0]);
    if (_args.length <= 1) $.head_in = null;
    if (_args.length <= 2) $.tail_in = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.ragecost = R.int(c.f.get_skillvars("tl_graffiti", "ragecost"));
      if (R.bool((R.cmp(R.at($.data, "rage"), $.ragecost) < 0))) {
        R.modify(R.slot($, "log"), ".", ("⟪019380⟫<span class=\"yellow\">" + R.str($.ragecost) + "</span>⟪019381⟫<br>"));
        return 0;
      }
      $.words = R.copy(c.f.vanity_graffiti_words());
      $.h_idx = R.copy((R.bool((R.bool(!R.eq($.head_in, null, true)) && R.bool((R.lookup(R.lookup($.words, "heads", true), R.int($.head_in)) != null)))) ? R.int($.head_in) : 0));
      $.t_idx = R.copy((R.bool((R.bool(!R.eq($.tail_in, null, true)) && R.bool((R.lookup(R.lookup($.words, "tails", true), R.int($.tail_in)) != null)))) ? R.int($.tail_in) : 0));
      R.modify(R.child(R.slot($, "data"), "rage"), "-", $.ragecost);
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? R.int(R.at($.data, "pgroup")) : 0));
      $.pls = R.int(R.at($.data, "pls"));
      $.gkey = R.copy((R.bool($.pgroup) ? (R.str((R.str($.pgroup) + R.str("_"))) + R.str($.pls)) : R.str($.pls)));
      if (R.bool(!R.bool(c.f.is_array($.gamevars)))) {
        $.gamevars = R.record();
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.gamevars, "graffiti") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.gamevars, "graffiti"))))))) {
        R.child(R.slot($, "gamevars"), "graffiti").value = R.record();
      }
      R.child(R.child(R.slot($, "gamevars"), "graffiti"), $.gkey).value = R.dict(["by", R.str(R.at($.data, "name")), "h", R.copy($.h_idx), "t", R.copy($.t_idx)]);
      c.f.save_gameinfo();
      $.full_msg = (R.str(R.at(R.at($.words, "heads"), $.h_idx)) + R.str(R.at(R.at($.words, "tails"), $.t_idx)));
      R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪024144⟫<span class=\"yellow\">" + R.str($.full_msg) + "</span>」</span><br>"));
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_show_graffiti", function rule_vanity_show_graffiti(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pls","pgroup"]);
    if (_args.length <= 1) $.pgroup = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.gkey = R.copy((R.bool($.pgroup) ? (R.str((R.str(R.int($.pgroup)) + R.str("_"))) + R.str(R.int($.pls))) : R.str(R.int($.pls))));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "graffiti", true), $.gkey))) || R.bool(!R.bool(c.f.is_array(R.at(R.at($.gamevars, "graffiti"), $.gkey))))))) {
        return null;
      }
      $.entry = R.copy(R.at(R.at($.gamevars, "graffiti"), $.gkey));
      $.words = R.copy(c.f.vanity_graffiti_words());
      $.h_idx = R.copy((R.bool((R.lookup($.entry, "h") != null)) ? R.int(R.at($.entry, "h")) : 0));
      $.t_idx = R.copy((R.bool((R.lookup($.entry, "t") != null)) ? R.int(R.at($.entry, "t")) : 0));
      if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.words, "heads", true), $.h_idx) != null))) || R.bool(!R.bool((R.lookup(R.lookup($.words, "tails", true), $.t_idx) != null)))))) {
        return null;
      }
      $.by = R.copy(c.f.htmlspecialchars((R.bool((R.lookup($.entry, "by") != null)) ? R.str(R.at($.entry, "by")) : "⟪024145⟫"), c.constant("ENT_QUOTES"), "UTF-8"));
      $.msg = (R.str(R.at(R.at($.words, "heads"), $.h_idx)) + R.str(R.at(R.at($.words, "tails"), $.t_idx)));
      R.modify(R.slot($, "log"), ".", ("<span class=\"clan\">⟪024146⟫ <span class=\"yellow\">" + R.str($.by) + "</span> ⟪024147⟫" + R.str($.msg) + "」</span><br>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_skill_ventrilo", function rule_vanity_skill_ventrilo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","sound_in"], [0]);
    if (_args.length <= 1) $.sound_in = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.ragecost = R.int(c.f.get_skillvars("tl_ventrilo", "ragecost"));
      if (R.bool((R.cmp(R.at($.data, "rage"), $.ragecost) < 0))) {
        R.modify(R.slot($, "log"), ".", ("⟪019380⟫<span class=\"yellow\">" + R.str($.ragecost) + "</span>⟪019381⟫<br>"));
        return 0;
      }
      $.pls = R.int(R.at($.data, "pls"));
      $.pgroup = R.copy((R.bool((R.lookup($.data, "pgroup") != null)) ? R.int(R.at($.data, "pgroup")) : 0));
      $.candidates = R.record();
      $.place_names = R.copy($.plsinfo);
      if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))) && R.bool(c.f.is_array(R.at($.hplsinfo, $.pgroup)))))) {
        $.place_names = R.copy(R.at($.hplsinfo, $.pgroup));
        const _loop3Source = R.at($.hplsinfo, $.pgroup);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.p_id = _loop3Key;
          $.p_name = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(!R.eq(R.int($.p_id), $.pls, true))) {
            R.child(R.slot($, "candidates")).value = R.int($.p_id);
          }
        }
      } else {
        const _loop4Source = $.plsinfo;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.p_id = _loop4Key;
          $.p_name = R.copy(_loop4Source[_loop4Key]);
          $.p_id = R.int($.p_id);
          if (R.bool(R.eq($.p_id, $.pls, true))) {
            continue _loop4;
          }
          $.area_pos = R.copy((R.bool(c.f.is_array($.arealist)) ? c.f.array_search($.p_id, $.arealist) : false));
          if (R.bool((R.bool((R.bool(!R.eq($.area_pos, false, true)) && R.bool((R.cmp($.area_pos, $.areanum) <= 0)))) && R.bool(!R.bool($.hack))))) {
            continue _loop4;
          }
          R.child(R.slot($, "candidates")).value = R.copy($.p_id);
        }
      }
      if (R.bool(!R.bool($.candidates))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪024148⟫</span><br>");
        return 0;
      }
      $.sounds = R.copy(c.f.vanity_ventrilo_sounds());
      $.glitch = (R.cmp(c.f.rand(1, 100), 10) <= 0);
      if (R.bool($.glitch)) {
        $.nmode = "birdsong";
      } else if (R.bool((R.bool(c.f.is_string($.sound_in)) && R.bool((R.lookup($.sounds, $.sound_in) != null))))) {
        $.nmode = R.copy($.sound_in);
      } else {
        $.skeys = R.copy(c.f.array_keys($.sounds));
        $.nmode = R.copy(R.at($.skeys, c.f.array_rand($.skeys)));
      }
      $.target_pls = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
      $.target_name = R.copy((R.bool((R.lookup($.place_names, $.target_pls) != null)) ? R.at($.place_names, $.target_pls) : "⟪024149⟫"));
      R.modify(R.child(R.slot($, "data"), "rage"), "-", $.ragecost);
      c.f.addnoise($.nmode, "__", $.now, $.target_pls, 0, 0, $.nmode);
      if (R.bool((R.bool($.glitch) && R.bool(!R.eq($.sound_in, "birdsong", true))))) {
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪024150⟫<span class=\"yellow\">" + R.str($.target_name) + "</span>⟪024151⟫</span><br>"));
      } else {
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪024152⟫<span class=\"yellow\">" + R.str(R.at($.sounds, $.nmode)) + "</span>⟪024153⟫<span class=\"yellow\">" + R.str($.target_name) + "</span>】⟪025704⟫</span><br>"));
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_tl_corpsebox_act", function rule_skill_tl_corpsebox_act(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.lock = R.copy(c.f.check_skill_unlock("tl_corpsebox", $.pdata));
      if (R.bool($.lock)) {
        R.modify(R.slot($, "log"), ".", (R.bool((R.lookup(R.lookup(R.lookup($.cskills, "tl_corpsebox", true), "lockdesc", true), $.lock) != null)) ? R.at(R.at(R.at($.cskills, "tl_corpsebox"), "lockdesc"), $.lock) : $.lock));
        return null;
      }
      if (R.bool((R.bool(!R.bool($.edata)) || R.bool((R.cmp(R.at($.edata, "hp"), 0) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪024154⟫<br>");
        return null;
      }
      $.ragecost = R.int(c.f.get_skillvars("tl_corpsebox", "ragecost"));
      if (R.bool((R.cmp(R.at($.pdata, "rage"), $.ragecost) < 0))) {
        R.modify(R.slot($, "log"), ".", ("⟪019380⟫<span class=\"yellow\">" + R.str($.ragecost) + "</span>⟪019381⟫<br>"));
        return null;
      }
      $.epara = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
      if (R.bool(!R.bool(!R.bool(R.lookup($.epara, "corpse_prank"))))) {
        R.modify(R.slot($, "log"), ".", "⟪024155⟫<br>");
        return null;
      }
      R.modify(R.child(R.slot($, "pdata"), "rage"), "-", $.ragecost);
      R.child(R.slot($, "epara"), "corpse_prank").value = R.dict(["by", R.str(R.at($.pdata, "name")), "pid", R.int(R.at($.pdata, "pid"))]);
      R.child(R.slot($, "edata"), "clbpara").value = R.copy($.epara);
      $.note_added = false;
      _loop5: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.edata, (R.str("itms") + R.str($.i)))))) {
          R.child(R.slot($, "edata"), (R.str("itm") + R.str($.i))).value = "⟪006348⟫";
          R.child(R.slot($, "edata"), (R.str("itmk") + R.str($.i))).value = "X";
          R.child(R.slot($, "edata"), (R.str("itme") + R.str($.i))).value = 1;
          R.child(R.slot($, "edata"), (R.str("itms") + R.str($.i))).value = 1;
          R.child(R.slot($, "edata"), (R.str("itmsk") + R.str($.i))).value = "";
          R.child(R.slot($, "edata"), (R.str("itmpara") + R.str($.i))).value = "";
          $.note_added = true;
          break _loop5;
        }
      }
      c.f.player_save($.edata);
      $.note_tip = R.copy((R.bool($.note_added) ? "⟪024156⟫" : ""));
      R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪019689⟫" + R.str($.ragecost) + "⟪024157⟫<span class=\"red\">" + R.str(R.at($.edata, "name")) + "</span>⟪024158⟫" + R.str($.note_tip) + "⟪025703⟫<br>⟪024159⟫</span><br>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_corpsebox_check", function rule_vanity_corpsebox_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w_pdata","finder","redisplay"], [0,1]);
    if (_args.length <= 2) $.redisplay = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      if (R.bool((R.bool((R.bool($.redisplay) || R.bool(!R.bool($.finder)))) || R.bool(!R.bool(!R.bool(R.lookup($.finder, "type"))))))) {
        return null;
      }
      $.wpara = R.copy(c.f.get_clbpara((R.bool((R.lookup($.w_pdata, "clbpara") != null)) ? R.at($.w_pdata, "clbpara") : "")));
      if (R.bool((R.bool(!R.bool(R.lookup($.wpara, "corpse_prank"))) || R.bool(!R.bool(c.f.is_array(R.at($.wpara, "corpse_prank"))))))) {
        return null;
      }
      $.prank = R.copy(R.at($.wpara, "corpse_prank"));
      $.pranker_pid = R.copy((R.bool((R.lookup($.prank, "pid") != null)) ? R.int(R.at($.prank, "pid")) : 0));
      $.pranker_name = R.copy((R.bool((R.lookup($.prank, "by") != null)) ? R.str(R.at($.prank, "by")) : "⟪024160⟫"));
      if (R.bool((R.bool((R.bool((R.cmp($.pranker_pid, 0) > 0)) && R.bool(R.eq($.pranker_pid, R.int(R.at($.finder, "pid")), true)))) || R.bool(R.eq($.pranker_name, R.str(R.at($.finder, "name")), true))))) {
        return null;
      }
      R.remove($.wpara, "corpse_prank");
      R.child(R.slot($, "w_pdata"), "clbpara").value = R.copy($.wpara);
      c.f.player_save($.w_pdata);
      $.safe_pranker = R.copy(c.f.htmlspecialchars($.pranker_name, c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", ("<span class=\"red b\">⟪024161⟫" + R.str(R.at($.w_pdata, "name")) + "⟪024162⟫</span><br>"));
      R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪024163⟫ " + R.str($.safe_pranker) + " ⟪024164⟫</span><br>"));
      $.scream = ("⟪024165⟫" + R.str(R.at($.w_pdata, "name")) + "⟪024166⟫");
      $.send_name = (R.str((R.bool((R.lookup($.typeinfo, 0) != null)) ? (R.str(R.at($.typeinfo, 0)) + R.str(" ")) : "")) + R.str(R.at($.finder, "name")));
      $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", "3", "time", R.copy($.now), "send", R.copy($.send_name), "recv", R.str(R.int(R.at($.finder, "pls"))), "msg", R.copy($.scream)]));
      if (R.bool((R.cmp($.pranker_pid, 0) > 0))) {
        $.tpls = R.copy($.plsinfo);
        if (R.bool(c.f.is_array($.hplsinfo))) {
          const _loop6Source = $.hplsinfo;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.hg = _loop6Key;
            $.hp = R.copy(_loop6Source[_loop6Key]);
            R.modify(R.slot($, "tpls"), "+", $.hp);
          }
        }
        $.p_name = R.copy((R.bool((R.lookup($.tpls, R.at($.finder, "pls")) != null)) ? R.at($.tpls, R.at($.finder, "pls")) : "⟪024167⟫"));
        $.w_log = ("<span class=\"lime\">⟪024168⟫" + R.str(R.at($.finder, "name")) + "⟪019194⟫" + R.str($.p_name) + "⟪024169⟫" + R.str(R.at($.w_pdata, "name")) + "⟪024170⟫</span><br>");
        c.f.logsave($.pranker_pid, $.now, $.w_log, "c");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_trigger_epitaph", function rule_vanity_trigger_epitaph(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pd","death_pls"], [0]);
    if (_args.length <= 1) $.death_pls = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.pd)) || R.bool(!R.bool((R.lookup($.pd, "type") != null))))) || R.bool(!R.eq(R.int(R.at($.pd, "type")), 0, true)))) || R.bool(!R.bool(R.lookup($.pd, "name")))))) {
        return null;
      }
      $.para = R.copy(c.f.get_clbpara((R.bool((R.lookup($.pd, "clbpara") != null)) ? R.at($.pd, "clbpara") : "")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.para, "ai_master")))) || R.bool(!R.bool(!R.bool(R.lookup($.para, "epitaph_done"))))))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.para, "skill"))) || R.bool(!R.bool(c.f.in_array("tl_epitaph", R.at($.para, "skill"), true)))))) {
        return null;
      }
      R.child(R.slot($, "para"), "epitaph_done").value = 1;
      if (R.bool((R.bool((R.lookup($.pd, "clbpara") != null)) && R.bool(c.f.is_array(R.at($.pd, "clbpara")))))) {
        R.child(R.child(R.slot($, "pd"), "clbpara"), "epitaph_done").value = 1;
      } else {
        R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "pid"))))) {
        $.db.array_update((R.str($.tablepre) + "players"), R.dict(["clbpara", R.copy(c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")))]), (R.str((R.str("pid='") + R.str(R.int(R.at($.pd, "pid"))))) + R.str("'")));
      }
      $.lvl = R.copy((R.bool((R.lookup($.pd, "lvl") != null)) ? R.int(R.at($.pd, "lvl")) : 1));
      $.empty_cnt = R.copy((R.bool((R.lookup($.para, "vanity_empty_sch") != null)) ? R.int(R.at($.para, "vanity_empty_sch")) : 0));
      $.food_cnt = R.copy((R.bool((R.lookup($.para, "vanity_food_cnt") != null)) ? R.int(R.at($.para, "vanity_food_cnt")) : 0));
      $.kills = R.copy((R.bool((R.lookup($.pd, "killnum") != null)) ? R.int(R.at($.pd, "killnum")) : 0));
      $.left_money = R.copy((R.bool((R.lookup($.pd, "money") != null)) ? R.int(R.at($.pd, "money")) : 0));
      $.pls_id = R.copy((R.bool(!R.eq($.death_pls, null, true)) ? R.int($.death_pls) : (R.bool((R.lookup($.pd, "pls") != null)) ? R.int(R.at($.pd, "pls")) : 0)));
      $.msg = ("⟪024171⟫ " + R.str(R.at($.pd, "name")) + "⟪024172⟫ Lv." + R.str($.lvl) + "⟪024173⟫ " + R.str($.empty_cnt) + " ⟪024174⟫ " + R.str($.food_cnt) + " ⟪024175⟫ " + R.str($.kills) + " ⟪024176⟫ " + R.str($.left_money) + " ⟪024177⟫");
      $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", "2", "time", R.copy($.now), "send", "⟪024178⟫", "recv", "", "msg", R.copy($.msg)]));
      $.tomb_lore = ("⟪024179⟫ " + R.str(R.at($.pd, "name")) + "⟪024172⟫ Lv." + R.str($.lvl) + "⟪024180⟫ " + R.str($.empty_cnt) + " ⟪024181⟫ " + R.str($.food_cnt) + " ⟪024182⟫ " + R.str($.left_money) + " ⟪024183⟫");
      $.db.array_insert((R.str($.tablepre) + "mapitem"), R.dict([
        "itm", ("『" + R.str(R.at($.pd, "name")) + "⟪024184⟫"),
        "itmk", "X",
        "itme", 1,
        "itms", 1,
        "itmsk", "",
        "pls", R.copy($.pls_id),
        "itmpara", R.copy(c.f.json_encode(R.dict(["lore", R.copy($.tomb_lore)]), c.constant("JSON_UNESCAPED_UNICODE")))
      ]));
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_skill_sponsor", function rule_vanity_skill_sponsor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot_in"], [0]);
    if (_args.length <= 1) $.slot_in = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.slot = R.int($.slot_in);
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.slot, 1) < 0)) || R.bool((R.cmp($.slot, 6) > 0)))) || R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot))))))) || R.bool(!R.bool(R.lookup($.data, (R.str("itm") + R.str($.slot)))))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪024185⟫</span><br>");
        return 0;
      }
      $.ragecost = R.int(c.f.get_skillvars("tl_sponsor", "ragecost"));
      if (R.bool((R.cmp(R.at($.data, "rage"), $.ragecost) < 0))) {
        R.modify(R.slot($, "log"), ".", ("⟪019380⟫<span class=\"yellow\">" + R.str($.ragecost) + "</span>⟪019381⟫<br>"));
        return 0;
      }
      $.raw_para = R.copy((R.bool((R.lookup($.data, (R.str("itmpara") + R.str($.slot))) != null)) ? R.at($.data, (R.str("itmpara") + R.str($.slot))) : ""));
      $.para = R.copy(c.f.get_itmpara($.raw_para));
      if (R.bool((R.bool((R.lookup($.para, "sponsor") != null)) && R.bool(R.eq(R.str(R.at($.para, "sponsor")), R.str(R.at($.data, "name")), true))))) {
        R.modify(R.slot($, "log"), ".", "⟪024186⟫<br>");
        return 0;
      }
      R.modify(R.child(R.slot($, "data"), "rage"), "-", $.ragecost);
      R.child(R.slot($, "para"), "sponsor").value = R.str(R.at($.data, "name"));
      R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.slot))).value = R.copy((R.bool(c.f.is_array($.raw_para)) ? $.para : c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE"))));
      $.safe_itm = R.copy(c.f.htmlspecialchars(R.at($.data, (R.str("itm") + R.str($.slot))), c.constant("ENT_QUOTES"), "UTF-8"));
      R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪024187⟫<span class=\"yellow\">" + R.str($.safe_itm) + "</span>⟪024188⟫<span class=\"gold\">" + R.str(R.at($.data, "name")) + "</span>⟪024189⟫</span><br>"));
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("vanity_broadcast_sponsor", function rule_vanity_broadcast_sponsor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item_name","itmpara","actor_name","always"]);
    if (_args.length <= 2) $.actor_name = "";
    if (_args.length <= 3) $.always = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool($.item_name)) || R.bool(!R.bool($.itmpara))))) {
        return null;
      }
      $.para = R.copy(c.f.get_itmpara($.itmpara));
      if (R.bool(!R.bool(R.lookup($.para, "sponsor")))) {
        return null;
      }
      $.sponsor = R.str(R.at($.para, "sponsor"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.always)) && R.bool(!R.eq($.actor_name, "", true)))) && R.bool(R.eq($.actor_name, $.sponsor, true)))) && R.bool((R.cmp(c.f.diceroll(99), 25) >= 0))))) {
        return null;
      }
      $.clean_item = R.copy(c.f.strip_tags(R.str($.item_name)));
      $.ad_msg = ("⟪024190⟫" + R.str($.clean_item) + "⟪024191⟫" + R.str($.sponsor) + "⟪024192⟫");
      $.db.array_insert((R.str($.tablepre) + "chat"), R.dict(["type", "2", "time", R.copy($.now), "send", "⟪024193⟫", "recv", "", "msg", R.copy($.ad_msg)]));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
