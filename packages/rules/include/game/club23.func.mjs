import {event} from "../../../engine/events.mjs"
import {asActor,target} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/club23.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("club23_config", function rule_club23_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "club23cfg"), R.slot(c.globals, "club23cfg"));
      if (R.bool(!R.bool(($.club23cfg != null)))) {
        $.club23cfg = c.include(c.f.config("club23cfg", 1), $, false, false);
      }
      return $.club23cfg;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_is_memory", function rule_club23_is_memory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return (R.bool((R.bool((R.lookup($.data, "wepk") != null)) && R.bool(R.eq(R.at($.data, "wepk"), "WFq", true)))) && R.bool(!R.bool(!R.bool(R.lookup($.data, "weps")))));
    return null;
  });
  c.declare("club23_skill", function rule_club23_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["skill","data","patch_mode"], [1]);
    if (_args.length <= 2) $.patch_mode = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.cfg = R.copy(c.f.club23_config());
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)) || R.bool(R.at($.data, "type")))) || R.bool(!R.eq(R.at($.data, "club"), 23)))) || R.bool(c.f.check_skill_unlock($.skill, $.data))))) {
        R.modify(R.slot($, "log"), ".", "⟪019297⟫<br>");
        return 0;
      }
      if (R.bool(R.eq($.skill, "c23_trauma"))) {
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, "weps"))) || R.bool(!R.eq(c.f.strpos(R.at($.data, "wepk"), "W"), 0, true)))) || R.bool(R.eq(R.at($.data, "wepk"), "WN")))) || R.bool(c.f.club23_is_memory($.data)))) || R.bool((R.cmp(R.at($.data, "wepe"), 0) <= 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019335⟫<br>");
          return 0;
        }
        $.fcg_bound = R.copy(c.f.fcg_phantom(R.at($.data, "weppara")));
        R.child(R.slot($, "data"), "wep").value = "⟦i02631⟧";
        R.child(R.slot($, "data"), "wepk").value = "WFq";
        if (R.bool(R.eq(R.at($.data, "weps"), $.nosta, true))) {
          R.child(R.slot($, "data"), "weps").value = R.copy(R.at($.cfg, "memory_durability"));
        }
        R.child(R.slot($, "data"), "wepsk").value = R.copy((R.child(R.slot($, "data"), "weppara").value = ""));
        if (R.bool($.fcg_bound)) {
          R.child(R.slot($, "data"), "wep").value = "⟦i02632⟧";
          R.child(R.slot($, "data"), "wepsk").value = "v";
          R.child(R.slot($, "data"), "weppara").value = R.dict(["fcg_phantom", 1]);
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019336⟫</span><br>⟪019337⟫<span class=\"yellow\">⟪001031⟫</span>⟪025703⟫<br>");
        return 1;
      }
      if (R.bool((R.bool(!R.eq($.skill, "c23_shroud")) && R.bool(!R.eq($.skill, "c23_patch"))))) {
        return 0;
      }
      $.steps = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), "c23_shroud", true), "steps") != null)) ? R.int(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "c23_shroud"), "steps")) : 0));
      if (R.bool((R.cmp($.steps, R.at($.cfg, "shroud_steps")) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019338⟫<br>");
        return 0;
      }
      if (R.bool(R.eq($.skill, "c23_shroud"))) {
        _loop1: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot)))))) {
            break _loop1;
          }
        }
        if (R.bool((R.cmp($.slot, 6) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019339⟫<br>");
          return 0;
        }
        R.child(R.slot($, "data"), (R.str("itm") + R.str($.slot))).value = "⟦i02631⟧";
        R.child(R.slot($, "data"), (R.str("itmk") + R.str($.slot))).value = "WFq";
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.slot))).value = R.copy(R.at($.cfg, "memory_effect"));
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = R.copy(R.at($.cfg, "memory_durability"));
        R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.slot))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.slot))).value = ""));
        R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str("⟪019340⟫")+'</span>'+"<br>"+event("memoryPack",{item:'<span class="yellow">'+R.str("⟦i02631⟧")+'</span>'})+"<br>");
      } else if (R.bool(R.eq($.patch_mode, "weapon"))) {
        if (R.bool((R.bool(!R.bool(c.f.club23_is_memory($.data))) || R.bool(R.eq(R.at($.data, "weps"), $.nosta, true))))) {
          R.modify(R.slot($, "log"), ".", "⟪019342⟫<br>");
          return 0;
        }
        R.modify(R.child(R.slot($, "data"), "weps"), "+", R.at($.cfg, "patch_durability"));
        R.modify(R.slot($, "log"), ".", ("⟪001069⟫<br>⟪019343⟫<span class=\"yellow\">" + R.str(R.at($.cfg, "patch_durability")) + "</span>⟪006201⟫<br>"));
      } else if (R.bool(R.eq($.patch_mode, "health"))) {
        if (R.bool((R.cmp(R.at($.data, "hp"), R.at($.data, "mhp")) >= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪019344⟫<br>");
          return 0;
        }
        $.heal = R.copy(c.f.min((R.num(R.at($.data, "mhp")) - R.num(R.at($.data, "hp"))), c.f.max(1, c.f.round(R.arithmetic((R.num(R.at($.data, "mhp")) * R.num(R.at($.cfg, "patch_heal_percent"))), "/", 100)))));
        R.modify(R.child(R.slot($, "data"), "hp"), "+", $.heal);
        R.modify(R.slot($, "log"), ".", ("⟪019345⟫<br>⟪001841⟫<span class=\"lime\">" + R.str($.heal) + "</span>⟪019346⟫<br>"));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪019347⟫<br>");
        return 0;
      }
      R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), "c23_shroud"), "steps").value = (R.num($.steps) - R.num(R.at($.cfg, "shroud_steps")));
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_contact", function rule_club23_contact(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target","vacancy"], [0,1]);
    if (_args.length <= 2) $.vacancy = false;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "club23_contacts"), R.slot(c.globals, "club23_contacts"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(R.at($.source, "type")) || R.bool(R.at($.target, "type")))) || R.bool(!R.bool(c.f.club23_is_memory($.source))))) || R.bool((R.cmp(R.at($.source, "hp"), 0) <= 0)))) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))))) {
        return 0;
      }
      $.cfg = R.copy(c.f.club23_config());
      $.gain = R.copy(c.f.max(1, R.int(c.f.round((R.num(R.at($.source, "wepe")) * R.num(R.at($.cfg, "subliminal_per_effect")))))));
      R.child(R.child(R.slot($, "target"), "clbpara"), "subliminal").value = R.add((R.bool((R.lookup(R.lookup($.target, "clbpara", true), "subliminal") != null)) ? R.at(R.at($.target, "clbpara"), "subliminal") : 0), $.gain);
      if (R.bool(!R.bool(c.f.check_skill_unlock("c23_afterimage", $.source)))) {
        R.child(R.child(R.slot($, "target"), "clbpara"), "subliminal_afterimage_until").value = R.add($.now, R.at($.cfg, "afterimage_seconds"));
      }
      R.child(R.slot($, "club23_contacts"), R.at($.target, "pid")).value = true;
      R.child(R.slot($, "source"), "club23_memory_hit").value = true;
      $.lead = R.copy((R.bool($.vacancy) ? "⟪019348⟫" : "⟪019349⟫"));
      R.modify(R.slot($, "log"), ".", ("<span class=\"purple\">" + R.str($.lead) + R.str(R.at($.target, "nm")) + "⟪019350⟫</span><br>"));
      R.child(R.slot($, "target"), "logsave").value = (R.str((R.bool((R.lookup($.target, "logsave") != null)) ? R.at($.target, "logsave") : "")) + R.str(("<span class=\"purple\">⟪019351⟫</span><br>⟪019352⟫" + R.str($.gain) + "⟪019353⟫" + R.str(R.at(R.at($.target, "clbpara"), "subliminal")) + "。<br>")));
      return $.gain;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_death_damage", function rule_club23_death_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.at($.source, "type")) || R.bool(R.at($.target, "type")))) || R.bool(!R.bool(c.f.club23_is_memory($.source))))) || R.bool((R.cmp(R.at($.source, "hp"), 0) <= 0)))) || R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)))) || R.bool(!R.bool(R.lookup(R.lookup($.target, "clbpara", true), "subliminal")))))) {
        return 0;
      }
      if (R.bool((R.cmp(c.f.mt_rand(1, 1000), R.at(R.at($.target, "clbpara"), "subliminal")) >= 0))) {
        return 0;
      }
      $.damage = R.copy(R.at($.target, "hp"));
      R.child(R.slot($, "source"), "final_damage").value = R.copy($.damage);
      R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str((R.at($.target,"nm")==="⟦v00003⟧"?event("memoryAnswerSelf"):event("memoryAnswer",{who:R.at($.target,"nm"),again:R.at($.target,"nm")})))+'</span>'+"<br>"+'<span class="red">'+R.str(asActor("memoryCollapse",R.at($.target,"nm")))+'</span>'+"<br>");
      R.child(R.slot($, "target"), "logsave").value = (R.str((R.bool((R.lookup($.target, "logsave") != null)) ? R.at($.target, "logsave") : "")) + R.str("<span class=\"red\">⟪019359⟫</span><br>"));
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_memory_attack", function rule_club23_memory_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.cfg = R.copy(c.f.club23_config());
      R.child(R.slot($, "source"), "hitrate_times").value = R.copy((R.bool((R.cmp(c.f.mt_rand(1, 100), R.at($.cfg, "memory_hit_rate")) <= 0)) ? 1 : 0));
      R.child(R.slot($, "source"), "inf_times").value = R.copy((R.child(R.slot($, "source"), "final_damage").value = R.copy((R.child(R.slot($, "source"), "phy_damage").value = R.copy((R.child(R.slot($, "source"), "ex_damage").value = 0))))));
      R.modify(R.slot($,"log"),".",asActor("memoryStretch",R.at($.source,"nm"),{item:'<span class="purple">'+R.str("⟦i02631⟧")+'</span>',target:target(R.at($.target,"nm"))})+"<br>");
      if (R.bool(R.at($.source, "hitrate_times"))) {
        R.child(R.slot($, "source"), "club23_landed").value = true;
        if (R.bool(!R.bool(c.f.club23_contact(R.slot($, "source"), R.slot($, "target"))))) {
          R.modify(R.slot($, "log"), ".", "⟪019361⟫<br>");
        }
      } else {
        R.modify(R.slot($, "log"), ".", "⟪019362⟫<br>");
      }
      c.f.expup_rev(R.slot($, "source"), R.slot($, "target"), $.active);
      c.f.rgup_rev(R.slot($, "source"), R.slot($, "target"), $.active);
      c.f.weapon_loss(R.slot($, "source"), 1);
      R.modify(R.child(R.slot($, "source"), "wf"), "+", 1);
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_adjust_damage", function rule_club23_adjust_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["source","target","damage"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.cmp($.damage, 0) <= 0))) {
        return $.damage;
      }
      $.cfg = R.copy(c.f.club23_config());
      if (R.bool(R.eq(R.at($.source, "club"), 23))) {
        $.damage = R.copy(c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at($.cfg, "ordinary_damage_percent"))), "/", 100)));
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(asActor("memoryStop",R.at($.source,"nm")))+'</span>'+"<br>");
      }
      if (R.bool((R.bool(c.f.club23_is_memory($.target)) && R.bool(!R.bool(c.f.check_skill_unlock("c23_scrape", $.target)))))) {
        $.damage = R.copy(c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at($.cfg, "scrape_damage_percent"))), "/", 100)));
        R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("memoryScars",{target:target(R.at($.target,"nm"))}))+'</span>'+"<br>");
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_vacancy", function rule_club23_vacancy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["attacker","defender"], [0,1]);
    try {
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.attacker, "hp"), 0) <= 0)) || R.bool((R.cmp(R.at($.defender, "hp"), 0) <= 0)))) || R.bool(!R.bool(R.lookup($.attacker, "club23_landed"))))) || R.bool(!R.bool(!R.bool(R.lookup($.defender, "club23_memory_hit")))))) || R.bool(c.f.check_skill_unlock("c23_vacancy", $.defender))))) {
        return null;
      }
      if (R.bool(c.f.club23_contact(R.slot($, "defender"), R.slot($, "attacker"), true))) {
        c.f.weapon_loss(R.slot($, "defender"), 1);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("club23_move_search", function rule_club23_move_search(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "club23_contacts"), R.slot(c.globals, "club23_contacts"));
      if (R.bool((R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)) || R.bool(R.at($.data, "type"))))) {
        return null;
      }
      $.cfg = R.copy(c.f.club23_config());
      if (R.bool((R.bool(R.eq(R.at($.data, "club"), 23)) && R.bool(!R.bool(c.f.check_skill_unlock("c23_shroud", $.data)))))) {
        if (R.bool(!R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "skillpara", true), "c23_shroud", true), "steps") != null)))) {
          R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), "c23_shroud"), "steps").value = 0;
        }
        R.increment(R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), "c23_shroud"), "steps"), 1, true);
        if (R.bool(R.eq(R.arithmetic(R.at(R.at(R.at(R.at($.data, "clbpara"), "skillpara"), "c23_shroud"), "steps"), "%", R.at($.cfg, "shroud_steps")), 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪019367⟫</span><br>");
        }
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "subliminal")))) {
        return null;
      }
      if (R.bool(!R.bool(R.lookup($.club23_contacts, R.at($.data, "pid"))))) {
        $.decay = R.copy(R.at($.cfg, "decay"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "subliminal_afterimage_until")))) && R.bool((R.cmp($.now, R.at(R.at($.data, "clbpara"), "subliminal_afterimage_until")) < 0))))) {
          $.decay = R.copy(c.f.max(1, R.int(c.f.round(R.arithmetic((R.num($.decay) * R.num(R.at($.cfg, "afterimage_decay_percent"))), "/", 100)))));
        } else {
          R.remove(R.at($.data, "clbpara"), "subliminal_afterimage_until");
        }
        R.child(R.child(R.slot($, "data"), "clbpara"), "subliminal").value = R.copy(c.f.max(0, (R.num(R.at(R.at($.data, "clbpara"), "subliminal")) - R.num($.decay))));
      }
      $.s = R.copy(R.at(R.at($.data, "clbpara"), "subliminal"));
      if (R.bool(!R.bool($.s))) {
        R.remove(R.at($.data, "clbpara"), "subliminal");
        R.remove(R.at($.data, "clbpara"), "subliminal_afterimage_until");
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019368⟫</span><br>");
      } else if (R.bool((R.bool((R.bool((R.bool((R.cmp($.s, R.at($.cfg, "dialogue_threshold")) >= 0)) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "dialogue"))))) && R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "noskip_dialogue"))))) && R.bool((R.cmp(c.f.mt_rand(1, 100), c.f.min(R.at($.cfg, "dialogue_chance_max"), R.int(c.f.floor(R.arithmetic($.s, "/", 20))))) <= 0))))) {
        R.child(R.child(R.slot($, "data"), "clbpara"), "dialogue").value = "club23_intrusion";
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
