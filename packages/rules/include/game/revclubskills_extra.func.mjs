import {event} from "../../../engine/events.mjs"
import {placementBody} from "../../../engine/placement.mjs"
// BUFFALO · include/game/revclubskills_extra.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("upgclbskills_events", function rule_upgclbskills_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["event","sk","data","nums"], [2]);
    if (_args.length <= 2) $.data = null;
    if (_args.length <= 3) $.nums = 1;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "wthinfo"), R.slot(c.globals, "wthinfo"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(R.eq($.event, "set_nurse", true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/special.func.php")), $, true, false);
        return c.f.set_nurse_cure(R.slot($, "data"));
      }
      if (R.bool(R.eq($.event, "set_season", true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
        return c.f.set_season_perform(R.slot($, "data"));
      }
      if (R.bool(R.eq($.event, "ending_talisman"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_combat.func.php")), $, true, false);
        return c.f.erc_active_skill(R.slot($, "data"), "npc_talisman");
      }
      if (R.bool(R.eq($.event, "club24_upgrade"))) {
        return c.f.club24_upgrade($.sk, R.slot($, "data"));
      }
      if (R.bool(R.eq($.event, "club24_skill"))) {
        return c.f.club24_skill($.sk, R.slot($, "data"));
      }
      if (R.bool(R.eq($.event, "club23_skill"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club23.func.php")), $, true, false);
        R.alias(R.slot($, "c23_patch_mode"), R.slot(c.globals, "c23_patch_mode"));
        return c.f.club23_skill($.sk, R.slot($, "data"), (R.bool(($.c23_patch_mode != null)) ? $.c23_patch_mode : ""));
      }
      if (R.bool(R.eq($.event, "club22_ember"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
        R.alias(R.slot($, "c22_slot"), R.slot(c.globals, "c22_slot"));
        R.alias(R.slot($, "c22_act"), R.slot(c.globals, "c22_act"));
        R.alias(R.slot($, "c22_seed"), R.slot(c.globals, "c22_seed"));
        $.slot_in = R.copy((R.bool((R.lookup(c.globals._POST, "c22_slot") != null)) ? R.at(c.globals._POST, "c22_slot") : (R.bool(($.c22_slot != null)) ? $.c22_slot : 0)));
        $.act_in = R.copy((R.bool((R.lookup(c.globals._POST, "c22_act") != null)) ? R.at(c.globals._POST, "c22_act") : (R.bool(($.c22_act != null)) ? $.c22_act : "")));
        $.seed_in = R.copy((R.bool((R.lookup(c.globals._POST, "c22_seed") != null)) ? R.at(c.globals._POST, "c22_seed") : (R.bool(($.c22_seed != null)) ? $.c22_seed : "")));
        return c.f.club22_ember_skill(R.slot($, "data"), $.slot_in, (R.bool(c.f.is_scalar($.act_in)) ? R.str($.act_in) : ""), (R.bool(c.f.is_scalar($.seed_in)) ? R.str($.seed_in) : ""));
      }
      if (R.bool(R.eq($.event, "tl_timescout"))) {
        $.ragecost = R.copy(c.f.get_skillvars($.sk, "ragecost"));
        if (R.bool((R.cmp($.rage, $.ragecost) < 0))) {
          R.modify(R.slot($,"log"),".",event("ragePrice",{amount:'<span class="yellow">'+R.str($.ragecost)+'</span>'})+"<br>");
          return 0;
        }
        $.res = R.copy($.db.query(("SELECT iid,itm,pls FROM " + R.str($.tablepre) + "mapitem WHERE itms > 0")));
        $.num = R.copy($.db.num_rows($.res));
        if (R.bool((R.cmp($.num, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023243⟫<br>");
          return 0;
        }
        R.modify(R.slot($, "rage"), "-", $.ragecost);
        $.db.data_seek($.res, c.f.rand(0, (R.num($.num) - R.num(1))));
        $.mi = R.copy($.db.fetch_array($.res));
        c.f.check_add_searchmemory(R.at($.mi, "iid"), "itm", R.at($.mi, "itm"), R.slot($, "data"), "remote");
        R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
        $.from_pls = R.copy((R.bool((R.lookup($.plsinfo, R.at($.mi, "pls")) != null)) ? R.at($.plsinfo, R.at($.mi, "pls")) : "⟪019139⟫"));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("finderSight",{cost:$.ragecost,place:$.from_pls,item:'<span class="yellow">'+R.str(R.at($.mi,"itm"))+'</span>'}))+'</span>'+"<br>");
        return 1;
      }
      if (R.bool(R.eq($.event, "tl_allin"))) {
        $.ragecost = R.copy(c.f.get_skillvars($.sk, "ragecost"));
        if (R.bool((R.cmp($.rage, $.ragecost) < 0))) {
          R.modify(R.slot($,"log"),".",event("ragePrice",{amount:'<span class="yellow">'+R.str($.ragecost)+'</span>'})+"<br>");
          return 0;
        }
        R.modify(R.slot($, "rage"), "-", $.ragecost);
        $.target_val = R.copy(c.f.max(0, c.f.intval($.nums)));
        $.nikstatusa = 4;
        $.nikstatuse = R.copy($.target_val);
        R.child(R.slot($, "clbpara"), "tl_allin_val").value = R.copy($.target_val);
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("lockRoll",{cost:$.ragecost,value:'<span class="yellow">'+R.str($.target_val)+'</span>'}))+'</span>'+"<br>");
        return 1;
      }
      if (R.bool(R.eq($.event, "tl_turnabout"))) {
        $.minrage = R.copy(c.f.get_skillvars($.sk, "minrage"));
        if (R.bool((R.cmp($.rage, $.minrage) < 0))) {
          R.modify(R.slot($,"log"),".",event("rageFloor",{amount:'<span class="yellow">'+R.str($.minrage)+'</span>'})+"<br>");
          return 0;
        }
        $.cost_rage = R.copy($.rage);
        $.rage = 0;
        $.trap_num = R.copy(c.f.max(1, c.f.floor(R.arithmetic($.cost_rage, "/", 25))));
        $.trap_eff = (R.num($.cost_rage) * R.num(5));
        $.inf_keys = R.list(["b", "h", "a", "f", "p", "u", "i", "e", "w"]);
        _loop1: for (($.ti = 0); R.bool(((R.cmp($.ti, $.trap_num) < 0))); R.increment(R.slot($, "ti"), 1, true)) {
          c.tick();
          $.r_inf = R.copy(R.at($.inf_keys, c.f.array_rand($.inf_keys)));
          $.tpara = R.copy(c.f.json_encode(R.dict(["ai93_inf", R.copy($.r_inf)])));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls, itmpara) VALUES ('★⟪023250⟫★', 'TO', '" + R.str($.trap_eff) + "', '1', '" + R.str($.pid) + "', '" + R.str($.pls) + "', '" + R.str($.tpara) + "')"));
        }
        if (R.bool(c.f.function_exists("daily_bingo_event"))) {
          c.f.daily_bingo_event(R.slot($, "data"), 711);
        }
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("reverseTraps",{rage:'<span class="yellow">'+R.str($.cost_rage)+'</span>',count:'<span class="red">'+R.str($.trap_num)+'</span>',mine:'<span class="yellow">'+R.str("⟪023254⟫")+'</span>',eff:$.trap_eff}))+'</span>'+"<br>");
        return 1;
      }
      if (R.bool(R.eq($.event, "tl_fakedeath"))) {
        return c.f.vanity_skill_fakedeath(R.slot($, "data"));
      }
      if (R.bool(R.eq($.event, "tl_graffiti"))) {
        R.alias(R.slot($, "tl_g_head"), R.slot(c.globals, "tl_g_head"));
        R.alias(R.slot($, "tl_g_tail"), R.slot(c.globals, "tl_g_tail"));
        $.gh = R.copy((R.bool((R.lookup(c.globals._POST, "tl_g_head") != null)) ? R.at(c.globals._POST, "tl_g_head") : (R.bool(($.tl_g_head != null)) ? $.tl_g_head : 0)));
        $.gt = R.copy((R.bool((R.lookup(c.globals._POST, "tl_g_tail") != null)) ? R.at(c.globals._POST, "tl_g_tail") : (R.bool(($.tl_g_tail != null)) ? $.tl_g_tail : 0)));
        return c.f.vanity_skill_graffiti(R.slot($, "data"), $.gh, $.gt);
      }
      if (R.bool(R.eq($.event, "tl_ventrilo"))) {
        R.alias(R.slot($, "tl_v_sound"), R.slot(c.globals, "tl_v_sound"));
        $.vs = R.copy((R.bool((R.lookup(c.globals._POST, "tl_v_sound") != null)) ? R.at(c.globals._POST, "tl_v_sound") : (R.bool(($.tl_v_sound != null)) ? $.tl_v_sound : "random")));
        return c.f.vanity_skill_ventrilo(R.slot($, "data"), (R.bool(c.f.is_scalar($.vs)) ? R.str($.vs) : "random"));
      }
      if (R.bool(R.eq($.event, "tl_sponsor"))) {
        R.alias(R.slot($, "tl_sp_slot"), R.slot(c.globals, "tl_sp_slot"));
        $.sslot = R.copy((R.bool((R.lookup(c.globals._POST, "tl_sp_slot") != null)) ? R.at(c.globals._POST, "tl_sp_slot") : (R.bool(($.tl_sp_slot != null)) ? $.tl_sp_slot : 0)));
        return c.f.vanity_skill_sponsor(R.slot($, "data"), $.sslot);
      }
      if (R.bool(R.eq($.event, "active_news"))) {
        c.f.addnews($.now, (R.str("ask_") + R.str($.sk)), $.name);
        return 1;
      }
      if (R.bool(R.eq($.event, "heal"))) {
        $.heal_flag = 0;
        if (R.bool((R.bool(c.f.function_exists("severe_enabled")) && R.bool(c.f.severe_enabled())))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "curses"))))) {
            R.remove($.clbpara, "curses");
            R.remove($.clbpara, "illluck");
            c.f.severe_cure(R.slot($, "data"), R.list(["frenzy"]));
            $.heal_flag = 1;
            R.modify(R.slot($, "log"), ".", "⟪023256⟫<br>");
          }
          if (R.bool((R.bool(R.eq(R.int($.club), 8)) && R.bool((R.bool(c.f.severe_has($.data, "bleeding")) || R.bool(c.f.severe_has($.data, "rupture"))))))) {
            c.f.severe_cure(R.slot($, "data"), R.list(["bleeding", "rupture"]));
            $.heal_flag = 1;
            R.modify(R.slot($, "log"), ".", "⟪023257⟫<br>");
          }
        }
        if (R.bool(!R.bool(!R.bool($.inf)))) {
          $.inf = "";
          R.remove($.clbpara, "c25_poison_owner");
          $.heal_flag = 1;
          R.modify(R.slot($, "log"), ".", "⟪023258⟫<br>");
        }
        if (R.bool((R.bool((R.cmp($.hp, $.mhp) < 0)) || R.bool((R.cmp($.sp, $.msp) < 0))))) {
          if (R.bool((R.cmp($.hp, $.mhp) < 0))) {
            $.hp = R.copy($.mhp);
          }
          if (R.bool((R.cmp($.sp, $.msp) < 0))) {
            $.sp = R.copy($.msp);
          }
          $.heal_flag = 1;
          R.modify(R.slot($, "log"), ".", "⟪023259⟫<br>");
        }
        if (R.bool(!R.bool($.heal_flag))) {
          R.modify(R.slot($, "log"), ".", "⟪023260⟫<br>");
          return 0;
        }
        return 1;
      }
      if (R.bool(R.eq($.event, "charge"))) {
        if (R.bool((R.cmp($.rage, 255) >= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023260⟫<br>");
          return 0;
        }
        $.rage = R.copy(c.f.min(255, R.add($.rage, c.f.get_skillvars($.sk, "rageadd"))));
        $.active_t = R.copy(c.f.get_skillpara($.sk, "active_t", $.clbpara));
        if (R.bool((R.cmp(R.add($.active_t, 1), c.f.get_skillvars($.sk, "freet")) > 0))) {
          $.event = (R.str("setstarttimes_") + R.str($.sk));
        } else {
          return 1;
        }
      }
      if (R.bool(R.eq($.event, "radar"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        c.f.newradar(2);
        return 1;
      }
      if (R.bool(R.eq($.event, "inspire"))) {
        $.sk_c = R.copy(c.f.get_skillpara($.sk, "choice", R.at($.data, "clbpara")));
        $.sk_list = R.copy(R.at($.club_skillslist, $.sk_c));
        if (R.bool(!R.bool(!R.bool($.sk_list)))) {
          _loop2: do {
            c.tick();
            $.get_skill = R.copy(R.at($.sk_list, c.f.array_rand($.sk_list)));
          } while (R.bool(c.f.get_skilltags($.get_skill, "player")));
          $.gsk_name = R.copy(R.at(R.at($.cskills, $.get_skill), "name"));
          R.modify(R.slot($,"log"),".",event("skillFlash",{skill:'<span class="lime">'+R.str($.gsk_name)+'</span>'})+"<br>");
          if (R.bool(!R.bool(c.f.in_array($.get_skill, R.at(R.at($.data, "clbpara"), "skill"))))) {
            c.f.getclubskill($.get_skill, R.child(R.slot($, "data"), "clbpara"));
            c.f.addnews($.now, (R.str("inssk_") + R.str($.get_skill)), $.name, $.sk);
          } else {
            R.modify(R.slot($,"log"),".",event("skillKnown",{skill:'<span class="lime">'+R.str($.gsk_name)+'</span>'})+"<br>");
            c.f.addnews($.now, "inssk_failed", $.name, $.sk);
          }
          return 1;
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023265⟫BUG⟪016537⟫<br>");
        }
        return 0;
      }
      if (R.bool(R.eq($.event, "crystal"))) {
        $.slde = R.copy(c.f.round(R.arithmetic((R.num(c.f.abs($.rp)) * R.num(c.f.get_skillvars($.sk, "sldr"))), "/", 100)));
        $.sldt = 0;
        if (R.bool(c.f.check_skill_unlock("buff_shield", $.data))) {
          c.f.getclubskill("buff_shield", R.slot($, "clbpara"));
          c.f.set_skillpara("buff_shield", "svar", $.slde, R.slot($, "clbpara"));
          R.increment(R.slot($, "sldt"), 1, true);
        }
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE (type = 0 OR type =18 or type = 19) AND hp > 0 AND pid != " + R.str($.pid))));
        _loop3: while (R.bool(($.sdata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "sdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.sdata, "clbpara")));
          if (R.bool(c.f.check_skill_unlock("buff_shield", $.sdata))) {
            c.f.getclubskill("buff_shield", R.child(R.slot($, "sdata"), "clbpara"));
            c.f.set_skillpara("buff_shield", "svar", $.slde, R.child(R.slot($, "sdata"), "clbpara"));
            R.increment(R.slot($, "sldt"), 1, true);
            c.f.player_save($.sdata);
            $.w_log = ("<span class=\"yellow\">" + R.str($.name) + "⟪023266⟫</span><br>");
            c.f.logsave(R.at($.sdata, "pid"), $.now, $.w_log, "c");
          }
        }
        if (R.bool($.sldt)) {
          $.rploss = (R.num($.sldt) * R.num(c.f.get_skillvars($.sk, "rploss")));
          R.modify(R.slot($, "rp"), "-", $.rploss);
          $.ragecost = R.copy(c.f.get_skillvars($.sk, "ragecost"));
          R.modify(R.slot($, "rage"), "-", $.ragecost);
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("shieldAllies",{count:$.sldt}))+'</span>'+"<br>⟪023268⟫"+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023270⟫<br>");
          return 0;
        }
        return 1;
      }
      if (R.bool(R.eq($.event, "woesea"))) {
        if (R.bool(R.eq($.weather, 18))) {
          R.modify(R.slot($,"log"),".",event("showerAlready",{weather:R.at($.wthinfo,18)})+"<br>");
          return 0;
        } else {
          R.modify(R.slot($, "ss"), "-", 100);
          $.weather = 18;
          R.child(R.slot($, "gamevars"), "wth18stime").value = R.copy($.now);
          R.child(R.slot($, "gamevars"), "wth18etime").value = R.add($.now, c.f.get_skillvars("c19_woesea", "wtht"));
          R.child(R.slot($, "gamevars"), "wth18pid").value = R.copy($.pid);
          c.f.save_gameinfo();
          c.f.addnews($.now, "wthchange", $.name, $.weather, "⟪023273⟫");
          $.sn = "song";
          c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.list(["wth18"]);
          R.modify(R.slot($, "log"), ".", "⟪023274⟫<br>\n\t\t\t\t⟪023275⟫<br>\n\t\t\t\t⟪023276⟫<br>\n\t\t\t\t⟪023277⟫<br>\n\t\t\t\t……<br>\n\t\t\t\t⟪023278⟫");
          return 1;
        }
      }
      if (R.bool(R.eq($.event, "hiremerc"))) {
        $.mcost = R.copy(c.f.get_skillvars($.sk, "mcost"));
        R.modify(R.slot($, "money"), "-", $.mcost);
        $.anpcinfo = R.copy(c.f.get_addnpcinfo());
        $.mercinfo = R.copy(R.at(R.at($.anpcinfo, 25), "sub"));
        $.tot = R.copy(c.f.count($.mercinfo));
        $.tp = 0;
        _loop4: for (($.i = 0); R.bool(((R.cmp($.i, $.tot) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "tp"), "+", R.at(R.at($.mercinfo, $.i), "probability"));
        }
        $.dice = R.copy(c.f.rand(1, $.tp));
        _loop5: for (($.i = 0); R.bool(((R.cmp($.i, $.tot) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.cmp($.dice, R.at(R.at($.mercinfo, $.i), "probability")) <= 0))) {
            $.merc = R.copy($.i);
            break _loop5;
          } else {
            R.modify(R.slot($, "dice"), "-", R.at(R.at($.mercinfo, $.i), "probability"));
          }
        }
        $.mid = R.copy(c.f.get_skillpara($.sk, "active_t", $.clbpara));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/system.func.php")), $, true, false);
        $.merc_pid = R.copy(R.at(c.f.addnpc(25, $.merc, 1, $.now, R.dict(["pls",R.int($.pls),"pgroup",R.int($.pgroup),"horizon",R.int($.horizon),"clbpara", R.dict(["mkey", R.copy($.mid), "oid", R.copy($.pid), "onm", R.copy($.name), "mate", R.list([R.copy($.pid)])])])), 0));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "id"), $.mid).value = R.copy($.merc_pid);
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "paid"), $.mid).value = R.copy(R.at(R.at($.mercinfo, $.merc), "mercsalary"));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "leave"), $.mid).value = R.copy(R.at(R.at($.mercinfo, $.merc), "mercfireaction"));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "coverp"), $.mid).value = R.copy(R.at(R.at($.mercinfo, $.merc), "coverp"));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mid).value = 0;
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "cancover"), $.mid).value = 1;
        R.modify(R.slot($,"log"),".",event("mercHire",{cash:$.mcost,name:R.at(R.at($.mercinfo,$.merc),"name")})+"<br>");
        return 1;
      }
      if (R.bool(R.eq($.event, "windfall"))) {
        $.tot = R.add(R.add(R.add(R.add(R.add($.element0, $.element1), $.element2), $.element3), $.element4), $.element5);
        if (R.bool((R.cmp($.tot, 5) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023281⟫<br>");
          return 0;
        }
        $.numbers = R.copy(c.f.array_fill(0, 6, 14));
        $.t = 16;
        _loop6: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.at = R.copy(c.f.rand(1, 5));
          R.modify(R.slot($, "t"), "-", $.at);
          R.modify(R.child(R.slot($, "numbers"), $.i), "+", $.at);
        }
        R.modify(R.child(R.slot($, "numbers"), 5), "+", $.t);
        R.modify(R.slot($, "log"), ".", "⟪023282⟫<br>");
        const _loop7Source = $.elements_info;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.key = _loop7Key;
          $.info = R.copy(_loop7Source[_loop7Key]);
          $[R.str((R.str("element") + R.str($.key)))] = 0;
          $.add_ev = R.copy(c.f.ceil((R.num($.tot) * R.num(R.arithmetic(R.at($.numbers, $.key), "/", 100)))));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.calc.php")), $, true, false);
          $.add_ev = R.copy(c.f.get_clbskill_emgain_r($.add_ev, R.slot($, "data")));
          R.modify(R.slot($, R.str((R.str("element") + R.str($.key)))), "+", $.add_ev);
          R.modify(R.slot($,"log"),".",event("elementGain",{amount:$.add_ev,element:$.info})+"<br>");
        }
        return 1;
      }
      if (R.bool(R.eq($.event, "lotus"))) {
        const _loop8Source = $.elements_info;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.key = _loop8Key;
          $.info = R.copy(_loop8Source[_loop8Key]);
          if (R.bool((R.cmp($[R.str((R.str("element") + R.str($.key)))], 1000) < 0))) {
            $[R.str((R.str("element") + R.str($.key)))] = 3000;
            continue _loop8;
          }
          R.modify(R.slot($, R.str((R.str("element") + R.str($.key)))), "*", 3);
        }
        return 1;
      }
      if (R.bool(R.eq($.event, "creation"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/club21cfg.php")), $, false, false);
        $.new_itmsk = R.copy(c.f.get_skillpara($.sk, "choice", $.clbpara));
        $.sp_rate = R.copy(c.f.get_skillvars($.sk, "sp_rate"));
        $.skillpoint_value = R.copy(c.f.get_skillvars($.sk, "skillpoint_value"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.itmsk_extract_rate, $.new_itmsk))))) {
          $.sp_cost = (R.num(R.at($.itmsk_extract_rate, $.new_itmsk)) * R.num($.sp_rate));
          if (R.bool((R.cmp($.sp, $.sp_cost) < 0))) {
            if (R.bool((R.cmp(R.add($.sp, (R.num($.skillpoint_value) * R.num($.skillpoint))), $.sp_cost) >= 0))) {
              $.skillpoint_cost = R.copy(c.f.ceil(R.arithmetic((R.num($.sp_cost) - R.num($.sp)), "/", $.skillpoint_value)));
              R.modify(R.slot($,"log"),".",event("fragmentPoints",{cost:$.skillpoint_cost})+"<br>");
              R.modify(R.slot($, "skillpoint"), "-", $.skillpoint_cost);
              $.sp_cost = R.copy($.sp);
            } else {
              R.modify(R.slot($, "log"), ".", "⟪023284⟫<br>");
              return 1;
            }
          }
          R.modify(R.slot($,"log"),".",event("fragmentCreate",{cost:$.sp_cost})+"<br>");
          $.sp = (R.num($.sp) - R.num($.sp_cost));
          $.itm0 = "⟦i02687⟧";
          $.itmk0 = "🥚";
          $.itme0 = 0;
          $.itms0 = 1;
          $.itmsk0 = R.copy($.new_itmsk);
          return 1;
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023286⟫BUG⟪016537⟫<br>");
        }
        return 0;
      }
      if (R.bool(R.eq($.event, "discovery"))) {
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club21.func.php")), $, false, false);
        if (R.bool(!R.bool(R.lookup($.gamevars, "name_fragment_list")))) {
          R.child(R.slot($, "gamevars"), "name_fragment_list").value = R.copy(c.f.generate_name_fragment_list($.item_name_fragment_list, $.name_fragment_available_num));
        }
        $.rank = R.copy(c.f.get_skillpara($.sk, "rank", $.clbpara));
        $.spcost = R.copy(c.f.get_skillvars($.sk, "spcost"));
        $.hpcost = R.copy(c.f.get_skillvars($.sk, "hpcost"));
        if (R.bool((R.bool((R.cmp($.sp, $.spcost) > 0)) && R.bool((R.cmp($.hp, $.hpcost) > 0))))) {
          R.modify(R.slot($,"log"),".",event("fragmentStamina",{cost:$.spcost})+"<br>");
          R.modify(R.slot($,"log"),".",event("fragmentHealth",{cost:$.hpcost})+"<br>");
          R.modify(R.slot($, "msp"), "-", $.spcost);
          R.modify(R.slot($, "mhp"), "-", $.hpcost);
          if (R.bool((R.cmp($.sp, $.msp) > 0))) {
            $.sp = R.copy($.msp);
          }
          if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
            $.hp = R.copy($.mhp);
          }
          $.rand_key = R.copy(c.f.array_rand(R.at(R.at($.gamevars, "name_fragment_list"), $.rank)));
          $.new_frag = R.copy(R.at(R.at(R.at($.gamevars, "name_fragment_list"), $.rank), $.rand_key));
          R.modify(R.slot($,"log"),".",event("fragmentFound",{field:'<span class="yellow">'+R.str($.new_frag)+'</span>'})+"<br>");
          c.f.set_skillpara($.sk, "frag", $.new_frag, R.slot($, "clbpara"));
          return 1;
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023290⟫<br>");
        }
        return 0;
      }
      if (R.bool(R.eq(c.f.strpos($.event, "getskill_"), 0, true))) {
        $.gskid = R.copy(c.f.substr($.event, 9));
        if (R.bool((R.lookup($.cskills, $.gskid) != null))) {
          c.f.getclubskill($.gskid, R.slot($, "clbpara"));
        } else {
          R.modify(R.slot($,"log"),".",event("skillUnavailable",{skill:$.gskid})+"<br>");
          return 0;
        }
        return 1;
      }
      if (R.bool(R.eq(c.f.strpos($.event, "setskillvars_"), 0, true))) {
        $.sk_arr = R.copy(c.f.str_replace("setskillvars_", "", $.event));
        $.sk_arr = R.copy(c.f.explode("|", $.sk_arr));
        if (R.bool(R.eq(c.f.count($.sk_arr), 3))) {
          $.sk0 = R.copy(R.at($.sk_arr, 0));
          $.sk1 = R.copy(R.at($.sk_arr, 1));
          $.sk_vars = R.copy(R.at($.sk_arr, 2));
          $.sk_vars = R.copy((R.bool(!R.eq(c.f.strpos($.sk_vars, "+"), false, true)) ? c.f.explode("+", $.sk_vars) : R.list([R.copy($.sk_vars)])));
          if (R.bool((R.lookup(R.lookup($.cskills, $.sk1, true), "maxlvl") != null))) {
            $.sklvl = R.copy(c.f.get_skilllvl($.sk1, $.data));
          }
          const _loop9Source = $.sk_vars;
          _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
            c.tick();
            $.var = R.copy(_loop9Source[_loop9Key]);
            $.sk_var = R.copy((R.bool(($.sklvl != null)) ? c.f.get_skillvars($.sk1, $.var, $.sklvl) : c.f.get_skillvars($.sk1, $.var)));
            c.f.set_skillpara($.sk0, $.var, $.sk_var, R.child(R.slot($, "data"), "clbpara"));
          }
          return 1;
        } else {
          R.modify(R.slot($, "log"), ".", "⟪023292⟫<br>");
          return 0;
        }
      }
      if (R.bool(R.eq(c.f.strpos($.event, "setstarttimes_"), 0, true))) {
        $.gskid = R.copy(c.f.substr($.event, 14));
        if (R.bool((R.lookup($.cskills, $.gskid) != null))) {
          c.f.set_starttimes($.gskid, R.slot($, "clbpara"));
        } else {
          R.modify(R.slot($,"log"),".",event("skillUnavailable",{skill:$.gskid})+"<br>");
          return 0;
        }
        return 1;
      }
      if (R.bool(R.eq(c.f.strpos($.event, "setlasttimes_"), 0, true))) {
        $.gskarr = R.copy(c.f.substr($.event, 13));
        $.gskarr = R.copy(c.f.explode("+", $.gskarr));
        $.gskid = R.copy(R.at($.gskarr, 0));
        $.gsklst = R.copy(R.at($.gskarr, 1));
        if (R.bool((R.bool((R.lookup($.cskills, $.gskid) != null)) && R.bool($.gsklst)))) {
          c.f.set_lasttimes($.gskid, $.gsklst, R.slot($, "clbpara"));
        } else {
          R.modify(R.slot($,"log"),".",event("skillBadDuration",{skill:$.gskid,duration:$.gsklst})+"<br>");
          return 0;
        }
      }
      if (R.bool(R.eq(c.f.strpos($.event, "active|"), 0, true))) {
        $.event = R.copy(c.f.explode("|", $.event));
        $.sk = R.copy(R.at($.event, 1));
        $.now_active = R.copy(c.f.get_skillpara($.sk, "active", $.clbpara));
        $.active = R.copy((R.bool($.now_active) ? 0 : 1));
        R.modify(R.slot($, "log"), ".", (R.bool($.active) ? "<span class='yellow'>⟪023295⟫</span><br>" : "<span class='yellow'>⟪023296⟫</span><br>"));
        c.f.set_skillpara($.sk, "active", $.active, R.slot($, "clbpara"));
      }
      if (R.bool((R.bool(R.eq($.event, "c6_godluck")) || R.bool(R.eq($.event, "c6_godsend"))))) {
        $.dice0 = R.copy(c.f.rand(1, 2));
        $.dice1 = R.copy(c.f.rand(c.f.get_skillvars($.event, "flucmin"), c.f.get_skillvars($.event, "flucmax")));
        if (R.bool(R.eq($.event, "c6_godluck"))) {
          if (R.bool(R.eq($.dice0, 1))) {
            c.f.set_skillpara($.event, "accloss", R.add(c.f.get_skillpara($.event, "accloss", $.clbpara), $.dice1), R.slot($, "clbpara"));
            c.f.set_skillpara($.event, "rbloss", R.add(c.f.get_skillpara($.event, "rbloss", $.clbpara), $.dice1), R.slot($, "clbpara"));
          } else {
            c.f.set_skillpara($.event, "accgain", R.add(c.f.get_skillpara($.event, "accgain", $.clbpara), $.dice1), R.slot($, "clbpara"));
            c.f.set_skillpara($.event, "rbgain", R.add(c.f.get_skillpara($.event, "rbgain", $.clbpara), $.dice1), R.slot($, "clbpara"));
          }
        } else {
          if (R.bool(R.eq($.dice0, 1))) {
            c.f.set_skillpara($.event, "actgain", R.add(c.f.get_skillpara($.event, "actgain", $.clbpara), $.dice1), R.slot($, "clbpara"));
            c.f.set_skillpara($.event, "hidegain", R.add(c.f.get_skillpara($.event, "hidegain", $.clbpara), $.dice1), R.slot($, "clbpara"));
          } else {
            c.f.set_skillpara($.event, "countergain", R.add(c.f.get_skillpara($.event, "countergain", $.clbpara), $.dice1), R.slot($, "clbpara"));
          }
        }
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_c4_unlock", function rule_skill_c4_unlock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["csk"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool((R.bool((R.bool(!R.eq($.csk, "c4_roar")) && R.bool(!R.eq($.csk, "c4_sniper")))) || R.bool(!R.bool(c.f.in_array($.csk, R.at(R.at($.pdata, "clbpara"), "skill"))))))) {
        R.modify(R.slot($,"log"),".",event("gunUnavailable",{skill:R.at(R.at($.cskills,$.csk),"name")})+"<br>");
        return null;
      }
      if (c.f.check_skill_unlock($.csk,$.pdata)!=="skillpara|"+$.csk+"-active" || ["c4_roar","c4_sniper"].some(sk=>R.bool($.pdata.clbpara?.skillpara?.[sk]?.active))) {
        R.modify(R.slot($,"log"),".",event("gunCommitted")+"<br>");
        return null;
      }
      c.f.set_skillpara($.csk, "active", 1, R.child(R.slot($, "pdata"), "clbpara"));
      c.f.set_skillpara(c.f.get_skillvars($.csk, "disableskill"), "disable", 1, R.child(R.slot($, "pdata"), "clbpara"));
      R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("gunChosen",{skill:R.at(R.at($.cskills,$.csk),"name")}))+'</span>'+"<br>");
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_merc_paid", function rule_skill_merc_paid(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","mkey","mdata"], [2]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.mst = R.copy(c.f.get_skillvars($.sk, "mst"));
      const counted=c.options.arena?.countMercenaryActions===true;
      const units=counted?R.int(_args[3]??1):1;
      $.mms=R.add(R.at(c.f.get_skillpara($.sk,"mms",$.clbpara),$.mkey),units);
      if(counted)R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mkey).value=$.mms;
      if (R.bool((R.cmp($.mms, $.mst) >= 0))) {
        $.paid = R.copy(R.at(c.f.get_skillpara($.sk, "paid", $.clbpara), $.mkey));
        if (R.bool((R.cmp($.money, $.paid) >= 0))) {
          R.modify(R.child(R.slot($, "mdata"), "money"), "+", $.paid);
          R.modify(R.slot($, "money"), "-", $.paid);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mercPay",{cash:$.paid,name:R.at($.mdata,"name"),number:$.mkey}))+'</span>'+"<br>");
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mkey).value = counted?Math.max(0,$.mms-R.int($.mst)):0;
          if (R.bool((R.cmp(R.at(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "coverp"), $.mkey), 90) < 0))) {
            R.modify(R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "coverp"), $.mkey), "+", 3);
          }
        } else {
          R.modify(R.child(R.slot($, "mdata"), "money"), "+", $.money);
          $.money = 0;
          $.hp = 1;
          c.f.player_save($.mdata);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("mercDebt",{name:R.at($.mdata,"name"),number:$.mkey})+"<br>⟪023304⟫")+'</span>'+"<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills_extra.func.php")), $, true, false);

          c.f.skill_merc_fire($.sk, $.mkey, R.slot($, "mdata"), 1);
          return false;
        }
      }
      c.f.player_save($.mdata);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_merc_move", function rule_skill_merc_move(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","mkey","moveto"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "id", true), $.mkey) != null))) {
        $.mpid = R.copy(R.at(c.f.get_skillpara($.sk, "id", $.clbpara), $.mkey));
        $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mpid));
        if (R.bool((R.cmp(R.at($.mdata, "hp"), 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("mercDead",{name:R.at($.mdata,"name")})+"<br>");
          return null;
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
        if (R.bool(!R.bool(c.f.check_can_move(R.at($.mdata, "pls"), R.at($.mdata, "pgroup"), $.moveto)))) {
          return null;
        }
        $.mpaid = (R.num(c.f.get_skillvars($.sk, "movep")) * R.num(R.at(c.f.get_skillpara($.sk, "paid", $.clbpara), $.mkey)));
        if (R.bool((R.cmp($.money, $.mpaid) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪023308⟫<br>");
          return null;
        }
        R.modify(R.slot($, "money"), "-", $.mpaid);
        R.child(R.slot($, "mdata"), "pls").value = R.copy($.moveto);
        c.f.addnews($.now, "mercmove", $.name, R.at($.mdata, "name"), $.moveto);
        R.modify(R.slot($,"log"),".",event("mercCall",{cash:$.mpaid,name:R.at($.mdata,"name"),place:R.at($.plsinfo,$.moveto)})+"<br>");
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.mdata, "clbpara", true), "mercchase"))))) {
          R.child(R.child(R.slot($, "mdata"), "clbpara"), "mercchase").value = 0;
        }
        if(c.f.skill_merc_paid($.sk, $.mkey, R.slot($, "mdata"),c.f.get_skillvars($.sk, "movep"))===false)return null;
        c.f.player_save($.mdata);
        if(!(c.options.arena?.countMercenaryActions===true))R.modify(R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "mms"), $.mkey), "+", c.f.get_skillvars($.sk, "movep"));
        R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), $.sk), "cancover"), $.mkey).value = R.copy((R.bool(R.eq(R.at($.mdata, "pls"), $.pls)) ? 1 : 0));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_merc_fire", function rule_skill_merc_fire(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","mkey","mdata","mlog"], [2]);
    if (_args.length <= 2) $.mdata = null;
    if (_args.length <= 3) $.mlog = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "id", true), $.mkey) != null))) {
        $.mpid = R.copy(R.at(c.f.get_skillpara($.sk, "id", $.clbpara), $.mkey));
        $.leave_flag = R.copy(R.at(c.f.get_skillpara($.sk, "leave", $.clbpara), $.mkey));
        $.leave_desc=event(R.bool($.leave_flag)?"mercAway":"mercStay");
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "id"), $.mkey);
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "paid"), $.mkey);
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "leave"), $.mkey);
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "mms"), $.mkey);
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "coverp"), $.mkey);
        R.remove(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "cancover"), $.mkey);
        if (R.bool(!R.bool(($.mdata != null)))) {
          $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mpid));
        }
        if (R.bool($.mlog)) {
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("mercBreak",{name:R.at($.mdata,"name")}))+'</span>'+"<br>");
        } else {
          R.modify(R.slot($,"log"),".",event("mercDismiss",{name:R.at($.mdata,"name")}));
          R.modify(R.slot($,"log"),".",(R.num(R.at($.mdata,"hp"))>0?$.leave_desc:event("mercFallen"))+"<br>");
        }
        if (R.bool($.leave_flag)) {
          c.f.addnews($.now, "mercleave", $.name, R.at($.mdata, "name"));
          c.f.destory_corpse(R.slot($, "mdata"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_merc_chase", function rule_skill_merc_chase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","mkey"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "id", true), $.mkey) != null))) {
        $.mid = R.copy(R.at(c.f.get_skillpara($.sk, "id", $.clbpara), $.mkey));
        $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
        if (R.bool((R.lookup(R.lookup($.mdata, "clbpara", true), "mercchase") != null))) {
          $.mccost = (R.num(c.f.get_skillvars($.sk, "atkp")) * R.num(R.at(c.f.get_skillpara($.sk, "paid", R.at($.data, "clbpara")), $.mkey)));
          if (R.bool((R.cmp($.mccost, $.money) <= 0))) {
            $.action = "enemy";
            $.bid = R.copy(R.at(R.at($.mdata, "clbpara"), "mercchase"));
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revbattle.func.php")), $, true, false);
            c.f["revbattle\\revbattle_prepare"]((R.str("bskill_c11_merc") + R.str($.mkey)), "noactive");
          } else {
            R.modify(R.slot($, "log"), ".", "⟪023317⟫<br>");
            return null;
          }
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_check_merc_can_cover", function rule_skill_check_merc_can_cover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","mkey"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), $.sk, true), "cancover", true), $.mkey) != null))) {
        return R.at(R.at(R.at(R.at($.clbpara, "skillpara"), $.sk), "cancover"), $.mkey);
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_tl_cstick_act", function rule_skill_tl_cstick_act(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.lock = R.copy(c.f.check_skill_unlock("tl_cstick", $.pdata));
      const shortage = !R.bool($.lock)&&c.f.check_skill_cost("tl_cstick",$.pdata);
      if (R.bool(shortage)) { R.modify(R.slot($,"log"),".",R.str(shortage)+"<br>"); return null; }
      if (R.bool(!R.bool($.lock))) {
        R.modify(R.child(R.slot($, "pdata"), "rage"), "-", c.f.get_skillvars("tl_cstick", "ragecost"));
        c.f.addnews($.now, "bsk_tl_cstick", R.at($.pdata, "name"), (R.str(R.at($.edata, "name")) + R.str("⟪011917⟫")));
        c.f.addnews($.now, "cstick", R.at($.pdata, "name"), (R.str(R.at($.edata, "name")) + R.str("⟪011917⟫")));
        if (R.bool(c.f.in_array(R.at($.edata, "type"), c.f.get_skillvars("tl_cstick", "notype")))) {
          R.modify(R.slot($,"log"),".",event("bodyCrumble",{name:R.at($.edata,"name")})+"<br>⟪023319⟫"+"<br>");
          c.f.destory_corpse(R.slot($, "edata"));
          R.modify(R.child(R.slot($, "pdata"), "rp"), "+", 333);
          return null;
        }
        R.modify(R.slot($,"log"),".",event("bodySwing",{name:'<span class="red">'+R.str(R.at($.edata,"name"))+'</span>'})+"<br>……"+"<br>");
        R.child(R.slot($, "pdata"), "itm0").value = (R.str(R.at($.edata, "name")) + "⟪023323⟫");
        R.child(R.slot($, "pdata"), "itmk0").value = "WP";
        R.child(R.slot($, "pdata"), "itme0").value = R.copy(c.f.round(R.at($.edata, "msp")));
        if (R.bool((R.cmp(R.at($.pdata, "itme0"), 117007) > 0))) {
          R.child(R.slot($, "pdata"), "itme0").value = 117007;
        }
        R.child(R.slot($, "pdata"), "itms0").value = R.copy(c.f.round(R.at($.edata, "mhp")));
        if (R.bool((R.cmp(R.at($.pdata, "itms0"), 117007) > 0))) {
          R.child(R.slot($, "pdata"), "itms0").value = 117007;
        }
        R.child(R.slot($, "pdata"), "itmsk0").value = "";
        $.dice = R.copy(c.f.diceroll(99));
        $.N_obbs = R.copy(c.f.pow(R.at($.edata, "lvl"), 1.3));
        $.z_obbs = R.copy((R.bool(!R.bool(R.at($.edata, "type"))) ? c.f.pow(R.at($.edata, "lvl"), 1.3) : c.f.pow(R.at($.edata, "lvl"), 1.15)));
        if (R.bool((R.cmp($.dice, $.N_obbs) < 0))) {
          R.modify(R.child(R.slot($, "pdata"), "itmsk0"), ".", "N");
          R.modify(R.slot($, "log"), ".", "⟪023324⟫<br>");
        }
        if (R.bool((R.cmp($.dice, $.z_obbs) < 0))) {
          R.modify(R.child(R.slot($, "pdata"), "itmsk0"), ".", "Z");
          R.modify(R.slot($, "log"), ".", "⟪023326⟫<br>⟪023325⟫<br>");
        }
        if (R.bool(!R.bool(R.lookup($.pdata, "itmsk0")))) {
          R.modify(R.slot($, "log"), ".", "⟪023327⟫<br>");
        }
        $.max_rp_dice = R.copy((R.bool((R.cmp(R.add(R.at($.pdata, "itme0"), R.at($.pdata, "itms0")), 300) > 0)) ? R.add(R.at($.pdata, "itme0"), R.at($.pdata, "itms0")) : 300));
        $.rp_dice = R.copy(c.f.rand(300, $.max_rp_dice));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.rpup_rev(R.slot($, "pdata"), $.rp_dice);
        c.f.destory_corpse(R.slot($, "edata"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget();
      } else {
        R.modify(R.slot($, "log"), ".", (R.bool((R.lookup(R.lookup(R.lookup($.cskills, "tl_cstick", true), "lockdesc", true), $.lock) != null)) ? R.at(R.at(R.at($.cskills, "tl_cstick"), "lockdesc"), $.lock) : $.lock));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("skill_tl_pickpocket_act", function rule_skill_tl_pickpocket_act(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(c.f.fcg_phantom((R.lookup($.pdata, (R.str("itmpara") + R.str($.itmn)), true) ?? "")))) {
        R.modify(R.slot($, "log"), ".", "⟪023328⟫<br>");
        return null;
      }
      $.lock = R.copy(c.f.check_skill_unlock("tl_pickpocket", $.pdata));
      const shortage = !R.bool($.lock)&&c.f.check_skill_cost("tl_pickpocket",$.pdata);
      if (R.bool(shortage)) { R.modify(R.slot($,"log"),".",R.str(shortage)+"<br>"); return null; }
      $.edata = placementBody(c,$.pdata,$.itmn);
      if (R.bool(!R.bool($.edata))) {
        R.modify(R.slot($,"log"),".",(c.placementChanged?event("placementChanged"):"⟪023329⟫")+"<br>");
        $.action = "";
        $.bid = 0;
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool($.lock))) {
        R.modify(R.child(R.slot($, "pdata"), "rage"), "-", c.f.get_skillvars("tl_pickpocket", "ragecost"));
        if (R.bool(!R.bool(R.at($.pdata, (R.str("itms") + R.str($.itmn)))))) {
          R.modify(R.slot($, "log"), ".", "⟪019174⟫");
          $.action = "";
          $.bid = 0;
          $.mode = "command";
          return null;
        } else if (R.bool(!R.eq(c.f.strpos(R.at($.pdata, (R.str("itmsk") + R.str($.itmn))), "V"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪023332⟫<br>⟪023330⟫<br>⟪023331⟫<br>");
          R.modify(R.child(R.slot($, "pdata"), "rp"), "+", 2333);
          $.action = "";
          $.bid = 0;
          return null;
        } else if (R.bool(!R.eq(c.f.strpos(R.at($.pdata, (R.str("itmsk") + R.str($.itmn))), "v"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪023334⟫<br>……<br>⟪023333⟫<br>");
          c.f.destory_single_item(R.slot($, "pdata"), $.itmn);
          R.modify(R.child(R.slot($, "pdata"), "rp"), "-", 777);
          $.action = "";
          $.bid = 0;
          return null;
        }
        _loop10: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.at($.edata, (R.str("itms") + R.str($.i)))))) {
            R.child(R.slot($, "edata"), (R.str("itm") + R.str($.i))).value = R.copy(R.at($.pdata, (R.str("itm") + R.str($.itmn))));
            R.child(R.slot($, "edata"), (R.str("itmk") + R.str($.i))).value = R.copy(R.at($.pdata, (R.str("itmk") + R.str($.itmn))));
            R.child(R.slot($, "edata"), (R.str("itme") + R.str($.i))).value = R.copy(R.at($.pdata, (R.str("itme") + R.str($.itmn))));
            R.child(R.slot($, "edata"), (R.str("itms") + R.str($.i))).value = R.copy(R.at($.pdata, (R.str("itms") + R.str($.itmn))));
            R.child(R.slot($, "edata"), (R.str("itmsk") + R.str($.i))).value = R.copy(R.at($.pdata, (R.str("itmsk") + R.str($.itmn))));
            R.child(R.slot($, "edata"), (R.str("itmpara") + R.str($.i))).value = R.copy((R.bool((R.lookup($.pdata, (R.str("itmpara") + R.str($.itmn))) != null)) ? R.at($.pdata, (R.str("itmpara") + R.str($.itmn))) : ""));
            c.f.player_save($.edata);
            R.modify(R.slot($, "log"), ".", "⟪023336⟫<br>⟪023335⟫<br>");
            c.f.destory_single_item(R.slot($, "pdata"), $.itmn);
            R.modify(R.child(R.slot($, "pdata"), "rp"), "+", 233);
            $.action = "";
            $.bid = 0;
            return null;
          }
        }
        R.modify(R.slot($, "log"), ".", "⟪023337⟫<br>");
      } else {
        R.modify(R.slot($, "log"), ".", (R.bool((R.lookup(R.lookup(R.lookup($.cskills, "tl_pickpocket", true), "lockdesc", true), $.lock) != null)) ? R.at(R.at(R.at($.cskills, "tl_pickpocket"), "lockdesc"), $.lock) : $.lock));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
