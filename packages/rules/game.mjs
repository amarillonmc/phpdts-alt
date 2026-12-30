// BUFFALO · game.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "game");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/game.php", 8);
  }
  if (R.bool((R.bool(c.f.function_exists("ruleset_game_page_hook")) && R.bool(c.f.ruleset_game_page_hook())))) {
    c.exit(null);
  }
  if (R.bool((R.bool(($.mode != null)) && R.bool(R.eq($.mode, "quit"))))) {
    c.f.gsetcookie("user", "");
    c.f.gsetcookie("pass", "");
    c.f.header("Location: index.php");
    c.exit(null);
  }
  $.pdata = R.copy(c.f.fetch_playerdata_by_name($.cuser));
  if (R.bool(!R.bool($.pdata))) {
    c.f.header((R.str((R.str("Location: valid.php") + R.str("?"))) + R.str(R.at(c.globals._SERVER, "QUERY_STRING"))));
    c.exit(null);
  }
  if (R.bool(!R.eq(R.at($.pdata, "pass"), $.cpass))) {
    $.tr = R.copy($.db.query(("SELECT `password` FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
    $.tp = R.copy($.db.fetch_array($.tr));
    $.password = R.copy(R.at($.tp, "password"));
    if (R.bool(R.eq($.password, $.cpass))) {
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pass='" + R.str($.password) + "' WHERE name='" + R.str($.cuser) + "'"));
    } else {
      c.f.gexit(R.at($._ERROR, "wrong_pw"), "/game.php", 30);
    }
  }
  if (R.bool(R.eq($.gamestate, 0))) {
    c.f.header("Location: end.php");
    c.exit(null);
  }
  $.pdata = R.copy(c.f.race_ai_resolve_active($.pdata));
  $.gametype = 0;
  R.child(R.slot($, "pdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pdata, "clbpara")));
  R.child(R.slot($, "pdata"), "weppara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "weppara")));
  R.child(R.slot($, "pdata"), "wep2para").value = R.copy(c.f.get_itmpara(R.at($.pdata, "wep2para")));
  R.child(R.slot($, "pdata"), "itmpara0").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara0")));
  R.child(R.slot($, "pdata"), "itmpara1").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara1")));
  R.child(R.slot($, "pdata"), "itmpara2").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara2")));
  R.child(R.slot($, "pdata"), "itmpara3").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara3")));
  R.child(R.slot($, "pdata"), "itmpara4").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara4")));
  R.child(R.slot($, "pdata"), "itmpara5").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara5")));
  R.child(R.slot($, "pdata"), "itmpara6").value = R.copy(c.f.get_itmpara(R.at($.pdata, "itmpara6")));
  R.child(R.slot($, "pdata"), "arbpara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "arbpara")));
  R.child(R.slot($, "pdata"), "arhpara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "arhpara")));
  R.child(R.slot($, "pdata"), "arapara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "arapara")));
  R.child(R.slot($, "pdata"), "arfpara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "arfpara")));
  R.child(R.slot($, "pdata"), "artpara").value = R.copy(c.f.get_itmpara(R.at($.pdata, "artpara")));
  R.extract($, $.pdata, c.constant("EXTR_REFS"));
  c.f.init_playerdata();
  $.log = "";
  if (R.bool(c.f.ending_routes_enabled())) {
    c.f.dissociation_tick(R.slot($, "pdata"));
  }
  if (R.bool(c.f.race_ai_reconnect(R.slot($, "pdata")))) {
    R.extract($, $.pdata, c.constant("EXTR_REFS"));
    c.f.init_playerdata();
  }
  c.f.init_profile();
  if (R.bool(c.f.wheelchair_entry_notice(R.slot($, "pdata")))) {
    c.f.player_save($.pdata);
  }
  $.chatdata = R.copy(c.f.getchat(0, $.teamID));
  $.emdata = R.copy(c.f.get_emdata());
  $.result = R.copy($.db.query(("SELECT lid,time,log FROM " + R.str($.tablepre) + "log WHERE toid = '" + R.str($.pid) + "' AND prcsd = 0 ORDER BY time,lid")));
  $.llist = "";
  _loop1: while (R.bool(($.logtemp = R.copy($.db.fetch_array($.result))))) {
    c.tick();
    R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str(c.f.date("H:i:s", R.at($.logtemp, "time"))) + R.str("⟪025707⟫"))) + R.str(R.at($.logtemp, "log")))) + R.str("<br />")));
    R.modify(R.slot($, "llist"), ".", (R.str(R.at($.logtemp, "lid")) + R.str(",")));
  }
  if (R.bool(!R.bool(!R.bool($.llist)))) {
    $.llist = (R.str((R.str("(") + R.str(c.f.substr($.llist, 0, (-R.num(1)))))) + R.str(")"));
    $.db.query(("UPDATE " + R.str($.tablepre) + "log SET prcsd=1 WHERE toid = '" + R.str($.pid) + "' AND lid IN " + R.str($.llist)));
  }
  if (R.bool((R.cmp($.hp, 0) > 0))) {
    if (R.bool((R.bool((R.bool((R.bool((R.cmp($.now, R.add($.noisetime, $.noiselimit)) <= 0)) && R.bool($.noisemode))) && R.bool(!R.eq($.noiseid, $.pid)))) && R.bool(!R.eq($.noiseid2, $.pid))))) {
      if (R.bool((R.cmp((R.num($.now) - R.num($.noisetime)), 60) < 0))) {
        $.noisesec = (R.num($.now) - R.num($.noisetime));
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.noisesec) + "⟪000086⟫" + R.str(R.at($.plsinfo, $.noisepls)) + "⟪000087⟫" + R.str(R.at($.noiseinfo, $.noisemode)) + "⟪025703⟫</span><br>"));
      } else {
        $.noisemin = R.copy(c.f.floor(R.arithmetic((R.num($.now) - R.num($.noisetime)), "/", 60)));
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.noisemin) + "⟪000088⟫" + R.str(R.at($.plsinfo, $.noisepls)) + "⟪000087⟫" + R.str(R.at($.noiseinfo, $.noisemode)) + "⟪025703⟫</span><br>"));
      }
    }
    if (R.bool($.coldtimeon)) {
      $.cdover = R.add(R.add((R.num($.cdsec) * R.num(1000)), $.cdmsec), $.cdtime);
      $.nowmtime = R.copy(c.f.floor((R.num(c.f.getmicrotime()) * R.num(1000))));
      $.rmcdtime = R.copy((R.bool((R.cmp($.nowmtime, $.cdover) >= 0)) ? 0 : (R.num($.cdover) - R.num($.nowmtime))));
    }
  }
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    $.dtime = R.copy(c.f.date("⟪000154⟫", $.endtime));
    $.kname = "";
    if (R.bool($.bid)) {
      $.result = R.copy($.db.query(("SELECT name FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.bid) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.kname = R.copy($.db.result($.result, 0));
      }
    }
    if (R.bool((R.bool(($.groomid != null)) && R.bool(!R.bool(R.lookup($.clbpara, "ruleset_ending_shown")))))) {
      $.room_id = R.copy(c.f.intval($.groomid));
      $.result = R.copy($.db.query(("SELECT gruleset FROM " + R.str($.gtablepre) + "game WHERE groomid = " + R.str($.room_id))));
      if (R.bool($.db.num_rows($.result))) {
        $.room_data = R.copy($.db.fetch_array($.result));
        $.ruleset_id = R.copy(R.at($.room_data, "gruleset"));
        if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/story_config.php")), $, true, false);
          $.story = R.copy(c.f.get_ruleset_story($.ruleset_id, "ending"));
          if (R.bool($.story)) {
            R.child(R.slot($, "clbpara"), "ruleset_ending_shown").value = true;
            $.db.query((R.str((R.str(("UPDATE " + R.str($.tablepre) + "players SET clbpara='")) + R.str(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE"))))) + R.str(("' WHERE name='" + R.str($.cuser) + "'"))));
            $.opendialog = "ruleset_ending";
            $.dialogue_id = "ruleset_ending";
            R.alias(R.slot($, "dialogues"), R.slot(c.globals, "dialogues"));
            R.alias(R.slot($, "dialogue_log"), R.slot(c.globals, "dialogue_log"));
            R.child(R.slot($, "dialogues"), "ruleset_ending").value = R.dict([0, R.copy(R.at($.story, "content"))]);
            R.child(R.slot($, "dialogue_log"), "ruleset_ending").value = ("<span class='red'>⟪000163⟫</span><br>" + R.str(R.at($.story, "title")) + "<br><br>");
          }
        }
      }
    }
    $.mode = "death";
  } else if (R.bool((R.bool((R.bool(R.eq($.state, 1)) || R.bool(R.eq($.state, 2)))) || R.bool(R.eq($.state, 3))))) {
    $.mode = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fishing")))) ? "fishing" : "rest"));
  } else if (R.bool($.itms0)) {
    $.mode = "itemmain";
  } else {
    $.mode = "command";
  }
  $.command = "enter";
  $.cmd = R.copy(($.main = ""));
  if (R.bool((R.bool(R.eq($.action, "corpse")) || R.bool((R.bool(R.eq($.action, "pacorpse")) && R.bool((R.cmp($.gamestate, 40) < 0))))))) {
    $.cid = R.copy($.bid);
    if (R.bool($.cid)) {
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.cid) + "' AND hp=0")));
      if (R.bool((R.cmp($.db.num_rows($.result), 0) > 0))) {
        $.edata = R.copy($.db.fetch_array($.result));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
        c.f.findcorpse(R.slot($, "edata"));
        R.extract($, $.edata, c.constant("EXTR_PREFIX_ALL"), "w");
        c.f.init_battle_rev($.pdata, $.edata, 1);
        $.main = "battle_rev";
      }
    }
  } else if (R.bool((R.bool((R.bool(R.eq($.action, "chase")) || R.bool(R.eq($.action, "pchase")))) || R.bool(R.eq($.action, "dfight"))))) {
    $.enemyid = R.copy($.bid);
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.enemyid) + "' AND hp>0 AND pls='" + R.str($.pls) + "'")));
    if (R.bool((R.cmp($.db.num_rows($.result), 0) > 0))) {
      $.edata = R.copy($.db.fetch_array($.result));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
      c.f["revbattle\\findenemy_rev"]($.edata);
      $.main = "battle_rev";
    }
  } else if (R.bool(R.eq($.action, "neut"))) {
    $.nid = R.copy($.bid);
    if (R.bool($.nid)) {
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.nid) + "' AND hp>0")));
      if (R.bool((R.cmp($.db.num_rows($.result), 0) > 0))) {
        $.edata = R.copy($.db.fetch_array($.result));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
        c.f["revbattle\\findneut"](R.slot($, "edata"), 1);
        R.extract($, $.edata, c.constant("EXTR_PREFIX_ALL"), "w");
        c.f.init_battle_rev($.pdata, $.edata, 1);
        $.main = "battle_rev";
      }
    }
  }
  if (R.bool((R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool($.coldtimeon))) && R.bool($.showcoldtimer))) && R.bool($.rmcdtime)))) {
    R.modify(R.slot($, "log"), ".", ("⟪000152⟫<span id=\"timer\" class=\"yellow\">0.0</span>⟪000091⟫<script type=\"text/javascript\">demiSecTimerStarter(" + R.str($.rmcdtime) + ");</script><br>"));
  }
  if (R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "lasttimes"))))))) {
    $.flag = R.copy(c.f.check_skilllasttimes(R.slot($, "pdata")));
    if (R.bool($.flag)) {
      c.f.player_save($.pdata);
      $.pdata = R.copy(c.f.fetch_playerdata_by_name($.cuser));
      R.child(R.slot($, "pdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pdata, "clbpara")));
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      c.f.init_playerdata();
      c.f.init_profile();
    }
  }
  if (R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))))) && R.bool(c.f.in_array("inf_dizzy", R.at($.clbpara, "skill")))))) {
    $.dizzy_times = (R.num((R.num(R.add(R.at(R.at($.clbpara, "starttimes"), "inf_dizzy"), R.at(R.at($.clbpara, "lasttimes"), "inf_dizzy"))) - R.num($.now))) * R.num(1000));
    R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"yellow\">⟪000089⟫</span><br>⟪000090⟫<span id=\"timer\" class=\"yellow\">") + R.str($.dizzy_times))) + R.str(".0</span>⟪000091⟫<br><script type=\"text/javascript\">demiSecTimerStarter("))) + R.str($.dizzy_times))) + R.str(");</script>")));
  }
  if (R.bool(R.eq($.club, 0))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
    c.f.getclub($.name, R.slot($, "c1"), R.slot($, "c2"), R.slot($, "c3"));
    R.child(R.slot($, "clubavl"), 0).value = 0;
    R.child(R.slot($, "clubavl"), 1).value = R.copy($.c1);
    R.child(R.slot($, "clubavl"), 2).value = R.copy($.c2);
    R.child(R.slot($, "clubavl"), 3).value = R.copy($.c3);
  }
  if (R.bool(c.f.function_exists("ruleset_game_render_hook"))) {
    c.f.ruleset_game_render_hook(R.slot($, "pdata"));
    R.extract($, $.pdata, c.constant("EXTR_REFS"));
  }
  $.just_made_choice = (R.bool((R.lookup(c.globals._POST, "command") != null)) && R.bool(R.eq(c.f.strpos(R.at(c.globals._POST, "command"), "dialogue_choice"), 0, true)));
  if (R.bool((R.bool(!R.bool($.just_made_choice)) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dialogue")))) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))))))))) {
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))) {
      $.opendialog = "dialogue";
      $.dialogue_id = R.copy(R.at($.clbpara, "dialogue"));
    } else {
      $.opendialog = R.copy(R.at($.clbpara, "noskip_dialogue"));
    }
  }
  if (R.bool(($.opendialog != null))) {
    R.modify(R.slot($, "log"), ".", ("<script>\n\tvar dialogElement = document.getElementById('" + R.str($.opendialog) + "');\n\tif(dialogElement && dialogElement.showModal) {\n\t\tdialogElement.showModal();\n\t}\n\t</script>"));
  }
  $.wheelchair_panel = R.copy(c.f.wheelchair_panel($.pdata));
  if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
    c.include("./api.php", $, false, false);
  } else {
    c.include(c.f.template("game"), $, false, false);
  }
  return 1;
}
