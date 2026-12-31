import {heard} from "../engine/combat-text.mjs"
import {event} from "../engine/events.mjs"
import {laikaChoice,resumeAfterChoice} from "../engine/encounter.mjs"
import {updatePlayDraft} from "../engine/play-draft.mjs"
import {takePlacement} from "../engine/placement.mjs"
// BUFFALO · command.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      c.f.define("CURSCRIPT", "game");
      c.include("./include/common.inc.php", $, false, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, true);
      if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
        c.f.gexit(R.at($._ERROR, "no_login"), "/command.php", 11);
      }
      if (R.bool((R.bool(c.f.function_exists("ruleset_command_page_hook")) && R.bool(c.f.ruleset_command_page_hook())))) {
        c.exit(null);
      }
      if (R.bool((R.bool(c.f.function_exists("ruleset_command_request_begin_hook")) && R.bool(R.eq(c.f.ruleset_command_request_begin_hook(), false, true))))) {
        c.f.gexit("⟪000085⟫", "/command.php", 17);
      }
      $.pdata = R.copy(c.f.fetch_playerdata_by_name($.cuser));
      if (R.bool(!R.bool($.pdata))) {
        c.f.header("Location: valid.php");
        c.exit(null);
      }
      if (R.bool(!R.eq(R.at($.pdata, "pass"), $.cpass))) {
        $.tr = R.copy($.db.query(("SELECT `password` FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
        $.tp = R.copy($.db.fetch_array($.tr));
        $.password = R.copy(R.at($.tp, "password"));
        if (R.bool(R.eq($.password, $.cpass))) {
          $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pass='" + R.str($.password) + "' WHERE name='" + R.str($.cuser) + "'"));
        } else {
          c.f.gexit(R.at($._ERROR, "wrong_pw"), "/command.php", 35);
        }
      }
      if (R.bool(R.eq($.gamestate, 0))) {
        R.child(R.slot($, "gamedata"), "url").value = "end.php";
        c.f.ob_clean();
        $.jgamedata = R.copy(c.f.compatible_json_encode($.gamedata));
        c.emit($.jgamedata);
        c.f.ob_end_flush();
        c.exit(null);
      }
      $.pdata = R.copy(c.f.race_ai_resolve_active($.pdata));
      R.child(R.slot($, "pdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pdata, "clbpara")));
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      $.log = R.copy(($.cmd = R.copy(($.main = ""))));
      c.f.wheelchair_entry_notice(R.slot($, "pdata"));
      $.wheelchair_before = R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_review", false)) ? c.f.wheelchair_review_before($.pdata) : null));
      $.wheelchair_original_command = R.copy((R.bool(c.f.is_string(($.command ?? null))) ? $.command : ""));
      $.dialogue_skipped = false;
      $.gamedata = R.record();
      c.f.init_playerdata();
      $.title_hp_before = R.copy($.hp);
      $.title_body = R.copy($.pid);
      c.f.title_search_sync(R.slot($, "pdata"));
      if (R.bool(c.f.ending_routes_enabled())) {
        c.f.dissociation_tick(R.slot($, "pdata"));
      }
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
    }
    if (["cd_flag","chase_flag","command_end_flag","wheelchair_command_finished","ruleset_command_finished"].includes(_jump) || (!_jump && R.bool((R.cmp($.hp, 0) > 0)))) {
      if (!_jump) {
        if (R.bool((R.bool((R.bool((R.bool((R.cmp($.now, R.add($.noisetime, $.noiselimit)) <= 0)) && R.bool($.noisemode))) && R.bool(!R.eq($.noiseid, $.pid)))) && R.bool(!R.eq($.noiseid2, $.pid))))) {
          if (R.bool((R.cmp((R.num($.now) - R.num($.noisetime)), 60) < 0))) {
            $.noisesec = (R.num($.now) - R.num($.noisetime));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(heard($,"Seconds",$.noisesec))+'</span>'+"<br>");
          } else {
            $.noisemin = R.copy(c.f.floor(R.arithmetic((R.num($.now) - R.num($.noisetime)), "/", 60)));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(heard($,"Minutes",$.noisemin))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.bool(R.eq($.club, 0)) && R.bool(!R.bool(($.clubavl != null)))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
          c.f.getclub($.name, R.slot($, "c1"), R.slot($, "c2"), R.slot($, "c3"));
          R.child(R.slot($, "clubavl"), 0).value = 0;
          R.child(R.slot($, "clubavl"), 1).value = R.copy($.c1);
          R.child(R.slot($, "clubavl"), 2).value = R.copy($.c2);
          R.child(R.slot($, "clubavl"), 3).value = R.copy($.c3);
        }
        if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
          R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
          $.itmnumlimit = R.copy((R.bool((R.cmp($.arbe, $.arbs) >= 0)) ? $.arbs : $.arbe));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itembag.func.php")), $, true, false);
          c.f.overnumlimit();
        }
        if (R.bool($.coldtimeon)) {
          $.cdover = R.add(R.add((R.num($.cdsec) * R.num(1000)), $.cdmsec), $.cdtime);
          $.nowmtime = R.copy(c.f.floor((R.num(c.f.getmicrotime()) * R.num(1000))));
          $.rmcdtime = R.copy((R.bool((R.cmp($.nowmtime, $.cdover) >= 0)) ? 0 : (R.num($.cdover) - R.num($.nowmtime))));
        }
        if (R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "lasttimes"))))))) {
          c.f.check_skilllasttimes(R.slot($, "pdata"));
        }
        if (R.str($.command).startsWith("end_dialogue") && R.bool(R.lookup($.clbpara,"noskip_dialogue")) &&
            R.bool(R.lookup($.dialogue_branch,R.lookup($.clbpara,"dialogue",true),true))) $.command="menu";
        if ($.command==="end_dialogue" && R.bool(R.lookup($.clbpara,"noskip_dialogue")) && (R.bool($.itms0)||R.bool($.action))) {
          const id=R.lookup($.clbpara,"dialogue");
          const pending=R.lookup(R.lookup(R.lookup($.clbpara,"laika",true),"pending",true),"type",true);
          if (!R.bool(pending) && (id==="laika_pc_warning"||id==="laika_cog_start") && R.lookup($.dialogue_branch,id)==null) {
            R.modify(R.slot($,"log"),".",R.lookup($.dialogue_log,id,true)??"");
            R.remove($.clbpara,"dialogue"); R.remove($.clbpara,"noskip_dialogue");
            $.dialogue_skipped=true; _jump="ruleset_command_finished"; continue _flow;
          }
        }
        if (R.bool(R.eq($.command, "skip_dialogue", true))) {
          if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))) && R.bool((R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))) || R.bool((R.bool((R.bool(!R.bool((R.lookup($.dialogue_branch, R.at($.clbpara, "dialogue")) != null))) && R.bool(!R.bool((R.lookup($.dialogue_ending, R.at($.clbpara, "dialogue")) != null))))) && R.bool(!R.bool((R.lookup($.dialogue_end, R.at($.clbpara, "dialogue")) != null)))))))))) {
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dialogue")))) && R.bool(!R.bool(!R.bool(R.lookup($.dialogue_log, R.at($.clbpara, "dialogue")))))))) {
              R.modify(R.slot($, "log"), ".", R.at($.dialogue_log, R.at($.clbpara, "dialogue")));
            }
            R.remove($.clbpara, "dialogue");
            $.dialogue_skipped = true;
          } else if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))))))) {
            $.opendialog = R.copy(R.at($.clbpara, "noskip_dialogue"));
          }
          _jump = "ruleset_command_finished"; continue _flow;
        }
        if (R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))))) && R.bool(c.f.in_array("inf_dizzy", R.at($.clbpara, "skill")))))) {
          $.dizzy_times = (R.num((R.num(R.add(R.at(R.at($.clbpara, "starttimes"), "inf_dizzy"), R.at(R.at($.clbpara, "lasttimes"), "inf_dizzy"))) - R.num($.now))) * R.num(1000));
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("<span class=\"yellow\">⟪000089⟫</span><br>⟪000090⟫<span id=\"timer\" class=\"yellow\">") + R.str($.dizzy_times))) + R.str("</span>⟪000091⟫<br><script type=\"text/javascript\">demiSecTimerStarter("))) + R.str($.dizzy_times))) + R.str(");</script>")));
          _jump = "cd_flag"; continue _flow;
        }
        if (R.bool(R.eq($.gamestate, 50))) {
          c.f.title_reward_duel(R.slot($, "pdata"));
        }
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.function_exists("ruleset_command_prepare_hook"))) && R.bool(!R.bool(!R.bool($.action))))) && R.bool(c.f.in_array($.action, R.list(["chase", "pchase", "dfight", "cover"]))))) && R.bool(!R.eq($.mode, "revcombat", true))))) {
          $.command = R.copy($.action);
          _jump = "chase_flag"; continue _flow;
        }
        $.isLaikaChoice = laikaChoice($);
        $.ruleset_command_blocked = false;
        $.ruleset_command_value = R.copy((R.bool(($.command != null)) ? $.command : ""));
        if (!$.isLaikaChoice && R.bool((R.bool((R.bool(!R.bool(!R.bool($.action))) && R.bool(c.f.in_array($.action, R.list(["chase", "pchase", "dfight", "cover"]))))) && R.bool(!R.eq($.mode, "revcombat", true))))) {
          $.ruleset_command_value = R.copy($.action);
        }
      }
      if ((!_jump && R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue")))) && R.bool(R.eq(c.f.strpos($.command, "end_dialogue"), false, true)))) && R.bool(!R.eq(c.f.strpos($.command, "dialogue_choice"), 0, true)))))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))) {
          $.opendialog = "dialogue";
          $.dialogue_id = R.copy(R.at($.clbpara, "dialogue"));
        } else {
          $.opendialog = R.copy(R.at($.clbpara, "noskip_dialogue"));
        }
      } else if (["cd_flag"].includes(_jump) || (!_jump && R.bool((R.bool((R.bool($.coldtimeon) && R.bool((R.cmp($.rmcdtime, 0) > 0)))) && R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.command, "wc_continue", true)) || R.bool(R.eq(c.f.strpos($.command, "move"), 0, true)))) || R.bool(R.eq(c.f.strpos($.command, "search"), 0, true)))) || R.bool((R.bool(R.eq(c.f.strpos($.command, "itm"), 0, true)) && R.bool(!R.eq($.command, "itemget")))))) || R.bool(R.eq(c.f.strpos($.sp_cmd, "sp_weapon"), 0, true)))) || R.bool(R.eq(c.f.strpos($.command, "song"), 0, true)))))))) {
        if (!_jump) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000092⟫</span><br>");
        }
        if (_jump === "cd_flag") _jump = null;
        if (!_jump) {
          $.mode = "command";
        }
      } else {
        if (!_jump) {
          if (R.bool(c.f.function_exists("ruleset_command_prepare_hook"))) {
            $.ruleset_command_blocked = R.eq(c.f.ruleset_command_prepare_hook(R.slot($, "pdata"), $.ruleset_command_value), false, true);
          }
          if (R.bool($.ruleset_command_blocked)) {
            $.mode = "command";
            _jump = "ruleset_command_finished"; continue _flow;
          }
          if (!$.isLaikaChoice && R.bool((R.bool((R.bool(!R.bool(!R.bool($.action))) && R.bool(c.f.in_array($.action, R.list(["chase", "pchase", "dfight", "cover"]))))) && R.bool(!R.eq($.mode, "revcombat", true))))) {
            $.command = R.copy($.action);
            _jump = "chase_flag"; continue _flow;
          }
          if (R.bool((R.bool((R.bool((R.bool(c.f.ending_routes_enabled()) && R.bool(c.f.is_string($.command)))) && R.bool(!R.bool(c.f.in_array($.action, R.list(["chase", "pchase", "dfight", "cover"]), true))))) && R.bool(!R.eq($.mode, "revcombat", true))))) {
            $.ending_handled = true;
            if (R.bool(R.eq(c.f.strpos($.command, "sendo"), 0, true))) {
              c.f.sendo_command(R.slot($, "pdata"), $.command);
            } else if (R.bool(R.eq($.command, "projection_off", true))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.platform.php")), $, true, false);
              c.f.restoreplayeroriginaldata(R.slot($, "pdata"));
            } else if (R.bool(R.eq($.command, "legacy_hall", true))) {
              c.f.ending_routes_legacy_enter(R.slot($, "pdata"));
            } else if (R.bool((R.bool(R.eq($.command, "legacy_leave", true)) && R.bool(R.eq($.pgroup, 4))))) {
              $.pgroup = 0;
              $.pls = 34;
              c.f.lost_searchmemory("all", R.slot($, "pdata"));
            } else if (R.bool((R.bool(R.eq($.command, "race_ai_deploy", true)) || R.bool(R.eq($.command, "race_ai_switch", true))))) {
              if (R.bool(R.eq($.command, "race_ai_deploy", true))) {
                c.f.race_ai_create_body(R.slot($, "pdata"));
              } else if (R.bool(c.f.race_ai_switch(R.slot($, "pdata"), (R.lookup(c.globals._POST, "body", true) ?? "")))) {
                R.extract($, $.pdata, c.constant("EXTR_REFS"));
              }
              if (R.bool((R.bool(c.f.race_ai_is($.pdata)) && R.bool(c.f.in_array($.action, R.list(["corpse", "pacorpse"]), true))))) {
                $.corpse = R.copy((R.bool((R.bool($.bid) && R.bool((R.bool(R.eq($.action, "corpse", true)) || R.bool((R.cmp($.gamestate, 40) < 0)))))) ? c.f.fetch_playerdata_by_pid($.bid) : null));
                if (R.bool((R.bool((R.bool((R.bool(!R.bool($.corpse)) || R.bool((R.cmp(R.at($.corpse, "hp"), 0) > 0)))) || R.bool(!R.eq(R.at($.corpse, "pgroup"), $.pgroup)))) || R.bool((R.bool(!R.eq(R.at($.corpse, "pls"), $.pls)) && R.bool(!R.bool(c.f.club24_remote_npc($.pdata, $.corpse, true)))))))) {
                  $.action = "";
                  $.bid = 0;
                } else if (R.bool(!R.bool($.itms0))) {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
                  c.f.findcorpse(R.slot($, "corpse"), true);
                }
              }
            } else if (R.bool(R.eq($.command, "race_sell", true))) {
              c.f.race_sell(R.slot($, "pdata"), (R.lookup(c.globals._POST, "sell_slot", true) ?? ""));
            } else if (R.bool(R.eq($.command, "ending_struggle", true))) {
              c.f.erc_struggle(R.slot($, "pdata"));
            } else if (R.bool(R.eq($.command, "ending_talisman", true))) {
              c.f.erc_active_skill(R.slot($, "pdata"), "npc_talisman");
            } else if (R.bool(R.eq($.command, "severe_cleanse", true))) {
              if (R.bool((R.cmp($.skillpoint, 2) >= 0))) {
                R.modify(R.slot($, "skillpoint"), "-", 2);
                c.f.severe_cleanse(R.slot($, "pdata"));
                R.modify(R.slot($, "log"), ".", "⟪000093⟫<br>");
              } else {
                R.modify(R.slot($, "log"), ".", "⟪000094⟫<br>");
              }
            } else {
              $.ending_handled = false;
            }
            if (R.bool($.ending_handled)) {
              $.mode = "command";
              _jump = "ruleset_command_finished"; continue _flow;
            }
          }
          if (R.bool(R.eq($.mode, "sis", true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
            $.sis_order_in = R.copy((R.bool((R.bool(($.sis_order != null)) && R.bool(c.f.is_scalar($.sis_order)))) ? R.str($.sis_order) : ""));
            if (R.bool((R.bool(R.eq($.command, "sort", true)) || R.bool(R.eq($.command, "sort_silent", true))))) {
              if (R.bool((R.bool(c.f.song_sis_apply_order(R.slot($, "pdata"), $.sis_order_in)) && R.bool(R.eq($.command, "sort", true))))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪000095⟫</span><br>");
              }
            } else if (R.bool(R.eq($.command, "sing", true))) {
              if (R.bool((R.bool($.coldtimeon) && R.bool((R.cmp($.rmcdtime, 0) > 0))))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000092⟫</span><br>");
              } else {
                c.f.song_sis_final_sing(R.slot($, "pdata"), $.sis_order_in);
              }
            }
            if (R.bool((R.bool(R.eq($.action, "enemy", true)) && R.bool($.bid)))) {
              $.edata = R.copy(c.f.fetch_playerdata_by_pid($.bid));
              if (R.bool((R.bool((R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) > 0)))) && R.bool(R.eq(R.at($.edata, "pls"), $.pls)))) && R.bool(R.eq(R.at($.edata, "pgroup"), $.pgroup))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
                c.f["revbattle\\findenemy_rev"]($.edata);
              } else {
                $.action = "";
                $.bid = 0;
                $.mode = "command";
              }
            } else if (R.bool((R.bool((R.bool(c.f.in_array($.action, R.list(["corpse", "pacorpse", "focus"]), true)) && R.bool($.bid))) && R.bool(!R.bool($.itms0))))) {
              $.edata = R.copy(c.f.fetch_playerdata_by_pid($.bid));
              if (R.bool((R.bool((R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0)))) && R.bool(R.eq(R.at($.edata, "pls"), $.pls)))) && R.bool(R.eq(R.at($.edata, "pgroup"), $.pgroup))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
                c.f.findcorpse(R.slot($,"edata"),true);
              } else {
                $.mode = "command";
              }
            } else {
              $.mode = "command";
            }
            _jump = "wheelchair_command_finished"; continue _flow;
          }
          $.set_action = (R.bool(R.eq($.mode, "revskpts", true)) && R.bool(c.f.in_array($.command, R.list(["upgskill_set_nurse", "upgskill_set_season"]), true)));
          $.c22_action = (R.bool(R.eq($.mode, "revskpts", true)) && R.bool(R.eq($.command, "upgskill_c22_ember", true)));
          $.vanity_action = (R.bool(R.eq($.mode, "revskpts", true)) && R.bool(c.f.in_array($.command, R.list(["upgskill_tl_confess", "upgskill_tl_fakedeath", "upgskill_tl_graffiti", "upgskill_tl_ventrilo", "upgskill_tl_sponsor"]), true)));
          $.title_action = (R.bool((R.bool(R.eq($.mode, "revskpts", true)) && R.bool(c.f.is_string($.command)))) && R.bool(R.eq(c.f.strpos($.command, "title_use_"), 0, true)));
          if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.mode, "club25", true)) || R.bool($.set_action))) || R.bool($.c22_action))) || R.bool($.vanity_action))) || R.bool($.title_action)))) {
            if (R.bool($.title_action)) {
              c.f.title_reward_use(R.slot($, "pdata"), c.f.substr($.command, 10), (R.lookup(c.globals._POST, "title_turn", true) ?? null));
            } else if (R.bool((R.bool((R.bool($.set_action) || R.bool($.c22_action))) || R.bool($.vanity_action)))) {
              $.sk = R.copy(c.f.substr($.command, 9));
              if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.action))) && R.bool(!R.bool(c.f.in_array($.action, R.list(["corpse", "pacorpse", "focus"]), true))))) && R.bool(!R.eq($.sk, "tl_confess", true))))) {
                R.modify(R.slot($, "log"), ".", "⟪000096⟫<br>");
              } else if (R.bool((R.bool(!R.bool(R.lookup($.cskills, $.sk))) || R.bool(!R.bool(c.f.in_array($.sk, (R.lookup($.clbpara, "skill", true) ?? R.record()), true)))))) {
                R.modify(R.slot($, "log"), ".", (R.bool((R.bool($.c22_action) || R.bool($.vanity_action))) ? "<span class=\"red\">⟪000097⟫</span><br>" : "⟪000098⟫<br>"));
              } else {
                c.f.upgclbskills($.sk);
              }
            } else if (R.bool((R.bool((R.bool($.coldtimeon) && R.bool((R.cmp($.rmcdtime, 0) > 0)))) && R.bool(!R.eq($.command, "board", true))))) {
              R.modify(R.slot($, "log"), ".", "⟪000092⟫<br>");
            } else {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
              c.f.club25_skill((R.bool(c.f.is_string($.command)) ? $.command : ""), R.slot($, "pdata"), (R.bool(c.f.is_scalar(($.c25_target ?? ""))) ? R.str(($.c25_target ?? "")) : ""));
            }
            if (R.bool((R.bool(R.eq($.action, "enemy", true)) && R.bool($.bid)))) {
              $.edata = R.copy(c.f.fetch_playerdata_by_pid($.bid));
              if (R.bool((R.bool((R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) > 0)))) && R.bool(R.eq(R.at($.edata, "pls"), $.pls)))) && R.bool(R.eq(R.at($.edata, "pgroup"), $.pgroup))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
                c.f["revbattle\\findenemy_rev"]($.edata);
              } else {
                $.action = "";
                $.bid = 0;
                $.mode = "command";
              }
            } else if (R.bool((R.bool((R.bool(c.f.in_array($.action, R.list(["corpse", "pacorpse", "focus"]), true)) && R.bool($.bid))) && R.bool(!R.bool($.itms0))))) {
              $.edata = R.copy(c.f.fetch_playerdata_by_pid($.bid));
              if (R.bool((R.bool((R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0)))) && R.bool(R.eq(R.at($.edata, "pls"), $.pls)))) && R.bool(R.eq(R.at($.edata, "pgroup"), $.pgroup))))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
                c.f.findcorpse(R.slot($,"edata"),true);
              } else {
                $.mode = "command";
              }
            } else {
              $.mode = "command";
            }
            _jump = "wheelchair_command_finished"; continue _flow;
          }
          if (R.bool((R.bool((R.bool(R.eq($.mode, "command", true)) && R.bool(c.f.is_string($.command)))) && R.bool((R.bool(R.eq(c.f.strpos($.command, "wc_"), 0, true)) || R.bool((R.bool(R.eq($.command, "search", true)) && R.bool((R.bool((R.bool((R.bool(c.f.wheelchair_has($.pdata, "wc_prepare")) || R.bool(c.f.wheelchair_has($.pdata, "wc_route")))) || R.bool(c.f.wheelchair_has($.pdata, "wc_hunt")))) || R.bool(c.f.wheelchair_has($.pdata, "wc_grow"))))))))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair_action.func.php")), $, true, false);
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.func.php")), $, true, false);
            if (R.bool((R.bool(!R.bool($.action)) || R.bool(c.f.in_array($.action, R.list(["corpse", "pacorpse"]), true))))) {
              if (R.bool(c.f.wheelchair_command(R.slot($, "pdata"), $.command, c.globals._POST))) {
                _jump = "wheelchair_command_finished"; continue _flow;
              }
            } else if (R.bool(R.eq(c.f.strpos($.command, "wc_"), 0, true))) {
              c.f.wheelchair_log("⟦i00900⟧", "⟪000099⟫");
              c.f["revbattle\\revbattle_prepare"]("chase");
              _jump = "wheelchair_command_finished"; continue _flow;
            }
          }
          $.fcg_action_blocked = !R.bool(!R.bool($.action));
          if (R.bool(!R.bool(!R.bool($.itemindex)))) {
            $.opendialog = "itemmix_tips";
            $.mode = "command";
            $.command = "itemmain";
            $.itemcmd = "itemmix";
          }
          takePlacement(c,$.pdata);
          if (R.bool(!R.bool(!R.bool($.action)))) {
            if (R.bool(R.eq($.action, "tpmove"))) {
              $.mode = "command";
              $.command = "search";
            }
            if ((!$.isLaikaChoice || ($.action==="corpse" && $.clbpara.laika.pending?.type==="tax")) && R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq($.action, "chase")) && R.bool(!R.eq($.action, "dfight")))) && R.bool(!R.eq($.mode, "combat", true)))) && R.bool(!R.eq($.mode, "revcombat", true)))) && R.bool(!R.eq($.mode, "corpse", true)))) && R.bool(!R.eq($.action, "pacorpse")))) && R.bool(!R.eq($.mode, "senditem", true))))) {
              $.action = "";
              $.bid = 0;
            }
          }
        }
        if ((!_jump && R.bool(R.eq($.command, "menu")))) {
          $.mode = "command";
        } else if ((!_jump && R.bool(R.eq($.mode, "command")))) {
          if (!$.isLaikaChoice && R.bool((R.bool(!R.bool(!R.bool($.itms0))) && R.bool(!R.bool(c.f.in_array($.command, R.list(["itemget", "itm0", "dropitm0", "split_itm"]))))))) {
            R.modify(R.slot($, "log"), ".", "⟪000101⟫<br>⟪000100⟫<br><br>");
            $.mode = "command";
          } else if (R.bool(R.eq($.command, "move"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
            c.f.move($.moveto);
            if (R.bool($.coldtimeon)) {
              $.cmdcdtime = R.copy($.movecoldtime);
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "fcg_"), 0, true))) {
            c.f.fcg_skill_command(R.slot($, "pdata"), $.command, c.globals._POST, $.fcg_action_blocked);
          } else if (R.bool(R.eq(c.f.strpos($.command, "flskill_"), 0, true))) {
            c.f.flash_skill_command(R.slot($, "pdata"), $.command, c.globals._POST, $.fcg_action_blocked);
          } else if (R.bool(R.eq(c.f.strpos($.command, "bdskill_"), 0, true))) {
            c.f.build_skill_command(R.slot($, "pdata"), $.command, c.globals._POST, $.fcg_action_blocked);
          } else if (R.bool(R.eq(c.f.strpos($.command, "lkskill_"), 0, true))) {
            c.f.laika_skill_command(R.slot($, "pdata"), $.command, c.globals._POST, $.fcg_action_blocked);
          } else if (R.bool(R.eq(c.f.strpos($.command, "rdskill_"), 0, true))) {
            c.f.raid_skill_command(R.slot($, "pdata"), $.command, c.globals._POST, $.fcg_action_blocked);
          } else if (R.bool(R.eq($.command, "search"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
            c.f.search();
            if (R.bool($.coldtimeon)) {
              $.cmdcdtime = R.copy($.searchcoldtime);
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "itm"), 0, true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.func.php")), $, true, false);
            $.item = R.copy(c.f.substr($.command, 3));
            c.f.itemuse($.item);
            if (R.bool($.coldtimeon)) {
              $.cmdcdtime = R.copy($.itemusecoldtime);
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "rest"), 0, true))) {
            if (R.bool((R.bool(R.eq($.command, "rest3")) && R.bool(!R.bool(c.f.in_array($.pls, $.hospitals)))))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000102⟫</span><br>");
            } else {
              $.state = R.copy(c.f.substr($.command, 4, 1));
              $.mode = "rest";
            }
          } else if (R.bool(R.eq($.command, "fishing"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
            c.f.start_fishing(R.slot($, "pdata"));
            if (R.bool(R.eq($.mode, "fishing"))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
              c.f.rest("rest", R.slot($, "pdata"));
            }
          } else if (R.bool(R.eq($.command, "itemmain"))) {
            if (R.bool((R.bool((R.bool(R.eq($.club, 20)) && R.bool(R.eq($.itemcmd, "itemmix")))) || R.bool((R.bool(!R.eq($.club, 20)) && R.bool((R.bool(R.eq($.itemcmd, "elementmix")) || R.bool(R.eq($.itemcmd, "elementbag"))))))))) {
              R.modify(R.slot($, "log"), ".", "⟪000105⟫<br><span class='yellow'>⟪000103⟫</span><br>⟪000104⟫<br><br>");
              $.mode = "command";
            } else {
              if (R.bool((R.bool(R.eq($.itemcmd, "itemmix")) || R.bool(R.eq($.itemcmd, "elementmix"))))) {
                $.main = "itemmix_tips";
              }
              if (R.bool(R.eq($.club, 20))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.calc.php")), $, true, false);
                $.emax = R.copy(c.f.emix_calc_maxenum());
                if (R.bool($.clbstatusa)) {
                  R.modify(R.slot($, "log"), ".", "⟪000106⟫<br>");
                  $.main = "";
                  $.itemcmd = "command";
                }
              }
              $.mode = R.copy($.itemcmd);
            }
          } else if (R.bool(R.eq($.command, "song"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
            if (R.bool((R.lookup(c.globals._POST, "songkind") != null))) {
              c.f.sing(R.at(c.globals._POST, "songkind"));
            } else if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "songbook"))))) {
              $.songlist = R.copy(c.f.song_list($.pdata));
              $.mode = "songlist";
            } else {
              $.sname = R.copy(c.f.preg_replace("/^【(.*)】$/u", "$1", $.art));
              c.f.sing($.sname);
            }
          } else if (R.bool(R.eq($.command, "special"))) {
            if (R.bool(R.eq($.sp_cmd, "sp_word"))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
              c.f.getword();
              $.mode = R.copy($.sp_cmd);
            } else if (R.bool(R.eq($.sp_cmd, "sp_adtsk"))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
              c.f.adtsk();
              $.mode = "command";
            } else if (R.bool(R.eq($.sp_cmd, "sp_trapadtsk"))) {
              $.position = 0;
              if (R.bool(R.eq($.club, 7))) {
                const _loop2Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
                  c.tick();
                  $.imn = R.copy(_loop2Source[_loop2Key]);
                  if (R.bool((R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "B"), 0, true)) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
                    $.position = R.copy($.imn);
                    break _loop2;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000107⟫</span><br />");
                  $.mode = "command";
                }
              } else if (R.bool(R.eq($.club, 8))) {
                const _loop3Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                  c.tick();
                  $.imn = R.copy(_loop3Source[_loop3Key]);
                  if (R.bool((R.bool((R.bool(R.eq($[R.str((R.str("itm") + R.str($.imn)))], "⟦i00751⟧")) && R.bool(R.eq($[R.str((R.str("itmk") + R.str($.imn)))], "Y")))) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
                    $.position = R.copy($.imn);
                    break _loop3;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000108⟫</span><br />");
                  $.mode = "command";
                }
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000109⟫</span><br />");
                $.mode = "command";
              }
              if (R.bool($.position)) {
                $.position = 0;
                const _loop4Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
                  c.tick();
                  $.imn = R.copy(_loop4Source[_loop4Key]);
                  if (R.bool((R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "T"), 0, true)) && R.bool((R.cmp($[R.str((R.str("itme") + R.str($.imn)))], 0) > 0))))) {
                    $.position = R.copy($.imn);
                    break _loop4;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000110⟫</span><br />");
                  $.mode = "command";
                } else {
                  $.mode = "sp_trapadtsk";
                }
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_trapadtskselected"))) {
              if (R.bool((R.bool(!R.bool(($.choice != null))) || R.bool(R.eq($.choice, "menu"))))) {
                $.mode = "command";
              } else {
                $.choice = R.int($.choice);
                if (R.bool((R.bool((R.cmp($.choice, 1) < 0)) || R.bool((R.cmp($.choice, 6) > 0))))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000111⟫</span><br />");
                } else {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
                  c.f.trap_adtsk($.choice);
                }
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_extract_trait"))) {
              $.position = 0;
              if (R.bool(R.eq($.club, 21))) {
                const _loop5Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
                  c.tick();
                  $.imn = R.copy(_loop5Source[_loop5Key]);
                  if (R.bool((R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "D"), 0, true)) || R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "W"), 0, true))))) {
                    $.position = R.copy($.imn);
                    break _loop5;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000112⟫</span><br />");
                  $.mode = "command";
                } else {
                  $.mode = "sp_extract_trait";
                }
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000113⟫</span><br />");
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_extract_trait_selected"))) {
              if (R.bool((R.bool(!R.bool(($.choice != null))) || R.bool(R.eq($.choice, "menu"))))) {
                $.mode = "command";
              } else {
                $.choice_position = R.int(c.f.substr($.choice, (-R.num(1))));
                if (R.bool((R.bool((R.cmp($.choice_position, 1) < 0)) || R.bool((R.cmp($.choice_position, 6) > 0))))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000111⟫</span><br />");
                } else {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club21.func.php")), $, true, false);
                  c.f.item_extract_trait($.choice, $.choice_position);
                }
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_add_trait"))) {
              $.position = 0;
              if (R.bool(R.eq($.club, 21))) {
                const _loop6Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
                  c.tick();
                  $.imn = R.copy(_loop6Source[_loop6Key]);
                  if (R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "🥚"), 0, true))) {
                    $.position = R.copy($.imn);
                    break _loop6;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000114⟫</span><br />");
                  $.mode = "command";
                } else {
                  $.mode = "sp_add_trait";
                }
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000115⟫</span><br />");
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_add_trait_selected"))) {
              if (R.bool((R.bool(!R.bool(($.choice != null))) || R.bool(R.eq($.choice, "menu"))))) {
                $.mode = "command";
              } else {
                $.choice = R.int($.choice);
                $.choice2 = R.int($.choice2);
                if (R.bool((R.bool((R.bool((R.bool((R.cmp($.choice, 1) < 0)) || R.bool((R.cmp($.choice, 6) > 0)))) || R.bool((R.cmp($.choice2, 1) < 0)))) || R.bool((R.cmp($.choice2, 6) > 0))))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000111⟫</span><br />");
                } else if (R.bool(R.eq($.choice, $.choice2))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000116⟫</span><br />");
                } else {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club21.func.php")), $, true, false);
                  c.f.item_add_trait($.choice, $.choice2);
                }
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_consume_trait"))) {
              $.position = 0;
              if (R.bool(R.eq($.club, 21))) {
                const _loop7Source = R.list([1, 2, 3, 4, 5, 6]);
                _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                  c.tick();
                  $.imn = R.copy(_loop7Source[_loop7Key]);
                  if (R.bool(R.eq(c.f.strpos($[R.str((R.str("itmk") + R.str($.imn)))], "🥚"), 0, true))) {
                    $.position = R.copy($.imn);
                    break _loop7;
                  }
                }
                if (R.bool(!R.bool($.position))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000117⟫</span><br />");
                  $.mode = "command";
                } else {
                  $.mode = "sp_consume_trait";
                }
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000118⟫</span><br />");
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_consume_trait_selected"))) {
              if (R.bool((R.bool(!R.bool(($.choice != null))) || R.bool(R.eq($.choice, "menu"))))) {
                $.mode = "command";
              } else {
                $.choice = R.int($.choice);
                if (R.bool((R.bool((R.cmp($.choice, 1) < 0)) || R.bool((R.cmp($.choice, 6) > 0))))) {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000111⟫</span><br />");
                } else {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club21.func.php")), $, true, false);
                  c.f.consume_trait($.choice);
                }
                $.mode = "command";
              }
            } else if (R.bool(R.eq($.sp_cmd, "sp_pbomb"))) {
              $.mode = "sp_pbomb";
            } else if (R.bool(R.eq($.sp_cmd, "sp_weapon"))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
              c.f.weaponswap();
              $.mode = "command";
              if (R.bool($.coldtimeon)) {
                $.cmdcdtime = R.copy($.weaponswapcoldtime);
              }
            } else if (R.bool(R.eq($.sp_cmd, "oneonone"))) {
              $.mode = "oneonone";
            } else if (R.bool(R.eq($.sp_cmd, "sp_skpts"))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
              c.f.calcskills(R.slot($, "skarr"));
              R.child(R.slot($, "p12"), 1).value = 1;
              R.child(R.slot($, "p12"), 2).value = 2;
              $.mode = "sp_skpts";
            } else if (R.bool(R.eq($.sp_cmd, "sp_pickpocket_selected"))) {
              if (!/^[1-6]$/.test(R.str($.choice))) {
                $.mode = "command";
              } else {
                $.choice = R.int($.choice);
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
                c.f.skill_tl_pickpocket_act($.choice);
              }
              $.mode = "command";
            } else if (R.bool((R.bool(R.eq($.sp_cmd, "sp_fireseed_deploy")) && R.bool(R.eq($.club, 22))))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
              if (R.bool((R.bool((R.bool(($.fireseed_id != null && $.deploy_mode != null)) && R.bool(c.f.is_scalar($.fireseed_id)))) && R.bool(c.f.is_scalar($.deploy_mode))))) {
                $.deploy_pls = R.copy((R.bool(($.deploy_pls != null)) ? c.f.intval($.deploy_pls) : $.pls));
                c.f.fireseeddeploy($.fireseed_id, $.deploy_mode, $.deploy_pls);
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000119⟫</span><br>");
              }
              $.mode = "command";
            } else if (R.bool((R.bool(R.eq($.sp_cmd, "sp_fireseed_getitem")) && R.bool(R.eq($.club, 22))))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
              if (R.bool((R.bool((R.bool(($.fireseed_item_id != null && $.item_id != null)) && R.bool(c.f.is_scalar($.fireseed_item_id)))) && R.bool(c.f.is_scalar($.item_id))))) {
                if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "fireseed", true), $.fireseed_item_id, true), "items", true), $.item_id) != null))) {
                  $.item = R.copy(R.at(R.at(R.at(R.at($.clbpara, "fireseed"), $.fireseed_item_id), "items"), $.item_id));
                  $.fs_name = R.copy((R.lookup(R.lookup(R.lookup($.clbpara, "fireseed", true), $.fireseed_item_id, true), "name", true) ?? (R.lookup(c.f.getfireseedrealtimedata($.fireseed_item_id), "name", true) ?? (R.str("⟪000120⟫") + R.str($.fireseed_item_id)))));
                  if (R.bool(!R.bool($.itm0))) {
                    $.itm0 = R.copy(R.at($.item, "itm"));
                    $.itmk0 = R.copy(R.at($.item, "itmk"));
                    $.itme0 = R.copy(R.at($.item, "itme"));
                    $.itms0 = R.copy(R.at($.item, "itms"));
                    $.itmsk0 = R.copy(R.at($.item, "itmsk"));
                    $.itmpara0 = R.copy((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : ""));
                    R.remove(R.at(R.at(R.at($.clbpara, "fireseed"), $.fireseed_item_id), "items"), $.item_id);
                    R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("seedHand",{seed:$.fs_name}))+'</span>'+"<br>");
                    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
                    c.f.itemfind(R.slot($, "pdata"));
                  } else {
                    $.db.query((R.str((R.str(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, itmpara, pls) VALUES ('" + R.str(R.at($.item, "itm")) + "', '" + R.str(R.at($.item, "itmk")) + "', '" + R.str(R.at($.item, "itme")) + "', '" + R.str(R.at($.item, "itms")) + "', '" + R.str(R.at($.item, "itmsk")) + "', '")) + R.str(c.f.addslashes((R.bool((R.lookup($.item, "itmpara") != null)) ? R.at($.item, "itmpara") : ""))))) + R.str(("', '" + R.str($.pls) + "')"))));
                    $.new_item_id = R.copy($.db.insert_id());
                    R.remove(R.at(R.at(R.at($.clbpara, "fireseed"), $.fireseed_item_id), "items"), $.item_id);
                    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, false);
                    c.f.check_add_searchmemory($.new_item_id, "itm", R.at($.item, "itm"), R.slot($, "pdata"));
                    $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
                    $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
                    R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("seedDrop",{seed:$.fs_name,item:R.at($.item,"itm")}))+'</span>'+"<br>");
                    R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000124⟫</span><br>");
                    $.mode = "command";
                  }
                } else {
                  R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000125⟫</span><br>");
                  $.mode = "command";
                }
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000126⟫</span><br>");
                $.mode = "command";
              }
            } else if (R.bool((R.bool(R.eq($.sp_cmd, "sp_fireseed_enhance")) && R.bool(R.eq($.club, 22))))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
              if (R.bool((R.bool((R.bool(($.enhance_fireseed_id != null && $.enhance_item != null)) && R.bool(c.f.is_scalar($.enhance_fireseed_id)))) && R.bool(c.f.is_scalar($.enhance_item))))) {
                c.f.fireseedenhance($.enhance_fireseed_id, $.enhance_item);
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000127⟫</span><br>");
              }
              $.mode = "command";
            } else if (R.bool((R.bool(R.eq($.sp_cmd, "sp_save_fireseed_select")) && R.bool(R.eq($.club, 22))))) {
              if (R.bool((R.bool(($.select_type != null)) && R.bool(($.fireseed_id != null))))) {
                if (R.bool(!R.bool((R.lookup($.clbpara, "fireseed_ui_state") != null)))) {
                  R.child(R.slot($, "clbpara"), "fireseed_ui_state").value = R.record();
                }
                R.child(R.child(R.slot($, "clbpara"), "fireseed_ui_state"), $.select_type).value = R.copy($.fireseed_id);
                $.encoded_clbpara = R.copy(c.f.json_encode($.clbpara, c.constant("JSON_UNESCAPED_UNICODE")));
                $.db.array_update((R.str($.tablepre) + R.str("players")), R.dict(["clbpara", R.copy($.encoded_clbpara)]), ("pid='" + R.str($.pid) + "'"));
                R.modify(R.slot($, "log"), ".", ("<!-- ⟪000128⟫: " + R.str($.select_type) + " = " + R.str($.fireseed_id) + " -->"));
              }
              $.mode = "command";
            } else {
              $.mode = R.copy($.sp_cmd);
            }
          } else if (R.bool(R.eq($.command, "team"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/team.func.php")), $, true, false);
            if (R.bool(R.eq($.teamcmd, "teamquit"))) {
              c.f.teamquit();
            } else {
              c.f.teamcheck();
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "consle"), 0, true))) {
            if (R.bool((R.lookup($.clbpara, "console") != null))) {
              $.cls_cmd = R.copy(c.f.substr($.command, 7));
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/console.func.php")), $, true, false);
              if (R.bool(R.eq($.cls_cmd, "wthchange"))) {
                c.f.console_wthchange($.cwth);
              } else if (R.bool(R.eq($.cls_cmd, "dbutton"))) {
                c.f.console_dbutton();
              } else if (R.bool(R.eq($.cls_cmd, "radar"))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
                c.f.newradar(2);
              } else if (R.bool(R.eq($.cls_cmd, "search"))) {
                $.cls_cmd_kind = R.copy(c.f.substr($.csc, 7));
                c.f.console_searching($.cls_cmd_kind, $.csnm, $.cstype);
              } else if (R.bool(R.eq(c.f.strpos($.cls_cmd, "areactrl"), 0, true))) {
                $.cls_cmd_kind = R.copy(c.f.substr($.cls_cmd, 8));
                c.f.console_areacontrol($.cls_cmd_kind);
              }
            } else {
              $.mode = "command";
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "dialogue_choice"), 0, true))) {
            $.choice_parts = R.copy(c.f.explode(" ", $.command));
            if (R.bool((R.cmp(c.f.count($.choice_parts), 3) >= 0))) {
              $.dialogue_id = R.copy(R.at($.choice_parts, 1));
              $.choice_index = R.copy(R.at($.choice_parts, 2));
              if (R.bool((R.bool(R.eq($.dialogue_id, "raid_shackle_pendant", true)) && R.bool(c.f.function_exists("raid_ensure_shackle_dialogue"))))) {
                c.f.raid_ensure_shackle_dialogue((R.lookup(R.lookup($.clbpara, "raid_tl", true), "pendant_line", true) ?? 0));
              }
              if (R.bool((R.bool((R.bool((R.lookup($.dialogue_branch, $.dialogue_id) != null)) && R.bool((R.lookup(R.lookup($.dialogue_branch, $.dialogue_id, true), $.choice_index) != null)))) && R.bool(R.eq((R.lookup($.clbpara, "dialogue", true) ?? ""), $.dialogue_id, true))))) {
                if (R.bool(R.eq($.dialogue_id, "xharmer_meet", true))) {
                  c.f.ending_routes_xharmer(R.slot($, "pdata"), R.eq(R.int($.choice_index), 0, true));
                } else if (R.bool((R.bool(R.eq($.dialogue_id, "laika_watch_offer", true)) && R.bool(c.f.function_exists("laika_watch_apply_choice"))))) {
                  c.f.laika_watch_apply_choice(R.slot($, "pdata"), R.int($.choice_index));
                } else if (R.bool((R.bool(R.eq($.dialogue_id, "raid_shackle_pendant", true)) && R.bool(c.f.function_exists("raid_shackle_apply_choice"))))) {
                  c.f.raid_shackle_apply_choice(R.slot($, "pdata"), R.int($.choice_index));
                }
                R.child(R.slot($, "clbpara"), "dialogue_choice").value = R.dict(["dialogue_id", R.copy($.dialogue_id), "choice_index", R.copy($.choice_index), "choice_text", R.copy(R.at(R.at($.dialogue_branch, $.dialogue_id), $.choice_index))]);
                R.modify(R.slot($,"log"),".",event("dialogueAccepted",{reply:'<span class="yellow">'+R.str(R.at(R.at($.dialogue_branch,$.dialogue_id),$.choice_index))+'</span>'})+"<br>");
                $.choice_log_key = (R.str((R.str($.dialogue_id) + R.str("_choice_"))) + R.str($.choice_index));
                if (R.bool((R.bool((R.lookup($.dialogue_log, $.choice_log_key) != null)) && R.bool(!R.bool(!R.bool(R.lookup($.dialogue_log, $.choice_log_key))))))) {
                  R.modify(R.slot($, "log"), ".", R.at($.dialogue_log, $.choice_log_key));
                } else if (R.bool((R.bool((R.lookup($.dialogue_log, $.dialogue_id) != null)) && R.bool(!R.bool(!R.bool(R.lookup($.dialogue_log, $.dialogue_id))))))) {
                  R.modify(R.slot($, "log"), ".", R.at($.dialogue_log, $.dialogue_id));
                } else {
                  R.modify(R.slot($, "log"), ".", "<!-- DEBUG: ⟪000130⟫ -->");
                }
                R.remove($.clbpara, "dialogue");
                R.remove($.clbpara, "noskip_dialogue");
                $.dialogue_id = null;
                $.opendialog = null;
                $.mode = "command";
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000131⟫</span><br>");
              }
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪000132⟫</span><br>");
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "end_dialogue"), 0, true))) {
            if (R.bool((R.bool((R.lookup($.clbpara, "dialogue") != null)) && R.bool(!R.bool(!R.bool(R.lookup($.dialogue_log, R.at($.clbpara, "dialogue")))))))) {
              R.modify(R.slot($, "log"), ".", R.at($.dialogue_log, R.at($.clbpara, "dialogue")));
            }
            if (R.bool((R.bool(R.eq((R.lookup($.clbpara, "noskip_dialogue", true) ?? ""), "opening", true)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ruleset_opening_story"))))))) {
              R.child(R.slot($, "clbpara"), "ruleset_story_shown").value = true;
            }
            R.remove($.clbpara, "dialogue");
            R.remove($.clbpara, "noskip_dialogue");
          } else if (R.bool(c.f.in_array($.command, R.list(["choose_fish", "grill_fish", "soup_fish", "close_fish_basket"]), true))) {
            if (R.bool((R.lookup($.clbpara, "fish_basket") != null))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.nouveau_booster1.php")), $, true, false);
              c.f.item_nouveau_booster1(R.at(R.at($.clbpara, "fish_basket"), "position"), R.slot($, "pdata"));
            } else {
              R.modify(R.slot($, "log"), ".", "⟪000133⟫<br>");
              $.mode = "command";
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "memory"), 0, true))) {
            $.smn = R.copy(c.f.substr($.command, 6));
            if (R.bool(!R.bool(!R.bool((R.bool(R.at($.clbpara, "smeo")) && R.bool((R.lookup(R.lookup($.clbpara, "smeo", true), $.smn) != null))))))) {
              $.iid = R.copy(R.at(R.at(R.at($.clbpara, "smeo"), $.smn), 0));
              $.itp = R.copy(R.at(R.at(R.at($.clbpara, "smeo"), $.smn), 1));
              $.is_remote = (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "smeo", true), $.smn, true), 3)))) && R.bool(R.eq(R.at(R.at(R.at($.clbpara, "smeo"), $.smn), 3), "remote", true)));
              c.f.lost_searchmemory($.smn, R.slot($, "pdata"));
              if (R.bool(R.eq($.itp, "itm"))) {
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
                c.f.focus_item(R.slot($, "pdata"), $.iid, $.is_remote);
              } else {
                $.action = "focus";
                $.bid = R.copy($.iid);
                $.command = "focus";
                _jump = "chase_flag"; continue _flow;
              }
            }
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "item")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
          $.item = R.copy(c.f.substr($.command, 3));
          c.f.use_func_item($.usemode, $.item);
        } else if ((!_jump && R.bool(R.eq($.mode, "itemmain")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          if (R.bool(R.eq($.command, "itemget"))) {
            c.f.itemget();
          } else if (R.bool(R.eq($.command, "itemadd"))) {
            c.f.itemadd();
          } else if (R.bool(R.eq($.command, "itemmerge"))) {
            if (R.bool(R.eq($.merge2, "n"))) {
              c.f.itemadd();
            } else {
              c.f.itemmerge($.merge1, $.merge2);
            }
          } else if (R.bool(R.eq($.command, "itemmove"))) {
            c.f.itemmove($.from, $.to);
          } else if (R.bool(R.eq(c.f.strpos($.command, "split_itm"), 0, true))) {
            $.split_item = R.copy(c.f.substr($.command, 9));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
            c.f.split_item_to_elements($.split_item);
          } else if (R.bool(R.eq(c.f.strpos($.command, "drop"), 0, true))) {
            $.drop_item = R.copy(c.f.substr($.command, 4));
            c.f.itemdrop($.drop_item);
          } else if (R.bool(R.eq(c.f.strpos($.command, "off"), 0, true))) {
            $.off_item = R.copy(c.f.substr($.command, 3));
            c.f.itemoff($.off_item);
          } else if (R.bool(R.eq(c.f.strpos($.command, "swap"), 0, true))) {
            $.swap_item = R.copy(c.f.substr($.command, 4));
            c.f.itemdrop($.swap_item);
            c.f.itemadd();
          } else if (R.bool(R.eq($.command, "itemmix"))) {
            if (R.bool((R.bool(($.itemselect != null)) && R.bool(R.eq($.itemselect, 999))))) {
              $.mode = "command";
            } else {
              $.mixlist = R.record();
              if (R.bool(!R.bool(($.mixmask != null)))) {
                _loop8: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                  c.tick();
                  if (R.bool((R.bool(($[R.str((R.str("mitm") + R.str($.i)))] != null)) && R.bool(R.eq($[R.str((R.str("mitm") + R.str($.i)))], $.i))))) {
                    R.child(R.slot($, "mixlist")).value = R.copy($.i);
                  }
                }
              } else {
                _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                  c.tick();
                  if (R.bool(R.arithmetic($.mixmask, "&", R.arithmetic(1, "<<", (R.num($.i) - R.num(1)))))) {
                    R.child(R.slot($, "mixlist")).value = R.copy($.i);
                  }
                }
              }
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmix.func.php")), $, true, false);
              if (R.bool(($.itemselect != null))) {
                c.f.itemmix_rev($.mixlist, $.itemselect);
              } else {
                c.f.itemmix_rev($.mixlist);
              }
            }
          } else if (R.bool(R.eq($.command, "elementmix"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
            $.itmemax = R.copy((R.bool($.change_emax) ? R.int($.emixitmemax) : 100));
            $.itmer = R.copy((R.bool($.change_emr) ? R.int($.emixitmer) : 55));
            c.f.elements_mix_prepare($.emixlist, $.emixnums, $.itmemax, $.itmer);
            $.mode = "command";
          } else if (R.bool(R.eq($.command, "itemencase"))) {
            if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
              $.ilist = R.record();
              _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                if (R.bool((R.bool(($[R.str((R.str("mitm") + R.str($.i)))] != null)) && R.bool(R.eq($[R.str((R.str("mitm") + R.str($.i)))], $.i))))) {
                  R.child(R.slot($, "ilist")).value = R.copy($.i);
                }
              }
              c.f.item_encase($.ilist);
            } else {
              R.modify(R.slot($, "log"), ".", "<span class='red'>⟪000134⟫<br>");
            }
          } else if (R.bool(R.eq($.command, "iteminfo"))) {
            if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
              c.f.item_info();
            } else {
              R.modify(R.slot($, "log"), ".", "<span class='red'>⟪000134⟫<br>");
            }
          } else if (R.bool(!R.eq(c.f.strpos($.command, "usebagitm"), false, true))) {
            if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
              $.itemid = R.copy(c.f.substr($.command, 10));
              c.f.item_out($.itemid);
            } else {
              R.modify(R.slot($, "log"), ".", "<span class='red'>⟪000134⟫<br>");
            }
          } else if (R.bool(!R.eq(c.f.strpos($.command, "changewep"), false, true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.change_subwep();
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "quest")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
          if (R.bool(R.eq($.command, "quest_accept"))) {
            $.qid = R.copy((R.bool(($.questselect != null)) ? $.questselect : ""));
            $.accepted = R.copy(c.f.quest_accept_offer($.qid, R.slot($, "pdata")));
            $.mode = R.copy((R.bool($.accepted) ? "command" : "quest"));
          } else if (R.bool(R.eq($.command, "quest_reject"))) {
            c.f.quest_reject_offer(R.slot($, "pdata"), true);
            $.mode = "command";
          } else if (R.bool(R.eq($.command, "quest_cancel"))) {
            c.f.quest_reject_offer(R.slot($, "pdata"), false);
            $.mode = "command";
          } else {
            if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "pending")))) {
              $.mode = "command";
            }
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "special")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
          if (R.bool(R.eq(c.f.strpos($.command, "pose"), 0, true))) {
            $.cpose = R.copy(c.f.substr($.command, 4, 1));
            if (R.bool(c.f.in_array($.cpose, $.apose))) {
              $.pose = R.copy($.cpose);
              R.modify(R.slot($, "log"), ".", ("⟪000135⟫<span class=\"yellow\">" + R.str(R.at($.poseinfo, $.pose)) + "</span>⟪025703⟫<br> "));
              $.mode = "command";
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000136⟫</span><br> ");
              $.mode = "command";
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "tac"), 0, true))) {
            $.ctac = R.copy(c.f.substr($.command, 3, 1));
            if (R.bool(c.f.in_array($.ctac, $.atac))) {
              $.tactic = R.copy($.ctac);
              R.modify(R.slot($, "log"), ".", ("⟪000137⟫<span class=\"yellow\">" + R.str(R.at($.tacinfo, $.tactic)) + "</span>⟪025703⟫<br> "));
              $.mode = "command";
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000138⟫</span><br> ");
              $.mode = "command";
            }
          } else if (R.bool(R.eq(c.f.strpos($.command, "hor"), 0, true))) {
            $.chor = R.copy(c.f.substr($.command, 3, 1));
            if (R.bool((R.bool(c.f.ending_routes_enabled()) && R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ex_lock")))) || R.bool(!R.bool(c.f.severe_can_horizon($.pdata))))) || R.bool(R.eq(R.int($.chor), 2, true))))))) {
              R.modify(R.slot($, "log"), ".", "⟪000139⟫<br>");
            } else if (R.bool((R.lookup($.horizoninfo, $.chor) != null))) {
              $.horizon = R.copy($.chor);
              R.modify(R.slot($, "log"), ".", ("⟪000140⟫<span class=\"yellow\">" + R.str(R.at($.horizoninfo, $.chor)) + "</span>⟪025703⟫<br> "));
              c.f.lost_searchmemory("all", R.slot($, "pdata"));
              R.modify(R.slot($, "log"), ".", "<span id='HsUipfcGhU'></span>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000141⟫</span><br> ");
            }
            $.mode = "command";
          } else if (R.bool(R.eq(c.f.strpos($.command, "inf"), 0, true))) {
            $.infpos = R.copy(c.f.substr($.command, 3, 1));
            c.f.chginf($.infpos);
          } else if (R.bool(R.eq(c.f.strpos($.command, "chkp"), 0, true))) {
            $.itmn = R.copy(c.f.substr($.command, 4, 1));
            c.f.chkpoison($.itmn);
          } else if (R.bool(R.eq(c.f.strpos($.command, "shop"), 0, true))) {
            $.shop = R.copy(c.f.substr($.command, 4, 2));
            c.f.shoplist($.shop);
          } else if (R.bool(R.eq(c.f.strpos($.command, "clubsel"), 0, true))) {
            $.clubchosen = R.int(c.f.str_replace("clubsel", "", $.command));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
            $.retval = R.copy(c.f.selectclub($.clubchosen));
            if (R.bool(R.eq($.retval, 0))) {
              R.modify(R.slot($, "log"), ".", "⟪000142⟫<br>");
            } else if (R.bool(R.eq($.retval, 1))) {
              R.modify(R.slot($, "log"), ".", "⟪000143⟫<br>");
            } else if (R.bool(R.eq($.retval, 2))) {
              R.modify(R.slot($, "log"), ".", "⟪000144⟫<br>");
            } else {
              R.modify(R.slot($, "log"), ".", "⟪000145⟫<br>");
            }
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "senditem")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
          c.f.senditem();
        } else if ((!_jump && R.bool(R.eq($.mode, "combat")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/combat.func.php")), $, true, false);
          c.f.combat(1, $.command);
        } else if (["chase_flag"].includes(_jump) || (!_jump && R.bool(R.eq($.mode, "revcombat")))) {
          if (_jump === "chase_flag") _jump = null;
          if (!_jump) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
            if (R.bool(!R.bool(($.message != null)))) {
              $.message = "";
            }
            if (R.bool(R.eq($.command, "wc_hunt_act", true))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair_action.func.php")), $, true, false);
              c.f.wheelchair_battle_command(R.slot($, "pdata"));
            } else {
              c.f["revbattle\\revbattle_prepare"]($.command, $.message);
            }
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "rest")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          if (R.bool(R.eq($.command, "fishing"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
            c.f.start_fishing(R.slot($, "pdata"));
            if (R.bool(R.eq($.mode, "fishing"))) {

            }
          } else {
            c.f.rest($.command);
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "fishing")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
          c.f.fishing_command($.command, R.slot($, "pdata"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.rest($.command, R.slot($, "pdata"));
        } else if ((!_jump && R.bool(R.eq($.mode, "corpse")))) {
          if (R.bool((R.bool(R.eq($.command, "fireseed_recruit")) && R.bool(R.eq($.club, 22))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
            $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.bid) + "' AND hp=0")));
            if (R.bool((R.cmp($.db.num_rows($.result), 0) > 0))) {
              $.npc = R.copy($.db.fetch_array($.result));
              c.f.fireseedrecruit($.npc);
            }
            $.mode = "command";
          } else {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.getcorpse($.command);
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "team")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/team.func.php")), $, true, false);
          if (R.bool(R.eq($.command, "teammake"))) {
            c.f.teammake($.nteamID, $.nteamPass, R.int($.ticon));
          }
          if (R.bool(R.eq($.command, "teamjoin"))) {
            c.f.teamjoin($.nteamID, $.nteamPass);
          }
          if (R.bool(R.eq($.command, "teamquit"))) {
            c.f.teamquit($.nteamID, $.nteamPass);
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "shop")))) {
          if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.ending_routes_enabled()) && R.bool(R.eq($.pgroup, 3)))) && R.bool(c.f.in_array(R.int($.pls), R.list([120, 126]), true)))) || R.bool(c.f.in_array($.pls, $.shops)))) || R.bool(!R.bool(c.f.check_skill_unlock("c11_ebuy", $.pdata)))))) {
            if (R.bool(R.eq($.command, "shop"))) {
              $.mode = "sp_shop";
            } else {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
              c.f.itembuy($.command, $.shoptype, $.buynum);
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000146⟫</span><br />");
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "depot")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
          if (R.bool(c.f.in_array($.pls, $.depots))) {
            $.saveitem_list = R.copy(c.f.depot_getlist($.name, $.type));
            const _loop11Test = $.command;
            _loop11: switch (true) {
              case R.eq(_loop11Test, "sp_depot_save"): {
                $.mode = "sp_depot_save";
                break _loop11;
              }
              case R.eq(_loop11Test, "sp_depot_load"): {
                $.mode = "sp_depot_load";
                break _loop11;
              }
              case R.eq(_loop11Test, R.eq(c.f.strpos($.command, "saveitem"), 0, true)): {
                $.iid = R.copy(c.f.substr($.command, 9));
                c.f.depot_save($.iid);
                break _loop11;
              }
              case R.eq(_loop11Test, R.eq(c.f.strpos($.command, "loaditem"), 0, true)): {
                $.lid = R.copy(c.f.substr($.command, 9));
                c.f.depot_load($.lid);
                break _loop11;
              }
              default: {
                $.mode = "sp_depot";
              }
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪000147⟫</span><br />");
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "deathnote")))) {
          if (R.bool($.dnname)) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
            c.f.deathnote($.name, $.item, $.dnname, $.dndeath, $.dngender, $.dnicon);
          } else {
            R.modify(R.slot($, "log"), ".", "⟪000149⟫<br>⟪000148⟫<br>");
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "oneonone")))) {
          if (R.bool($.dnname)) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
            c.f.oneonone($.dnname, $.name);
          } else {
            R.modify(R.slot($, "log"), ".", "⟪000150⟫<br>");
            $.mode = "command";
          }
        } else if ((!_jump && R.bool(R.eq($.mode, "sp_skpts")))) {
          R.modify(R.slot($, "log"), ".", "⟪000151⟫<br>");
          $.mode = "command";
        } else if ((!_jump && R.bool(R.eq($.mode, "revskpts")))) {
          $.sk = R.copy(c.f.substr($.command, 9));
          if (R.bool((R.lookup($.cskills, $.sk) != null))) {
            if (R.bool(!R.eq(c.f.strpos($.command, "upgskill_"), false, true))) {
              if (R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "num_input") != null))) {
                $.nums = R.copy((R.bool(($[R.str((R.str($.command) + R.str("_nums")))] != null)) ? R.int($[R.str((R.str($.command) + R.str("_nums")))]) : 1));
                c.f.upgclbskills($.sk, $.nums);
              } else {
                c.f.upgclbskills($.sk);
              }
            } else if (R.bool(!R.eq(c.f.strpos($.command, "swtskill_"), false, true))) {
              if (R.bool((R.bool((R.bool(($[R.str((R.str($.sk) + R.str("upgpara")))] != null)) && R.bool((R.lookup(R.lookup($.cskills, $.sk, true), "choice") != null)))) && R.bool(c.f.in_array($[R.str((R.str($.sk) + R.str("upgpara")))], R.at(R.at($.cskills, $.sk), "choice")))))) {
                c.f.switchclbskills($.sk, $[R.str((R.str($.sk) + R.str("upgpara")))]);
              }
            } else if (R.bool(!R.eq(c.f.strpos($.command, "actskill_"), false, true))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
              if (R.bool((R.bool(R.eq($.sk, "c4_roar")) || R.bool(R.eq($.sk, "c4_sniper"))))) {
                c.f.skill_c4_unlock($.sk);
              } else if (R.bool((R.bool(R.eq($.sk, "c24_reforge")) || R.bool(R.eq($.sk, "c24_allin"))))) {
                c.f.club24_skill($.sk, R.slot($, "pdata"), (R.bool(($.c24_reforge_target != null)) ? $.c24_reforge_target : ""));
                $.opendialog = "skillpage";
              } else if (R.bool(R.eq($.sk, "c11_merc"))) {
                if (R.bool((R.bool((R.bool(($[R.str((R.str($.sk) + R.str("mkey")))] != null)) && R.bool(($[R.str((R.str($.sk) + R.str("fire")))] != null)))) && R.bool(R.eq($[R.str((R.str($.sk) + R.str("fire")))], $[R.str((R.str($.sk) + R.str("mkey")))]))))) {
                  c.f.skill_merc_fire($.sk, $[R.str((R.str($.sk) + R.str("mkey")))]);
                } else if (R.bool((R.bool(($[R.str((R.str($.sk) + R.str("mkey")))] != null)) && R.bool(($[R.str((R.str($.sk) + R.str("chase")))] != null))))) {
                  c.f.skill_merc_chase($.sk, $[R.str((R.str($.sk) + R.str("mkey")))]);
                } else if (R.bool((R.bool(($[R.str((R.str($.sk) + R.str("mkey")))] != null)) && R.bool(($[R.str((R.str((R.str($.sk) + R.str($[R.str((R.str($.sk) + R.str("mkey")))]))) + R.str("moveto")))] != null))))) {
                  c.f.skill_merc_move($.sk, $[R.str((R.str($.sk) + R.str("mkey")))], $[R.str((R.str((R.str($.sk) + R.str($[R.str((R.str($.sk) + R.str("mkey")))]))) + R.str("moveto")))]);
                }
              }
            }
          }
          $.mode = "command";
        } else if ((!_jump && R.bool(R.eq($.mode, "sp_pbomb")))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
          if (R.bool(R.eq($.command, "YES"))) {
            c.f.press_bomb();
          }
          $.mode = "command";
        } else {
          if (_jump === "command_end_flag") _jump = null;
          if (!_jump) {
            $.mode = "command";
          }
        }
        if (!_jump) {
          if (!$.isLaikaChoice && R.bool((R.bool(R.eq($.action, "pacorpse")) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
            $.cid = R.copy($.bid);
            if (R.bool($.cid)) {
              $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.cid) + "' AND hp=0")));
              if (R.bool((R.cmp($.db.num_rows($.result), 0) > 0))) {
                $.edata = R.copy($.db.fetch_array($.result));
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
                c.f.findcorpse(R.slot($, "edata"));
              }
            }
          }
        }
        if (_jump === "wheelchair_command_finished") _jump = null;
        if (!_jump) {
          if (R.bool((R.bool($.coldtimeon) && R.bool(($.cmdcdtime != null))))) {
            $.nowmtime = R.copy(c.f.floor((R.num(c.f.getmicrotime()) * R.num(1000))));
            $.cdsec = R.copy(c.f.floor(R.arithmetic($.nowmtime, "/", 1000)));
            $.cdmsec = R.copy(c.f.fmod($.nowmtime, 1000));
            $.cdtime = R.copy($.cmdcdtime);
            $.rmcdtime = R.copy($.cmdcdtime);
          }
          if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itembag.func.php")), $, true, false);
            $.itemlist = R.copy(c.f.item_arr());
          }
          $.endtime = R.copy($.now);
          R.increment(R.slot($, "cmdnum"), 1, true);
        }
      }
      if (_jump === "ruleset_command_finished") _jump = null;
      if (!_jump) {
        $.bgm_player = R.copy(c.f.init_bgm());
        if (R.bool(!R.eq($.bgm_player, null, true))) {
          R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "ingamebgm").value = R.copy($.bgm_player);
        }
        if (R.bool(c.f.function_exists("ruleset_command_end_hook"))) {
          c.f.ruleset_command_end_hook(R.slot($, "pdata"), (R.bool(($.command != null)) ? $.command : ""));
        }
        if ($.isLaikaChoice) resumeAfterChoice(c,$);
        $.just_made_choice = (R.bool((R.bool(R.eq(c.f.strpos($.command, "dialogue_choice"), 0, true)) && R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))) && R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))));
        if (R.bool((R.bool(!R.bool($.just_made_choice)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))))) {
          $.opendialog = "dialogue";
          $.dialogue_id = R.copy(R.at($.clbpara, "dialogue"));
        }
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "notice").value = R.copy(c.f.ob_get_contents());
        if (R.bool((R.bool((R.bool((R.bool($.coldtimeon) && R.bool($.showcoldtimer))) && R.bool($.rmcdtime))) || R.bool(($.dizzy_times != null))))) {
          R.child(R.slot($, "gamedata"), "timer").value = R.copy((R.bool(($.dizzy_times != null)) ? $.dizzy_times : $.rmcdtime));
        }
        if (R.bool((R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool($.coldtimeon))) && R.bool($.showcoldtimer))) && R.bool($.rmcdtime)))) {
          R.modify(R.slot($, "log"), ".", "⟪000152⟫<span id=\"timer\" class=\"yellow\">0.0</span>⟪000091⟫<br>");
        }
        c.f.wheelchair_review_after(R.slot($, "pdata"), $.wheelchair_before, $.wheelchair_original_command);
        if (R.bool(R.eq($.pid, $.title_body))) {
          c.f.title_reward_half_hp(R.slot($, "pdata"), $.title_hp_before);
        }
        c.f.title_search_sync(R.slot($, "pdata"));
        if (R.bool((R.bool((R.bool((R.lookup($.clbpara, "tr_92") != null)) && R.bool(c.f.is_array(R.at($.clbpara, "tr_92"))))) && R.bool((R.bool(!R.eq(R.at(R.at($.clbpara, "tr_92"), "pls"), $.pls)) || R.bool(!R.eq(R.at(R.at($.clbpara, "tr_92"), "pgroup"), $.pgroup))))))) {
          R.remove($.clbpara, "tr_92");
        }
        if (!R.bool($.pdata.itm0) || !R.bool($.pdata.itms0)) R.remove($.clbpara,"raid_ground_find");
        c.f.race_ai_sync_master(R.slot($, "pdata"));
        c.f.player_save($.pdata);
      }
    }
    if (!_jump) {
      if (R.bool(c.f.function_exists("ruleset_command_post_save_hook"))) {
        c.f.ruleset_command_post_save_hook(R.slot($, "pdata"), (R.bool(($.command != null)) ? $.command : ""));
      }
      if (R.bool(c.f.race_ai_reconnect(R.slot($, "pdata")))) {
        R.extract($, $.pdata, c.constant("EXTR_REFS"));
        $.mode = "command";
        $.cmd = "";
        R.modify(R.slot($, "log"), ".", "⟪000153⟫<br>");
        c.f.init_playerdata();
      }
      c.f.init_profile();
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        $.dtime = R.copy(c.f.date("⟪000154⟫", $.endtime));
        $.kname = "";
        if (R.bool($.bid)) {
          $.result = R.copy($.db.query(("SELECT name FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.bid) + "'")));
          if (R.bool($.db.num_rows($.result))) {
            $.kname = R.copy($.db.result($.result, 0));
          }
        }
        c.f.ob_clean();
        c.include(c.f.template("death"), $, false, false);
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = R.copy(c.f.ob_get_contents());
        $.mode = "death";
      } else if (R.bool($.cmd)) {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = R.copy($.cmd);
      } else if (R.bool($.itms0)) {
        c.f.ob_clean();
        c.include(c.f.template("itemfind"), $, false, false);
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = R.copy(c.f.ob_get_contents());
      } else if (R.bool((R.bool((R.bool(R.eq($.state, 1)) || R.bool(R.eq($.state, 2)))) || R.bool(R.eq($.state, 3))))) {
        c.f.ob_clean();
        if (R.bool(R.eq($.mode, "fishing"))) {
          $.fishing_count = R.copy(c.f.count(R.at(R.at($.clbpara, "fishing"), "caught_items")));
          c.include(c.f.template("fishing"), $, false, false);
        } else {
          c.include(c.f.template("rest"), $, false, false);
        }
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = R.copy(c.f.ob_get_contents());
      } else if (R.bool(!R.bool($.cmd))) {
        c.f.ob_clean();
        if (R.bool((R.bool(R.eq($.mode, "songlist", true)) || R.bool((R.bool((R.bool(c.f.is_string($.mode)) && R.bool(c.f.preg_match("/^[A-Za-z0-9_-]+$/", $.mode)))) && R.bool(c.f.file_exists((R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str(c.constant("TPLDIR")))) + R.str("/"))) + R.str($.mode))) + R.str(".htm"))))))))) {
          c.include(c.f.template($.mode), $, false, false);
        } else {
          c.include(c.f.template("command"), $, false, false);
        }
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = R.copy(c.f.ob_get_contents());
      } else {
        R.modify(R.slot($, "log"), ".", "⟪000155⟫<br>");
      }
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd").value = (R.str(c.f.wheelchair_panel($.pdata)) + R.str((R.lookup(R.lookup($.gamedata, "innerHTML", true), "cmd", true) ?? "")));
      R.child(R.slot($, "gamedata"), "assist").value = R.dict([
        "power", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? c.f.wheelchair_power($.pdata) : null)),
        "fullPower", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? c.f.wheelchair_power($.pdata, true) : null)),
        "enemyPower", R.copy((R.bool(c.f.wheelchair_has($.pdata, "wc_appraise")) ? ($.wheelchair_enemy ?? null) : null)),
        "penaltyDivisor", R.arithmetic(1, "<<", c.f.wheelchair_penalty_count($.pdata)),
        "target", R.copy((R.lookup(R.lookup($.clbpara, "wheelchair", true), "target", true) ?? "")),
        "review", R.copy((R.lookup(R.lookup($.clbpara, "wheelchair", true), "review", true) ?? R.record()))
      ]);
      if (R.bool((R.bool((R.bool(($.dialogue_id != null)) && R.bool((R.lookup(R.lookup($.gamedata, "innerHTML", true), "cmd") != null)))) && R.bool(R.eq(c.f.strpos(R.at(R.at($.gamedata, "innerHTML"), "cmd"), "id=\"dialogue\""), false, true))))) {
        c.f.ob_clean();
        c.include(c.f.template("dialogue"), $, false, false);
        R.modify(R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "cmd"), ".", c.f.ob_get_contents());
      }
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "dialogue-container").value = "";
      if (R.bool(($.opendialog != null))) {
        R.modify(R.slot($, "log"), ".", ("<span style=\"display:none\" id=\"open-dialog\">" + R.str($.opendialog) + "</span>"));
      }
      if (R.bool(($.url != null))) {
        R.child(R.slot($, "gamedata"), "url").value = R.copy($.url);
      }
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "pls").value = R.copy((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))) ? R.at(R.at($.hplsinfo, $.pgroup), $.pls) : R.at($.plsinfo, $.pls)));
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "anum").value = R.copy($.alivenum);
      if (R.bool(R.eq(($.TPLDIR_OVERRIDE ?? ""), "./templates/nouveau", true))) {
        $.nv_group = R.copy((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))) ? R.int($.pgroup) : 0));
        R.child(R.slot($, "gamedata"), "mapGroup").value = R.copy($.nv_group);
        R.child(R.slot($, "gamedata"), "mapPlaces").value = R.copy((R.bool($.nv_group) ? R.at($.hplsinfo, $.nv_group) : $.plsinfo));
        R.child(R.slot($, "gamedata"), "dangerAreas").value = R.copy((R.bool($.nv_group) ? R.record() : c.f.array_slice($.arealist, 0, R.add($.areanum, 1))));
        R.child(R.slot($, "gamedata"), "warnAreas").value = R.copy((R.bool($.nv_group) ? R.record() : c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd)));
      }
      R.child(R.slot($, "gamedata"), "locationId").value = R.int($.pls);
      R.child(R.slot($, "gamedata"), "locationScene").value = R.copy(c.f.location_scene($.pdata));
      R.child(R.slot($, "gamedata"), "weatherId").value = R.int($.weather);
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "weather-name").value = R.copy((R.lookup($.wthinfo, $.weather, true) ?? ""));
      c.f.ob_clean();
      (R.bool($.main) ? c.include(c.f.template($.main), $, false, false) : c.include(c.f.template("profile"), $, false, false));
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "main").value = R.copy(c.f.ob_get_contents());
      if (R.bool((R.bool((R.bool((R.bool($.dialogue_skipped) && R.bool(!R.bool(R.lookup($.clbpara, "dialogue"))))) && R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))))) && R.bool(!R.bool(($.opendialog != null)))))) {
        R.remove(R.at($.gamedata, "innerHTML"), "cmd");
        R.remove(R.at($.gamedata, "innerHTML"), "main");
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "dialogue").value = "";
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<!-- DEBUG: ⟪000156⟫ log ⟪000157⟫: ") + R.str(c.f.strlen($.log)))) + R.str(" -->")));
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "log").value = R.copy($.log);
      if (R.bool(($.error != null))) {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "error").value = R.copy($.error);
      }
      R.child(R.slot($, "gamedata"), "clbpara").value = R.copy($.clbpara);
      if (R.bool((R.bool(R.eq($.club, 22)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
        R.child(R.child(R.slot($, "gamedata"), "clbpara"), "fireseed_enhance_items").value = R.copy(c.f.club22_enhance_items($.pdata));
      }
      R.child(R.child(R.slot($, "gamedata"), "clbpara"), "jiaotou_targets").value = R.copy(c.f.ending_routes_jiaotou_tracking());
      if (R.bool((R.bool(c.f.ending_routes_enabled()) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "sendo"))))))) {
        c.f.sendo_sync_hubs($.pdata);
        R.child(R.child(R.slot($, "gamedata"), "clbpara"), "sendo_tasks").value = R.copy(c.f.sendo_tracking($.pdata));
      }
      R.child(R.child(R.slot($, "gamedata"), "display"), "c25-tab-button").value = R.copy((R.bool(R.eq($.club, 25)) ? "" : "none"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
      R.child(R.child(R.slot($, "gamedata"), "display"), "sis-tab-button").value = R.copy((R.bool(c.f.song_sis_panel_visible($.pdata)) ? "inline-block" : "none"));
      if (R.bool(R.eq($.club, 25))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
        $.c25_rows = R.copy(c.f.club25_board($.pdata));
        c.f.ob_clean();
        c.include(c.f.template("club25_panel"), $, false, false);
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "c25-board").value = R.copy(c.f.ob_get_contents());
      }
      if (R.bool(c.f.flash_jojo_skill_active($.pdata))) {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "flash-companion").value = R.copy(c.f.flash_bigroom_companion($.pdata));
      } else if (R.bool(c.f.build_companion_skill_active($.pdata))) {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "flash-companion").value = R.copy(c.f.build_bigroom_companion($.pdata));
      }
      R.child(R.child(R.slot($, "gamedata"), "value"), "teamID").value = R.copy($.teamID);
      if (R.bool($.teamID)) {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "chattype").value = ("<select name=\"chattype\" value=\"2\"><option value=\"0\" selected>" + R.str(R.at($.chatinfo, 0)) + "<option value=\"1\" >" + R.str(R.at($.chatinfo, 1)) + "</select>");
      } else {
        R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "chattype").value = ("<select name=\"chattype\" value=\"2\"><option value=\"0\" selected>" + R.str(R.at($.chatinfo, 0)) + "</select>");
      }
      c.f.ob_clean();
      updatePlayDraft(c,$);
  $.jgamedata = R.copy(c.f.compatible_json_encode($.gamedata));
      if (R.bool((R.bool((R.bool(R.eq($.jgamedata, false, true)) || R.bool(R.eq($.jgamedata, null, true)))) || R.bool(R.eq($.jgamedata, "", true))))) {
        $.jgamedata = "{\"url\":\"game.php\"}";
      }
      if (R.bool((R.lookup(c.globals._GET, "is_new") != null))) {
        c.include("./api.php", $, false, false);
      } else {
        c.emit($.jgamedata);
      }
      c.f.ob_end_flush();
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
