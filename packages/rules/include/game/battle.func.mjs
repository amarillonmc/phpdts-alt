import {npcCaption} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/battle.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("findteam", function rule_findteam(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w_pdata"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019161⟫</span><br>");
        $.mode = "command";
        return null;
      }
      $.battle_title = "⟦v00002⟧";
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      R.extract($, $.w_pdata, c.constant("EXTR_PREFIX_ALL"), "w");
      c.f.init_battle_rev($.pdata, $.w_pdata);
      $.main = "battle_rev";
      R.modify(R.slot($,"log"),".",event("teamFind",{name:'<span class="yellow">'+R.str($.w_name)+'</span>'})+"<br>");
      c.include(c.f.template("findteam"), $, false, false);
      $.cmd = R.copy(c.f.ob_get_contents());
      c.f.ob_clean();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("findcorpse", function rule_findcorpse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w_pdata","redisplay"], [0]);
    if (_args.length <= 1) $.redisplay = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "allow_destory_corpse"), R.slot(c.globals, "allow_destory_corpse"));
      R.alias(R.slot($, "no_destory_corpse_type"), R.slot(c.globals, "no_destory_corpse_type"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      $.battle_title = "⟦v00001⟧";
      c.f.vanity_corpsebox_check(R.slot($, "w_pdata"), R.slot($, "pdata"), $.redisplay);
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      R.extract($, $.w_pdata, c.constant("EXTR_PREFIX_ALL"), "w");
      c.f.init_battle_rev($.pdata, $.w_pdata, 1);
      $.main = "battle_rev";
      R.modify(R.slot($,"log"),".",event("bodyFind",{name:'<span class="red">'+R.str($.w_name)+'</span>'})+"<br>");
      const _loop1Source = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art", "itm0", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.value = R.copy(_loop1Source[_loop1Key]);
        $.value = (R.str("w_") + R.str($.value));
        if (R.bool(!R.eq(c.f.strpos($.value, "itm"), false, true))) {
          $.k_value = R.copy(c.f.str_replace("itm", "itmk", $.value));
          $.s_value = R.copy(c.f.str_replace("itm", "itms", $.value));
          $.sk_value = R.copy(c.f.str_replace("itm", "itmsk", $.value));
        } else {
          $.k_value = (R.str($.value) + R.str("k"));
          $.s_value = (R.str($.value) + R.str("s"));
          $.sk_value = (R.str($.value) + R.str("sk"));
        }
        R.alias(R.slot($, R.str((R.str($.value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.k_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.k_value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.s_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.s_value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.sk_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.sk_value) + R.str("_words")))));
        if (R.bool(!R.eq(c.f.strpos($.value, "itm"), false, true))) {
          $.para_value = (R.str("w_itmpara") + R.str(c.f.substr($.value, 5)));
        } else {
          $.para_value = (R.str($.value) + R.str("para"));
        }
        $[R.str((R.str($.value) + R.str("_words")))] = R.copy(c.f.parse_nameinfo_desc($[R.str($.value)], $.w_horizon, "", "", (R.bool(($[R.str($.para_value)] != null)) ? $[R.str($.para_value)] : ""), $[R.str($.k_value)]));
        $[R.str((R.str($.k_value) + R.str("_words")))] = R.copy(c.f.parse_kinfo_desc($[R.str($.k_value)], $[R.str($.sk_value)]));
        $[R.str((R.str($.sk_value) + R.str("_words")))] = R.copy((R.bool(!R.bool($[R.str($.sk_value)])) ? "" : c.f.parse_skinfo_desc($[R.str($.sk_value)], $[R.str($.k_value)], 1)));
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
      $.loot_depot_flag = 0;
      if (R.bool(c.f.in_array($.w_type,c.globals.can_lootdepot_type))) {
        $.loot_depot_flag = R.copy((R.bool(c.f.depot_getlist($.w_name, $.w_type)) ? 1 : 0));
      }
      $.cstick_flag = 0;
      if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock("tl_cstick", $.pdata))) && R.bool(!R.bool(c.f.check_skill_cost("tl_cstick", $.pdata)))))) {
        $.cstick_flag = R.copy((R.bool(c.f.in_array($.w_type, c.f.get_skillvars("tl_cstick", "notype"))) ? 0 : 1));
      }
      $.pickpocket_flag = 0;
      if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock("tl_pickpocket", $.pdata))) && R.bool(!R.bool(c.f.check_skill_cost("tl_pickpocket", $.pdata)))))) {
        $.pickpocket_flag = 1;
      }
      $.corpsebox_flag = 0;
      $.w_cpara_arr = R.copy(c.f.get_clbpara(($.w_clbpara ?? "")));
      $.w_clbpara = $.w_cpara_arr;
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.w_cpara_arr, "corpse_prank"))) && R.bool(!R.bool(c.f.check_skill_unlock("tl_corpsebox", $.pdata))))) && R.bool(!R.bool(c.f.check_skill_cost("tl_corpsebox", $.pdata)))))) {
        $.corpsebox_flag = 1;
      }
      if (R.bool(R.eq($.w_type, 14))) {
        $.seen = R.copy((R.lookup(R.lookup($.clbpara, "achvars", true), "corpse_n14", true) ?? 0));
        R.child(R.child(R.slot($, "clbpara"), "achvars"), "corpse_n14").value = R.copy((R.bool($.redisplay) ? c.f.max(1, $.seen) : R.add($.seen, 1)));
      }
      c.include(c.f.template("corpse"), $, false, false);
      $.cmd = R.copy(c.f.ob_get_contents());
      c.f.ob_clean();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("senditem", function rule_senditem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.slot($, "message"), R.slot(c.globals, "message"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.mateid = R.copy($.bid);
      if (R.bool((R.bool(!R.bool($.mateid)) || R.bool(!R.eq($.action, "team"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019165⟫</span><br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019166⟫</span><br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.mateid) + "'")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        R.modify(R.slot($, "log"), ".", "⟪019167⟫<br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      $.edata = R.copy($.db.fetch_array($.result));
      if (R.bool(!R.eq(R.at($.edata, "pls"), $.pls) || !R.eq($.edata.pgroup,$.pgroup))) {
        const _loop2Source = $.hplsinfo;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.hgroup = _loop2Key;
          $.hpls = R.copy(_loop2Source[_loop2Key]);
          R.modify(R.slot($, "plsinfo"), "+", $.hpls);
        }
        R.modify(R.slot($,"log"),".",event("teamDeparted",{name:'<span class="yellow">'+R.str(npcCaption($.edata))+'</span>',place:'<span class="yellow">'+R.str(R.at($.plsinfo,$.pls))+'</span>'})+"<br>");
        $.mode = "command";
        $.action = "";
        $.bid = 0;
        return null;
      } else if (R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str(npcCaption($.edata)))) + R.str("</span>⟪019169⟫<br>")));
        $.mode = "command";
        $.action = "";
        $.bid = 0;
        return null;
      } else if (R.bool((R.bool(!R.bool($.teamID)) || R.bool(R.str($.edata.teamID)!==R.str($.teamID))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str(npcCaption($.edata)))) + R.str("</span>⟪019170⟫<br>")));
        $.mode = "command";
        $.action = "";
        $.bid = 0;
        return null;
      }
      if (R.bool(!R.bool(!R.bool($.message)))) {
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("teamTell",{name:npcCaption($.edata),text:$.message}))+'</span>'+"<br>");
        $.w_log = '<span class="lime">'+R.str(event("teamHear",{name:$.name,text:$.message}))+'</span>'+"<br>";
        if (R.bool(!R.bool(R.at($.edata, "type")))) {
          c.f.logsave(R.at($.edata, "pid"), $.now, $.w_log, "c");
        }
      }
      if (R.bool(!R.eq($.command, "back"))) {
        $.itmn = /^itm[1-6]$/.test(R.str($.command)) ? $.command.slice(3) : -1;
        if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.itmn)))]))) {
          R.modify(R.slot($, "log"), ".", "⟪019174⟫");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
        R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
        R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
        R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
        R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
        R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
        if (R.bool(c.f.fcg_phantom($.itmpara))) {
          R.modify(R.slot($, "log"), ".", "⟪019175⟫<br>");
          $.mode = "command";
          return null;
        }
        if (R.bool(c.f.in_array("V", c.f.get_itmsk_array($.itmsk)))) {
          R.modify(R.slot($, "log"), ".", "⟪019177⟫<br>⟪019176⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        R.extract($, $.edata, c.constant("EXTR_PREFIX_ALL"), "w");
        _loop3: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.at($.edata, (R.str("itms") + R.str($.i)))))) {
            R.child(R.slot($, "edata"), (R.str("itm") + R.str($.i))).value = R.copy($.itm);
            R.child(R.slot($, "edata"), (R.str("itmk") + R.str($.i))).value = R.copy($.itmk);
            R.child(R.slot($, "edata"), (R.str("itme") + R.str($.i))).value = R.copy($.itme);
            R.child(R.slot($, "edata"), (R.str("itms") + R.str($.i))).value = R.copy($.itms);
            R.child(R.slot($, "edata"), (R.str("itmsk") + R.str($.i))).value = R.copy($.itmsk);
            R.child(R.slot($, "edata"), (R.str("itmpara") + R.str($.i))).value = R.copy($.itmpara);
            R.modify(R.slot($,"log"),".",event("teamGive",{item:'<span class="yellow">'+R.str(R.at($.edata,"itm"+R.str($.i)))+'</span>',name:'<span class="yellow">'+R.str($.w_name)+'</span>'})+"<br>");
            $.w_log = event("teamReceive",{name:'<span class="yellow">'+R.str($.name)+'</span>',item:'<span class="yellow">'+R.str(R.at($.edata,"itm"+R.str($.i)))+'</span>'});
            if (R.bool(!R.bool($.w_type))) {
              c.f.logsave($.w_pid, $.now, $.w_log, "t");
            }
            c.f.addnews($.now, "senditem", $.name, $.w_name, $.itm, $.nick);
            c.f.player_save($.edata);
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
            $.itme = R.copy(($.itms = 0));
            $.action = "";
            $.bid = 0;
            return null;
          }
        }
        R.modify(R.slot($,"log"),".",event("teamFull",{name:'<span class="yellow">'+R.str($.w_name)+'</span>'})+"<br>");
      }
      $.action = "";
      $.bid = 0;
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
