import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.main.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("itemuse", function rule_itemuse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "url"), R.slot(c.globals, "url"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "noarb"), R.slot(c.globals, "noarb"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      R.alias(R.slot($, "ex_inf"), R.slot(c.globals, "ex_inf"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "sparkle"), R.slot(c.globals, "sparkle"));
      R.alias(R.slot($, "event_bgm"), R.slot(c.globals, "event_bgm"));
      R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      R.alias(R.slot($, "elec_cap"), R.slot(c.globals, "elec_cap"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.bool((R.bool((R.cmp($.itmn, 1) < 0)) || R.bool((R.cmp($.itmn, 6) > 0)))) && R.bool(!R.eq($.itmn, 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.temp(c.f.get_itmpara($[R.str((R.str("itmpara") + R.str($.itmn)))])));
      $.i = R.copy($.itm);
      $.ik = R.copy($.itmk);
      $.ie = R.copy($.itme);
      $.is = R.copy($.itms);
      $.isk = R.copy($.itmsk);
      $.ipara = R.copy($.itmpara);
      if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪021588⟫<br>");
        R.modify(R.slot($, "log"), ".", "⟪021589⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("erc_can_electronic")) && R.bool(!R.bool(c.f.erc_can_electronic($.data, $.itmk, $.itm)))))) {
        return null;
      }
      if (R.bool(c.f.function_exists("ruleset_itemuse_hook"))) {
        $.item_snapshot = R.dict(["itm", R.copy($.i), "itmk", R.copy($.ik), "itme", R.copy($.ie), "itms", R.copy($.is), "itmsk", R.copy($.isk), "itmpara", R.copy($.ipara)]);
        $.ruleset_item_handled = R.copy(c.f.ruleset_itemuse_hook(R.slot($, "data"), $.itmn, $.item_snapshot));
        R.extract($, $.data, c.constant("EXTR_REFS"));
        if (R.bool(R.eq($.ruleset_item_handled, true, true))) {
          return null;
        }
      }
      if (R.bool(R.eq($.itmn, 0))) {
        c.f.club24_pickup(R.slot($, "data"), "pickup");
      }
      if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
        if (R.bool((R.bool(c.f.function_exists("severe_can_use_item")) && R.bool(!R.bool(c.f.severe_can_use_item($.data, $.itmk, $.itm)))))) {
          return null;
        }
        if (R.bool((R.bool(c.f.sendo_item(R.slot($, "data"), $.itmn)) || R.bool(c.f.dissociation_item(R.slot($, "data"), $.itmn))))) {
          return null;
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.weapon.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.recovery.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.poison.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.trap.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.ammo.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.radar.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.cure.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.skillbook.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.enhance.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.weather.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.electronic.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.giftbox.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.dice.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.platform.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.tool.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.weapon_mod.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.ending.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.special_effect.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.npc.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.quest.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.synthesis.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.club_card.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.nachster_booster.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.nouveau_booster1.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.test.php")), $, true, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.other.php")), $, true, false);
      if (R.bool(c.f.flash_toy_button_use($.itmn, R.slot($, "data")))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("build_up_kit_use")) && R.bool(c.f.build_up_kit_use($.itmn, R.slot($, "data")))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("laika_special_item_use")) && R.bool(c.f.laika_special_item_use($.itmn, R.slot($, "data")))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("raid_special_item_use")) && R.bool(c.f.raid_special_item_use($.itmn, R.slot($, "data")))))) {
        return null;
      }
      if (R.bool(c.f.item_nouveau_booster1($.itmn, R.slot($, "data")))) {
        return null;
      }
      if (R.bool(c.f.platform_is_recorder_item($.itmpara))) {
        c.f.item_platform($.itmn, R.slot($, "data"));
      } else if (R.bool((R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk, "A"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk, "ss"), 0, true))))) {
        c.f.item_weapon($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HS"), 0, true))) {
        c.f.item_recovery_stamina($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HH"), 0, true))) {
        c.f.item_recovery_health($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HM"), 0, true))) {
        c.f.item_recovery_soul_increase($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HT"), 0, true))) {
        c.f.item_recovery_soul($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HR"), 0, true))) {
        c.f.item_recovery_rage($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "HB"), 0, true))) {
        c.f.item_recovery_both($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "P"), 0, true))) {
        c.f.item_poison($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "T"), 0, true))) {
        c.f.item_trap($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "GB"), 0, true))) {
        c.f.item_ammo_bullets($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "GA"), 0, true))) {
        c.f.item_ammo_arrows($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "R"), 0, true))) {
        c.f.item_radar_old($.itmn, R.slot($, "data"));
        if (R.bool((R.cmp($.ie, 0) > 0))) {
          c.f.ai93_trigger(2, $.data);
        }
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "C"), 0, true))) {
        c.f.item_cure($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(4, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "V"), 0, true))) {
        c.f.item_skillbook($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(4, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "M"), 0, true))) {
        c.f.item_enhance($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(2, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "EW"), 0, true))) {
        c.f.item_weather($.itmn, R.slot($, "data"));
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.itmk, "EE"), 0, true)) || R.bool(R.eq($.itm, "⟦i01152⟧"))))) {
        c.f.item_electronic($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "ER"), 0, true))) {
        c.f.item_radar_new($.itmn, R.slot($, "data"));
        if (R.bool((R.cmp($.ie, 0) > 0))) {
          c.f.ai93_trigger(2, $.data);
        }
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "B"), 0, true))) {
        c.f.item_battery($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "p"), 0, true))) {
        c.f.item_giftbox($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(1, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "ygo"), 0, true))) {
        c.f.item_ygo_box($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(1, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "fy"), 0, true))) {
        c.f.item_fy_box($.itmn, R.slot($, "data"));
        c.f.ai93_trigger(1, $.data);
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "f99"), 0, true))) {
        c.f.item_debug_box($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq($.itmk, "U"))) {
        c.f.item_trap_detector($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "🎲"), 0, true))) {
        c.f.item_dice($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "💝"), 0, true))) {
        c.f.item_platform($.itmn, R.slot($, "data"));
      } else if (R.bool((R.bool(R.eq(c.f.strpos($.itmk, "Y"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk, "Z"), 0, true))))) {
        c.f.item_tool($.itmn, R.slot($, "data"));
        $.ai93_mod_itm = R.copy($.itm);
        $.ai93_mod_uses = R.copy($.itms);
        c.f.item_weapon_mod($.itmn, R.slot($, "data"));
        if (R.bool((R.bool(!R.eq($.itm, $.ai93_mod_itm)) || R.bool(!R.eq($.itms, $.ai93_mod_uses))))) {
          c.f.ai93_trigger(2, $.data);
        }
        c.f.item_ending($.itmn, R.slot($, "data"));
        c.f.item_special_effect($.itmn, R.slot($, "data"));
        c.f.item_npc($.itmn, R.slot($, "data"));
        c.f.item_quest($.itmn, R.slot($, "data"));
        c.f.item_synthesis($.itmn, R.slot($, "data"));
        c.f.item_club_card($.itmn, R.slot($, "data"));
        c.f.item_nachster_booster($.itmn, R.slot($, "data"));
        c.f.item_test($.itmn, R.slot($, "data"));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "🎆"), 0, true))) {
        c.f.item_fireworks($.itmn, R.slot($, "data"));
      } else {
        c.f.item_other($.itmn, R.slot($, "data"));
      }
      $.slip_consumed_by_c20 = false;
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.ik, "💝"), 0, true)) && R.bool(!R.bool(c.f.platform_is_recorder_item($.ipara))))) && R.bool(R.eq($.club, 20)))) && R.bool(R.eq(c.f.strpos($.itmk, "Y"), 0, true)))) && R.bool(!R.eq(c.objects.position($.itm, "hintSlip"), false, true))))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪021590⟫<br><br>");
        c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
        R.modify(R.slot($, "log"), ".", R.at($.emix_slip, c.f.array_rand($.emix_slip)));
        $.slipSources="";
        if (R.bool(!R.bool(c.objects.slip($.itm)))) {
          $.submix_list = R.copy(c.f.array_merge_recursive($.submix_list, R.at($.gamevars, "rand_emixsubres")));
        }
        $.s_id = R.copy(c.f.array_rand($.submix_list));
        $.s_result = R.copy(R.at($.itemspkinfo, R.at(R.at($.submix_list, $.s_id), "result")));
        const _loop1Source = R.at(R.at($.submix_list, $.s_id), "stuff");
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.skey = R.copy(_loop1Source[_loop1Key]);
          $.slipSources+="【"+R.str(R.at($.itemspkinfo,$.skey))+"】";
        }
        R.modify(R.slot($,"log"),".","<br>"+'<span class="yellow">'+R.str(event("slipBonus")+"<br>"+event("slipField",{sources:$.slipSources,result:$.s_result}))+'</span>'+"<br>");
        R.modify(R.slot($,"log"),".","<br>⟪021595⟫<br>"+event("slipEat",{item:$.itm})+"<br>");
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        $.slip_consumed_by_c20 = true;
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "sd", true), (R.str("sd") + R.str($.s_id)))))) {
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "sd"), (R.str("sd") + R.str($.s_id))).value = 1;
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.ik, "💝"), 0, true)) && R.bool(!R.bool(c.f.platform_is_recorder_item($.ipara))))) && R.bool(R.eq(c.f.strpos($.itmk, "Y"), 0, true)))) && R.bool(R.eq(c.objects.position($.itm, "hintSlip"), 0, true))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
        c.f.song_sis_use_slip_item($.itmn, R.slot($, "data"), $.slip_consumed_by_c20);
      }
      if (R.bool((R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool($.itm))) && R.bool(!R.eq($.itms, $.nosta, true))))) {
        R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      }
      if (R.bool((R.bool(R.eq($.itmn, 0)) && R.bool(R.eq($.club, 24))))) {
        if (R.bool(!R.bool(!R.bool($.itms0)))) {
          R.child(R.slot($, "clbpara"), "c24_pickup").value = R.copy(c.f.club24_item_signature($.data));
        } else {
          R.remove($.clbpara, "c24_pickup");
        }
      }
      c.f.check_item_achievement_rev($.name, $.i, $.ie, $.is, $.ik, $.isk, R.slot($, "data"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      if (R.bool((R.bool(!R.bool($.cmd)) && R.bool(!R.eq($.mode, "quest"))))) {
        $.mode = "command";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent_minion.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club24.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  return 1;
}
