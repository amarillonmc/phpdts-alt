import {npcCaption} from "../../../engine/combat-text.mjs"
import {asActor,duelOpening,target,defeated,duelDamage,possessive} from "../../../engine/combat-text.mjs"
import {canAssist} from "../../../engine/mercenaries.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revattr.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revattr\\get_wep_kind", function rule_revattr_get_wep_kind(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","wep_kind","pd_range"], [0]);
      if (_args.length <= 1) $.wep_kind = "";
      if (_args.length <= 2) $.pd_range = null;
      try {
        R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
        R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
        if (R.bool((R.lookup($.pa, "is_wpg") != null))) {
          R.remove($.pa, "is_wpg");
        }
        $.w1 = R.copy(c.f.substr(R.at($.pa, "wepk"), 1, 1));
        $.w2 = R.copy(c.f.substr(R.at($.pa, "wepk"), 2, 1));
        $.w2 = R.copy((R.bool((R.bool(!R.bool(!R.bool($.w2))) && R.bool((R.lookup($.attinfo, $.w2) != null)))) ? $.w2 : ""));
        if (R.bool(!R.bool(!R.bool($.wep_kind)))) {
          if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "wepk"), $.wep_kind), false, true))) {
            R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.wep_kind);
          } else {
            R.child(R.slot($, "pa"), "wep_kind").value = R.copy((R.bool(R.eq($.wep_kind, $.w2)) ? $.w2 : $.w1));
          }
        } else {
          if (R.bool(!R.bool($.w2))) {
            R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.w1);
          } else {
            if (R.bool((R.bool((R.bool(R.eq($.w1, "G")) || R.bool(R.eq($.w1, "J")))) && R.bool(R.eq(R.at($.pa, "weps"), $.nosta))))) {
              R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.w2);
            } else if (R.bool((R.bool((R.bool(R.eq($.w2, "G")) || R.bool(R.eq($.w2, "J")))) && R.bool(R.eq(R.at($.pa, "weps"), $.nosta))))) {
              R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.w1);
            } else {
              R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.w1);
              $.w1_skill = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
              $.w1_range = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
              R.child(R.slot($, "pa"), "wep_kind").value = R.copy($.w2);
              $.w2_skill = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
              $.w2_range = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
              if (R.bool((R.bool(($.pd_range != null)) && R.bool((R.bool((R.bool((R.cmp($.w1_range, $.pd_range) > 0)) && R.bool((R.cmp($.w2_range, $.pd_range) > 0)))) || R.bool((R.bool((R.cmp($.w1_range, $.pd_range) < 0)) && R.bool((R.cmp($.w2_range, $.pd_range) < 0))))))))) {
                R.child(R.slot($, "pa"), "wep_kind").value = R.copy((R.bool((R.cmp($.w1_skill, $.w2_skill) > 0)) ? $.w1 : $.w2));
              } else {
                if (R.bool((R.bool((R.cmp($.w1_skill, 250) > 0)) && R.bool((R.cmp($.w2_skill, 250) > 0))))) {
                  R.child(R.slot($, "pa"), "wep_kind").value = R.copy((R.bool((R.cmp($.w1_range, $.w2_range) > 0)) ? $.w1 : $.w2));
                } else {
                  R.child(R.slot($, "pa"), "wep_kind").value = R.copy((R.bool((R.cmp($.w1_skill, $.w2_skill) > 0)) ? $.w1 : $.w2));
                }
              }
            }
          }
        }
        if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pa, 422)))) && R.bool(c.f.preg_match("/^W[GJ]/", R.at($.pa, "wepk"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "el_422", true), "melee"))))))) {
          R.child(R.slot($, "pa"), "wep_kind").value = "P";
          R.child(R.slot($, "pa"), "is_wpg").value = 1;
        }
        if (R.bool((R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J")))) && R.bool(R.eq(R.at($.pa, "weps"), $.nosta))))) {
          R.child(R.slot($, "pa"), "wep_kind").value = "P";
          R.child(R.slot($, "pa"), "is_wpg").value = 1;
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "B")) && R.bool(R.eq(R.at($.pa, "weps"), $.nosta))))) {
          R.child(R.slot($, "pa"), "wep_kind").value = "K";
          R.child(R.slot($, "pa"), "is_wpg").value = 1;
        }
        return R.at($.pa, "wep_kind");
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_wep_range", function rule_revattr_get_wep_range(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
        R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
        if (R.bool(!R.bool(R.lookup($.pa, "wep_kind")))) {
          c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
        }
        $.range = R.copy((R.bool((R.lookup($.rangeinfo, R.at($.pa, "wep_kind")) != null)) ? R.at($.rangeinfo, R.at($.pa, "wep_kind")) : null));
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "B"))) {
          $.r_add = R.copy(c.f.floor(R.arithmetic(R.at($.pa, R.at($.skillinfo, R.at($.pa, "wep_kind"))), "/", 200)));
          if (R.bool((R.cmp($.r_add, 3) > 0))) {
            $.r = 3;
          }
          R.modify(R.slot($, "range"), "+", $.r_add);
        }
        $.range = R.copy(c.f["revattr\\get_clbskill_wep_range"](R.slot($, "pa"), $.range));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) && R.bool((R.bool(c.f.erc_has($.pa, "npc_arsenal")) || R.bool(c.f.erc_has($.pa, "npc_lockhead"))))))) {
          $.range = R.copy(c.f.max(9, $.range));
        }
        return $.range;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_wep_skill", function rule_revattr_get_wep_skill(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(!R.bool(R.lookup($.pa, "wep_kind")))) {
          c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
        }
        if (R.bool(R.eq(R.at($.pa, "club"), 10))) {
          $.wep_skill = R.copy(c.f.round(R.add(R.at($.pa, R.at($.skillinfo, R.at($.pa, "wep_kind"))), (R.num(R.add(R.add(R.add(R.add(R.add(R.at($.pa, "wp"), R.at($.pa, "wk")), R.at($.pa, "wc")), R.at($.pa, "wg")), R.at($.pa, "wd")), R.at($.pa, "wf"))) * R.num(0.25)))));
        } else {
          $.wep_skill = R.copy(R.at($.pa, R.at($.skillinfo, R.at($.pa, "wep_kind"))));
        }
        $.wep_skill = R.copy(c.f["revattr\\get_clbskill_wep_skill"](R.slot($, "pa"), $.wep_skill));
        return $.wep_skill;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_attr_bskills", function rule_revattr_get_attr_bskills(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        if (R.bool(c.f.erc_battle_skill(R.slot($, "pa"), R.slot($, "pd")))) {
          return null;
        }
        if (R.bool((R.bool(R.at($.pa, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill"))))))) {
          if (R.bool(R.at($.pa, "type"))) {
            $.npc_skill = R.copy(R.at(R.at($.pa, "clbpara"), "skill"));
            c.f.shuffle(R.slot($, "npc_skill"));
            const _loop1Source = $.npc_skill;
            _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
              c.tick();
              $.sk = R.copy(_loop1Source[_loop1Key]);
              if (R.bool((R.bool((R.bool(c.f.get_skilltags($.sk, "battle")) && R.bool(!R.bool(c.f.check_skill_unlock($.sk, $.pa))))) && R.bool(!R.bool(c.f.check_skill_cost($.sk, $.pa)))))) {
                R.child(R.slot($, "pa"), "bskill").value = R.copy($.sk);
                break _loop1;
              }
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "bskill"))))) {
          if (R.bool((R.bool(!R.bool(c.f.check_skill_unlock(R.at($.pa, "bskill"), $.pa))) && R.bool(!R.bool(c.f.check_skill_cost(R.at($.pa, "bskill"), $.pa)))))) {
            $.bsk = R.copy(R.at($.pa, "bskill"));
            $.bsk_name = R.copy(R.at(R.at($.cskills, $.bsk), "name"));
            if (R.bool((R.bool(R.eq($.bsk, "tl_binglai", true)) && R.bool(!R.bool(c.f.binglai_prepare(R.slot($, "pa"))))))) {
              R.remove($.pa, "bskill");
              return null;
            }
            $.bsk_cost = R.copy(c.f.get_skillragecost($.bsk, $.pa));
            if (R.bool($.bsk_cost)) {
              R.modify(R.child(R.slot($, "pa"), "rage"), "-", $.bsk_cost);
            }
            R.child(R.slot($, "pa"), (R.str("bskill_") + R.str($.bsk))).value = 1;
            R.child(R.slot($,"pa"),"bskilllog").value = '<span class="lime">'+R.str(asActor("duelSkill",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm")),skill:$.bsk_name}))+'</span>'+"<br>";
            if (R.bool(c.f.get_skilltags($.bsk, "limit"))) {
              c.f.set_skillpara($.bsk, "active_t", R.add(c.f.get_skillpara($.bsk, "active_t", R.at($.pa, "clbpara")), 1), R.child(R.slot($, "pa"), "clbpara"));
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.cskills, $.bsk, true), "wepk") != null)) && R.bool(!R.bool(c.f.in_array(R.at($.pa, "wep_kind"), R.at(R.at($.cskills, $.bsk), "wepk"))))))) {
              c.f["revattr\\get_wep_kind"](R.slot($, "pa"), R.at(R.at(R.at($.cskills, $.bsk), "wepk"), 0));
            }
            c.f.addnews($.now, (R.str("bsk_") + R.str($.bsk)), R.at($.pa, "name"), R.at($.pd, "name"));
            if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool(!R.eq(R.at($.pd, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($,"pd"),"logsave"),".",event("duelSkillIn",{name:'<span class="yellow">'+R.str(npcCaption($.pa))+'</span>',skill:'<span class="red">'+R.str($.bsk_name)+'</span>'})+"<br>");
            } else if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) && R.bool(!R.eq(R.at($.pa, "nm"), "⟦v00003⟧"))))) {
              R.modify(R.child(R.slot($,"pa"),"logsave"),".",event("duelSkillOut",{name:'<span class="yellow">'+R.str(npcCaption($.pd))+'</span>',skill:'<span class="red">'+R.str($.bsk_name)+'</span>'})+"<br>");
            }
          } else {
            R.remove($.pa, "bskill");
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_attr_passive_skills", function rule_revattr_get_attr_passive_skills(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill"))))) {
          R.child(R.slot($, "pa"), "skilllog").value = "";
          const _loop2Source = R.at(R.at($.pa, "clbpara"), "skill");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.sk = R.copy(_loop2Source[_loop2Key]);
            if (R.bool((R.bool((R.bool((R.bool(c.f.get_skilltags($.sk, "passive")) || R.bool(c.f.get_skilltags($.sk, "buff")))) || R.bool(c.f.get_skilltags($.sk, "inf")))) && R.bool(!R.bool(c.f.check_skill_unlock($.sk, $.pa)))))) {
              if (R.bool(R.eq($.sk, "c1_crit"))) {
                $.sk_dice = R.copy(c.f.diceroll(99));
                $.sk_obbs = R.copy((R.bool((R.bool((R.lookup($.pa, "bskill_c1_stalk") != null)) || R.bool((R.lookup($.pa, "bskill_c1_bjack") != null)))) ? 100 : c.f.get_skillvars("c1_crit", "rate")));
                if (R.bool((R.cmp($.sk_dice, $.sk_obbs) < 0))) {
                  R.child(R.slot($, "pa"), "skill_c1_crit").value = 1;
                }
              } else if (R.bool((R.bool(R.eq($.sk, "c3_hawkeye")) && R.bool((R.cmp(R.at($.pa, "wep_range"), R.at($.pd, "wep_range")) >= 0))))) {
                R.child(R.slot($, "pa"), "skill_c3_hawkeye").value = 1;
              } else if (R.bool(R.eq($.sk, "c7_shield"))) {
                $.sk_lvl = R.copy(c.f.get_skilllvl("c7_shield", $.pa));
                $.hpalert = R.copy(c.f.get_skillvars("c7_shield", "hpalert", $.sk_lvl));
                if (R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(R.arithmetic($.hpalert, "/", 100)))) <= 0))) {
                  c.f.getclubskill("buff_shield", R.child(R.slot($, "pa"), "clbpara"));
                  c.f.set_skillpara("buff_shield", "svar", c.f.get_skillvars("c7_shield", "svar", $.sk_lvl), R.child(R.slot($, "pa"), "clbpara"));
                  R.child(R.slot($, "pa"), "skill_buff_shield").value = 1;
                  R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("fieldAlert",{who:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
                }
              } else if (R.bool(R.eq($.sk, "buff_assassin"))) {
                R.child(R.slot($, "pa"), "skill_buff_assassin").value = 1;
                R.modify(R.child(R.slot($,"pa"),"skilllog"),".",'<span class="yellow">'+R.str(asActor("strikeAmbush",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
                c.f.lostclubskill("buff_assassin", R.child(R.slot($, "pa"), "clbpara"));
              } else if (R.bool((R.bool(R.eq($.sk, "c10_insight")) && R.bool((R.cmp(c.f["revattr\\get_wep_skill"](R.slot($, "pa")), c.f["revattr\\get_wep_skill"](R.slot($, "pd"))) > 0))))) {
                R.child(R.slot($, "pa"), "skill_c10_insight").value = 1;
                R.modify(R.child(R.slot($,"pa"),"skilllog"),".",'<span class="yellow">'+R.str(asActor("strikeOpening",R.at($.pa,"nm"),{whose:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
              } else if (R.bool(R.eq($.sk, "c12_swell"))) {
                $.sk_var = (R.num(c.f.get_skillvars("c12_swell", "swellr")) * R.num(c.f["revattr\\calc_enmity_losshpr"](R.slot($, "pa"), R.slot($, "pd"))));
                $.dice = R.copy(c.f.diceroll(99));
                if (R.bool((R.cmp($.dice, $.sk_var) < 0))) {
                  R.child(R.slot($, "pa"), "skill_c12_swell").value = R.copy((R.bool((R.cmp(R.at($.pa, "hp"), (R.num(R.at($.pa, "mhp")) * R.num(0.3))) <= 0)) ? 2 : 1));
                }
              } else if (R.bool(R.eq($.sk, "tl_2ndchance"))) {
                R.child(R.slot($, "pa"), "skill_tl_2ndchance").value = 1;
              } else if (R.bool(R.eq($.sk, "tl_oncemore"))) {
                R.child(R.slot($, "pa"), "skill_tl_oncemore").value = 1;
              } else {
                R.child(R.slot($, "pa"), (R.str("skill_") + R.str($.sk))).value = 1;
              }
            }
            if (R.bool((R.bool((R.bool(c.f.get_skilltags($.sk, "switch")) && R.bool(!R.bool(!R.bool(c.f.get_skillpara($.sk, "active", R.at($.pa, "clbpara"))))))) && R.bool(!R.bool(c.f.check_skill_unlock($.sk, $.pa)))))) {
              R.child(R.slot($, "pa"), (R.str("askill_") + R.str($.sk))).value = 1;
            }
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_equip_ex_array", function rule_revattr_get_equip_ex_array(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        $.skarr = R.record();
        const _loop3Source = R.list(["arb", "arh", "ara", "arf"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.equip = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(R.at($.pa, (R.str($.equip) + R.str("s"))))) {
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str($.equip) + R.str("sk"))))))) {
              $.skarr = R.copy(c.f.array_merge($.skarr, c.f.get_itmsk_array(R.at($.pa, (R.str($.equip) + R.str("sk"))))));
            }
          }
        }
        return $.skarr;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_wep_ex_array", function rule_revattr_get_wep_ex_array(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        $.skarr = R.record();
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.erc_jam_strength($.pa))) && R.bool(!R.bool((R.lookup($.pa, "is_wpg") != null))))) && R.bool(R.at($.pa, "weps")))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "wepsk"))))))) {
          $.skarr = R.copy(c.f.array_merge($.skarr, c.f.get_itmsk_array(R.at($.pa, "wepsk"))));
        }
        if (R.bool(R.at($.pa, "arts"))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "artsk"))))) {
            $.skarr = R.copy(c.f.array_merge($.skarr, c.f.get_itmsk_array(R.at($.pa, "artsk"))));
          }
          const _loop4Test = R.at($.pa, "artk");
          _loop4: switch (true) {
            case R.eq(_loop4Test, "Ag"): {
              R.child(R.slot($, "skarr")).value = "g";
              break _loop4;
            }
            case R.eq(_loop4Test, "Al"): {
              R.child(R.slot($, "skarr")).value = "l";
              break _loop4;
            }
            case R.eq(_loop4Test, "Ah"): {
              R.child(R.slot($, "skarr")).value = "h";
              break _loop4;
            }
            case R.eq(_loop4Test, "Ac"): {
              R.child(R.slot($, "skarr")).value = "c";
              break _loop4;
            }
          }
        }
        return $.skarr;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_extra_ex_array", function rule_revattr_get_extra_ex_array(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa"], [0]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        if (R.bool((R.bool((R.lookup($.pa, "skill_set_paper") != null)) && R.bool(c.f.set_skill_equipped($.pa, "set_paper"))))) {
          $.choice = R.copy(c.f.get_skillpara("set_paper", "choice", R.at($.pa, "clbpara")));
          if (R.bool($.choice)) {
            R.child(R.child(R.slot($, "pa"), "ex_keys")).value = R.copy($.choice);
          }
        }
        if (R.bool((R.lookup($.pa, "skill_c1_veteran") != null))) {
          $.sk_def = R.copy(c.f.get_skillpara("c1_veteran", "choice", R.at($.pa, "clbpara")));
          if (R.bool($.sk_def)) {
            R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
            R.child(R.child(R.slot($, "pa"), "ex_keys")).value = R.copy($.sk_def);
          }
        }
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c4_sniper") != null)) && R.bool(c.f.in_array("r", R.at($.pa, "ex_keys")))))) {
          $.key = R.copy(c.f.array_search("r", R.at($.pa, "ex_keys")));
          R.remove(R.at($.pa, "ex_keys"), $.key);
        }
        if (R.bool((R.lookup($.pa, "bskill_tl_pickpocket") != null))) {
          R.alias(R.slot($, "exdmgname"), R.slot(c.globals, "exdmgname"));
          const _loop5Source = c.f.array_keys($.exdmgname);
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.ex = R.copy(_loop5Source[_loop5Key]);
            $.key = R.copy(c.f.array_search($.ex, R.at($.pa, "ex_keys")));
            R.remove(R.at($.pa, "ex_keys"), $.key);
          }
        }
        if (R.bool((R.bool((R.lookup($.pa, "skill_c6_justice") != null)) && R.bool((R.bool(!R.bool(R.lookup($.pa, "ex_keys"))) || R.bool(!R.bool(c.f.in_array("N", R.at($.pa, "ex_keys"))))))))) {
          R.child(R.child(R.slot($, "pa"), "ex_keys")).value = "N";
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\hitrate_prepare_events", function rule_revattr_hitrate_prepare_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "attinfo"), R.slot(c.globals, "attinfo"));
        if (R.bool((R.bool(c.f.in_array("X", R.at($.pa, "ex_keys"))) && R.bool(!R.bool(R.at($.pa, "type")))))) {
          $.xdice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.xdice, 14) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("weaponLifeline",{whose:possessive(R.at($.pa,"nm"),true),line:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
            R.child(R.slot($, "pa"), "gg_flag").value = 39;
            R.child(R.slot($, "pa"), "hp").value = 0;
            return (-R.num(1));
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 19)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00032⟧"))))) {
          c.f["revattr\\attr_extra_19_crimson"](R.slot($, "pa"), R.slot($, "pd"), $.active, "attack");
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00034⟧"))))) {
          c.f["revattr\\attr_extra_89_efox"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00037⟧"))))) {
          c.f["revattr\\attr_extra_89_walksheep"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 89)) && R.bool((R.bool((R.bool(R.eq(R.at($.pd, "name"), "⟦n00038⟧")) || R.bool(R.eq(R.at($.pd, "name"), "⟦n00099⟧")))) || R.bool(R.eq(R.at($.pd, "name"), "⟦n00100⟧"))))))) {
          c.f["revattr\\attr_extra_89_bookworm"](R.slot($, "pa"), R.slot($, "pd"), $.active, "rp");
        }
        if (R.bool(R.eq(R.at($.pa, "wep"), "⟦i00217⟧"))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("traceTry",R.at($.pa,"nm"),{tracer:"⟦i00217⟧",whose:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
          $.dice1 = R.copy(c.f.diceroll(20));
          if (R.bool((R.cmp($.dice1, 1) > 0))) {
            $.dice2 = R.copy(c.f.diceroll(20));
            if (R.bool((R.bool((R.cmp(R.at($.pd, "wepe"), 17777) > 0)) && R.bool((R.cmp($.dice2, 4) <= 0))))) {
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("traceBurst",{tracer:"⟦i00217⟧",whose:possessive(R.at($.pd,"nm"),true),hands:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
              if (R.bool((R.cmp($.dice2, 2) <= 0))) {
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("traceBlack",{who:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
                R.child(R.slot($, "pa"), "hp").value = 1;
              } else {
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("traceHurt",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
                R.child(R.slot($, "pa"), "hp").value = R.copy(c.f.round((R.num(R.at($.pa, "hp")) * R.num(0.3))));
              }
            } else if (R.bool((R.bool((R.cmp(R.at($.pd, "wepe"), 999999) > 0)) && R.bool((R.cmp($.dice2, 4) >= 0))))) {
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("traceBurst",{tracer:"⟦i00217⟧",whose:possessive(R.at($.pd,"nm"),true),hands:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
              if (R.bool((R.cmp($.dice2, 4) <= 0))) {
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("traceBlack",{who:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
                R.child(R.slot($, "pa"), "hp").value = 1;
              } else {
                R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("traceHuge",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
                R.child(R.slot($, "pa"), "hp").value = R.copy(c.f.round((R.num(R.at($.pa, "hp")) * R.num(0.1))));
              }
            } else {
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("traceSuccess",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("traceChange",{tracer:"⟦i00217⟧",weapon:'<span class="red">'+R.str(R.at($.pd,"wep"))+'</span>'})+"<br>")+'</span>'+"<br>");
              if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "wepsk"))))) {
                c.f.unset_ex_from_array(R.slot($, "pa"), c.f.get_itmsk_array(R.at($.pa, "wepsk")));
              }
              R.child(R.slot($, "pa"), "wep").value = R.copy(R.at($.pd, "wep"));
              R.child(R.slot($, "pa"), "wepk").value = R.copy(R.at($.pd, "wepk"));
              R.child(R.slot($, "pa"), "wepsk").value = R.copy(R.at($.pd, "wepsk"));
              R.child(R.slot($, "pa"), "wepe").value = R.copy(R.at($.pd, "wepe"));
              R.child(R.slot($, "pa"), "weps").value = R.copy(R.at($.pd, "weps"));
              if (R.bool(!R.bool((R.lookup($.pa, "sldr_flag") != null)))) {
                R.child(R.slot($, "pa"), "ex_keys").value = R.copy(c.f.array_merge(R.at($.pa, "ex_keys"), c.f.get_itmsk_array(R.at($.pa, "wepsk"))));
              }
              c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019523⟫</span><br>");
          }
        }
        if (R.bool((R.lookup($.pa, "gg_flag") != null))) {
          return (-R.num(1));
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_hitrate_rev", function rule_revattr_get_hitrate_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "hitrate_obbs"), R.slot(c.globals, "hitrate_obbs"));
        R.alias(R.slot($, "hitrate_max_obbs"), R.slot(c.globals, "hitrate_max_obbs"));
        R.alias(R.slot($, "hitrate_r"), R.slot(c.globals, "hitrate_r"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "inf_htr_p"), R.slot(c.globals, "inf_htr_p"));
        $.hitrate = R.copy(R.at($.hitrate_obbs, R.at($.pa, "wep_kind")));
        R.modify(R.slot($, "hitrate"), "+", c.f.round((R.num(R.at($.pa, "wep_skill")) * R.num(R.at($.hitrate_r, R.at($.pa, "wep_kind"))))));
        $.hitrate = R.copy(c.f.min(R.at($.hitrate_max_obbs, R.at($.pa, "wep_kind")), $.hitrate));
        $.hitrate = R.copy(c.f["revattr\\get_clbskill_hitrate"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.hitrate));
        const _loop6Source = $.inf_htr_p;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.inf_ky = _loop6Key;
          $.value = R.copy(_loop6Source[_loop6Key]);
          if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.inf_ky), false, true))) {
            R.modify(R.slot($, "hitrate"), "*", $.value);
          }
        }
        if (R.bool(R.eq($.weather, 12))) {
          R.modify(R.slot($, "hitrate"), "+", 20);
        }
        if (R.bool(c.f.function_exists("raid_skill_adjust_hitrate"))) {
          $.hitrate = R.copy(c.f.raid_skill_adjust_hitrate(R.slot($, "pa"), R.slot($, "pd"), $.hitrate));
        }
        if (R.bool(c.f.function_exists("ruleset_attribute_value_hook"))) {
          $.hitrate = R.copy(c.f.ruleset_attribute_value_hook($.pa, "hit", $.hitrate));
        }
        return c.f.erc_hitrate(R.slot($, "pa"), R.slot($, "pd"), $.hitrate);
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_hit_time_rev", function rule_revattr_get_hit_time_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
        R.alias(R.slot($, "wepimprate"), R.slot(c.globals, "wepimprate"));
        R.alias(R.slot($, "infobbs"), R.slot(c.globals, "infobbs"));
        $.hitratebonus = 0.8;
        $.hitratebonus = R.copy(c.f["revattr\\get_clbskill_r_hitrate"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.hitratebonus));
        $.inf_r = R.copy(R.at($.infobbs, R.at($.pa, "wep_kind")));
        $.inf_r = R.copy(c.f["revattr\\get_clbskill_infrate"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.inf_r));
        $.inf_points = 1;
        $.inf_points = R.copy(c.f["revattr\\get_clbskill_inftimes"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.inf_points));
        $.wep_imp = R.copy(R.at($.wepimprate, R.at($.pa, "wep_kind")));
        if (R.bool((R.cmp($.wep_imp, 0) > 0))) {
          $.wep_imp_obbs = R.copy($.wep_imp);
          if (R.bool((R.lookup($.pa, "is_wpg") != null))) {
            R.modify(R.slot($, "wep_imp_obbs"), "*", 4);
          }
          if (R.bool(R.eq(R.at($.pa, "weps"), $.nosta))) {
            R.modify(R.slot($, "wep_imp_obbs"), "*", 2);
          }
          if (R.bool((R.lookup($.pa, "bskill_c2_butcher") != null))) {
            R.modify(R.slot($, "wep_imp_obbs"), "*", c.f.get_skillvars("c2_butcher", "wepimpr"));
          }
        } else {
          $.wep_imp_obbs = 100;
        }
        $.atk_t = 1;
        if (R.bool((R.bool(c.f.in_array("r", R.at($.pa, "ex_keys"))) && R.bool(!R.bool((R.lookup($.pa, "is_wpg") != null)))))) {
          $.atk_t = R.copy((R.bool((R.cmp(R.at($.pa, "wep_skill"), 800) >= 0)) ? 6 : R.add(2, c.f.floor(R.arithmetic(R.at($.pa, "wep_skill"), "/", 200)))));
        }
        if (R.bool(c.f.erc_has($.pa, "npc_ammo_roulette"))) {
          $.atk_t = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.pa, "type")))) ? 4 : c.f.max(2, $.atk_t)));
        }
        if (R.bool(c.f.function_exists("ruleset_hit_count_hook"))) {
          $.atk_t = R.copy(c.f.max(1, R.int(c.f.ruleset_hit_count_hook(R.slot($, "pa"), R.slot($, "pd"), $.active, $.atk_t))));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "flash_tickled"))))) {
          $.atk_t = R.copy(c.f.max(1, (R.num($.atk_t) - R.num(2))));
        }
        if (R.bool((R.lookup($.pa, "bskill_set_card") != null))) {
          $.atk_t = 13;
        }
        if (R.bool((R.cmp($.wep_imp, 0) < 0))) {
          $.atk_t = R.copy((R.bool(R.eq(R.at($.pa, "weps"), $.nosta)) ? $.atk_t : c.f.min($.atk_t, R.at($.pa, "weps"))));
        }
        R.child(R.slot($, "pa"), "hitrate_times").value = R.copy((R.child(R.slot($, "pa"), "inf_times").value = R.copy((R.child(R.slot($, "pa"), "wep_imp_times").value = 0))));
        _loop7: for (($.i = 1); R.bool(((R.cmp($.i, $.atk_t) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.dice = R.copy(c.f.diceroll(99));
          $.dice2 = R.copy(c.f.diceroll(99));
          $.dice3 = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.dice, R.at($.pa, "hitrate")) < 0))) {
            R.modify(R.child(R.slot($, "pa"), "hitrate_times"), "+", 1);
            if (R.bool((R.cmp($.dice2, $.inf_r) < 0))) {
              R.modify(R.child(R.slot($, "pa"), "inf_times"), "+", $.inf_points);
            }
            if (R.bool((R.bool((R.cmp($.wep_imp, 0) > 0)) && R.bool((R.cmp($.dice3, $.wep_imp_obbs) < 0))))) {
              R.increment(R.child(R.slot($, "pa"), "wep_imp_times"), 1, true);
            }
          }
          if (R.bool((R.cmp($.wep_imp, 0) < 0))) {
            R.increment(R.child(R.slot($, "pa"), "wep_imp_times"), 1, true);
          }
          R.modify(R.child(R.slot($, "pa"), "hitrate"), "*", $.hitratebonus);
          R.modify(R.slot($, "inf_r"), "*", 0.9);
          if (R.bool((R.cmp($.wep_imp, 0) > 0))) {
            R.modify(R.slot($, "wep_imp_obbs"), "*", 1.2);
          }
        }
        R.child(R.slot($, "pa"), "hitrate_max_times").value = R.copy($.atk_t);
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_fix_damage", function rule_revattr_get_fix_damage(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
        if (R.bool(c.f.function_exists("ruleset_get_fix_damage_hook"))) {
          $.ruleset_fix_damage = R.copy(c.f.ruleset_get_fix_damage_hook(R.slot($, "pa"), R.slot($, "pd"), $.active));
          if (R.bool(!R.eq($.ruleset_fix_damage, null, true))) {
            return $.ruleset_fix_damage;
          }
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool(R.at($.pa, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))))) && R.bool(c.f.in_array("npc_wisp", R.at(R.at($.pa, "clbpara"), "skill"))))) && R.bool(!R.bool(R.at($.pd, "type"))))) || R.bool((R.bool((R.bool((R.bool(R.at($.pd, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))))) && R.bool(c.f.in_array("npc_wisp", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool(!R.bool(R.at($.pa, "type")))))))) {
          $.is_target = false;
          if (R.bool((R.bool(R.at($.pa, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "npc_wisp", true), "targets"))))))) {
            $.targets = R.copy(R.at(R.at(R.at(R.at($.pa, "clbpara"), "skillpara"), "npc_wisp"), "targets"));
            if (R.bool(c.f.in_array(R.at($.pd, "pid"), $.targets))) {
              $.is_target = true;
            }
          } else if (R.bool((R.bool(R.at($.pd, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "skillpara", true), "npc_wisp", true), "targets"))))))) {
            $.targets = R.copy(R.at(R.at(R.at(R.at($.pd, "clbpara"), "skillpara"), "npc_wisp"), "targets"));
            if (R.bool(c.f.in_array(R.at($.pa, "pid"), $.targets))) {
              $.is_target = true;
            }
          }
          if (R.bool(!R.bool($.is_target))) {
            $.npc_name = R.copy((R.bool(R.at($.pa, "type")) ? R.at($.pa, "nm") : R.at($.pd, "nm")));
            $.player_name = R.copy((R.bool(R.at($.pa, "type")) ? R.at($.pd, "nm") : R.at($.pa, "nm")));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("designatedIgnore",$.player_name,{skill:"⟪001253⟫",whose:possessive($.npc_name,false),number:0}))+'</span>'+"<br>");
            return 0;
          }
        }
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_mecstasy", R.at(R.at($.pa, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "npc_mecstasy", true), "active")))))) || R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_mecstasy", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "skillpara", true), "npc_mecstasy", true), "active"))))))))) {
          $.mec_owner_nm = R.copy((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_mecstasy", R.at(R.at($.pa, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "npc_mecstasy", true), "active")))))) ? R.at($.pa, "nm") : R.at($.pd, "nm")));
          if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool((R.bool(c.f.in_array("fireseed3", R.at(R.at($.pd, "clbpara"), "skill"))) || R.bool(c.f.in_array("fireseed4", R.at(R.at($.pd, "clbpara"), "skill"))))))) || R.bool((R.cmp(R.at($.pd, "def"), 10000) > 0))))) {
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("fieldEcstasy",$.mec_owner_nm,{})+" "+asActor("fieldImmune",R.at($.pd,"nm"),{}))+'</span>'+"<br>");
            return 0;
          }
          if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_perfectspy", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool((R.cmp(R.at($.pd, "hp"), 200) > 0)))) && R.bool((R.cmp((R.num(R.at($.pd, "hp")) - R.num(R.at($.pa, "wepe"))), 200) < 0))))) {
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("fieldEcstasy",$.mec_owner_nm,{})+" "+event("fieldFixed",{}))+'</span>'+"<br>");
            $.damage = (R.num(R.at($.pd, "hp")) - R.num(200));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("fieldLimit",{skill:"⟪001251⟫",whose:possessive(R.at($.pd,"nm"),true),number:200}))+'</span>'+"<br>");
            return $.damage;
          }
          $.damage = R.copy(R.at($.pa, "wepe"));
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("fieldEcstasy",$.mec_owner_nm,{})+" "+event("fieldFixed",{}))+'</span>'+"<br>");
          return $.damage;
        }
        if (R.bool((R.bool(R.at($.pa, "type")) && R.bool(c.f.in_array("X", R.at($.pa, "ex_keys")))))) {
          $.x_dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.x_dice, 90) >= 0))) {
            if (R.bool(R.eq(R.at($.pa, "wep"), "⟦i01801⟧"))) {
              R.modify(R.slot($, "log"), ".", "<img src=\"img/other/262.png\"><br>");
            }
            $.damage = 999983;
            R.child(R.slot($, "pd"), "sp_death_flag").value = 1;
            R.modify(R.slot($,"log"),".",duelDamage("duelPhysical",R.at($.pa,"nm"),R.at($.pd,"nm"),'<span class="red">'+R.str($.damage)+'</span>')+"<br>");
            return $.damage;
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 19)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00032⟧"))))) {
          $.p = R.copy(c.f["revattr\\attr_extra_19_crimson"](R.slot($, "pa"), R.slot($, "pd"), $.active, "defend"));
          if (R.bool(($.p != null))) {
            return $.p;
          }
        }
        if (R.bool((R.lookup($.pd, "skill_buff_godbless") != null))) {
          $.no_type = R.copy(c.f.get_skillvars("buff_godbless", "no_type"));
          if (R.bool(c.f.in_array(R.at($.pa, "type"), $.no_type))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("graceBypass",{whose:possessive(R.at($.pa,"nm"),true),skill:"⟪001540⟫"}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("graceBlock",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001540⟫"}))+'</span>'+"<br>");
            return 0;
          }
        }
        if (R.bool(R.eq(R.at($.pd, "artk"), "AA"))) {
          if (R.bool(R.at($.pd, "type"))) {
            if (R.bool((R.cmp(R.at($.pd, "arte"), 100) < 0))) {
              R.child(R.slot($, "pd"), "arte").value = R.copy(c.f.min(100, R.add(R.at($.pd, "arte"), R.at($.pd, "arts"))));
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("shieldBlock",{whose:possessive(R.at($.pd,"nm"),true),shield:"⟪004311⟫",attacker:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
              return 0;
            }
          } else {
            if (R.bool((R.cmp(R.at($.pd, "arte"), 1) > 0))) {
              R.child(R.slot($, "pd"), "arte").value = R.copy(c.f.max(1, (R.num(R.at($.pd, "arte")) - R.num(R.at($.pd, "arts")))));
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("shieldBlock",{whose:possessive(R.at($.pd,"nm"),true),shield:"⟪004311⟫",attacker:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
              return 0;
            }
          }
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("shieldFades",{whose:possessive(R.at($.pd,"nm"),true),shield:"⟪004311⟫"}))+'</span>'+"<br>");
        }
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00039⟧"))))) {
          $.damage = R.copy(c.f["revattr\\attr_extra_89_minibee"](R.slot($, "pa"), R.slot($, "pd"), $.active));
          return $.damage;
        }
        if (R.bool(R.eq(R.at($.pa, "wep"), "⟦i00239⟧"))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("stingAttack",R.at($.pa,"nm"),{weapon:"⟦i00239⟧",target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          $.damage = R.copy((R.bool((R.cmp(R.at($.pd, "def"), 65000) > 0)) ? 1 : 350));
          if (R.bool((R.cmp($.damage, 1) > 0))) {
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("stingHit",{target:target(R.at($.pd,"nm")),number:350}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("stingGuard",{whose:possessive(R.at($.pd,"nm"),false),attacker:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
          if (R.bool(R.eq(c.f.strpos(R.at($.pd, "inf"), "p"), false, true))) {
            R.modify(R.child(R.slot($, "pd"), "inf"), ".", "p");
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("stingPoison",{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          }
          return $.damage;
        }
        if (R.bool(c.f.in_array("R", R.at($.pa, "ex_keys")))) {
          $.maxdmg = R.copy((R.bool((R.cmp(R.at($.pd, "mhp"), R.at($.pa, "wepe")) > 0)) ? R.at($.pa, "wepe") : R.at($.pd, "mhp")));
          $.max_imp_times = R.copy((R.bool(R.eq(R.at($.pa, "weps"), $.nosta)) ? R.at($.pa, "wepe") : R.at($.pa, "weps")));
          $.min_imp_times = R.copy((R.bool(R.eq(R.at($.pa, "weps"), $.nosta)) ? (-R.num(R.at($.pa, "wepe"))) : (-R.num(R.at($.pa, "weps")))));
          if (R.bool((R.bool(c.f.in_array("x", R.at($.pa, "ex_keys"))) || R.bool((R.bool((R.lookup($.pa, "nick") != null)) && R.bool(R.eq(R.at($.pa, "nick"), 113))))))) {
            $.damage = R.copy(c.f.rand(c.f.max(1, c.f.round((R.num($.maxdmg) * R.num(0.1)))), c.f.max(1, c.f.round($.maxdmg))));
          } else {
            $.mindmg = R.copy(c.f.max(1, R.arithmetic((R.num(R.at($.pd, "mhp")) - R.num(R.at($.pd, "hp"))), "/", 2)));
            _loop8: do {
              c.tick();
              $.damage = R.copy(c.f.rand((R.num((-R.num(1))) * R.num($.mindmg)), $.maxdmg));
            } while (R.bool(!R.bool($.damage)));
            if (R.bool((R.cmp(c.f.rand($.min_imp_times, $.max_imp_times), 0) < 0))) {
              _loop9: do {
                c.tick();
                R.child(R.slot($, "pa"), "wep_imp_times").value = R.copy(R.at(c.f.generate_ndnumbers($.min_imp_times, $.max_imp_times), 0));
              } while (R.bool(!R.bool(R.lookup($.pa, "wep_imp_times"))));
            }
          }
          if (R.bool(c.f.title_reward_has($.pa, 50))) {
            if (R.bool((R.cmp($.damage, 0) < 0))) {
              R.child(R.slot($, "pa"), "tr_chaos_heal").value = 1;
            } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "tr_50"))))) {
              R.remove(R.at($.pa, "clbpara"), "tr_50");
              $.damage = R.copy(c.f.min($.maxdmg, (R.num($.damage) * R.num(2))));
              R.modify(R.slot($, "log"), ".", "⟪023030⟫<br>");
            }
          }
          if (R.bool((R.cmp($.damage, 0) > 0))) {
            R.modify(R.slot($,"log"),".",event("randomHarm",{number:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",event("randomHeal",{target:target(R.at($.pd,"nm")),number:'<span class="lime">'+R.str(c.f.abs($.damage))+'</span>'})+"<br>");
          }
          if (R.bool(R.eq($.damage, $.maxdmg))) {
            R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "full_chaosdmg").value = 1;
          }
          return $.damage;
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_base_att", function rule_revattr_get_base_att(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","tooltip"], [0,1]);
      if (_args.length <= 3) $.tooltip = 0;
      try {
        if (R.bool(!R.bool((R.lookup($.pa, "wep_kind") != null)))) {
          c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
        }
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "N"))) {
          if (R.bool(!R.bool((R.lookup($.pa, "wep_skill") != null)))) {
            R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
          }
          R.child(R.slot($, "pa"), "wepe_t").value = R.copy(c.f.round(R.arithmetic((R.num(R.at($.pa, "wep_skill")) * R.num(2)), "/", 3)));
          if (R.bool((R.lookup($.pa, "skill_c13_kungfu") != null))) {
            R.child(R.slot($, "pa"), "wepe_t").value = R.copy(c.f.round(R.at($.pa, "wep_skill")));
          }
        } else if (R.bool((R.bool(R.eq(R.at($.pa, "wep_kind"), "G")) || R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))))) {
          R.child(R.slot($, "pa"), "wepe_t").value = R.copy(R.at($.pa, "wepe"));
        } else if (R.bool((R.lookup($.pa, "is_wpg") != null))) {
          R.child(R.slot($, "pa"), "wepe_t").value = R.copy(c.f.round(R.arithmetic(R.at($.pa, "wepe"), "/", 5)));
          if (R.bool((R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pa, 422)))) && R.bool(c.f.preg_match("/^W[GJ]/", R.at($.pa, "wepk")))))) {
            R.child(R.slot($, "pa"), "wepe_t").value = (R.num(R.at($.pa, "wepe")) * R.num(c.f.elevator_skill_value(422, c.f.substr(R.at($.pa, "wepk"), 0, 2))));
          }
        } else {
          R.child(R.slot($, "pa"), "wepe_t").value = (R.num(R.at($.pa, "wepe")) * R.num(2));
        }
        $.base_att = R.add(R.at($.pa, "att"), R.at($.pa, "wepe_t"));
        if (R.bool($.tooltip)) {
          $.tooltip = ("<span tooltip=\" ⟪023032⟫" + R.str(R.at($.pa, "att")) + "+" + R.str(R.at($.pa, "wepe_t")));
          if (R.bool(!R.bool(!R.bool($.att1)))) {
            R.modify(R.slot($, "tooltip"), ".", ("+" + R.str($.att1)));
          }
          R.modify(R.slot($, "tooltip"), ".", "\r");
        }
        $.base_att = R.copy(c.f["revattr\\get_base_att_modifier"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.base_att, $.tooltip));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "fcg_battle"))))) {
          $.base_att = R.copy(c.f.max(R.at(R.at($.pa, "fcg_battle"), "floor"), c.f.round((R.num($.base_att) * R.num(R.at(R.at($.pa, "fcg_battle"), "att"))))));
        }
        if (R.bool(c.f.function_exists("build_anchor_att_def"))) {
          $.base_att = R.copy(c.f.build_anchor_att_def($.pa, $.base_att));
        }
        if (R.bool(c.f.function_exists("raid_skill_att_bonus"))) {
          $.base_att = R.copy(c.f.raid_skill_att_bonus(R.slot($, "pa"), $.base_att));
        }
        if (R.bool(c.f.function_exists("ruleset_attribute_value_hook"))) {
          $.base_att = R.copy(c.f.ruleset_attribute_value_hook($.pa, "att", $.base_att));
        }
        return (R.bool($.tooltip) ? $.base_att : c.f.erc_base_att($.pa, $.base_att));
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_base_att_modifier", function rule_revattr_get_base_att_modifier(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","base_att","tooltip"], [0,1]);
      if (_args.length <= 4) $.tooltip = 0;
      try {
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
        c.include(c.f.config("combatcfg", $.gamecfg), $, false, false);
        $.base_atk_per = 100;
        $.wth_atk_per = R.copy((R.bool((R.lookup($.weather_attack_modifier, $.weather) != null)) ? R.at($.weather_attack_modifier, $.weather) : 0));
        $.pls_atk_per = R.copy((R.bool((R.lookup($.pls_attack_modifier, R.at($.pa, "pls")) != null)) ? R.at($.pls_attack_modifier, R.at($.pa, "pls")) : 0));
        if (R.bool((R.bool(!R.bool((R.lookup($.pa, "is_counter") != null))) && R.bool($.pose_attack_active)))) {
          $.pose_atk_per = R.copy((R.bool((R.lookup($.pose_attack_modifier, R.at($.pa, "pose")) != null)) ? R.at($.pose_attack_modifier, R.at($.pa, "pose")) : 0));
        } else if (R.bool(!R.bool($.pose_attack_active))) {
          $.pose_atk_per = R.copy((R.bool((R.lookup($.pose_attack_modifier, R.at($.pa, "pose")) != null)) ? R.at($.pose_attack_modifier, R.at($.pa, "pose")) : 0));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))) && R.bool($.tactic_attack_active)))) {
          $.tac_atk_per = R.copy((R.bool((R.lookup($.tactic_attack_modifier, R.at($.pa, "tactic")) != null)) ? R.at($.tactic_attack_modifier, R.at($.pa, "tactic")) : 0));
        } else if (R.bool(!R.bool($.tactic_attack_active))) {
          $.tac_atk_per = R.copy((R.bool((R.lookup($.tactic_attack_modifier, R.at($.pa, "tactic")) != null)) ? R.at($.tactic_attack_modifier, R.at($.pa, "tactic")) : 0));
        }
        R.modify(R.slot($, "base_atk_per"), "+", R.add(R.add(R.add($.wth_atk_per, $.pls_atk_per), $.pose_atk_per), $.tac_atk_per));
        $.base_atk_per = R.copy((R.bool((R.cmp($.base_atk_per, 0) > 0)) ? $.base_atk_per : 1));
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_wrelease", R.at(R.at($.pa, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "npc_wrelease", true), "active"))))))) {
          $.level = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "skillpara", true), "npc_wrelease", true), "level") != null)) ? R.at(R.at(R.at(R.at($.pa, "clbpara"), "skillpara"), "npc_wrelease"), "level") : 2));
          R.modify(R.slot($, "base_att"), "*", $.level);
          if (R.bool(!R.bool($.tooltip))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("releaseAtk",R.at($.pa,"nm"),{level:$.level}))+'</span>'+"<br>");
          }
        }
        $.inf_atk_per = 100;
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "inf"))))) {
          R.alias(R.slot($, "inf_att_p"), R.slot(c.globals, "inf_att_p"));
          const _loop10Source = $.inf_att_p;
          _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
            c.tick();
            $.inf_ky = _loop10Key;
            $.value = R.copy(_loop10Source[_loop10Key]);
            if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.inf_ky), false, true))) {
              R.modify(R.slot($, "inf_atk_per"), "*", $.value);
            }
          }
        }
        $.fireseed_bonus = 0;
        if (R.bool((R.bool(R.eq(R.at($.pa, "club"), 22)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "fireseed"))))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
          $.fireseed_buff = R.copy(c.f.fireseedbuffbonus($.base_att, null, $.pa));
          $.fireseed_bonus = R.copy(R.at($.fireseed_buff, "att"));
          if (R.bool((R.bool(!R.bool($.tooltip)) && R.bool((R.cmp($.fireseed_bonus, 0) > 0))))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("seedAtk",R.at($.pa,"nm"),{bonus:$.fireseed_bonus}))+'</span>'+"<br>");
          }
        }
        $.base_att = R.add(c.f.round((R.num((R.num($.base_att) * R.num(R.arithmetic($.base_atk_per, "/", 100)))) * R.num(R.arithmetic($.inf_atk_per, "/", 100)))), $.fireseed_bonus);
        $.base_att = R.copy(c.f.max(1, $.base_att));
        if (R.bool($.tooltip)) {
          R.modify(R.slot($, "tooltip"), ".", ("⟪023036⟫" + R.str($.wth_atk_per) + "%\r ⟪023037⟫" + R.str($.pls_atk_per) + "%\r ⟪023038⟫" + R.str($.pose_atk_per) + "%\r ⟪023039⟫" + R.str($.tac_atk_per) + "%"));
          if (R.bool((R.cmp($.fireseed_bonus, 0) > 0))) {
            R.modify(R.slot($, "tooltip"), ".", (" \r ⟪023040⟫" + R.str($.fireseed_bonus)));
          }
          if (R.bool(!R.eq($.inf_atk_per, 100))) {
            R.modify(R.slot($, "tooltip"), ".", (" \r ⟪023041⟫" + R.str($.inf_atk_per) + "%"));
          }
          R.modify(R.slot($, "tooltip"), ".", (R.str((R.str("\">") + R.str($.base_att))) + R.str("</span>")));
          return $.tooltip;
        } else {
          return $.base_att;
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_base_def", function rule_revattr_get_base_def(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","tooltip"], [0,1]);
      if (_args.length <= 3) $.tooltip = 0;
      try {
        R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        if (R.bool(!R.bool((R.lookup($.pd, "wep_kind") != null)))) {
          c.f["revattr\\get_wep_kind"](R.slot($, "pd"));
        }
        $.base_def = R.copy(R.at($.pd, "def"));
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_wrelease", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "skillpara", true), "npc_wrelease", true), "active"))))))) {
          $.level = R.copy((R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.pd, "clbpara", true), "skillpara", true), "npc_wrelease", true), "level") != null)) ? R.at(R.at(R.at(R.at($.pd, "clbpara"), "skillpara"), "npc_wrelease"), "level") : 2));
          R.modify(R.slot($, "base_def"), "*", $.level);
          if (R.bool(!R.bool($.tooltip))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("releaseDef",R.at($.pd,"nm"),{level:$.level}))+'</span>'+"<br>");
          }
        }
        $.equip_def = R.add(R.add(R.add(R.at($.pd, "arbe"), R.at($.pd, "arhe")), R.at($.pd, "arae")), R.at($.pd, "arfe"));
        if (R.bool((R.bool((R.lookup($.pa, "ex_keys") != null)) && R.bool(c.f.in_array("N", R.at($.pa, "ex_keys")))))) {
          $.Ndice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.Ndice, R.at($.specialrate, "N")) < 0))) {
            $.equip_def = R.copy(c.f.round(R.arithmetic($.equip_def, "/", 2)));
            R.child(R.slot($, "pa"), "charge_flag").value = 1;
          }
        }
        $.sk_def = 0;
        if (R.bool(!R.bool(c.f.check_skill_unlock("c1_def", $.pd)))) {
          $.def_trans_rate = R.copy(R.at(R.at(R.at($.cskills, "c1_def"), "vars"), "trans"));
          $.def_maxtrans = R.copy(R.at(R.at(R.at($.cskills, "c1_def"), "vars"), "maxtrans"));
          R.modify(R.slot($, "sk_def"), "+", c.f.min($.def_maxtrans, R.arithmetic((R.num($.def_trans_rate) * R.num(R.at($.pd, "wepe"))), "/", 100)));
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c13_parry", $.pd)))) {
          R.modify(R.slot($, "sk_def"), "+", R.at($.pd, "wp"));
        }
        $.total_def = R.add($.base_def, $.equip_def);
        if (R.bool(!R.bool(!R.bool($.def1)))) {
          R.modify(R.slot($, "total_def"), "+", $.def1);
        }
        if (R.bool(!R.bool(!R.bool($.sk_def)))) {
          R.modify(R.slot($, "total_def"), "+", $.sk_def);
        }
        if (R.bool($.tooltip)) {
          $.tooltip = ("<span tooltip=\" ⟪023043⟫" + R.str($.base_def) + "+" + R.str($.equip_def));
          if (R.bool(!R.bool(!R.bool($.def1)))) {
            R.modify(R.slot($, "tooltip"), ".", ("+" + R.str($.def1)));
          }
          if (R.bool(!R.bool(!R.bool($.sk_def)))) {
            R.modify(R.slot($, "tooltip"), ".", ("+" + R.str($.sk_def) + "(⟪023044⟫)"));
          }
          R.modify(R.slot($, "tooltip"), ".", "\r");
        }
        $.total_def = R.copy(c.f["revattr\\get_base_def_modifier"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.total_def, $.tooltip));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "fcg_battle"))))) {
          $.total_def = R.copy(c.f.round((R.num($.total_def) * R.num(R.at(R.at($.pd, "fcg_battle"), "def")))));
        }
        if (R.bool(c.f.function_exists("build_anchor_att_def"))) {
          $.total_def = R.copy(c.f.build_anchor_att_def($.pd, $.total_def));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "fcg_battle", true), "pierce"))))) {
          $.total_def = R.copy(c.f.round((R.num($.total_def) * R.num((R.num(1) - R.num(R.at(R.at($.pa, "fcg_battle"), "pierce")))))));
        }
        if (R.bool(c.f.function_exists("ruleset_attribute_value_hook"))) {
          $.total_def = R.copy(c.f.ruleset_attribute_value_hook($.pd, "def", $.total_def));
        }
        return (R.bool($.tooltip) ? $.total_def : c.f.erc_base_def(R.slot($, "pa"), $.pd, $.total_def));
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_base_def_modifier", function rule_revattr_get_base_def_modifier(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","total_def","tooltip"], [0,1]);
      if (_args.length <= 4) $.tooltip = 0;
      try {
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
        c.include(c.f.config("combatcfg", $.gamecfg), $, false, false);
        $.base_def_per = 100;
        $.wth_def_per = R.copy((R.bool((R.lookup($.weather_defend_modifier, $.weather) != null)) ? R.at($.weather_defend_modifier, $.weather) : 0));
        $.pls_def_per = R.copy((R.bool((R.lookup($.pls_defend_modifier, R.at($.pd, "pls")) != null)) ? R.at($.pls_defend_modifier, R.at($.pd, "pls")) : 0));
        if (R.bool((R.bool(!R.bool((R.lookup($.pa, "is_counter") != null))) && R.bool($.pose_defend_active)))) {
          $.pose_def_per = R.copy((R.bool((R.lookup($.pose_defend_modifier, R.at($.pd, "pose")) != null)) ? R.at($.pose_defend_modifier, R.at($.pd, "pose")) : 0));
        } else if (R.bool(!R.bool($.pose_defend_active))) {
          $.pose_def_per = R.copy((R.bool((R.lookup($.pose_defend_modifier, R.at($.pd, "pose")) != null)) ? R.at($.pose_defend_modifier, R.at($.pd, "pose")) : 0));
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))) && R.bool($.tactic_defend_active)))) {
          $.tac_def_per = R.copy((R.bool((R.lookup($.tactic_defend_modifier, R.at($.pd, "tactic")) != null)) ? R.at($.tactic_defend_modifier, R.at($.pd, "tactic")) : 0));
        } else if (R.bool(!R.bool($.tactic_defend_active))) {
          $.tac_def_per = R.copy((R.bool((R.lookup($.tactic_defend_modifier, R.at($.pd, "tactic")) != null)) ? R.at($.tactic_defend_modifier, R.at($.pd, "tactic")) : 0));
        }
        R.modify(R.slot($, "base_def_per"), "+", R.add(R.add(R.add($.wth_def_per, $.pls_def_per), $.pose_def_per), $.tac_def_per));
        $.base_def_per = R.copy((R.bool((R.cmp($.base_def_per, 0) > 0)) ? $.base_def_per : 1));
        $.inf_def_per = 100;
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "inf"))))) {
          R.alias(R.slot($, "inf_def_p"), R.slot(c.globals, "inf_def_p"));
          const _loop11Source = $.inf_def_p;
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.inf_ky = _loop11Key;
            $.value = R.copy(_loop11Source[_loop11Key]);
            if (R.bool(!R.eq(c.f.strpos(R.at($.pd, "inf"), $.inf_ky), false, true))) {
              R.modify(R.slot($, "inf_def_per"), "*", $.value);
            }
          }
        }
        if (R.bool(!R.bool(c.f.check_skill_unlock("c12_garrison", $.pd)))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c12_garrison", $.pd));
          $.sk_var = R.add(100, c.f.round((R.num(c.f.get_skillvars("c12_garrison", "defgain", $.sk_lvl)) * R.num(c.f["revattr\\calc_garrison_losshpr"](R.slot($, "pa"), R.slot($, "pd"))))));
        }
        $.fireseed_bonus = 0;
        if (R.bool((R.bool(R.eq(R.at($.pd, "club"), 22)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "fireseed"))))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
          $.fireseed_buff = R.copy(c.f.fireseedbuffbonus(null, $.total_def, $.pd));
          $.fireseed_bonus = R.copy(R.at($.fireseed_buff, "def"));
          if (R.bool((R.bool(!R.bool($.tooltip)) && R.bool((R.cmp($.fireseed_bonus, 0) > 0))))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("seedDef",R.at($.pd,"nm"),{bonus:$.fireseed_bonus}))+'</span>'+"<br>");
          }
        }
        $.total_def = R.copy(c.f.round((R.num((R.num($.total_def) * R.num(R.arithmetic($.base_def_per, "/", 100)))) * R.num(R.arithmetic($.inf_def_per, "/", 100)))));
        if (R.bool(($.sk_var != null))) {
          $.total_def = R.copy(c.f.round((R.num($.total_def) * R.num(R.arithmetic($.sk_var, "/", 100)))));
        }
        $.total_def = R.add(c.f.max(0.01, $.total_def), $.fireseed_bonus);
        if (R.bool($.tooltip)) {
          R.modify(R.slot($, "tooltip"), ".", ("⟪023036⟫" + R.str($.wth_def_per) + "% \r ⟪023037⟫" + R.str($.pls_def_per) + "% \r ⟪023038⟫" + R.str($.pose_def_per) + "% \r ⟪023039⟫" + R.str($.tac_def_per) + "%"));
          if (R.bool(!R.eq($.inf_def_per, 100))) {
            R.modify(R.slot($, "tooltip"), ".", (" \r ⟪023041⟫" + R.str($.inf_def_per) + "%"));
          }
          if (R.bool((R.cmp($.fireseed_bonus, 0) > 0))) {
            R.modify(R.slot($, "tooltip"), ".", (" \r ⟪023040⟫" + R.str($.fireseed_bonus)));
          }
          if (R.bool(($.sk_var != null))) {
            R.modify(R.slot($, "tooltip"), ".", (R.str((R.str(" \r ⟪023046⟫") + R.str((R.num($.sk_var) - R.num(100))))) + R.str("%")));
          }
          R.modify(R.slot($, "tooltip"), ".", (R.str((R.str("\">") + R.str($.total_def))) + R.str("</span>")));
          return $.tooltip;
        } else {
          return $.total_def;
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_original_dmg_rev", function rule_revattr_get_original_dmg_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "skill_dmg"), R.slot(c.globals, "skill_dmg"));
        R.alias(R.slot($, "dmg_fluc"), R.slot(c.globals, "dmg_fluc"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.damage = (R.num((R.num(R.arithmetic(R.at($.pa, "base_att"), "/", R.at($.pd, "base_def"))) * R.num(R.at($.pa, "wep_skill")))) * R.num(R.at($.skill_dmg, R.at($.pa, "wep_kind"))));
        $.dfluc = R.copy(R.at($.dmg_fluc, R.at($.pa, "wep_kind")));
        R.modify(R.slot($, "dfluc"), "+", c.f["revattr\\get_clbskill_fluc"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        $.dfluc = R.copy(c.f.rand((-R.num($.dfluc)), $.dfluc));
        if (R.bool((R.bool((R.lookup($.pa, "skill_c2_intuit") != null)) && R.bool((R.cmp($.dfluc, 0) < 0))))) {
          $.dfluc = R.copy(c.f.abs($.dfluc));
        }
        $.dmg_factor = R.arithmetic(R.add(100, $.dfluc), "/", 100);
        $.damage = R.copy(c.f.round(R.arithmetic((R.num((R.num($.damage) * R.num($.dmg_factor))) * R.num(c.f.rand(4, 10))), "/", 10)));
        if (R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pa, 442))))) {
          $.damage = R.copy(c.f.round((R.num((R.num((R.num(R.arithmetic(R.at($.pa, "base_att"), "/", R.at($.pd, "base_def"))) * R.num(R.at($.pa, "wep_skill")))) * R.num(R.at($.skill_dmg, R.at($.pa, "wep_kind"))))) * R.num(c.f.elevator_skill_value(442, "factor")))));
        }
        R.child(R.slot($, "pa"), "original_dmg").value = R.copy($.damage);
        return $.damage;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_original_fix_dmg_rev", function rule_revattr_get_original_fix_dmg_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.damage = 0;
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "J"))) {
          $.adddamage = R.arithmetic(R.at($.pd, "mhp"), "/", 3);
          if (R.bool((R.cmp($.adddamage, 20000) > 0))) {
            $.adddamage = 10000;
          }
          R.modify(R.slot($, "damage"), "+", c.f.round(R.add(R.arithmetic((R.num(R.at($.pa, "wepe")) * R.num(2)), "/", 3), $.adddamage)));
        }
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "F"))) {
          if (R.bool((R.bool((R.lookup($.pa, "sldr_flag") != null)) || R.bool((R.lookup($.pd, "sldr_flag") != null))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019525⟫</span><br>");
          } else {
            R.modify(R.slot($, "damage"), "+", R.at($.pa, "wepe"));
          }
        }
        if (R.bool((R.lookup($.pa, "bskill_c13_wingchun") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c13_wingchun", "phydmgr", c.f.get_skilllvl("c13_wingchun", $.pa)));
          $.sk_dmg = R.copy(c.f.round((R.num(R.at($.pa, "wep_skill")) * R.num(R.arithmetic($.sk_p, "/", 100)))));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeFlurry",R.at($.pa,"nm"),{number:$.sk_dmg}))+'</span>'+"<br>");
          R.modify(R.slot($, "damage"), "+", $.sk_dmg);
        }
        R.modify(R.child(R.slot($, "pa"), "original_dmg"), "+", $.damage);
        return $.damage;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_damage_p_rev", function rule_revattr_get_damage_p_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        $.dmg_p = R.record();
        $.erc_ratio = R.copy(c.f.erc_physical_ratio($.pa, $.pd));
        if (R.bool(!R.eq($.erc_ratio, 1))) {
          R.child(R.slot($, "dmg_p")).value = R.copy($.erc_ratio);
        }
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "F"))) {
          if (R.bool(!R.bool(R.at($.pa, "type")))) {
            $.sp_cost_r = R.copy((R.bool(R.eq(R.at($.pa, "club"), 9)) ? 0.2 : 0.25));
            if (R.bool((R.lookup($.pa, "skill_c9_spirit") != null))) {
              $.sk_lvl = R.copy(c.f.get_skilllvl("c9_spirit", $.pa));
              $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c9_spirit", "spcloss", $.sk_lvl), "/", 100)));
              R.modify(R.slot($, "sp_cost_r"), "*", $.sk_r);
            }
            $.sp_cost_max = (R.num($.sp_cost_r) * R.num(R.at($.pa, "wepe")));
            $.sp_cost = R.copy(c.f.min($.sp_cost_max, (R.num(R.at($.pa, "sp")) - R.num(1))));
            $.log_sp_cost = R.copy(c.f.ceil($.sp_cost));

          } else {
            $.sp_cost = 0;
          }
          $.factor = R.copy((R.bool(R.at($.pa, "type")) ? 0.5 : R.add(0.5, c.f.round(R.arithmetic(R.arithmetic($.sp_cost, "/", $.sp_cost_max), "/", 2), 1))));
          R.child(R.slot($, "dmg_p")).value = R.copy(c.f.round($.factor, 2));
          if (R.bool(($.log_sp_cost != null))) {
            R.modify(R.child(R.slot($, "pa"), "sp"), "-", $.log_sp_cost);
          }
          $.f = R.copy(c.f.round((R.num(100) * R.num($.factor))));
          R.modify(R.slot($,"log"),".",($.log_sp_cost!=null?asActor("spiritCost",R.at($.pa,"nm"),{cost:$.log_sp_cost,power:$.f}):event("spiritPower",{power:$.f}))+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c9_lb") != null))) {
          $.sk_r = R.copy(c.f.get_skillvars("c9_lb", "phydmgr"));
          R.child(R.slot($, "dmg_p")).value = R.copy($.sk_r);
          if (R.bool(R.at($.pa, "type"))) {
            R.modify(R.slot($, "log"), ".", c.f.npc_chat_rev(R.slot($, "pa"), R.slot($, "pd"), "critical"));
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023050⟫</span><br>");
        }
        if (R.bool((R.cmp(R.at($.pa, "hitrate_max_times"), 1) > 0))) {
          $.r_dmg_p = R.dict([2, 2, 3, 2.8]);
          $.p = R.copy((R.bool((R.lookup($.r_dmg_p, R.at($.pa, "hitrate_times")) != null)) ? R.at($.r_dmg_p, R.at($.pa, "hitrate_times")) : R.add(2.8, (R.num((R.num(R.at($.pa, "hitrate_times")) - R.num(3))) * R.num(0.6)))));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          if (R.bool(!R.bool((R.lookup($.pa, "bskill_set_card") != null)))) {
            R.modify(R.slot($,"log"),".",event("combatSeries",{count:R.at($.pa,"hitrate_max_times"),hits:'<span class="yellow">'+R.str(R.at($.pa,"hitrate_times"))+'</span>'}));
          }
        }
        if (R.bool((R.lookup($.pa, "skill_c1_crit") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c1_crit", $.pa));
          $.sk_p = R.add(1, R.arithmetic(c.f.get_skillvars("c1_crit", "attgain", $.sk_lvl), "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.sk_p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeBlow",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))})+'<span class="clan">'+R.str(asActor("strikeStun",R.at($.pd,"nm"),{}))+'</span>')+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c3_potential") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c3_potential", "phydmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikePotential",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "skill_c3_numerous") != null))) {
          $.sk_p = (R.num(c.f.get_skillvars("c3_numerous", "dmgr")) * R.num(c.f.get_skillpara("c3_enchant", "active_t", R.at($.pa, "clbpara"))));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikePummel",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm")),percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_aiming") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c4_aiming", "phydmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeBoost",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001438⟫",percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_roar") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c4_roar", "phydmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeBoost",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001447⟫",percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_sniper") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c4_sniper", "phydmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeBoost",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001456⟫",percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_c10_decons") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c10_decons", "phydmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeBoost",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001666⟫",percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "bskill_tl_pickpocket") != null))) {
          R.child(R.slot($, "dmg_p")).value = 0;
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeReduced",{skill:"⟪001958⟫",whose:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
        }
        if (R.bool((R.bool((R.lookup($.pa, "skill_c13_master") != null)) && R.bool(!R.eq(R.at($.pa, "wep_kind"), "N"))))) {
          $.sk_p = R.copy((R.bool((R.bool(!R.eq(c.objects.position(R.at($.pa, "wep_name"), "fist"), false, true)) && R.bool(R.eq(R.at($.pa, "wep_kind"), "P")))) ? c.f.get_skillvars("c13_master", "phydmgloss_2") : c.f.get_skillvars("c13_master", "phydmgloss")));
          $.p = (R.num(1) - R.num(R.arithmetic($.sk_p, "/", 100)));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeShame",R.at($.pa,"nm"),{percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pa, "weppara", true), "AddDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pa, "weppara"), "AddDamagePercentage"), 0) > 0))))) {
          $.p = R.add(1, R.arithmetic(R.at(R.at($.pa, "weppara"), "AddDamagePercentage"), "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("weaponScale",{whose:possessive(R.at($.pa,"nm"),true),factor:$.p}))+'</span>'+"<br>");
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pa, "artpara", true), "AddDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pa, "artpara"), "AddDamagePercentage"), 0) > 0))))) {
          $.p = R.add(1, R.arithmetic(R.at(R.at($.pa, "artpara"), "AddDamagePercentage"), "/", 100));
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("accessoryScale",{whose:possessive(R.at($.pa,"nm"),true),factor:$.p}))+'</span>'+"<br>");
        }
        if (R.bool(c.f.function_exists("elevator_skill_physical"))) {
          R.child(R.slot($, "dmg_p")).value = R.copy(c.f.elevator_skill_physical($.pa, $.pd));
        }
        return $.dmg_p;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\deal_damage_prepare_events", function rule_revattr_deal_damage_prepare_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "def_kind"), R.slot(c.globals, "def_kind"));
        R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "charge_flag"))))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeThrough",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
        }
        if (R.bool(c.f.in_array("B", R.at($.pd, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = (R.num(100) - R.num(R.at($.specialrate, "B")));
          if (R.bool((R.lookup($.pa, "skill_c6_justice") != null))) {
            R.modify(R.slot($, "obbs"), "*", c.f.get_skillvars("c6_justice", "pdefbkr"));
          }
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            R.child(R.slot($, "pd"), "phy_def_flag").value = 2;
            if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_emp") != null)) || R.bool((R.lookup($.pd, "bskill_c7_emp") != null))))) {
              R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023069⟫</span><br>");
              R.child(R.slot($, "pa"), "bskill_c7_emp").value = 2;
              R.remove($.pd, "phy_def_flag");
            }
          } else {
            R.modify(R.slot($,"log"),".",event("guardFailed",{whose:possessive(R.at($.pd,"nm"),true)})+"<br>");
          }
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.pd, "phy_def_flag") != null))) && R.bool(c.f.in_array("A", R.at($.pd, "ex_keys")))))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = 10;
          if (R.bool((R.lookup($.pa, "skill_c6_justice") != null))) {
            R.modify(R.slot($, "obbs"), "*", c.f.get_skillvars("c6_justice", "pdefbkr"));
          }
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            R.child(R.slot($, "pd"), "phy_def_flag").value = 1;
          } else {
            R.modify(R.slot($,"log"),".",event("guardHalf",{whose:possessive(R.at($.pd,"nm"),true)})+"<br>");
          }
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.pd, "phy_def_flag") != null))) && R.bool(c.f.in_array(R.at($.def_kind, R.at($.pa, "wep_kind")), R.at($.pd, "ex_keys")))))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = 10;
          if (R.bool((R.lookup($.pa, "skill_c6_justice") != null))) {
            R.modify(R.slot($, "obbs"), "*", c.f.get_skillvars("c6_justice", "pdefbkr"));
          }
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            R.child(R.slot($, "pd"), "phy_def_flag").value = R.copy(R.at($.def_kind, R.at($.pa, "wep_kind")));
          } else {
            R.modify(R.slot($,"log"),".",event("guardKind",{whose:possessive(R.at($.pd,"nm"),true),effect:R.str(R.at($.itemspkinfo,R.at($.def_kind,R.at($.pa,"wep_kind"))))})+"<br>");
          }
        }
        if (R.bool(c.f.in_array("n", R.at($.pa, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = (R.num(100) - R.num(R.at($.specialrate, "n")));
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "phy_def_flag"))))) {
              R.child(R.slot($, "pd"), "phy_def_flag").value = 0;
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("pierceArmor",R.at($.pa,"nm"),{victim:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            }
            R.child(R.slot($, "pa"), "pierce_flag").value = 1;
          }
        }
        if (R.bool((R.bool((R.bool((R.lookup($.pa, "bskill_c2_raiding") != null)) && R.bool((R.lookup($.pd, "phy_def_flag") != null)))) && R.bool(!R.eq(R.at($.pd, "phy_def_flag"), 2))))) {
          R.child(R.slot($, "pd"), "phy_def_flag").value = 0;
          R.modify(R.slot($,"log"),".",event("guardBroken",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)})+"<br>");
        }
        if (R.bool((R.bool((R.bool((R.lookup($.pa, "bskill_c4_sniper") != null)) && R.bool(!R.bool((R.lookup($.pa, "pierce_flag") != null))))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "phy_def_flag"))))))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = R.copy(c.f.get_skillvars("c4_sniper", "prfix"));
          if (R.bool((R.cmp($.dice, $.obbs) < 0))) {
            R.child(R.slot($, "pa"), "pierce_flag").value = 1;
            R.child(R.slot($, "pd"), "phy_def_flag").value = 0;
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("pierceArmor",R.at($.pa,"nm"),{victim:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_damage_def_p_rev", function rule_revattr_get_damage_def_p_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.dmg_p = R.record();
        if (R.bool(R.eq(R.at($.pd, "wep_kind"), "J"))) {
          $.p = 1.5;
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("duelSlow",R.at($.pd,"nm"),{}))+'</span>'+"<br>");
        }
        if (R.bool(c.f.in_array("l", R.at($.pd, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(100));
          if (R.bool((R.cmp($.dice, 25) <= 0))) {
            if (R.bool(!R.eq(R.at($.pa, "gd"), R.at($.pd, "gd")))) {
              $.p = 0;
              R.child(R.slot($, "dmg_p")).value = R.copy($.p);
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("strikeConfused",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>');
            } else {
              $.p = 2;
              R.child(R.slot($, "dmg_p")).value = R.copy($.p);
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("strikeAngry",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>');
            }
          }
        }
        if (R.bool(c.f.in_array("g", R.at($.pd, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(100));
          if (R.bool((R.cmp($.dice, 25) <= 0))) {
            if (R.bool(R.eq(R.at($.pa, "gd"), R.at($.pd, "gd")))) {
              $.p = 0;
              R.child(R.slot($, "dmg_p")).value = R.copy($.p);
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("strikeConfused",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>');
            } else {
              $.p = 2;
              R.child(R.slot($, "dmg_p")).value = R.copy($.p);
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(asActor("strikeAngry",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>');
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "phy_def_flag"))))) {
          if (R.bool(R.eq(R.at($.pd, "phy_def_flag"), 2))) {
            $.p = 0;
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("guardAbsorb",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
          } else {
            $.p = 0.5;
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("halveDamage",R.at($.pd,"nm"),{attacker:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
          R.child(R.slot($, "dmg_p")).value = R.copy($.p);
        }
        return $.dmg_p;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_hurt_prepare_events", function rule_revattr_get_hurt_prepare_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "infatt_rev"), R.slot(c.globals, "infatt_rev"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.cmp(R.at($.pa, "inf_times"), 0) > 0))) {
          if (R.bool((R.lookup($.pd, "skill_buff_shield") != null))) {
            return null;
          }
          $.inf_parts = R.copy(R.at($.infatt_rev, R.at($.pa, "wep_kind")));
          $.inf_att = R.record();
          _loop12: for (($.i = 0); R.bool(((R.cmp($.i, R.at($.pa, "inf_times")) < 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            $.aim = R.copy(c.f.rand(0, (R.num(c.f.count($.inf_parts)) - R.num(1))));
            $.inf_aim = R.copy(R.at($.inf_parts, $.aim));
            R.child(R.slot($, "inf_att"), $.inf_aim).value = R.copy((R.bool((R.lookup($.inf_att, $.inf_aim) != null)) ? R.add(R.at($.inf_att, $.inf_aim), 1) : 1));
          }
          if (R.bool(!R.bool(!R.bool($.inf_att)))) {
            R.child(R.slot($, "pd"), "armor_hurt").value = R.dict(["arb", 0, "arh", 0, "ara", 0, "arf", 0]);
            const _loop13Source = $.inf_att;
            _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
              c.tick();
              $.ipt = _loop13Key;
              $.times = R.copy(_loop13Source[_loop13Key]);
              $.which = (R.str("ar") + R.str($.ipt));
              if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pd, (R.str($.which) + R.str("s"))))) || R.bool(R.eq(R.at($.pd, (R.str($.which) + R.str("k"))), "DN")))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str($.which) + R.str("sdmg")))))) && R.bool((R.cmp(R.at($.pd, (R.str($.which) + R.str("s"))), R.at($.pd, (R.str($.which) + R.str("sdmg")))) < 0))))))) {
                R.child(R.child(R.slot($, "pd"), "inf_hurt"), $.ipt).value = 1;
              } else {
                if (R.bool(!R.bool((R.lookup($.pd, (R.str($.which) + R.str("sdmg"))) != null)))) {
                  R.child(R.slot($, "pd"), (R.str($.which) + R.str("sdmg"))).value = 0;
                }
                R.modify(R.child(R.slot($, "pd"), (R.str($.which) + R.str("sdmg"))), "+", $.times);
                R.modify(R.child(R.child(R.slot($, "pd"), "armor_hurt"), $.which), "+", $.times);
              }
            }
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_base_ex_att_array", function rule_revattr_get_base_ex_att_array(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "ex_attack"), R.slot(c.globals, "ex_attack"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
        R.alias(R.slot($, "r_elements_info"), R.slot(c.globals, "r_elements_info"));
        $.ex_keys = R.record();
        const _loop14Source = R.at($.pa, "ex_keys");
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.ex = R.copy(_loop14Source[_loop14Key]);
          if (R.bool(c.f.in_array($.ex, $.ex_attack))) {
            R.child(R.slot($, "ex_keys")).value = R.copy($.ex);
          }
        }
        if (R.bool((R.lookup($.pa, "bskill_c3_enchant") != null))) {
          $.exdmgarr = R.copy(c.f.get_skillvars("c3_enchant", "exdmgarr"));
          $.exarr = R.copy(c.f.get_skillvars("c3_enchant", "exdmgdesc"));
          $.flip_exdmgarr = R.copy(c.f.array_flip($.exdmgarr));
          if (R.bool((R.bool(!R.bool($.ex_keys)) || R.bool(!R.bool(c.f.array_intersect($.ex_keys, $.flip_exdmgarr)))))) {
            R.child(R.slot($, "pa"), "skill_c3_enchant_ex").value = R.copy(c.f.array_rand($.exarr));
            R.child(R.slot($, "ex_keys")).value = R.copy(R.at($.pa, "skill_c3_enchant_ex"));
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("attrEnchant",{trait:'<span class="yellow">'+R.str(R.at($.itemspkinfo,R.at($.pa,"skill_c3_enchant_ex")))+'</span>'}))+'</span>'+"<br>");
          }
          if (R.bool(!R.bool((R.lookup($.pa, "skill_c3_enchant_ex") != null)))) {
            R.child(R.slot($, "pa"), "skill_c3_enchant_ex").value = R.copy(c.f.array_rand($.exarr));
          }
          $.exr_gain = R.copy(c.f.get_skillvars("c3_enchant", "exdmggain"));
          $.exr_gain_max = R.copy(c.f.get_skillvars("c3_enchant", "exdmgmax"));
          $.now_exr = R.copy(c.f.get_skillpara("c3_enchant", R.at($.exdmgarr, R.at($.pa, "skill_c3_enchant_ex")), R.at($.pa, "clbpara")));
          if (R.bool((R.cmp(R.add($.now_exr, $.exr_gain), $.exr_gain_max) < 0))) {
            c.f.set_skillpara("c3_enchant", R.at($.exdmgarr, R.at($.pa, "skill_c3_enchant_ex")), R.add($.now_exr, $.exr_gain), R.child(R.slot($, "pa"), "clbpara"));
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("strikeEnchant",{whose:possessive(R.at($.pa,"nm"),true),element:'<span class="yellow">'+R.str(R.at($.exarr,R.at($.pa,"skill_c3_enchant_ex")))+'</span>',percent:$.exr_gain}))+'</span>'+"<br>");
          }
          c.f.set_skillpara("c3_enchant", "active_t", R.add(c.f.get_skillpara("c3_enchant", "active_t", R.at($.pa, "clbpara")), 1), R.child(R.slot($, "pa"), "clbpara"));
        }
        if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_electric") != null)) && R.bool((R.bool(!R.bool($.ex_keys)) || R.bool(!R.bool(c.f.in_array("e", $.ex_keys)))))))) {
          R.child(R.slot($, "ex_keys")).value = "e";
        }
        if (R.bool((R.lookup($.pa, "skill_c8_infilt") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c8_infilt", $.pa));
          $.sk_keys = R.copy(c.f.get_skillvars("c8_infilt", "exext", $.sk_lvl));
          if (R.bool(!R.bool(!R.bool($.sk_keys)))) {
            _loop15: do {
              c.tick();
              R.child(R.slot($, "ex_keys")).value = "p";
              R.increment(R.slot($, "sk_keys"), -1, true);
            } while (R.bool($.sk_keys));
            R.modify(R.slot($,"log"),".",'<span class="purple">'+R.str(event("strikeMist",{target:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.lookup($.pa, "bskill_c20_lighting") != null))) {
          $.sk = "c20_lighting";
          $.sk_etype = R.copy(c.f.get_skillvars($.sk, "emextype"));
          $.sk_t = R.copy(c.f.get_skillpara($.sk, "active_t", R.at($.pa, "clbpara")));
          c.f.set_skillpara($.sk, "active_t", R.add($.sk_t, 1), R.child(R.slot($, "pa"), "clbpara"));
          $.sk_t = R.copy(c.f.floor(R.arithmetic((R.num(c.f.sqrt(R.add((R.num(8) * R.num($.sk_t)), 1))) - R.num(1)), "/", 2)));
          $.sk_eid = R.copy(c.f.range(0, 5));
          _loop16: for (($.s = 1); R.bool(((R.cmp($.s, $.sk_t) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
            c.tick();
            c.f.shuffle(R.slot($, "sk_eid"));
            $.t = 0;
            $.no_cost = 0;
            _loop17: do {
              c.tick();
              $.sk_cost = (R.num($.s) * R.num(c.f.get_skillvars($.sk, "emcost")));
              $.eid = R.copy(R.at($.sk_eid, $.t));
              if (R.bool((R.cmp($.sk_cost, R.at($.pa, (R.str("element") + R.str($.eid)))) < 0))) {
                R.modify(R.child(R.slot($, "pa"), (R.str("element") + R.str($.eid))), "-", $.sk_cost);
                if (R.bool(R.eq($.eid, 0))) {
                  if (R.bool(!R.bool((R.lookup($.pa, "bskill_c20_lighting_white_dmg") != null)))) {
                    R.child(R.slot($, "pa"), "bskill_c20_lighting_white_dmg").value = 0;
                  }
                  R.modify(R.child(R.slot($, "pa"), "bskill_c20_lighting_white_dmg"), "+", $.sk_cost);
                } else {
                  if (R.bool((R.bool(!R.bool($.light_log)) || R.bool(!R.bool(c.f.in_array(R.at($.r_elements_info, $.eid), $.light_log)))))) {
                    R.child(R.slot($, "light_log")).value = R.copy(R.at($.r_elements_info, $.eid));
                  }
                  R.child(R.slot($, "ex_keys")).value = R.copy(R.at($.sk_etype, $.eid));
                }
                break _loop17;
              }
              R.increment(R.slot($, "t"), 1, true);
              if (R.bool(R.eq($.t, 5))) {
                $.no_cost = 1;
              }
            } while (R.bool((R.cmp($.t, 5) <= 0)));
            if (R.bool($.no_cost)) {
              break _loop16;
            }
          }
          if (R.bool(!R.bool(!R.bool($.light_log)))) {
            R.modify(R.slot($, "log"), ".", (R.str(c.f.implode(event("list"), $.light_log)) + R.str(("<span class='yellow'>⟪023080⟫" + R.str(R.at($.pa, "nm")) + "⟪023081⟫</span><br>"))));
          }
        }
        return $.ex_keys;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\deal_ex_damage_prepare_events", function rule_revattr_deal_ex_damage_prepare_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "ex_attack"), R.slot(c.globals, "ex_attack"));
        R.alias(R.slot($, "ex_def_kind"), R.slot(c.globals, "ex_def_kind"));
        R.alias(R.slot($, "specialrate"), R.slot(c.globals, "specialrate"));
        R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
        if (R.bool(c.f.in_array("b", R.at($.pd, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = (R.num(100) - R.num(R.at($.specialrate, "b")));
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            R.child(R.slot($, "pd"), "ex_def_flag").value = 2;
            if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_emp") != null)) || R.bool((R.lookup($.pd, "bskill_c7_emp") != null))))) {
              R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023082⟫</span><br>");
              R.child(R.slot($, "pa"), "bskill_c7_emp").value = 2;
              R.remove($.pd, "ex_def_flag");
            }
          } else {
            R.modify(R.slot($,"log"),".",event("elementFailed",{whose:possessive(R.at($.pd,"nm"),true)})+"<br>");
          }
        }
        if (R.bool((R.bool(!R.bool((R.lookup($.pd, "ex_def_flag") != null))) && R.bool(c.f.in_array("a", R.at($.pd, "ex_keys")))))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = 10;
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            R.child(R.slot($, "pd"), "ex_def_flag").value = 1;
          } else {
            R.modify(R.slot($, "log"), ".", "⟪019681⟫<br>");
          }
        }
        if (R.bool(!R.bool((R.lookup($.pd, "ex_def_flag") != null)))) {
          const _loop18Source = R.at($.pa, "ex_attack_keys");
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.ex = R.copy(_loop18Source[_loop18Key]);
            if (R.bool(c.f.in_array(R.at($.ex_def_kind, $.ex), R.at($.pd, "ex_keys")))) {
              $.obbs = 10;
              if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
                R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
              }
              if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
                R.child(R.child(R.slot($, "pd"), "ex_def_flag")).value = R.copy($.ex);
              } else {
                R.child(R.slot($, "invaild_ex")).value = R.copy($.ex);
              }
            }
          }
          if (R.bool(($.invaild_ex != null))) {
            $.ivlog = "";
            const _loop19Source = $.invaild_ex;
            _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
              c.tick();
              $.ivex = R.copy(_loop19Source[_loop19Key]);
              if (R.bool(!R.bool(!R.bool($.ivlog)))) {
                R.modify(R.slot($, "ivlog"), ".", (R.str(event("list")) + R.str(R.at($.itemspkinfo, R.at($.ex_def_kind, $.ivex)))));
              } else {
                $.ivlog = R.copy(R.at($.itemspkinfo, R.at($.ex_def_kind, $.ivex)));
              }
            }
            R.modify(R.slot($,"log"),".",event("attrFail",{traits:R.str($.ivlog)})+"<br>");
          }
        }
        if (R.bool(c.f.in_array("y", R.at($.pa, "ex_keys")))) {
          $.dice = R.copy(c.f.diceroll(99));
          $.obbs = (R.num(100) - R.num(R.at($.specialrate, "y")));
          if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
            R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
          }
          if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
            if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "ex_def_flag"))))) {
              R.child(R.slot($, "pd"), "ex_def_flag").value = 0;
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeElementBreak",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
            }
            R.child(R.slot($, "pa"), "ex_pierce_flag").value = 1;
          }
        }
        if (R.bool((R.bool((R.bool((R.lookup($.pa, "bskill_c2_raiding") != null)) && R.bool((R.lookup($.pd, "ex_def_flag") != null)))) && R.bool(!R.eq(R.at($.pd, "ex_def_flag"), 2))))) {
          R.child(R.slot($, "pd"), "ex_def_flag").value = 0;
          R.modify(R.slot($,"log"),".",event("elementPass",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)})+"<br>");
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_original_ex_dmg", function rule_revattr_get_original_ex_dmg(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
        if (R.bool((R.bool((R.lookup($.pd, "ex_def_flag") != null)) && R.bool(R.eq(R.at($.pd, "ex_def_flag"), 2))))) {
          $.total_ex_dmg = R.copy(c.f.count(R.at($.pa, "ex_attack_keys")));
          R.modify(R.slot($,"log"),".",event("elementFullyBlocked",{notice:'<span class="red">'+R.str("⟪019678⟫")+'</span>',amount:'<span class="red">'+R.str($.total_ex_dmg)+'</span>'})); R.modify(R.slot($,"log"),".","<br>");
          return $.total_ex_dmg;
        }
        $.ex_dmg = 0;
        $.ex_inf = 0;
        R.alias(R.slot($, "exdmgname"), R.slot(c.globals, "exdmgname"));
        R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
        R.alias(R.slot($, "ex_def_kind"), R.slot(c.globals, "ex_def_kind"));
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
        R.alias(R.slot($, "ex_good_club"), R.slot(c.globals, "ex_good_club"));
        R.alias(R.slot($, "ex_good_wep"), R.slot(c.globals, "ex_good_wep"));
        const _loop20Source = R.at($.pa, "ex_attack_keys");
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.ex = R.copy(_loop20Source[_loop20Key]);
          R.child(R.slot($, "pa"), "ex_dmgpsh_log").value = "";
          R.child(R.slot($, "pa"), "ex_dmginf_log").value = "";
          R.child(R.slot($, "pa"), "ex_dmgdef_log").value = "";
          $.ex_dmg = R.add(R.add(R.at($.ex_base_dmg, $.ex), R.arithmetic(R.at($.pa, "wepe"), "/", R.at($.ex_wep_dmg, $.ex))), R.arithmetic(R.at($.pa, "wep_skill"), "/", R.at($.ex_skill_dmg, $.ex)));
          if (R.bool((R.bool((R.lookup($.ex_good_wep, $.ex) != null)) && R.bool(R.eq(R.at($.ex_good_wep, $.ex), R.at($.pa, "wep_kind")))))) {
            R.modify(R.slot($, "ex_dmg"), "*", 2);
          }
          $.ex_dmg = R.copy(c.f["revattr\\get_ex_base_dmg_max"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.ex, $.ex_dmg));
          $.ex_dmg = R.copy(c.f.round(R.arithmetic((R.num($.ex_dmg) * R.num(c.f.rand((R.num(100) - R.num(R.at($.ex_dmg_fluc, $.ex))), R.add(100, R.at($.ex_dmg_fluc, $.ex))))), "/", 100)));
          $.ex_dmg = R.copy(c.f["revattr\\get_ex_base_dmg_p"](R.slot($, "pa"), R.slot($, "pd"), $.active, $.ex, $.ex_dmg));
          R.modify(R.slot($, "ex_dmg"), "*", c.f.erc_element_ratio($.pa, $.pd, $.ex));
          if (R.bool((R.lookup($.pd, "skill_buff_shield") != null))) {
            $.shield = R.copy(c.f.get_skillpara("buff_shield", "svar", R.at($.pd, "clbpara")));
            $.ex_shield_dmg_r = R.copy((R.bool(R.eq($.ex, "e")) ? 2 : 1));
            $.ex_shield_dmg = (R.num($.ex_dmg) * R.num($.ex_shield_dmg_r));
            if (R.bool((R.cmp($.ex_shield_dmg, $.shield) >= 0))) {
              $.ex_dmg = R.copy(c.f.max(1, c.f.round(R.arithmetic((R.num($.ex_shield_dmg) - R.num($.shield)), "/", $.ex_shield_dmg_r))));
              R.remove($.pd, "skill_buff_shield");
              c.f.lostclubskill("buff_shield", R.child(R.slot($, "pd"), "clbpara"));
              R.child(R.slot($, "pa"), "ex_breakshield_log").value = 1;
            } else {
              R.modify(R.slot($, "shield"), "-", $.ex_dmg);
              $.ex_dmg = 0;
              c.f.set_skillpara("buff_shield", "svar", $.shield, R.child(R.slot($, "pd"), "clbpara"));
              R.child(R.slot($, "pa"), "ex_shield_log").value = 1;
            }
          }
          if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.pd, "ex_def_flag"))) && R.bool(!R.bool(R.lookup($.pd, "skill_buff_shield"))))) && R.bool((R.lookup($.ex_inf, $.ex) != null)))) && R.bool(R.eq(c.f.strpos(R.at($.pd, "inf"), R.at($.ex_inf, $.ex)), false, true)))) && R.bool(!R.bool(c.f.erc_bone_immune(R.slot($, "pd"))))))) {
            $.dice = R.copy(c.f.diceroll(99));
            $.e_htr = R.add(R.at($.ex_inf_r, $.ex), (R.num(R.at($.pa, "wep_skill")) * R.num(R.at($.ex_skill_inf_r, $.ex))));
            $.e_htr = R.copy(c.f.min($.e_htr, R.at($.ex_max_inf_r, $.ex)));
            if (R.bool((R.bool((R.lookup($.ex_good_club, $.ex) != null)) && R.bool(R.eq(R.at($.ex_good_club, $.ex), R.at($.pd, "club")))))) {
              R.modify(R.slot($, "e_htr"), "+", 20);
            }
            if (R.bool((R.cmp($.dice, $.e_htr) < 0))) {
              R.child(R.slot($, "pa"), "ex_dmginf_log").value = R.copy(R.at($.ex_inf, $.ex));
              R.modify(R.child(R.slot($, "pd"), "inf"), ".", R.at($.pa, "ex_dmginf_log"));
              c.f.addnews($.now, "inf", R.at($.pa, "name"), R.at($.pd, "name"), R.at($.pa, "ex_dmginf_log"));
            }
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_dmgpsh_log"))))) {
            R.modify(R.slot($, "log"), ".", R.at($.pa, "ex_dmgpsh_log"));
          }
          R.modify(R.slot($,"log"),".",event("elementName",{kind:R.at($.exdmgname,$.ex)}));
          if (R.bool($.ex_dmg)) {
            $.ex_dmg = R.copy(c.f.ceil($.ex_dmg));
            if (R.bool((R.bool((R.bool(c.f.in_array($.ex, R.list(["u", "i", "f", "k"]), true)) && R.bool(c.f.title_reward_has($.pd, 72)))) && R.bool((R.cmp((R.lookup(R.lookup($.pd, "clbpara", true), "tr_72", true) ?? 0), 2) < 0))))) {
              R.child(R.child(R.slot($, "pd"), "clbpara"), "tr_72").value = R.add((R.lookup(R.lookup($.pd, "clbpara", true), "tr_72", true) ?? 0), 1);
              R.modify(R.slot($, "ex_dmg"), "-", c.f.min(600, c.f.floor(R.arithmetic($.ex_dmg, "/", 2))));
              R.child(R.slot($, "pd"), "rage").value = R.copy(c.f.min(255, R.add(R.at($.pd, "rage"), 30)));
              R.modify(R.slot($,"log"),".",event("elementTraining",{title:"⟪005654⟫",target:target(R.at($.pd,"nm")),rage:30}));
            }
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_dmgdef_log"))))) {
              R.modify(R.slot($,"log"),".",event("elementReduced",{}));
            }
            R.modify(R.slot($,"log"),".",event("elementDamage",{amount:'<span class="red">'+R.str($.ex_dmg)+'</span>'}));
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_dmginf_log"))))) {
              R.modify(R.slot($,"log"),".",event("elementInflict",{target:target(R.at($.pd,"nm")),status:R.at($.exdmginf,R.at($.pa,"ex_dmginf_log"))}));
            }
            R.modify(R.slot($, "log"), ".", "<br>");
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_breakshield_log"))))) {
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("elementShieldBreak",{target:R.str(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            }
            R.child(R.slot($, "total_ex_dmg")).value = R.copy($.ex_dmg);
          } else {
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_shield_log"))))) {
              R.modify(R.slot($, "log"), ".", "⟪023093⟫");
            }
            R.modify(R.slot($, "log"), ".", "⟪023094⟫<br>");
            if (R.bool(!R.bool(!R.bool(R.lookup($.pa, "ex_shield_log"))))) {
              R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementShieldWeak",{target:R.str(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            }
          }
        }
        return $.total_ex_dmg;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_ex_dmg_p", function rule_revattr_get_ex_dmg_p(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.ex_dmg_p = R.record();
        if (R.bool(c.f.fcg_attuned($.pd, "B"))) {
          R.child(R.slot($, "ex_dmg_p")).value = .8;
        }
        if (R.bool((R.lookup($.pa, "bskill_c4_roar") != null))) {
          $.sk_p = R.copy(c.f.get_skillvars("c4_roar", "exdmgr"));
          $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
          R.child(R.slot($, "ex_dmg_p")).value = R.copy($.p);
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeElement",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001447⟫",percent:$.sk_p}))+'</span>'+"<br>");
        }
        if (R.bool((R.lookup($.pa, "skill_c8_expert") != null))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c8_expert", $.pa));
          $.sk_p = R.copy(c.f.get_skillvars("c8_expert", "exdmgr", $.sk_lvl));
          if (R.bool(!R.bool(!R.bool($.sk_p)))) {
            $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
            R.child(R.slot($, "ex_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.lookup($.pa, "bskill_c8_catalyst") != null))) {
          $.sk_nums = (R.num(R.at($.pa, "bskill_c8_catalyst")) - R.num(1));
          if (R.bool(!R.bool(!R.bool($.sk_nums)))) {
            $.sk_p = (R.num(c.f.get_skillvars("c8_catalyst", "exdmgr")) * R.num($.sk_nums));
            $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
            R.child(R.slot($, "ex_dmg_p")).value = R.copy($.p);
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeElement",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001625⟫",percent:$.sk_p}))+'</span>'+"<br>");
          }
        }
        return $.ex_dmg_p;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_final_dmg_p", function rule_revattr_get_final_dmg_p(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        $.fin_dmg_p = R.record();
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, "binglai_roll")))))) && R.bool(!R.eq(R.at(R.at($.pa, "binglai_roll"), "mult"), 1))))) {
          R.child(R.slot($, "fin_dmg_p")).value = R.copy(R.at(R.at($.pa, "binglai_roll"), "mult"));
        }
        if (R.bool(!R.bool(R.lookup($.pa, "fcg_packet")))) {
          if (R.bool(c.f.fcg_attuned($.pa, "R"))) {
            R.child(R.slot($, "fin_dmg_p")).value = 1.12;
          }
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "fcg_battle", true), "crit"))))))) {
            R.child(R.slot($, "fin_dmg_p")).value = 2;
            R.child(R.slot($, "pa"), "fcg_critical").value = 1;
            c.f.fcg_skill_log($.pa, "⟪023098⟫");
          }
        }
        if (R.bool((R.lookup($.pd, "skill_fireseed1") != null))) {
          $.p = 0.75;
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardSeedScale",{seed:"⟪000120⟫",tier:"I",whose:possessive(R.at($.pd,"nm"),false),percent:75}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.lookup($.pd, "skill_fireseed2") != null))) {
          $.p = 0.5;
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardSeedScale",{seed:"⟪000120⟫",tier:"II",whose:possessive(R.at($.pd,"nm"),false),percent:50}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.lookup($.pd, "skill_fireseed4") != null))) {
          R.child(R.slot($, "pd"), "fireseed4_flag").value = 1;
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardSeedZero",{seed:"⟪000120⟫",tier:"IV",whose:possessive(R.at($.pd,"nm"),false),number:0}))+'</span>'+"<br>");
        } else if (R.bool((R.lookup($.pd, "skill_fireseed3") != null))) {
          R.child(R.slot($, "pd"), "fireseed3_flag").value = 1;
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardSeedOne",{seed:"⟪000120⟫",tier:"III",whose:possessive(R.at($.pd,"nm"),false),number:1}))+'</span>'+"<br>");
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c2_raiding") != null))))) {
          $.sk_p = R.copy(c.f.get_skillvars("c2_raiding", "findmgr"));
          if (R.bool($.sk_p)) {
            $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeFinal",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001348⟫",percent:$.sk_p}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "skill_buff_annihil") != null))))) {
          $.sk_dice = R.copy(c.f.diceroll(99));
          $.sk_obbs = R.copy(c.f.get_skillvars("buff_annihil", "rate"));
          if (R.bool((R.cmp($.sk_dice, $.sk_obbs) < 0))) {
            $.sk_p = R.copy(c.f.get_skillvars("buff_annihil", "findmgr"));
            if (R.bool($.sk_p)) {
              $.p = R.arithmetic($.sk_p, "/", 100);
              R.child(R.slot($, "pa"), "fcg_critical").value = 1;
              R.modify(R.slot($,"log"),".",'<span class="red">'+R.str("⟪023103⟫")+'</span>'+" "+'<span class="lime">'+R.str(event("strikeFinal",{skill:"⟪001355⟫",whose:possessive(R.at($.pa,"nm"),false),percent:$.sk_p}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
          }
        }
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "skill_c4_break") != null)))) && R.bool(!R.bool(!R.bool(R.lookup($.pd, "inf_hurt"))))))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c4_break", $.pa));
          $.sk_p = R.copy(c.f.get_skillvars("c4_break", "infdmgr", $.sk_lvl));
          $.inf_p = R.copy(c.f.count(R.at($.pd, "inf_hurt")));
          R.modify(R.slot($, "sk_p"), "*", $.inf_p);
          if (R.bool($.sk_p)) {
            $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeFinal",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001433⟫",percent:$.sk_p}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c9_heartfire") != null))))) {
          $.sk_p = R.copy(c.f.get_skillvars("c9_heartfire", "findmgr"));
          if (R.bool($.sk_p)) {
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(asActor("strikeFocus",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.sk_p);
          }
        }
        if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "skill_c12_enmity") != null))))) {
          $.sk_lvl = R.copy(c.f.get_skilllvl("c12_enmity", $.pa));
          $.sk_p = R.copy(c.f.round((R.num(c.f.get_skillvars("c12_enmity", "findmgr", $.sk_lvl)) * R.num(c.f["revattr\\calc_enmity_losshpr"](R.slot($, "pa"), R.slot($, "pd"))))));
          if (R.bool((R.cmp($.sk_p, 5) > 0))) {
            $.p = R.add(1, R.arithmetic($.sk_p, "/", 100));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeFinal",{whose:possessive(R.at($.pa,"nm"),false),skill:"⟪001710⟫",percent:$.sk_p}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 89)) && R.bool((R.bool(R.eq(R.at($.pd, "name"), "⟦n00038⟧")) || R.bool(R.eq(R.at($.pd, "name"), "⟦n00099⟧"))))))) {
          $.p = R.copy(c.f["revattr\\attr_extra_89_bookworm"](R.slot($, "pa"), R.slot($, "pd"), $.active, "defend"));
          if (R.bool((R.cmp($.p, 0) > 0))) {
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.lookup($.pa, "skill_c19_purity") != null))) {
          $.sk = "c19_purity";
          $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.pa));
          $.sk_p = R.copy(c.f.get_skillvars($.sk, "findmgr", $.sk_lvl));
          if (R.bool($.sk_p)) {
            $.p = (R.num(1) - R.num(R.arithmetic($.sk_p, "/", 100)));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeWeaken",{skill:"⟪001796⟫",whose:possessive(R.at($.pa,"nm"),false),percent:$.sk_p}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.lookup($.pd, "skill_c19_purity") != null))) {
          $.sk = "c19_purity";
          $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.pd));
          $.sk_p = R.copy(c.f.get_skillvars($.sk, "findmgdefr", $.sk_lvl));
          if (R.bool($.sk_p)) {
            $.p = (R.num(1) - R.num(R.arithmetic($.sk_p, "/", 100)));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("strikeWeaken",{skill:"⟪001796⟫",whose:possessive(R.at($.pa,"nm"),false),percent:$.sk_p}))+'</span>'+"<br>");
            R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
          }
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arbpara", true), "DecreaseDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arbpara"), "DecreaseDamagePercentage"), 0) > 0))))) {
          $.p = (R.num(1) - R.num(R.arithmetic(R.at(R.at($.pd, "arbpara"), "DecreaseDamagePercentage"), "/", 100)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorReduce",{slot:event("armorBody",{}),whose:possessive(R.at($.pa,"nm"),false),percent:R.str(R.at(R.at($.pd,"arbpara"),"DecreaseDamagePercentage"))}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arhpara", true), "DecreaseDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arhpara"), "DecreaseDamagePercentage"), 0) > 0))))) {
          $.p = (R.num(1) - R.num(R.arithmetic(R.at(R.at($.pd, "arhpara"), "DecreaseDamagePercentage"), "/", 100)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorReduce",{slot:event("armorHead",{}),whose:possessive(R.at($.pa,"nm"),false),percent:R.str(R.at(R.at($.pd,"arhpara"),"DecreaseDamagePercentage"))}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arapara", true), "DecreaseDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arapara"), "DecreaseDamagePercentage"), 0) > 0))))) {
          $.p = (R.num(1) - R.num(R.arithmetic(R.at(R.at($.pd, "arapara"), "DecreaseDamagePercentage"), "/", 100)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorReduce",{slot:event("armorArm",{}),whose:possessive(R.at($.pa,"nm"),false),percent:R.str(R.at(R.at($.pd,"arapara"),"DecreaseDamagePercentage"))}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arfpara", true), "DecreaseDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arfpara"), "DecreaseDamagePercentage"), 0) > 0))))) {
          $.p = (R.num(1) - R.num(R.arithmetic(R.at(R.at($.pd, "arfpara"), "DecreaseDamagePercentage"), "/", 100)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorReduce",{slot:event("armorFeet",{}),whose:possessive(R.at($.pa,"nm"),false),percent:R.str(R.at(R.at($.pd,"arfpara"),"DecreaseDamagePercentage"))}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        if (R.bool((R.bool((R.lookup(R.lookup($.pd, "artpara", true), "DecreaseDamagePercentage") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "artpara"), "DecreaseDamagePercentage"), 0) > 0))))) {
          $.p = (R.num(1) - R.num(R.arithmetic(R.at(R.at($.pd, "artpara"), "DecreaseDamagePercentage"), "/", 100)));
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorReduce",{slot:event("armorCharm",{}),whose:possessive(R.at($.pa,"nm"),false),percent:R.str(R.at(R.at($.pd,"artpara"),"DecreaseDamagePercentage"))}))+'</span>'+"<br>");
          R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
        }
        return $.fin_dmg_p;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_final_dmg_fix", function rule_revattr_get_final_dmg_fix(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","fin_dmg","pure"], [0,1]);
      if (_args.length <= 4) $.pure = false;
      try {
        let _jump = null;
        _flow: while (true) {
          c.tick();
          if (!_jump) {
            R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
            R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
            R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
            if (R.bool(c.f.function_exists("ruleset_final_damage_fix_hook"))) {
              $.ruleset_final_damage = R.copy(c.f.ruleset_final_damage_fix_hook(R.slot($, "pa"), R.slot($, "pd"), $.active, $.fin_dmg));
              if (R.bool(!R.eq($.ruleset_final_damage, null, true))) {
                return $.ruleset_final_damage;
              }
            }
            if (R.bool((R.lookup($.pd, "fireseed4_flag") != null))) {
              $.fin_dmg = 0;
              return $.fin_dmg;
            }
            if (R.bool((R.lookup($.pd, "fireseed3_flag") != null))) {
              $.fin_dmg = 1;
              return $.fin_dmg;
            }
            if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_perfectspy", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool((R.cmp(R.at($.pd, "hp"), 200) > 0)))) && R.bool((R.cmp((R.num(R.at($.pd, "hp")) - R.num($.fin_dmg)), 200) < 0))))) {
              $.fin_dmg = (R.num(R.at($.pd, "hp")) - R.num(200));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardSurvive",R.at($.pd,"nm"),{}))+'</span>'+"<br>");
              return $.fin_dmg;
            }
            if (R.bool((R.bool((R.bool((R.lookup($.pd, "skill_tl_2ndchance") != null)) && R.bool((R.cmp($.fin_dmg, R.at($.pd, "hp")) > 0)))) && R.bool((R.cmp(R.at($.pd, "hp"), 1) > 0))))) {
              $.fin_dmg = (R.num(R.at($.pd, "hp")) - R.num(1));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardLast",{skill:"⟪001234⟫",target:target(R.at($.pd,"nm")),hp:1}))+'</span>'+"<br>");
              return $.fin_dmg;
            }
            if (R.bool((R.bool((R.bool((R.lookup($.pd, "skill_tl_oncemore") != null)) && R.bool(R.eq(R.at($.pd, "hp"), 1)))) && R.bool(!R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "tl_oncemore_used") != null)))))) {
              R.child(R.child(R.slot($, "pd"), "clbpara"), "tl_oncemore_used").value = 1;
              $.fin_dmg = 0;
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardMiracle",{skill:"⟪001236⟫",target:target(R.at($.pd,"nm")),hp:1}))+'</span>'+"<br>");
              return $.fin_dmg;
            }
            if (R.bool((R.bool((R.lookup($.pa, "askill_c19_dispel") != null)) && R.bool((R.cmp($.fin_dmg, R.at($.pd, "hp")) >= 0))))) {
              $.fin_dmg = (R.num(R.at($.pd, "hp")) - R.num(1));
              R.child(R.slot($, "pa"), "askill_c19_dispel").value = 2;
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeHold",R.at($.pa,"nm"),{}))+'</span>'+"<br>");
              return $.fin_dmg;
            }
            if (R.bool($.pure)) {
              _jump = "c24_survival"; continue _flow;
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c1_bjack") != null))))) {
              if (R.bool((R.cmp(R.at($.pd, "sp"), R.at($.pd, "msp")) < 0))) {
                $.sk_dmg = (R.num(R.at($.pd, "msp")) - R.num(R.at($.pd, "sp")));
                R.modify(R.slot($,"log"),".",asActor("strikeBlackjack",R.at($.pd,"nm"),{skill:"⟪001321⟫",number:'<span class="yellow">'+R.str($.sk_dmg)+'</span>'})+"<br>");
                R.modify(R.slot($, "fin_dmg"), "+", $.sk_dmg);
              } else {
                R.modify(R.slot($,"log"),".",event("blackjackNone",{skill:"⟪001321⟫"})+"<br>");
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c2_butcher") != null))))) {
              $.sk_dmg = R.add(c.f.get_skillvars("c2_butcher", "fixdmg"), R.at($.pa, "lvl"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("carveDamage",{skill:"⟪001332⟫",number:$.sk_dmg}))+'</span>'+"<br>");
              R.modify(R.slot($, "fin_dmg"), "+", $.sk_dmg);
            }
            if (R.bool((R.lookup($.pd, "askill_c3_offset") != null))) {
              $.dice = R.copy(c.f.diceroll(99));
              $.obbs = R.copy(c.f.min(R.add(c.f.get_skillvars("c3_offset", "minchance"), (R.num(R.at($.pd, "wc")) * R.num(c.f.get_skillvars("c3_offset", "chancegainr")))), c.f.get_skillvars("c3_offset", "maxchance")));
              if (R.bool((R.cmp($.dice, $.obbs) < 0))) {
                $.offset_dmg = R.copy(c.f.min(c.f.round((R.num(c.f.sqrt(R.at($.pd, "wepe"))) * R.num(c.f.get_skillvars("c3_offset", "wepeffectr")))), c.f.get_skillvars("c3_offset", "maxeffect")));
                $.offset_dmg = R.copy(c.f.min($.fin_dmg, $.offset_dmg));
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardThrow",R.at($.pd,"nm"),{weapon:R.at($.pd,"wep"),number:'<span class="red">'+R.str($.offset_dmg)+'</span>'}))+'</span>'+"<br>");
                if (R.bool(!R.bool(!R.bool(c.f.get_skillvars("c3_offset", "wepsloss"))))) {
                  $.weploss = R.copy(c.f.round((R.num(R.at($.pd, "wepe")) * R.num(R.arithmetic(c.f.get_skillvars("c3_offset", "wepsloss"), "/", 100)))));
                  c.f.weapon_loss(R.slot($, "pd"), $.weploss, 1);
                }
                R.modify(R.slot($, "fin_dmg"), "-", $.offset_dmg);
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c21_blaster") != null))))) {
              $.dmgrate = R.copy(c.f.get_skillvars("c21_blaster", "dmgrate"));
              $.esum = 0;
              $.ssum = 0;
              $.sk_tot = "";
              if (R.bool(!R.bool(($.data != null)))) {
                R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
                R.alias(R.slot($, "data"), R.slot($, "pdata"));
              }
              R.extract($, $.data, c.constant("EXTR_REFS"));
              R.modify(R.slot($,"log"),".",asActor("strikeFragments",R.at($.pa,"nm"),{})+"<br>");
              const _loop21Source = R.list([1, 2, 3, 4, 5, 6]);
              _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
                c.tick();
                $.item_position = R.copy(_loop21Source[_loop21Key]);
                if (R.bool(R.eq(c.f.mb_strpos($[R.str((R.str("itmk") + R.str($.item_position)))], "🥚"), 0, true))) {
                  R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.item_position)))));
                  R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.item_position)))));
                  R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.item_position)))));
                  R.modify(R.slot($, "esum"), "+", $.itme);
                  if (R.bool(R.eq($.itms, "∞", true))) {
                    R.modify(R.slot($, "ssum"), "+", 120);
                  } else {
                    R.modify(R.slot($, "ssum"), "+", R.int($.itms));
                  }
                  R.modify(R.slot($, "sk_tot"), ".", $.itmsk);
                  c.f.destory_single_item(R.slot($, "pdata"), $.item_position);
                }
              }
              R.alias(R.slot($, "ex_inf"), R.slot(c.globals, "ex_inf"));
              R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
              $.ex_inf_arr = "";
              _loop22: for (($.i = 0); R.bool(((R.cmp($.i, c.f.mb_strlen($.sk_tot)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
                c.tick();
                if (R.bool((R.bool((R.lookup($.ex_inf, R.at($.sk_tot, $.i)) != null)) && R.bool(R.eq(c.f.mb_strpos($.ex_inf_arr, R.at($.ex_inf, R.at($.sk_tot, $.i))), false, true))))) {
                  R.modify(R.slot($, "ex_inf_arr"), ".", R.at($.ex_inf, R.at($.sk_tot, $.i)));
                  c.f["revattr\\get_inf_rev"](R.slot($, "pa"), R.at($.ex_inf, R.at($.sk_tot, $.i)));
                  c.f["revattr\\get_inf_rev"](R.slot($, "pd"), R.at($.ex_inf, R.at($.sk_tot, $.i)));
                  R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("fragmentsBoth",{effect:R.str(R.at($.exdmginf,R.at($.ex_inf,R.at($.sk_tot,$.i))))}))+'</span>'+"<br>");
                }
              }
              if (R.bool((R.cmp($.ssum, 100) < 0))) {
                $.s_factor = 0.2;
              } else if (R.bool((R.cmp($.ssum, 500) < 0))) {
                $.s_factor = 0.3;
              } else if (R.bool((R.cmp($.ssum, 2500) < 0))) {
                $.s_factor = 0.4;
              } else if (R.bool((R.cmp($.ssum, 10000) < 0))) {
                $.s_factor = 0.6;
              } else if (R.bool((R.cmp($.ssum, 30000) < 0))) {
                $.s_factor = 1.0;
              } else {
                $.s_factor = 2.0;
              }
              if (R.bool(R.eq($.esum, 0))) {
                $.blaster_dmg = 1;
              } else {
                $.blaster_dmg = R.int(R.arithmetic($.esum, "/", $.s_factor));
              }
              R.modify(R.child(R.slot($, "pa"), "hp"), "-", $.blaster_dmg);
              if (R.bool((R.cmp(R.at($.pa, "hp"), 0) <= 0))) {
                R.child(R.slot($, "pa"), "hp").value = 0;
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
                c.f.death("club21_blaster");
              }
              $.hurt_times = R.copy(c.f.min(c.f.floor(R.arithmetic($.blaster_dmg, "/", $.dmgrate)), 4));
              $.hurts = R.list(["b", "h", "a", "f"]);
              $.rand_hurt_key = R.copy(c.f.array_rand($.hurts, $.hurt_times));
              if (R.bool(R.eq($.hurt_times, 1))) {
                c.f["revattr\\get_inf_rev"](R.slot($, "pd"), R.at($.hurts, $.rand_hurt_key));
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("fragmentsTarget",{target:target(R.at($.pd,"nm")),effect:R.str(R.at($.exdmginf,R.at($.hurts,$.rand_hurt_key)))}))+'</span>'+"<br>");
              } else {
                const _loop23Source = $.rand_hurt_key;
                _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
                  c.tick();
                  $.key = R.copy(_loop23Source[_loop23Key]);
                  c.f["revattr\\get_inf_rev"](R.slot($, "pd"), R.at($.hurts, $.key));
                  R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("fragmentsTarget",{target:target(R.at($.pd,"nm")),effect:R.str(R.at($.exdmginf,R.at($.hurts,$.key)))}))+'</span>'+"<br>");
                }
              }
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("fragmentsDamage",{number:'<span class="red">'+R.str($.blaster_dmg)+'</span>'}))+'</span>'+"<br>");
              R.modify(R.slot($, "fin_dmg"), "+", $.blaster_dmg);
            }
            if (R.bool((R.bool(c.f.in_array("h", R.at($.pd, "ex_keys"))) && R.bool((R.cmp($.fin_dmg, 1950) >= 0))))) {
              $.dice = R.copy(c.f.diceroll(99));
              $.obbs = 10;
              if (R.bool((R.lookup($.pa, "skill_buff_assassin") != null))) {
                R.modify(R.slot($, "obbs"), "+", c.f.get_skillvars("buff_assassin", "pdefbkr"));
              }
              if (R.bool((R.cmp($.dice, $.obbs) > 0))) {
                if (R.bool((R.bool((R.lookup($.pa, "ex_pierce_flag") != null)) && R.bool((R.lookup($.pa, "pierce_flag") != null))))) {
                  R.modify(R.slot($,"log"),".",'<span class="gold">'+R.str(event("strikeCap",{whose:possessive(R.at($.pa,"nm"),true),enemy:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
                } else {
                  if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_emp") != null)) || R.bool((R.lookup($.pd, "bskill_c7_emp") != null))))) {
                    R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023134⟫</span><br>");
                    R.child(R.slot($, "pa"), "bskill_c7_emp").value = 2;
                  } else {
                    $.fin_dmg = R.add(1950, $.dice);
                    R.modify(R.slot($,"log"),".",event("guardCap",{whose:possessive(R.at($.pd,"nm"),true)})+"<br>");
                  }
                }
              } else {
                R.modify(R.slot($,"log"),".",event("guardCapFail",{whose:possessive(R.at($.pd,"nm"),true)})+"<br>");
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c19_redeem") != null))))) {
              if (R.bool((R.cmp(R.at($.pd, "rp"), R.at($.pa, "rp")) > 0))) {
                $.rp_dmg = (R.num(R.at($.pd, "rp")) - R.num(R.at($.pa, "rp")));
                R.modify(R.slot($, "fin_dmg"), "+", $.rp_dmg);
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("redeemHit",{skill:"⟪001812⟫",target:target(R.at($.pd,"nm")),number:'<span class="red">'+R.str($.rp_dmg)+'</span>'}))+'</span>'+"<br>");
              } else {
                $.min_rp = R.copy(c.f.get_skillvars("c19_redeem", "rpmin"));
                $.move_rp = R.copy(c.f.max($.min_rp, R.at($.pd, "rp")));
                R.modify(R.child(R.slot($, "pd"), "rp"), "+", $.move_rp);
                R.modify(R.child(R.slot($, "pa"), "rp"), "-", $.move_rp);
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("redeemMove",R.at($.pa,"nm"),{skill:"⟪001812⟫",target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c12_rage") != null))))) {
              $.sk_dmg = R.copy(c.f.round((R.num(R.at($.pa, "mhp")) * R.num(0.25))));
              R.modify(R.child(R.slot($, "pa"), "hp"), "-", $.sk_dmg);
              $.sk_vars = (R.num(c.f.get_skillvars("c12_enmity", "findmgr", c.f.get_skilllvl("c12_enmity", $.pa))) * R.num(c.f["revattr\\calc_enmity_losshpr"](R.slot($, "pa"), R.slot($, "pd"))));
              if (R.bool((R.cmp($.sk_vars, 1) > 0))) {
                $.sk_dmg = R.copy(c.f.round((R.num($.sk_dmg) * R.num(R.add(1, R.arithmetic($.sk_vars, "/", 100))))));
              }
              if (R.bool((R.cmp($.sk_dmg, 0) > 0))) {
                R.modify(R.slot($, "fin_dmg"), "+", $.sk_dmg);
                R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeBurn",R.at($.pa,"nm"),{number:'<span class="red">'+R.str($.sk_dmg)+'</span>'}))+'</span>'+"<br>");
              }
            }
            if (R.bool((R.bool(!R.bool(R.lookup($.pa, "fcg_packet"))) && R.bool((R.lookup($.pa, "bskill_c20_lighting_white_dmg") != null))))) {
              R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
              R.modify(R.slot($, "fin_dmg"), "+", R.at($.pa, "bskill_c20_lighting_white_dmg"));
              R.modify(R.slot($,"log"),".",'<span class="mtgcolorless">'+R.str(event("strikeWhite",{element:R.str(R.at($.elements_info,0)),whose:possessive(R.at($.pa,"nm"),false),number:R.at($.pa,"bskill_c20_lighting_white_dmg")}))+'</span>'+"<br>");
              R.remove($.pa, "bskill_c20_lighting_white_dmg");
            }
            if (R.bool((R.lookup($.pd, "skill_buff_shield") != null))) {
              $.sk_var = R.copy(c.f.get_skillpara("buff_shield", "svar", R.at($.pd, "clbpara")));
              $.fin_dmg = R.copy(c.f.max(0, (R.num($.fin_dmg) - R.num($.sk_var))));
              R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("guardShield",{skill:"⟪001184⟫",whose:possessive(R.at($.pd,"nm"),false),number:$.sk_var}))+'</span>'+"<br>");
            }
            if (R.bool((R.lookup($.pd, "skill_c13_parry") != null))) {
              $.sk_dice = R.copy(c.f.diceroll(99));
              $.sk_obbs = R.copy(c.f.get_skillvars("c13_parry", "parryr"));
              if (R.bool((R.lookup($.pd, "skill_buff_duel") != null))) {
                R.modify(R.slot($, "sk_obbs"), "+", c.f.get_skillvars("buff_duel", "rapidr"));
              }
              if (R.bool((R.cmp($.sk_dice, $.sk_obbs) <= 0))) {
                $.sk_var = R.copy(c.f.min(R.at($.pd, "wep_skill"), c.f.get_skillvars("c13_parry", "maxparry")));
                if (R.bool($.sk_var)) {
                  $.sk_var = R.copy(c.f.min($.fin_dmg, $.sk_var));
                  R.modify(R.slot($, "fin_dmg"), "-", $.sk_var);
                  R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardDeflect",R.at($.pd,"nm"),{number:$.sk_var}))+'</span>'+"<br>");
                }
              }
            }
            if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "zombieid"))))) {
              $.mate_list = R.copy(R.at(R.at($.pd, "clbpara"), "zombieid"));
              c.f.shuffle(R.slot($, "mate_list"));
              const _loop24Source = $.mate_list;
              _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
                c.tick();
                $.mid = R.copy(_loop24Source[_loop24Key]);
                $.mdata = R.copy(c.f.fetch_playerdata_by_pid($.mid));
                if (!canAssist($.pd,$.mdata) || R.int($.mdata.hp)<10) {
                  continue _loop24;
                }
                $.max_cover_dmg = R.copy(c.f.min($.fin_dmg, c.f.round(R.arithmetic(R.at($.mdata, "hp"), "/", 2))));
                if (R.bool($.max_cover_dmg)) {
                  R.modify(R.child(R.slot($, "mdata"), "hp"), "-", $.max_cover_dmg);
                  c.f.player_save($.mdata);
                  R.modify(R.slot($, "fin_dmg"), "-", $.max_cover_dmg);
                  R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("guardMerc",{merc:R.at($.mdata,"name"),target:target(R.at($.pd,"nm")),number:$.max_cover_dmg}))+'</span>'+"<br>");
                  break _loop24;
                }
              }
            }
          }
          if (_jump === "c24_survival") _jump = null;
          if (!_jump) {
            if (R.bool((R.bool((R.cmp($.fin_dmg, R.at($.pd, "hp")) >= 0)) && R.bool((R.lookup($.pd, "askill_c20_sparkle") != null))))) {
              $.sk = "c20_sparkle";
              R.remove($.pa, "askill_c20_sparkle");
              $.plslist = R.copy(c.f.erc_teleport_places($.pd));
              $.sp_pls = R.copy(R.at($.plslist, c.f.array_rand($.plslist)));
              c.f.set_skillpara($.sk, "active", 0, R.child(R.slot($, "pd"), "clbpara"));
              c.f.set_skillpara($.sk, "active_t", 1, R.child(R.slot($, "pd"), "clbpara"));
              R.child(R.slot($, "pd"), "pls").value = R.copy($.sp_pls);
              R.child(R.slot($, "pd"), "tp_by_sparkle").value = R.copy($.sp_pls);
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("guardSpark",R.at($.pd,"nm"),{}))+'</span>'+"<br>");
              if (R.bool(!R.bool(R.at($.pa, "type")))) {
                R.modify(R.child(R.slot($,"pa"),"log_save"),".",event("attrSpark",{actor:R.at($.pd,"name")}));
              }
              c.f.addnews($.now, "sparklerevival", R.at($.pd, "name"), R.at($.pa, "name"), c.f.erc_place_name($.pd, $.sp_pls));
              return 0;
            }
            if (R.bool($.pure)) {
              return c.f.max(0, $.fin_dmg);
            }
            if (R.bool((R.bool((R.bool((R.lookup($.pa, "skill_c4_headshot") != null)) && R.bool((R.cmp($.fin_dmg, (R.num(R.at($.pd, "hp")) * R.num(0.85))) > 0)))) && R.bool((R.cmp($.fin_dmg, R.at($.pd, "hp")) < 0))))) {
              $.fin_dmg = R.copy(R.at($.pd, "hp"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("strikeHead",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm"))}))+'</span>'+"<br>");
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pa, "weppara", true), "AddDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pa, "weppara"), "AddDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "+", R.at(R.at($.pa, "weppara"), "AddDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("weaponFlat",{whose:possessive(R.at($.pa,"nm"),true),number:R.at(R.at($.pa,"weppara"),"AddDamageRaw")}))+'</span>'+"<br>");
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pa, "artpara", true), "AddDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pa, "artpara"), "AddDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "+", R.at(R.at($.pa, "artpara"), "AddDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("accessoryFlat",{whose:possessive(R.at($.pa,"nm"),true),number:R.at(R.at($.pa,"artpara"),"AddDamageRaw")}))+'</span>'+"<br>");
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arbpara", true), "DecreaseDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arbpara"), "DecreaseDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "-", R.at(R.at($.pd, "arbpara"), "DecreaseDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorFlat",{slot:event("armorBody",{}),whose:possessive(R.at($.pa,"nm"),false),amount:R.str(R.at(R.at($.pd,"arbpara"),"DecreaseDamageRaw"))}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arhpara", true), "DecreaseDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arhpara"), "DecreaseDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "-", R.at(R.at($.pd, "arhpara"), "DecreaseDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorFlat",{slot:event("armorHead",{}),whose:possessive(R.at($.pa,"nm"),false),amount:R.str(R.at(R.at($.pd,"arhpara"),"DecreaseDamageRaw"))}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arapara", true), "DecreaseDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arapara"), "DecreaseDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "-", R.at(R.at($.pd, "arapara"), "DecreaseDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorFlat",{slot:event("armorArm",{}),whose:possessive(R.at($.pa,"nm"),false),amount:R.str(R.at(R.at($.pd,"arapara"),"DecreaseDamageRaw"))}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pd, "arfpara", true), "DecreaseDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "arfpara"), "DecreaseDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "-", R.at(R.at($.pd, "arfpara"), "DecreaseDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorFlat",{slot:event("armorFeet",{}),whose:possessive(R.at($.pa,"nm"),false),amount:R.str(R.at(R.at($.pd,"arfpara"),"DecreaseDamageRaw"))}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
            if (R.bool((R.bool((R.lookup(R.lookup($.pd, "artpara", true), "DecreaseDamageRaw") != null)) && R.bool((R.cmp(R.at(R.at($.pd, "artpara"), "DecreaseDamageRaw"), 0) > 0))))) {
              R.modify(R.slot($, "fin_dmg"), "-", R.at(R.at($.pd, "artpara"), "DecreaseDamageRaw"));
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("armorFlat",{slot:event("armorCharm",{}),whose:possessive(R.at($.pa,"nm"),false),amount:R.str(R.at(R.at($.pd,"artpara"),"DecreaseDamageRaw"))}))+'</span>'+"<br>");
              R.child(R.slot($, "fin_dmg_p")).value = R.copy($.p);
            }
            if (R.bool(c.f.function_exists("elevator_final_damage"))) {
              $.fin_dmg = R.copy(c.f.elevator_final_damage(R.slot($, "pa"), R.slot($, "pd"), $.fin_dmg));
            }
            return $.fin_dmg;
          }
          if (_jump) throw Error("Missing target "+_jump);
          break;
        }
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attack_finish_events", function rule_revattr_attack_finish_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.cmp(R.at($.pa, "final_damage"), 1000) >= 0))) {
          if (R.bool((R.cmp(R.at($.pa, "final_damage"), 2000) < 0))) {
            $.hp_d = R.copy(c.f.floor(R.arithmetic(R.at($.pa, "hp"), "/", 2)));
          } else if (R.bool((R.cmp(R.at($.pa, "final_damage"), 5000) < 0))) {
            $.hp_d = R.copy(c.f.floor(R.arithmetic((R.num(R.at($.pa, "hp")) * R.num(2)), "/", 3)));
          } else {
            $.hp_d = R.copy(c.f.floor(R.arithmetic((R.num(R.at($.pa, "hp")) * R.num(4)), "/", 5)));
          }
          if (R.bool(c.f.in_array("H", R.at($.pa, "ex_keys")))) {
            if (R.bool((R.bool((R.lookup($.pa, "bskill_c7_emp") != null)) || R.bool((R.lookup($.pd, "bskill_c7_emp") != null))))) {
              R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023150⟫</span><br>");
              R.child(R.slot($, "pa"), "bskill_c7_emp").value = 2;
            } else {
              $.hp_d = R.copy(c.f.floor(R.arithmetic($.hp_d, "/", 10)));
            }
          }
          if (R.bool((R.bool($.hp_d) && R.bool((R.lookup($.pa, "skill_buff_shield") != null))))) {
            $.hp_d = 0;
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("shieldBacklash",{skill:"⟪001184⟫",target:target(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          }
          if (R.bool((R.bool($.hp_d) && R.bool((R.lookup($.pa, "skill_c9_iceheart") != null))))) {
            $.sk_r = (R.num(1) - R.num(R.arithmetic(c.f.get_skillvars("c9_iceheart", "hpshloss"), "/", 100)));
            $.hp_d = R.copy(c.f.floor((R.num($.hp_d) * R.num($.sk_r))));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("iceBacklash",{skill:"⟪001511⟫",whose:possessive(R.at($.pa,"nm"),false)}))+'</span>'+"<br>");
          }
          if (R.bool((R.bool((R.cmp($.hp_d, 0) > 0)) && R.bool(c.f.function_exists("ruleset_backlash_damage_hook"))))) {
            $.hp_d = R.copy(c.f.ruleset_backlash_damage_hook(R.slot($, "pa"), R.slot($, "pd"), $.hp_d));
          }
          if (R.bool((R.cmp($.hp_d, 0) > 0))) {
            $.hp_d = R.copy(c.f.binglai_absorb(R.slot($, "pa"), $.hp_d));
            R.modify(R.slot($,"log"),".",asActor("brutalCost",R.at($.pa,"nm"),{number:'<span class="red">'+R.str($.hp_d)+'</span>',type:'<span class="red">'+R.str("⟪019702⟫")+'</span>'})+"<br>");
            R.modify(R.child(R.slot($, "pa"), "hp"), "-", $.hp_d);
          }
        }
        if (R.bool(R.eq(R.at($.pa, "wep_name"), "⟦i00444⟧"))) {
          R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach502").value = R.copy(R.at($.pa, "final_damage"));
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.pa, "wep_name"), "⟦i00444⟧", true)) && R.bool(R.eq(R.at($.pa, "wep"), "⟦i00444⟧", true)))) && R.bool((R.cmp(R.at($.pa, "final_damage"), 7230) >= 0)))) && R.bool(c.f.title_reward_has($.pa, 101)))) && R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "tr_101")))))) {
          R.child(R.child(R.slot($, "pa"), "clbpara"), "tr_101").value = 1;
          R.modify(R.child(R.slot($, "pa"), "wepe"), "+", 72);
          R.modify(R.slot($,"log"),".",event("skyFeather",{skill:"⟪005756⟫",whose:possessive(R.at($.pa,"nm"),false),item:"⟦i00444⟧",number:72})+"<br>");
        }
        if (R.bool((R.bool((R.bool((R.bool((R.lookup($.pa, "skill_tl_finalloot") != null)) && R.bool((R.cmp(R.at($.pd, "type"), 0) > 0)))) && R.bool((R.cmp(R.at($.pd, "money"), 0) > 0)))) && R.bool((R.cmp(R.at($.pa, "hitrate_times"), 0) > 0))))) {
          if (R.bool((R.cmp(c.f.diceroll(99), c.f.get_skillvars("tl_finalloot", "obbs")) < 0))) {
            $.loot_rate = R.copy(c.f.get_skillvars("tl_finalloot", "rate"));
            $.loot_money = R.copy(c.f.max(1, c.f.min(R.at($.pd, "money"), c.f.round((R.num(R.at($.pd, "money")) * R.num(R.arithmetic($.loot_rate, "/", 100)))))));
            R.modify(R.child(R.slot($, "pd"), "money"), "-", $.loot_money);
            R.modify(R.child(R.slot($, "pa"), "money"), "+", $.loot_money);
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("duelSteal",R.at($.pa,"nm"),{target:target(R.at($.pd,"nm")),skill:"⟪001976⟫",cash:$.loot_money}))+'</span>'+"<br>");
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_hurt_events", function rule_revattr_get_hurt_events(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
        R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        if (R.bool(c.f.function_exists("elevator_hurt_events"))) {
          c.f.elevator_hurt_events(R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "armor_hurt"))))) {
          const _loop25Source = R.at($.pd, "armor_hurt");
          _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
            c.tick();
            $.which = _loop25Key;
            $.times = R.copy(_loop25Source[_loop25Key]);
            c.f.armor_hurt(R.slot($, "pd"), $.which, $.times);
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.pd, "inf_hurt"))))) {
          const _loop26Source = R.at($.pd, "inf_hurt");
          _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
            c.tick();
            $.which = _loop26Key;
            $.times = R.copy(_loop26Source[_loop26Key]);
            $.flag = R.copy(c.f["revattr\\get_inf_rev"](R.slot($, "pd"), $.which));
            if (R.bool($.flag)) {
              if (R.bool(R.lookup($.exdmginf,$.which))) R.modify(R.slot($,"log"),".",asActor("duelWound",R.at($.pd,"nm"),{injury:R.at($.exdmginf,$.which)})+"<br>");
            }
          }
        }
        if (R.bool((R.bool(!R.bool(R.at($.pd, "type"))) && R.bool((R.cmp(R.at($.pa, "final_damage"), 1000000) >= 0))))) {
          R.child(R.child(R.child(R.slot($, "pd"), "clbpara"), "achvars"), "takedmg").value = R.copy(R.at($.pa, "final_damage"));
        }
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pd, "clbpara", true), "skill")))) && R.bool(c.f.in_array("npc_overrainbow", R.at(R.at($.pd, "clbpara"), "skill"))))) && R.bool((R.cmp(R.at($.pa, "final_damage"), 1000) >= 0))))) {
          if (R.bool(!R.bool(c.f.function_exists("diceroll")))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/dice.func.php")), $, true, false);
          }
          $.dice_result = R.copy(c.f.diceroll(20));
          if (R.bool(R.eq($.dice_result, 20))) {
            R.modify(R.slot($,"log"),".",'<span class="minirainbow">'+R.str(asActor("reflectRainbow",R.at($.pd,"nm"),{})+"<br>⟪023159⟫")+'</span>'+"<br>");
            R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪023161⟫</span><br>");
          } else if (R.bool(R.eq($.dice_result, 1))) {
            R.modify(R.slot($,"log"),".",'<span class="minirainbow">'+R.str(asActor("reflectRainbow",R.at($.pd,"nm"),{})+"<br>⟪023159⟫")+'</span>'+"<br>");
            R.modify(R.slot($, "log"), ".", "<span class='minirainbow'>⟪023162⟫</span><br>");
            $.reflected_damage = R.copy(c.f.round((R.num(R.at($.pa, "final_damage")) * R.num(777.77))));
            $.reflected_damage = R.copy(c.f.binglai_absorb(R.slot($, "pa"), $.reflected_damage));
            if (R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "type", true) ?? 0)), 19, true)) && R.bool(R.eq((R.lookup($.pa, "name", true) ?? ""), "⟦n00032⟧", true))))) {
              if (R.bool((R.cmp($.reflected_damage, 30000) > 0))) {
                $.reflected_damage = 30000;
                R.modify(R.slot($, "log"), ".", "<span class='ltcrimson'>⟪023163⟫</span><br>");
              } else {
                R.modify(R.slot($, "log"), ".", "<span class='ltcrimson'>⟪023164⟫</span><br>");
              }
            }
            R.child(R.slot($, "pa"), "overrainbow_damage").value = R.add((R.lookup($.pa, "overrainbow_damage", true) ?? 0), $.reflected_damage);
            R.modify(R.slot($,"log"),".",'<span class="minirainbow">'+R.str(asActor("reflectHit",R.at($.pa,"nm"),{number:$.reflected_damage}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="minirainbow">'+R.str(asActor("reflectRainbow",R.at($.pd,"nm"),{})+"<br>⟪023159⟫")+'</span>'+"<br>");
            R.modify(R.slot($,"log"),".",'<span class="minirainbow">'+R.str(asActor("reflectCaught",R.at($.pa,"nm"),{whose:possessive(R.at($.pd,"nm"),false)}))+'</span>'+"<br>");
            $.reflected_damage = R.copy(c.f.binglai_absorb(R.slot($, "pa"), R.at($.pa, "final_damage")));
            if (R.bool((R.bool(R.eq(R.int((R.lookup($.pa, "type", true) ?? 0)), 19, true)) && R.bool(R.eq((R.lookup($.pa, "name", true) ?? ""), "⟦n00032⟧", true))))) {
              if (R.bool((R.cmp($.reflected_damage, 30000) > 0))) {
                $.reflected_damage = 30000;
                R.modify(R.slot($, "log"), ".", "<span class='ltcrimson'>⟪023168⟫</span><br>");
              } else {
                R.modify(R.slot($, "log"), ".", "<span class='ltcrimson'>⟪023169⟫</span><br>");
              }
            }
            R.child(R.slot($, "pa"), "overrainbow_damage").value = R.add((R.lookup($.pa, "overrainbow_damage", true) ?? 0), $.reflected_damage);
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(asActor("reflectHurt",R.at($.pa,"nm"),{number:$.reflected_damage}))+'</span>'+"<br>");
          }
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "weppara", true), "isNuclearWeapon")))) && R.bool(!R.bool(R.lookup(R.lookup($.pa, "binglai_roll", true), "aoe")))))) {
          $.damage_pool = R.copy(R.at($.pa, "final_damage"));
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.pa, "clbpara", true), "randver1"))))) {
            if (R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "randver1"), 128))) {
              $.damage_pool = (R.num($.damage_pool) * R.num(7.77));
            } else if (R.bool((R.cmp(R.at(R.at($.pa, "clbpara"), "randver1"), 64) > 0))) {
              $.damage_pool = (R.num($.damage_pool) * R.num(1.2));
            } else {
              $.damage_pool = (R.num($.damage_pool) * R.num(0.8));
            }
          } else {
            $.damage_pool = (R.num($.damage_pool) * R.num(0.8));
          }
          $.player_count = R.copy(c.f.rand(2, 22));
          $.query = ("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str(R.at($.pa, "pls")) + "' AND hp>0 AND pid<>'" + R.str(R.at($.pa, "pid")) + "' AND pid<>'" + R.str(R.at($.pd, "pid")) + "'");
          $.result = R.copy($.db.query($.query));
          $.players = R.record();
          _loop27: while (R.bool(($.player = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "players")).value = R.copy($.player);
          }
          R.child(R.slot($, "players")).value = R.copy($.pa);
          R.child(R.slot($, "players")).value = R.copy($.pd);
          c.f.shuffle(R.slot($, "players"));
          $.players = R.copy(c.f.array_slice($.players, 0, c.f.min($.player_count, c.f.count($.players))));
          $.damage_per_player = R.copy(c.f.ceil(R.arithmetic($.damage_pool, "/", c.f.count($.players))));
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("strikeNuclear",{whose:possessive(R.at($.pa,"nm"),true)}))+'</span>'+"<br>");
          const _loop28Source = $.players;
          _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
            c.tick();
            $.player = R.copy(_loop28Source[_loop28Key]);
            if (R.bool((R.cmp(R.at($.player, "hp"), 0) <= 0))) {
              continue _loop28;
            }
            $.actual_damage = R.copy($.damage_per_player);
            R.child(R.slot($, "player"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.player, "clbpara")));
            if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.player, "clbpara", true), "skill")))) && R.bool((R.bool(c.f.in_array("fireseed3", R.at(R.at($.player, "clbpara"), "skill"))) || R.bool(c.f.in_array("fireseed4", R.at(R.at($.player, "clbpara"), "skill"))))))) || R.bool((R.cmp(R.at($.player, "def"), 10000) > 0))))) {
              $.actual_damage = 1;
            }
            $.actual_damage = R.copy(c.f.binglai_absorb(R.slot($, "player"), $.actual_damage));
            $.new_hp = R.copy(c.f.max(1, (R.num(R.at($.player, "hp")) - R.num($.actual_damage))));
            $.actual_damage = (R.num(R.at($.player, "hp")) - R.num($.new_hp));
            R.child(R.slot($, "player"), "hp").value = R.copy($.new_hp);
            R.modify(R.slot($,"log"),".",event("attrSplash",{target:R.at($.player,"name"),amount:'<span class="yellow">'+R.str($.actual_damage)+'</span>'})+"<br>");
            if (R.bool(R.eq(R.at($.player, "pid"), R.at($.pa, "pid")))) {
              R.child(R.slot($, "pa"), "hp").value = R.copy(R.at($.player, "hp"));
              R.child(R.slot($, "pa"), "clbpara").value = R.copy(R.at($.player, "clbpara"));
            } else if (R.bool(R.eq(R.at($.player, "pid"), R.at($.pd, "pid")))) {
              R.child(R.slot($, "pd"), "hp").value = R.copy(R.at($.player, "hp"));
              R.child(R.slot($, "pd"), "clbpara").value = R.copy(R.at($.player, "clbpara"));
            } else {
              c.f.title_battle_save_splash($.player, R.add($.new_hp, $.actual_damage));
              if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.player, "type"))) && R.bool((R.cmp($.actual_damage, 0) > 0)))) && R.bool(c.f.function_exists("logsave"))))) {
                R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
                c.f.logsave(R.at($.player,"pid"),$.now,'<span class="red">'+R.str(event("attrSurge",{actor:R.at($.pa,"name"),amount:'<span class="yellow">'+R.str($.actual_damage)+'</span>'}))+'</span>'+"<br>","c");
              }
            }
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_inf_rev", function rule_revattr_get_inf_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","infnm","type"], [0]);
      if (_args.length <= 2) $.type = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(c.f.erc_bone_immune(R.slot($, "pa")))) {
          return 0;
        }
        if (R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pa, 803))))) {
          return 0;
        }
        if (R.bool((R.bool(c.f.function_exists("build_boon_immune_inf")) && R.bool(c.f.build_boon_immune_inf(R.slot($, "pa")))))) {
          return 0;
        }
        if (R.bool(R.eq(c.f.strpos(R.at($.pa, "inf"), $.infnm), false, true))) {
          if (R.bool((R.bool(R.eq($.infnm, "h", true)) && R.bool(c.f.title_helmet_block(R.slot($, "pa")))))) {
            return 0;
          }
          if (R.bool(R.eq($.infnm, "p", true))) {
            R.remove(R.at($.pa, "clbpara"), "c25_poison_owner");
          }
          R.modify(R.child(R.slot($, "pa"), "inf"), ".", $.infnm);
          return 1;
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_skillinf_rev", function rule_revattr_get_skillinf_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","sk","last"], [0]);
      if (_args.length <= 2) $.last = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
        if (R.bool((R.bool((R.bool(c.f.function_exists("elevator_has_skill")) && R.bool(c.f.elevator_has_skill($.pa, 803)))) && R.bool(c.f.in_array("inf", (R.lookup(R.lookup($.cskills, $.sk, true), "tags", true) ?? R.record()), true))))) {
          return 0;
        }
        $.flag = R.copy(c.f.getclubskill($.sk, R.child(R.slot($, "pa"), "clbpara")));
        if (R.bool((R.bool($.last) && R.bool($.flag)))) {
          c.f.set_lasttimes($.sk, $.last, R.child(R.slot($, "pa"), "clbpara"));
        }
        return $.flag;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\heal_inf_rev", function rule_revattr_heal_inf_rev(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","infnm"], [0]);
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool((R.bool((R.bool(R.eq($.infnm, "u")) && R.bool(c.f.severe_enabled()))) && R.bool((R.cmp((R.lookup(R.lookup($.pa, "clbpara", true), "searing_until", true) ?? 0), (R.lookup(c.globals, "now", true) ?? 0)) > 0)))) && R.bool((R.cmp(c.f.diceroll(99), 50) < 0))))) {
          return 0;
        }
        if (R.bool(R.eq($.infnm, "p"))) {
          R.remove(R.at($.pa, "clbpara"), "blood_poison");
          R.remove(R.at($.pa, "clbpara"), "blood_poison_soft");
        }
        if (R.bool(R.eq($.infnm, "u"))) {
          R.remove(R.at($.pa, "clbpara"), "phosphorus_burn");
        }
        if (R.bool(!R.eq(c.f.strpos(R.at($.pa, "inf"), $.infnm), false, true))) {
          R.child(R.slot($, "pa"), "inf").value = R.copy(c.f.str_replace($.infnm, "", R.at($.pa, "inf")));
          if (R.bool(R.eq($.infnm, "p", true))) {
            R.remove(R.at($.pa, "clbpara"), "c25_poison_owner");
          }
          return 1;
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_battle_range", function rule_revattr_get_battle_range(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool(!R.bool((R.lookup($.pa, "wep_range") != null)))) {
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
        }
        if (R.bool(!R.bool((R.lookup($.pd, "wep_range") != null)))) {
          R.child(R.slot($, "pd"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pd")));
        }
        $.range = R.copy(c.f.abs((R.num(R.at($.pa, "wep_range")) - R.num(R.at($.pd, "wep_range")))));
        $.turns = R.copy(c.f["revattr\\get_battle_turns"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        $.range = R.copy(c.f.max(0, (R.num($.range) - R.num($.turns))));
        return $.range;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\get_battle_turns", function rule_revattr_get_battle_turns(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.bool(!R.bool((R.lookup(R.lookup($.pa, "clbpara", true), "battle_turns") != null))) || R.bool(!R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "battle_turns") != null)))))) {
          c.f["revattr\\change_battle_turns"](R.slot($, "pa"), R.slot($, "pd"), $.active);
        }
        $.turns = R.copy((R.bool(R.eq(R.at(R.at($.pa, "clbpara"), "battle_turns"), R.at(R.at($.pd, "clbpara"), "battle_turns"))) ? R.at(R.at($.pa, "clbpara"), "battle_turns") : c.f.min(R.at(R.at($.pa, "clbpara"), "battle_turns"), R.at(R.at($.pd, "clbpara"), "battle_turns"))));
        return $.turns;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\change_battle_turns", function rule_revattr_change_battle_turns(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool(!R.bool((R.lookup(R.lookup($.pa, "clbpara", true), "battle_turns") != null)))) {
          R.child(R.child(R.slot($, "pa"), "clbpara"), "battle_turns").value = 0;
        } else {
          R.increment(R.child(R.child(R.slot($, "pa"), "clbpara"), "battle_turns"), 1, true);
        }
        if (R.bool(!R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "battle_turns") != null)))) {
          R.child(R.child(R.slot($, "pd"), "clbpara"), "battle_turns").value = 0;
        } else {
          R.increment(R.child(R.child(R.slot($, "pd"), "clbpara"), "battle_turns"), 1, true);
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\rs_battle_turns", function rule_revattr_rs_battle_turns(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd"], [0,1]);
      try {
        if (R.bool((R.lookup(R.lookup($.pa, "clbpara", true), "battle_turns") != null))) {
          R.remove(R.at($.pa, "clbpara"), "battle_turns");
        }
        if (R.bool((R.lookup(R.lookup($.pd, "clbpara", true), "battle_turns") != null))) {
          R.remove(R.at($.pd, "clbpara"), "battle_turns");
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    let _jump = null;
    _flow: while (true) {
      c.tick();
      if (!_jump) {
        if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
          c.exit("Access Denied");
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.calc.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr_extra.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/ending_combat.func.php")), $, true, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_battle.func.php")), $, true, true);
      }
      if (_jump) throw Error("Missing target "+_jump);
      break;
    }
  }
  return 1;
}
