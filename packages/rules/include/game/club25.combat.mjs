// BUFFALO · include/game/club25.combat.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("club25_weapon_damage", function rule_club25_weapon_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","damage"]);
    if (R.bool(!R.eq(R.int(R.at($.data, "club")), 25, true))) {
      return $.damage;
    }
    $.cfg = R.copy(c.f.club25_config());
    return c.f.max(0, c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at($.cfg, "weapon_percent"))), "/", 100)));
    return null;
  });
  c.declare("club25_take_catstep", function rule_club25_take_catstep(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool((R.bool(!R.eq(R.int(R.at($.data, "club")), 25, true)) || R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "c25_catstep")))))) {
        return false;
      }
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.remove(R.at($.data, "clbpara"), "c25_catstep");
      R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019405⟫</span><br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_pick_trap", function rule_club25_pick_trap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","rows","dice","maximum"]);
    if (R.bool((R.bool((R.cmp($.dice, $.maximum) >= 0)) || R.bool(!R.bool($.rows))))) {
      return false;
    }
    $.all = R.copy(($.cats = R.record()));
    const _loop1Source = $.rows;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.row = R.copy(_loop1Source[_loop1Key]);
      $.para = R.copy(c.f.get_itmpara((R.lookup($.row, "itmpara", true) ?? "")));
      if (R.bool((R.bool((R.lookup(R.lookup($.para, "c25_mine", true), "pgroup") != null)) && R.bool(!R.eq(R.int(R.at(R.at($.para, "c25_mine"), "pgroup")), R.int(R.at($.data, "pgroup")), true))))) {
        continue _loop1;
      }
      R.child(R.slot($, "all")).value = R.copy($.row);
      if (R.bool((R.bool(R.eq(R.at($.row, "itmk"), "TO", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "c25_mine", true), "owner"))))))) {
        R.child(R.slot($, "cats")).value = R.copy($.row);
      }
    }
    if (R.bool(!R.bool($.all))) {
      return false;
    }
    if (R.bool(R.eq(R.at(R.at($.all, 0), "itmk"), "TOc", true))) {
      return R.at($.all, 0);
    }
    if (R.bool((R.cmp($.dice, c.f.calc_real_trap_obbs($.data, c.f.count($.all))) < 0))) {
      return R.at($.all, c.f.array_rand($.all));
    }
    $.cfg = R.copy(c.f.club25_config());
    if (R.bool((R.bool($.cats) && R.bool((R.cmp($.dice, c.f.min($.maximum, R.at($.cfg, "trap_floor"))) < 0))))) {
      return R.at($.cats, c.f.array_rand($.cats));
    }
    return false;
    return null;
  });
  c.declare("club25_net_attack", function rule_club25_net_attack(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","target"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.items.php")), $, true, false);
      $.item = R.copy(c.f.club25_net_take(R.slot($, "actor"), R.slot($, "target"), (R.lookup($.actor, "c25_net_input", true) ?? "")));
      R.child(R.slot($, "actor"), "c25_net_settled").value = true;
      R.child(R.slot($, "actor"), "c25_net_stop").value = false;
      R.child(R.slot($, "actor"), "hitrate_times").value = 0;
      R.child(R.slot($, "actor"), "final_damage").value = 0;
      if (R.bool(!R.bool($.item))) {
        return 0;
      }
      $.para = R.copy(c.f.get_itmpara((R.lookup($.item, "itmpara", true) ?? "")));
      $.kind = R.copy(R.at($.item, "source"));
      $.owner = R.copy((R.bool(c.f.is_numeric((R.lookup($.item, "itmsk", true) ?? ""))) ? R.int(R.at($.item, "itmsk")) : 0));
      $.trap_playerflag = (R.cmp($.owner, 0) > 0);
      $.trap_selflag = R.eq($.owner, R.int(R.at($.target, "pid")), true);
      if (R.bool((R.bool(R.eq($.kind, "food", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "c25_hide", true), "owner"))))))) {
        $.owner = R.int(R.at(R.at($.para, "c25_hide"), "owner"));
      }
      if (R.bool(!R.bool($.owner))) {
        $.owner = R.int(R.at($.actor, "pid"));
      }
      $.owner_data = null;
      if (R.bool(R.eq($.owner, R.int(R.at($.actor, "pid")), true))) {
        R.alias(R.slot($, "owner_data"), R.slot($, "actor"));
      } else if (R.bool(R.eq($.owner, R.int(R.at($.target, "pid")), true))) {
        R.alias(R.slot($, "owner_data"), R.slot($, "target"));
      }
      R.child(R.slot($, "target"), "c25_net_active").value = 1;
      $.damage = 0;
      $.new_poison = false;
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">⟪019406⟫") + R.str(c.f.htmlspecialchars(R.at($.item, "itm"), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("⟪019407⟫</span><br>")));
      if (R.bool(R.eq($.kind, "trap", true))) {
        $.slot = R.record();
        const _loop2Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.field = R.copy(_loop2Source[_loop2Key]);
          R.child(R.slot($, "slot"), $.field).value = R.copy((R.lookup($.target, (R.str($.field) + R.str("0")), true) ?? ""));
          R.child(R.slot($, "target"), (R.str($.field) + R.str("0"))).value = R.copy((R.lookup($.item, $.field, true) ?? ""));
        }
        if (R.bool((R.cmp(c.f.diceroll(99), c.f.calc_trap_escape_rate(R.slot($, "target"), $.trap_playerflag, $.trap_selflag)) >= 0))) {
          $.damage = R.copy(c.f.calc_trap_damage(R.slot($, "target"), null, $.trap_playerflag, $.trap_selflag));
          $.damage = R.copy(c.f.check_trap_def_event(R.slot($, "target"), $.damage, $.trap_playerflag, $.trap_selflag));
          $.damage = R.copy(c.f.club25_item_damage(R.slot($, "target"), $.owner, $.damage, "trap", R.at($.item, "itm"), "c25_net", R.slot($, "owner_data")));
          if (R.bool((R.bool((R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.target, "c25_item_revived"))))) && R.bool(!R.bool(!R.bool(R.lookup($.para, "ai93_inf"))))))) {
            $.before = R.copy(R.at($.target, "inf"));
            c.f["revattr\\get_inf_rev"](R.slot($, "target"), R.at($.para, "ai93_inf"));
            if (R.bool((R.bool(R.eq(c.f.strpos($.before, "p"), false, true)) && R.bool(!R.eq(c.f.strpos(R.at($.target, "inf"), "p"), false, true))))) {
              R.child(R.child(R.slot($, "target"), "clbpara"), "c25_poison_owner").value = R.copy($.owner);
            }
          }
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019408⟫</span><br>");
        }
        const _loop3Source = $.slot;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.field = _loop3Key;
          $.value = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "target"), (R.str($.field) + R.str("0"))).value = R.copy($.value);
        }
      } else {
        if (R.bool(!R.bool(!R.bool(R.lookup($.para, "c25_hide"))))) {
          $.damage = R.copy(c.f.club25_item_damage(R.slot($, "target"), $.owner, c.f.max(0, R.int(R.at(R.at($.para, "c25_hide"), "damage"))), "food", R.at($.item, "itm"), "c25_hide", R.slot($, "owner_data")));
          if (R.bool((R.bool((R.bool((R.cmp($.damage, 0) > 0)) && R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup($.target, "c25_item_revived")))))) {
            c.f["revattr\\get_inf_rev"](R.slot($, "target"), "f");
          }
        }
        if (R.bool((R.bool((R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)) && R.bool(!R.bool(R.lookup($.target, "c25_item_revived"))))) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "P"), 0, true))))) {
          $.poison_owner = R.copy((R.bool(c.f.is_numeric((R.lookup($.item, "itmsk", true) ?? ""))) ? R.int(R.at($.item, "itmsk")) : 0));
          if (R.bool(!R.bool($.poison_owner))) {
            $.poison_owner = R.int(R.at($.actor, "pid"));
          }
          $.poison_data = null;
          if (R.bool(R.eq($.poison_owner, R.int(R.at($.actor, "pid")), true))) {
            R.alias(R.slot($, "poison_data"), R.slot($, "actor"));
          } else if (R.bool(R.eq($.poison_owner, R.int(R.at($.target, "pid")), true))) {
            R.alias(R.slot($, "poison_data"), R.slot($, "target"));
          }
          $.attrs = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "target")), c.f["revattr\\get_wep_ex_array"](R.slot($, "target"))));
          $.blocked = !R.bool(c.f.check_skill_unlock("buff_shield", $.target));
          if (R.bool((R.bool((R.bool(c.f.in_array("q", $.attrs)) || R.bool(c.f.in_array("a", $.attrs)))) && R.bool((R.cmp(c.f.diceroll(99), 90) < 0))))) {
            $.blocked = true;
          }
          $.new_poison = (R.bool(!R.bool($.blocked)) && R.bool(c.f["revattr\\get_inf_rev"](R.slot($, "target"), "p")));
          if (R.bool($.new_poison)) {
            R.child(R.child(R.slot($, "target"), "clbpara"), "c25_poison_owner").value = R.copy($.poison_owner);
          }
          $.multiplier = R.copy((R.bool(R.eq(c.f.substr(R.at($.item, "itmk"), 2, 1), "2", true)) ? 2 : (R.bool(R.eq(c.f.substr(R.at($.item, "itmk"), 2, 1), "1", true)) ? 1.5 : 1)));
          R.modify(R.slot($, "damage"), "+", c.f.club25_item_damage(R.slot($, "target"), $.poison_owner, c.f.round((R.num(R.at($.item, "itme")) * R.num($.multiplier))), "food", R.at($.item, "itm"), "poison", R.slot($, "poison_data")));
        } else if (R.bool((R.bool((R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)) && R.bool(!R.bool(R.lookup($.target, "c25_item_revived"))))) && R.bool(R.eq(c.f.strpos(R.at($.item, "itmk"), "H"), 0, true))))) {
          if (R.bool(c.f.in_array(c.f.substr(R.at($.item, "itmk"), 1, 1), R.list(["H", "B"])))) {
            R.child(R.slot($, "target"), "hp").value = R.copy(c.f.min(R.at($.target, "mhp"), R.add(R.at($.target, "hp"), R.at($.item, "itme"))));
          }
          if (R.bool(c.f.in_array(c.f.substr(R.at($.item, "itmk"), 1, 1), R.list(["S", "B"])))) {
            R.child(R.slot($, "target"), "sp").value = R.copy(c.f.min(R.at($.target, "msp"), R.add(R.at($.target, "sp"), R.at($.item, "itme"))));
          }
        }
      }
      R.remove($.target, "c25_net_active");
      R.child(R.slot($, "actor"), "hitrate_times").value = R.copy((R.bool((R.bool((R.cmp($.damage, 0) > 0)) || R.bool($.new_poison))) ? 1 : 0));
      R.child(R.slot($, "actor"), "final_damage").value = R.copy($.damage);
      R.child(R.slot($, "actor"), "c25_net_stop").value = (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)) || R.bool(!R.bool(!R.bool(R.lookup($.target, "c25_item_revived")))));
      R.remove($.target, "c25_item_revived");
      if (R.bool(R.at($.actor, "hitrate_times"))) {
        c.f.expup_rev(R.slot($, "actor"), R.slot($, "target"), 1);
        R.modify(R.child(R.slot($, "actor"), "wd"), "+", R.at(c.f.club25_config(), "reward_wd"));
      }
      c.f.rgup_rev(R.slot($, "actor"), R.slot($, "target"), 1);
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  return 1;
}
