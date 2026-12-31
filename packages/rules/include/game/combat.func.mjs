import {npcCaption} from "../../../engine/combat-text.mjs"
import {asActor} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/combat.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("combat", function rule_combat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active","wep_kind"]);
    if (_args.length <= 0) $.active = 1;
    if (_args.length <= 1) $.wep_kind = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "message"), R.slot(c.globals, "message"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "w_log"), R.slot(c.globals, "w_log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
      R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "lvl"), R.slot(c.globals, "lvl"));
      R.alias(R.slot($, "exp"), R.slot(c.globals, "exp"));
      R.alias(R.slot($, "killnum"), R.slot(c.globals, "killnum"));
      R.alias(R.slot($, "bid"), R.slot(c.globals, "bid"));
      R.alias(R.slot($, "tactic"), R.slot(c.globals, "tactic"));
      R.alias(R.slot($, "pose"), R.slot(c.globals, "pose"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "edata"), R.slot(c.globals, "edata"));
      R.alias(R.slot($, "w_pid"), R.slot(c.globals, "w_pid"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      R.alias(R.slot($, "w_pass"), R.slot(c.globals, "w_pass"));
      R.alias(R.slot($, "w_type"), R.slot(c.globals, "w_type"));
      R.alias(R.slot($, "w_endtime"), R.slot(c.globals, "w_endtime"));
      R.alias(R.slot($, "w_deathtime"), R.slot(c.globals, "w_deathtime"));
      R.alias(R.slot($, "w_gd"), R.slot(c.globals, "w_gd"));
      R.alias(R.slot($, "w_sNo"), R.slot(c.globals, "w_sNo"));
      R.alias(R.slot($, "w_icon"), R.slot(c.globals, "w_icon"));
      R.alias(R.slot($, "w_club"), R.slot(c.globals, "w_club"));
      R.alias(R.slot($, "w_hp"), R.slot(c.globals, "w_hp"));
      R.alias(R.slot($, "w_mhp"), R.slot(c.globals, "w_mhp"));
      R.alias(R.slot($, "w_sp"), R.slot(c.globals, "w_sp"));
      R.alias(R.slot($, "w_msp"), R.slot(c.globals, "w_msp"));
      R.alias(R.slot($, "w_att"), R.slot(c.globals, "w_att"));
      R.alias(R.slot($, "w_def"), R.slot(c.globals, "w_def"));
      R.alias(R.slot($, "w_pls"), R.slot(c.globals, "w_pls"));
      R.alias(R.slot($, "w_lvl"), R.slot(c.globals, "w_lvl"));
      R.alias(R.slot($, "w_exp"), R.slot(c.globals, "w_exp"));
      R.alias(R.slot($, "w_money"), R.slot(c.globals, "w_money"));
      R.alias(R.slot($, "w_bid"), R.slot(c.globals, "w_bid"));
      R.alias(R.slot($, "w_inf"), R.slot(c.globals, "w_inf"));
      R.alias(R.slot($, "w_rage"), R.slot(c.globals, "w_rage"));
      R.alias(R.slot($, "w_pose"), R.slot(c.globals, "w_pose"));
      R.alias(R.slot($, "w_tactic"), R.slot(c.globals, "w_tactic"));
      R.alias(R.slot($, "w_killnum"), R.slot(c.globals, "w_killnum"));
      R.alias(R.slot($, "w_state"), R.slot(c.globals, "w_state"));
      R.alias(R.slot($, "w_wp"), R.slot(c.globals, "w_wp"));
      R.alias(R.slot($, "w_wk"), R.slot(c.globals, "w_wk"));
      R.alias(R.slot($, "w_wg"), R.slot(c.globals, "w_wg"));
      R.alias(R.slot($, "w_wc"), R.slot(c.globals, "w_wc"));
      R.alias(R.slot($, "w_wd"), R.slot(c.globals, "w_wd"));
      R.alias(R.slot($, "w_wf"), R.slot(c.globals, "w_wf"));
      R.alias(R.slot($, "w_teamID"), R.slot(c.globals, "w_teamID"));
      R.alias(R.slot($, "w_teamPass"), R.slot(c.globals, "w_teamPass"));
      R.alias(R.slot($, "w_wep"), R.slot(c.globals, "w_wep"));
      R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
      R.alias(R.slot($, "w_wepe"), R.slot(c.globals, "w_wepe"));
      R.alias(R.slot($, "w_weps"), R.slot(c.globals, "w_weps"));
      R.alias(R.slot($, "w_arb"), R.slot(c.globals, "w_arb"));
      R.alias(R.slot($, "w_arbk"), R.slot(c.globals, "w_arbk"));
      R.alias(R.slot($, "w_arbe"), R.slot(c.globals, "w_arbe"));
      R.alias(R.slot($, "w_arbs"), R.slot(c.globals, "w_arbs"));
      R.alias(R.slot($, "w_arh"), R.slot(c.globals, "w_arh"));
      R.alias(R.slot($, "w_arhk"), R.slot(c.globals, "w_arhk"));
      R.alias(R.slot($, "w_arhe"), R.slot(c.globals, "w_arhe"));
      R.alias(R.slot($, "w_arhs"), R.slot(c.globals, "w_arhs"));
      R.alias(R.slot($, "w_ara"), R.slot(c.globals, "w_ara"));
      R.alias(R.slot($, "w_arak"), R.slot(c.globals, "w_arak"));
      R.alias(R.slot($, "w_arae"), R.slot(c.globals, "w_arae"));
      R.alias(R.slot($, "w_aras"), R.slot(c.globals, "w_aras"));
      R.alias(R.slot($, "w_arf"), R.slot(c.globals, "w_arf"));
      R.alias(R.slot($, "w_arfk"), R.slot(c.globals, "w_arfk"));
      R.alias(R.slot($, "w_arfe"), R.slot(c.globals, "w_arfe"));
      R.alias(R.slot($, "w_arfs"), R.slot(c.globals, "w_arfs"));
      R.alias(R.slot($, "w_art"), R.slot(c.globals, "w_art"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "w_arte"), R.slot(c.globals, "w_arte"));
      R.alias(R.slot($, "w_arts"), R.slot(c.globals, "w_arts"));
      R.alias(R.slot($, "w_itm0"), R.slot(c.globals, "w_itm0"));
      R.alias(R.slot($, "w_itmk0"), R.slot(c.globals, "w_itmk0"));
      R.alias(R.slot($, "w_itme0"), R.slot(c.globals, "w_itme0"));
      R.alias(R.slot($, "w_itms0"), R.slot(c.globals, "w_itms0"));
      R.alias(R.slot($, "w_itm1"), R.slot(c.globals, "w_itm1"));
      R.alias(R.slot($, "w_itmk1"), R.slot(c.globals, "w_itmk1"));
      R.alias(R.slot($, "w_itme1"), R.slot(c.globals, "w_itme1"));
      R.alias(R.slot($, "w_itms1"), R.slot(c.globals, "w_itms1"));
      R.alias(R.slot($, "w_itm2"), R.slot(c.globals, "w_itm2"));
      R.alias(R.slot($, "w_itmk2"), R.slot(c.globals, "w_itmk2"));
      R.alias(R.slot($, "w_itme2"), R.slot(c.globals, "w_itme2"));
      R.alias(R.slot($, "w_itms2"), R.slot(c.globals, "w_itms2"));
      R.alias(R.slot($, "w_itm3"), R.slot(c.globals, "w_itm3"));
      R.alias(R.slot($, "w_itmk3"), R.slot(c.globals, "w_itmk3"));
      R.alias(R.slot($, "w_itme3"), R.slot(c.globals, "w_itme3"));
      R.alias(R.slot($, "w_itms3"), R.slot(c.globals, "w_itms3"));
      R.alias(R.slot($, "w_itm4"), R.slot(c.globals, "w_itm4"));
      R.alias(R.slot($, "w_itmk4"), R.slot(c.globals, "w_itmk4"));
      R.alias(R.slot($, "w_itme4"), R.slot(c.globals, "w_itme4"));
      R.alias(R.slot($, "w_itms4"), R.slot(c.globals, "w_itms4"));
      R.alias(R.slot($, "w_itm5"), R.slot(c.globals, "w_itm5"));
      R.alias(R.slot($, "w_itmk5"), R.slot(c.globals, "w_itmk5"));
      R.alias(R.slot($, "w_itme5"), R.slot(c.globals, "w_itme5"));
      R.alias(R.slot($, "w_itms5"), R.slot(c.globals, "w_itms5"));
      R.alias(R.slot($, "w_itm6"), R.slot(c.globals, "w_itm6"));
      R.alias(R.slot($, "w_itmk6"), R.slot(c.globals, "w_itmk6"));
      R.alias(R.slot($, "w_itme6"), R.slot(c.globals, "w_itme6"));
      R.alias(R.slot($, "w_itms6"), R.slot(c.globals, "w_itms6"));
      R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
      R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
      R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
      R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
      R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
      R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
      R.alias(R.slot($, "w_itmsk0"), R.slot(c.globals, "w_itmsk0"));
      R.alias(R.slot($, "w_itmsk1"), R.slot(c.globals, "w_itmsk1"));
      R.alias(R.slot($, "w_itmsk2"), R.slot(c.globals, "w_itmsk2"));
      R.alias(R.slot($, "w_itmsk3"), R.slot(c.globals, "w_itmsk3"));
      R.alias(R.slot($, "w_itmsk4"), R.slot(c.globals, "w_itmsk4"));
      R.alias(R.slot($, "w_itmsk5"), R.slot(c.globals, "w_itmsk5"));
      R.alias(R.slot($, "w_itmsk6"), R.slot(c.globals, "w_itmsk6"));
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "w_combat_inf"), R.slot(c.globals, "w_combat_inf"));
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "w_rp"), R.slot(c.globals, "w_rp"));
      R.alias(R.slot($, "action"), R.slot(c.globals, "action"));
      R.alias(R.slot($, "w_action"), R.slot(c.globals, "w_action"));
      R.alias(R.slot($, "achievement"), R.slot(c.globals, "achievement"));
      R.alias(R.slot($, "w_achievement"), R.slot(c.globals, "w_achievement"));
      R.alias(R.slot($, "skills"), R.slot(c.globals, "skills"));
      R.alias(R.slot($, "w_skills"), R.slot(c.globals, "w_skills"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "w_skillpoint"), R.slot(c.globals, "w_skillpoint"));
      R.alias(R.slot($, "clubpara"), R.slot(c.globals, "clubpara"));
      R.alias(R.slot($, "w_clubpara"), R.slot(c.globals, "w_clubpara"));
      $.battle_title = "⟪010186⟫";
      if (R.bool(!R.bool($.wep_kind))) {
        $.w1 = R.copy(c.f.substr($.wepk, 1, 1));
        $.w2 = R.copy(c.f.substr($.wepk, 2, 1));
        if (R.bool((R.bool((R.bool(R.eq($.w1, "G")) || R.bool(R.eq($.w1, "J")))) && R.bool(R.eq($.weps, $.nosta))))) {
          $.wep_kind = R.copy((R.bool($.w2) ? $.w2 : "P"));
        } else {
          $.wep_kind = R.copy($.w1);
        }
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.wepk, $.wep_kind), false, true)) && R.bool(!R.eq($.wep_kind, "back"))))) {
        $.wep_kind = R.copy(c.f.substr($.wepk, 1, 1));
      }
      $.wep_temp = R.copy($.wep);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
      if (R.bool($.active)) {
        if (R.bool(R.eq($.wep_kind, "back"))) {
          R.modify(R.slot($, "log"), ".", "⟪019469⟫");
          $.action = "";
          $.mode = "command";
          return null;
        }
        $.enemyid = R.copy((R.bool($.active) ? c.f.str_replace("enemy", "", $.action) : $.bid));
        if (R.bool((R.bool(!R.bool($.enemyid)) || R.bool(R.eq(c.f.strpos($.action, "enemy"), false, true))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019470⟫</span><br>");
          $.action = "";
          $.mode = "command";
          return null;
        }
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.enemyid) + "'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", "⟪019167⟫<br>");
          $.action = "";
          $.mode = "command";
          return null;
        }
        $.edata = R.copy($.db.fetch_array($.result));
        if (R.bool(!R.eq(R.at($.edata, "pls"), $.pls))) {
          R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
          const _loop1Source = $.hplsinfo;
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.hgroup = _loop1Key;
            $.hpls = R.copy(_loop1Source[_loop1Key]);
            R.modify(R.slot($, "plsinfo"), "+", $.hpls);
          }
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str(npcCaption($.edata)))) + R.str(("</span>⟪019168⟫<span class=\"yellow\">" + R.str(R.at($.plsinfo, $.pls)) + "</span>⟪025703⟫<br>"))));
          $.action = "";
          $.mode = "command";
          return null;
        } else if (R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))) {
          R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
          R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"red\">") + R.str(npcCaption($.edata)))) + R.str("</span>⟪019471⟫<br>")));
          if (R.bool((R.bool((R.cmp(R.at($.edata, "endtime"), (R.num($.now) - R.num($.corpseprotect))) < 0)) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
            $.action = (R.str("corpse") + R.str(R.at($.edata, "pid")));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
            c.f.findcorpse(R.slot($, "edata"));
          }
          return null;
        }
        if (R.bool($.message)) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("tauntOut",{enemy:R.str(npcCaption($.edata)),text:R.str($.message)}))+'</span>'+"<br>");
          if (R.bool(!R.bool(R.at($.edata, "type")))) {
            $.w_log = '<span class="lime">'+R.str(event("tauntIn",{enemy:R.str($.name),text:R.str($.message)}))+'</span>'+"<br>";
            c.f.logsave(R.at($.edata, "pid"), $.now, $.w_log, "c");
          }
        }
        R.extract($, $.edata, c.constant("EXTR_PREFIX_ALL"), "w");
        c.f.init_battle(1);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/attr.func.php")), $, true, false);
        R.modify(R.slot($,"log"),".",event("openAttack",{enemy:'<span class="red">'+R.str($.w_name)+'</span>'})+"<br>");
        $.att_dmg = R.copy(c.f.attack($.wep_kind, 1));
        R.alias(R.slot($, "ggflag"), R.slot(c.globals, "ggflag"));
        if (R.bool($.ggflag)) {
          return null;
        }
        R.modify(R.slot($, "w_hp"), "-", $.att_dmg);
        if (R.bool((R.bool((R.bool((R.cmp($.w_hp, 0) > 0)) && R.bool(!R.eq($.w_tactic, 4)))) && R.bool(!R.eq($.w_pose, 5))))) {
          R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
          $.w_w1 = R.copy(c.f.substr($.w_wepk, 1, 1));
          $.w_w2 = R.copy(c.f.substr($.w_wepk, 2, 1));
          if (R.bool((R.bool((R.bool(R.eq($.w_w1, "G")) || R.bool(R.eq($.w_w1, "J")))) && R.bool(R.eq($.w_weps, $.nosta))))) {
            $.w_wep_kind = R.copy((R.bool($.w_w2) ? $.w_w2 : "P"));
          } else {
            $.w_wep_kind = R.copy($.w_w1);
          }
          if (R.bool((R.bool((R.cmp(R.at($.rangeinfo, $.wep_kind), R.at($.rangeinfo, $.w_wep_kind)) <= 0)) && R.bool(!R.eq(R.at($.rangeinfo, $.wep_kind), 0, true))))) {
            $.counter = R.copy(c.f.get_counter($.w_wep_kind, $.w_tactic, $.w_club, $.w_inf));
            R.modify(R.slot($, "counter"), "*", c.f.get_clubskill_bonus_counter($.w_club, $.w_skills, "w_", $.club, $.skills, ""));
            $.counter_dice = R.copy(c.f.rand(0, 99));
            if (R.bool((R.cmp($.counter_dice, $.counter) < 0))) {
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.w_name) + "⟪019476⟫</span><br>"));
              R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "defend"));
              $.def_dmg = R.copy(c.f.defend($.w_wep_kind));
            } else {
              R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "escape"));
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.w_name) + "⟪019477⟫</span><br>"));
            }
          } else {
            R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "cannot"));
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.w_name) + "⟪019478⟫</span><br>"));
          }
        } else if (R.bool((R.cmp($.w_hp, 0) > 0))) {
          R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.w_name) + "⟪019479⟫</span><br>"));
        }
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.bid) + "'")));
        $.edata = R.copy($.db.fetch_array($.result));
        R.extract($, $.edata, c.constant("EXTR_PREFIX_ALL"), "w");
        c.f.init_battle(1);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/attr.func.php")), $, true, false);
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.w_name) + "</span>⟪019480⟫<br>"));
        R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "attack"));
        c.f.npc_changewep();
        $.w_w1 = R.copy(c.f.substr($.w_wepk, 1, 1));
        $.w_w2 = R.copy(c.f.substr($.w_wepk, 2, 1));
        if (R.bool((R.bool((R.bool(R.eq($.w_w1, "G")) || R.bool(R.eq($.w_w1, "J")))) && R.bool(R.eq($.w_weps, $.nosta))))) {
          $.w_wep_kind = R.copy((R.bool($.w_w2) ? $.w_w2 : "P"));
        } else {
          $.w_wep_kind = R.copy($.w_w1);
        }
        $.def_dmg = R.copy(c.f.defend($.w_wep_kind, 1));
        if (R.bool((R.bool((R.bool((R.cmp($.hp, 0) > 0)) && R.bool(!R.eq($.tactic, 4)))) && R.bool(!R.eq($.pose, 5))))) {
          R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
          if (R.bool((R.bool((R.cmp(R.at($.rangeinfo, $.wep_kind), R.at($.rangeinfo, $.w_wep_kind)) >= 0)) && R.bool(!R.eq(R.at($.rangeinfo, $.w_wep_kind), 0, true))))) {
            $.counter = R.copy(c.f.get_counter($.wep_kind, $.tactic, $.club, $.inf));
            R.modify(R.slot($, "counter"), "*", c.f.get_clubskill_bonus_counter($.club, $.skills, "", $.w_club, $.w_skills, "w_"));
            $.counter_dice = R.copy(c.f.rand(0, 99));
            if (R.bool((R.cmp($.counter_dice, $.counter) < 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019481⟫</span><br>");
              $.wep_kind = R.copy(c.f.substr($.wepk, 1, 1));
              $.att_dmg = R.copy(c.f.attack($.wep_kind));
              R.modify(R.slot($, "w_hp"), "-", $.att_dmg);
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019482⟫</span><br>");
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019483⟫</span><br>");
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019484⟫</span><br>");
        }
      }
      if (R.bool((R.bool(R.eq($.hp, 0)) && R.bool(!R.bool($.w_action))))) {
        $.w_action = (R.str("pacorpse") + R.str($.pid));
      }
      c.f.w_save($.w_pid);
      $.att_dmg = R.copy((R.bool($.att_dmg) ? $.att_dmg : 0));
      $.def_dmg = R.copy((R.bool($.def_dmg) ? $.def_dmg : 0));
      if (R.bool(!R.bool($.w_type))) {
        $.w_inf_log = "";
        if (R.bool($.w_combat_inf)) {
          R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
          const _loop2Source = $.exdmginf;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.inf_ky = _loop2Key;
            $.w_inf_words = R.copy(_loop2Source[_loop2Key]);
            if (R.bool(!R.eq(c.f.strpos($.w_combat_inf, $.inf_ky), false, true))) {
              R.modify(R.slot($,"w_inf_log"),".",event("combatInjury",{status:R.str($.w_inf_words)})+"<br>");
            }
          }
        }
        if (R.bool($.active)) {
          $.w_log = event("ambushLog",{weapon:'<span class="red">'+R.str($.wep_temp)+'</span>',enemy:'<span class="yellow">'+R.str($.name)+'</span>'})+"<br>"+event("counterLog",{taken:'<span class="yellow">'+R.str($.att_dmg)+'</span>',dealt:'<span class="yellow">'+R.str($.def_dmg)+'</span>'})+"<br>"+R.str($.w_inf_log);
        } else {
          $.w_log = event("initiativeLog",{weapon:'<span class="red">'+R.str($.wep_temp)+'</span>',enemy:'<span class="yellow">'+R.str($.name)+'</span>'})+"<br>"+event("strikeLog",{dealt:'<span class="yellow">'+R.str($.def_dmg)+'</span>',taken:'<span class="yellow">'+R.str($.att_dmg)+'</span>'})+"<br>"+R.str($.w_inf_log);
        }
        if (R.bool(R.eq($.hp, 0))) {
          R.modify(R.slot($,"w_log"),".",'<span class="red">'+R.str(event("combatKill",{enemy:'<span class="yellow">'+R.str($.name)+'</span>'}))+'</span>'+"<br>");
        }
        if (R.bool($.revival_flag)) {
          R.modify(R.slot($,"w_log"),".",'<span class="red">'+R.str(event("combatKill",{enemy:'<span class="yellow">'+R.str($.name)+'</span>'}))+'</span>'+"<br>");
          if (R.bool(R.eq($.revival_flag, 99))) {
            R.modify(R.slot($,"w_log"),".",'<span class="lime">'+R.str(event("combatBomb",{enemy:R.str($.name)}))+'</span>'+"<br>");
          } else if (R.bool(R.eq($.revival_flag, 17))) {
            R.modify(R.slot($,"w_log"),".",'<span class="lime">'+R.str(event("combatAurora",{enemy:R.str($.name)}))+'</span>'+"<br>");
          }
        }
        c.f.logsave($.w_pid, $.now, $.w_log, "b");
      }
      if (R.bool((R.bool((R.cmp($.att_dmg, $.hdamage) > 0)) && R.bool((R.cmp($.att_dmg, $.def_dmg) >= 0))))) {
        $.hdamage = R.copy($.att_dmg);
        $.hplayer = R.copy($.name);
        c.f.save_combatinfo();
      } else if (R.bool((R.bool((R.cmp($.def_dmg, $.hdamage) > 0)) && R.bool(!R.bool($.w_type))))) {
        $.hdamage = R.copy($.def_dmg);
        $.hplayer = R.copy($.w_name);
        c.f.save_combatinfo();
      }
      if (R.bool((R.cmp($.w_hp, 0) <= 0))) {
        if (R.bool((R.bool(R.eq($.w_club, 99)) && R.bool($.w_type)))) {
          R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "death"));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
          $.npcdata = R.copy(c.f.evonpc($.w_type, $.w_name));
          R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.w_name))) + R.str("⟪019501⟫</span><br>")));
          if (R.bool($.npcdata)) {
            c.f.addnews($.now, "evonpc", $.w_name, R.at($.npcdata, "name"), $.name);
            const _loop3Source = $.npcdata;
            _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
              c.tick();
              $.key = _loop3Key;
              $.val = R.copy(_loop3Source[_loop3Key]);
              $[R.str((R.str("w_") + R.str($.key)))] = R.copy($.val);
            }
          }
        } else {
          $.w_bid = R.copy($.pid);
          $.w_hp = 0;
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("combatKill",{enemy:R.str($.w_name)}))+'</span>'+"<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          $.killmsg = R.copy(c.f.kill($.wep_kind, $.w_name, $.w_type, $.w_pid, $.wep_temp, $.revival_flag));
          if (R.bool($.revival_flag)) {
            if (R.bool(R.eq($.revival_flag, 99))) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("combatBomb",{enemy:R.str($.w_name)}))+'</span>'+"<br>");
            } else if (R.bool(R.eq($.revival_flag, 17))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019504⟫</span><br>");
            }
          } else {
            if (R.bool(R.eq($.w_type, 0))) {
              R.increment(R.slot($, "killnum"), 1, true);
            }
            R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "death"));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
            c.f.check_battle_achievement_rev(R.slot($, "pa"), $.pd);
            if (R.bool(!R.bool($.w_type))) {
              if (R.bool((R.cmp($.w_rp, 80) < 0))) {
                $.rpup = 80;
              } else {
                $.rpup = R.copy($.w_rp);
              }
            } else {
              $.rpup = 20;
            }
            if (R.bool(R.eq($.club, 19))) {
              $.rpdec = 30;
              R.modify(R.slot($, "rpdec"), "+", c.f.get_clubskill_rp_dec($.club, $.skills));
              R.modify(R.slot($, "rp"), "+", c.f.round(R.arithmetic((R.num($.rpup) * R.num((R.num(100) - R.num($.rpdec)))), "/", 100)));
            } else {
              R.modify(R.slot($, "rp"), "+", $.rpup);
            }
            if (R.bool($.killmsg)) {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("duelTellSelf",{target:$.w_name,words:$.killmsg}))+'</span>'+"<br>");
            }
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/battle.func.php")), $, true, false);
            $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.w_pid) + "'")));
            $.cdata = R.copy($.db.fetch_array($.result));
            $.action = (R.str("corpse") + R.str(R.at($.edata, "pid")));
            c.f.findcorpse(R.slot($, "cdata"));
            return null;
          }
        }
      }
      if (R.bool($.revival_flag)) {
        R.remove($, "revival_flag");
      }
      $.main = "battle";
      c.f.init_battle(1);
      if (R.bool(!R.eq(c.constant("CURSCRIPT"), "botservice", true))) {
        c.include(c.f.template("battleresult"), $, false, false);
        $.cmd = R.copy(c.f.ob_get_contents());
        c.f.ob_clean();
      }
      $.action = "";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("attack", function rule_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wep_kind","active"]);
    if (_args.length <= 0) $.wep_kind = "N";
    if (_args.length <= 1) $.active = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "infobbs"), R.slot(c.globals, "infobbs"));
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      R.alias(R.slot($, "wepimprate"), R.slot(c.globals, "wepimprate"));
      R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "lvl"), R.slot(c.globals, "lvl"));
      R.alias(R.slot($, "gd"), R.slot(c.globals, "gd"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      R.alias(R.slot($, "exp"), R.slot(c.globals, "exp"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "message"), R.slot(c.globals, "message"));
      R.alias(R.slot($, "w_mhp"), R.slot(c.globals, "w_mhp"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "w_arbe"), R.slot(c.globals, "w_arbe"));
      R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
      R.alias(R.slot($, "w_arhe"), R.slot(c.globals, "w_arhe"));
      R.alias(R.slot($, "w_arae"), R.slot(c.globals, "w_arae"));
      R.alias(R.slot($, "w_arfe"), R.slot(c.globals, "w_arfe"));
      R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
      R.alias(R.slot($, "w_wep"), R.slot(c.globals, "w_wep"));
      R.alias(R.slot($, "w_wepe"), R.slot(c.globals, "w_wepe"));
      R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
      R.alias(R.slot($, "w_weps"), R.slot(c.globals, "w_weps"));
      R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
      R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
      R.alias(R.slot($, "arts"), R.slot(c.globals, "arts"));
      R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
      R.alias(R.slot($, "arhsk"), R.slot(c.globals, "arhsk"));
      R.alias(R.slot($, "arbsk"), R.slot(c.globals, "arbsk"));
      R.alias(R.slot($, "arask"), R.slot(c.globals, "arask"));
      R.alias(R.slot($, "arfsk"), R.slot(c.globals, "arfsk"));
      R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
      R.alias(R.slot($, "w_art"), R.slot(c.globals, "w_art"));
      R.alias(R.slot($, "w_arte"), R.slot(c.globals, "w_arte"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "w_arts"), R.slot(c.globals, "w_arts"));
      R.alias(R.slot($, "w_hp"), R.slot(c.globals, "w_hp"));
      R.alias(R.slot($, "w_rage"), R.slot(c.globals, "w_rage"));
      R.alias(R.slot($, "w_lvl"), R.slot(c.globals, "w_lvl"));
      R.alias(R.slot($, "w_pid"), R.slot(c.globals, "w_pid"));
      R.alias(R.slot($, "w_gd"), R.slot(c.globals, "w_gd"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      R.alias(R.slot($, "w_type"), R.slot(c.globals, "w_type"));
      R.alias(R.slot($, "w_inf"), R.slot(c.globals, "w_inf"));
      R.alias(R.slot($, "w_def"), R.slot(c.globals, "w_def"));
      R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
      R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
      R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
      R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
      R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "skills"), R.slot(c.globals, "skills"));
      R.alias(R.slot($, "w_skills"), R.slot(c.globals, "w_skills"));
      R.alias(R.slot($, "w_club"), R.slot(c.globals, "w_club"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "w_skillpoint"), R.slot(c.globals, "w_skillpoint"));
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "w_rp"), R.slot(c.globals, "w_rp"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
      $.is_wpg = false;
      $.watt = (-R.num(1));
      if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.wepk, "G"), 1)) || R.bool(R.eq(c.f.strpos($.wepk, "J"), 1)))) && R.bool(R.eq($.weps, $.nosta))))) {
        if (R.bool((R.bool((R.bool(R.eq($.wep_kind, "G")) || R.bool(R.eq($.wep_kind, "P")))) || R.bool(R.eq($.wep_kind, "J"))))) {
          $.wep_kind = "P";
          $.is_wpg = true;
          $.watt = R.copy(c.f.round(R.arithmetic($.wepe, "/", 5)));
        } else {
          $.watt = R.copy($.wepe);
        }
      }
      R.modify(R.slot($, "log"), ".", ("⟪000486⟫" + R.str($.wep) + "<span class=\"yellow\">" + R.str(R.at($.attinfo, $.wep_kind)) + "</span>" + R.str($.w_name) + "⟪025704⟫<br>"));
      $.att_key = R.copy(c.f.getatkkey($.wepsk, $.arhsk, $.arbsk, $.arask, $.arfsk, $.artsk, $.artk, $.is_wpg));
      $.w_def_key = R.copy(c.f.getdefkey($.w_wepsk, $.w_arhsk, $.w_arbsk, $.w_arask, $.w_arfsk, $.w_artsk, $.w_artk));
      $.mdr = R.copy(($.skdr = R.copy(($.sldr = false))));
      if (R.bool(!R.eq(c.f.strpos((R.str($.att_key) + R.str($.w_def_key)), "-"), false, true))) {
        $.mdr = true;
      }
      if (R.bool(!R.eq(c.f.strpos((R.str($.att_key) + R.str($.w_def_key)), "*"), false, true))) {
        $.sldr = true;
      }
      if (R.bool(!R.eq(c.f.strpos((R.str($.att_key) + R.str($.w_def_key)), "+"), false, true))) {
        $.skdr = true;
      }
      if (R.bool((R.bool((R.bool($.mdr) || R.bool($.sldr))) || R.bool($.skdr)))) {
        ((_items4) => {
          $.wsk = R.copy(R.at(_items4, 0));
          $.hsk = R.copy(R.at(_items4, 1));
          $.bsk = R.copy(R.at(_items4, 2));
          $.ask = R.copy(R.at(_items4, 3));
          $.fsk = R.copy(R.at(_items4, 4));
          $.tsk = R.copy(R.at(_items4, 5));
          $.tk = R.copy(R.at(_items4, 6));
          return _items4;
        })(R.list([R.copy($.wepsk), R.copy($.arhsk), R.copy($.arbsk), R.copy($.arask), R.copy($.arfsk), R.copy($.artsk), R.copy($.artk)]));
        ((_items5) => {
          $.wwsk = R.copy(R.at(_items5, 0));
          $.whsk = R.copy(R.at(_items5, 1));
          $.wbsk = R.copy(R.at(_items5, 2));
          $.wask = R.copy(R.at(_items5, 3));
          $.wfsk = R.copy(R.at(_items5, 4));
          $.wtsk = R.copy(R.at(_items5, 5));
          $.wtk = R.copy(R.at(_items5, 6));
          return _items5;
        })(R.list([R.copy($.w_wepsk), R.copy($.w_arhsk), R.copy($.w_arbsk), R.copy($.w_arask), R.copy($.w_arfsk), R.copy($.w_artsk), R.copy($.w_artk)]));
        if (R.bool($.mdr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019505⟫</span><br>");
          $.hsk = R.copy(($.bsk = R.copy(($.ask = R.copy(($.fsk = R.copy(($.whsk = R.copy(($.wbsk = R.copy(($.wask = R.copy(($.wfsk = ""))))))))))))));
        }
        if (R.bool($.sldr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019506⟫</span><br>");
          $.wsk = R.copy(($.tsk = R.copy(($.tk = R.copy(($.wwsk = R.copy(($.wtsk = R.copy(($.wtk = ""))))))))));
        }
        if (R.bool($.skdr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019507⟫</span><br>");
        }
        $.att_key = R.copy(c.f.getatkkey($.wsk, $.hsk, $.bsk, $.ask, $.fsk, $.tsk, $.tk, $.is_wpg));
        $.w_def_key = R.copy(c.f.getdefkey($.wwsk, $.whsk, $.wbsk, $.wask, $.wfsk, $.wtsk, $.wtk));
      }
      if (R.bool(!R.eq(c.f.strpos($.att_key, "X"), false, true))) {
        R.alias(R.slot($, "ggflag"), R.slot(c.globals, "ggflag"));
        $.ggflag = false;
        $.ddice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.ddice, 14) <= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019508⟫</span><br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.death("gg", "", "", $.wep);
          $.ggflag = true;
          return 0;
        }
      }
      if (R.bool((R.bool((R.bool(R.eq($.w_type, 19)) && R.bool(R.eq($.w_name, "⟦n00032⟧")))) && R.bool(!R.eq(c.f.substr($.wepk, 0, 2), $.w_wepk))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019509⟫</span><br>");
        return 0;
      }
      if (R.bool(R.eq($.w_artk, "AA"))) {
        if (R.bool(!R.eq($.w_type, 0))) {
          if (R.bool((R.cmp($.w_arte, 100) < 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019510⟫</span><br>");
            $.w_arte = R.add($.w_arte, $.w_arts);
            if (R.bool((R.cmp($.w_arte, 100) > 0))) {
              $.w_arte = 100;
            }
            return 0;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019511⟫</span><br>");
          }
        } else {
          if (R.bool((R.cmp($.w_arte, 1) > 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019510⟫</span><br>");
            $.w_arte = (R.num($.w_arte) - R.num($.w_arts));
            if (R.bool((R.cmp($.w_arte, 1) < 0))) {
              $.w_arte = 1;
            }
            return 0;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019511⟫</span><br>");
          }
        }
      }
      if (R.bool(R.eq($.wep, "⟦i00239⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019512⟫</span><br>");
        if (R.bool((R.cmp($.w_def, 65000) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019513⟫</span><br>");
          $.w_hp = (R.num($.w_hp) - R.num(1));
          if (R.bool((R.cmp($.w_hp, 0) < 0))) {
            $.w_hp = 0;
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019514⟫</span><br>");
          $.w_hp = (R.num($.w_hp) - R.num(350));
          if (R.bool((R.cmp($.w_hp, 0) < 0))) {
            $.w_hp = 0;
          }
        }
        R.modify(R.slot($, "w_inf"), ".", "p");
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019515⟫</span><br>");
        return 0;
      }
      if (R.bool(R.eq($.wep, "⟦i00217⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019516⟫</span><br>");
        $.dice1 = R.copy(c.f.rand(1, 20));
        if (R.bool((R.cmp($.dice1, 2) > 0))) {
          $.dice2 = R.copy(c.f.rand(1, 20));
          if (R.bool((R.bool((R.cmp($.w_wepe, 17777) > 0)) && R.bool((R.cmp($.dice2, 5) <= 0))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019517⟫</span><br>");
            if (R.bool((R.cmp($.dice2, 2) <= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019518⟫</span><br>");
              $.hp = 1;
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019519⟫</span><br>");
              $.hp = (R.num($.hp) * R.num(0.3));
            }
          } else if (R.bool((R.bool((R.cmp($.w_wepe, 999999) > 0)) && R.bool((R.cmp($.dice2, 5) >= 0))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019517⟫</span><br>");
            if (R.bool((R.cmp($.dice2, 4) <= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019518⟫</span><br>");
              $.hp = 1;
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019520⟫</span><br>");
              $.hp = (R.num($.hp) * R.num(0.1));
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019521⟫</span><br>");
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪019522⟫<span class=\"red\">" + R.str($.w_wep) + "</span>⟪025704⟫</span><br><br>"));
            $.wep = R.copy($.w_wep);
            $.wepe = R.copy($.w_wepe);
            $.wepk = R.copy($.w_wepk);
            $.weps = R.copy($.w_weps);
            $.wepsk = R.copy($.w_wepsk);
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019523⟫</span><br>");
        }
      }
      R.alias(R.slot($, R.str(R.at($.skillinfo, $.wep_kind))), R.slot(c.globals, R.str(R.at($.skillinfo, $.wep_kind))));
      R.alias(R.slot($, "add_skill"), R.slot($, R.str(R.at($.skillinfo, $.wep_kind))));
      if (R.bool(R.eq($.club, 18))) {
        $.wep_skill = R.copy(c.f.round(R.add((R.num($[R.str(R.at($.skillinfo, $.wep_kind))]) * R.num(0.7)), (R.num(R.add(R.add(R.add(R.add(R.add($.wp, $.wk), $.wc), $.wg), $.wd), $.wf)) * R.num(0.3)))));
      } else {
        $.wep_skill = R.copy($[R.str(R.at($.skillinfo, $.wep_kind))]);
      }
      if (R.bool($.skdr)) {
        $.wep_skill = R.copy(c.f.sqrt($.wep_skill));
      }
      if (R.bool(R.eq($.watt, (-R.num(1))))) {
        if (R.bool(R.eq($.wep_kind, "N"))) {
          $.watt = R.copy(c.f.round(R.arithmetic((R.num($.wep_skill) * R.num(2)), "/", 3)));
        } else {
          $.watt = (R.num($.wepe) * R.num(2));
        }
      }
      $.hitrate = R.copy(c.f.get_hitrate($.wep_kind, $.wep_skill, $.club, $.inf));
      R.modify(R.slot($, "hitrate"), "*", c.f.get_clubskill_bonus_hitrate($.club, $.skills, "", $.w_club, $.w_skills, "w_"));
      $.damage_p = R.copy(c.f.get_damage_p(R.slot($, "rage"), $.att_key, 0, "⟦v00003⟧", $.club, $.message));
      $.hit_time = R.copy(c.f.get_hit_time($.att_key, $.wep_skill, $.hitrate, $.wep_kind, $.weps, (R.num(R.at($.infobbs, $.wep_kind)) * R.num(c.f.get_clubskill_bonus_imfrate($.club, $.skills, "", $.w_club, $.w_skills, "w_"))), c.f.get_clubskill_bonus_imftime($.club, $.skills, "", $.w_club, $.w_skills, "w_"), (R.num(R.at($.wepimprate, $.wep_kind)) * R.num(c.f.get_clubskill_bonus_imprate($.club, $.skills, "", $.w_club, $.w_skills, "w_"))), $.is_wpg, c.f.get_clubskill_bonus_hitrate($.club, $.skills, "", $.w_club, $.w_skills, "w_")));
      if (R.bool((R.cmp(R.at($.hit_time, 1), 0) > 0))) {
        if (R.bool(!R.eq(c.f.strpos($.att_key, "R"), false, true))) {
          $.maxdmg = R.copy((R.bool((R.cmp($.w_mhp, $.wepe) > 0)) ? $.wepe : $.w_mhp));
          $.damage = R.copy(c.f.rand(1, $.maxdmg));
          R.modify(R.slot($, "log"), ".", ("⟪019524⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
        } else {
          $.gender_dmg_p = R.copy(c.f.check_gender("⟦v00003⟧", $.w_name, $.gd, $.w_gd, $.att_key));
          if (R.bool(R.eq($.gender_dmg_p, 0))) {
            $.damage = 1;
          } else {
            $.w_active = (R.num(1) - R.num($.active));
            $.attack = R.add($.att, $.watt);
            $.defend = R.copy(c.f.checkdef($.w_def, R.add(R.add(R.add($.w_arbe, $.w_arhe), $.w_arae), $.w_arfe), $.att_key, 1));
            $.damage = R.copy(c.f.get_original_dmg("", "w_", $.attack, $.defend, $.wep_skill, $.wep_kind));
            if (R.bool(R.eq($.wep_kind, "F"))) {
              if (R.bool($.sldr)) {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019525⟫</span><br>");
              } else {
                $.damage = R.copy(c.f.round((R.num(R.add($.wepe, $.damage)) * R.num(c.f.get_wf_p("", $.club, $.wepe)))));
              }
            }
            if (R.bool(R.eq($.wep_kind, "J"))) {
              $.adddamage = R.arithmetic($.w_mhp, "/", 3);
              if (R.bool((R.cmp($.adddamage, 20000) > 0))) {
                $.adddamage = 10000;
              }
              R.modify(R.slot($, "damage"), "+", c.f.round(R.add(R.arithmetic((R.num($.wepe) * R.num(2)), "/", 3), $.adddamage)));
            }
            c.f.checkarb(R.slot($, "damage"), $.wep_kind, $.att_key, $.w_def_key, 1);
            R.modify(R.slot($, "damage"), "*", $.damage_p);
            $.damage = R.copy((R.bool((R.cmp($.damage, 1) > 0)) ? c.f.round($.damage) : 1));
            R.modify(R.slot($, "damage"), "*", $.gender_dmg_p);
          }
          if (R.bool(R.eq($.w_wepk, "WJ"))) {
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("combatClumsy",{enemy:R.str($.w_name)}))+'</span>'+"<br>");
            R.modify(R.slot($, "damage"), "+", c.f.round((R.num($.damage) * R.num(0.5))));
          }
          if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00038⟧"))))) {
            R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019528⟫</span><br>");
            $.dice = R.copy(c.f.rand(1, 444));
            if (R.bool((R.cmp($.dice, 200) <= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
            }
            $.rp = R.add($.rp, $.dice);
            if (R.bool((R.cmp($.damage, 400) > 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019531⟫<br>⟪019532⟫</span><br>");
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019533⟫</span><br>");
              $.damage = (R.num($.damage) * R.num(0.005));
            }
          }
          if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00099⟧"))))) {
            R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
            $.dice = R.copy(c.f.rand(1, 1777));
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019534⟫</span><br>");
            if (R.bool((R.cmp($.dice, 200) <= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
            } else if (R.bool((R.cmp($.dice, 400) <= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019535⟫</span><br>");
            }
            $.rp = R.add($.rp, $.dice);
            if (R.bool((R.cmp($.damage, 400) > 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019536⟫<br>⟪019532⟫</span><br>");
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019533⟫</span><br>");
              $.damage = (R.num($.damage) * R.num(0.005));
            }
          }
          if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00100⟧"))))) {
            R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
            $.dice = R.copy(c.f.rand(1777, 4888));
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019537⟫</span><br>");
            R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019538⟫</span><br>");
            $.rp = R.add($.rp, $.dice);
          }
          if (R.bool((R.cmp(R.at($.hit_time, 1), 1) > 0))) {
            $.d_temp = R.copy($.damage);
            if (R.bool(R.eq(R.at($.hit_time, 1), 2))) {
              $.dmg_p = 2;
            } else if (R.bool(R.eq(R.at($.hit_time, 1), 3))) {
              $.dmg_p = 2.8;
            } else {
              $.dmg_p = R.add(2.8, (R.num(0.6) * R.num((R.num(R.at($.hit_time, 1)) - R.num(3)))));
            }
            $.damage = R.copy(c.f.round((R.num($.damage) * R.num($.dmg_p))));
            R.modify(R.slot($, "log"), ".", ("⟪018917⟫" + R.str($.d_temp) + "×" + R.str($.dmg_p) + "＝<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
          } else {
            R.modify(R.slot($, "log"), ".", ("⟪018917⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
          }
          $.pdamage = R.copy($.damage);
          R.modify(R.slot($, "damage"), "+", c.f.get_ex_dmg($.w_name, 0, $.club, R.slot($, "w_inf"), $.att_key, $.wep_kind, $.wepe, $.wep_skill, $.w_def_key));
          $.damage = R.copy(c.f.checkdmgdef($.damage, $.att_key, $.w_def_key, 1));
          if (R.bool(R.eq($.w_type, 0))) {
            $.gm = R.copy(c.f.ceil(R.arithmetic((R.num(c.f.count_good_man_card(0)) * R.num(c.f.rand(80, 120))), "/", 100)));
            if (R.bool($.gm)) {
              R.modify(R.slot($,"log"),".",event("combatFriend",{enemy:R.str($.w_name),card:'<span class="yellow">'+R.str("⟦i02960⟧")+'</span>',damage:'<span class="red">'+R.str($.gm)+'</span>'})+"<br>");
              R.modify(R.slot($, "damage"), "+", $.gm);
            }
          }
          $.bonus_dmg = (R.num(c.f.get_clubskill_bonus_dmg_rate($.club, $.skills, $.w_club, $.w_skills)) * R.num(100));
          if (R.bool((R.cmp($.bonus_dmg, 100) < 0))) {
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">⟪019542⟫") + R.str($.bonus_dmg))) + R.str("%⟪025704⟫</span><br>")));
            $.damage = R.copy(c.f.round(R.arithmetic((R.num($.damage) * R.num($.bonus_dmg)), "/", 100)));
          }
          $.rpdmg = R.copy(c.f.get_clubskill_bonus_dmg_val($.club, $.skills, $.rp, $.w_rp));
          if (R.bool((R.cmp($.rpdmg, 0) > 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪019543⟫<span class=\"red\">" + R.str($.rpdmg) + "</span>⟪019544⟫</span><br>"));
            R.modify(R.slot($, "damage"), "+", $.rpdmg);
          }
          if (R.bool(!R.eq($.pdamage, $.damage))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪019545⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪025703⟫</span><br>"));
          }
        }
        c.f.checkdmg($.name, $.w_name, $.damage);
        c.f.get_dmg_punish("⟦v00003⟧", $.damage, R.slot($, "hp"), $.att_key);
        c.f.get_inf($.w_name, R.at($.hit_time, 2), $.wep_kind);
        c.f.check_kp_wep("⟦v00003⟧", R.at($.hit_time, 3), R.slot($, "wep"), R.slot($, "wepk"), R.slot($, "wepe"), R.slot($, "weps"), R.slot($, "wepsk"));
        c.f.exprgup(R.slot($, "lvl"), $.w_lvl, R.slot($, "exp"), 1, R.slot($, "w_rage"));
      } else {
        $.damage = 0;
        R.modify(R.slot($, "log"), ".", "⟪019546⟫<br>");
      }
      c.f.check_gcdf_wep("⟦v00003⟧", R.at($.hit_time, 0), R.slot($, "wep"), $.wep_kind, R.slot($, "wepk"), R.slot($, "wepe"), R.slot($, "weps"), R.slot($, "wepsk"));
      if (R.bool((R.bool(R.eq($.w_type, 19)) && R.bool(R.eq($.w_name, "⟦n00033⟧"))))) {
        R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
        $.ttr = "⟦i00202⟧";
        $.ttr2 = "⟦i00203⟧";
        $.ttr3 = "⟦i00204⟧";
        $.rp = R.copy($.pls);
        if (R.bool((R.cmp(c.f.rand(1, 100), 5) < 0))) {
          $.rp = R.copy(c.f.rand(1, 33));
        }
        $.le = (R.num(R.add(c.f.rand(1, 200), $.mhp)) - R.num(100));
        if (R.bool((R.cmp($.le, 1001) > 0))) {
          $.le = 1001;
        }
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.w_pid) + "', '" + R.str($.rp) + "')"));
        $.le = (R.num(R.add(c.f.rand(1, 200), $.damage)) - R.num(100));
        if (R.bool((R.cmp($.le, 2000) > 0))) {
          $.le = 2000;
        }
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr2) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.w_pid) + "', '" + R.str($.rp) + "')"));
        $.le = R.copy(c.f.rand(1, $.hp));
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr3) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.w_pid) + "', '" + R.str($.rp) + "')"));
        R.modify(R.slot($, "log"), ".", "⟪019547⟫<br>");
      }
      c.f.addnoise($.wep_kind, $.wepsk, $.now, $.pls, $.pid, $.w_pid, $.wep_kind);
      if (R.bool(R.eq($.club, 10))) {
        R.modify(R.slot($, "add_skill"), "+", 2);
      } else {
        R.modify(R.slot($, "add_skill"), "+", 1);
      }
      if (R.bool((R.cmp($.w_hp, $.damage) <= 0))) {
        R.alias(R.slot($, "w_wep"), R.slot(c.globals, "w_wep"));
        R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
        R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
        R.alias(R.slot($, "w_weps"), R.slot(c.globals, "w_weps"));
        R.alias(R.slot($, "w_wepe"), R.slot(c.globals, "w_wepe"));
        R.alias(R.slot($, "w_arb"), R.slot(c.globals, "w_arb"));
        R.alias(R.slot($, "w_arh"), R.slot(c.globals, "w_arh"));
        R.alias(R.slot($, "w_ara"), R.slot(c.globals, "w_ara"));
        R.alias(R.slot($, "w_arf"), R.slot(c.globals, "w_arf"));
        R.alias(R.slot($, "w_art"), R.slot(c.globals, "w_art"));
        R.alias(R.slot($, "w_itm0"), R.slot(c.globals, "w_itm0"));
        R.alias(R.slot($, "w_itmk0"), R.slot(c.globals, "w_itmk0"));
        R.alias(R.slot($, "w_itme0"), R.slot(c.globals, "w_itme0"));
        R.alias(R.slot($, "w_itms0"), R.slot(c.globals, "w_itms0"));
        R.alias(R.slot($, "w_itm1"), R.slot(c.globals, "w_itm1"));
        R.alias(R.slot($, "w_itmk1"), R.slot(c.globals, "w_itmk1"));
        R.alias(R.slot($, "w_itme1"), R.slot(c.globals, "w_itme1"));
        R.alias(R.slot($, "w_itms1"), R.slot(c.globals, "w_itms1"));
        R.alias(R.slot($, "w_itm2"), R.slot(c.globals, "w_itm2"));
        R.alias(R.slot($, "w_itmk2"), R.slot(c.globals, "w_itmk2"));
        R.alias(R.slot($, "w_itme2"), R.slot(c.globals, "w_itme2"));
        R.alias(R.slot($, "w_itms2"), R.slot(c.globals, "w_itms2"));
        R.alias(R.slot($, "w_itm3"), R.slot(c.globals, "w_itm3"));
        R.alias(R.slot($, "w_itmk3"), R.slot(c.globals, "w_itmk3"));
        R.alias(R.slot($, "w_itme3"), R.slot(c.globals, "w_itme3"));
        R.alias(R.slot($, "w_itms3"), R.slot(c.globals, "w_itms3"));
        R.alias(R.slot($, "w_itm4"), R.slot(c.globals, "w_itm4"));
        R.alias(R.slot($, "w_itmk4"), R.slot(c.globals, "w_itmk4"));
        R.alias(R.slot($, "w_itme4"), R.slot(c.globals, "w_itme4"));
        R.alias(R.slot($, "w_itms4"), R.slot(c.globals, "w_itms4"));
        R.alias(R.slot($, "w_itm5"), R.slot(c.globals, "w_itm5"));
        R.alias(R.slot($, "w_itmk5"), R.slot(c.globals, "w_itmk5"));
        R.alias(R.slot($, "w_itme5"), R.slot(c.globals, "w_itme5"));
        R.alias(R.slot($, "w_itms5"), R.slot(c.globals, "w_itms5"));
        R.alias(R.slot($, "w_itm6"), R.slot(c.globals, "w_itm6"));
        R.alias(R.slot($, "w_itmk6"), R.slot(c.globals, "w_itmk6"));
        R.alias(R.slot($, "w_itme6"), R.slot(c.globals, "w_itme6"));
        R.alias(R.slot($, "w_itms6"), R.slot(c.globals, "w_itms6"));
        R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
        R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
        R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
        R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
        R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
        R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
        R.alias(R.slot($, "w_itmsk0"), R.slot(c.globals, "w_itmsk0"));
        R.alias(R.slot($, "w_itmsk1"), R.slot(c.globals, "w_itmsk1"));
        R.alias(R.slot($, "w_itmsk2"), R.slot(c.globals, "w_itmsk2"));
        R.alias(R.slot($, "w_itmsk3"), R.slot(c.globals, "w_itmsk3"));
        R.alias(R.slot($, "w_itmsk4"), R.slot(c.globals, "w_itmsk4"));
        R.alias(R.slot($, "w_itmsk5"), R.slot(c.globals, "w_itmsk5"));
        R.alias(R.slot($, "w_itmsk6"), R.slot(c.globals, "w_itmsk6"));
        _loop6: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.eq(c.f.strpos($[R.str((R.str("w_itmsk") + R.str($.i)))], "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($[R.str((R.str("w_itm") + R.str($.i)))])+'</span>'})+"<br>");
            $[R.str((R.str("w_itm") + R.str($.i)))] = R.copy(($[R.str((R.str("w_itmk") + R.str($.i)))] = R.copy(($[R.str((R.str("w_itmsk") + R.str($.i)))] = ""))));
            $[R.str((R.str("w_itme") + R.str($.i)))] = R.copy(($[R.str((R.str("w_itms") + R.str($.i)))] = 0));
          }
          if (R.bool(!R.eq(c.f.strpos($.w_wepsk, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_wep)+'</span>'})+"<br>");
            $.w_wep = "⟦i00428⟧";
            $.w_wepk = "WN";
            $.w_wepsk = "";
            $.w_weps = "∞";
            $.w_wepe = 0;
          }
          if (R.bool(!R.eq(c.f.strpos($.w_arbsk, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_arb)+'</span>'})+"<br>");
            $.w_arb = "⟦i02635⟧";
            $.w_arbk = "DN";
            $.w_arbsk = "";
            $.w_arbs = "∞";
            $.w_arbe = 0;
          }
          if (R.bool(!R.eq(c.f.strpos($.w_arhsk, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_arh)+'</span>'})+"<br>");
            $.w_arh = R.copy(($.w_arhk = R.copy(($.w_arhsk = ""))));
            $.w_arhs = R.copy(($.w_arhe = 0));
          }
          if (R.bool(!R.eq(c.f.strpos($.w_arask, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_ara)+'</span>'})+"<br>");
            $.w_ara = R.copy(($.w_arak = R.copy(($.w_arask = ""))));
            $.w_aras = R.copy(($.w_arae = 0));
          }
          if (R.bool(!R.eq(c.f.strpos($.w_arfsk, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_arf)+'</span>'})+"<br>");
            $.w_arf = R.copy(($.w_arfk = R.copy(($.w_arfsk = ""))));
            $.w_arfs = R.copy(($.w_arfe = 0));
          }
          if (R.bool(!R.eq(c.f.strpos($.w_artsk, "v"), false, true))) {
            R.modify(R.slot($,"log"),".",event("gearAsh",{item:'<span class="yellow">'+R.str($.w_art)+'</span>'})+"<br>");
            $.w_art = R.copy(($.w_artk = R.copy(($.w_artsk = ""))));
            $.w_arts = R.copy(($.w_arte = 0));
          }
        }
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("defend", function rule_defend(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w_wep_kind","active"]);
    if (_args.length <= 0) $.w_wep_kind = "N";
    if (_args.length <= 1) $.active = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "infobbs"), R.slot(c.globals, "infobbs"));
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      R.alias(R.slot($, "wepimprate"), R.slot(c.globals, "wepimprate"));
      R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      R.alias(R.slot($, "w_lvl"), R.slot(c.globals, "w_lvl"));
      R.alias(R.slot($, "w_gd"), R.slot(c.globals, "w_gd"));
      R.alias(R.slot($, "w_pid"), R.slot(c.globals, "w_pid"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "w_hp"), R.slot(c.globals, "w_hp"));
      R.alias(R.slot($, "w_sp"), R.slot(c.globals, "w_sp"));
      R.alias(R.slot($, "w_rage"), R.slot(c.globals, "w_rage"));
      R.alias(R.slot($, "w_exp"), R.slot(c.globals, "w_exp"));
      R.alias(R.slot($, "w_club"), R.slot(c.globals, "w_club"));
      R.alias(R.slot($, "w_att"), R.slot(c.globals, "w_att"));
      R.alias(R.slot($, "w_inf"), R.slot(c.globals, "w_inf"));
      R.alias(R.slot($, "w_wep"), R.slot(c.globals, "w_wep"));
      R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
      R.alias(R.slot($, "w_wepe"), R.slot(c.globals, "w_wepe"));
      R.alias(R.slot($, "w_weps"), R.slot(c.globals, "w_weps"));
      R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
      R.alias(R.slot($, "arbe"), R.slot(c.globals, "arbe"));
      R.alias(R.slot($, "arbsk"), R.slot(c.globals, "arbsk"));
      R.alias(R.slot($, "arhe"), R.slot(c.globals, "arhe"));
      R.alias(R.slot($, "arae"), R.slot(c.globals, "arae"));
      R.alias(R.slot($, "arfe"), R.slot(c.globals, "arfe"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
      R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
      R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
      R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
      R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      R.alias(R.slot($, "lvl"), R.slot(c.globals, "lvl"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      R.alias(R.slot($, "gd"), R.slot(c.globals, "gd"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "inf"), R.slot(c.globals, "inf"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "arhsk"), R.slot(c.globals, "arhsk"));
      R.alias(R.slot($, "arask"), R.slot(c.globals, "arask"));
      R.alias(R.slot($, "arfsk"), R.slot(c.globals, "arfsk"));
      R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
      R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
      R.alias(R.slot($, "w_type"), R.slot(c.globals, "w_type"));
      R.alias(R.slot($, "w_sNo"), R.slot(c.globals, "w_sNo"));
      R.alias(R.slot($, "w_killnum"), R.slot(c.globals, "w_killnum"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "w_wp"), R.slot(c.globals, "w_wp"));
      R.alias(R.slot($, "w_wk"), R.slot(c.globals, "w_wk"));
      R.alias(R.slot($, "w_wc"), R.slot(c.globals, "w_wc"));
      R.alias(R.slot($, "w_wg"), R.slot(c.globals, "w_wg"));
      R.alias(R.slot($, "w_wf"), R.slot(c.globals, "w_wf"));
      R.alias(R.slot($, "w_wd"), R.slot(c.globals, "w_wd"));
      R.alias(R.slot($, "w_skills"), R.slot(c.globals, "w_skills"));
      R.alias(R.slot($, "skills"), R.slot(c.globals, "skills"));
      R.alias(R.slot($, "skillpoint"), R.slot(c.globals, "skillpoint"));
      R.alias(R.slot($, "w_skillpoint"), R.slot(c.globals, "w_skillpoint"));
      R.alias(R.slot($, "w_rp"), R.slot(c.globals, "w_rp"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
      $.watt = (-R.num(1));
      $.w_wep_temp = R.copy($.w_wep);
      $.is_wpg = false;
      if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.w_wepk, "G"), 1)) || R.bool(R.eq(c.f.strpos($.w_wepk, "J"), 1)))) && R.bool(R.eq($.w_wep_kind, "P"))))) {
        $.watt = R.copy(c.f.round(R.arithmetic($.w_wepe, "/", 5)));
        $.is_wpg = true;
      }
      $.x_temp_log = R.copy($.log);
      $.log = "";
      R.modify(R.slot($, "log"), ".", (R.str($.w_name) + "⟪000486⟫" + R.str($.w_wep) + "<span class=\"yellow\">" + R.str(R.at($.attinfo, $.w_wep_kind)) + "</span>⟪019550⟫<br>"));
      $.w_att_key = R.copy(c.f.getatkkey($.w_wepsk, $.w_arhsk, $.w_arbsk, $.w_arask, $.w_arfsk, $.w_artsk, $.w_artk, $.is_wpg));
      $.def_key = R.copy(c.f.getdefkey($.wepsk, $.arhsk, $.arbsk, $.arask, $.arfsk, $.artsk, $.artk));
      $.mdr = R.copy(($.skdr = R.copy(($.sldr = false))));
      if (R.bool(!R.eq(c.f.strpos((R.str($.w_att_key) + R.str($.def_key)), "-"), false, true))) {
        $.mdr = true;
      }
      if (R.bool(!R.eq(c.f.strpos((R.str($.w_att_key) + R.str($.def_key)), "*"), false, true))) {
        $.sldr = true;
      }
      if (R.bool(!R.eq(c.f.strpos((R.str($.w_att_key) + R.str($.def_key)), "+"), false, true))) {
        $.skdr = true;
      }
      if (R.bool((R.bool((R.bool($.mdr) || R.bool($.sldr))) || R.bool($.skdr)))) {
        ((_items7) => {
          $.wsk = R.copy(R.at(_items7, 0));
          $.hsk = R.copy(R.at(_items7, 1));
          $.bsk = R.copy(R.at(_items7, 2));
          $.ask = R.copy(R.at(_items7, 3));
          $.fsk = R.copy(R.at(_items7, 4));
          $.tsk = R.copy(R.at(_items7, 5));
          $.tk = R.copy(R.at(_items7, 6));
          return _items7;
        })(R.list([R.copy($.wepsk), R.copy($.arhsk), R.copy($.arbsk), R.copy($.arask), R.copy($.arfsk), R.copy($.artsk), R.copy($.artk)]));
        ((_items8) => {
          $.wwsk = R.copy(R.at(_items8, 0));
          $.whsk = R.copy(R.at(_items8, 1));
          $.wbsk = R.copy(R.at(_items8, 2));
          $.wask = R.copy(R.at(_items8, 3));
          $.wfsk = R.copy(R.at(_items8, 4));
          $.wtsk = R.copy(R.at(_items8, 5));
          $.wtk = R.copy(R.at(_items8, 6));
          return _items8;
        })(R.list([R.copy($.w_wepsk), R.copy($.w_arhsk), R.copy($.w_arbsk), R.copy($.w_arask), R.copy($.w_arfsk), R.copy($.w_artsk), R.copy($.w_artk)]));
        if (R.bool($.mdr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019505⟫</span><br>");
          $.hsk = R.copy(($.bsk = R.copy(($.ask = R.copy(($.fsk = R.copy(($.whsk = R.copy(($.wbsk = R.copy(($.wask = R.copy(($.wfsk = ""))))))))))))));
        }
        if (R.bool($.sldr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019506⟫</span><br>");
          $.wsk = R.copy(($.tsk = R.copy(($.tk = R.copy(($.wwsk = R.copy(($.wtsk = R.copy(($.wtk = ""))))))))));
        }
        if (R.bool($.skdr)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019507⟫</span><br>");
        }
        $.w_att_key = R.copy(c.f.getatkkey($.wwsk, $.whsk, $.wbsk, $.wask, $.wfsk, $.wtsk, $.wtk, $.is_wpg));
        $.def_key = R.copy(c.f.getdefkey($.wsk, $.hsk, $.bsk, $.ask, $.fsk, $.tsk, $.tk));
      }
      R.alias(R.slot($, "arb"), R.slot(c.globals, "arb"));
      R.alias(R.slot($, "arbk"), R.slot(c.globals, "arbk"));
      R.alias(R.slot($, "arbe"), R.slot(c.globals, "arbe"));
      R.alias(R.slot($, "arbs"), R.slot(c.globals, "arbs"));
      R.alias(R.slot($, "arh"), R.slot(c.globals, "arh"));
      R.alias(R.slot($, "arhk"), R.slot(c.globals, "arhk"));
      R.alias(R.slot($, "arhe"), R.slot(c.globals, "arhe"));
      R.alias(R.slot($, "arhs"), R.slot(c.globals, "arhs"));
      R.alias(R.slot($, "ara"), R.slot(c.globals, "ara"));
      R.alias(R.slot($, "arak"), R.slot(c.globals, "arak"));
      R.alias(R.slot($, "arae"), R.slot(c.globals, "arae"));
      R.alias(R.slot($, "aras"), R.slot(c.globals, "aras"));
      R.alias(R.slot($, "arf"), R.slot(c.globals, "arf"));
      R.alias(R.slot($, "arfk"), R.slot(c.globals, "arfk"));
      R.alias(R.slot($, "arfe"), R.slot(c.globals, "arfe"));
      R.alias(R.slot($, "arfs"), R.slot(c.globals, "arfs"));
      R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
      R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
      R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
      R.alias(R.slot($, "arts"), R.slot(c.globals, "arts"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itm1"), R.slot(c.globals, "itm1"));
      R.alias(R.slot($, "itmk1"), R.slot(c.globals, "itmk1"));
      R.alias(R.slot($, "itme1"), R.slot(c.globals, "itme1"));
      R.alias(R.slot($, "itms1"), R.slot(c.globals, "itms1"));
      R.alias(R.slot($, "itmsk1"), R.slot(c.globals, "itmsk1"));
      R.alias(R.slot($, "itm2"), R.slot(c.globals, "itm2"));
      R.alias(R.slot($, "itmk2"), R.slot(c.globals, "itmk2"));
      R.alias(R.slot($, "itme2"), R.slot(c.globals, "itme2"));
      R.alias(R.slot($, "itms2"), R.slot(c.globals, "itms2"));
      R.alias(R.slot($, "itmsk2"), R.slot(c.globals, "itmsk2"));
      R.alias(R.slot($, "itm3"), R.slot(c.globals, "itm3"));
      R.alias(R.slot($, "itmk3"), R.slot(c.globals, "itmk3"));
      R.alias(R.slot($, "itme3"), R.slot(c.globals, "itme3"));
      R.alias(R.slot($, "itms3"), R.slot(c.globals, "itms3"));
      R.alias(R.slot($, "itmsk3"), R.slot(c.globals, "itmsk3"));
      R.alias(R.slot($, "itm4"), R.slot(c.globals, "itm4"));
      R.alias(R.slot($, "itmk4"), R.slot(c.globals, "itmk4"));
      R.alias(R.slot($, "itme4"), R.slot(c.globals, "itme4"));
      R.alias(R.slot($, "itms4"), R.slot(c.globals, "itms4"));
      R.alias(R.slot($, "itmsk4"), R.slot(c.globals, "itmsk4"));
      R.alias(R.slot($, "itm5"), R.slot(c.globals, "itm5"));
      R.alias(R.slot($, "itmk5"), R.slot(c.globals, "itmk5"));
      R.alias(R.slot($, "itme5"), R.slot(c.globals, "itme5"));
      R.alias(R.slot($, "itms5"), R.slot(c.globals, "itms5"));
      R.alias(R.slot($, "itmsk5"), R.slot(c.globals, "itmsk5"));
      R.alias(R.slot($, "itm6"), R.slot(c.globals, "itm6"));
      R.alias(R.slot($, "itmk6"), R.slot(c.globals, "itmk6"));
      R.alias(R.slot($, "itme6"), R.slot(c.globals, "itme6"));
      R.alias(R.slot($, "itms6"), R.slot(c.globals, "itms6"));
      R.alias(R.slot($, "itmsk6"), R.slot(c.globals, "itmsk6"));
      R.alias(R.slot($, "w_art"), R.slot(c.globals, "w_art"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "w_arte"), R.slot(c.globals, "w_arte"));
      R.alias(R.slot($, "w_arts"), R.slot(c.globals, "w_arts"));
      R.alias(R.slot($, "w_itm0"), R.slot(c.globals, "w_itm0"));
      R.alias(R.slot($, "w_itmk0"), R.slot(c.globals, "w_itmk0"));
      R.alias(R.slot($, "w_itme0"), R.slot(c.globals, "w_itme0"));
      R.alias(R.slot($, "w_itms0"), R.slot(c.globals, "w_itms0"));
      R.alias(R.slot($, "w_itm1"), R.slot(c.globals, "w_itm1"));
      R.alias(R.slot($, "w_itmk1"), R.slot(c.globals, "w_itmk1"));
      R.alias(R.slot($, "w_itme1"), R.slot(c.globals, "w_itme1"));
      R.alias(R.slot($, "w_itms1"), R.slot(c.globals, "w_itms1"));
      R.alias(R.slot($, "w_itm2"), R.slot(c.globals, "w_itm2"));
      R.alias(R.slot($, "w_itmk2"), R.slot(c.globals, "w_itmk2"));
      R.alias(R.slot($, "w_itme2"), R.slot(c.globals, "w_itme2"));
      R.alias(R.slot($, "w_itms2"), R.slot(c.globals, "w_itms2"));
      R.alias(R.slot($, "w_itm3"), R.slot(c.globals, "w_itm3"));
      R.alias(R.slot($, "w_itmk3"), R.slot(c.globals, "w_itmk3"));
      R.alias(R.slot($, "w_itme3"), R.slot(c.globals, "w_itme3"));
      R.alias(R.slot($, "w_itms3"), R.slot(c.globals, "w_itms3"));
      R.alias(R.slot($, "w_itm4"), R.slot(c.globals, "w_itm4"));
      R.alias(R.slot($, "w_itmk4"), R.slot(c.globals, "w_itmk4"));
      R.alias(R.slot($, "w_itme4"), R.slot(c.globals, "w_itme4"));
      R.alias(R.slot($, "w_itms4"), R.slot(c.globals, "w_itms4"));
      R.alias(R.slot($, "w_itm5"), R.slot(c.globals, "w_itm5"));
      R.alias(R.slot($, "w_itmk5"), R.slot(c.globals, "w_itmk5"));
      R.alias(R.slot($, "w_itme5"), R.slot(c.globals, "w_itme5"));
      R.alias(R.slot($, "w_itms5"), R.slot(c.globals, "w_itms5"));
      R.alias(R.slot($, "w_itm6"), R.slot(c.globals, "w_itm6"));
      R.alias(R.slot($, "w_itmk6"), R.slot(c.globals, "w_itmk6"));
      R.alias(R.slot($, "w_itme6"), R.slot(c.globals, "w_itme6"));
      R.alias(R.slot($, "w_itms6"), R.slot(c.globals, "w_itms6"));
      R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
      R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
      R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
      R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
      R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
      R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
      R.alias(R.slot($, "w_itmsk0"), R.slot(c.globals, "w_itmsk0"));
      R.alias(R.slot($, "w_itmsk1"), R.slot(c.globals, "w_itmsk1"));
      R.alias(R.slot($, "w_itmsk2"), R.slot(c.globals, "w_itmsk2"));
      R.alias(R.slot($, "w_itmsk3"), R.slot(c.globals, "w_itmsk3"));
      R.alias(R.slot($, "w_itmsk4"), R.slot(c.globals, "w_itmsk4"));
      R.alias(R.slot($, "w_itmsk5"), R.slot(c.globals, "w_itmsk5"));
      R.alias(R.slot($, "w_itmsk6"), R.slot(c.globals, "w_itmsk6"));
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "exp"), R.slot(c.globals, "exp"));
      if (R.bool(R.eq($.w_artk, "AA"))) {
        if (R.bool(!R.eq($.w_type, 0))) {
          if (R.bool((R.cmp($.w_arte, 100) < 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019510⟫</span><br>");
            $.w_arte = R.add($.w_arte, $.w_arts);
            if (R.bool((R.cmp($.w_arte, 100) > 0))) {
              $.w_arte = 100;
            }
            return 0;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019511⟫</span><br>");
          }
        } else {
          if (R.bool((R.cmp($.w_arte, 1) > 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019510⟫</span><br>");
            $.w_arte = (R.num($.w_arte) - R.num($.w_arts));
            if (R.bool((R.cmp($.w_arte, 1) < 0))) {
              $.w_arte = 1;
            }
            return 0;
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019511⟫</span><br>");
          }
        }
      }
      if (R.bool(R.eq($.artk, "AA"))) {
        if (R.bool((R.cmp($.arte, 1) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019551⟫</span><br>");
          $.arte = (R.num($.arte) - R.num($.arts));
          if (R.bool((R.cmp($.arte, 1) < 0))) {
            $.arte = 1;
          }
          return 0;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019552⟫</span><br>");
        }
      }
      if (R.bool((R.bool(R.eq($.w_name, "⟦n00032⟧")) && R.bool(R.eq($.w_type, 19))))) {
        R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
        R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
        R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
        R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
        R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
        R.alias(R.slot($, "arh"), R.slot(c.globals, "arh"));
        R.alias(R.slot($, "arhk"), R.slot(c.globals, "arhk"));
        R.alias(R.slot($, "arhe"), R.slot(c.globals, "arhe"));
        R.alias(R.slot($, "arhs"), R.slot(c.globals, "arhs"));
        R.alias(R.slot($, "arahk"), R.slot(c.globals, "arahk"));
        R.alias(R.slot($, "ara"), R.slot(c.globals, "ara"));
        R.alias(R.slot($, "arak"), R.slot(c.globals, "arak"));
        R.alias(R.slot($, "arae"), R.slot(c.globals, "arae"));
        R.alias(R.slot($, "aras"), R.slot(c.globals, "aras"));
        R.alias(R.slot($, "arask"), R.slot(c.globals, "arask"));
        R.alias(R.slot($, "arf"), R.slot(c.globals, "arf"));
        R.alias(R.slot($, "arfk"), R.slot(c.globals, "arfk"));
        R.alias(R.slot($, "arfe"), R.slot(c.globals, "arfe"));
        R.alias(R.slot($, "arfs"), R.slot(c.globals, "arfs"));
        R.alias(R.slot($, "arafk"), R.slot(c.globals, "arafk"));
        R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
        R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
        R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
        R.alias(R.slot($, "arts"), R.slot(c.globals, "arts"));
        R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019553⟫~”<br>⟪019554⟫</span><br>");
        if (R.bool(!R.eq($.w_wep, "⟦i00194⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 6));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019555⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019556⟫</span><br>");
            R.modify(R.slot($, "inf"), ".", "w");
            R.modify(R.slot($, "inf"), ".", "u");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019557⟫</span><br>");
          }
        }
        if (R.bool(!R.eq($.w_wep, "⟦i00195⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 8));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019558⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019559⟫</span><br>");
            $.damage = R.copy(c.f.round((R.num($.mhp) * R.num(0.5))));
            R.modify(R.slot($, "log"), ".", ("⟪019560⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪019561⟫~<br>"));
            c.f.checkdmg($.w_name, $.name, $.damage);
            R.modify(R.slot($, "hp"), "-", $.damage);
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019562⟫</span><br>");
          }
        }
        if (R.bool(!R.eq($.w_wep, "⟦i00196⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 4));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019563⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019564⟫</span><br>");
            $.wdamage = R.copy(c.f.rand(5, 40));
            if (R.bool((R.bool(!R.eq($.weps, 0)) && R.bool(!R.eq($.weps, "∞"))))) {
              R.modify(R.slot($, "weps"), "-", $.wdamage);
              R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.wep)+'</span>',amount:'<span class="red">'+R.str($.wdamage)+'</span>'})+"<br>");
              if (R.bool((R.cmp($.weps, 0) <= 0))) {
                R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.wep) + "</span>⟪019567⟫<br>"));
                $.wep = R.copy(($.wepk = R.copy(($.wepsk = ""))));
                $.wepe = R.copy(($.weps = 0));
              }
            }
            R.modify(R.slot($, "inf"), ".", "a");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019568⟫</span><br>");
          }
        }
        if (R.bool(!R.eq($.w_wep, "⟦i00197⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 4));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019569⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019570⟫</span><br>");
            R.modify(R.slot($, "sp"), "-", 250);
            if (R.bool((R.cmp($.sp, 0) < 0))) {
              $.sp = 0;
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019571⟫</span><br>");
          }
        }
        if (R.bool(!R.eq($.w_wep, "⟦i00198⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 6));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019572⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019573⟫<span class=\"red\">1107</span>⟪006864⟫</span><br>");
            R.modify(R.slot($, "hp"), "-", 1107);
            if (R.bool((R.cmp($.hp, 0) < 0))) {
              $.hp = 0;
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019574⟫</span><br>");
          }
        }
        if (R.bool(!R.eq($.w_wep, "⟦i00199⟧"))) {
          $.event_dice = R.copy(c.f.rand(1, 6));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019575⟫</span><br>");
          if (R.bool(R.eq($.event_dice, 1))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019576⟫</span><br>");
            $.adamage = R.copy(c.f.rand(5, 40));
            if (R.bool((R.bool(!R.eq($.aras, 0)) && R.bool(!R.eq($.aras, "∞"))))) {
              R.modify(R.slot($, "aras"), "-", $.adamage);
              R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.ara)+'</span>',amount:'<span class="red">'+R.str($.adamage)+'</span>'})+"<br>");
              if (R.bool((R.cmp($.aras, 0) <= 0))) {
                R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.ara) + "</span>⟪019567⟫<br>"));
                $.ara = R.copy(($.arak = R.copy(($.arask = ""))));
                $.arae = R.copy(($.aras = 0));
              }
            }
            if (R.bool((R.bool(!R.eq($.arfs, 0)) && R.bool(!R.eq($.arfs, "∞"))))) {
              R.modify(R.slot($, "arfs"), "-", $.adamage);
              R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.arf)+'</span>',amount:'<span class="red">'+R.str($.adamage)+'</span>'})+"<br>");
              if (R.bool((R.cmp($.arfs, 0) <= 0))) {
                R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.arf) + "</span>⟪019567⟫<br>"));
                $.arf = R.copy(($.arfk = R.copy(($.arfsk = ""))));
                $.arfe = R.copy(($.arfs = 0));
              }
            }
            if (R.bool((R.bool(!R.eq($.arts, 0)) && R.bool(!R.eq($.arts, "∞"))))) {
              R.modify(R.slot($, "arts"), "-", $.adamage);
              R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.art)+'</span>',amount:'<span class="red">'+R.str($.adamage)+'</span>'})+"<br>");
              if (R.bool((R.cmp($.arts, 0) <= 0))) {
                R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.art) + "</span>⟪019567⟫<br>"));
                $.art = R.copy(($.artk = R.copy(($.artsk = ""))));
                $.arte = R.copy(($.arts = 0));
              }
            }
            if (R.bool((R.bool(!R.eq($.arhs, 0)) && R.bool(!R.eq($.arhs, "∞"))))) {
              R.modify(R.slot($, "arhs"), "-", $.adamage);
              R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.arh)+'</span>',amount:'<span class="red">'+R.str($.adamage)+'</span>'})+"<br>");
              if (R.bool((R.cmp($.arts, 0) <= 0))) {
                R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.arh) + "</span>⟪019567⟫<br>"));
                $.arh = R.copy(($.arhk = R.copy(($.arhsk = ""))));
                $.arhe = R.copy(($.arhs = 0));
              }
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019577⟫</span><br>");
          }
        }
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00034⟧"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019578⟫</span><br>\n\t\t<span class=\"neonblue\">⟪019579⟫~”</span><br>");
        $.dice = R.copy(c.f.rand(1, 1024));
        if (R.bool((R.cmp($.dice, 127) <= 0))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str("⟪019580⟫")+'</span>'+"<br>"+'<span class="neonblue">'+R.str(event("minaTake",{item:'<span class="red">'+R.str($.wep)+'</span>'}))+'</span>'+"<br>");
          $.w_wep = R.copy($.wep);
          $.w_wepk = R.copy($.wepk);
          $.w_wepe = R.copy($.wepe);
          $.w_weps = R.copy($.weps);
          $.w_wepsk = R.copy($.wepsk);
        } else if (R.bool((R.cmp($.dice, 635) <= 0))) {
          $.dice2 = R.copy(c.f.rand(1, 5));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str("⟪019583⟫")+'</span>'+"<br>"+'<span class="neonblue">'+R.str(event("minaScan",{item:'<span class="red">'+R.str($.wep)+'</span>',slot:'<span class="red">'+R.str($.dice2)+'</span>'})+"<br>⟪019586⟫~”")+'</span>'+"<br>");
          if (R.bool(R.eq($.dice2, 1))) {
            $.w_itm1 = R.copy($.wep);
            $.w_itmk1 = R.copy($.wepk);
            $.w_itme1 = R.copy($.wepe);
            $.w_itms1 = R.copy($.weps);
            $.w_itmsk1 = R.copy($.wepsk);
          } else if (R.bool(R.eq($.dice2, 2))) {
            $.w_itm2 = R.copy($.wep);
            $.w_itmk2 = R.copy($.wepk);
            $.w_itme2 = R.copy($.wepe);
            $.w_itms2 = R.copy($.weps);
            $.w_itmsk2 = R.copy($.wepsk);
          } else if (R.bool(R.eq($.dice2, 3))) {
            $.w_itm3 = R.copy($.wep);
            $.w_itmk3 = R.copy($.wepk);
            $.w_itme3 = R.copy($.wepe);
            $.w_itms3 = R.copy($.weps);
            $.w_itmsk3 = R.copy($.wepsk);
          } else if (R.bool(R.eq($.dice2, 4))) {
            $.w_itm4 = R.copy($.wep);
            $.w_itmk4 = R.copy($.wepk);
            $.w_itme4 = R.copy($.wepe);
            $.w_itms4 = R.copy($.weps);
            $.w_itmsk4 = R.copy($.wepsk);
          } else if (R.bool(R.eq($.dice2, 5))) {
            $.w_itm5 = R.copy($.wep);
            $.w_itmk5 = R.copy($.wepk);
            $.w_itme5 = R.copy($.wepe);
            $.w_itms5 = R.copy($.weps);
            $.w_itmsk5 = R.copy($.wepsk);
          }
        } else if (R.bool((R.cmp($.dice, 1024) >= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019587⟫</span><br>\n\t\t\t<span class=\"neonblue\">⟪019588⟫~”<br>\n\t\t\t⟪019586⟫~”</span><br>");
          $.w_itm1 = R.copy($.itm1);
          $.w_itmk1 = R.copy($.itmk1);
          $.w_itme1 = R.copy($.itme1);
          $.w_itms1 = R.copy($.itms1);
          $.w_itmsk1 = R.copy($.itmsk1);
          $.w_itm2 = R.copy($.itm2);
          $.w_itmk2 = R.copy($.itmk2);
          $.w_itme2 = R.copy($.itme2);
          $.w_itms2 = R.copy($.itms2);
          $.w_itmsk2 = R.copy($.itmsk2);
          $.w_itm3 = R.copy($.itm3);
          $.w_itmk3 = R.copy($.itmk3);
          $.w_itme3 = R.copy($.itme3);
          $.w_itms3 = R.copy($.itms3);
          $.w_itmsk3 = R.copy($.itmsk3);
          $.w_itm4 = R.copy($.itm4);
          $.w_itmk4 = R.copy($.itmk4);
          $.w_itme4 = R.copy($.itme4);
          $.w_itms4 = R.copy($.itms4);
          $.w_itmsk4 = R.copy($.itmsk4);
          $.w_itm5 = R.copy($.itm5);
          $.w_itmk5 = R.copy($.itmk5);
          $.w_itme5 = R.copy($.itme5);
          $.w_itms5 = R.copy($.itms5);
          $.w_itmsk5 = R.copy($.itmsk5);
          $.itm1 = "";
          $.itmk1 = "";
          $.itme1 = 0;
          $.itms1 = 0;
          $.w_itmsk1 = "";
          $.itm2 = "";
          $.itmk2 = "";
          $.itme2 = 0;
          $.itms2 = 0;
          $.w_itmsk2 = "";
          $.itm3 = "";
          $.itmk3 = "";
          $.itme3 = 0;
          $.itms3 = 0;
          $.w_itmsk3 = "";
          $.itm4 = "";
          $.itmk4 = "";
          $.itme4 = 0;
          $.itms4 = 0;
          $.w_itmsk4 = "";
          $.itm5 = "";
          $.itmk5 = "";
          $.itme5 = 0;
          $.itms5 = 0;
          $.w_itmsk5 = "";
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019589⟫</span><br>\n\t\t\t<span class=\"neonblue\">⟪019590⟫</span><br>");
        }
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00035⟧"))))) {
        if (R.bool((R.cmp($.w_lvl, 255) < 0))) {
          R.increment(R.slot($, "w_lvl"), 1, true);
          R.increment(R.slot($, "w_rage"), 1, true);
        }
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00036⟧"))))) {
        R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
        R.alias(R.slot($, "w_mhp"), R.slot(c.globals, "w_mhp"));
        R.alias(R.slot($, "w_msp"), R.slot(c.globals, "w_msp"));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019591⟫</span><br>");
        $.dice = R.copy(c.f.rand(1, 20));
        if (R.bool((R.cmp($.dice, 14) >= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019592⟫</span><br>");
          $.dice2 = R.copy(c.f.rand(1, 20));
          if (R.bool((R.cmp($.dice2, 10) <= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019593⟫</span><br>");
            $.gain = (R.num($.hp) * R.num(0.3));
          } else if (R.bool((R.cmp($.dice2, 19) <= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019594⟫</span><br>");
            $.gain = (R.num($.hp) * R.num(0.65));
          } else if (R.bool((R.cmp($.dice2, 20) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019595⟫</span><br>");
            $.gain = (R.num($.hp) - R.num(1));
            $.def = R.add($.def, (R.num($.gain) * R.num(0.25)));
          }
          $.w_hp = R.add($.w_hp, (R.num($.gain) * R.num(30)));
          $.w_mhp = R.add($.w_mhp, (R.num($.gain) * R.num(30)));
          $.w_msp = R.add($.w_msp, (R.num($.gain) * R.num(30)));
          $.hp = (R.num($.hp) - R.num($.gain));
          $.rp = (R.num($.rp) - R.num($.gain));
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019596⟫</span><br>");
        }
        if (R.bool((R.cmp($.w_msp, 5003) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019597⟫</span><br>");
          $.w_mhp = (R.num($.w_mhp) * R.num(5));
          $.w_hp = (R.num($.w_hp) * R.num(5));
          $.w_wf = (R.num($.w_wf) * R.num(5));
          $.w_att = (R.num($.w_att) * R.num(5));
          $.w_def = (R.num($.w_def) * R.num(5));
        } else if (R.bool((R.cmp($.w_msp, 13377) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019597⟫</span><br>");
          $.w_mhp = (R.num($.w_mhp) * R.num(10));
          $.w_hp = (R.num($.w_hp) * R.num(10));
          $.w_wf = (R.num($.w_wf) * R.num(10));
          $.w_att = (R.num($.w_att) * R.num(10));
          $.w_def = (R.num($.w_def) * R.num(10));
        } else if (R.bool((R.cmp($.w_msp, 33777) > 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019598⟫</span><br>");
          $.w_mhp = (R.num($.w_mhp) * R.num(30));
          $.w_hp = (R.num($.w_hp) * R.num(30));
          $.w_wf = (R.num($.w_wf) * R.num(30));
          $.w_att = (R.num($.w_att) * R.num(30));
          $.w_def = (R.num($.w_def) * R.num(30));
          $.w_name = "⟦n00243⟧";
        }
        $.log = (R.str($.x_temp_log) + R.str($.log));
        return 0;
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00037⟧"))))) {
        $.event_dice = R.copy(c.f.rand(1, 100));
        if (R.bool((R.cmp($.event_dice, 30) >= 0))) {
          R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
          R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
          R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
          R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
          R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
          R.alias(R.slot($, "ara"), R.slot(c.globals, "ara"));
          R.alias(R.slot($, "arak"), R.slot(c.globals, "arak"));
          R.alias(R.slot($, "arae"), R.slot(c.globals, "arae"));
          R.alias(R.slot($, "aras"), R.slot(c.globals, "aras"));
          R.alias(R.slot($, "arask"), R.slot(c.globals, "arask"));
          R.alias(R.slot($, "arf"), R.slot(c.globals, "arf"));
          R.alias(R.slot($, "arfk"), R.slot(c.globals, "arfk"));
          R.alias(R.slot($, "arfe"), R.slot(c.globals, "arfe"));
          R.alias(R.slot($, "arfs"), R.slot(c.globals, "arfs"));
          R.alias(R.slot($, "arafk"), R.slot(c.globals, "arafk"));
          R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
          R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
          R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
          R.alias(R.slot($, "arts"), R.slot(c.globals, "arts"));
          R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
          R.alias(R.slot($, "w_money"), R.slot(c.globals, "w_money"));
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019600⟫</span><br>");
          $.damage = R.copy(c.f.rand(5, 40));
          if (R.bool((R.bool(!R.eq($.weps, 0)) && R.bool(!R.eq($.weps, "∞"))))) {
            R.modify(R.slot($, "weps"), "-", $.damage);
            R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.wep)+'</span>',amount:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
            if (R.bool((R.cmp($.weps, 0) <= 0))) {
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.wep) + "</span>⟪019567⟫<br>"));
              $.wep = R.copy(($.wepk = R.copy(($.wepsk = ""))));
              $.wepe = R.copy(($.weps = 0));
              $.w_money = R.add($.w_money, (R.num($.damage) * R.num(120)));
            }
          }
          if (R.bool((R.bool(!R.eq($.aras, 0)) && R.bool(!R.eq($.aras, "∞"))))) {
            R.modify(R.slot($, "aras"), "-", $.damage);
            R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.ara)+'</span>',amount:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
            if (R.bool((R.cmp($.aras, 0) <= 0))) {
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.ara) + "</span>⟪019567⟫<br>"));
              $.ara = R.copy(($.arak = R.copy(($.arask = ""))));
              $.arae = R.copy(($.aras = 0));
              $.w_money = R.add($.w_money, (R.num($.damage) * R.num(60)));
            }
          }
          if (R.bool((R.bool(!R.eq($.arfs, 0)) && R.bool(!R.eq($.arfs, "∞"))))) {
            R.modify(R.slot($, "arfs"), "-", $.damage);
            R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.arf)+'</span>',amount:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
            if (R.bool((R.cmp($.arfs, 0) <= 0))) {
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.arf) + "</span>⟪019567⟫<br>"));
              $.arf = R.copy(($.arfk = R.copy(($.arfsk = ""))));
              $.arfe = R.copy(($.arfs = 0));
              $.w_money = R.add($.w_money, (R.num($.damage) * R.num(60)));
            }
          }
          if (R.bool((R.bool(!R.eq($.arts, 0)) && R.bool(!R.eq($.arts, "∞"))))) {
            R.modify(R.slot($, "arts"), "-", $.damage);
            R.modify(R.slot($,"log"),".",event("gearHit",{item:'<span class="red">'+R.str($.art)+'</span>',amount:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
            if (R.bool((R.cmp($.arts, 0) <= 0))) {
              R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.art) + "</span>⟪019567⟫<br>"));
              $.art = R.copy(($.artk = R.copy(($.artsk = ""))));
              $.arte = R.copy(($.arts = 0));
              $.w_money = R.add($.w_money, (R.num($.damage) * R.num(60)));
            }
          }
          $.w_money = R.add($.w_money, (R.num($.damage) * R.num(30)));
          R.modify(R.slot($, "inf"), ".", "a");
          R.modify(R.slot($, "inf"), ".", "f");
          R.modify(R.slot($, "log"), ".", "⟪019603⟫<span class=\"red\">⟪013855⟫</span>⟪002252⟫<span class=\"red\">⟪019601⟫</span>⟪019602⟫<br>");
        }
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00038⟧"))))) {
        R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019528⟫</span><br>");
        $.dice = R.copy(c.f.rand(1, 444));
        if (R.bool((R.cmp($.dice, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
        }
        $.rp = R.add($.rp, $.dice);
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00099⟧"))))) {
        R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
        $.dice = R.copy(c.f.rand(1, 1777));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019604⟫</span><br>");
        if (R.bool((R.cmp($.dice, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
        } else if (R.bool((R.cmp($.dice, 400) <= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019535⟫</span><br>");
        }
        $.rp = R.add($.rp, $.dice);
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00100⟧"))))) {
        R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
        $.dice = R.copy(c.f.rand(1777, 4888));
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019537⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019538⟫</span><br>");
        $.rp = R.add($.rp, $.dice);
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00039⟧"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019605⟫</span><br>");
        $.dice = R.copy(c.f.rand(1, 4));
        if (R.bool(R.eq($.dice, 1))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019606⟫<span class=\"red\">250</span>⟪019607⟫<span class=\"red\">⟪001581⟫</span>⟪007048⟫</span><br>");
          R.modify(R.slot($, "hp"), "-", 250);
          if (R.bool((R.cmp($.hp, 0) < 0))) {
            $.hp = 0;
          }
          R.modify(R.slot($, "inf"), ".", "e");
        } else if (R.bool(R.eq($.dice, 2))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019608⟫<span class=\"red\">250</span>⟪019607⟫<span class=\"red\">⟪003507⟫</span>⟪007048⟫</span><br>");
          R.modify(R.slot($, "hp"), "-", 250);
          if (R.bool((R.cmp($.hp, 0) < 0))) {
            $.hp = 0;
          }
          R.modify(R.slot($, "inf"), ".", "w");
        } else if (R.bool(R.eq($.dice, 3))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019609⟫<span class=\"red\">250</span>⟪019607⟫<span class=\"red\">⟪019610⟫</span>⟪007048⟫</span><br>");
          R.modify(R.slot($, "hp"), "-", 250);
          if (R.bool((R.cmp($.hp, 0) < 0))) {
            $.hp = 0;
          }
          R.modify(R.slot($, "inf"), ".", "u");
        } else if (R.bool(R.eq($.dice, 4))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019611⟫<span class=\"red\">250</span>⟪019607⟫<span class=\"red\">⟪001616⟫</span>⟪007048⟫</span><br>");
          R.modify(R.slot($, "hp"), "-", 250);
          if (R.bool((R.cmp($.hp, 0) < 0))) {
            $.hp = 0;
          }
          R.modify(R.slot($, "inf"), ".", "p");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019612⟫<span class=\"red\">550</span>⟪006864⟫<br>");
          R.modify(R.slot($, "hp"), "-", 550);
          if (R.bool((R.cmp($.hp, 0) < 0))) {
            $.hp = 0;
          }
        }
        $.log = (R.str($.x_temp_log) + R.str($.log));
        return 0;
      }
      if (R.bool((R.bool(R.eq($.w_type, 89)) && R.bool(R.eq($.w_name, "⟦n00040⟧"))))) {

      }
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.w_att_key, "X"), false, true)) && R.bool($.w_type))) && R.bool(!R.bool($.type)))) && R.bool((R.cmp(c.f.rand(1, 100), 90) > 0))))) {
        if (R.bool(R.eq($.w_wep, "⟦i01801⟧"))) {
          R.modify(R.slot($, "log"), ".", "<img src=\"img/other/262.png\"><br>");
        }
        $.damage = R.copy($.mhp);
        R.modify(R.slot($, "log"), ".", ("⟪018917⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
        c.f.checkdmg($.w_name, $.name, $.damage);
        $.hp = 0;
        R.increment(R.slot($, "w_killnum"), 1, true);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        $.killmsg = R.copy(c.f.death($.w_wep_kind, $.w_name, $.w_type, $.w_wep_temp));
        R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "kill"));
        return $.damage;
      }
      R.alias(R.slot($, R.str((R.str("w_") + R.str(R.at($.skillinfo, $.w_wep_kind))))), R.slot(c.globals, R.str((R.str("w_") + R.str(R.at($.skillinfo, $.w_wep_kind))))));
      R.alias(R.slot($, "w_add_skill"), R.slot($, R.str((R.str("w_") + R.str(R.at($.skillinfo, $.w_wep_kind))))));
      if (R.bool(R.eq($.w_club, 18))) {
        $.w_wep_skill = R.copy(c.f.round(R.add((R.num($[R.str((R.str("w_") + R.str(R.at($.skillinfo, $.w_wep_kind))))]) * R.num(0.5)), (R.num(R.add(R.add(R.add(R.add(R.add($.w_wp, $.w_wk), $.w_wc), $.w_wg), $.w_wd), $.w_wf)) * R.num(0.5)))));
      } else {
        $.w_wep_skill = R.copy($[R.str((R.str("w_") + R.str(R.at($.skillinfo, $.w_wep_kind))))]);
      }
      if (R.bool($.skdr)) {
        $.w_wep_skill = R.copy(c.f.sqrt($.w_wep_skill));
      }
      if (R.bool(R.eq($.watt, (-R.num(1))))) {
        if (R.bool(R.eq($.w_wep_kind, "N"))) {
          R.alias(R.slot($, "w_wp"), R.slot(c.globals, "w_wp"));
          $.watt = R.copy(c.f.round(R.arithmetic((R.num($.w_wep_skill) * R.num(2)), "/", 3)));
        } else {
          $.watt = (R.num($.w_wepe) * R.num(2));
        }
      }
      $.hitrate = R.copy(c.f.get_hitrate($.w_wep_kind, $.w_wep_skill, $.w_club, $.w_inf));
      R.modify(R.slot($, "hitrate"), "*", c.f.get_clubskill_bonus_hitrate($.w_club, $.w_skills, "w_", $.club, $.skills, ""));
      $.damage_p = R.copy(c.f.get_damage_p(R.slot($, "w_rage"), $.w_att_key, $.w_type, $.w_name, $.w_club));
      $.hit_time = R.copy(c.f.get_hit_time($.w_att_key, $.w_wep_skill, $.hitrate, $.w_wep_kind, $.w_weps, (R.num(R.at($.infobbs, $.w_wep_kind)) * R.num(c.f.get_clubskill_bonus_imfrate($.w_club, $.w_skills, "w_", $.club, $.skills, ""))), c.f.get_clubskill_bonus_imftime($.w_club, $.w_skills, "w_", $.club, $.skills, ""), (R.num(R.at($.wepimprate, $.w_wep_kind)) * R.num(c.f.get_clubskill_bonus_imprate($.w_club, $.w_skills, "w_", $.club, $.skills, ""))), $.is_wpg, c.f.get_clubskill_bonus_hitrate($.w_club, $.w_skills, "w_", $.club, $.skills, "")));
      if (R.bool((R.cmp(R.at($.hit_time, 1), 0) > 0))) {
        if (R.bool(!R.eq(c.f.strpos($.w_att_key, "R"), false, true))) {
          $.maxdmg = R.copy((R.bool((R.cmp($.mhp, $.wepe) > 0)) ? $.wepe : $.mhp));
          $.damage = R.copy(c.f.rand(1, $.maxdmg));
          R.modify(R.slot($, "log"), ".", ("⟪019524⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
        } else {
          $.gender_dmg_p = R.copy(c.f.check_gender($.w_name, "⟦v00003⟧", $.w_gd, $.gd, $.w_att_key));
          if (R.bool(R.eq($.gender_dmg_p, 0))) {
            $.damage = 1;
          } else {
            R.alias(R.slot($, "w_att"), R.slot(c.globals, "w_att"));
            $.w_active = (R.num(1) - R.num($.active));
            $.attack = R.add($.w_att, $.watt);
            $.defend = R.copy(c.f.checkdef($.def, R.add(R.add(R.add($.arbe, $.arhe), $.arae), $.arfe), $.w_att_key));
            $.damage = R.copy(c.f.get_original_dmg("w_", "", $.attack, $.defend, $.w_wep_skill, $.w_wep_kind));
            if (R.bool(R.eq($.w_wep_kind, "F"))) {
              if (R.bool($.sldr)) {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019525⟫</span><br>");
              } else {
                $.damage = R.copy(c.f.round((R.num(R.add($.w_wepe, $.damage)) * R.num(c.f.get_wf_p("w_", $.w_club, $.w_wepe)))));
              }
            }
            if (R.bool(R.eq($.w_wep_kind, "J"))) {
              $.adddamage = R.arithmetic($.mhp, "/", 3);
              if (R.bool((R.cmp($.adddamage, 20000) > 0))) {
                $.adddamage = 10000;
              }
              R.modify(R.slot($, "damage"), "+", c.f.round(R.add(R.arithmetic((R.num($.w_wepe) * R.num(2)), "/", 3), $.adddamage)));
            }
            c.f.checkarb(R.slot($, "damage"), $.w_wep_kind, $.w_att_key, $.def_key);
            R.modify(R.slot($, "damage"), "*", $.damage_p);
            $.damage = R.copy((R.bool((R.cmp($.damage, 1) > 0)) ? c.f.round($.damage) : 1));
            R.modify(R.slot($, "damage"), "*", $.gender_dmg_p);
          }
          if (R.bool(R.eq($.wepk, "WJ"))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019613⟫</span><br>");
            R.modify(R.slot($, "damage"), "+", c.f.round((R.num($.damage) * R.num(0.5))));
          }
          if (R.bool((R.cmp(R.at($.hit_time, 1), 1) > 0))) {
            $.d_temp = R.copy($.damage);
            if (R.bool(R.eq(R.at($.hit_time, 1), 2))) {
              $.dmg_p = 2;
            } else if (R.bool(R.eq(R.at($.hit_time, 1), 3))) {
              $.dmg_p = 2.8;
            } else {
              $.dmg_p = R.add(2.8, (R.num(0.6) * R.num((R.num(R.at($.hit_time, 1)) - R.num(3)))));
            }
            $.damage = R.copy(c.f.round((R.num($.damage) * R.num($.dmg_p))));
            R.modify(R.slot($, "log"), ".", ("⟪018917⟫" + R.str($.d_temp) + "×" + R.str($.dmg_p) + "＝<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
          } else {
            R.modify(R.slot($, "log"), ".", ("⟪018917⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪006864⟫<br>"));
          }
          $.pdamage = R.copy($.damage);
          R.modify(R.slot($, "damage"), "+", c.f.get_ex_dmg("⟦v00003⟧", 1, $.w_club, R.slot($, "inf"), $.w_att_key, $.w_wep_kind, $.w_wepe, $.w_wep_skill, $.def_key));
          $.damage = R.copy(c.f.checkdmgdef($.damage, $.w_att_key, $.def_key, 0));
          $.gm = R.copy(c.f.ceil(R.arithmetic((R.num(c.f.count_good_man_card(1)) * R.num(c.f.rand(80, 120))), "/", 100)));
          if (R.bool($.gm)) {
            R.modify(R.slot($,"log"),".",event("combatFriendSelf",{card:'<span class="yellow">'+R.str("⟦i02960⟧")+'</span>',damage:'<span class="red">'+R.str($.gm)+'</span>'})+"<br>");
            R.modify(R.slot($, "damage"), "+", $.gm);
          }
          $.bonus_dmg = (R.num(c.f.get_clubskill_bonus_dmg_rate($.w_club, $.w_skills, $.club, $.skills)) * R.num(100));
          if (R.bool((R.cmp($.bonus_dmg, 100) < 0))) {
            R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">⟪019542⟫") + R.str($.bonus_dmg))) + R.str("%⟪025704⟫</span><br>")));
            $.damage = R.copy(c.f.round(R.arithmetic((R.num($.damage) * R.num($.bonus_dmg)), "/", 100)));
          }
          if (R.bool(!R.eq($.damage, $.pdamage))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">⟪019545⟫<span class=\"red\">" + R.str($.damage) + "</span>⟪025703⟫</span><br>"));
          }
        }
        c.f.checkdmg($.w_name, $.name, $.damage);
        c.f.get_dmg_punish($.w_name, $.damage, R.slot($, "w_hp"), $.w_att_key);
        c.f.get_inf("⟦v00003⟧", R.at($.hit_time, 2), $.w_wep_kind);
        c.f.check_kp_wep($.w_name, R.at($.hit_time, 3), R.slot($, "w_wep"), R.slot($, "w_wepk"), R.slot($, "w_wepe"), R.slot($, "w_weps"), R.slot($, "w_wepsk"));
        c.f.exprgup(R.slot($, "w_lvl"), $.lvl, R.slot($, "w_exp"), 0, R.slot($, "rage"));
        R.modify(R.slot($, "hp"), "-", $.damage);
        if (R.bool((R.cmp($.hp, 0) <= 0))) {
          $.tmp_club = R.copy($.club);
          $.hp = 0;
          R.increment(R.slot($, "w_killnum"), 1, true);
          $.rpup = 20;
          if (R.bool(R.eq($.w_club, 19))) {
            $.rpdec = 30;
            R.modify(R.slot($, "rpdec"), "+", c.f.get_clubskill_rp_dec($.w_club, $.w_skills));
            R.modify(R.slot($, "w_rp"), "+", c.f.round(R.arithmetic((R.num($.rpup) * R.num((R.num(100) - R.num($.rpdec)))), "/", 100)));
          } else {
            R.modify(R.slot($, "w_rp"), "+", $.rpup);
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          $.killmsg = R.copy(c.f.death($.w_wep_kind, $.w_name, $.w_type, $.w_wep_temp));
          R.modify(R.slot($, "log"), ".", c.f.npc_chat($.w_type, $.w_name, "kill"));
          if (R.bool((R.cmp($.hp, 0) > 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019616⟫</span><br>");
          }
        }
      } else {
        $.damage = 0;
        R.modify(R.slot($, "log"), ".", "⟪019546⟫<br>");
      }
      $.log = (R.str($.x_temp_log) + R.str($.log));
      c.f.check_gcdf_wep($.w_name, R.at($.hit_time, 0), R.slot($, "w_wep"), $.w_wep_kind, R.slot($, "w_wepk"), R.slot($, "w_wepe"), R.slot($, "w_weps"), R.slot($, "w_wepsk"));
      c.f.addnoise($.w_wep_kind, $.w_wepsk, $.now, $.pls, $.w_pid, $.pid, $.w_wep_kind);
      if (R.bool(R.eq($.w_club, 10))) {
        R.modify(R.slot($, "w_add_skill"), "+", 2);
      } else {
        R.modify(R.slot($, "w_add_skill"), "+", 1);
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_original_dmg", function rule_get_original_dmg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w1","w2","att","def","ws","wp_kind"]);
    try {
      R.alias(R.slot($, "skill_dmg"), R.slot(c.globals, "skill_dmg"));
      R.alias(R.slot($, "dmg_fluc"), R.slot(c.globals, "dmg_fluc"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("pose")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("pose")))));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("tactic")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("tactic")))));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("club")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("club")))));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("inf")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("inf")))));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("active")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("active")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("pose")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("pose")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("tactic")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("tactic")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("club")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("club")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("inf")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("inf")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("active")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("active")))));
      R.alias(R.slot($, R.str((R.str($.w2) + R.str("skills")))), R.slot(c.globals, R.str((R.str($.w2) + R.str("skills")))));
      R.alias(R.slot($, R.str((R.str($.w1) + R.str("skills")))), R.slot(c.globals, R.str((R.str($.w1) + R.str("skills")))));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
      c.f.get_clubskill_bonus($[R.str((R.str($.w1) + R.str("club")))], $[R.str((R.str($.w1) + R.str("skills")))], $.w1, $[R.str((R.str($.w2) + R.str("club")))], $[R.str((R.str($.w2) + R.str("skills")))], $.w2, R.slot($, "att1"), R.slot($, "def1"));
      R.modify(R.slot($, "att"), "+", $.att1);
      R.modify(R.slot($, "def"), "+", $.def1);
      $.attack_p = R.copy(c.f.get_attack_p($.weather, $.pls, $[R.str((R.str($.w1) + R.str("pose")))], $[R.str((R.str($.w1) + R.str("tactic")))], $[R.str((R.str($.w1) + R.str("club")))], $[R.str((R.str($.w1) + R.str("inf")))], $[R.str((R.str($.w1) + R.str("active")))]));
      $.att_pow = (R.num($.att) * R.num($.attack_p));
      $.defend_p = R.copy(c.f.get_defend_p($.weather, $.pls, $[R.str((R.str($.w2) + R.str("pose")))], $[R.str((R.str($.w2) + R.str("tactic")))], $[R.str((R.str($.w2) + R.str("club")))], $[R.str((R.str($.w2) + R.str("inf")))], $[R.str((R.str($.w2) + R.str("active")))]));
      $.def_pow = (R.num($.def) * R.num($.defend_p));
      c.f.get_clubskill_bonus_p($[R.str((R.str($.w1) + R.str("club")))], $[R.str((R.str($.w1) + R.str("skills")))], $.w1, $[R.str((R.str($.w2) + R.str("club")))], $[R.str((R.str($.w2) + R.str("skills")))], $.w2, R.slot($, "attfac"), R.slot($, "deffac"));
      R.modify(R.slot($, "att_pow"), "*", $.attfac);
      R.modify(R.slot($, "def_pow"), "*", $.deffac);
      if (R.bool((R.cmp($.def_pow, 0) <= 0))) {
        $.def_pow = 0.01;
      }
      $.damage = (R.num((R.num(R.arithmetic($.att_pow, "/", $.def_pow)) * R.num($.ws))) * R.num(R.at($.skill_dmg, $.wp_kind)));
      $.dfluc = R.copy(R.at($.dmg_fluc, $.wp_kind));
      R.modify(R.slot($, "dfluc"), "+", c.f.get_clubskill_bonus_fluc($[R.str((R.str($.w1) + R.str("club")))], $[R.str((R.str($.w1) + R.str("skills")))], $.w1, $[R.str((R.str($.w2) + R.str("club")))], $[R.str((R.str($.w2) + R.str("skills")))], $.w2));
      $.dmg_factor = R.arithmetic(R.add(100, c.f.rand((-R.num($.dfluc)), $.dfluc)), "/", 100);
      $.damage = R.copy(c.f.round(R.arithmetic((R.num((R.num($.damage) * R.num($.dmg_factor))) * R.num(c.f.rand(4, 10))), "/", 10)));
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_damage_p", function rule_get_damage_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rg","atkcdt","type","nm","cl","msg"], [0]);
    if (_args.length <= 4) $.cl = 0;
    if (_args.length <= 5) $.msg = "";
    try {
      $.cri_dice = R.copy(c.f.rand(0, 99));
      if (R.bool(R.eq($.cl, 9))) {
        $.rg_m = 50;
        $.dmg_p = 2;
        if (R.bool((R.bool(!R.bool(!R.bool($.msg))) || R.bool((R.cmp($.rg, 255) >= 0))))) {
          $.max_dice = 100;
        } else if (R.bool(!R.eq($.type, 0))) {
          $.max_dice = 40;
        } else {
          $.max_dice = 0;
        }
        $.cri_word = "⟪019617⟫";
      } else {
        $.rg_m = 30;
        $.dmg_p = 1.5;
        if (R.bool((R.cmp($.rg, 255) >= 0))) {
          $.max_dice = 100;
        } else {
          $.max_dice = 30;
        }
        $.cri_word = "⟪019618⟫";
      }
      if (R.bool(!R.eq(c.f.strpos($.atkcdt, "c"), false, true))) {
        $.rg_m = R.copy((R.bool(R.eq($.cl, 9)) ? 20 : 10));
        if (R.bool(!R.eq($.max_dice, 0))) {
          R.modify(R.slot($, "max_dice"), "+", 30);
        }
      }
      if (R.bool((R.bool((R.cmp($.cri_dice, $.max_dice) <= 0)) && R.bool((R.cmp($.rg, $.rg_m) >= 0))))) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.modify(R.slot($, "log"), ".", c.f.npc_chat($.type, $.nm, "critical"));
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪000600⟫<span class=\"yellow\">" + R.str($.rg_m) + "</span>⟪001626⟫<span class=\"red\">" + R.str($.cri_word) + "</span>⟪025704⟫"));
        } else {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "<span class=\"red\">" + R.str($.cri_word) + "</span>⟪025704⟫"));
        }
        R.modify(R.slot($, "rg"), "-", $.rg_m);
        return $.dmg_p;
      } else {
        return 1;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("checkdmg", function rule_checkdmg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p1","p2","d"]);
    if (R.bool((R.cmp($.d, 0) < 0))) {
      $.words = event("damageHeal",{attacker:R.str($.p1),defender:R.str($.p2),amount:'<span class="lime">'+R.str(c.f.abs($.d))+'</span>'});
    } else if (R.bool((R.bool((R.cmp($.d, 100) >= 0)) && R.bool((R.cmp($.d, 150) < 0))))) {
      $.words = event("damage100",{attacker:R.str($.p1),defender:R.str($.p2),low:100,high:150});
    } else if (R.bool((R.bool((R.cmp($.d, 150) >= 0)) && R.bool((R.cmp($.d, 200) < 0))))) {
      $.words = event("damage150",{attacker:R.str($.p1),defender:R.str($.p2),low:150,high:200});
    } else if (R.bool((R.bool((R.cmp($.d, 200) >= 0)) && R.bool((R.cmp($.d, 250) < 0))))) {
      $.words = event("damage200",{attacker:R.str($.p1),defender:R.str($.p2),low:200,high:250});
    } else if (R.bool((R.bool((R.cmp($.d, 250) >= 0)) && R.bool((R.cmp($.d, 300) < 0))))) {
      $.words = event("damage250",{attacker:R.str($.p1),defender:R.str($.p2),low:250,high:300});
    } else if (R.bool((R.bool((R.cmp($.d, 300) >= 0)) && R.bool((R.cmp($.d, 400) < 0))))) {
      $.words = event("damage300",{attacker:R.str($.p1),defender:R.str($.p2),low:300,high:400});
    } else if (R.bool((R.bool((R.cmp($.d, 400) >= 0)) && R.bool((R.cmp($.d, 500) < 0))))) {
      $.words = event("damage400",{attacker:R.str($.p1),defender:R.str($.p2),low:400,high:500});
    } else if (R.bool((R.bool((R.cmp($.d, 500) >= 0)) && R.bool((R.cmp($.d, 600) < 0))))) {
      $.words = event("damage500",{attacker:R.str($.p1),defender:R.str($.p2),low:500,high:600});
    } else if (R.bool((R.bool((R.cmp($.d, 600) >= 0)) && R.bool((R.cmp($.d, 750) < 0))))) {
      $.words = event("damage600",{attacker:R.str($.p1),defender:R.str($.p2),low:600,high:750});
    } else if (R.bool((R.bool((R.cmp($.d, 750) >= 0)) && R.bool((R.cmp($.d, 1000) < 0))))) {
      $.words = event("damage750",{attacker:R.str($.p1),defender:R.str($.p2),low:750,high:1000});
    } else if (R.bool((R.bool((R.cmp($.d, 1000) >= 0)) && R.bool((R.cmp($.d, 5000) < 0))))) {
      $.words = event("damage1000",{attacker:R.str($.p1),defender:R.str($.p2),low:1000,high:5000});
    } else if (R.bool((R.bool((R.cmp($.d, 5000) >= 0)) && R.bool((R.cmp($.d, 10000) < 0))))) {
      $.words = event("damage5000",{attacker:R.str($.p1),defender:R.str($.p2),low:5000,high:10000});
    } else if (R.bool((R.bool((R.cmp($.d, 10000) >= 0)) && R.bool((R.cmp($.d, 50000) < 0))))) {
      $.words = event("damage10000",{attacker:R.str($.p1),defender:R.str($.p2),low:10000,high:50000});
    } else if (R.bool((R.bool((R.cmp($.d, 50000) >= 0)) && R.bool((R.cmp($.d, 200000) < 0))))) {
      $.words = event("damage50000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
    } else if (R.bool((R.bool((R.cmp($.d, 200000) >= 0)) && R.bool((R.cmp($.d, 500000) < 0))))) {
      $.words = event("damage200000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
    } else if (R.bool((R.cmp($.d, 500000) >= 0))) {
      $.words = event("damage500000",{attacker:R.str($.p1),defender:R.str($.p2),amount:$.d});
    } else {
      $.words = "";
    }
    if (R.bool($.words)) {
      c.f.addnews(0, "damage", $.words);
    }
    return null;
    return null;
  });
  c.declare("checkdef", function rule_checkdef(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["def","ardef","aky","active"]);
    if (_args.length <= 3) $.active = 0;
    try {
      R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      $.defend = R.add($.def, $.ardef);
      if (R.bool(!R.eq(c.f.strpos($.aky, "N"), false, true))) {
        $.Ndice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.Ndice, R.at($.specialrate, "N")) < 0))) {
          $.defend = R.add($.def, c.f.round(R.arithmetic($.ardef, "/", 2)));
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? ("<span class=\"yellow\">⟪019655⟫" + R.str($.w_name) + "⟪019656⟫</span><br>") : ("<span class=\"yellow\">" + R.str($.w_name) + "⟪019657⟫</span><br>")));
        }
      }
      return $.defend;
      return null;
    } finally { R.release($); }
  });
  c.declare("checkarb", function rule_checkarb(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dmg","w","aky","dky","active"], [0]);
    if (_args.length <= 4) $.active = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      $.dmginv = false;
      if (R.bool((R.bool(!R.eq(c.f.strpos($.aky, "n"), false, true)) && R.bool((R.bool(!R.eq(c.f.strpos($.dky, "B"), false, true)) || R.bool(!R.eq(c.f.strpos($.dky, $.w), false, true))))))) {
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, R.at($.specialrate, "n")) < 0))) {
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? ("<span class=\"yellow\">⟪019658⟫" + R.str($.w_name) + "⟪019659⟫</span><br>") : ("<span class=\"yellow\">" + R.str($.w_name) + "⟪019660⟫</span><br>")));
          return null;
        }
      }
      if (R.bool(!R.eq(c.f.strpos($.dky, "B"), false, true))) {
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, R.at($.specialrate, "B")) < 0))) {
          $.dmg = 1;
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? ("<span class=\"yellow\">⟪019661⟫" + R.str($.w_name) + "⟪019662⟫</span><br>") : ("<span class=\"yellow\">" + R.str($.w_name) + "⟪019663⟫</span><br>")));
          $.dmginv = true;
        } else {
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? "⟪019664⟫<br>" : ("⟪019665⟫" + R.str($.w_name) + "⟪019666⟫<br>")));
        }
      }
      if (R.bool((R.bool(!R.eq(c.f.strpos($.dky, $.w), false, true)) && R.bool(!R.bool($.dmginv))))) {
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, 90) < 0))) {
          R.modify(R.slot($, "dmg"), "/", 2);
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? ("<span class=\"yellow\">" + R.str($.w_name) + "⟪019667⟫</span><br>") : ("<span class=\"yellow\">⟪019668⟫" + R.str($.w_name) + "⟪019669⟫</span><br>")));
        } else {
          R.modify(R.slot($, "log"), ".", (R.bool($.active) ? (R.str($.w_name) + "⟪019670⟫<br>") : "⟪019671⟫<br>"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("checkdmgdef", function rule_checkdmgdef(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dmg","aky","dky","active"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      if (R.bool(!R.eq(c.f.strpos($.dky, "h"), false, true))) {
        if (R.bool($.active)) {
          $.nm = R.copy($.w_name);
        } else {
          $.nm = "⟦v00003⟧";
        }
        $.flag = 1;
      } else {
        $.flag = 0;
      }
      if (R.bool($.flag)) {
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dmg, R.add(1950, $.dice)) > 0))) {
          if (R.bool((R.cmp($.dice, 90) < 0))) {
            $.dmg = R.add(1950, $.dice);
            R.modify(R.slot($, "log"), ".", ("⟪000323⟫" + R.str($.nm) + "⟪019672⟫<br>"));
          } else {
            R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪019673⟫<br>"));
          }
        }
      }
      return $.dmg;
      return null;
    } finally { R.release($); }
  });
  c.declare("checkdmgreflex", function rule_checkdmgreflex(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dmg","ar"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.eq(c.f.strpos($.ar, "B"), false, true))) {
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, 90) < 0))) {
          $.dmg = 1;
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019674⟫</span>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪019675⟫");
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("getatkkey", function rule_getatkkey(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w","ah","ab","aa","af","at","atkind","is_wpg"]);
    try {
      R.alias(R.slot($, "ex_attack"), R.slot(c.globals, "ex_attack"));
      $.atkcdt = "";
      $.eqpkey = (R.str((R.str((R.str((R.str((R.str((R.str($.w) + R.str($.ah))) + R.str($.ab))) + R.str($.aa))) + R.str($.af))) + R.str($.at))) + R.str(c.f.substr($.atkind, 1, 1)));
      const _loop9Source = R.list(["c", "l", "g", "H", "h", "N", "n", "X", "L", "-", "*", "+"]);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.value = R.copy(_loop9Source[_loop9Key]);
        if (R.bool(!R.eq(c.f.strpos($.eqpkey, $.value), false, true))) {
          R.modify(R.slot($, "atkcdt"), ".", (R.str("_") + R.str($.value)));
        }
      }
      if (R.bool(!R.bool($.is_wpg))) {
        const _loop10Source = R.list(["r", "R"]);
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.value = R.copy(_loop10Source[_loop10Key]);
          if (R.bool(!R.eq(c.f.strpos($.w, $.value), false, true))) {
            R.modify(R.slot($, "atkcdt"), ".", (R.str("_") + R.str($.value)));
          }
        }
      }
      const _loop11Source = $.ex_attack;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.value = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool(!R.eq(c.f.strpos($.w, $.value), false, true)) && R.bool(!R.bool($.is_wpg))))) {
          R.modify(R.slot($, "atkcdt"), ".", (R.str("_") + R.str($.value)));
        }
      }
      return $.atkcdt;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_hit_time", function rule_get_hit_time(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ky","ws","htr","wk","lmt","infr","inft","wimpr","is_wpg","hitratebonus"]);
    if (_args.length <= 8) $.is_wpg = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(R.eq($.lmt, $.nosta))) {
        R.modify(R.slot($, "wimpr"), "*", 2);
        if (R.bool($.is_wpg)) {
          R.modify(R.slot($, "wimpr"), "*", 4);
        }
      }
      if (R.bool(!R.eq(c.f.strpos($.ky, "r"), false, true))) {
        $.atk_t = R.copy((R.bool((R.cmp($.ws, 800) >= 0)) ? 6 : R.add(2, c.f.floor(R.arithmetic($.ws, "/", 200)))));
        if (R.bool((R.bool((R.bool(R.eq($.wk, "C")) || R.bool(R.eq($.wk, "D")))) || R.bool(R.eq($.wk, "F"))))) {
          if (R.bool(R.eq($.lmt, $.nosta))) {
            $.lmt = 99;
          }
          if (R.bool((R.cmp($.atk_t, $.lmt) > 0))) {
            $.atk_t = R.copy($.lmt);
          }
        }
        if (R.bool((R.bool(R.eq($.wk, "G")) && R.bool((R.cmp($.atk_t, $.lmt) > 0))))) {
          $.atk_t = R.copy($.lmt);
        }
        $.ht_t = 0;
        $.inf_t = 0;
        $.wimp_t = 0;
        _loop12: for (($.i = 1); R.bool(((R.cmp($.i, $.atk_t) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.dice = R.copy(c.f.rand(0, 99));
          $.dice2 = R.copy(c.f.rand(0, 99));
          $.dice3 = R.copy(c.f.rand(0, 99));
          if (R.bool((R.cmp($.dice, $.htr) < 0))) {
            R.increment(R.slot($, "ht_t"), 1, true);
            if (R.bool((R.cmp($.dice2, $.infr) < 0))) {
              R.modify(R.slot($, "inf_t"), "+", $.inft);
            }
            if (R.bool((R.cmp($.dice3, $.wimpr) < 0))) {
              R.increment(R.slot($, "wimp_t"), 1, true);
            }
          }
          R.modify(R.slot($, "htr"), "*", (R.num(0.8) * R.num($.hitratebonus)));
          R.modify(R.slot($, "infr"), "*", 0.9);
          R.modify(R.slot($, "wimpr"), "*", (R.bool((R.cmp($.wimpr, 0) <= 0)) ? 1 : 1.2));
        }
      } else {
        $.atk_t = 1;
        $.ht_t = 0;
        $.inf_t = 0;
        $.wimp_t = 0;
        $.dice = R.copy(c.f.rand(0, 99));
        $.dice2 = R.copy(c.f.rand(0, 99));
        $.dice3 = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, $.htr) < 0))) {
          $.ht_t = 1;
          if (R.bool((R.cmp($.dice2, $.infr) < 0))) {
            R.modify(R.slot($, "inf_t"), "+", $.inft);
          }
          if (R.bool((R.cmp($.dice3, $.wimpr) < 0))) {
            $.wimp_t = 1;
          }
        }
      }
      if (R.bool((R.bool((R.cmp($.atk_t, 1) > 0)) && R.bool((R.cmp($.ht_t, 0) > 0))))) {
        R.modify(R.slot($, "log"), ".", (R.str($.atk_t) + "⟪019676⟫<span class=\"yellow\">" + R.str($.ht_t) + "</span>⟪019677⟫"));
      }
      return R.list([R.copy($.atk_t), R.copy($.ht_t), R.copy($.inf_t), R.copy($.wimp_t)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("getdefkey", function rule_getdefkey(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w","ah","ab","aa","af","at","atkind"]);
    try {
      R.alias(R.slot($, "ex_dmg_def"), R.slot(c.globals, "ex_dmg_def"));
      $.defcdt = "";
      $.eqpkey = (R.str((R.str((R.str((R.str((R.str((R.str($.w) + R.str($.ah))) + R.str($.ab))) + R.str($.aa))) + R.str($.af))) + R.str($.at))) + R.str(c.f.substr($.atkind, 1, 1)));
      const _loop13Source = R.list(["B", "b", "h", "R", "-", "*", "+"]);
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.value = R.copy(_loop13Source[_loop13Key]);
        if (R.bool(!R.eq(c.f.strpos($.eqpkey, $.value), false, true))) {
          R.modify(R.slot($, "defcdt"), ".", (R.str("_") + R.str($.value)));
        }
      }
      if (R.bool(!R.eq(c.f.strpos($.eqpkey, "A"), false, true))) {
        R.modify(R.slot($, "defcdt"), ".", "_P_K_G_C_D_F_J");
      } else {
        const _loop14Source = R.list(["P", "K", "G", "C", "D", "F"]);
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.value = R.copy(_loop14Source[_loop14Key]);
          if (R.bool(!R.eq(c.f.strpos($.eqpkey, $.value), false, true))) {
            R.modify(R.slot($, "defcdt"), ".", (R.str("_") + R.str($.value)));
          }
        }
        if (R.bool(!R.eq(c.f.strpos($.eqpkey, "G"), false, true))) {
          R.modify(R.slot($, "defcdt"), ".", "_J");
        }
      }
      const _loop15Source = $.ex_dmg_def;
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.value = R.copy(_loop15Source[_loop15Key]);
        if (R.bool((R.bool(!R.eq(c.f.strpos($.eqpkey, $.value), false, true)) || R.bool(!R.eq(c.f.strpos($.eqpkey, "a"), false, true))))) {
          R.modify(R.slot($, "defcdt"), ".", (R.str("_") + R.str($.value)));
        }
      }
      return $.defcdt;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_ex_dmg", function rule_get_ex_dmg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm","sd","clb","inf","ky","wk","we","ws","dky"], [3]);
    try {
      if (R.bool($.ky)) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "exdmgname"), R.slot(c.globals, "exdmgname"));
        R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
        R.alias(R.slot($, "ex_attack"), R.slot(c.globals, "ex_attack"));
        R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        R.alias(R.slot($, "ex_dmg_def"), R.slot(c.globals, "ex_dmg_def"));
        R.alias(R.slot($, "ex_base_dmg"), R.slot(c.globals, "ex_base_dmg"));
        R.alias(R.slot($, "ex_max_dmg"), R.slot(c.globals, "ex_max_dmg"));
        R.alias(R.slot($, "ex_wep_dmg"), R.slot(c.globals, "ex_wep_dmg"));
        R.alias(R.slot($, "ex_skill_dmg"), R.slot(c.globals, "ex_skill_dmg"));
        R.alias(R.slot($, "ex_dmg_fluc"), R.slot(c.globals, "ex_dmg_fluc"));
        R.alias(R.slot($, "ex_inf"), R.slot(c.globals, "ex_inf"));
        R.alias(R.slot($, "ex_inf_r"), R.slot(c.globals, "ex_inf_r"));
        R.alias(R.slot($, "ex_max_inf_r"), R.slot(c.globals, "ex_max_inf_r"));
        R.alias(R.slot($, "ex_skill_inf_r"), R.slot(c.globals, "ex_skill_inf_r"));
        R.alias(R.slot($, "ex_inf_punish"), R.slot(c.globals, "ex_inf_punish"));
        R.alias(R.slot($, "ex_good_wep"), R.slot(c.globals, "ex_good_wep"));
        R.alias(R.slot($, "ex_good_club"), R.slot(c.globals, "ex_good_club"));
        $.ex_final_dmg = 0;
        $.exinv = false;
        $.ex_list = R.record();
        const _loop16Source = $.ex_attack;
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.ex_dmg_sign = R.copy(_loop16Source[_loop16Key]);
          if (R.bool(!R.eq(c.f.strpos($.ky, $.ex_dmg_sign), false, true))) {
            R.child(R.slot($, "ex_list")).value = R.copy($.ex_dmg_sign);
          }
        }
        if (R.bool((R.bool(!R.eq(c.f.strpos($.dky, "b"), false, true)) && R.bool(!R.bool(!R.bool($.ex_list)))))) {
          $.dice = R.copy(c.f.rand(0, 99));
          if (R.bool((R.cmp($.dice, R.at($.specialrate, "b")) < 0))) {
            $.ex_final_dmg = 1;
            $.exnum = 0;
            const _loop17Source = $.ex_attack;
            _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
              c.tick();
              $.ex_dmg_sign = R.copy(_loop17Source[_loop17Key]);
              if (R.bool(!R.eq(c.f.strpos($.ky, $.ex_dmg_sign), false, true))) {
                R.increment(R.slot($, "exnum"), 1, true);
              }
            }
            R.modify(R.slot($, "log"), ".", ("<span class=\"red\">⟪019678⟫</span>⟪019679⟫<span class=\"red\">" + R.str($.exnum) + "</span>⟪006864⟫<br>"));
            $.exinv = true;
          } else {
            R.modify(R.slot($, "log"), ".", "⟪019680⟫<br>");
          }
        }
        if (R.bool(!R.bool($.exinv))) {
          const _loop18Source = $.ex_list;
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.ex_dmg_sign = R.copy(_loop18Source[_loop18Key]);
            $.dmgnm = R.copy(R.at($.exdmgname, $.ex_dmg_sign));
            $.def = R.copy(R.at($.ex_dmg_def, $.ex_dmg_sign));
            $.bdmg = R.copy(R.at($.ex_base_dmg, $.ex_dmg_sign));
            $.mdmg = R.copy(R.at($.ex_max_dmg, $.ex_dmg_sign));
            $.wdmg = R.copy(R.at($.ex_wep_dmg, $.ex_dmg_sign));
            $.sdmg = R.copy(R.at($.ex_skill_dmg, $.ex_dmg_sign));
            $.fluc = R.copy(R.at($.ex_dmg_fluc, $.ex_dmg_sign));
            if (R.bool(c.f.in_array($.ex_dmg_sign, c.f.array_keys($.ex_inf)))) {
              $.dmginf = R.copy(R.at($.exdmginf, R.at($.ex_inf, $.ex_dmg_sign)));
              $.ex_inf_sign = R.copy(R.at($.ex_inf, $.ex_dmg_sign));
              $.infr = R.copy(R.at($.ex_inf_r, $.ex_inf_sign));
              $.minfr = R.copy(R.at($.ex_max_inf_r, $.ex_inf_sign));
              $.sinfr = R.copy(R.at($.ex_skill_inf_r, $.ex_inf_sign));
              $.punish = R.copy(R.at($.ex_inf_punish, $.ex_dmg_sign));
              $.e_htr = R.copy((R.bool(R.eq(R.at($.ex_good_club, $.ex_inf_sign), $.clb)) ? 20 : 0));
            } else {
              $.ex_inf_sign = "";
              $.punish = 1;
              $.e_htr = 0;
            }
            $.wk_dmg_p = R.copy((R.bool(R.eq(R.at($.ex_good_wep, $.ex_dmg_sign), $.wk)) ? 2 : 1));
            $.e_dmg = R.add(R.add($.bdmg, R.arithmetic($.we, "/", $.wdmg)), R.arithmetic($.ws, "/", $.sdmg));
            if (R.bool((R.bool((R.cmp($.mdmg, 0) > 0)) && R.bool(!R.eq($.wk, "H"))))) {
              $.e_dmg = R.copy(c.f.round(R.arithmetic((R.num((R.num((R.num($.wk_dmg_p) * R.num($.mdmg))) * R.num(R.arithmetic($.e_dmg, "/", R.add($.e_dmg, R.arithmetic($.mdmg, "/", 2)))))) * R.num(c.f.rand((R.num(100) - R.num($.fluc)), R.add(100, $.fluc)))), "/", 100)));
            } else {
              $.e_dmg = R.copy(c.f.round(R.arithmetic((R.num((R.num($.wk_dmg_p) * R.num($.e_dmg))) * R.num(c.f.rand((R.num(100) - R.num($.fluc)), R.add(100, $.fluc)))), "/", 100)));
            }
            $.ex_def_dice = R.copy(c.f.rand(0, 99));
            if (R.bool((R.bool(R.eq(c.f.strpos($.dky, $.def), false, true)) || R.bool((R.cmp($.ex_def_dice, 90) > 0))))) {
              if (R.bool(!R.eq(c.f.strpos($.dky, $.def), false, true))) {
                R.modify(R.slot($, "log"), ".", "⟪019681⟫");
              }
              if (R.bool((R.bool((R.bool($.ex_inf_sign) && R.bool(!R.eq(c.f.strpos($.inf, $.ex_inf_sign), false, true)))) && R.bool((R.cmp($.punish, 1) > 0))))) {
                R.modify(R.slot($, "log"), ".", ("⟪019526⟫" + R.str($.nm) + "⟪019682⟫" + R.str($.dmginf) + "⟪025707⟫" + R.str($.dmgnm) + "⟪019683⟫"));
                R.modify(R.slot($, "e_dmg"), "*", $.punish);
              } else if (R.bool((R.bool((R.bool($.ex_inf_sign) && R.bool(!R.eq(c.f.strpos($.inf, $.ex_inf_sign), false, true)))) && R.bool((R.cmp($.punish, 1) < 0))))) {
                R.modify(R.slot($, "log"), ".", ("⟪019526⟫" + R.str($.nm) + "⟪019682⟫" + R.str($.dmginf) + "⟪025707⟫" + R.str($.dmgnm) + "⟪019684⟫"));
                R.modify(R.slot($, "e_dmg"), "*", $.punish);
              } else {
                R.modify(R.slot($, "e_htr"), "+", R.add($.infr, (R.num($.ws) * R.num($.sinfr))));
                $.e_htr = R.copy((R.bool((R.cmp($.e_htr, $.minfr) > 0)) ? $.minfr : $.e_htr));
              }
              $.e_dmg = R.copy(c.f.round($.e_dmg));
              R.modify(R.slot($, "log"), ".", (R.str($.dmgnm) + "⟪019685⟫<span class=\"red\">" + R.str($.e_dmg) + "</span>⟪019686⟫<br>"));
              if (R.bool((R.bool(!R.bool(!R.bool($.ex_inf_sign))) && R.bool(R.eq(c.f.strpos($.inf, $.ex_inf_sign), false, true))))) {
                $.dice = R.copy(c.f.rand(0, 99));
                if (R.bool((R.cmp($.dice, $.e_htr) < 0))) {
                  R.modify(R.slot($, "inf"), ".", $.ex_inf_sign);
                  if (R.bool(R.eq($.sd, 0))) {
                    R.alias(R.slot($, "w_combat_inf"), R.slot(c.globals, "w_combat_inf"));
                    R.modify(R.slot($, "w_combat_inf"), ".", $.ex_inf_sign);
                  }
                  R.modify(R.slot($, "log"), ".", ("⟪019687⟫" + R.str($.nm) + R.str($.dmginf) + "⟪007048⟫<br>"));
                  R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
                  R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
                  if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
                    c.f.addnews($.now, "inf", $.w_name, $.name, $.ex_inf_sign);
                  } else {
                    c.f.addnews($.now, "inf", $.name, $.w_name, $.ex_inf_sign);
                  }
                }
              }
            } else {
              $.e_dmg = R.copy(c.f.round(R.arithmetic($.e_dmg, "/", 2)));
              R.modify(R.slot($, "log"), ".", (R.str($.dmgnm) + "⟪019688⟫<span class=\"red\">" + R.str($.e_dmg) + "</span>⟪019686⟫<br>"));
            }
            R.modify(R.slot($, "ex_final_dmg"), "+", $.e_dmg);
          }
        }
        return $.ex_final_dmg;
      } else {
        return 0;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("get_wf_p", function rule_get_wf_p(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["w","clb","we"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, R.str((R.str($.w) + R.str("sp")))), R.slot(c.globals, R.str((R.str($.w) + R.str("sp")))));
      R.alias(R.slot($, R.str((R.str($.w) + R.str("skills")))), R.slot(c.globals, R.str((R.str($.w) + R.str("skills")))));
      if (R.bool(!R.bool(!R.bool($.w)))) {
        $.factor = 0.5;
      } else {
        $.we = R.copy((R.bool((R.cmp($.we, 0) > 0)) ? $.we : 1));
        if (R.bool(R.eq($.clb, 9))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubskills.func.php")), $, true, false);
          $.spd0 = R.copy(c.f.round((R.num((R.num(0.2) * R.num(c.f.get_clubskill_bonus_spd($.clb, $[R.str((R.str($.w) + R.str("skills")))])))) * R.num($.we))));
        } else {
          $.spd0 = R.copy(c.f.round((R.num(0.25) * R.num($.we))));
        }
        if (R.bool((R.cmp($.spd0, $[R.str((R.str($.w) + R.str("sp")))]) >= 0))) {
          $.spd = (R.num($[R.str((R.str($.w) + R.str("sp")))]) - R.num(1));
        } else {
          $.spd = R.copy($.spd0);
        }
        $.factor = R.add(0.5, R.arithmetic(R.arithmetic($.spd, "/", $.spd0), "/", 2));
        $.f = R.copy(c.f.round((R.num(100) * R.num($.factor))));
        R.modify(R.slot($, "log"), ".", ("⟪019689⟫" + R.str($.spd) + "⟪019690⟫" + R.str($.f) + "⟪019691⟫"));
        R.modify(R.slot($, R.str((R.str($.w) + R.str("sp")))), "-", $.spd);
      }
      return $.factor;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_kp_wep", function rule_check_kp_wep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm","ht","wp","wk","we","ws","wsk"], [2,3,4,5,6]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.cmp($.ht, 0) > 0)) && R.bool(R.eq($.ws, $.nosta))))) {
        R.modify(R.slot($, "we"), "-", $.ht);
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫" + R.str($.wp) + "⟪019692⟫" + R.str($.ht) + "⟪025704⟫<br>"));
        }
        if (R.bool((R.cmp($.we, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str($.wp) + "</span>⟪019693⟫<br>"));
          $.wp = "⟦i00428⟧";
          $.wk = "WN";
          $.we = 0;
          $.ws = R.copy($.nosta);
          $.wsk = "";
        }
      } else if (R.bool((R.bool((R.cmp($.ht, 0) > 0)) && R.bool(!R.eq($.ws, $.nosta))))) {
        R.modify(R.slot($, "ws"), "-", $.ht);
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫" + R.str($.wp) + "⟪019566⟫" + R.str($.ht) + "⟪025704⟫<br>"));
        }
        if (R.bool((R.cmp($.ws, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str($.wp) + "</span>⟪019693⟫<br>"));
          $.wp = "⟦i00428⟧";
          $.wk = "WN";
          $.we = 0;
          $.ws = R.copy($.nosta);
          $.wsk = "";
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_gcdf_wep", function rule_check_gcdf_wep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm","ht","wp","wp_kind","wk","we","ws","wsk"], [2,4,5,6,7]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.wp_kind, "C")) || R.bool(R.eq($.wp_kind, "D")))) || R.bool(R.eq($.wp_kind, "F")))) && R.bool(!R.eq($.ws, $.nosta))))) {
        R.modify(R.slot($, "ws"), "-", $.ht);
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪019694⟫" + R.str($.ht) + "⟪007061⟫" + R.str($.wp) + "⟪025703⟫<br>"));
        }
        if (R.bool((R.cmp($.ws, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str($.wp) + "</span>⟪019695⟫<br>"));
          $.wp = "⟦i00428⟧";
          $.wsk = "";
          $.wk = "WN";
          $.we = 0;
          $.ws = R.copy($.nosta);
        }
      } else if (R.bool((R.bool((R.bool(R.eq($.wp_kind, "G")) || R.bool(R.eq($.wp_kind, "J")))) && R.bool(!R.eq($.ws, $.nosta))))) {
        R.modify(R.slot($, "ws"), "-", $.ht);
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫" + R.str($.wp) + "⟪019696⟫" + R.str($.ht) + "⟪025703⟫<br>"));
        }
        if (R.bool((R.cmp($.ws, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str($.wp) + "</span>⟪019697⟫<br>"));
          $.ws = R.copy($.nosta);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_inf", function rule_get_inf(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm","ht","wp_kind"]);
    try {
      if (R.bool((R.cmp($.ht, 0) > 0))) {
        R.alias(R.slot($, "infatt"), R.slot(c.globals, "infatt"));
        $.infatt_dice = R.copy(c.f.rand(1, 4));
        if (R.bool((R.bool(R.eq($.infatt_dice, 1)) && R.bool(!R.eq(c.f.strpos(R.at($.infatt, $.wp_kind), "b"), false, true))))) {
          $.inf_att = "b";
        } else if (R.bool((R.bool(R.eq($.infatt_dice, 2)) && R.bool(!R.eq(c.f.strpos(R.at($.infatt, $.wp_kind), "h"), false, true))))) {
          $.inf_att = "h";
        } else if (R.bool((R.bool(R.eq($.infatt_dice, 3)) && R.bool(!R.eq(c.f.strpos(R.at($.infatt, $.wp_kind), "a"), false, true))))) {
          $.inf_att = "a";
        } else if (R.bool((R.bool(R.eq($.infatt_dice, 4)) && R.bool(!R.eq(c.f.strpos(R.at($.infatt, $.wp_kind), "f"), false, true))))) {
          $.inf_att = "f";
        }
        if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
          $.w = "";
        } else {
          $.w = "w_";
        }
        if (R.bool($.inf_att)) {
          R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
          R.alias(R.slot($, R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att)))), R.slot(c.globals, R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att)))));
          R.alias(R.slot($, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("k")))), R.slot(c.globals, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("k")))));
          R.alias(R.slot($, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("e")))), R.slot(c.globals, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("e")))));
          R.alias(R.slot($, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))), R.slot(c.globals, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))));
          R.alias(R.slot($, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("sk")))), R.slot(c.globals, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("sk")))));
          if (R.bool($[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))])) {
            R.modify(R.slot($, R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))), "-", $.ht);
            if (R.bool(R.eq($.nm, "⟦v00003⟧"))) {
              R.modify(R.slot($, "log"), ".", ("⟪001792⟫" + R.str($[R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att)))]) + "⟪019566⟫" + R.str($.ht) + "⟪025704⟫<br>"));
            }
            if (R.bool((R.cmp($[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))], 0) <= 0))) {
              R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str($[R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att)))]) + "</span>⟪019698⟫<br>"));
              $[R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att)))] = R.copy(($[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("k")))] = R.copy(($[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("sk")))] = ""))));
              $[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("e")))] = R.copy(($[R.str((R.str((R.str((R.str($.w) + R.str("ar"))) + R.str($.inf_att))) + R.str("s")))] = 0));
            }
          } else {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.alias(R.slot($, R.str((R.str($.w) + R.str("inf")))), R.slot(c.globals, R.str((R.str($.w) + R.str("inf")))));
            R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
            if (R.bool(R.eq(c.f.strpos($[R.str((R.str($.w) + R.str("inf")))], $.inf_att), false, true))) {
              R.modify(R.slot($, R.str((R.str($.w) + R.str("inf")))), ".", $.inf_att);
              if (R.bool(R.eq($.w, "w_"))) {
                R.alias(R.slot($, R.str((R.str($.w) + R.str("combat_inf")))), R.slot(c.globals, R.str((R.str($.w) + R.str("combat_inf")))));
                R.modify(R.slot($, R.str((R.str($.w) + R.str("combat_inf")))), ".", $.inf_att);
              }
              R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪001824⟫<span class=\"red\">" + R.str(R.at($.infinfo, $.inf_att)) + "</span>⟪019699⟫<br>"));
            }
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_dmg_punish", function rule_get_dmg_punish(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm","dmg","hp","a_ky"], [2]);
    try {
      if (R.bool((R.cmp($.dmg, 1000) >= 0))) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.cmp($.dmg, 2000) < 0))) {
          $.hp_d = R.copy(c.f.floor(R.arithmetic($.hp, "/", 2)));
        } else if (R.bool((R.cmp($.dmg, 5000) < 0))) {
          $.hp_d = R.copy(c.f.floor(R.arithmetic((R.num($.hp) * R.num(2)), "/", 3)));
        } else {
          $.hp_d = R.copy(c.f.floor(R.arithmetic((R.num($.hp) * R.num(4)), "/", 5)));
        }
        if (R.bool(!R.eq(c.f.strpos($.a_ky, "H"), false))) {
          $.hp_d = R.copy(c.f.floor(R.arithmetic($.hp_d, "/", 10)));
        }
        R.modify(R.slot($,"log"),".",asActor("brutalCost",$.nm,{number:'<span class="red">'+R.str($.hp_d)+'</span>',type:'<span class="red">'+R.str("⟪019702⟫")+'</span>'})+"<br>");
        R.modify(R.slot($, "hp"), "-", $.hp_d);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("exprgup", function rule_exprgup(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["lv_a","lv_d","exp","isplayer","rg"], [0,2,4]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.expup = R.copy(c.f.round(R.arithmetic((R.num($.lv_d) - R.num($.lv_a)), "/", 3)));
      $.expup = R.copy((R.bool((R.cmp($.expup, 0) > 0)) ? $.expup : 1));
      R.modify(R.slot($, "exp"), "+", $.expup);
      if (R.bool($.isplayer)) {
        R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
        $.nl_exp = R.copy($.upexp);
      } else {
        R.alias(R.slot($, "w_upexp"), R.slot(c.globals, "w_upexp"));
        $.nl_exp = R.copy($.w_upexp);
      }
      if (R.bool((R.cmp($.exp, $.nl_exp) >= 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.lvlup($.lv_a, $.exp, $.isplayer);
      }
      $.rgup = R.copy(c.f.round(R.arithmetic((R.num($.lv_a) - R.num($.lv_d)), "/", 3)));
      R.modify(R.slot($, "rg"), "+", (R.bool((R.cmp($.rgup, 0) > 0)) ? $.rgup : 1));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("addnoise", function rule_addnoise(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wp_kind","wsk","ntime","npls","nid1","nid2","nmode"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(c.f.array_key_exists($.npls, $.plsinfo)))) {
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.wp_kind, "G")) && R.bool(R.eq(c.f.strpos($.wsk, "S"), false, true)))) || R.bool(R.eq($.wp_kind, "F"))))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = R.copy($.nmode);
        c.f.save_combatinfo();
      } else if (R.bool(!R.eq(c.f.strpos($.wsk, "d"), false, true))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = "D";
        c.f.save_combatinfo();
      }
      if (R.bool((R.cmp(c.f.strlen($.wp_kind), 3) >= 0))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = R.copy($.wp_kind);
        c.f.save_combatinfo();
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_gender", function rule_check_gender(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nm_a","nm_d","gd_a","gd_d","a_ky"]);
    try {
      $.gd_dmg_p = 1;
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.a_ky, "l"), false, true)) && R.bool(!R.eq($.gd_a, $.gd_d)))) || R.bool((R.bool(!R.eq(c.f.strpos($.a_ky, "g"), false, true)) && R.bool(R.eq($.gd_a, $.gd_d)))))) && R.bool(!R.bool(c.f.rand(0, 4)))))) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.nm_a) + "⟪015927⟫" + R.str($.nm_d) + "⟪019703⟫</span>"));
        $.gd_dmg_p = 0;
      } else if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.a_ky, "l"), false, true)) && R.bool(R.eq($.gd_a, $.gd_d)))) || R.bool((R.bool(!R.eq(c.f.strpos($.a_ky, "g"), false, true)) && R.bool(!R.eq($.gd_a, $.gd_d)))))) && R.bool(!R.bool(c.f.rand(0, 4)))))) {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.modify(R.slot($, "log"), ".", ("<span class=\"red\">" + R.str($.nm_a) + "⟪015927⟫" + R.str($.nm_d) + "⟪019704⟫</span>"));
        $.gd_dmg_p = 2;
      }
      return $.gd_dmg_p;
      return null;
    } finally { R.release($); }
  });
  c.declare("npc_changewep", function rule_npc_changewep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active"]);
    if (_args.length <= 0) $.active = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "w_name"), R.slot(c.globals, "w_name"));
      R.alias(R.slot($, "w_type"), R.slot(c.globals, "w_type"));
      R.alias(R.slot($, "w_club"), R.slot(c.globals, "w_club"));
      R.alias(R.slot($, "w_wep"), R.slot(c.globals, "w_wep"));
      R.alias(R.slot($, "w_wepk"), R.slot(c.globals, "w_wepk"));
      R.alias(R.slot($, "w_wepe"), R.slot(c.globals, "w_wepe"));
      R.alias(R.slot($, "w_weps"), R.slot(c.globals, "w_weps"));
      R.alias(R.slot($, "w_itm0"), R.slot(c.globals, "w_itm0"));
      R.alias(R.slot($, "w_itmk0"), R.slot(c.globals, "w_itmk0"));
      R.alias(R.slot($, "w_itme0"), R.slot(c.globals, "w_itme0"));
      R.alias(R.slot($, "w_itms0"), R.slot(c.globals, "w_itms0"));
      R.alias(R.slot($, "w_itm1"), R.slot(c.globals, "w_itm1"));
      R.alias(R.slot($, "w_itmk1"), R.slot(c.globals, "w_itmk1"));
      R.alias(R.slot($, "w_itme1"), R.slot(c.globals, "w_itme1"));
      R.alias(R.slot($, "w_itms1"), R.slot(c.globals, "w_itms1"));
      R.alias(R.slot($, "w_itm2"), R.slot(c.globals, "w_itm2"));
      R.alias(R.slot($, "w_itmk2"), R.slot(c.globals, "w_itmk2"));
      R.alias(R.slot($, "w_itme2"), R.slot(c.globals, "w_itme2"));
      R.alias(R.slot($, "w_itms2"), R.slot(c.globals, "w_itms2"));
      R.alias(R.slot($, "w_itm3"), R.slot(c.globals, "w_itm3"));
      R.alias(R.slot($, "w_itmk3"), R.slot(c.globals, "w_itmk3"));
      R.alias(R.slot($, "w_itme3"), R.slot(c.globals, "w_itme3"));
      R.alias(R.slot($, "w_itms3"), R.slot(c.globals, "w_itms3"));
      R.alias(R.slot($, "w_itm4"), R.slot(c.globals, "w_itm4"));
      R.alias(R.slot($, "w_itmk4"), R.slot(c.globals, "w_itmk4"));
      R.alias(R.slot($, "w_itme4"), R.slot(c.globals, "w_itme4"));
      R.alias(R.slot($, "w_itms4"), R.slot(c.globals, "w_itms4"));
      R.alias(R.slot($, "w_itm5"), R.slot(c.globals, "w_itm5"));
      R.alias(R.slot($, "w_itmk5"), R.slot(c.globals, "w_itmk5"));
      R.alias(R.slot($, "w_itme5"), R.slot(c.globals, "w_itme5"));
      R.alias(R.slot($, "w_itms5"), R.slot(c.globals, "w_itms5"));
      R.alias(R.slot($, "w_itm6"), R.slot(c.globals, "w_itm6"));
      R.alias(R.slot($, "w_itmk6"), R.slot(c.globals, "w_itmk6"));
      R.alias(R.slot($, "w_itme6"), R.slot(c.globals, "w_itme6"));
      R.alias(R.slot($, "w_itms6"), R.slot(c.globals, "w_itms6"));
      R.alias(R.slot($, "w_wepsk"), R.slot(c.globals, "w_wepsk"));
      R.alias(R.slot($, "w_arbsk"), R.slot(c.globals, "w_arbsk"));
      R.alias(R.slot($, "w_arhsk"), R.slot(c.globals, "w_arhsk"));
      R.alias(R.slot($, "w_arask"), R.slot(c.globals, "w_arask"));
      R.alias(R.slot($, "w_arfsk"), R.slot(c.globals, "w_arfsk"));
      R.alias(R.slot($, "w_artsk"), R.slot(c.globals, "w_artsk"));
      R.alias(R.slot($, "w_itmsk0"), R.slot(c.globals, "w_itmsk0"));
      R.alias(R.slot($, "w_itmsk1"), R.slot(c.globals, "w_itmsk1"));
      R.alias(R.slot($, "w_itmsk2"), R.slot(c.globals, "w_itmsk2"));
      R.alias(R.slot($, "w_itmsk3"), R.slot(c.globals, "w_itmsk3"));
      R.alias(R.slot($, "w_itmsk4"), R.slot(c.globals, "w_itmsk4"));
      R.alias(R.slot($, "w_itmsk5"), R.slot(c.globals, "w_itmsk5"));
      R.alias(R.slot($, "w_itmsk6"), R.slot(c.globals, "w_itmsk6"));
      R.alias(R.slot($, "w_arb"), R.slot(c.globals, "w_arb"));
      R.alias(R.slot($, "w_arbk"), R.slot(c.globals, "w_arbk"));
      R.alias(R.slot($, "w_arbe"), R.slot(c.globals, "w_arbe"));
      R.alias(R.slot($, "w_arbs"), R.slot(c.globals, "w_arbs"));
      R.alias(R.slot($, "w_arh"), R.slot(c.globals, "w_arh"));
      R.alias(R.slot($, "w_arhk"), R.slot(c.globals, "w_arhk"));
      R.alias(R.slot($, "w_arhe"), R.slot(c.globals, "w_arhe"));
      R.alias(R.slot($, "w_arhs"), R.slot(c.globals, "w_arhs"));
      R.alias(R.slot($, "w_ara"), R.slot(c.globals, "w_ara"));
      R.alias(R.slot($, "w_arak"), R.slot(c.globals, "w_arak"));
      R.alias(R.slot($, "w_arae"), R.slot(c.globals, "w_arae"));
      R.alias(R.slot($, "w_aras"), R.slot(c.globals, "w_aras"));
      R.alias(R.slot($, "w_arf"), R.slot(c.globals, "w_arf"));
      R.alias(R.slot($, "w_arfk"), R.slot(c.globals, "w_arfk"));
      R.alias(R.slot($, "w_arfe"), R.slot(c.globals, "w_arfe"));
      R.alias(R.slot($, "w_arfs"), R.slot(c.globals, "w_arfs"));
      R.alias(R.slot($, "w_art"), R.slot(c.globals, "w_art"));
      R.alias(R.slot($, "w_artk"), R.slot(c.globals, "w_artk"));
      R.alias(R.slot($, "w_arte"), R.slot(c.globals, "w_arte"));
      R.alias(R.slot($, "w_arts"), R.slot(c.globals, "w_arts"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "arbsk"), R.slot(c.globals, "arbsk"));
      R.alias(R.slot($, "arask"), R.slot(c.globals, "arask"));
      R.alias(R.slot($, "arhsk"), R.slot(c.globals, "arhsk"));
      R.alias(R.slot($, "arfsk"), R.slot(c.globals, "arfsk"));
      R.alias(R.slot($, "artsk"), R.slot(c.globals, "artsk"));
      R.alias(R.slot($, "artk"), R.slot(c.globals, "artk"));
      R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
      R.alias(R.slot($, "ex_dmg_def"), R.slot(c.globals, "ex_dmg_def"));
      if (R.bool((R.bool((R.bool(!R.bool($.w_name)) || R.bool(!R.bool($.w_type)))) || R.bool(!R.eq($.w_club, 98))))) {
        return null;
      }
      $.dice = R.copy(c.f.rand(0, 99));
      if (R.bool((R.cmp($.dice, 50) > 0))) {
        $.weplist = R.record();
        $.wepklist = R.list([R.copy($.w_wepk)]);
        $.weplist2 = R.record();
        _loop19: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool((R.bool($[R.str((R.str("w_itms") + R.str($.i)))]) && R.bool($[R.str((R.str("w_itme") + R.str($.i)))]))) && R.bool(R.eq(c.f.strpos($[R.str((R.str("w_itmk") + R.str($.i)))], "W"), 0, true))))) {
            R.child(R.slot($, "weplist")).value = R.list([
              R.copy($.i),
              R.copy($[R.str((R.str("w_itm") + R.str($.i)))]),
              R.copy($[R.str((R.str("w_itmk") + R.str($.i)))]),
              R.copy($[R.str((R.str("w_itme") + R.str($.i)))]),
              R.copy($[R.str((R.str("w_itms") + R.str($.i)))]),
              R.copy($[R.str((R.str("w_itmsk") + R.str($.i)))])
            ]);
            R.child(R.slot($, "wepklist")).value = R.copy($[R.str((R.str("w_itmk") + R.str($.i)))]);
          }
        }
        if (R.bool(!R.bool(!R.bool($.weplist)))) {
          $.wepklist = R.copy(c.f.array_unique($.wepklist));
          $.temp_def_key = R.copy(c.f.getdefkey($.wepsk, $.arhsk, $.arbsk, $.arask, $.arfsk, $.artsk, $.artk));
          $.wepkAI = R.copy(($.wepskAI = true));
          if (R.bool((R.bool(!R.eq(c.f.strpos($.temp_def_key, "_P_K_G_C_D_F"), false, true)) || R.bool(!R.eq(c.f.strpos($.temp_def_key, "B"), false, true))))) {
            $.wepkAI = false;
          }
          if (R.bool((R.cmp(c.f.count($.wepklist), 1) <= 0))) {
            $.wepkAI = false;
          }
          if (R.bool((R.bool(!R.eq(c.f.strpos($.temp_def_key, "_q_U_I_D_E"), false, true)) || R.bool(!R.eq(c.f.strpos($.temp_def_key, "b"), false, true))))) {
            $.wepskAI = false;
          }
          if (R.bool($.wepkAI)) {
            if (R.bool(!R.bool($.wepk))) {
              $.wepk_temp = "WN";
            } else {
              $.wepk_temp = R.copy($.wepk);
            }
            const _loop20Source = $.weplist;
            _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
              c.tick();
              $.val = R.copy(_loop20Source[_loop20Key]);
              if (R.bool((R.bool((R.cmp(R.at($.rangeinfo, c.f.substr(R.at($.val, 2), 1, 1)), R.at($.rangeinfo, c.f.substr($.wepk_temp, 1, 1))) >= 0)) && R.bool(R.eq(c.f.strpos($.temp_def_key, c.f.substr(R.at($.val, 2), 1, 1)), false, true))))) {
                R.child(R.slot($, "weplist2")).value = R.copy($.val);
              }
            }
            if (R.bool($.weplist2)) {
              $.weplist = R.copy($.weplist2);
            }
          }
          if (R.bool((R.bool($.wepskAI) && R.bool($.weplist)))) {
            $.minus = R.record();
            const _loop21Source = $.weplist;
            _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
              c.tick();
              $.val = R.copy(_loop21Source[_loop21Key]);
              const _loop22Source = $.ex_dmg_def;
              _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
                c.tick();
                $.key = _loop22Key;
                $.val2 = R.copy(_loop22Source[_loop22Key]);
                if (R.bool((R.bool(!R.eq(c.f.strpos(R.at($.val, 5), $.key), false, true)) && R.bool(!R.eq(c.f.strpos($.temp_def_key, $.val2), false, true))))) {
                  R.child(R.slot($, "minus")).value = R.copy($.val);
                }
              }
            }
            if (R.bool((R.cmp(c.f.count($.minus), c.f.count($.weplist)) < 0))) {
              $.weplist = R.copy(c.f.array_diff($.weplist, $.minus));
            }
          }
        }
        if (R.bool(!R.bool(!R.bool($.weplist)))) {
          $.oldwep = R.copy($.w_wep);
          c.f.shuffle(R.slot($, "weplist"));
          $.chosen = R.copy(R.at($.weplist, 0));
          $.c = R.copy(R.at($.chosen, 0));
          $[R.str((R.str("w_itm") + R.str($.c)))] = R.copy($.w_wep);
          $[R.str((R.str("w_itmk") + R.str($.c)))] = R.copy($.w_wepk);
          $[R.str((R.str("w_itme") + R.str($.c)))] = R.copy($.w_wepe);
          $[R.str((R.str("w_itms") + R.str($.c)))] = R.copy($.w_weps);
          $[R.str((R.str("w_itmsk") + R.str($.c)))] = R.copy($.w_wepsk);
          $.w_wep = R.copy(R.at($.chosen, 1));
          $.w_wepk = R.copy(R.at($.chosen, 2));
          $.w_wepe = R.copy(R.at($.chosen, 3));
          $.w_weps = R.copy(R.at($.chosen, 4));
          $.w_wepsk = R.copy(R.at($.chosen, 5));
          R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.w_name) + "</span>⟪018976⟫<span class=\"yellow\">" + R.str($.oldwep) + "</span>⟪018977⟫<span class=\"yellow\">" + R.str($.w_wep) + "</span>⟪025704⟫<br>"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("npc_chat", function rule_npc_chat(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type","nm","mode"]);
    try {
      R.alias(R.slot($, "npccanchat"), R.slot(c.globals, "npccanchat"));
      R.alias(R.slot($, "npcchaton"), R.slot(c.globals, "npcchaton"));
      if (R.bool((R.bool($.npcchaton) && R.bool(c.f.in_array($.type, $.npccanchat))))) {
        R.alias(R.slot($, "npcchat"), R.slot(c.globals, "npcchat"));
        R.alias(R.slot($, "w_itmsk0"), R.slot(c.globals, "w_itmsk0"));
        R.alias(R.slot($, "w_hp"), R.slot(c.globals, "w_hp"));
        R.alias(R.slot($, "w_mhp"), R.slot(c.globals, "w_mhp"));
        $.chatcolor = R.copy(R.at(R.at(R.at($.npcchat, $.type), $.nm), "color"));
        if (R.bool(!R.bool(!R.bool($.chatcolor)))) {
          $.npcwords = ("<span class = \"" + R.str($.chatcolor) + "\">");
        } else {
          $.npcwords = "<span>";
        }
        const _loop23Test = $.mode;
        _loop23: switch (true) {
          case R.eq(_loop23Test, "attack"): {
            if (R.bool(!R.bool($.w_itmsk0))) {
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 0))));
              $.w_itmsk0 = "1";
            } else if (R.bool((R.cmp($.w_hp, R.arithmetic($.w_mhp, "/", 2)) > 0))) {
              $.dice = R.copy(c.f.rand(1, 2));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), $.dice))));
            } else {
              $.dice = R.copy(c.f.rand(3, 4));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), $.dice))));
            }
            break _loop23;
          }
          case R.eq(_loop23Test, "defend"): {
            if (R.bool(!R.bool($.w_itmsk0))) {
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 0))));
              $.w_itmsk0 = "1";
            } else if (R.bool((R.cmp($.w_hp, R.arithmetic($.w_mhp, "/", 2)) > 0))) {
              $.dice = R.copy(c.f.rand(5, 6));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), $.dice))));
            } else {
              $.dice = R.copy(c.f.rand(7, 8));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), $.dice))));
            }
            break _loop23;
          }
          case R.eq(_loop23Test, "death"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 9))));
            break _loop23;
          }
          case R.eq(_loop23Test, "escape"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 10))));
            break _loop23;
          }
          case R.eq(_loop23Test, "cannot"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 11))));
            break _loop23;
          }
          case R.eq(_loop23Test, "critical"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 12))));
            break _loop23;
          }
          case R.eq(_loop23Test, "kill"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str($.nm) + "⟪019705⟫" + R.str(R.at(R.at(R.at($.npcchat, $.type), $.nm), 13))));
            break _loop23;
          }
        }
        R.modify(R.slot($, "npcwords"), ".", "</span><br>");
        return $.npcwords;
      } else if (R.bool(R.eq($.mode, "death"))) {
        R.alias(R.slot($, "lwinfo"), R.slot(c.globals, "lwinfo"));
        if (R.bool(c.f.is_array(R.at($.lwinfo, $.type)))) {
          $.lastword = R.copy(R.at(R.at($.lwinfo, $.type), $.nm));
        } else {
          $.lastword = R.copy(R.at($.lwinfo, $.type));
        }
        $.npcwords = ("<span class=\"yellow\">“" + R.str($.lastword) + "”</span><br>");
        return $.npcwords;
      } else {
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("count_good_man_card", function rule_count_good_man_card(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["active"]);
    try {
      $.goodmancard = 0;
      if (R.bool($.active)) {
        R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
        R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
        R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
        R.alias(R.slot($, "itm1"), R.slot(c.globals, "itm1"));
        R.alias(R.slot($, "itmk1"), R.slot(c.globals, "itmk1"));
        R.alias(R.slot($, "itms1"), R.slot(c.globals, "itms1"));
        R.alias(R.slot($, "itm2"), R.slot(c.globals, "itm2"));
        R.alias(R.slot($, "itmk2"), R.slot(c.globals, "itmk2"));
        R.alias(R.slot($, "itms2"), R.slot(c.globals, "itms2"));
        R.alias(R.slot($, "itm3"), R.slot(c.globals, "itm3"));
        R.alias(R.slot($, "itmk3"), R.slot(c.globals, "itmk3"));
        R.alias(R.slot($, "itms3"), R.slot(c.globals, "itms3"));
        R.alias(R.slot($, "itm4"), R.slot(c.globals, "itm4"));
        R.alias(R.slot($, "itmk4"), R.slot(c.globals, "itmk4"));
        R.alias(R.slot($, "itms4"), R.slot(c.globals, "itms4"));
        R.alias(R.slot($, "itm5"), R.slot(c.globals, "itm5"));
        R.alias(R.slot($, "itmk5"), R.slot(c.globals, "itmk5"));
        R.alias(R.slot($, "itms5"), R.slot(c.globals, "itms5"));
        R.alias(R.slot($, "itm6"), R.slot(c.globals, "itm6"));
        R.alias(R.slot($, "itmk6"), R.slot(c.globals, "itmk6"));
        R.alias(R.slot($, "itms6"), R.slot(c.globals, "itms6"));
        _loop24: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool((R.bool($[R.str((R.str("itms") + R.str($.i)))]) && R.bool(R.eq($[R.str((R.str("itm") + R.str($.i)))], "⟦i02960⟧")))) && R.bool(R.eq($[R.str((R.str("itmk") + R.str($.i)))], "Y"))))) {
            R.modify(R.slot($, "goodmancard"), "+", $[R.str((R.str("itms") + R.str($.i)))]);
          }
        }
      } else {
        R.alias(R.slot($, "w_itm0"), R.slot(c.globals, "w_itm0"));
        R.alias(R.slot($, "w_itmk0"), R.slot(c.globals, "w_itmk0"));
        R.alias(R.slot($, "w_itms0"), R.slot(c.globals, "w_itms0"));
        R.alias(R.slot($, "w_itm1"), R.slot(c.globals, "w_itm1"));
        R.alias(R.slot($, "w_itmk1"), R.slot(c.globals, "w_itmk1"));
        R.alias(R.slot($, "w_itms1"), R.slot(c.globals, "w_itms1"));
        R.alias(R.slot($, "w_itm2"), R.slot(c.globals, "w_itm2"));
        R.alias(R.slot($, "w_itmk2"), R.slot(c.globals, "w_itmk2"));
        R.alias(R.slot($, "w_itms2"), R.slot(c.globals, "w_itms2"));
        R.alias(R.slot($, "w_itm3"), R.slot(c.globals, "w_itm3"));
        R.alias(R.slot($, "w_itmk3"), R.slot(c.globals, "w_itmk3"));
        R.alias(R.slot($, "w_itms3"), R.slot(c.globals, "w_itms3"));
        R.alias(R.slot($, "w_itm4"), R.slot(c.globals, "w_itm4"));
        R.alias(R.slot($, "w_itmk4"), R.slot(c.globals, "w_itmk4"));
        R.alias(R.slot($, "w_itms4"), R.slot(c.globals, "w_itms4"));
        R.alias(R.slot($, "w_itm5"), R.slot(c.globals, "w_itm5"));
        R.alias(R.slot($, "w_itmk5"), R.slot(c.globals, "w_itmk5"));
        R.alias(R.slot($, "w_itms5"), R.slot(c.globals, "w_itms5"));
        R.alias(R.slot($, "w_itm6"), R.slot(c.globals, "w_itm6"));
        R.alias(R.slot($, "w_itmk6"), R.slot(c.globals, "w_itmk6"));
        R.alias(R.slot($, "w_itms6"), R.slot(c.globals, "w_itms6"));
        _loop25: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool((R.bool($[R.str((R.str("w_itms") + R.str($.i)))]) && R.bool(R.eq($[R.str((R.str("w_itm") + R.str($.i)))], "⟦i02960⟧")))) && R.bool(R.eq($[R.str((R.str("w_itmk") + R.str($.i)))], "Y"))))) {
            R.modify(R.slot($, "goodmancard"), "+", $[R.str((R.str("w_itms") + R.str($.i)))]);
          }
        }
      }
      return $.goodmancard;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
