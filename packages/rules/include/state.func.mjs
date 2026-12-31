import {asActor,target} from "../../engine/combat-text.mjs"
import {event} from "../../engine/events.mjs"
// BUFFALO · include/state.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("death", function rule_death(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["death","kname","ktype","annex","data"], [4]);
    if (_args.length <= 1) $.kname = "";
    if (_args.length <= 2) $.ktype = 0;
    if (_args.length <= 3) $.annex = "";
    if (_args.length <= 4) $.data = null;
    try {
      let _jump = null;
      _flow: while (true) {
        c.tick();
        if (!_jump) {
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
          R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
          R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
          R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
          R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
          R.alias(R.slot($, "killmsginfo"), R.slot(c.globals, "killmsginfo"));
          R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
          R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
          if (R.bool(!R.bool(($.data != null)))) {
            R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
            R.alias(R.slot($, "data"), R.slot($, "pdata"));
          }
          if (R.bool(c.f.function_exists("ruleset_natural_death_hook"))) {
            $.ruleset_death_cancelled = R.copy(c.f.ruleset_natural_death_hook(R.slot($, "data"), $.death, $.kname, $.ktype, $.annex));
            if (R.bool(R.eq($.ruleset_death_cancelled, true, true))) {
              return "";
            }
          }
          R.extract($, $.data, c.constant("EXTR_REFS"));
          $.bid = 0;
          $.action = "";
          if (R.bool(!R.bool($.death))) {
            return null;
          }
          if (R.bool(R.eq($.death, "dissociation_timeout", true))) {
            _jump = "natural_death_commit"; continue _flow;
          }
          if (R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool(c.f.in_array($.death, R.list(["kagari1", "kagari2", "kagari3", "salv"]))))) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "rewrite_kagari_shield"))))))) {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.remove($.clbpara, "rewrite_kagari_shield");
            $.hp = R.copy(c.f.max(1, $.mhp));
            $.state = 0;
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪024606⟫</span><br>");
            c.f.player_save($.data);
            return "";
          }
          if (R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss")))))) && R.bool(!R.bool(R.lookup($.clbpara, "kimi_overloaded")))))) {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            $.hp = 1;
            $.mhp = 1;
            $.state = 0;
            if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
              R.child(R.slot($, "clbpara"), "kimi_no_hp").value = 1;
              if (R.bool(!R.bool((R.lookup($.clbpara, "kimi_charge") != null)))) {
                R.child(R.slot($, "clbpara"), "kimi_charge").value = 0;
              }
              R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪024607⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪024608⟫</span><br>");
            }
            c.f.player_save($.data);
            return "";
          }
          if (R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "song_rolling")))))) && R.bool(!R.bool(R.lookup($.clbpara, "kimi_overloaded")))))) {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.remove($.clbpara, "song_rolling");
            $.hp = 1;
            $.state = 0;
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪024609⟫</span><br>");
            c.f.player_save($.data);
            return "";
          }
          if (R.bool((R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool((R.lookup($.clbpara, "star_mark_pls") != null)))) && R.bool(!R.eq(R.at($.clbpara, "star_mark_pls"), "", true)))) && R.bool(!R.bool(R.lookup($.clbpara, "kimi_overloaded")))))) {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
            $.target_pls = R.copy(c.f.intval(R.at($.clbpara, "star_mark_pls")));
            R.remove($.clbpara, "star_mark_pls");
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
            $.safepls = R.copy((R.bool(c.f.function_exists("erc_teleport_places")) ? c.f.erc_teleport_places($.data, 0) : c.f.get_safe_plslist(0)));
            if (R.bool((R.bool(!R.bool(c.f.in_array($.target_pls, $.safepls))) && R.bool(!R.bool(!R.bool($.safepls)))))) {
              $.target_pls = R.copy(R.at($.safepls, c.f.array_rand($.safepls)));
            }
            $.pls = R.copy($.target_pls);
            $.hp = R.copy(c.f.max(1, c.f.round((R.num($.mhp) * R.num(0.5)))));
            $.sp = R.copy(c.f.max($.sp, c.f.round((R.num($.msp) * R.num(0.5)))));
            $.state = 0;
            if (R.bool(c.f.function_exists("lost_searchmemory"))) {
              c.f.lost_searchmemory("all", R.slot($, "data"));
            }
            $.star_place_name = R.copy((R.bool(c.f.function_exists("erc_place_name")) ? c.f.erc_place_name($.data, $.pls) : R.at($.plsinfo, $.pls)));
            R.modify(R.slot($, "log"), ".", ("<span class=\"clan\">⟪024610⟫<span class=\"yellow\">" + R.str($.star_place_name) + "</span>⟪025704⟫</span><br>"));
            c.f.player_save($.data);
            return "";
          }
          if (R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool(R.eq($.death, "trap", true)))) && R.bool(c.f.function_exists("flash_jojo_lethal_guard"))))) {
            $.old_hp = R.copy($.hp);
            $.hp = 0;
            if (R.bool(c.f.flash_jojo_lethal_guard(R.slot($, "data")))) {
              $.state = 0;
              c.f.player_save($.data);
              return "";
            }
            $.hp = R.copy($.old_hp);
          }
        }
        if (_jump === "natural_death_commit") _jump = null;
        if (!_jump) {
          $.hp = 0;
          if (R.bool(R.eq($.death, "dissociation_timeout"))) {
            $.state = 62;
          } else if (R.bool(R.eq($.death, "head_destroyed"))) {
            $.state = 61;
          } else if (R.bool(R.eq($.death, "poison"))) {
            $.state = 26;
          } else if (R.bool(R.eq($.death, "trap"))) {
            $.state = 27;
          } else if (R.bool(R.eq($.death, "c25_hide"))) {
            $.state = 51;
          } else if (R.bool(R.eq($.death, "event"))) {
            $.state = 13;
          } else if (R.bool(R.eq($.death, "hack"))) {
            $.state = 14;
          } else if (R.bool(R.eq($.death, "pmove"))) {
            $.state = 12;
          } else if (R.bool(R.eq($.death, "hsmove"))) {
            $.state = 17;
          } else if (R.bool(R.eq($.death, "umove"))) {
            $.state = 18;
          } else if (R.bool(R.eq($.death, "button"))) {
            $.state = 30;
          } else if (R.bool(R.eq($.death, "suiside"))) {
            $.state = 31;
          } else if (R.bool(R.eq($.death, "gradius"))) {
            $.state = 33;
          } else if (R.bool(R.eq($.death, "SCP"))) {
            $.state = 34;
          } else if (R.bool(R.eq($.death, "salv"))) {
            $.state = 35;
          } else if (R.bool(R.eq($.death, "kagari1"))) {
            $.state = 36;
          } else if (R.bool(R.eq($.death, "kagari2"))) {
            $.state = 37;
          } else if (R.bool(R.eq($.death, "kagari3"))) {
            $.state = 38;
          } else if (R.bool(R.eq($.death, "gg"))) {
            $.state = 39;
          } else if (R.bool(R.eq($.death, "fake_dn"))) {
            $.state = 28;
          } else if (R.bool(R.eq($.death, "thunde"))) {
            $.state = 40;
          } else if (R.bool(R.eq($.death, "s_escape"))) {
            $.state = 42;
          } else if (R.bool(R.eq($.death, "club21_burnout"))) {
            $.state = 44;
          } else if (R.bool(R.eq($.death, "club21_blaster"))) {
            $.state = 45;
          } else if (R.bool(R.eq($.death, "sdestruct"))) {
            $.state = 50;
          } else {
            $.state = 10;
          }
          $.killmsg = "";
          if (R.bool((R.bool(R.eq($.ktype, 0)) && R.bool($.kname)))) {
            $.result = R.copy($.db.query(("SELECT killmsg FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.kname) + "'")));
            $.killmsg = R.copy($.db.result($.result, 0));
          } else if (R.bool((R.bool(!R.eq($.ktype, 0)) && R.bool($.kname)))) {
            $.killmsg = R.copy(R.at($.killmsginfo, $.ktype));
            $.kname = (R.str(R.at($.typeinfo, $.ktype)) + " " + R.str($.kname));
          } else {
            $.kname = "";
            $.killmsg = "";
          }
          $.dname = R.copy($.name);
          if (R.bool(!R.bool($.type))) {
            $.dname = R.copy((R.bool((R.bool(!R.bool(!R.bool($.nick))) || R.bool(R.eq($.nick, 0)))) ? (R.str((R.str($.nick) + R.str("|"))) + R.str($.name)) : $.name));
            R.increment(R.slot($, "alivenum"), -1, true);
            R.increment(R.slot($, "deathnum"), 1, true);
            $.result = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.name) + "'")));
            $.lastword = R.copy($.db.result($.result, 0));
            if (R.bool((R.bool(!R.bool($.lastword)) && R.bool(!R.eq(c.f.strpos($.name, "#AI"), false, true))))) {
              $.lastword = "⟪024611⟫";
            }
            $.lwname = (R.str((R.str(R.at($.typeinfo, $.type)) + R.str(" "))) + R.str($.name));
            $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('3','" + R.str($.now) + "','" + R.str($.lwname) + "','" + R.str($.pls) + "','" + R.str($.lastword) + "')"));
          }
          $.deathtime = R.copy($.now);
          c.f.addnews($.now, (R.str("death") + R.str($.state)), $.dname, $.type, $.kname, $.annex, $.lastword);
          if (R.bool((R.bool(!R.bool(R.at($.data, "type"))) && R.bool(!R.bool(R.lookup($.data, "nm")))))) {
            R.child(R.slot($, "data"), "nm").value = "⟦v00003⟧";
          }
          $.death_source = R.copy(c.f.create_dummy_playerdata());
          c.f.check_death_events(R.slot($, "death_source"), R.slot($, "data"), 1);
          c.f.player_save($.data);
          c.f.save_gameinfo();
          return $.killmsg;
        }
        if (_jump) throw Error("Missing target "+_jump);
        break;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("pre_kill_events", function rule_pre_kill_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","death"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "lwinfo"), R.slot(c.globals, "lwinfo"));
      if (R.bool((R.bool(c.f.function_exists("ruleset_pre_kill_cancel_hook")) && R.bool(R.eq(c.f.ruleset_pre_kill_cancel_hook(R.slot($, "pa"), R.slot($, "pd"), $.active, $.death), true, true))))) {
        return "";
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_no_ss")))))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_overloaded")))))) {
        return "";
      }
      if (R.bool(c.f.is_numeric($.death))) {
        R.child(R.slot($, "pd"), "state").value = R.copy($.death);
      } else if (R.bool(R.eq($.death, "N"))) {
        R.child(R.slot($, "pd"), "state").value = 20;
      } else if (R.bool(R.eq($.death, "P"))) {
        R.child(R.slot($, "pd"), "state").value = 21;
      } else if (R.bool(R.eq($.death, "K"))) {
        R.child(R.slot($, "pd"), "state").value = 22;
      } else if (R.bool(R.eq($.death, "G"))) {
        R.child(R.slot($, "pd"), "state").value = 23;
      } else if (R.bool(R.eq($.death, "J"))) {
        R.child(R.slot($, "pd"), "state").value = 23;
      } else if (R.bool(R.eq($.death, "C"))) {
        R.child(R.slot($, "pd"), "state").value = 24;
      } else if (R.bool(R.eq($.death, "D"))) {
        R.child(R.slot($, "pd"), "state").value = 25;
      } else if (R.bool(R.eq($.death, "F"))) {
        R.child(R.slot($, "pd"), "state").value = 29;
      } else if (R.bool(R.eq($.death, "B"))) {
        R.child(R.slot($, "pd"), "state").value = 60;
      } else if (R.bool(R.eq($.death, "poison"))) {
        R.child(R.slot($, "pd"), "state").value = 26;
      } else if (R.bool(R.eq($.death, "trap"))) {
        R.child(R.slot($, "pd"), "state").value = 27;
      } else if (R.bool(R.eq($.death, "c25_hide"))) {
        R.child(R.slot($, "pd"), "state").value = 51;
      } else if (R.bool(R.eq($.death, "pmove"))) {
        R.child(R.slot($, "pd"), "state").value = 12;
      } else if (R.bool(R.eq($.death, "dn"))) {
        R.child(R.slot($, "pd"), "state").value = 28;
      } else {
        R.child(R.slot($, "pd"), "state").value = 10;
      }
      $.dtype = R.copy(R.at($.pd, "type"));
      $.dname = R.copy(R.at($.pd, "name"));
      $.dpls = R.copy(R.at($.pd, "pls"));
      if (R.bool($.dtype)) {
        $.lastword = R.copy((R.bool(c.f.is_array(R.at($.lwinfo, $.dtype))) ? (R.lookup(R.lookup($.lwinfo, $.dtype, true), $.dname, true) ?? (R.lookup(R.lookup($.lwinfo, $.dtype, true), "default", true) ?? "")) : R.at($.lwinfo, $.dtype)));
      } else {
        $.result = R.copy($.db.query(("SELECT lastword FROM " + R.str($.gtablepre) + "users WHERE username ='" + R.str($.dname) + "'")));
        $.lastword = R.copy($.db.result($.result, 0));
        if (R.bool((R.bool(!R.bool($.lastword)) && R.bool(!R.eq(c.f.strpos($.dname, "#AI"), false, true))))) {
          $.lastword = "⟪024611⟫";
        }
      }
      $.dname = (R.str((R.str(R.at($.typeinfo, R.at($.pd, "type"))) + R.str(" "))) + R.str(R.at($.pd, "name")));
      $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('3','" + R.str($.now) + "','" + R.str($.dname) + "','" + R.str($.dpls) + "','" + R.str($.lastword) + "')"));
      $.dname = R.copy((R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "nick")))) || R.bool(R.eq(R.at($.pd, "nick"), 0)))))) ? (R.str((R.str(R.at($.pd, "nick")) + R.str("|"))) + R.str(R.at($.pd, "name"))) : R.at($.pd, "name")));
      $.kname = R.copy((R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "nick")))) || R.bool(R.eq(R.at($.pa, "nick"), 0)))))) ? (R.str((R.str(R.at($.pa, "nick")) + R.str("|"))) + R.str(R.at($.pa, "name"))) : R.at($.pa, "name")));
      c.f.addnews($.now, (R.str("death") + R.str(R.at($.pd, "state"))), $.dname, $.dtype, $.kname, R.at($.pa, "wep_name"), $.lastword, $.db.insert_id?.() ?? 0);
      if (R.bool(c.f.in_array($.death, R.list(["N", "P", "K", "G", "J", "C", "D", "F", "B"]), true))) {
        c.f.vanity_broadcast_sponsor((R.bool((R.lookup($.pa, "wep_name") != null)) ? R.at($.pa, "wep_name") : (R.bool((R.lookup($.pa, "wep") != null)) ? R.at($.pa, "wep") : "")), (R.bool((R.lookup($.pa, "weppara") != null)) ? R.at($.pa, "weppara") : ""), (R.bool((R.lookup($.pa, "name") != null)) ? R.at($.pa, "name") : ""), !R.bool(R.lookup($.pd, "type")));
      }
      return $.lastword;
      return null;
    } finally { R.release($); }
  });
  c.declare("revive_process", function rule_revive_process(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool((R.bool(c.f.function_exists("erc_revive")) && R.bool(c.f.erc_revive(R.slot($, "pd")))))) {
        c.f.severe_revival(R.slot($, "pd"));
        return "ending_talent";
      }
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(c.f.function_exists("ruleset_revive_process_hook"))) {
        $.ruleset_revival = R.copy(c.f.ruleset_revive_process_hook(R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool(!R.eq($.ruleset_revival, null, true))) {
          if (R.bool((R.bool($.ruleset_revival) && R.bool(c.f.function_exists("severe_revival"))))) {
            c.f.severe_revival(R.slot($, "pd"));
          }
          return $.ruleset_revival;
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
      if (R.bool(!R.bool(R.lookup($.pa, "nm")))) {
        R.child(R.slot($, "pa"), "nm").value = R.copy((R.bool((R.bool($.active) && R.bool(!R.bool(R.at($.pa, "type"))))) ? "⟦v00003⟧" : R.at($.pa, "name")));
      }
      if (R.bool(!R.bool(R.lookup($.pd, "nm")))) {
        R.child(R.slot($, "pd"), "nm").value = R.copy((R.bool((R.bool(!R.bool($.active)) && R.bool(!R.bool(R.at($.pd, "type"))))) ? "⟦v00003⟧" : R.at($.pd, "name")));
      }
      $.revival_flag = 0;
      $.dname = R.copy(R.at($.pd, "name"));
      $.dnick = R.copy(R.at($.pd, "nick"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.revival_flag)) && R.bool(!R.bool(R.at($.pd, "type"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_no_ss")))))) && R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_overloaded")))))) {
        $.revival_flag = "kimi_home";
        R.child(R.slot($, "pd"), "hp").value = 1;
        R.child(R.slot($, "pd"), "mhp").value = 1;
        R.child(R.slot($, "pd"), "state").value = 0;
        if (R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "kimi_no_hp")))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "kimi_no_hp").value = 1;
          if (R.bool(!R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "kimi_charge") != null)))) {
            R.child(R.child(R.slot($, "pd"), "clbpara"), "kimi_charge").value = 0;
          }
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str((R.at($.pd,"nm")==="⟦v00003⟧"?event("songHomeSelf",{song:"⟦s00019⟧"}):event("songHome",{song:"⟦s00019⟧",actor:R.at($.pd,"nm"),again:R.at($.pd,"nm")})))+'</span>'+"<br>");
        } else {
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str((R.at($.pd,"nm")==="⟦v00003⟧"?event("songGoneSelf",{song:"⟦s00019⟧"}):event("songGone",{song:"⟦s00019⟧",actor:R.at($.pd,"nm")})))+'</span>'+"<br>");
        }
        if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
          c.f.severe_revival(R.slot($, "pd"));
        }
        return $.revival_flag;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.revival_flag)) && R.bool(!R.bool(R.at($.pd, "type"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "song_rolling"))))))) {
        $.revival_flag = "rolling_girl";
        R.remove(R.at($.pd, "clbpara"), "song_rolling");
        R.child(R.slot($, "pd"), "hp").value = 1;
        R.child(R.slot($, "pd"), "state").value = 0;
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str((R.at($.pd,"nm")==="⟦v00003⟧"?event("songRollSelf"):event("songRoll",{actor:R.at($.pd,"nm")})))+'</span>'+"<br>");
        if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
          c.f.severe_revival(R.slot($, "pd"));
        }
        return $.revival_flag;
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.revival_flag)) && R.bool(!R.bool(R.at($.pd, "type"))))) && R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "star_mark_pls") != null)))) && R.bool(!R.eq(R.at(R.at($.pd, "clbpara"), "star_mark_pls"), "", true))))) {
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        $.revival_flag = "star_link";
        $.target_pls = R.copy(c.f.intval(R.at(R.at($.pd, "clbpara"), "star_mark_pls")));
        R.remove(R.at($.pd, "clbpara"), "star_mark_pls");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
        $.safepls = R.copy((R.bool(c.f.function_exists("erc_teleport_places")) ? c.f.erc_teleport_places($.pd, 0) : c.f.get_safe_plslist(0)));
        if (R.bool((R.bool(!R.bool(c.f.in_array($.target_pls, $.safepls))) && R.bool(!R.bool(!R.bool($.safepls)))))) {
          $.target_pls = R.copy(R.at($.safepls, c.f.array_rand($.safepls)));
        }
        R.child(R.slot($, "pd"), "pls").value = R.copy($.target_pls);
        R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max(1, c.f.round((R.num(R.at($.pd, "mhp")) * R.num(0.5)))));
        R.child(R.slot($, "pd"), "sp").value = R.copy(c.f.max(R.at($.pd, "sp"), c.f.round((R.num(R.at($.pd, "msp")) * R.num(0.5)))));
        R.child(R.slot($, "pd"), "state").value = 0;
        R.child(R.slot($, "pd"), "bid").value = 0;
        R.child(R.slot($, "pd"), "action").value = "";
        if (R.bool(c.f.function_exists("lost_searchmemory"))) {
          c.f.lost_searchmemory("all", R.slot($, "pd"));
        }
        $.star_place_name = R.copy((R.bool(c.f.function_exists("erc_place_name")) ? c.f.erc_place_name($.pd, $.target_pls) : R.at($.plsinfo, $.target_pls)));
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str((R.at($.pd,"nm")==="⟦v00003⟧"?"⟪024610⟫"+'<span class="yellow">'+R.str($.star_place_name)+'</span>'+"⟪025704⟫":event("songStar",{song:"⟦s00012⟧",actor:R.at($.pd,"nm"),place:'<span class="yellow">'+R.str($.star_place_name)+'</span>'})))+'</span>'+"<br>");
        if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
          c.f.severe_revival(R.slot($, "pd"));
        }
        return $.revival_flag;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.revival_flag)) && R.bool(R.eq($.weather, 18)))) && R.bool(R.eq(R.at($.gamevars, "wth18pid"), R.at($.pd, "pid")))))) {
        $.wthlastime = (R.num($.now) - R.num(R.at($.gamevars, "wth18stime")));
        $.wthlastime = R.copy((R.bool((R.cmp($.wthlastime, 420) <= 0)) ? $.wthlastime : (R.num(600) - R.num($.wthlastime))));
        $.wthpow = R.copy(c.f.min(7, c.f.max(1, c.f.round(R.arithmetic($.wthlastime, "/", 60)))));
        $.wth18_obbs = R.add(R.add(10, c.f.diceroll($.wthpow)), c.f.diceroll($.wthpow));
        $.wth18_dice = R.copy(c.f.diceroll(99));
        if (R.bool((R.cmp($.wth18_dice, $.wth18_obbs) < 0))) {
          $.revival_flag = 18;
          c.f.addnews($.now, "wth18_revival", $.dname, $.dnick);
          R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max($.wth18_obbs, 1));
          R.child(R.slot($, "pd"), "sp").value = R.copy(c.f.max($.wth18_obbs, 1));
          R.child(R.slot($, "pd"), "state").value = 0;
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("reviveOrbs",R.at($.pd,"nm"),{again:R.at($.pd,"nm")}))+'</span>'+"<br>");
          if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
            c.f.severe_revival(R.slot($, "pd"));
          }
          return $.revival_flag;
        }
      }
      if (R.bool((R.bool(!R.bool($.revival_flag)) && R.bool(R.eq($.weather, 17))))) {
        $.aurora_rate = R.copy((R.bool(R.at($.pd, "type")) ? 1 : 10));
        $.aurora_dice = R.copy(c.f.diceroll(99));
        if (R.bool((R.cmp($.aurora_dice, $.aurora_rate) <= 0))) {
          $.revival_flag = 17;
          c.f.addnews($.now, "aurora_revival", $.dname, $.dnick);
          R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.max($.aurora_dice, 1));
          R.child(R.slot($, "pd"), "sp").value = R.copy(c.f.max($.aurora_dice, 1));
          R.child(R.slot($, "pd"), "state").value = 0;
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("battleAurora",{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
            c.f.severe_revival(R.slot($, "pd"));
          }
          return $.revival_flag;
        }
      }
      if (R.bool((R.bool(!R.bool($.revival_flag)) && R.bool((R.lookup($.pd, "skill_c19_nirvana") != null))))) {
        $.revival_flag = "nirvan";
        c.f.addnews($.now, "revival", $.dname, $.dnick);
        c.f.set_skillpara("c19_nirvana", "active_t", R.add(c.f.get_skillpara("c19_nirvana", "active_t", R.at($.pd, "clbpara")), 1), R.child(R.slot($, "pd"), "clbpara"));
        R.child(R.slot($, "pd"), "state").value = 0;
        R.child(R.slot($, "pd"), "hp").value = 1;
        R.child(R.slot($, "pd"), "sp").value = 1;
        if (R.bool(R.at($.pd, "rp"))) {
          $.tot_rp = R.copy(c.f.abs(c.f.round(R.arithmetic(R.at($.pd, "rp"), "/", 2))));
          if (R.bool($.tot_rp)) {
            R.modify(R.child(R.slot($, "pd"), "mhp"), "+", $.tot_rp);
            R.modify(R.child(R.slot($, "pd"), "def"), "+", $.tot_rp);
          }
          R.child(R.slot($, "pd"), "rp").value = 0;
        }
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("battlePhoenix",R.at($.pd,"nm")))+'</span>'+"<br>");
        if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
          c.f.severe_revival(R.slot($, "pd"));
        }
        return $.revival_flag;
      }
      if (R.bool((R.bool($.revival_flag) && R.bool(c.f.function_exists("severe_revival"))))) {
        c.f.severe_revival(R.slot($, "pd"));
      }
      return $.revival_flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("final_kill_events", function rule_final_kill_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","last"], [0,1]);
    if (_args.length <= 3) $.last = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(c.f.function_exists("ruleset_revive_process_hook"))) {
        $.ruleset_revival = R.copy(c.f.ruleset_revive_process_hook(R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool($.ruleset_revival)) {
          return null;
        }
      }
      if (R.bool(!R.bool(R.lookup($.pa, "nm")))) {
        R.child(R.slot($, "pa"), "nm").value = R.copy((R.bool((R.bool($.active) && R.bool(!R.bool(R.at($.pa, "type"))))) ? "⟦v00003⟧" : R.at($.pa, "name")));
      }
      if (R.bool(!R.bool(R.lookup($.pd, "nm")))) {
        R.child(R.slot($, "pd"), "nm").value = R.copy((R.bool((R.bool(!R.bool($.active)) && R.bool(!R.bool(R.at($.pd, "type"))))) ? "⟦v00003⟧" : R.at($.pd, "name")));
      }
      R.child(R.slot($, "pd"), "hp").value = 0;
      R.child(R.slot($, "pd"), "bid").value = R.copy(R.at($.pa, "pid"));
      R.child(R.slot($, "pd"), "action").value = "";
      R.child(R.slot($, "pd"), "endtime").value = R.copy((R.child(R.slot($, "pd"), "deathtime").value = R.copy($.now)));
      if (R.bool(!R.bool(R.at($.pd, "type")))) {
        R.increment(R.child(R.slot($, "pa"), "killnum"), 1, true);
        R.increment(R.slot($, "alivenum"), -1, true);
        if (R.bool(!R.bool(!R.bool($.last)))) {
          R.modify(R.slot($,"log"),".",'<span class="evergreen">'+R.str(asActor("duelLast",R.at($.pd,"nm"),{words:$.last}))+'</span>'+"<br>");
        }
      } else {
        if (R.bool(!R.bool(!R.bool($.last)))) {
          R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pd"), R.slot($, "pa"), "death"));
        }
      }
      R.increment(R.slot($, "deathnum"), 1, true);
      if (R.bool(!R.bool(R.at($.pa, "type")))) {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        $.pname = R.copy(R.at($.pa, "name"));
        $.result = R.copy($.db.query(("SELECT killmsg FROM " + R.str($.gtablepre) + "users WHERE username = '" + R.str($.pname) + "'")));
        $.killmsg = R.copy($.db.result($.result, 0));
        if (R.bool(!R.bool(!R.bool($.killmsg)))) {
          R.modify(R.slot($,"log"),".",'<span class="evergreen">'+R.str(asActor("duelTell",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm")),words:$.killmsg}))+'</span>'+"<br>");
        }
      } else {
        R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pa"), R.slot($, "pd"), "kill"));
      }
      c.f.get_killer_rp(R.slot($, "pa"), R.slot($, "pd"), $.active);
      c.f.title_battle_kill(R.slot($, "pa"), $.pd);
      c.f.check_death_events(R.slot($, "pa"), R.slot($, "pd"), $.active);
      if (R.bool(!R.bool(R.at($.pa, "type")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_battle_achievement_rev(R.slot($, "pa"), $.pd);
      }
      c.f.player_save($.pd);
      if (R.bool((R.bool(c.f.function_exists("erc_final_death")) && R.bool(c.f.severe_enabled())))) {
        R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pd, "clbpara")));
        c.f.erc_final_death(R.slot($, "pa"), R.slot($, "pd"));
        c.f.player_save($.pd);
      }
      c.f.save_gameinfo();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_death_events", function rule_check_death_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool(c.f.function_exists("race_ai_true_death"))) {
        c.f.race_ai_true_death(R.slot($, "pd"));
      }
      if (R.bool(!R.bool(R.at($.pd, "type")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.check_club24_achievement($.pd);
        c.f.vanity_trigger_epitaph(R.slot($, "pd"));
      }
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
      if (R.bool(c.f.function_exists("ruleset_player_kill_hook"))) {
        c.f.ruleset_player_kill_hook(R.slot($, "pa"), R.slot($, "pd"), $.active);
      }
      if (R.bool(R.eq(R.at($.pd, "type"), 15))) {
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        R.child(R.slot($, "gamevars"), "sanmadead").value = 1;
        c.f.save_gameinfo();
      }
      if (R.bool(R.eq(R.at($.pd, "type"), 14))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "kill_n14").value = R.add((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "kill_n14", true) ?? 0), 1);
        if (R.bool((R.bool(R.eq(R.at($.pd, "name"), "⟦n00097⟧")) && R.bool((R.cmp(R.at($.pa, "final_damage"), R.at($.pd, "mhp")) >= 0))))) {
          R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach505").value = 1;
        }
      }
      if (R.bool(R.eq(R.at($.pd, "name"), "⟦n00035⟧"))) {
        if (R.bool(!R.bool(c.f.is_array(R.at($.pd, "clbpara"))))) {
          if (R.bool(c.f.is_string(R.at($.pd, "clbpara")))) {
            R.child(R.slot($, "pd"), "clbpara").value = R.copy(c.f.json_decode(R.at($.pd, "clbpara"), true));
          }
          if (R.bool(!R.bool(c.f.is_array(R.at($.pd, "clbpara"))))) {
            R.child(R.slot($, "pd"), "clbpara").value = R.record();
          }
        }
        if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "lifedestroyed") != null))) || R.bool(!R.bool(c.f.is_numeric(R.at(R.at($.pd, "clbpara"), "lifedestroyed"))))))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "lifedestroyed").value = 0;
        }
        R.modify(R.child(R.child(R.slot($, "pd"), "clbpara"), "lifedestroyed"), "+", 1);
        if (R.bool((R.cmp(R.at(R.at($.pd, "clbpara"), "lifedestroyed"), 111) > 0))) {
          R.child(R.slot($, "pd"), "hp").value = 0;
          R.child(R.slot($, "pd"), "map").value = 254;
        }
      }
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "kill_minion"))) && R.bool((R.bool((R.bool(R.eq(R.at($.pd, "type"), 90)) || R.bool(R.eq(R.at($.pd, "type"), 91)))) || R.bool(R.eq(R.at($.pd, "type"), 92))))))) {
        R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "kill_minion").value = 1;
      }
      c.f.quest_handle_npc_death(R.slot($, "pa"), R.slot($, "pd"));
      if (R.bool(R.eq(R.at($.pa, "pls"), 2))) {
        R.child(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach504"), R.at($.pa, "wep_kind")).value = 1;
      }
      if (R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "post") != null))) {
        R.modify(R.slot($, "log"), ".", ("<span class='sienna'>⟪024629⟫" + R.str(R.at($.pd, "name")) + "⟪024630⟫</span><br>"));
        $.iid = R.copy(R.at(R.at($.pd, "clbpara"), "postid"));
        $.sponsorid = R.copy(R.at(R.at($.pd, "clbpara"), "sponsor"));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "gambling WHERE uid = '" + R.str($.sponsorid) + "'")));
        $.sordata = R.copy($.db.fetch_array($.result));
        c.f.addnews($.now, "gpost_failed", R.at($.sordata, "uname"), R.at($.pd, (R.str("itm") + R.str($.iid))));
        R.remove(R.at($.pd, "clbpara"), "post");
        R.remove(R.at($.pd, "clbpara"), "postid");
        R.remove(R.at($.pd, "clbpara"), "sponsor");
        $.db.query(("UPDATE " + R.str($.tablepre) + "gambling SET bnid=0 WHERE uid='" + R.str($.sponsorid) + "'"));
      }
      const _loop1Source = c.f.get_equip_list();
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.equip = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str($.equip) + R.str("s")))))) && R.bool((R.bool(!R.eq(c.f.strpos(R.at($.pd, (R.str($.equip) + R.str("sk"))), "v"), false, true)) || R.bool(c.f.fcg_phantom((R.lookup($.pd, (R.str($.equip) + R.str("para")), true) ?? "")))))))) {
          R.modify(R.slot($,"log"),".",asActor("battleAsh",R.at($.pd,"nm"),{item:'<span class="yellow">'+R.str(R.at($.pd,$.equip))+'</span>'})+"<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.destory_single_equip(R.slot($, "pd"), $.equip);
        }
      }
      _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itms") + R.str($.i)))))) && R.bool((R.bool(!R.eq(c.f.strpos(R.at($.pd, (R.str("itmsk") + R.str($.i))), "v"), false, true)) || R.bool(c.f.fcg_phantom((R.lookup($.pd, (R.str("itmpara") + R.str($.i)), true) ?? "")))))))) {
          R.modify(R.slot($,"log"),".",asActor("battleAsh",R.at($.pd,"nm"),{item:'<span class="yellow">'+R.str(R.at($.pd,"itm"+R.str($.i)))+'</span>'})+"<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.destory_single_item(R.slot($, "pd"), $.i);
        }
      }
      if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "wep2e")))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "wep2sk")))))) && R.bool(c.f.in_array("z", c.f.get_itmsk_array(R.at($.pd, "wep2sk"))))))) {
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk ,pls) VALUES ('" + R.str(R.at($.pd, "wep2")) + "', '" + R.str(R.at($.pd, "wep2k")) + "', '" + R.str(R.at($.pd, "wep2e")) + "', '" + R.str(R.at($.pd, "wep2s")) + "', '" + R.str(R.at($.pd, "wep2sk")) + "', '" + R.str(R.at($.pd, "pls")) + "')"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.destory_single_equip(R.slot($, "pd"), "wep2");
      }
      if (R.bool(c.f.function_exists("raid_skill_drop_pouch_on_death"))) {
        c.f.raid_skill_drop_pouch_on_death(R.slot($, "pd"));
      }
      if (R.bool((R.lookup($.pa, "skill_c4_loot") != null))) {
        $.sk_p = R.copy(c.f.get_skillvars("c4_loot", "goldr"));
        $.lootgold = (R.num(R.at($.pa, "lvl")) * R.num($.sk_p));
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("killCash",{actor:R.at($.pa,"nm"),amount:$.lootgold}))+'</span>'+"<br>");
      }
      if (R.bool(c.f.function_exists("laika_on_npc_kill"))) {
        c.f.laika_on_npc_kill(R.slot($, "pa"), R.slot($, "pd"));
      }
      if (R.bool((R.bool((R.lookup($.pa, "bskill_c6_godpow") != null)) && R.bool((R.cmp(R.at($.pa, "final_damage"), (R.num(R.at($.pd, "mhp")) * R.num(c.f.get_skillvars("c6_godpow", "mhpr")))) <= 0))))) {
        $.rageback = R.copy(c.f.get_skillvars("c6_godpow", "rageback"));
        if (R.bool(!R.bool(!R.bool($.rageback)))) {
          R.child(R.slot($, "pa"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.pa, "rage"), $.rageback)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("killRage",{actor:R.at($.pa,"nm"),amount:$.rageback}))+'</span>'+"<br>");
        }
      }
      if (R.bool((R.lookup($.pa, "skill_c12_bloody") != null))) {
        if (R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(0.3))) <= 0))) {
          $.sk_lvl = 2;
        } else if (R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(0.5))) <= 0))) {
          $.sk_lvl = 1;
        } else {
          $.sk_lvl = 0;
        }
        $.sk_att_vars = R.copy(c.f.get_skillvars("c12_bloody", "attgain", $.sk_lvl));
        $.sk_def_vars = R.copy(c.f.get_skillvars("c12_bloody", "defgain", $.sk_lvl));
        R.modify(R.child(R.slot($, "pa"), "att"), "+", $.sk_att_vars);
        R.modify(R.child(R.slot($, "pa"), "def"), "+", $.sk_def_vars);
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("killStats",{actor:R.at($.pa,"nm"),attack:$.sk_att_vars,defense:$.sk_def_vars}))+'</span>'+"<br>");
      }
      if (R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "oid") != null))) {
        $.odata = R.copy(c.f.fetch_playerdata_by_pid(R.at(R.at($.pd, "clbpara"), "oid")));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", "<span clas='red'>⟪024639⟫");
        c.f.skill_merc_fire("c11_merc", R.at(R.at($.pd, "clbpara"), "mkey"), R.slot($, "pd"), 1);
      }
      if (R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "zombieoid") != null))) {
        $.odata = R.copy(c.f.fetch_playerdata_by_pid(R.at(R.at($.pd, "clbpara"), "zombieoid")));
        $.mkey = R.copy(c.f.array_search(R.at($.pd, "pid"), R.at(R.at($.odata, "clbpara"), "mate")));
        R.remove(R.at(R.at($.odata, "clbpara"), "mate"), $.mkey);
        $.zkey = R.copy(c.f.array_search(R.at($.pd, "pid"), R.at(R.at($.odata, "clbpara"), "zombieid")));
        R.remove(R.at(R.at($.odata, "clbpara"), "zombieid"), $.zkey);
        c.f.player_save($.odata);
        $.w_log = ("<span class=\"grey\">⟪024640⟫" + R.str(R.at($.pd, "name")) + "⟪024641⟫</span><br>");
        c.f.logsave(R.at($.odata, "pid"), $.now, $.w_log, "c");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("rgup_rev", function rule_rgup_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      if (R.bool((R.cmp(R.at($.pa, "hitrate_times"), 0) > 0))) {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) && R.bool(c.f.in_array("c", R.at($.pa, "ex_keys")))))) {
          $.pa_rgup = R.copy(c.f.rand(1, 2));
          R.child(R.slot($, "pa"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.pa, "rage"), $.pa_rgup)));
          if (R.bool((R.bool((R.lookup($.pa, "bskill") != null)) && R.bool((R.lookup($.pa, (R.str("bskill_") + R.str(R.at($.pa, "bskill")))) != null))))) {
            $.bsk = R.copy(R.at($.pa, "bskill"));
            $.bsk_cost = R.copy(c.f.get_skillragecost($.bsk, "ragecost"));
            if (R.bool($.bsk_cost)) {
              R.modify(R.child(R.slot($, "pa"), "rage"), "+", c.f.round((R.num($.bsk_cost) * R.num(0.1))));
              if (R.bool(R.eq($.bsk, "c9_lb"))) {
                R.modify(R.child(R.slot($, "pa"), "rage"), "+", c.f.get_skillvars("c9_lb", "rageback"));
              }
            }
          }
        }
      }
      $.rgup = R.copy(c.f.round(R.arithmetic((R.num(R.at($.pa, "lvl")) - R.num(R.at($.pd, "lvl"))), "/", 3)));
      $.rgup = R.copy(c.f.min(15, c.f.max(1, $.rgup)));
      if (R.bool((R.lookup($.pd, "skill_c1_burnsp") != null))) {
        R.modify(R.slot($, "rgup"), "+", c.f.rand(1, 2));
      }
      if (R.bool((R.bool(c.f.function_exists("severe_has")) && R.bool(c.f.severe_has($.pd, "frenzy"))))) {
        $.rgup = R.int(c.f.ceil((R.num($.rgup) * R.num(1.5))));
      }
      R.child(R.slot($, "pd"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.pd, "rage"), $.rgup)));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_killer_rp", function rule_get_killer_rp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      $.rpup = R.copy((R.bool(R.at($.pd, "type")) ? 20 : c.f.max(80, R.at($.pd, "rp"))));
      if (R.bool(c.f.function_exists("ruleset_killer_rp_hook"))) {
        $.rs_rp = R.copy(c.f.ruleset_killer_rp_hook(R.slot($, "pa"), R.slot($, "pd"), $.active));
        if (R.bool(!R.eq($.rs_rp, null, true))) {
          $.rpup = R.copy(c.f.intval($.rs_rp));
        }
      }
      if (R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "BGMBrand"), "azure"))) {
        $.check = R.copy(c.f.diceroll(20));
        if (R.bool((R.cmp($.check, 17) > 0))) {
          R.modify(R.child(R.slot($, "pa"), "log"), ".", "<span class=\"ltazure\">⟪024642⟫<br>⟪024643⟫<br></span>");
          $.rpup = 0;
        }
      }
      c.f.rpup_rev(R.slot($, "pa"), $.rpup);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("rpup_rev", function rule_rpup_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","rpup"], [0]);
    try {
      if (R.bool(!R.bool(c.f.check_skill_unlock("c19_reincarn", $.pa)))) {
        $.sk = "c19_reincarn";
        $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.pa));
        if (R.bool((R.cmp($.rpup, 0) > 0))) {
          $.sk_var = R.copy(c.f.get_skillvars($.sk, "rpgain", $.sk_lvl));
          $.rpup = R.copy(c.f.round((R.num($.rpup) * R.num((R.num(1) - R.num(R.arithmetic($.sk_var, "/", 100)))))));
        } else {
          $.sk_var = R.copy(c.f.get_skillvars($.sk, "rploss", $.sk_lvl));
          $.rpup = R.copy(c.f.round((R.num($.rpup) * R.num(R.add(1, R.arithmetic($.sk_var, "/", 100))))));
        }
      }
      if (R.bool((R.bool((R.bool((R.lookup($.pa, "nick") != null)) && R.bool(R.eq(R.at($.pa, "nick"), 98)))) && R.bool((R.cmp($.rpup, 0) > 0))))) {
        $.rpup = R.copy(c.f.round((R.num($.rpup) * R.num(1.5))));
      }
      R.modify(R.child(R.slot($, "pa"), "rp"), "+", $.rpup);
      c.f.check_swordmaster_rp(R.slot($, "pa"));
      return null;
    } finally { R.release($); }
  });
  c.declare("check_swordmaster_rp", function rule_check_swordmaster_rp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.lookup($.pa, "nick") != null)) && R.bool(R.eq(R.at($.pa, "nick"), 98)))) && R.bool((R.cmp(R.at($.pa, "rp"), 600) >= 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "weps")))))) && R.bool(!R.eq(R.at($.pa, "wepk"), "WN"))))) {
        $.cost_rp = R.copy(R.at($.pa, "rp"));
        R.child(R.slot($, "pa"), "rp").value = 0;
        R.child(R.slot($, "pa"), "wepk").value = "WK";
        $.add_e = R.copy(c.f.max(1, c.f.round((R.num($.cost_rp) * R.num(0.5)))));
        $.add_s = R.copy(c.f.max(1, c.f.round((R.num($.cost_rp) * R.num(0.25)))));
        R.modify(R.child(R.slot($, "pa"), "wepe"), "+", $.add_e);
        if (R.bool(!R.eq(R.at($.pa, "weps"), $.nosta))) {
          R.modify(R.child(R.slot($, "pa"), "weps"), "+", $.add_s);
        }
        if (R.bool((R.lookup($.pa, "wep_kind") != null))) {
          c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
          R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "skdr_flag"))))) {
            R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f.sqrt(R.at($.pa, "wep_skill")));
          }
        }
        R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪024644⟫" + R.str($.cost_rp) + "⟪024645⟫" + R.str(R.at($.pa, "wep")) + "⟪024646⟫+" + R.str($.add_e) + "⟪024647⟫+" + R.str($.add_s) + "⟪025704⟫</span><br>"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("expup_rev", function rule_expup_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_purity", R.at(R.at($.pa, "clbpara"), "skill")))))) {
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("killNoXP",{actor:R.at($.pa,"nm")}))+'</span>'+"<br>");
        return null;
      }
      if (R.bool((R.cmp(R.at($.pa, "hitrate_times"), 0) > 0))) {
        $.expup = R.copy(c.f.round(R.arithmetic((R.num(R.at($.pd, "lvl")) - R.num(R.at($.pa, "lvl"))), "/", 3)));
        $.expup = R.copy((R.bool((R.cmp($.expup, 0) > 0)) ? $.expup : 1));
      } else {
        if (R.bool((R.lookup($.pa, "skill_c5_review") != null))) {
          $.expup = 1;
        }
      }
      if (R.bool((R.bool((R.lookup($.pa, "bskill_c10_decons") != null)) && R.bool((R.cmp(R.at($.pa, "final_damage"), R.at($.pd, "hp")) > 0))))) {
        $.sk_up = R.copy(c.f.ceil((R.num(R.at($.pd, "lvl")) - R.num((R.num(R.at($.pa, "lvl")) * R.num(0.15))))));
        if (R.bool((R.cmp($.sk_up, 0) > 0))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("battleXp",{skill:"⟪001666⟫",target:target(R.at($.pa,"nm")),xp:$.sk_up}))+'</span>'+"<br>");
          R.modify(R.slot($, "expup"), "+", $.sk_up);
        }
      }
      if (R.bool(!R.bool(!R.bool($.expup)))) {
        if (R.bool(c.f.function_exists("laika_watch_exp_bonus"))) {
          $.expup = R.copy(c.f.laika_watch_exp_bonus($.pa, $.pd, $.expup));
        }
        R.modify(R.child(R.slot($, "pa"), "exp"), "+", $.expup);
      }
      R.child(R.slot($, "pa"), "upexp").value = R.copy(c.f.round(R.add((R.num(R.at($.pa, "lvl")) * R.num($.baseexp)), (R.num(R.add(R.at($.pa, "lvl"), 1)) * R.num($.baseexp)))));
      if (R.bool((R.cmp(R.at($.pa, "exp"), R.at($.pa, "upexp")) >= 0))) {
        c.f.lvlup_rev(R.slot($, "pa"), R.slot($, "pd"), $.active);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("lvlup_rev", function rule_lvlup_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
      if (R.bool(!R.bool(R.lookup($.pa, "nm")))) {
        R.child(R.slot($, "pa"), "nm").value = R.copy((R.bool($.active) ? "⟦v00003⟧" : R.at($.pa, "name")));
      }
      $.up_exp_temp = R.copy(c.f.round((R.num(R.add((R.num(2) * R.num(R.at($.pa, "lvl"))), 1)) * R.num($.baseexp))));
      if (R.bool((R.bool((R.cmp(R.at($.pa, "exp"), $.up_exp_temp) >= 0)) && R.bool((R.cmp(R.at($.pa, "lvl"), 255) < 0))))) {
        $.sklanginfo = R.dict(["wp", "⟪005541⟫", "wk", "⟪005542⟫", "wg", "⟪005543⟫", "wc", "⟪005544⟫", "wd", "⟪005545⟫", "wf", "⟪005546⟫", "all", "⟪019322⟫"]);
        $.sknlist = R.dict([1, "wp", 2, "wk", 3, "wc", 4, "wg", 5, "wd", 9, "wf", 12, "all"]);
        $.skname = R.copy((R.bool((R.lookup($.sknlist, R.at($.pa, "club")) != null)) ? R.at($.sknlist, R.at($.pa, "club")) : 0));
        $.lvup = R.add(1, c.f.floor(R.arithmetic(R.arithmetic((R.num(R.at($.pa, "exp")) - R.num($.up_exp_temp)), "/", $.baseexp), "/", 2)));
        $.lvup = R.copy((R.bool((R.cmp($.lvup, (R.num(255) - R.num(R.at($.pa, "lvl")))) > 0)) ? (R.num(255) - R.num(R.at($.pa, "lvl"))) : $.lvup));
        $.lvuphp = R.copy(($.lvupatt = R.copy(($.lvupdef = R.copy(($.lvupskill = R.copy(($.lvupsp = R.copy(($.lvupspref = 0))))))))));
        _loop3: for (($.i = 0); R.bool(((R.cmp($.i, $.lvup) < 0))); R.modify(R.slot($, "i"), "+", 1)) {
          c.tick();
          if (R.bool(R.eq(R.at($.pa, "club"), 12))) {
            R.modify(R.slot($, "lvuphp"), "+", c.f.rand(14, 18));
          } else {
            R.modify(R.slot($, "lvuphp"), "+", c.f.rand(8, 10));
          }
          R.modify(R.slot($, "lvupsp"), "+", c.f.rand(4, 6));
          if (R.bool(R.eq(R.at($.pa, "club"), 12))) {
            R.modify(R.slot($, "lvupatt"), "+", c.f.rand(4, 6));
            R.modify(R.slot($, "lvupdef"), "+", c.f.rand(5, 8));
          } else {
            R.modify(R.slot($, "lvupatt"), "+", c.f.rand(2, 4));
            R.modify(R.slot($, "lvupdef"), "+", c.f.rand(3, 5));
          }
          if (R.bool(R.eq($.skname, "all"))) {
            R.modify(R.slot($, "lvupskill"), "+", c.f.rand(2, 4));
          } else if (R.bool(R.eq($.skname, "wf"))) {
            R.modify(R.slot($, "lvupskill"), "+", c.f.rand(3, 5));
          } else if (R.bool(R.eq($.skname, "wd"))) {
            R.modify(R.slot($, "lvupskill"), "+", c.f.rand(6, 8));
          } else if (R.bool($.skname)) {
            R.modify(R.slot($, "lvupskill"), "+", c.f.rand(4, 6));
          }
          R.modify(R.slot($, "lvupspref"), "+", c.f.round((R.num(R.at($.pa, "msp")) * R.num(0.1))));
        }
        R.modify(R.child(R.slot($, "pa"), "lvl"), "+", $.lvup);
        $.up_exp_temp = R.copy(c.f.round((R.num(R.add((R.num(2) * R.num(R.at($.pa, "lvl"))), 1)) * R.num($.baseexp))));
        if (R.bool((R.cmp(R.at($.pa, "lvl"), 255) >= 0))) {
          R.child(R.slot($, "pa"), "lvl").value = 255;
          R.child(R.slot($, "pa"), "exp").value = R.copy($.up_exp_temp);
        }
        R.child(R.slot($, "pa"), "upexp").value = R.copy($.up_exp_temp);
        R.child(R.slot($, "pa"), "hp").value = R.copy((R.bool((R.cmp(R.at($.pa, "hp"), 0) > 0)) ? R.add(R.at($.pa, "hp"), $.lvuphp) : 0));
        R.modify(R.child(R.slot($, "pa"), "mhp"), "+", $.lvuphp);
        R.modify(R.child(R.slot($, "pa"), "sp"), "+", $.lvupsp);
        R.modify(R.child(R.slot($, "pa"), "msp"), "+", $.lvupsp);
        R.modify(R.child(R.slot($, "pa"), "att"), "+", $.lvupatt);
        R.modify(R.child(R.slot($, "pa"), "def"), "+", $.lvupdef);
        R.modify(R.child(R.slot($, "pa"), "skillpoint"), "+", $.lvup);
        if (R.bool(!R.bool(!R.bool($.skname)))) {
          if (R.bool(R.eq($.skname, "all"))) {
            R.modify(R.child(R.slot($, "pa"), "wp"), "+", $.lvupskill);
            R.modify(R.child(R.slot($, "pa"), "wk"), "+", $.lvupskill);
            R.modify(R.child(R.slot($, "pa"), "wg"), "+", $.lvupskill);
            R.modify(R.child(R.slot($, "pa"), "wc"), "+", $.lvupskill);
            R.modify(R.child(R.slot($, "pa"), "wd"), "+", $.lvupskill);
            R.modify(R.child(R.slot($, "pa"), "wf"), "+", $.lvupskill);
          } else if (R.bool($.skname)) {
            R.modify(R.child(R.slot($, "pa"), $.skname), "+", $.lvupskill);
          }
        }
        R.child(R.slot($, "pa"), "sp").value = R.copy(c.f.min(R.add($.lvupspref, R.at($.pa, "sp")), R.at($.pa, "msp")));
        if (R.bool($.skname)) {
          $.sklog = event("riseWeapon",{skill:R.str(R.at($.sklanginfo,$.skname)),amount:$.lvupskill});
        }
        $.lvlup_log = '<span class="yellow">'+asActor("rise",R.at($.pa,"nm"),{levels:$.lvup,hp:$.lvuphp,sp:$.lvupsp,attack:$.lvupatt,defense:$.lvupdef});
        if (R.bool(($.sklog != null))) {
          R.modify(R.slot($, "lvlup_log"), ".", $.sklog);
        }
        R.modify(R.slot($,"lvlup_log"),".",event("riseRestore",{sp:$.lvupspref,points:$.lvup})+"</span><br>");
        if (R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0))) {
          R.modify(R.slot($, "lvlup_log"), ".", "<span class=\"grey\">⟪024659⟫</span><br>");
        }
        if (R.bool(!R.bool(R.at($.pa, "type")))) {
          if (R.bool(R.eq(R.int(R.at($.pa, "club")), 22, true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
            c.f.club22_on_level_up(R.slot($, "pa"), $.lvup, R.slot($, "lvlup_log"));
          }
          if (R.bool(R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))) {
            R.modify(R.slot($, "log"), ".", $.lvlup_log);
          } else {
            R.child(R.slot($, "pa"), "lvlup_log").value = R.copy($.lvlup_log);
          }
          if (R.bool(c.f.function_exists("laika_on_level_up"))) {
            c.f.laika_on_level_up(R.slot($, "pa"));
          }
        }
      } else if (R.bool((R.cmp(R.at($.pa, "lvl"), 255) >= 0))) {
        if (R.bool(!R.bool(R.lookup($.pa, "type")))) {
          R.child(R.slot($, "pa"), "lvl").value = 255;
        }
        R.child(R.slot($, "pa"), "exp").value = R.copy($.up_exp_temp);
      }
      $.upexp = R.copy(c.f.round(R.add((R.num(R.at($.pa, "lvl")) * R.num($.baseexp)), (R.num(R.add(R.at($.pa, "lvl"), 1)) * R.num($.baseexp)))));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("calculate_rest_upsp", function rule_calculate_rest_upsp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rtime","pa"], [1]);
    try {
      R.alias(R.slot($, "sleep_time"), R.slot(c.globals, "sleep_time"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(c.f.function_exists("dissociation_rest_bonus"))) {
        R.modify(R.slot($, "rtime"), "+", c.f.dissociation_rest_bonus($.pa, $.rtime));
      }
      if (R.bool(R.eq(R.at($.pa, "pose"), 5))) {
        R.modify(R.slot($, "rtime"), "*", 3);
      }
      $.recovery_bonus = R.copy((R.bool(c.f.function_exists("talent_bonus")) ? c.f.talent_bonus($.pa, "rest_recovery") : 0));
      $.upsp = R.copy(c.f.round((R.num(R.arithmetic(R.arithmetic((R.num(R.at($.pa, "msp")) * R.num($.rtime)), "/", $.sleep_time), "/", 100)) * R.num(R.add(1, R.arithmetic($.recovery_bonus, "/", 100))))));
      if (R.bool((R.bool(R.eq(R.at($.pa, "horizon"), 1)) && R.bool((R.cmp(R.at($.pa, "sp"), R.at($.pa, "msp")) < 0))))) {
        $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=92 AND pls=" + R.str(R.at($.pa, "pls")) + " AND hp>0 ")));
        $.nums = R.copy($.db.num_rows($.result));
        if (R.bool($.nums)) {
          R.modify(R.slot($, "log"), ".", "⟪024661⟫<br>⟪024660⟫<br>");
          R.modify(R.slot($, "upsp"), "+", (R.num((R.num($.nums) * R.num(10))) * R.num($.rtime)));
        }
      }
      return $.upsp;
      return null;
    } finally { R.release($); }
  });
  c.declare("calculate_rest_uphp", function rule_calculate_rest_uphp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rtime","pa"], [1]);
    try {
      R.alias(R.slot($, "heal_time"), R.slot(c.globals, "heal_time"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(c.f.function_exists("dissociation_rest_bonus"))) {
        R.modify(R.slot($, "rtime"), "+", c.f.dissociation_rest_bonus($.pa, $.rtime));
      }
      if (R.bool(R.eq(R.at($.pa, "pose"), 5))) {
        R.modify(R.slot($, "rtime"), "*", 3);
      }
      $.recovery_bonus = R.copy((R.bool(c.f.function_exists("talent_bonus")) ? c.f.talent_bonus($.pa, "rest_recovery") : 0));
      $.uphp = R.copy(c.f.round((R.num(R.arithmetic(R.arithmetic((R.num(R.at($.pa, "mhp")) * R.num($.rtime)), "/", $.heal_time), "/", 100)) * R.num(R.add(1, R.arithmetic($.recovery_bonus, "/", 100))))));
      if (R.bool((R.bool(R.eq(R.at($.pa, "horizon"), 1)) && R.bool((R.cmp(R.at($.pa, "hp"), R.at($.pa, "mhp")) < 0))))) {
        $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE type=92 AND pls=" + R.str(R.at($.pa, "pls")) + " AND hp>0 ")));
        $.nums = R.copy($.db.num_rows($.result));
        if (R.bool($.nums)) {
          R.modify(R.slot($, "log"), ".", "⟪024663⟫<br>⟪024662⟫<br>");
          R.modify(R.slot($, "uphp"), "+", (R.num((R.num($.nums) * R.num(10))) * R.num($.rtime)));
        }
      }
      return $.uphp;
      return null;
    } finally { R.release($); }
  });
  c.declare("calculate_rest_rageup", function rule_calculate_rest_rageup(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rtime","pa"], [1]);
    try {
      R.alias(R.slot($, "rage_time"), R.slot(c.globals, "rage_time"));
      $.max_rage = 255;
      $.rageup = R.copy(c.f.round(R.arithmetic(R.arithmetic((R.num($.max_rage) * R.num($.rtime)), "/", $.rage_time), "/", 100)));
      if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), "h"), false, true))) {
        $.rageup = R.copy(c.f.round(R.arithmetic($.rageup, "/", 2)));
      }
      return $.rageup;
      return null;
    } finally { R.release($); }
  });
  c.declare("rest", function rule_rest(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["command","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "sleep_time"), R.slot(c.globals, "sleep_time"));
      R.alias(R.slot($, "heal_time"), R.slot(c.globals, "heal_time"));
      R.alias(R.slot($, "restinfo"), R.slot(c.globals, "restinfo"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.resttime = (R.num($.now) - R.num($.endtime));
      if (R.bool((R.bool(c.f.in_array(R.int($.state), R.list([1, 2, 3]), true)) && R.bool(c.f.function_exists("severe_rest"))))) {
        c.f.severe_rest(R.slot($, "data"), $.resttime);
      }
      $.endtime = R.copy($.now);
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪024665⟫<span class=\"yellow\">⟪024664⟫</span><br>\n\t\t\t⟪024666⟫<br>");
        R.modify(R.slot($, "log"), ".", "⟪024667⟫<br>");
        return null;
      }
      if (R.bool(R.eq($.state, 1))) {
        c.f.rest_get_tips($.resttime);
      }
      if (R.bool((R.bool(R.eq($.state, 1)) || R.bool(R.eq($.state, 3))))) {
        $.oldsp = R.copy($.sp);
        $.upsp = R.copy(c.f.calculate_rest_upsp($.resttime, R.slot($, "data")));
        R.modify(R.slot($, "sp"), "+", $.upsp);
        $.sp = R.copy(c.f.min($.sp, $.msp));
        if (R.bool(c.f.function_exists("erc_cap_sp"))) {
          c.f.erc_cap_sp(R.slot($, "data"));
        }
        $.upsp = (R.num($.sp) - R.num($.oldsp));
        $.upsp = R.copy(c.f.max(0, $.upsp));
        if (R.bool((R.bool(!R.bool($.upsp)) && R.bool((R.cmp($.sp, $.msp) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪024668⟫");
        } else {
          R.modify(R.slot($,"log"),".",event("restStamina",{amount:'<span class="yellow">'+R.str($.upsp)+'</span>'})+" ");
        }
      }
      if (R.bool((R.bool(R.eq($.state, 2)) || R.bool(R.eq($.state, 3))))) {
        $.oldhp = R.copy($.hp);
        $.uphp = R.copy(c.f.calculate_rest_uphp($.resttime, R.slot($, "data")));
        R.modify(R.slot($, "hp"), "+", $.uphp);
        $.hp = R.copy(c.f.min($.hp, $.mhp));
        $.uphp = (R.num($.hp) - R.num($.oldhp));
        $.uphp = R.copy(c.f.max(0, $.uphp));
        if (R.bool((R.bool((R.cmp($.uphp, 0) > 0)) && R.bool((R.lookup($.clbpara, "tl_oncemore_used") != null))))) {
          R.remove($.clbpara, "tl_oncemore_used");
          R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021768⟫</span><br>");
        }
        if (R.bool((R.bool(!R.bool($.uphp)) && R.bool((R.cmp($.hp, $.mhp) >= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪024670⟫");
        } else {
          R.modify(R.slot($,"log"),".",event("restHealth",{amount:'<span class="yellow b">'+R.str($.uphp)+'</span>'})+" ");
        }
      }
      if (R.bool(R.eq($.state, 3))) {
        if (R.bool(!R.eq($.pose, 8))) {
          $.rageup = R.copy(c.f.min((R.num(255) - R.num($.rage)), c.f.calculate_rest_rageup($.resttime, R.slot($, "data"))));
          R.modify(R.slot($, "rage"), "+", $.rageup);
          R.modify(R.slot($,"log"),".","<br>⟪024672⟫<br>"+event("restRage",{amount:'<span class="yellow">'+R.str($.rageup)+'</span>'})+" ");
        }
        if (R.bool(!R.bool(!R.bool($.inf)))) {
          $.refintv = 90;
          if (R.bool(R.eq($.pose, 5))) {
            R.modify(R.slot($, "refintv"), "-", 30);
          }
          if (R.bool(!R.eq(c.f.strpos($.inf, "b"), false, true))) {
            R.modify(R.slot($, "refintv"), "+", 30);
          }
          $.spinf = R.copy(c.f.preg_replace("/[h|b|a|f]/", "", $.inf));
          $.spinflength = R.copy(c.f.strlen($.spinf));
          if (R.bool($.spinf)) {
            $.refflag = false;
            _loop4: do {
              c.tick();
              $.dice = R.copy(c.f.rand(0, $.refintv));
              if (R.bool((R.cmp(R.add($.dice, 15), $.resttime) < 0))) {
                $.infno = R.copy(c.f.rand(0, (R.num($.spinflength) - R.num(1))));
                $.refinfstr = R.copy(c.f.substr($.spinf, $.infno, 1));
                $.inf = R.copy(c.f.str_replace($.refinfstr, "", $.inf));
                $.spinf = R.copy(c.f.str_replace($.refinfstr, "", $.spinf));
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("restCure",{condition:R.at($.exdmginf,$.refinfstr)}))+'</span>'+"<br>");
                R.modify(R.slot($, "spinflength"), "-", 1);
                $.refflag = true;
              }
              R.modify(R.slot($, "resttime"), "-", $.refintv);
            } while (R.bool((R.bool((R.cmp($.resttime, 0) > 0)) && R.bool((R.cmp($.spinflength, 0) > 0)))));
            if (R.bool(!R.bool($.refflag))) {
              R.modify(R.slot($, "log"), ".", "⟪024674⟫<br>");
            }
          }
        }
      }
      R.modify(R.slot($, "log"), ".", "<br>");
      if (R.bool((R.bool(!R.eq($.command, "rest")) && R.bool(!R.eq($.command, "fishing"))))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fishing"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
          c.f.end_fishing(R.slot($, "data"));
        }
        $.state = 0;
        $.endtime = R.copy($.now);
        $.mode = "command";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("rest_get_tips", function rule_rest_get_tips(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["resttime"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.rest_get_tip_rate = 30;
      $.rest_get_tip_max = 15;
      $.tip_npctype = R.list([2, 5, 6, 11, 12, 13, 14, 21, 24, 26, 89]);
      $.tip_itemnamelist = R.list([
        "⟦i00643⟧",
        "⟦i00966⟧",
        "⟦i01298⟧",
        "⟦i00994⟧",
        "⟦i00976⟧",
        "⟦i00892⟧",
        "⟦i00980⟧",
        "⟦i01027⟧",
        "⟦i01031⟧",
        "⟦i01036⟧",
        "⟦i01054⟧",
        "⟦i01079⟧",
        "⟦i01080⟧",
        "⟦i01081⟧",
        "⟦i01082⟧",
        "⟦i01124⟧",
        "⟦i01125⟧",
        "⟦i01130⟧",
        "⟦i01131⟧",
        "⟦i01132⟧",
        "⟦i01134⟧",
        "⟦i01140⟧",
        "⟦i01141⟧",
        "⟦i01142⟧",
        "⟦i01143⟧",
        "⟦i01144⟧",
        "⟦i01145⟧",
        "⟦i01146⟧",
        "⟦i01147⟧",
        "⟦i01148⟧",
        "⟦i01149⟧",
        "⟦i01150⟧",
        "⟦i01153⟧",
        "⟦i01154⟧",
        "⟦i01155⟧",
        "⟦i01156⟧",
        "⟦i01157⟧",
        "⟦i01158⟧",
        "⟦i01159⟧",
        "⟦i01160⟧",
        "⟦i01161⟧",
        "⟪024675⟫",
        "⟪024676⟫",
        "⟦i01168⟧",
        "⟦i01184⟧",
        "⟦i01185⟧",
        "⟦i01186⟧",
        "⟦i01187⟧",
        "⟦i01188⟧",
        "⟦i01189⟧",
        "⟦i01190⟧",
        "⟦i01198⟧",
        "⟦i01199⟧",
        "⟦i01200⟧",
        "⟦i01201⟧",
        "⟦i01202⟧",
        "⟦i01203⟧",
        "⟦i01214⟧",
        "⟦i01218⟧",
        "⟦i01220⟧",
        "⟦i01223⟧",
        "⟦i01239⟧",
        "⟦i01241⟧",
        "⟦i01242⟧",
        "⟦i01243⟧",
        "⟦i01244⟧",
        "⟦i01245⟧",
        "⟦i01246⟧",
        "⟦i01260⟧",
        "⟦i01263⟧",
        "⟦i01272⟧",
        "⟦i01275⟧",
        "⟪024677⟫",
        "⟦i01284⟧",
        "⟪024678⟫",
        "⟪024679⟫",
        "⟪024680⟫",
        "⟪024681⟫",
        "⟪024682⟫",
        "⟪024683⟫",
        "⟪024684⟫",
        "⟪024685⟫",
        "⟪024686⟫",
        "⟪024687⟫",
        "⟪024688⟫",
        "⟪024689⟫",
        "⟪024690⟫",
        "⟪024691⟫",
        "⟦i01299⟧",
        "⟦i01300⟧",
        "⟦i01301⟧",
        "⟦i01302⟧",
        "⟦i01303⟧",
        "⟦i01304⟧",
        "⟦i01305⟧",
        "⟦i01306⟧",
        "⟦i01307⟧",
        "【⟦s00001⟧】",
        "【⟦s00002⟧】",
        "⟦i00658⟧",
        "⟦i00659⟧",
        "⟦i00660⟧",
        "⟪024692⟫",
        "⟦i01133⟧",
        "⟦i01135⟧",
        "⟦i01136⟧",
        "⟦i01137⟧",
        "⟦i00091⟧",
        "⟦i01165⟧",
        "⟦i01182⟧",
        "⟦i01183⟧",
        "⟦i01191⟧",
        "⟦i01192⟧",
        "⟦i01193⟧",
        "⟦i01194⟧",
        "⟦i01195⟧",
        "⟦i01196⟧",
        "⟦i01197⟧",
        "⟦i01204⟧",
        "⟦i01205⟧",
        "⟦i01206⟧",
        "⟦i01207⟧",
        "⟦i01208⟧",
        "⟦i01209⟧",
        "⟦i00595⟧",
        "⟦i01265⟧",
        "⟦i01266⟧",
        "⟦i01273⟧",
        "⟦i01292⟧",
        "⟦i01295⟧",
        "⟦i01296⟧",
        "⟦i01297⟧",
        "⟦i00710⟧",
        "⟦i01267⟧",
        "⟦i01274⟧",
        "⟦i00711⟧"
      ]);
      $.get_tips_count = R.copy(c.f.floor(R.arithmetic($.resttime, "/", $.rest_get_tip_rate)));
      if (R.bool((R.cmp(c.f.rand(0, 99), $.resttime) < 0))) {
        R.modify(R.slot($, "get_tips_count"), "+", 1);
      }
      $.get_tips_count = R.copy(c.f.min($.get_tips_count, $.rest_get_tip_max));
      if (R.bool((R.cmp($.get_tips_count, 0) > 0))) {
        $.tips = R.record();
        if (R.bool(R.eq(c.f.rand(0, 3), 0))) {
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "maptrap WHERE itme>=600")));
          _loop5: while (R.bool(($.traparr = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "traps")).value = R.copy($.traparr);
          }
          c.f.shuffle(R.slot($, "traps"));
          if ($.traps?.[0]) R.child(R.slot($,"tips")).value=event("dreamMine",{place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at(R.at($.traps,0),"pls")))+'</span>',trap:'<span class="yellow b">'+R.str(R.at(R.at($.traps,0),"itm"))+'</span>'})+"<br>……<br>"; else R.child(R.slot($,"tips")).value="";
          R.modify(R.slot($, "get_tips_count"), "-", 1);
        }
        if (R.bool((R.cmp($.get_tips_count, 0) > 0))) {
          $.enemytip_count = R.copy(c.f.rand(0, c.f.ceil(R.arithmetic($.get_tips_count, "/", 2))));
          if (R.bool((R.cmp($.enemytip_count, 0) > 0))) {
            if (R.bool((R.bool((R.cmp($.enemytip_count, 1) > 0)) && R.bool((R.cmp(c.f.rand(0, 99), 30) < 0))))) {
              $.summon_ids = R.copy(c.f.addnpc(93, c.f.rand(0, 24), 1));
              if (R.bool(!R.bool(!R.bool($.summon_ids)))) {
                $.tip_edata = R.copy(c.f.fetch_playerdata_by_pid(R.at($.summon_ids, 0)));
                R.child(R.slot($,"tips")).value=event("dreamWalk",{who:'<span class="red b">'+R.str(R.at($.tip_edata,"name"))+'</span>',place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at($.tip_edata,"pls")))+'</span>'})+"<br>……<br>";
                R.modify(R.slot($, "enemytip_count"), "-", 1);
              }
            }
            $.tip_edata_arr = R.record();
            $.result = R.copy($.db.query(("SELECT name,type,pls FROM " + R.str($.tablepre) + "players WHERE hp>0 AND type>0")));
            _loop6: while (R.bool(($.r = R.copy($.db.fetch_array($.result))))) {
              c.tick();
              if (R.bool(c.f.in_array(R.int(R.at($.r, "type")), $.tip_npctype))) {
                R.child(R.slot($, "tip_edata_arr")).value = R.copy($.r);
              }
            }
            if (R.bool(R.eq(c.f.count($.tip_edata_arr), 0))) {
              $.enemytip_count = 0;
            } else {
              $.tip_edata = R.copy(c.f.array_randompick($.tip_edata_arr, $.enemytip_count));
              if (R.bool((R.lookup($.tip_edata, "name") != null))) {
                R.child(R.slot($,"tips")).value=event("dreamWalk",{who:'<span class="red b">'+R.str(R.at($.tip_edata,"name"))+'</span>',place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at($.tip_edata,"pls")))+'</span>'})+"<br>……<br>";
                $.enemytip_count = 1;
              } else {
                const _loop7Source = $.tip_edata;
                _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                  c.tick();
                  $.ed = R.copy(_loop7Source[_loop7Key]);
                  R.child(R.slot($,"tips")).value=event("dreamWalk",{who:'<span class="red b">'+R.str(R.at($.ed,"name"))+'</span>',place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at($.ed,"pls")))+'</span>'})+"<br>……<br>";
                }
                $.enemytip_count = R.copy(c.f.count($.tip_edata));
              }
            }
          }
          $.itemtip_count = (R.num($.get_tips_count) - R.num($.enemytip_count));
          if (R.bool((R.cmp($.itemtip_count, 0) > 0))) {
            $.result = R.copy($.db.query(("SELECT itm,pls FROM " + R.str($.tablepre) + "mapitem")));
            _loop8: while (R.bool(($.r = R.copy($.db.fetch_array($.result))))) {
              c.tick();
              if (R.bool(c.f.in_array(R.at($.r, "itm"), $.tip_itemnamelist))) {
                R.child(R.slot($, "tip_mipool")).value = R.copy($.r);
              }
            }
            if (R.bool((R.cmp(c.f.count($.tip_mipool), 0) > 0))) {
              $.tip_mi = R.copy(c.f.array_randompick($.tip_mipool, $.itemtip_count));
              if (R.bool((R.lookup($.tip_mi, "itm") != null))) {
                R.child(R.slot($,"tips")).value=event("dreamFind",{place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at($.tip_mi,"pls")))+'</span>',item:'<span class="yellow b">'+R.str(R.at($.tip_mi,"itm"))+'</span>'})+"<br>……<br>";
              } else {
                const _loop9Source = $.tip_mi;
                _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
                  c.tick();
                  $.mi = R.copy(_loop9Source[_loop9Key]);
                  R.child(R.slot($,"tips")).value=event("dreamFind",{place:'<span class="yellow b">'+R.str(R.at($.plsinfo,R.at($.mi,"pls")))+'</span>',item:'<span class="yellow b">'+R.str(R.at($.mi,"itm"))+'</span>'})+"<br>……<br>";
                }
              }
            }
          }
        }
        c.f.shuffle(R.slot($, "tips"));
        R.modify(R.slot($, "log"), ".", c.f.implode("", $.tips));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("array_randompick", function rule_array_randompick(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["arr","num"]);
    if (_args.length <= 1) $.num = 1;
    $.array_rand = R.copy(c.f.array_rand($.arr, $.num));
    if (R.bool(c.f.is_array($.array_rand))) {
      $.ret = R.record();
      const _loop10Source = $.array_rand;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.v = R.copy(_loop10Source[_loop10Key]);
        R.child(R.slot($, "ret"), $.v).value = R.copy(R.at($.arr, $.v));
      }
    } else {
      $.ret = R.copy(R.at($.arr, $.array_rand));
    }
    return $.ret;
    return null;
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
        c.exit("Access Denied");
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_battle.func.php")), $, true, true);
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
