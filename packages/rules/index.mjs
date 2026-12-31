import {roomGroup,roomPanel,staleSelection} from "../engine/rooms.mjs"
// BUFFALO · index.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      c.f.define("CURSCRIPT", "index");
      c.include("./include/common.inc.php", $, false, true);
      if(!R.bool($.roomact)&&c.options.get?.roomview==="1"){c.emit(roomPanel(c,$));return 1;}
      if(R.bool($.roomact)&&staleSelection(c,$))return 1;
      $.timing = 0;
      if (R.bool((R.cmp($.gamestate, 10) > 0))) {
        $.timing = (R.num($.now) - R.num($.starttime));
      } else {
        if (R.bool((R.cmp($.starttime, $.now) > 0))) {
          $.timing = (R.num($.starttime) - R.num($.now));
        } else {
          $.timing = 0;
        }
      }
      $.adminmsg = R.copy(c.f.file_get_contents("./gamedata/adminmsg.htm"));
      $.systemmsg = R.copy(c.f.file_get_contents("./gamedata/systemmsg.htm"));
    }
    if (["roommng_flag"].includes(_jump) || (!_jump && R.bool(!R.bool(!R.bool($.roomact))))) {
      if (!_jump) {
        $.rindex = R.record();
        if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
          $.rerror = "no_login";
          _jump = "roommng_flag"; continue _flow;
        }
        if (R.bool(!R.bool($.udata))) {
          $.rerror = "login_check";
          _jump = "roommng_flag"; continue _flow;
        }
        if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
          $.rerror = "wrong_pw";
          _jump = "roommng_flag"; continue _flow;
        }
        if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
          $.rerror = "user_ban";
          _jump = "roommng_flag"; continue _flow;
        }
        if (R.bool(R.eq($.roomact, "create"))) {
          $.ruleset_id = R.copy((R.bool(($.ruleset != null)) ? $.ruleset : ""));
          c.f.roommng_create_new_room(R.slot($, "udata"), $.ruleset_id);
        } else if (R.bool(R.eq($.roomact, "create_ruleset"))) {
          $.ruleset_id = R.copy((R.bool(($.ruleset != null)) ? $.ruleset : ""));
          if (R.bool(!R.bool($.ruleset_id))) {
            $.rerror = "invalid_ruleset";
            _jump = "roommng_flag"; continue _flow;
          }
          c.f.roommng_create_new_room(R.slot($, "udata"), $.ruleset_id);
        } else if (R.bool(!R.eq(c.f.strpos($.roomact, "join"), false, true))) {
          $.join_id = R.int(c.f.str_replace("join", "", $.roomact));
          c.f.roommng_join_room($.join_id, R.slot($, "udata"));
        } else if (R.bool(R.eq($.roomact, "exit"))) {
          c.f.roommng_exit_room(R.slot($, "udata"));
        } else if (R.bool(R.eq($.roomact, "close"))) {
          c.f.roommng_close_own_room(R.slot($, "udata"));
        }
        R.remove($, "roomact");
      }
      if (_jump === "roommng_flag") _jump = null;
      if (!_jump) {
        if (R.bool((R.bool(!R.bool(!R.bool($.rerror))) && R.bool((R.lookup($._ERROR, $.rerror) != null))))) {
          R.child(R.child(R.slot($, "rindex"), "innerHTML"), "roomerror").value = R.copy(R.at($._ERROR, $.rerror));
        } else {
          R.child(R.slot($, "rindex"), "url").value = "index.php";
          $.fcg_room = R.copy($.db.fetch_array($.db.query((R.str(("SELECT g.gruleset FROM " + R.str($.gtablepre) + "users u JOIN " + R.str($.gtablepre) + "game g ON g.groomid=u.roomid WHERE u.uid=")) + R.str(R.int(R.at($.udata, "uid")))))));
          if (R.bool(R.eq((R.lookup($.fcg_room, "gruleset", true) ?? ""), "FCG", true))) {
            R.child(R.slot($, "rindex"), "url").value = "fcg.php";
          } else if (R.bool(R.eq((R.lookup($.fcg_room, "gruleset", true) ?? ""), "BUILD", true))) {
            R.child(R.slot($, "rindex"), "url").value = "build.php";
          }
        }
        c.f.ob_clean();
        c.emit(c.f.compatible_json_encode($.rindex));
        c.f.ob_end_flush();
        c.exit(null);
      }
    } else if (!_jump) {
      if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
        $.now_rooms = R.copy((R.bool(!R.bool(!R.bool($.roomlist))) ? c.f.count($.roomlist) : 0));
        $.rooms = R.record();
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
        $.available_rulesets = R.record();
        if (R.bool(c.f.get_ruleset_config())) {
          const _loop1Source = c.f.get_ruleset_config();
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.ruleset_id = _loop1Key;
            $.config = R.copy(_loop1Source[_loop1Key]);
            if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.cuser))) && R.bool(!R.bool(!R.bool($.cpass))))) && R.bool(c.f.can_create_ruleset_room($.ruleset_id, $.udata))))) {
              R.child(R.slot($, "available_rulesets")).value = R.dict([
                "id", R.copy($.ruleset_id),
                "name", R.copy(R.at($.config, "name")),
                "description", R.copy(R.at($.config, "description")),
                "category", roomGroup($.ruleset_id),
                "cost", R.copy(R.at($.config, "credits_cost")),
                "admin_free", (R.bool(R.at($.config, "admin_free")) && R.bool((R.cmp(R.at($.udata, "groupid"), 2) >= 0)))
              ]);
            }
          }
        }
        const _loop2Source = $.roomlist;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.rkey = _loop2Key;
          $.rinfo = R.copy(_loop2Source[_loop2Key]);
          $.room = R.record();
          R.child(R.slot($, "room"), "id").value = R.copy($.rkey);
          R.child(R.slot($, "room"), "status").value = R.copy(R.at($.gstate, R.at($.rinfo, "gamestate")));
          R.child(R.slot($, "room"), "owner").value = R.copy(R.at($.rinfo, "groomownid"));
          R.child(R.slot($, "room"), "nums").value = R.copy(R.at($.rinfo, "groomnums"));
          if (R.bool(!R.bool(!R.bool(R.lookup($.rinfo, "gruleset"))))) {
            $.room_ruleset_config = R.copy(c.f.get_ruleset_config(R.at($.rinfo, "gruleset")));
            R.child(R.slot($, "room"), "ruleset").value = R.copy((R.bool($.room_ruleset_config) ? R.at($.room_ruleset_config, "name") : R.at($.rinfo, "gruleset")));
          } else {
            R.child(R.slot($, "room"), "ruleset").value = "";
          }
          $.action = R.record();
          if (R.bool((R.bool(!R.bool(!R.bool($.cuser))) && R.bool(!R.bool(!R.bool($.cpass)))))) {
            if (R.bool(!R.bool(!R.bool($.groomid)))) {
              if (R.bool(R.eq($.groomid, $.rkey))) {
                R.child(R.slot($, "action")).value = "⟪016559⟫";
                if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rinfo, "groomownid")))) && R.bool(R.eq(R.at($.rinfo, "groomownid"), $.cuser))))) {
                  R.child(R.slot($, "action")).value = "⟪016645⟫";
                }
              } else {
                R.child(R.slot($, "action")).value = "-";
              }
            } else {
              R.child(R.slot($, "action")).value = "⟪016646⟫";
            }
          } else {
            R.child(R.slot($, "action")).value = "-";
          }
          R.child(R.slot($, "room"), "action").value = R.copy($.action);
          R.child(R.slot($, "rooms")).value = R.copy($.room);
        }
        c.emit(c.f.json_encode(R.dict([
          "num", R.copy($.gamenum),
          "state", R.copy(R.at($.gstate, $.gamestate)),
          "timing", R.copy($.timing),
          "showNowTime", (R.cmp($.gamestate, 10) > 0),
          "showNextTime", (R.cmp($.starttime, $.now) > 0),
          "maxDamagePlayer", R.copy($.hplayer),
          "maxDamage", R.copy($.hdamage),
          "lastResult", R.copy(R.at($.gwin, $.winmode)),
          "lastWinner", R.copy($.winner),
          "areaHour", R.copy($.areahour),
          "areaLimit", R.copy($.arealimit),
          "areaAdd", R.copy($.areaadd),
          "areaNum", R.copy($.areanum),
          "areaAutoHide", (R.bool($.areaesc) && R.bool((R.cmp($.gamestate, 40) < 0))),
          "validNum", R.copy($.validnum),
          "aliveNum", R.copy($.alivenum),
          "deathNum", R.copy($.deathnum),
          "roomID", R.copy($.groomid),
          "maxRooms", R.copy($.max_rooms),
          "canCreateRoom", (R.bool((R.bool((R.cmp($.now_rooms, $.max_rooms) < 0)) && R.bool(!R.bool($.groomid)))) && R.bool((R.bool(!R.bool(!R.bool($.cuser))) && R.bool(!R.bool(!R.bool($.cpass)))))),
          "rooms", R.copy($.rooms),
          "availableRulesets", R.copy($.available_rulesets),
          "rulesetEnabled", !R.eq(c.f.get_ruleset_config(), false, true),
          "news", R.copy($.adminmsg),
          "username", R.copy($.cuser),
          "credits2", R.copy((R.bool(!R.bool(!R.bool($.udata))) ? R.at($.udata, "credits2") : 0))
        ])));
        return null;
      } else {
        c.include(c.f.template("index"), $, false, false);
      }
    }
    if (!_jump) {
      c.emit("\n<!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.1//EN\" \"http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd\">\n<html>\n <head>\n<script type=\"text/javascript\">\nvar gaJsHost = ((\"https:\" == document.location.protocol) ? \"https://ssl.\" : \"http://www.\");\ndocument.write(unescape(\"%3Cscript src='\" + gaJsHost + \"google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E\"));\n</script>\n<script type=\"text/javascript\">\ntry {\nvar pageTracker = _gat._getTracker(\"UA-9744745-2\");\npageTracker._trackPageview();\n} catch(err) {}</script>\n </head>\n</html>\n");
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
