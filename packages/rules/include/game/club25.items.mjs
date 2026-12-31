import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/club25.items.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("club25_item_write_para", function rule_club25_item_write_para(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["field","para"], [0]);
    try {
      $.field = R.copy((R.bool(c.f.is_array($.field)) ? $.para : (R.bool(!R.bool($.para)) ? "" : c.f.json_encode($.para, c.constant("JSON_UNESCAPED_UNICODE")))));
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_item_marked", function rule_club25_item_marked(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["para"]);
    $.para = R.copy(c.f.get_itmpara($.para));
    return (R.bool((R.bool((R.bool((R.lookup($.para, "c25_hide") != null)) || R.bool((R.lookup($.para, "c25_trip") != null)))) || R.bool((R.lookup($.para, "c25_mine") != null)))) || R.bool((R.lookup($.para, "c25_poison_done") != null)));
    return null;
  });
  c.declare("club25_item_merge_allowed", function rule_club25_item_merge_allowed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["first","second"]);
    if (R.bool((R.bool(!R.bool(c.f.club25_item_marked($.first))) && R.bool(!R.bool(c.f.club25_item_marked($.second)))))) {
      return true;
    }
    return R.eq(c.f.get_itmpara($.first), c.f.get_itmpara($.second));
    return null;
  });
  c.declare("club25_item_damage", function rule_club25_item_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","owner","damage","kind","item","cause","owner_data"], [0,6]);
    if (_args.length <= 5) $.cause = "trap";
    if (_args.length <= 6) $.owner_data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      $.owner = R.copy(c.f.max(0, c.f.intval($.owner)));
      $.damage = R.copy(c.f.max(0, c.f.intval(c.f.round($.damage))));
      $.external_owner = false;
      if (R.bool((R.bool($.owner) && R.bool(R.eq($.owner, c.f.intval(R.at($.victim, "pid"))))))) {
        R.alias(R.slot($, "owner_data"), R.slot($, "victim"));
      } else if (R.bool((R.bool(!R.bool(c.f.is_array($.owner_data))) || R.bool(!R.eq(c.f.intval((R.lookup($.owner_data, "pid", true) ?? 0)), $.owner))))) {
        if (R.bool((R.bool((R.bool($.owner) && R.bool((R.lookup($.pdata, "pid") != null)))) && R.bool(R.eq(c.f.intval(R.at($.pdata, "pid")), $.owner))))) {
          R.alias(R.slot($, "owner_data"), R.slot($, "pdata"));
        } else if (R.bool($.owner)) {
          $.owner_data = R.copy(c.f.fetch_playerdata_by_pid($.owner));
          $.external_owner = R.copy(c.f.is_array($.owner_data));
        }
      }
      $.skills = R.copy((R.lookup(R.lookup($.victim, "clbpara", true), "skill", true) ?? R.record()));
      if (R.bool((R.bool(c.f.in_array("fireseed4", $.skills)) || R.bool((R.bool(c.f.in_array($.kind, R.list(["trap", "trip"]))) && R.bool(c.f.in_array("npc_perfectspy", $.skills))))))) {
        $.damage = 0;
      }
      if (R.bool(R.eq(c.f.intval((R.lookup($.victim, "club", true) ?? 0)), 25))) {
        $.cfg = R.copy(c.f.club25_config());
        $.damage = R.copy(c.f.intval(c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at($.cfg, "hazard_percent"))), "/", 100))));
      }
      if (R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))) {
        $.adjusted = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "victim"), (R.bool(R.eq($.kind, "food")) ? "poison" : "trap"), $.damage));
        if (R.bool(!R.eq($.adjusted, null, true))) {
          $.damage = R.copy(c.f.max(0, c.f.intval($.adjusted)));
        }
      }
      if (R.bool((R.bool(c.f.function_exists("severe_enabled")) && R.bool(c.f.severe_enabled())))) {
        $.damage = R.copy(c.f.severe_negative_damage(R.slot($, "victim"), $.damage));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.victim, "c25_net_active")))) && R.bool(c.f.is_array($.owner_data))))) {
          $.damage = R.copy(c.f.erc_damage(R.slot($, "owner_data"), R.slot($, "victim"), $.damage));
        }
      }
      R.modify(R.child(R.slot($, "victim"), "hp"), "-", $.damage);
      $.maker = R.copy((R.bool(c.f.is_array($.owner_data)) ? R.at($.owner_data, "name") : "⟪019443⟫"));
      $.safe_maker = R.copy(c.f.htmlspecialchars($.maker, c.constant("ENT_QUOTES"), "UTF-8"));
      $.safe_item = R.copy(c.f.htmlspecialchars($.item, c.constant("ENT_QUOTES"), "UTF-8"));
      if (R.bool(R.eq($.cause, "c25_hide"))) {
        R.modify(R.slot($,"log"),".",event("snareBite",{item:'<span class="yellow">'+R.str($.safe_item)+'</span>',maker:'<span class="yellow">'+R.str($.safe_maker)+'</span>'})+"<br>"+event("snareBitten",{damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
        c.f.addnews($.now, "c25_hide", R.at($.victim, "name"), $.maker, $.item, $.damage);
      } else if (R.bool(R.eq($.cause, "poison"))) {
        R.modify(R.slot($,"log"),".",event("snarePoison",{item:'<span class="yellow">'+R.str($.safe_item)+'</span>',damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
        c.f.addnews($.now, "poison", R.at($.victim, "name"), $.maker, $.item, R.at($.victim, "nick"));
      } else if (R.bool(!R.bool(!R.bool(R.lookup($.victim, "c25_net_active"))))) {
        R.modify(R.slot($,"log"),".",event("snareBlast",{item:'<span class="yellow">'+R.str($.safe_item)+'</span>',damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
      } else {
        R.modify(R.slot($,"log"),".",event("snareClick",{item:'<span class="yellow">'+R.str($.safe_item)+'</span>',damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
        c.f.addnews($.now, "c25_trip", R.at($.victim, "name"), $.maker, $.item, $.damage);
      }
      c.f.club25_effect_reward(R.slot($, "victim"), $.owner, $.kind, $.damage, false, $.item, R.slot($, "owner_data"));
      if (R.bool((R.cmp(R.at($.victim, "hp"), 0) <= 0))) {
        if (R.bool(c.f.is_array($.owner_data))) {
          R.child(R.slot($, "owner_data"), "final_damage").value = R.copy($.damage);
        }
        c.f.club25_item_kill(R.slot($, "victim"), $.owner, $.item, $.cause, R.slot($, "owner_data"));
      }
      if (R.bool($.external_owner)) {
        c.f.player_save($.owner_data);
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_item_kill", function rule_club25_item_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["victim","owner","item","cause","owner_data"], [0,4]);
    if (_args.length <= 4) $.owner_data = null;
    try {
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool((R.cmp(R.at($.victim, "hp"), 0) > 0))) {
        return null;
      }
      $.owner = R.copy(c.f.max(0, c.f.intval($.owner)));
      $.external_owner = false;
      if (R.bool((R.bool($.owner) && R.bool(R.eq($.owner, c.f.intval(R.at($.victim, "pid"))))))) {
        R.alias(R.slot($, "owner_data"), R.slot($, "victim"));
      } else if (R.bool((R.bool(!R.bool(c.f.is_array($.owner_data))) || R.bool(!R.eq(c.f.intval((R.lookup($.owner_data, "pid", true) ?? 0)), $.owner))))) {
        if (R.bool((R.bool((R.bool($.owner) && R.bool((R.lookup($.pdata, "pid") != null)))) && R.bool(R.eq(c.f.intval(R.at($.pdata, "pid")), $.owner))))) {
          R.alias(R.slot($, "owner_data"), R.slot($, "pdata"));
        } else if (R.bool($.owner)) {
          $.owner_data = R.copy(c.f.fetch_playerdata_by_pid($.owner));
          $.external_owner = R.copy(c.f.is_array($.owner_data));
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
      if (R.bool(R.eq($.cause, "c25_net"))) {
        $.cause = "trap";
      }
      if (R.bool((R.bool(c.f.is_array($.owner_data)) && R.bool(!R.eq($.owner, c.f.intval(R.at($.victim, "pid"))))))) {
        R.child(R.slot($, "owner_data"), "wep_name").value = R.copy($.item);
        if (R.bool(!R.bool(!R.bool(R.lookup($.victim, "c25_net_active"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
          $.old_kind = R.copy((R.lookup($.owner_data, "wep_kind", true) ?? null));
          R.child(R.slot($, "owner_data"), "wep_kind").value = R.copy($.cause);
          c.f["revcombat\\rev_combat_result"](R.slot($, "owner_data"), R.slot($, "victim"), 0);
          if (R.bool(R.eq($.old_kind, null, true))) {
            R.remove($.owner_data, "wep_kind");
          } else {
            R.child(R.slot($, "owner_data"), "wep_kind").value = R.copy($.old_kind);
          }
          if (R.bool((R.cmp(R.at($.victim, "hp"), 0) > 0))) {
            R.child(R.slot($, "victim"), "c25_item_revived").value = 1;
          }
        } else {
          $.last = R.copy(c.f.pre_kill_events(R.slot($, "owner_data"), R.slot($, "victim"), 0, $.cause));
          if (R.bool(!R.bool(c.f.revive_process(R.slot($, "owner_data"), R.slot($, "victim"), 0)))) {
            c.f.final_kill_events(R.slot($, "owner_data"), R.slot($, "victim"), 0, $.last);
          }
        }
      } else {
        $.natural_source = R.copy((R.bool(c.f.is_array($.owner_data)) ? $.owner_data : c.f.create_dummy_playerdata()));
        if (R.bool(!R.bool(c.f.revive_process(R.slot($, "natural_source"), R.slot($, "victim"), 0)))) {
          c.f.death($.cause, (R.bool(R.eq($.owner, c.f.intval(R.at($.victim, "pid")))) ? R.at($.victim, "name") : ""), 0, $.item, R.slot($, "victim"));
        }
        if (R.bool((R.bool((R.cmp(R.at($.victim, "hp"), 0) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.victim, "c25_net_active"))))))) {
          R.child(R.slot($, "victim"), "c25_item_revived").value = 1;
        }
      }
      if (R.bool($.external_owner)) {
        c.f.player_save($.owner_data);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_item_hide", function rule_club25_item_hide(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.field = (R.str("itmpara") + R.str($.itmn));
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, $.field, true) ?? "")));
      if (R.bool((R.bool(!R.bool(R.lookup($.para, "c25_hide"))) || R.bool(!R.bool(c.f.preg_match("/^[HP][HSB]/", (R.lookup($.data, (R.str("itmk") + R.str($.itmn)), true) ?? ""))))))) {
        return true;
      }
      $.mark = R.copy(R.at($.para, "c25_hide"));
      R.remove($.para, "c25_hide");
      c.f.club25_item_write_para(R.child(R.slot($, "data"), $.field), $.para);
      $.damage = R.copy(c.f.club25_item_damage(R.slot($, "data"), c.f.intval((R.lookup($.mark, "owner", true) ?? 0)), (R.lookup($.mark, "damage", true) ?? 0), "food", R.at($.data, (R.str("itm") + R.str($.itmn))), "c25_hide"));
      if (R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))) {
        if (R.bool(!R.eq(R.at($.data, (R.str("itms") + R.str($.itmn))), $.nosta, true))) {
          R.increment(R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))), -1, true);
          if (R.bool((R.cmp(R.at($.data, (R.str("itms") + R.str($.itmn))), 0) <= 0))) {
            R.child(R.slot($, "data"), (R.str("itm") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), $.field).value = ""))))));
            R.child(R.slot($, "data"), (R.str("itme") + R.str($.itmn))).value = R.copy((R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))).value = 0));
          }
        }
        c.f.player_save($.data);
        return false;
      }
      if (R.bool((R.cmp($.damage, 0) > 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
        if (R.bool(c.f["revattr\\get_inf_rev"](R.slot($, "data"), "f"))) {
          R.modify(R.slot($, "log"), ".", "⟪019453⟫<span class='red'>⟪003503⟫</span>⟪007048⟫<br>");
        }
      }
      R.modify(R.slot($, "log"), ".", "⟪019454⟫<br>");
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("club25_item_trip", function rule_club25_item_trip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(c.f.is_numeric($.slot))) {
        $.slot = (R.str("itm") + R.str(c.f.intval($.slot)));
      }
      if (R.bool(!R.bool(c.f.preg_match("/^(itm[1-6]|wep|arb|arh|ara|arf|art)$/", $.slot)))) {
        return null;
      }
      $.field = R.copy((R.bool(R.eq(c.f.strpos($.slot, "itm"), 0, true)) ? (R.str("itmpara") + R.str(c.f.substr($.slot, 3))) : (R.str($.slot) + R.str("para"))));
      $.para = R.copy(c.f.get_itmpara((R.lookup($.data, $.field, true) ?? "")));
      if (R.bool(!R.bool(R.lookup($.para, "c25_trip")))) {
        return null;
      }
      $.mark = R.copy(R.at($.para, "c25_trip"));
      R.remove($.para, "c25_trip");
      c.f.club25_item_write_para(R.child(R.slot($, "data"), $.field), $.para);
      $.item = R.copy(R.at($.data, $.slot));
      $.owner = R.copy(c.f.intval((R.lookup($.mark, "owner", true) ?? 0)));
      if (R.bool(!R.eq((R.lookup($.mark, "mode", true) ?? "damage"), "poison"))) {
        c.f.club25_item_damage(R.slot($, "data"), $.owner, (R.lookup($.mark, "damage", true) ?? 0), "trip", $.item);
        return null;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
      $.attrs = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "data")), c.f["revattr\\get_wep_ex_array"](R.slot($, "data"))));
      $.blocked = !R.bool(c.f.check_skill_unlock("buff_shield", $.data));
      if (R.bool((R.bool((R.bool(c.f.in_array("q", $.attrs)) || R.bool(c.f.in_array("a", $.attrs)))) && R.bool((R.cmp(c.f.diceroll(99), 90) < 0))))) {
        $.blocked = true;
      }
      $.new_poison = (R.bool(!R.bool($.blocked)) && R.bool(c.f["revattr\\get_inf_rev"](R.slot($, "data"), "p")));
      if (R.bool($.new_poison)) {
        R.remove(R.at($.data, "clbpara"), "c25_poison_owner");
        if (R.bool($.owner)) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "c25_poison_owner").value = R.copy($.owner);
        }
      }
      R.modify(R.slot($,"log"),".",(R.bool($.new_poison)?event("snareMist",{effect:'<span class="purple">'+R.str(event("snareEffect"))+'</span>'}):event("snareResist"))+"<br>");
      c.f.addnews($.now, "c25_trip", R.at($.data, "name"), (R.lookup($.mark, "name", true) ?? "⟪003273⟫"), $.item, 0);
      c.f.club25_effect_reward(R.slot($, "data"), $.owner, "trip", 0, R.bool($.new_poison), $.item);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
