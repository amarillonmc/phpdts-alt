import {asActor,duelOpening,target,defeated,duelDamage,possessive} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
const paint=v=>'<span class="yellow">'+R.str(v)+'</span>'
import {offerPlacement} from "../../../engine/placement.mjs"
import {anotherPack} from "../../../engine/backpack.mjs"
// BUFFALO · include/game/itemmain.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("calc_real_trap_obbs", function rule_calc_real_trap_obbs(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","trpnum"]);
    try {
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "trap_min_obbs"), R.slot(c.globals, "trap_min_obbs"));
      $.real_trap_obbs = R.copy($.trap_min_obbs);
      R.modify(R.slot($, "real_trap_obbs"), "+", R.arithmetic($.trpnum, "/", 4));
      $.real_trap_obbs = R.copy((R.bool((R.cmp($.gamestate, 50) >= 0)) ? R.add($.real_trap_obbs, R.arithmetic(R.at($.pa, "rp"), "/", 30)) : R.add($.real_trap_obbs, R.arithmetic(R.at($.pa, "rp"), "/", 177))));
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        R.modify(R.slot($, "real_trap_obbs"), "+", 3);
      }
      if (R.bool(R.eq(R.at($.pa, "pose"), 3))) {
        R.modify(R.slot($, "real_trap_obbs"), "+", 1);
      }
      if (R.bool(R.eq(R.at($.pa, "pose"), 1))) {
        R.modify(R.slot($, "real_trap_obbs"), "+", 3);
      }
      if (R.bool(R.eq(R.at($.pa, "pls"), 0))) {
        R.modify(R.slot($, "real_trap_obbs"), "+", 15);
      }
      if (R.bool(R.eq(R.at($.pa, "club"), 6))) {
        R.modify(R.slot($, "real_trap_obbs"), "*", 0.85);
      }
      if (R.bool((R.bool(c.f.function_exists("elevator_curse_level")) && R.bool((R.cmp(c.f.elevator_curse_level($.pa, "903"), 1) >= 0))))) {
        R.modify(R.slot($, "real_trap_obbs"), "*", 1.2);
      }
      return $.real_trap_obbs;
      return null;
    } finally { R.release($); }
  });
  c.declare("calc_trap_escape_rate", function rule_calc_trap_escape_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","playerflag","selflag"], [0]);
    if (_args.length <= 1) $.playerflag = 0;
    if (_args.length <= 2) $.selflag = 0;
    try {
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOc"))) {
        return (-R.num(1));
      }
      $.max_escrate = 90;
      $.escrate = R.add(8, R.arithmetic(R.at($.pa, "lvl"), "/", 3));
      if (R.bool(R.eq(R.at($.pa, "club"), 6))) {
        R.modify(R.slot($, "escrate"), "*", 1.1);
      }
      if (R.bool(R.eq(R.at($.pa, "tactic"), 4))) {
        R.modify(R.slot($, "escrate"), "*", 1.2);
      }
      if (R.bool($.selflag)) {
        R.modify(R.slot($, "escrate"), "*", 1.5);
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
      if (R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) {
        R.child(R.slot($, "pa"), "ex_keys").value = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "pa")), c.f["revattr\\get_wep_ex_array"](R.slot($, "pa"))));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) && R.bool(c.f.in_array("M", R.at($.pa, "ex_keys")))))) {
        R.child(R.slot($, "pa"), "minedetect").value = 1;
        R.modify(R.slot($, "escrate"), "*", (R.bool(R.eq(R.at($.pa, "club"), 7)) ? 1.45 : 1.35));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(!R.bool(c.f.check_skill_unlock("c5_caution", $.pa)))))) {
        $.sk_lvl = R.copy(c.f.get_skilllvl("c5_caution", $.pa));
        R.modify(R.slot($, "escrate"), "*", R.add(1, R.arithmetic(c.f.get_skillvars("c5_caution", "evgain", $.sk_lvl), "/", 100)));
      }
      if (R.bool(c.f.fcg_attuned($.pa, "Y"))) {
        R.modify(R.slot($, "escrate"), "+", 15);
      }
      if (R.bool(c.f.talent_enabled())) {
        R.modify(R.slot($, "escrate"), "+", R.int((R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "talent_bonus", true), "trap_detect", true) ?? 0)));
      }
      return c.f.min($.escrate, $.max_escrate);
      return null;
    } finally { R.release($); }
  });
  c.declare("calc_trap_damage", function rule_calc_trap_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","playerflag","selflag"], [0]);
    if (_args.length <= 1) $.pd = null;
    if (_args.length <= 2) $.playerflag = 0;
    if (_args.length <= 3) $.selflag = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOc"))) {
        $.damage = R.copy(R.at($.pa, "hp"));
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOe"))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪022617⟫<br>⟪022618⟫<br>\n\t\t⟪022619⟫<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_battle.func.php")), $, true, true);
        R.child(R.slot($, "pa"), "inf").value = R.copy((R.bool((R.bool(R.eq(c.f.strpos(R.at($.pa, "inf"), "h"), false, true)) && R.bool(c.f.title_helmet_block(R.slot($, "pa"))))) ? "bafpuie" : "hbafpuie"));
        $.damage = 300;
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOd"))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪022620⟫<br>\n\t\t<br><span class=\"minirainbow\">⟪022621⟫</span><br>");
        R.child(R.child(R.slot($, "pa"), "clbpara"), "event_bgmbook").value = R.list(["notYMCA"]);
        $.damage = R.copy(R.at($.pa, "hp"));
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TO8"))) {
        $.damage = R.arithmetic(R.at($.pa, "hp"), "/", 8);
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOt"))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪022622⟫<br>\n\t\t<span class=\"yellow\">⟪022623⟫</span><br>");
        $.damage = R.copy(R.at($.pa, "itme0"));
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.pa, "itmk0"), "TOr"))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪022624⟫<br>\n\t\t<span class=\"yellow\">⟪022625⟫</span><br>");
        $.damage = R.copy(c.f.diceroll(R.at($.pa, "mhp")));
        return $.damage;
      }
      $.damage = R.copy(c.f.round(R.add(c.f.rand(0, R.arithmetic(R.at($.pa, "itme0"), "/", 2)), R.arithmetic(R.at($.pa, "itme0"), "/", 2))));
      $.trappara = R.copy(c.f.get_itmpara((R.lookup($.pa, "itmpara0", true) ?? "")));
      if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("severe_enabled")) && R.bool(c.f.severe_enabled()))) && R.bool(!R.bool(!R.bool(R.lookup($.trappara, "phosphorus")))))) && R.bool(!R.eq(c.f.strpos((R.lookup($.pa, "inf", true) ?? ""), "u"), false, true))))) {
        $.damage = R.int(c.f.ceil((R.num($.damage) * R.num(1.5))));
      }
      if (R.bool((R.bool(c.f.in_array(R.at($.pa, "itmk0"), R.list(["TO", "TN"]))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.trappara, "c25_mine", true), "bonus"))))))) {
        R.modify(R.slot($, "damage"), "+", c.f.max(0, R.int(R.at(R.at($.trappara, "c25_mine"), "bonus"))));
      }
      $.damage = R.copy((R.bool(R.eq(R.at($.pa, "tactic"), 2)) ? c.f.round((R.num($.damage) * R.num(0.75))) : $.damage));
      if (R.bool(!R.bool(c.f.check_skill_unlock("c13_master", $.pa)))) {
        R.child(R.slot($, "pa"), "skilllog").value = "⟪022626⟫<br>";
        $.damage_p = R.copy(c.f.get_skillvars("c13_master", "trapdmgloss"));
        R.modify(R.child(R.slot($,"pa"),"skilllog"),".",event("mineMaster",{item:'<span class="yellow">'+R.str(R.at($.pa,"itm0"))+'</span>'}));
        $.damage = R.copy(c.f.round((R.num($.damage) * R.num((R.num(1) - R.num(R.arithmetic($.damage_p, "/", 100)))))));
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_trap_def_event", function rule_check_trap_def_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","damage","playerflag","selflag"], [0]);
    if (_args.length <= 2) $.playerflag = 0;
    if (_args.length <= 3) $.selflag = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(R.eq(R.at($.pa, "itmk0"), "TOc")) || R.bool(R.eq(R.at($.pa, "itmk0"), "TO8")))) || R.bool(R.eq(R.at($.pa, "itmk0"), "TOd"))))) {
        return $.damage;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
      if (R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) {
        R.child(R.slot($, "pa"), "ex_keys").value = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "pa")), c.f["revattr\\get_wep_ex_array"](R.slot($, "pa"))));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) && R.bool(c.f.in_array("m", R.at($.pa, "ex_keys")))))) {
        R.child(R.slot($, "pa"), "minedetect").value = 1;
        $.def_obbs = R.copy((R.bool(R.eq(R.at($.pa, "club"), 7)) ? 60 : 40));
        $.dice = R.copy(c.f.diceroll(99));
        if (R.bool((R.cmp($.dice, $.def_obbs) < 0))) {
          $.damage = 0;
        }
      }
      if (R.bool((R.bool($.damage) && R.bool(!R.bool(c.f.check_skill_unlock("buff_godbless", $.pa)))))) {
        $.damage = 0;
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022629⟫</span><br>");
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("calc_trap_reuse_rate", function rule_calc_trap_reuse_rate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","playerflag","selflag"]);
    if (_args.length <= 1) $.playerflag = 0;
    if (_args.length <= 2) $.selflag = 0;
    $.fdrate = R.add(5, R.arithmetic(R.at($.pa, "lvl"), "/", 3));
    if (R.bool(R.eq(R.at($.pa, "club"), 5))) {
      R.modify(R.slot($, "fdrate"), "+", 35);
    }
    if (R.bool($.selflag)) {
      R.modify(R.slot($, "fdrate"), "+", 50);
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(!R.bool(c.f.check_skill_unlock("c5_caution", $.pa)))))) {
      $.sk_lvl = R.copy(c.f.get_skilllvl("c5_caution", $.pa));
      R.modify(R.slot($, "fdrate"), "+", c.f.get_skillvars("c5_caution", "reugain", $.sk_lvl));
    }
    return $.fdrate;
    return null;
  });
  c.declare("trap", function rule_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.playerflag = R.copy((R.bool($.itmsk0) ? true : false));
      $.selflag = R.copy((R.bool(R.eq($.itmsk0, $.pid)) ? true : false));
      $.dice = R.copy(c.f.diceroll(99));
      if (R.bool((R.bool($.playerflag) && R.bool(!R.bool($.selflag))))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.itmsk0) + "'")));
        $.wdata = R.copy($.db.fetch_array($.result));
        if (R.bool(!R.bool(!R.bool($.wdata)))) {
          $.trname = R.copy(R.at($.wdata, "name"));
          $.trtype = R.copy(R.at($.wdata, "type"));
          $.trperfix = (R.str((R.str("<span class=\"yellow\">") + R.str($.trname))) + R.str("</span>⟪022630⟫"));
        } else {
          $.trname = R.copy(($.trtype = R.copy(($.trperfix = ""))));
        }
      } else if (R.bool($.selflag)) {
        $.trname = R.copy($.name);
        $.trtype = 0;
        $.trperfix = "⟪022631⟫";
      } else {
        $.trname = R.copy(($.trtype = R.copy(($.trperfix = ""))));
      }
      $.escrate = R.copy(c.f.calc_trap_escape_rate(R.slot($, "data"), $.playerflag, $.selflag));
      if (R.bool((R.cmp($.dice, $.escrate) >= 0))) {
        $.bid = R.copy($.itmsk0);
        c.f.ai93_trigger(3, $.data);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))) && R.bool(c.f.in_array("fireseed4", R.at(R.at($.data, "clbpara"), "skill")))))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mineProtected",{name:$.name}))+'</span>'+"<br>");
          $.damage = 0;
        } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_perfectspy", R.at(R.at($.data, "clbpara"), "skill")))))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mineSpy",{name:$.name}))+'</span>'+"<br>");
          $.damage = 0;
        } else {
          $.damage = R.copy(c.f.calc_trap_damage(R.slot($, "data"), null, $.playerflag, $.selflag));
          $.damage = R.copy(c.f.check_trap_def_event(R.slot($, "data"), $.damage, $.playerflag, $.selflag));
        }
        if (R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))) {
          $.ruleset_damage = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "data"), "trap", $.damage));
          if (R.bool(!R.eq($.ruleset_damage, null, true))) {
            $.damage = R.copy(c.f.max(0, c.f.intval($.ruleset_damage)));
          }
        }
        if (R.bool(R.eq(R.int($.club), 25, true))) {
          $.damage = R.copy(c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at(c.f.club25_config(), "hazard_percent"))), "/", 100)));
        }
        if (R.bool(c.f.function_exists("severe_negative_damage"))) {
          $.damage = R.copy(c.f.severe_negative_damage(R.slot($, "data"), $.damage));
        }
        if (R.bool(c.f.function_exists("build_trap_defuse"))) {
          $.damage = R.copy(c.f.build_trap_defuse(R.slot($, "data"), $.damage));
        }
        if (R.bool($.damage)) {
          $.tmp_club = R.copy($.club);
          R.modify(R.slot($, "hp"), "-", $.damage);
          $.trapkill = false;
          if (R.bool(!R.bool(!R.bool($.wdata)))) {
            c.f.club25_effect_reward(R.slot($, "data"), R.int($.itmsk0), "trap", $.damage, false, $.itm0, R.slot($, "wdata"));
          }
          if (R.bool($.playerflag)) {
            c.f.addnews($.now, "trap", $.name, $.trname, $.itm0, $.nick);
          }
          R.modify(R.slot($,"log"),".",(R.bool($.selflag)?event("trapOwn",{mine:'<span class="yellow">'+R.str($.itm0)+'</span>'}):R.bool($.trname)?event("trapHost",{owner:'<span class="yellow">'+R.str($.trname)+'</span>',mine:'<span class="yellow">'+R.str($.itm0)+'</span>'}):event("trapOther",{mine:'<span class="yellow">'+R.str($.itm0)+'</span>'}))+"<br>");
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, "skilllog"))))) {
            R.modify(R.slot($, "log"), ".", R.at($.data, "skilllog"));
          }
          R.modify(R.slot($,"log"),".",event("mineHurt",{damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
          $.trappara = R.copy(c.f.get_itmpara($.itmpara0));
          c.f.vanity_broadcast_sponsor($.itm0, $.trappara, $.trname, true);
          if (R.bool((R.bool((R.bool(c.f.function_exists("severe_enabled")) && R.bool(c.f.severe_enabled()))) && R.bool(!R.bool(!R.bool(R.lookup($.trappara, "phosphorus"))))))) {
            R.child(R.slot($, "clbpara"), "phosphorus_burn").value = R.copy(c.f.min(5, R.add((R.lookup($.clbpara, "phosphorus_burn", true) ?? 0), 1)));
            R.child(R.slot($, "clbpara"), "searing_until").value = R.add($.now, 120);
          }
          if (R.bool((R.bool((R.lookup($.trappara, "ai93_inf") != null)) && R.bool(c.f.in_array(R.at($.trappara, "ai93_inf"), R.list(["b", "h", "a", "f", "i", "u", "e", "p", "w"])))))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
            if (R.bool(c.f["revattr\\get_inf_rev"](R.slot($, "data"), R.at($.trappara, "ai93_inf")))) {
              if (R.bool((R.bool(R.eq(R.at($.trappara, "ai93_inf"), "p", true)) && R.bool($.itmsk0)))) {
                R.child(R.child(R.slot($, "data"), "clbpara"), "c25_poison_owner").value = R.int($.itmsk0);
              }
              R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mineStatus",{status:R.at($.exdmginf,R.at($.trappara,"ai93_inf"))}))+'</span>'+"<br>");
            }
          }
          $.rp_up = R.arithmetic((R.num((-R.num(1))) * R.num($.rp)), "/", 2);
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          if (R.bool($.rp_up)) {
            c.f.rpup_rev(R.slot($, "data"), $.rp_up);
          }
          if (R.bool((R.cmp($.hp, 0) <= 0))) {
            if (R.bool(!R.bool(!R.bool($.wdata)))) {
              R.child(R.slot($, "wdata"), "wep_name").value = R.copy($.itm0);
              $.last = R.copy(c.f.pre_kill_events(R.slot($, "wdata"), R.slot($, "data"), 0, "trap"));
              $.revival_flag = R.copy(c.f.revive_process(R.slot($, "wdata"), R.slot($, "data"), 0));
              if (R.bool(!R.bool($.revival_flag))) {
                c.f.final_kill_events(R.slot($, "wdata"), R.slot($, "data"), 0, $.last);
              }
              c.f.player_save($.wdata);
            } else {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
              $.killmsg = R.copy(c.f.death("trap", $.trname, $.trtype, $.itm0, R.slot($, "data")));
              R.modify(R.slot($,"log"),".",(R.bool($.selflag)?event("trapKilledSelf"):R.bool($.trname)?event("trapKilledBy",{owner:'<span class="yellow">'+R.str($.trname)+'</span>'}):event("trapKilledWild")));
              if (R.bool((R.bool($.killmsg) && R.bool(!R.bool($.selflag))))) {
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mineLastWord",{name:$.trname,words:$.killmsg}))+'</span>'+"<br>");
              }
              if (R.bool(R.eq($.tmp_club, 99))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022637⟫</span><br>");
              }
            }
            $.trapkill = true;
          } else {
            if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock("c6_godbless", $.data))) && R.bool(c.f.check_skill_unlock("buff_godbless", $.data))))) {
              $.actmhp = R.copy(c.f.get_skillvars("c6_godbless", "actmhp"));
              if (R.bool((R.cmp($.damage, (R.num(R.at($.data, "mhp")) * R.num(R.arithmetic($.actmhp, "/", 100)))) >= 0))) {
                c.f.getclubskill("buff_godbless", R.child(R.slot($, "data"), "clbpara"));
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022638⟫</span><br>");
              }
            }
          }
          if (R.bool((R.bool((R.bool($.playerflag) && R.bool(!R.bool($.selflag)))) && R.bool($.trapkill)))) {
            $.w_log = '<span class="red">'+R.str(event("trapPrivateKill",{victim:$.name,mine:$.itm0}))+'</span>';
            if (R.bool(R.eq($.tmp_club, 99))) {
              R.modify(R.slot($,"w_log"),".",'<span class="lime">'+R.str(event("trapPrivateBomb",{victim:$.name}))+'</span>');
            }
            R.modify(R.slot($, "w_log"), ".", "<br>");
            c.f.logsave($.itmsk0, $.now, $.w_log, "b");
          } else if (R.bool((R.bool($.playerflag) && R.bool(!R.bool($.selflag))))) {
            $.w_log = '<span class="yellow">'+R.str(event("trapPrivateHit",{victim:$.name,mine:$.itm0}))+'</span>'+"<br>";
            c.f.logsave($.itmsk0, $.now, $.w_log, "b");
          }
          if (R.bool((R.bool(!R.bool(!R.bool($.wdata))) && R.bool(!R.bool($.trapkill))))) {
            c.f.player_save($.wdata);
          }
        } else {
          if (R.bool($.playerflag)) {
            c.f.addnews($.now, "trapdef", $.name, $.trname, $.itm0, $.nick);
            if (R.bool(!R.bool($.selflag))) {
              $.w_log = '<span class="yellow">'+R.str(event("trapPrivateSafe",{victim:$.name,mine:$.itm0}))+'</span>'+"<br>";
              c.f.logsave($.itmsk0, $.now, $.w_log, "b");
            }
          }
          R.modify(R.slot($,"log"),".",(R.bool($.selflag)?event("trapOwn",{mine:'<span class="yellow">'+R.str($.itm0)+'</span>'}):R.bool($.trname)?event("trapHost",{owner:'<span class="yellow">'+R.str($.trname)+'</span>',mine:'<span class="yellow">'+R.str($.itm0)+'</span>'}):event("trapOther",{mine:'<span class="yellow">'+R.str($.itm0)+'</span>'})));
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, "minedetect"))))) {
            R.remove($.data, "minedetect");
            R.modify(R.slot($, "log"), ".", "<br>⟪022644⟫<span class=\"yellow\">⟪022645⟫</span><br>");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪022646⟫<br>");
          }
        }
        $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
        $.itme0 = R.copy(($.itms0 = 0));
        return null;
      } else {
        if (R.bool((R.bool($.playerflag) && R.bool(!R.bool($.selflag))))) {
          c.f.addnews($.now, "trapmiss", $.name, $.trname, $.itm0, $.nick);
          $.w_log = '<span class="yellow">'+R.str(event("trapPrivateMiss",{victim:$.name,mine:$.itm0}))+'</span>'+"<br>";
          c.f.logsave($.itmsk0, $.now, $.w_log, "b");
        }
        $.fdrate = R.copy(c.f.calc_trap_reuse_rate($.data, $.playerflag, $.selflag));
        if (R.bool((R.cmp($.dice, $.fdrate) < 0))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.data, "minedetect"))))) {
            R.remove($.data, "minedetect");
            R.modify(R.slot($,"log"),".",event("mineSafe",{trap:event(R.bool($.selflag)?"mineYour":R.bool($.trname)?"mineWhose":"mineLoose",{name:'<span class="yellow">'+R.str($.trname)+'</span>',item:'<span class="yellow">'+R.str($.itm0)+'</span>'})})+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",event("mineSpotted",{trap:event(R.bool($.selflag)?"mineYour":R.bool($.trname)?"mineWhose":"mineLoose",{name:'<span class="yellow">'+R.str($.trname)+'</span>',item:'<span class="yellow">'+R.str($.itm0)+'</span>'})})+"<br>");
          }
          $.itmsk0 = "";
          $.itmk0 = R.copy(c.f.str_replace("TO", "TN", $.itmk0));
          $.mode = "itemfind";
          return null;
        } else {
          if (R.bool((R.lookup($.data, "minedetect") != null))) {
            R.remove($.data, "minedetect");
            R.modify(R.slot($,"log"),".",event("mineRuined",{trap:event(R.bool($.selflag)?"mineYour":R.bool($.trname)?"mineWhose":"mineLoose",{name:'<span class="yellow">'+R.str($.trname)+'</span>',item:'<span class="yellow">'+R.str($.itm0)+'</span>'})})+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",event("mineEvaded",{trap:event(R.bool($.selflag)?"mineYour":R.bool($.trname)?"mineWhose":"mineLoose",{name:'<span class="yellow">'+R.str($.trname)+'</span>',item:'<span class="yellow">'+R.str($.itm0)+'</span>'})})+"<br>");
          }
          $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
          $.itme0 = R.copy(($.itms0 = 0));
          $.mode = "command";
          return null;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("itemfind", function rule_itemfind(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool((R.bool(!R.bool($.itm0)) || R.bool(!R.bool($.itmk0)))) || R.bool(!R.bool($.itms0))))) {
        R.modify(R.slot($, "log"), ".", "⟪022654⟫");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.itmk0, "TO"), 0, true))) {
        c.f.trap(R.slot($, "data"));
      } else {
        c.f.club24_pickup(R.slot($, "data"), "pickup");
        $.c25_para = R.copy(c.f.get_itmpara($.itmpara0));
        if (R.bool(!R.bool(!R.bool(R.lookup($.c25_para, "c25_trip"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
          if (R.bool(c.f.in_array("M", c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "data")), c.f["revattr\\get_wep_ex_array"](R.slot($, "data")))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022655⟫</span><br>");
          }
        }
        if (R.bool(R.eq(c.constant("CURSCRIPT"), "botservice"))) {
          c.emit("mode=itemfind\n");
          c.emit(("itm0=" + R.str($.itm0) + "\n"));
          c.emit(("itms0=" + R.str($.itms0) + "\n"));
          c.emit(("itmsk0=" + R.str($.itmsk0) + "\n"));
        }
        $.mode = "itemfind";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("itemget", function rule_itemget(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","source"], [0]);
    if (_args.length <= 0) $.data = null;
    if (_args.length <= 1) $.source = "pickup";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(c.f.function_exists("ruleset_itemget_hook"))) {
        c.f.ruleset_itemget_hook(R.slot($, "data"));
        R.extract($, $.data, c.constant("EXTR_REFS"));
        if (R.bool((R.bool((R.bool(!R.bool($.itms0)) && R.bool(!R.eq($.itms0, $.nosta, true)))) || R.bool(!R.bool($.itm0))))) {
          return null;
        }
      }
      c.f.club24_pickup(R.slot($, "data"), $.source);
      R.modify(R.slot($,"log"),".",event("pickup",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "raid_ground_find"))))) {
        R.remove($.clbpara, "raid_ground_find");
        if (R.bool(c.f.function_exists("raid_skill_on_ground_pickup"))) {
          c.f.raid_skill_on_ground_pickup(R.slot($, "data"));
        }
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.itmsk0))) && R.bool(c.f.in_array("V", c.f.get_itmsk_array($.itmsk0)))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪001975⟫</span><br>");
        c.f.getclubskill("inf_cursed", R.slot($, "clbpara"));
      }
      if (R.bool(!R.eq(c.f.strpos($.itmsk0, "^"), false, true))) {
        $.keep_flag = false;
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itembag.func.php")), $, true, false);
        c.f.replace_itembag(R.slot($, "keep_flag"));
        if (R.bool(!R.bool($.keep_flag))) {
          return null;
        }
      }
      if (R.bool((R.bool(c.f.preg_match("/^(WC|WD|WF|Y|B|C|TN|GA|GB|M|V)/", $.itmk0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.wep, $.itm0)) && R.bool(R.eq($.wepk, $.itmk0)))) && R.bool(R.eq($.wepe, $.itme0)))) && R.bool(R.eq($.wepsk, $.itmsk0)))) && R.bool(R.eq($.weppara, $.itmpara0))))) {
          R.modify(R.slot($, "weps"), "+", $.itms0);
          R.modify(R.slot($,"log"),".",event("stackInHand",{item:'<span class="yellow">'+R.str($.wep)+'</span>'}));
          $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
          $.itme0 = R.copy(($.itms0 = 0));
          $.mode = "command";
          c.f.club25_item_trip(R.slot($, "data"), "wep");
          return null;
        } else {
          _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool($[R.str((R.str("itms") + R.str($.i)))]) && R.bool(R.eq($.itm0, $[R.str((R.str("itm") + R.str($.i)))])))) && R.bool(R.eq($.itmk0, $[R.str((R.str("itmk") + R.str($.i)))])))) && R.bool(R.eq($.itme0, $[R.str((R.str("itme") + R.str($.i)))])))) && R.bool(R.eq($.itmsk0, $[R.str((R.str("itmsk") + R.str($.i)))])))) && R.bool(R.eq($.itmpara0, $[R.str((R.str("itmpara") + R.str($.i)))]))))) {
              R.modify(R.slot($, R.str((R.str("itms") + R.str($.i)))), "+", $.itms0);
              R.modify(R.slot($,"log"),".",event("stackInBag",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'}));
              $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = ""))));
              $.itme0 = R.copy(($.itms0 = 0));
              $.itmpara0 = "";
              $.mode = "command";
              c.f.club25_item_trip(R.slot($, "data"), $.i);
              return null;
            }
          }
        }
      } else if (R.bool((R.bool(c.f.preg_match("/^H|^P/", $.itmk0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        $.sameitem = R.record();
        $.scnt = 0;
        _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          if (R.bool((R.bool((R.bool((R.bool((R.bool($[R.str((R.str("itms") + R.str($.i)))]) && R.bool(R.eq($.itm0, $[R.str((R.str("itm") + R.str($.i)))])))) && R.bool(R.eq($.itme0, $[R.str((R.str("itme") + R.str($.i)))])))) && R.bool(c.f.preg_match("/^(H|P)/", $[R.str((R.str("itmk") + R.str($.i)))])))) && R.bool(c.f.club25_item_merge_allowed($.itmpara0, $[R.str((R.str("itmpara") + R.str($.i)))]))))) {
            R.child(R.slot($, "sameitem")).value = R.copy($.i);
            R.increment(R.slot($, "scnt"), 1, true);
          }
        }
        if (R.bool((R.lookup($.sameitem, 0) != null))) {
          if (R.bool(R.eq(R.at($.data, "pass"), "bot"))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./bot/revbot.func.php")), $, true, false);
            if (R.bool(c.f.bot_check_getitem(R.slot($, "data")))) {
              c.f.itemadd(R.slot($, "data"));
            } else {
              c.f.itemdrop($.data);
            }
          } else {
            c.include(c.f.template("itemmerge0"), $, false, false);
            $.cmd = R.copy(c.f.ob_get_contents());
            c.f.ob_clean();
          }
          return null;
        }
      }
      c.f.itemadd(R.slot($, "data"));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemdrop", function rule_itemdrop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","data","erase"], [1]);
    if (_args.length <= 1) $.data = null;
    if (_args.length <= 2) $.erase = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(c.f.preg_match("/^itm([0-6])$/", R.str($.item), R.slot($, "fcg_slot"))) && R.bool(c.f.fcg_phantom((R.lookup($.data, (R.str("itmpara") + R.str(R.at($.fcg_slot, 1))), true) ?? "")))))) {
        R.modify(R.slot($, "log"), ".", "⟪022660⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.item, "itm"), false, true))) {
        R.modify(R.slot($, "log"), ".", "⟪022661⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true))) {
        $.itmn = R.copy(c.f.substr($.item, 3, 1));
        R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
        R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
        R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
        R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
        R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
        R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      }
      if (R.bool((R.bool(R.eq($.itmk, "XX")) || R.bool(R.eq($.itmk, "XY"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022662⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(c.f.in_array("V", c.f.get_itmsk_array($.itmsk)))) {
        R.modify(R.slot($, "log"), ".", "⟪022664⟫<br>⟪022663⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true)))) || R.bool(!R.bool($.itmk)))) || R.bool(R.eq($.itmk, "WN")))) || R.bool(R.eq($.itmk, "DN"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022665⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.str($.itmsk).includes("^") && !anotherPack($.data,$.itmn)) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itembag.func.php")), $, true, false);
        c.f.drop_itembag(R.slot($,"data"));
      }
      if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk, "Y"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk, "Z"), 0, true)))) && R.bool(R.eq($.itm, "⟦i02068⟧"))))) {
        $.theitem = R.dict(["itm", R.slot($, "itm"), "itmk", R.slot($, "itmk"), "itme", R.slot($, "itme"), "itms", R.slot($, "itms"), "itmsk", R.slot($, "itmsk")]);
        R.modify(R.slot($,"log"),".",event("discardAltered",{item:'<span class="yellow b">'+R.str($.itm)+'</span>'})+"<br>");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.nachster_booster.php")), $, true, false);
        c.f.octitem_rotate(R.slot($, "theitem"), 7);
      }
      if (R.bool($.erase)) {
        R.modify(R.slot($,"log"),".",event("backspaceErased",{item:c.f.htmlspecialchars($.itm,c.constant("ENT_QUOTES"),"UTF-8")})+"<br>");
      } else if (R.bool(!R.eq(c.f.strpos($.itmsk, "v"), false, true))) {
        R.modify(R.slot($,"log"),".",event("scatterDust",{item:$.itm})+"<br>");
        R.modify(R.slot($,"log"),".",event("destroyItem",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
      } else {
        $.drop_para = R.copy((R.bool(c.f.is_array($.itmpara)) ? c.f.json_encode($.itmpara, c.constant("JSON_UNESCAPED_UNICODE")) : $.itmpara));
        $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict(["itm", R.copy($.itm), "itmk", R.copy($.itmk), "itme", R.copy($.itme), "itms", R.copy($.itms), "itmsk", R.copy($.itmsk), "itmpara", R.copy($.drop_para), "pls", R.copy($.pls)]));
        $.drop_iid = R.copy($.db.insert_id());
        R.modify(R.slot($,"log"),".",event("discardItem",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        c.f.check_add_searchmemory($.drop_iid, "itm", $.itm, R.slot($, "data"));
      }
      if (R.bool(R.eq($.item, "wep"))) {
        $.itm = "⟦i00428⟧";
        $.itmsk = "";
        $.itmk = "WN";
        $.itme = 0;
        $.itmpara = "";
        $.itms = R.copy($.nosta);
      } else {
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
        $.itme = R.copy(($.itms = 0));
      }
      if (R.bool(R.eq($.item, "itm0"))) {
        R.remove($.clbpara, "c24_pickup");
        R.remove($.clbpara,"raid_ground_find");
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemoff", function rule_itemoff(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itmpara0"), R.slot(c.globals, "itmpara0"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool(!R.bool(c.f.race_can_remove($.pdata, $.item)))) {
        R.modify(R.slot($, "log"), ".", "⟪022671⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, "wep"))) {
        R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
        R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
        R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
        R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
        R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
        R.alias(R.slot($, "weppara"), R.slot(c.globals, "weppara"));
        R.alias(R.slot($, "itm"), R.slot($, "wep"));
        R.alias(R.slot($, "itmk"), R.slot($, "wepk"));
        R.alias(R.slot($, "itme"), R.slot($, "wepe"));
        R.alias(R.slot($, "itms"), R.slot($, "weps"));
        R.alias(R.slot($, "itmsk"), R.slot($, "wepsk"));
        R.alias(R.slot($, "itmpara"), R.slot($, "weppara"));
      } else if (R.bool(R.eq(c.f.strpos($.item, "ar"), 0, true))) {
        $.itmn = R.copy(c.f.substr($.item, 2, 1));
        R.alias(R.slot($, R.str((R.str("ar") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("ar") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("k")))), R.slot(c.globals, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("k")))));
        R.alias(R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("e")))), R.slot(c.globals, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("e")))));
        R.alias(R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("s")))), R.slot(c.globals, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("s")))));
        R.alias(R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("sk")))), R.slot(c.globals, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("sk")))));
        R.alias(R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("para")))), R.slot(c.globals, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("para")))));
        R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("ar") + R.str($.itmn)))));
        R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("k")))));
        R.alias(R.slot($, "itme"), R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("e")))));
        R.alias(R.slot($, "itms"), R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("s")))));
        R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("sk")))));
        R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str((R.str("ar") + R.str($.itmn))) + R.str("para")))));
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true)))) || R.bool(!R.bool($.itmk)))) || R.bool(R.eq($.itmk, "WN")))) || R.bool(R.eq($.itmk, "DN"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022665⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq($.itmk, "XX")) || R.bool(R.eq($.itmk, "XY"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022672⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(c.f.in_array("V", c.f.get_itmsk_array($.itmsk)))) {
        R.modify(R.slot($,"log"),".",event("stuckGear",{item:$.itm})+"<br>");
        $.mode = "command";
        return null;
      }
      R.modify(R.slot($,"log"),".",event("removedGear",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      $.itm0 = R.copy($.itm);
      $.itmk0 = R.copy($.itmk);
      $.itme0 = R.copy($.itme);
      $.itms0 = R.copy($.itms);
      $.itmsk0 = R.copy($.itmsk);
      $.itmpara0 = R.copy($.itmpara);
      if (R.bool(R.eq($.item, "wep"))) {
        $.itm = "⟦i00428⟧";
        $.itmsk = "";
        $.itmk = "WN";
        $.itme = 0;
        $.itmpara = "";
        $.itms = R.copy($.nosta);
      } else {
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
        $.itme = R.copy(($.itms = 0));
      }
      c.f.process_set_item_effects(R.slot($, "pdata"), true);
      c.f.itemget();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemadd", function rule_itemadd(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool(!R.bool($.itms0)) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022676⟫<br>");
        $.mode = "command";
        return null;
      }
      c.f.club24_pickup(R.slot($, "data"), "pickup");
      _loop4: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) {
          R.modify(R.slot($,"log"),".",event("packed",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
          R.remove($.clbpara, "c24_pickup");
          if ($.clbpara?.raid_ground_find) { R.remove($.clbpara,"raid_ground_find"); if (c.f.function_exists("raid_skill_on_ground_pickup")) c.f.raid_skill_on_ground_pickup(R.slot($,"data")); }
          $[R.str((R.str("itm") + R.str($.i)))] = R.copy($.itm0);
          $[R.str((R.str("itmk") + R.str($.i)))] = R.copy($.itmk0);
          $[R.str((R.str("itme") + R.str($.i)))] = R.copy($.itme0);
          $[R.str((R.str("itms") + R.str($.i)))] = R.copy($.itms0);
          $[R.str((R.str("itmsk") + R.str($.i)))] = R.copy($.itmsk0);
          $[R.str((R.str("itmpara") + R.str($.i)))] = R.copy($.itmpara0);
          $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
          $.itme0 = R.copy(($.itms0 = 0));
          $.mode = "command";
          c.f.club25_item_trip(R.slot($, "data"), $.i);
          return null;
        }
      }
      if (R.bool(!R.eq(c.constant("CURSCRIPT"), "botservice"))) {
        c.include(c.f.template("itemdrop0"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
      } else {
        c.emit("mode=itemdrop0\n");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmerge", function rule_itemmerge(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itn1","itn2"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      if (R.bool(R.eq($.itn1, $.itn2))) {
        R.modify(R.slot($, "log"), ".", "⟪022678⟫");
        $.mode = "itemmerge";
        return null;
      }
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itn2)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itn2)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itn2)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itn2)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itn2)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itn1)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itn1)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itn2)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itn2)))));
      R.alias(R.slot($, "it1"), R.slot($, R.str((R.str("itm") + R.str($.itn1)))));
      R.alias(R.slot($, "itk1"), R.slot($, R.str((R.str("itmk") + R.str($.itn1)))));
      R.alias(R.slot($, "ite1"), R.slot($, R.str((R.str("itme") + R.str($.itn1)))));
      R.alias(R.slot($, "its1"), R.slot($, R.str((R.str("itms") + R.str($.itn1)))));
      R.alias(R.slot($, "itsk1"), R.slot($, R.str((R.str("itmsk") + R.str($.itn1)))));
      R.alias(R.slot($, "itpara1"), R.slot($, R.str((R.str("itmpara") + R.str($.itn1)))));
      R.alias(R.slot($, "it2"), R.slot($, R.str((R.str("itm") + R.str($.itn2)))));
      R.alias(R.slot($, "itk2"), R.slot($, R.str((R.str("itmk") + R.str($.itn2)))));
      R.alias(R.slot($, "ite2"), R.slot($, R.str((R.str("itme") + R.str($.itn2)))));
      R.alias(R.slot($, "its2"), R.slot($, R.str((R.str("itms") + R.str($.itn2)))));
      R.alias(R.slot($, "itsk2"), R.slot($, R.str((R.str("itmsk") + R.str($.itn2)))));
      R.alias(R.slot($, "itpara2"), R.slot($, R.str((R.str("itmpara") + R.str($.itn2)))));
      if (R.bool((R.bool(c.f.fcg_phantom($.itpara1)) || R.bool(c.f.fcg_phantom($.itpara2))))) {
        R.modify(R.slot($, "log"), ".", "⟪022679⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool(c.f.club25_item_merge_allowed($.itpara1, $.itpara2)))) {
        R.modify(R.slot($, "log"), ".", "⟪022680⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool($.its1)) && R.bool(!R.eq($.its1, $.nosta, true)))) || R.bool((R.bool(!R.bool($.its2)) && R.bool(!R.eq($.its2, $.nosta, true))))))) {
        R.modify(R.slot($, "log"), ".", "⟪022681⟫");
        $.mode = "itemmerge";
        return null;
      }
      if (R.bool((R.bool(R.eq($.its1, $.nosta)) || R.bool(R.eq($.its2, $.nosta))))) {
        R.modify(R.slot($, "log"), ".", "⟪022682⟫");
        $.mode = "itemmerge";
        return null;
      }
      if (R.bool((R.bool(R.eq($.it1, $.it2)) && R.bool(R.eq($.ite1, $.ite2))))) {
        if (R.bool((R.bool((R.bool(R.eq($.itk1, $.itk2)) && R.bool(R.eq($.itsk1, $.itsk2)))) && R.bool(c.f.preg_match("/^(WC|WD|WF|Y|B|C|TN|GA|GB|V|M)/", $.itk1))))) {
          $.p1_arr = R.copy(c.f.get_itmpara($.itpara1));
          $.p2_arr = R.copy(c.f.get_itmpara($.itpara2));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p1_arr, "raid_shop")))) && R.bool(!R.bool(R.lookup($.p2_arr, "raid_shop")))))) {
            R.child(R.slot($, "p2_arr"), "raid_shop").value = 1;
            $.itpara2 = R.copy(c.f.compatible_json_encode($.p2_arr));
          }
          R.modify(R.slot($, "its2"), "+", $.its1);
          $.it1 = R.copy(($.itk1 = R.copy(($.itsk1 = R.copy(($.itpara1 = ""))))));
          $.ite1 = R.copy(($.its1 = 0));
          R.modify(R.slot($,"log"),".",event("mergeStacks",{item:'<span class="yellow">'+R.str($.it2)+'</span>'}));
          $.mode = "command";
          if (R.bool(R.eq($.itn1, 0))) {
            R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
            c.f.club25_item_trip(R.slot($, "pdata"), $.itn2);
          }
          return null;
        } else if (R.bool((R.bool(c.f.preg_match("/^(H|P)/", $.itk1)) && R.bool(c.f.preg_match("/^(H|P)/", $.itk2))))) {
          if (R.bool((R.bool(R.eq(c.f.strpos($.itk1, "P"), 0, true)) || R.bool(R.eq(c.f.strpos($.itk1, "P"), 0, true))))) {
            $.p1 = R.copy(c.f.substr($.itk1, 2));
            $.p2 = R.copy(c.f.substr($.itk2, 2));
            $.k = R.copy(c.f.substr($.itk1, 1, 1));
            if (R.bool((R.cmp($.p2, $.p1) < 0))) {
              $.p2 = R.copy($.p1);
            }
            $.itk2 = ("P" + R.str($.k) + R.str($.p2));
            if (R.bool(!R.eq($.itsk1, "", true))) {
              $.itsk2 = R.copy($.itsk1);
            }
          }
          $.p1_arr = R.copy(c.f.get_itmpara($.itpara1));
          $.p2_arr = R.copy(c.f.get_itmpara($.itpara2));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p1_arr, "raid_shop")))) && R.bool(!R.bool(R.lookup($.p2_arr, "raid_shop")))))) {
            R.child(R.slot($, "p2_arr"), "raid_shop").value = 1;
            $.itpara2 = R.copy(c.f.compatible_json_encode($.p2_arr));
          }
          R.modify(R.slot($, "its2"), "+", $.its1);
          $.it1 = R.copy(($.itk1 = R.copy(($.itsk1 = R.copy(($.itpara1 = ""))))));
          $.ite1 = R.copy(($.its1 = 0));
          R.modify(R.slot($,"log"),".",event("mergeStacks",{item:'<span class="yellow">'+R.str($.it2)+'</span>'}));
          $.mode = "command";
          if (R.bool(R.eq($.itn1, 0))) {
            R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
            c.f.club25_item_trip(R.slot($, "pdata"), $.itn2);
          }
          return null;
        } else if (R.bool((R.bool(!R.eq($.itk1, $.itk2)) || R.bool(!R.eq($.itsk1, $.itsk2))))) {
          R.modify(R.slot($,"log"),".",event("stackDifferentType",{first:'<span class="yellow">'+R.str($.it1)+'</span>',second:'<span class="yellow">'+R.str($.it2)+'</span>'}));
          $.mode = "itemmerge";
        } else {
          R.modify(R.slot($,"log"),".",event("stackUnrelated",{first:'<span class="yellow">'+R.str($.it1)+'</span>',second:'<span class="yellow">'+R.str($.it2)+'</span>'}));
          $.mode = "itemmerge";
        }
      } else {
        R.modify(R.slot($,"log"),".",event("stackDifferentEffect",{first:'<span class="yellow">'+R.str($.it1)+'</span>',second:'<span class="yellow">'+R.str($.it2)+'</span>'}));
        $.mode = "itemmerge";
      }
      if (R.bool((R.bool(!R.bool($.itn1)) || R.bool(!R.bool($.itn2))))) {
        c.f.itemadd();
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemreduce", function rule_itemreduce(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","mode"]);
    if (_args.length <= 1) $.mode = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true))) {
        $.itmn = R.copy(c.f.substr($.item, 3, 1));
        R.alias(R.slot($, R.str((R.str("itm") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str("itmk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str("itme") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str("itms") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.itmn)))));
        R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.itmn)))));
        R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
        R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
        R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
        R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
        R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
        R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      } else {
        return null;
      }
      if (R.bool((R.bool(!R.bool($.itms)) && R.bool(!R.eq($.itms, $.nosta, true))))) {
        return null;
      }
      if (R.bool(c.f.preg_match("/^(Y|B|C|X|TN|GB|H|P|V|M)/", $.itmk))) {
        if (R.bool(R.eq($.itms, $.nosta))) {
          $.itms = 0;
          R.modify(R.slot($,"log"),".",event("stackVanished",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        } else {
          R.increment(R.slot($, "itms"), -1, true);
        }
      } else if (R.bool(c.f.in_array("🧰", c.f.get_itmsk_array($.itmsk)))) {
        $.itms = R.copy($.itms);
      } else {
        $.itms = 0;
      }
      if (R.bool((R.cmp($.itms, 0) <= 0))) {
        $.itms = 0;
        if(R.bool($.itm)) R.modify(R.slot($,"log"),".",event("stackExhausted",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
        $.itme = R.copy(($.itms = 0));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmove", function rule_itemmove(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["from","to"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.from)) || R.bool(!R.bool(c.f.is_numeric($.from))))) || R.bool(!R.bool($.to)))) || R.bool(!R.bool(c.f.is_numeric($.to))))) || R.bool((R.cmp($.from, 1) < 0)))) || R.bool((R.cmp($.to, 1) < 0)))) || R.bool((R.cmp($.from, 6) > 0)))) || R.bool((R.cmp($.to, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪022688⟫<br>");
        return null;
      } else if (R.bool(R.eq($.from, $.to))) {
        R.modify(R.slot($, "log"), ".", "⟪022689⟫<br>");
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.to)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.to)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.to)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.to)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.to)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.from)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.from)))));
      R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.to)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.to)))));
      R.alias(R.slot($, "f"), R.slot($, R.str((R.str("itm") + R.str($.from)))));
      R.alias(R.slot($, "fk"), R.slot($, R.str((R.str("itmk") + R.str($.from)))));
      R.alias(R.slot($, "fe"), R.slot($, R.str((R.str("itme") + R.str($.from)))));
      R.alias(R.slot($, "fs"), R.slot($, R.str((R.str("itms") + R.str($.from)))));
      R.alias(R.slot($, "fsk"), R.slot($, R.str((R.str("itmsk") + R.str($.from)))));
      R.alias(R.slot($, "fpara"), R.slot($, R.str((R.str("itmpara") + R.str($.from)))));
      R.alias(R.slot($, "t"), R.slot($, R.str((R.str("itm") + R.str($.to)))));
      R.alias(R.slot($, "tk"), R.slot($, R.str((R.str("itmk") + R.str($.to)))));
      R.alias(R.slot($, "te"), R.slot($, R.str((R.str("itme") + R.str($.to)))));
      R.alias(R.slot($, "ts"), R.slot($, R.str((R.str("itms") + R.str($.to)))));
      R.alias(R.slot($, "tsk"), R.slot($, R.str((R.str("itmsk") + R.str($.to)))));
      R.alias(R.slot($, "tpara"), R.slot($, R.str((R.str("itmpara") + R.str($.to)))));
      if (R.bool((R.bool(!R.bool($.fs)) && R.bool(!R.eq($.fs, $.nosta, true))))) {
        R.modify(R.slot($, "log"), ".", "⟪022690⟫<br>");
        return null;
      }
      if (R.bool(!R.bool($.ts))) {
        R.modify(R.slot($,"log"),".",event("slotMove",{item:paint($.f),slot:paint($.to)})+"<br>");
        $.t = R.copy($.f);
        $.tk = R.copy($.fk);
        $.te = R.copy($.fe);
        $.ts = R.copy($.fs);
        $.tsk = R.copy($.fsk);
        $.tpara = R.copy($.fpara);
        $.f = R.copy(($.fk = R.copy(($.fsk = R.copy(($.fpara = ""))))));
        $.fe = R.copy(($.fs = 0));
      } else {
        R.modify(R.slot($,"log"),".",event("slotSwap",{item:paint($.f),other:paint($.t)})+"<br>");
        $.temp = R.copy($.t);
        $.tempk = R.copy($.tk);
        $.tempe = R.copy($.te);
        $.temps = R.copy($.ts);
        $.tempsk = R.copy($.tsk);
        $.temppara = R.copy($.tpara);
        $.t = R.copy($.f);
        $.tk = R.copy($.fk);
        $.te = R.copy($.fe);
        $.ts = R.copy($.fs);
        $.tsk = R.copy($.fsk);
        $.tpara = R.copy($.fpara);
        $.f = R.copy($.temp);
        $.fk = R.copy($.tempk);
        $.fe = R.copy($.tempe);
        $.fs = R.copy($.temps);
        $.fsk = R.copy($.tempsk);
        $.fpara = R.copy($.temppara);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itembuy", function rule_itembuy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","shop","bnum","data"], [3]);
    if (_args.length <= 2) $.bnum = 1;
    if (_args.length <= 3) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "shops"), R.slot(c.globals, "shops"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "shopitem WHERE sid = '" + R.str($.item) + "'")));
      $.iteminfo = R.copy($.db.fetch_array($.result));
      if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
        $.city = R.eq(R.int($.pgroup), 3, true);
        if (R.bool((R.bool((R.bool($.city) && R.bool((R.bool(!R.bool(c.f.in_array(R.int($.pls), R.list([120, 126]), true))) || R.bool(!R.eq(R.int((R.lookup($.iteminfo, "kind", true) ?? 0)), 30, true)))))) || R.bool((R.bool(!R.bool($.city)) && R.bool(R.eq(R.int((R.lookup($.iteminfo, "kind", true) ?? 0)), 30, true))))))) {
          R.modify(R.slot($, "log"), ".", "⟪022693⟫<br>");
          $.mode = "command";
          return null;
        }
      } else if (R.bool(c.f.in_array(R.int((R.lookup($.iteminfo, "kind", true) ?? 0)), R.list([19, 30]), true))) {
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool($.iteminfo))) {
        R.modify(R.slot($, "log"), ".", "⟪000016⟫<br><br>");
        $.mode = "command";
        return null;
      }
      $.price = R.copy((R.bool(R.eq($.club, 11)) ? c.f.round((R.num(R.at($.iteminfo, "price")) * R.num(0.75))) : R.at($.iteminfo, "price")));
      if (R.bool(R.eq($.club, 24))) {
        if (R.bool((R.bool((R.bool(!R.bool((R.lookup($.clbpara, "c24_shopmult") != null))) || R.bool(!R.eq((R.lookup($.clbpara, "c24_shopkind", true) ?? ""), $.shop)))) || R.bool(!R.eq(R.int(R.at($.iteminfo, "kind")), R.int($.shop)))))) {
          R.modify(R.slot($, "log"), ".", "⟪022694⟫<br>");
          $.mode = "command";
          return null;
        }
        $.price = R.copy(c.f.club24_shop_price($.price, R.slot($, "data")));
      }
      if (R.bool(c.f.function_exists("build_shop_price"))) {
        $.price = R.copy(c.f.build_shop_price($.price, $.data));
      }
      $.bnum = R.int($.bnum);
      if (R.bool((R.cmp(R.at($.iteminfo, "num"), 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪000017⟫<br><br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.cmp($.bnum, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪000018⟫0⟪000019⟫<br><br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.cmp($.bnum, R.at($.iteminfo, "num")) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪000020⟫<br><br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.cmp($.money, (R.num($.price) * R.num($.bnum))) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022695⟫<br><br>");
        $.mode = "command";
        return null;
      } else if (($.bnum>1 && R.at($.iteminfo, "itms") === (c.globals.nosta ?? "∞")) || R.bool((R.bool(!R.bool(c.f.preg_match("/^(WC|WD|WF|X|Y|B|C|TN|GA|GB|H|V|M|ygo|p)/", R.at($.iteminfo, "itmk")))) && R.bool((R.cmp($.bnum, 1) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪000022⟫<br><br>");
        $.mode = "command";
        return null;
      } else if (R.bool((R.cmp(R.at($.iteminfo, "area"), R.arithmetic($.areanum, "/", $.areaadd)) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪000023⟫<br><br>");
        $.mode = "command";
        return null;
      }
      $.inum = (R.num(R.at($.iteminfo, "num")) - R.num($.bnum));
      $.sid = R.copy(R.at($.iteminfo, "sid"));
      $.db.query(("UPDATE " + R.str($.tablepre) + "shopitem SET num = '" + R.str($.inum) + "' WHERE sid = '" + R.str($.sid) + "'"));
      R.modify(R.slot($, "money"), "-", (R.num($.price) * R.num($.bnum)));
      c.f.addnews($.now, "itembuy", $.name, R.at($.iteminfo, "item"));
      R.modify(R.slot($, "log"), ".", "⟪022696⟫");
      $.itm0 = R.copy(R.at($.iteminfo, "item"));
      R.remove($.clbpara, "c24_pickup");
      R.remove($.clbpara,"raid_ground_find");
      $.itmk0 = R.copy(R.at($.iteminfo, "itmk"));
      $.itme0 = R.copy(R.at($.iteminfo, "itme"));
      $.itms0 = R.at($.iteminfo, "itms") === (c.globals.nosta ?? "∞") ? R.at($.iteminfo, "itms") : (R.num(R.at($.iteminfo, "itms")) * R.num($.bnum));
      $.itmsk0 = R.copy(R.at($.iteminfo, "itmsk"));
      $.itmpara0 = R.copy(R.at($.iteminfo, "itmpara"));
      if (R.bool(c.f.function_exists("ruleset_shop_buy_hook"))) {
        c.f.ruleset_shop_buy_hook(R.slot($, "data"), R.slot($, "iteminfo"), $.bnum);
        R.extract($, $.data, c.constant("EXTR_REFS"));
      }
      c.f.itemget(R.slot($, "data"));
      if (R.bool(c.f.function_exists("daily_bingo_event"))) {
        c.f.daily_bingo_event(R.slot($, "data"), 707);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("getcorpse", function rule_getcorpse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "allow_destory_corpse"), R.slot(c.globals, "allow_destory_corpse"));
      R.alias(R.slot($, "no_destory_corpse_type"), R.slot(c.globals, "no_destory_corpse_type"));
      R.alias(R.slot($, "rpup_destory_corpse"), R.slot(c.globals, "rpup_destory_corpse"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.corpseid = R.copy($.bid);
      if (R.bool((R.bool(!R.bool($.corpseid)) || R.bool((R.bool(!R.eq($.action, "corpse")) && R.bool(!R.eq($.action, "pacorpse"))))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022697⟫</span><br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      $.edata = R.copy(c.f.fetch_playerdata_by_pid($.corpseid));
      if (R.bool(!R.bool($.edata))) {
        R.modify(R.slot($, "log"), ".", "⟪019167⟫<br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp(R.at($.edata, "hp"), 0) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022698⟫<br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      } else if (R.bool((R.bool(!R.eq(R.at($.edata, "pls"), $.pls)) && R.bool(!R.bool(c.f.club24_remote_npc($.data, $.edata, true)))))) {
        R.modify(R.slot($, "log"), ".", "⟪022699⟫<br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, "destory"))) {
        if (R.bool((R.bool(!R.bool($.allow_destory_corpse)) || R.bool(c.f.in_array(R.at($.edata, "type"), $.no_destory_corpse_type))))) {
          R.modify(R.slot($, "log"), ".", "⟪022700⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        R.modify(R.slot($,"log"),".",event("bodyDestroyed",{name:R.at($.edata,"name")})+"<br>⟪022702⟫"+"<br>");
        $.rp_up = R.copy(c.f.diceroll($.rpup_destory_corpse));
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "azure"))) {
          $.check = R.copy(c.f.diceroll(20));
          if (R.bool((R.cmp($.check, 15) > 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"ltazure\">⟪022704⟫<br>⟪022705⟫<br></span>");
            $.rp_up = 0;
          }
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.rpup_rev(R.slot($, "data"), $.rp_up);
        c.f.addnews($.now, "cdestroy", $.name, R.at($.edata, "name"));
        c.f.destory_corpse(R.slot($, "edata"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      } else if (R.bool((R.bool(R.eq($.item, "element_split")) || R.bool(R.eq($.item, "c20_zombie"))))) {
        if (R.bool(!R.eq($.club, 20))) {
          R.modify(R.slot($, "log"), ".", "⟪022700⟫<br>");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
        c.f.split_corpse_to_elements(R.slot($, "edata"), $.item);
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      } else if (R.bool(R.eq($.item, "back"))) {
        c.f.check_add_searchmemory(R.at($.edata, "pid"), "corpse", R.at($.edata, "name"), R.slot($, "data"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, "cstick"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);
        c.f.skill_tl_cstick_act(R.slot($, "edata"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, "pickpocket"))) {
        c.f.check_add_searchmemory(R.at($.edata, "pid"), "corpse", R.at($.edata, "name"), R.slot($, "data"));
        $.log = "";
        offerPlacement(c,$.data,$.edata);
        $.mode = "sp_pickpocket";
        return null;
      }
      if (R.bool(R.eq($.item, "corpsebox"))) {
        c.f.skill_tl_corpsebox_act(R.slot($, "edata"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.item, "loot_depot"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
        c.f.loot_depot($.name, $.type, R.at($.edata, "name"), R.at($.edata, "type"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      $.is_corpse_item = (R.bool((R.bool((R.bool(R.eq($.item, "wep")) || R.bool(R.eq($.item, "wep2")))) || R.bool(R.eq(c.f.strpos($.item, "ar"), 0, true)))) || R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true)));
      if (R.bool(!R.bool(c.f.race_can_remove($.edata, $.item)))) {
        R.modify(R.slot($, "log"), ".", "⟪022706⟫<br>");
        $.mode = "command";
        return null;
      }
      $.fcg_corpse_para = R.copy((R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true)) ? (R.lookup($.edata, (R.str("itmpara") + R.str(c.f.substr($.item, 3, 1))), true) ?? "") : (R.lookup($.edata, (R.str($.item) + R.str("para")), true) ?? "")));
      if (R.bool((R.bool($.is_corpse_item) && R.bool(c.f.fcg_phantom($.fcg_corpse_para))))) {
        R.modify(R.slot($, "log"), ".", "⟪022707⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool($.is_corpse_item) && R.bool(!R.bool(!R.bool($.itms0)))))) {
        R.modify(R.slot($,"log"),".",event("bodyHandsFull",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>");
        R.modify(R.slot($, "log"), ".", "⟪022710⟫<br>");
        c.f.check_add_searchmemory(R.at($.edata, "pid"), "corpse", R.at($.edata, "name"), R.slot($, "data"));
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq($.item, "wep")) || R.bool(R.eq($.item, "wep2"))))) {
        $.itm0 = R.copy(R.at($.edata, $.item));
        $.itmk0 = R.copy(R.at($.edata, (R.str($.item) + R.str("k"))));
        $.itme0 = R.copy(R.at($.edata, (R.str($.item) + R.str("e"))));
        $.itms0 = R.copy(R.at($.edata, (R.str($.item) + R.str("s"))));
        $.itmsk0 = R.copy(R.at($.edata, (R.str($.item) + R.str("sk"))));
        $.itmpara0 = R.copy(R.at($.edata, (R.str($.item) + R.str("para"))));
        R.child(R.slot($, "edata"), $.item).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("k"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("sk"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("para"))).value = ""))))));
        R.child(R.slot($, "edata"), (R.str($.item) + R.str("e"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("s"))).value = 0));
      } else if (R.bool(R.eq(c.f.strpos($.item, "ar"), 0, true))) {
        $.itm0 = R.copy(R.at($.edata, $.item));
        $.itmk0 = R.copy(R.at($.edata, (R.str($.item) + R.str("k"))));
        $.itme0 = R.copy(R.at($.edata, (R.str($.item) + R.str("e"))));
        $.itms0 = R.copy(R.at($.edata, (R.str($.item) + R.str("s"))));
        $.itmsk0 = R.copy(R.at($.edata, (R.str($.item) + R.str("sk"))));
        $.itmpara0 = R.copy(R.at($.edata, (R.str($.item) + R.str("para"))));
        R.child(R.slot($, "edata"), $.item).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("k"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("sk"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("para"))).value = ""))))));
        R.child(R.slot($, "edata"), (R.str($.item) + R.str("e"))).value = R.copy((R.child(R.slot($, "edata"), (R.str($.item) + R.str("s"))).value = 0));
      } else if (R.bool(R.eq(c.f.strpos($.item, "itm"), 0, true))) {
        $.itmn = R.copy(c.f.substr($.item, 3, 1));
        $.itm0 = R.copy(R.at($.edata, (R.str("itm") + R.str($.itmn))));
        $.itmk0 = R.copy(R.at($.edata, (R.str("itmk") + R.str($.itmn))));
        $.itme0 = R.copy(R.at($.edata, (R.str("itme") + R.str($.itmn))));
        $.itms0 = R.copy(R.at($.edata, (R.str("itms") + R.str($.itmn))));
        $.itmsk0 = R.copy(R.at($.edata, (R.str("itmsk") + R.str($.itmn))));
        $.itmpara0 = R.copy(R.at($.edata, (R.str("itmpara") + R.str($.itmn))));
        R.child(R.slot($, "edata"), (R.str("itm") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "edata"), (R.str("itmk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "edata"), (R.str("itmsk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "edata"), (R.str("itmpara") + R.str($.itmn))).value = ""))))));
        R.child(R.slot($, "edata"), (R.str("itme") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "edata"), (R.str("itms") + R.str($.itmn))).value = 0));
      } else if (R.bool(R.eq($.item, "money"))) {
        $.loot_money = R.copy(R.at($.edata, "money"));
        $.extra_money = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.edata, "type")))) && R.bool(c.f.function_exists("talent_bonus")))) ? R.int(c.f.floor(R.arithmetic((R.num($.loot_money) * R.num(c.f.talent_bonus($.data, "corpse_money"))), "/", 100))) : 0));
        R.modify(R.slot($, "money"), "+", R.add($.loot_money, $.extra_money));
        R.modify(R.slot($,"log"),".",event("bodyMoney",{amount:'<span class="yellow">'+R.str($.loot_money)+'</span>'})+"<br>");
        if (R.bool((R.cmp($.extra_money, 0) > 0))) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("bodyMoneyTalent",{amount:$.extra_money}))+'</span>'+"<br>");
        }
        R.child(R.slot($, "edata"), "money").value = 0;
        if (R.bool(c.f.function_exists("raid_skill_on_corpse_loot"))) {
          c.f.raid_skill_on_corpse_loot(R.slot($, "data"), $.edata);
        }
        c.f.player_save($.edata);
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      } else {
        $.action = "";
        $.bid = 0;
        return null;
      }
      c.f.player_save($.edata);
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.itms0)) && R.bool(!R.eq($.itms0, $.nosta, true)))) || R.bool(!R.bool($.itmk0)))) || R.bool(R.eq($.itmk0, "WN")))) || R.bool(R.eq($.itmk0, "DN"))))) {
        R.modify(R.slot($, "log"), ".", "⟪022665⟫");
      } else {
        R.remove($.clbpara, "c24_pickup");
        R.remove($.clbpara,"raid_ground_find");
        if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk0, "H"), 0, true)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))))) && R.bool(c.f.in_array("tl_supplyloot", R.at($.clbpara, "skill")))))) {
          if (R.bool((R.cmp(c.f.diceroll(99), c.f.get_skillvars("tl_supplyloot", "obbs")) < 0))) {
            $.itme0 = (R.num($.itme0) * R.num(2));
            if (R.bool(!R.eq($.itms0, $.nosta, true))) {
              $.itms0 = (R.num($.itms0) * R.num(2));
            }
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("bodyScavenge",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'}))+'</span>'+"<br>");
          }
        }
        if (R.bool(c.f.function_exists("raid_skill_on_corpse_loot"))) {
          c.f.raid_skill_on_corpse_loot(R.slot($, "data"), $.edata);
        }
        c.f.itemget(R.slot($, "data"));
      }
      $.action = "";
      $.bid = 0;
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("change_subwep", function rule_change_subwep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s","data"], [1]);
    if (_args.length <= 0) $.s = 2;
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "nowep"), R.slot(c.globals, "nowep"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.eqp = "wep";
      $.seqp = (R.str("wep") + R.str($.s));
      $.seqpk = (R.str($.seqp) + R.str("k"));
      $.seqpe = (R.str($.seqp) + R.str("e"));
      $.seqps = (R.str($.seqp) + R.str("s"));
      $.seqpsk = (R.str($.seqp) + R.str("sk"));
      $.seqpara = (R.str($.seqp) + R.str("para"));
      $.swep = R.copy($[R.str($.seqp)]);
      $.swepk = R.copy($[R.str($.seqpk)]);
      $.swepe = R.copy($[R.str($.seqpe)]);
      $.sweps = R.copy($[R.str($.seqps)]);
      $.swepsk = R.copy($[R.str($.seqpsk)]);
      $.sweppara = R.copy($[R.str($.seqpara)]);
      $.no_wepflag = 0;
      if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.wepk, "WN")) && R.bool(R.eq($.wep, $.nowep)))) && R.bool(!R.bool($.wepe)))) && R.bool(R.eq($.weps, $.nosta)))) && R.bool(!R.bool($.wepsk))))) {
        $.no_wepflag = 1;
      }
      $.no_swepflag = 0;
      if (R.bool((R.bool(!R.bool($.swep)) || R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.swepk, "WN")) && R.bool(R.eq($.swep, $.nowep)))) && R.bool(!R.bool($.swepe)))) && R.bool(R.eq($.sweps, $.nosta)))) && R.bool(!R.bool($.swepsk))))))) {
        $.swep = R.copy($.nowep);
        $.swepk = "WN";
        $.swepe = 0;
        $.sweps = R.copy($.nosta);
        $.swepsk = "";
        $.sweppara = "";
        $.no_swepflag = 1;
      }
      $[R.str($.seqp)] = R.copy($[R.str($.eqp)]);
      $[R.str($.eqp)] = R.copy($.swep);
      $[R.str($.seqpk)] = R.copy($[R.str((R.str($.eqp) + R.str("k")))]);
      $[R.str((R.str($.eqp) + R.str("k")))] = R.copy($.swepk);
      $[R.str($.seqpe)] = R.copy($[R.str((R.str($.eqp) + R.str("e")))]);
      $[R.str((R.str($.eqp) + R.str("e")))] = R.copy($.swepe);
      $[R.str($.seqps)] = R.copy($[R.str((R.str($.eqp) + R.str("s")))]);
      $[R.str((R.str($.eqp) + R.str("s")))] = R.copy($.sweps);
      $[R.str($.seqpsk)] = R.copy($[R.str((R.str($.eqp) + R.str("sk")))]);
      $[R.str((R.str($.eqp) + R.str("sk")))] = R.copy($.swepsk);
      $[R.str($.seqpara)] = R.copy($[R.str((R.str($.eqp) + R.str("para")))]);
      $[R.str((R.str($.eqp) + R.str("para")))] = R.copy($.sweppara);
      $.sweplog = "";
      if (R.bool(!R.bool($.no_wepflag))) {
        $.sweplog=event("putWeaponAway",{item:'<span class="yellow">'+R.str($.wep2)+'</span>'});
      }
      if (R.bool(!R.bool($.no_swepflag))) {
        $.sweplog=R.bool($.no_wepflag)?event("drawWeaponNow",{item:'<span class="yellow">'+R.str($.wep)+'</span>'}):event("swapTwoWeapons",{old:'<span class="yellow">'+R.str($.wep2)+'</span>',next:'<span class="yellow">'+R.str($.wep)+'</span>'});
      }
      if (R.bool(!R.bool($.sweplog))) {
        R.modify(R.slot($, "log"), ".", "⟪022717⟫<br>");
      } else {
        R.modify(R.slot($,"log"),".",$.sweplog+"<br>");
      }
      if (R.bool(R.eq(R.int((R.lookup($.data, "nick", true) ?? 0)), 115, true))) {
        c.f.title_reward_weapon(R.slot($, "data"));
      }
      c.f.process_set_item_effects(R.slot($, "data"), true);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("destory_single_equip", function rule_destory_single_equip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","equip"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.equip_list = R.copy(c.f.get_equip_list());
      if (R.bool(c.f.in_array($.equip, $.equip_list))) {
        R.child(R.slot($, "pa"), $.equip).value = R.copy((R.child(R.slot($, "pa"), (R.str($.equip) + R.str("k"))).value = R.copy((R.child(R.slot($, "pa"), (R.str($.equip) + R.str("sk"))).value = R.copy((R.child(R.slot($, "pa"), (R.str($.equip) + R.str("para"))).value = ""))))));
        R.child(R.slot($, "pa"), (R.str($.equip) + R.str("e"))).value = R.copy((R.child(R.slot($, "pa"), (R.str($.equip) + R.str("s"))).value = 0));
        c.f.reload_equip_items(R.slot($, "pa"));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪022718⟫");
        return null;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("destory_single_item", function rule_destory_single_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","i","costlog"], [0]);
    if (_args.length <= 2) $.costlog = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.item_list = R.copy(c.f.range(0, 6));
      if (R.bool(c.f.in_array($.i, $.item_list))) {
        if (R.bool($.costlog)) {
          R.modify(R.slot($,"log"),".",event("stackExhausted",{item:'<span class="red">'+R.str(R.at($.pa,"itm"+R.str($.i)))+'</span>'})+"<br>");
        }
        R.child(R.slot($, "pa"), (R.str("itm") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itmpara") + R.str($.i))).value = ""))))));
        R.child(R.slot($, "pa"), (R.str("itme") + R.str($.i))).value = R.copy((R.child(R.slot($, "pa"), (R.str("itms") + R.str($.i))).value = 0));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪022718⟫");
        return null;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("reload_equip_items", function rule_reload_equip_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      R.alias(R.slot($, "nowep"), R.slot(c.globals, "nowep"));
      R.alias(R.slot($, "noarb"), R.slot(c.globals, "noarb"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool(!R.bool(R.lookup($.pa, "wep"))) || R.bool((R.bool(!R.bool(R.lookup($.pa, "weps"))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true))))))) {
        R.child(R.slot($, "pa"), "wep").value = R.copy($.nowep);
        R.child(R.slot($, "pa"), "wepk").value = "WN";
        R.child(R.slot($, "pa"), "wepe").value = 0;
        R.child(R.slot($, "pa"), "weps").value = R.copy($.nosta);
        R.child(R.slot($, "pa"), "wepsk").value = "";
        R.child(R.slot($, "pa"), "weppara").value = "";
      }
      if (R.bool((R.bool(!R.bool(R.lookup($.pa, "arb"))) || R.bool((R.bool(!R.bool(R.lookup($.pa, "arbs"))) && R.bool(!R.eq(R.at($.pa, "arbs"), $.nosta, true))))))) {
        R.child(R.slot($, "pa"), "arb").value = R.copy($.noarb);
        R.child(R.slot($, "pa"), "arbk").value = "DN";
        R.child(R.slot($, "pa"), "arbe").value = 0;
        R.child(R.slot($, "pa"), "arbs").value = R.copy($.nosta);
        R.child(R.slot($, "pa"), "arbsk").value = "";
        R.child(R.slot($, "pa"), "arbpara").value = "";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("reload_set_items", function rule_reload_set_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
    try {
      c.f.process_set_item_effects(R.slot($, "pa"));
      const _loop5Source = c.f.get_equip_list();
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.eqp = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str($.eqp) + R.str("sk")))))) && R.bool(c.f.in_array("V", c.f.get_itmsk_array(R.at($.pa, (R.str($.eqp) + R.str("sk"))))))))) {
          $.cursed_flag = 1;
        }
      }
      if (R.bool(($.cursed_flag != null))) {
        if (R.bool(c.f.check_skill_unlock("inf_cursed", $.pa))) {
          c.f.getclubskill("inf_cursed", R.child(R.slot($, "pa"), "clbpara"));
        }
      } else {
        if (R.bool(!R.bool(c.f.check_skill_unlock("inf_cursed", $.pa)))) {
          c.f.lostclubskill("inf_cursed", R.child(R.slot($, "pa"), "clbpara"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_item_edit_event", function rule_check_item_edit_event(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","event"], [1]);
    try {
      $.flag = 0;
      if (R.bool(R.eq($.event, "c8_infilt"))) {
        _loop6: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itms") + R.str($.i))))))) {
            if (R.bool(R.eq(c.f.strpos(R.at($.pd, (R.str("itmk") + R.str($.i))), "H"), 0, true))) {
              R.child(R.slot($, "pd"), (R.str("itmk") + R.str($.i))).value = R.copy(c.f.str_replace("H", "P", R.at($.pd, (R.str("itmk") + R.str($.i)))));
              R.child(R.slot($, "pd"), (R.str("itmsk") + R.str($.i))).value = R.copy(R.at($.pa, "pid"));
              $.flag = 1;
            }
          }
        }
      } else if (R.bool(R.eq($.event, "tl_cursetouch"))) {
        _loop7: for (($.i = 1); R.bool(((R.cmp($.i, 12) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.curse_id = R.copy(c.f.rand(1, 12));
          if (R.bool((R.cmp($.curse_id, 6) <= 0))) {
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itms") + R.str($.i)))))) && R.bool(R.eq(c.f.strpos(R.at($.pd, (R.str("itmsk") + R.str($.i))), "V"), false, true))))) {
              R.modify(R.child(R.slot($, "pd"), (R.str("itmsk") + R.str($.i))), ".", "V");
              $.flag = 1;
            }
          } else {
            $.curse_equipment = R.copy(R.at(R.list(["wep", "arb", "arh", "ara", "arf", "art"]), (R.num($.curse_id) - R.num(7))));
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, $.curse_equipment)))) && R.bool(R.eq(c.f.strpos(R.at($.pd, (R.str($.curse_equipment) + R.str("sk"))), "V"), false, true))))) {
              R.modify(R.child(R.slot($, "pd"), (R.str($.curse_equipment) + R.str("sk"))), ".", "V");
              $.flag = 1;
            }
          }
          if (R.bool(R.eq($.flag, 1))) {
            break _loop7;
          }
        }
      }
      return $.flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("weapon_loss", function rule_weapon_loss(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","hurtvalue","force_imp","check_sk"], [0]);
    if (_args.length <= 2) $.force_imp = 0;
    if (_args.length <= 3) $.check_sk = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "wepimprate"), R.slot(c.globals, "wepimprate"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.hurtvalue, 0) > 0)) && R.bool(!R.bool($.force_imp)))) && R.bool(c.f.function_exists("elevator_has_skill")))) && R.bool(c.f.elevator_has_skill($.pa, 532)))) && R.bool(!R.bool(c.f.in_array(R.at($.pa, "wep_kind"), R.list(["G", "J", "C", "D", "F", "B"]), true)))))) {
        return null;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.force_imp)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_wpg")))))) && R.bool(c.f.preg_match("/^W[GJ]/", R.at($.pa, "wepk"))))) && R.bool(c.f.function_exists("elevator_has_skill")))) && R.bool(c.f.elevator_has_skill($.pa, 422))))) {
        $.force_imp = 1;
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.force_imp)) && R.bool((R.cmp($.hurtvalue, 0) > 0)))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "fcg_battle")))))) && R.bool(c.f.fcg_attuned($.pa, "W"))))) {
        $.hurtvalue = R.add(c.f.floor(R.arithmetic($.hurtvalue, "/", 2)), (R.bool((R.bool(R.arithmetic($.hurtvalue, "%", 2)) && R.bool(c.f.mt_rand(0, 1)))) ? 1 : 0));
      }
      if (R.bool((R.bool(R.eq(R.at($.pa, "pass"), "bot")) && R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))))) {
        $.hurtvalue = 0;
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool($.force_imp)) && R.bool((R.cmp($.hurtvalue, 0) > 0)))) && R.bool(R.eq(R.at($.pa, "wep"), "⟦i00859⟧", true)))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta)))) && R.bool((R.cmp($.hurtvalue, R.at($.pa, "weps")) >= 0)))) && R.bool(c.f.set_skill_equipped($.pa, "set_ete"))))) {
        $.hurtvalue = (R.num(R.at($.pa, "weps")) - R.num(1));
      }
      if (R.bool((R.bool($.hurtvalue) && R.bool(!R.eq(R.at($.pa, "wep_kind"), "N"))))) {
        $.wep_loss_flag = 0;
        $.wep_imp = R.copy(R.at($.wepimprate, R.at($.pa, "wep_kind")));
        if (R.bool((R.bool((R.cmp($.wep_imp, 0) > 0)) || R.bool($.force_imp)))) {
          if (R.bool((R.bool(R.eq(R.at($.pa, "weps"), $.nosta)) || R.bool($.force_imp)))) {
            R.child(R.slot($, "pa"), "wepe").value = R.copy(c.f.max(0, (R.num(R.at($.pa, "wepe")) - R.num($.hurtvalue))));
            if (R.bool(!R.bool(R.at($.pa, "type")))) {
              if (R.bool((R.cmp($.hurtvalue, 0) > 0))) {
                R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("attackLoss",R.at($.pa,"nm"),{item:R.at($.pa,"wep"),amount:$.hurtvalue}))+'</span>'+"<br>");
              } else {
                R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("battleStrength",{whose:possessive(R.at($.pa,"nm"),true),item:R.at($.pa,"wep"),amount:c.f.abs($.hurtvalue)}))+'</span>'+"<br>");
              }
            }
          } else {
            R.child(R.slot($, "pa"), "weps").value = R.copy(c.f.max(0, (R.num(R.at($.pa, "weps")) - R.num($.hurtvalue))));
            if (R.bool(!R.bool(R.at($.pa, "type")))) {
              if (R.bool((R.cmp($.hurtvalue, 0) > 0))) {
                R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("durabilityLoss",R.at($.pa,"nm"),{item:R.at($.pa,"wep"),amount:$.hurtvalue}))+'</span>'+"<br>");
              } else {
                R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("battleRepair",{whose:possessive(R.at($.pa,"nm"),true),item:R.at($.pa,"wep"),amount:c.f.abs($.hurtvalue)}))+'</span>'+"<br>");
              }
            }
          }
          if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "weps"))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true)))) || R.bool(!R.bool(R.lookup($.pa, "wepe")))))) {
            R.modify(R.slot($,"log"),".",asActor("weaponSpent",R.at($.pa,"nm"),{item:'<span class="red">'+R.str(R.at($.pa,"wep"))+'</span>'})+"<br>");
            $.wep_loss_flag = 1;
          }
        } else {
          if (R.bool(!R.eq(R.at($.pa, "weps"), $.nosta))) {
            R.child(R.slot($, "pa"), "weps").value = R.copy(c.f.max(0, (R.num(R.at($.pa, "weps")) - R.num($.hurtvalue))));
            if (R.bool((R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "C")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "D")))) || R.bool(R.eq(R.at($.pa, "wep_kind"), "F"))))) {
              if (R.bool(!R.bool(R.at($.pa, "type")))) {
                if (R.bool((R.cmp($.hurtvalue, 0) > 0))) {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("weaponUse",R.at($.pa,"nm"),{item:R.at($.pa,"wep"),amount:$.hurtvalue}))+'</span>'+"<br>");
                } else {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("weaponCopies",{item:R.at($.pa,"wep"),count:c.f.abs($.hurtvalue)}))+'</span>'+"<br>");
                }
              }
              if (R.bool((R.bool(!R.bool(R.lookup($.pa, "weps"))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true))))) {
                R.modify(R.slot($,"log"),".",asActor("weaponEmpty",R.at($.pa,"nm"),{item:'<span class="red">'+R.str(R.at($.pa,"wep"))+'</span>'})+"<br>");
                $.wep_loss_flag = 1;
              }
            } else if (R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))) {
              if (R.bool(!R.bool(R.at($.pa, "type")))) {
                if (R.bool((R.cmp($.hurtvalue, 0) > 0))) {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("ammoLoss",R.at($.pa,"nm"),{item:R.at($.pa,"wep"),amount:$.hurtvalue}))+'</span>'+"<br>");
                } else {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("weaponRounds",{item:R.at($.pa,"wep"),count:c.f.abs($.hurtvalue)}))+'</span>'+"<br>");
                }
              }
              if (R.bool((R.bool(!R.bool(R.lookup($.pa, "weps"))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true))))) {
                R.modify(R.slot($,"log"),".",asActor("outOfAmmo",R.at($.pa,"nm"),{item:'<span class="red">'+R.str(R.at($.pa,"wep"))+'</span>'})+"<br>");
                R.child(R.slot($, "pa"), "weps").value = R.copy($.nosta);
              }
            } else if (R.bool(R.eq(R.at($.pa, "wep_kind"), "B"))) {
              if (R.bool(!R.bool(R.at($.pa, "type")))) {
                if (R.bool((R.cmp($.hurtvalue, 0) > 0))) {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("ammoUse",R.at($.pa,"nm"),{item:R.at($.pa,"wep"),amount:$.hurtvalue}))+'</span>'+"<br>");
                } else {
                  R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("newArrows",{item:R.at($.pa,"wep"),amount:c.f.abs($.hurtvalue)}))+'</span>'+"<br>");
                }
              }
              if (R.bool((R.bool(!R.bool(R.lookup($.pa, "weps"))) && R.bool(!R.eq(R.at($.pa, "weps"), $.nosta, true))))) {
                R.modify(R.slot($,"log"),".",asActor("outOfArrows",R.at($.pa,"nm"),{item:'<span class="red">'+R.str(R.at($.pa,"wep"))+'</span>'})+"<br>");
                R.child(R.slot($, "pa"), "weps").value = R.copy($.nosta);
                c.f.wep_b_clean_arrow_name(R.child(R.slot($, "pa"), "wepk"));
                c.f.wep_b_clean_arrow_sk(R.child(R.slot($, "pa"), "wepsk"));
              }
            }
          }
        }
        if (R.bool($.wep_loss_flag)) {
          if (R.bool((R.bool($.check_sk) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "wepsk"))))))) {
            c.f.unset_ex_from_array(R.slot($, "pa"), c.f.get_itmsk_array(R.at($.pa, "wepsk")));
          }
          R.child(R.slot($, "pa"), "wep").value = "⟦i00428⟧";
          R.child(R.slot($, "pa"), "wep_kind").value = "N";
          R.child(R.slot($, "pa"), "wepk").value = "WN";
          R.child(R.slot($, "pa"), "wepe").value = 0;
          R.child(R.slot($, "pa"), "weps").value = R.copy($.nosta);
          R.child(R.slot($, "pa"), "wepsk").value = "";
          R.child(R.slot($, "pa"), "weppara").value = "";
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "setitems"))))) {
            c.f.process_set_item_effects(R.slot($, "pa"));
          }
          return (-R.num(1));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("armor_hurt", function rule_armor_hurt(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","which","hurtvalue","check_sk"], [0]);
    if (_args.length <= 3) $.check_sk = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.cmp($.hurtvalue, 0) > 0)) && R.bool(c.f.function_exists("elevator_has_skill")))) && R.bool(c.f.elevator_has_skill($.pa, 532))))) {
        return null;
      }
      if (R.bool((R.bool((R.bool((R.cmp($.hurtvalue, 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "fcg_battle")))))) && R.bool(c.f.fcg_attuned($.pa, "W"))))) {
        $.hurtvalue = R.add(c.f.floor(R.arithmetic($.hurtvalue, "/", 2)), (R.bool((R.bool(R.arithmetic($.hurtvalue, "%", 2)) && R.bool(c.f.mt_rand(0, 1)))) ? 1 : 0));
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str($.which) + R.str("s")))))) && R.bool(!R.bool(!R.bool($.hurtvalue)))))) {
        $.nm = R.copy((R.lookup($.pa, "nm", true) ?? "⟦v00003⟧"));
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq($.which, "art")) && R.bool(!R.eq(R.at($.pa, (R.str($.which) + R.str("s"))), $.nosta)))) && R.bool((R.cmp($.hurtvalue, R.at($.pa, (R.str($.which) + R.str("s")))) >= 0)))) && R.bool(R.eq(c.objects.position(R.at($.pa, $.which), "eternal"), 0, true)))) && R.bool(c.f.set_skill_equipped($.pa, "set_ete"))))) {
          $.hurtvalue = (R.num(R.at($.pa, (R.str($.which) + R.str("s")))) - R.num(1));
          if (R.bool(!R.bool($.hurtvalue))) {
            return 0;
          }
        }
        if (R.bool(R.eq(R.at($.pa, (R.str($.which) + R.str("s"))), $.nosta))) {
          R.child(R.slot($, "pa"), (R.str($.which) + R.str("s"))).value = R.copy($.hurtvalue);
        }
        $.x = R.copy(c.f.min(R.at($.pa, (R.str($.which) + R.str("s"))), $.hurtvalue));
        R.child(R.slot($, "pa"), (R.str($.which) + R.str("s"))).value = (R.num(R.at($.pa, (R.str($.which) + R.str("s")))) - R.num($.x));
        if (R.bool(!R.bool(R.at($.pa, "type")))) {
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("armorLoss",$.nm,{item:R.at($.pa,$.which),amount:$.x}))+'</span>'+"<br>");
        }
        if (R.bool((R.cmp(R.at($.pa, (R.str($.which) + R.str("s"))), 0) <= 0))) {
          R.modify(R.slot($,"log"),".",asActor("armorSpent",$.nm,{item:'<span class="red">'+R.str(R.at($.pa,$.which))+'</span>'})+"<br>");
          if (R.bool((R.bool($.check_sk) && R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str($.which) + R.str("sk"))))))))) {
            c.f.unset_ex_from_array(R.slot($, "pa"), c.f.get_itmsk_array(R.at($.pa, (R.str($.which) + R.str("sk")))));
          }
          if (R.bool(R.eq($.which, "arb"))) {
            R.child(R.slot($, "pa"), $.which).value = "⟦i02635⟧";
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("k"))).value = "DN";
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("e"))).value = 0;
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("s"))).value = R.copy($.nosta);
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("sk"))).value = "";
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("para"))).value = "";
          } else {
            R.child(R.slot($, "pa"), $.which).value = R.copy((R.child(R.slot($, "pa"), (R.str($.which) + R.str("k"))).value = R.copy((R.child(R.slot($, "pa"), (R.str($.which) + R.str("sk"))).value = ""))));
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("para"))).value = "";
            R.child(R.slot($, "pa"), (R.str($.which) + R.str("e"))).value = R.copy((R.child(R.slot($, "pa"), (R.str($.which) + R.str("s"))).value = 0));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "setitems"))))) {
            c.f.process_set_item_effects(R.slot($, "pa"));
          }
          return (-R.num(1));
        }
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("unset_ex_from_array", function rule_unset_ex_from_array(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","exarr"], [0]);
    try {
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_keys")))) && R.bool(!R.bool(!R.bool($.exarr)))))) {
        const _loop8Source = $.exarr;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.ex = R.copy(_loop8Source[_loop8Key]);
          if (R.bool(c.f.in_array($.ex, R.at($.pa, "ex_keys")))) {
            R.remove(R.at($.pa, "ex_keys"), c.f.array_search($.ex, R.at($.pa, "ex_keys")));
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("wep_b_clean_arrow_name", function rule_wep_b_clean_arrow_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmk"], [0]);
    try {
      if (R.bool(R.eq(c.f.strpos($.itmk, "|"), false, true))) {
        return "";
      }
      $.ofs = R.copy(c.f.strpos($.itmk, "|"));
      $.ret = R.copy(c.f.substr($.itmk, R.add($.ofs, 1)));
      $.itmk = R.copy(c.f.substr($.itmk, 0, $.ofs));
      return $.ret;
      return null;
    } finally { R.release($); }
  });
  c.declare("wep_b_clean_arrow_sk", function rule_wep_b_clean_arrow_sk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmsk"], [0]);
    try {
      if (R.bool(R.eq(c.f.strpos($.itmsk, "|"), false, true))) {
        return "";
      }
      if (R.bool(R.arithmetic(c.f.substr_count($.itmsk, "|"), "%", 2))) {
        R.modify(R.slot($, "itmsk"), ".", "|");
      }
      c.f.preg_match("/\\|.*\\|/s", $.itmsk, R.slot($, "matches"));
      $.ret = "";
      if (R.bool(!R.bool(!R.bool($.matches)))) {
        $.itmsk = R.copy(c.f.preg_replace("/\\|.*?\\|/s", "", $.itmsk));
        $.ret = R.copy(c.f.substr(R.at($.matches, 0), 1, (-R.num(1))));
      }
      return $.ret;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent_minion.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/setitems.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club24.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/race.func.php")), $, true, true);
  return 1;
}
