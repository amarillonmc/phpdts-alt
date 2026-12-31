import {event} from "../../../engine/events.mjs"
import {asActor,possessive,target} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/title_battle.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("title_battle_prepare", function rule_title_battle_prepare(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy","first","active"], [0]);
    try {
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      if (R.bool(R.at($.p, "type"))) {
        return null;
      }
      c.f.title_search_meet(R.slot($, "p"), $.enemy, R.eq($.first, R.bool($.active), true));
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      if (R.bool((R.bool((R.bool(c.f.title_reward_has($.p, 62)) && R.bool(!R.bool(R.lookup($.c, "tr_62"))))) && R.bool(R.eq($.alivenum, 2))))) {
        R.child(R.slot($, "p"), "tr_last_two").value = 1;
      }
      if (R.bool((R.bool((R.bool((R.bool($.first) && R.bool($.active))) && R.bool(c.f.title_reward_has($.p, 75)))) && R.bool((R.cmp((R.lookup(R.lookup($.c, "tr_75", true), "used", true) ?? 0), 5) < 0))))) {
        if (R.bool(R.eq((R.lookup(R.lookup($.c, "tr_75", true), "target", true) ?? 0), R.at($.enemy, "pid")))) {
          R.child(R.slot($, "p"), "tr_base").value = 100;
          R.remove(R.at($.c, "tr_75"), "target");
        } else {
          R.child(R.child(R.slot($, "c"), "tr_75"), "target").value = R.copy(R.at($.enemy, "pid"));
        }
      }
      if (R.bool(c.f.title_reward_has($.p, 102))) {
        if (R.bool(!R.bool(R.at($.enemy, "type")))) {
          R.remove($.c, "tr_102");
        } else {
          $.n = R.copy((R.bool(R.eq((R.lookup(R.lookup($.c, "tr_102", true), "target", true) ?? 0), R.at($.enemy, "pid"))) ? R.add(R.at(R.at($.c, "tr_102"), "turn"), 1) : 1));
          if (R.bool((R.cmp($.n, 1) > 0))) {
            R.child(R.slot($, "p"), "tr_base").value = (R.num(64) * R.num((R.num($.n) - R.num(1))));
          }
          if (R.bool(R.eq($.n, 8))) {
            R.remove($.c, "tr_102");
          } else {
            R.child(R.slot($, "c"), "tr_102").value = R.dict(["target", R.copy(R.at($.enemy, "pid")), "turn", R.copy($.n)]);
          }
        }
      }
      if (R.bool((R.bool(!R.bool($.first)) && R.bool(!R.bool(R.at($.enemy, "type")))))) {
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.enemy, "killnum")))) && R.bool(c.f.title_reward_has($.p, 78)))) && R.bool((R.cmp((R.lookup($.c, "tr_78", true) ?? 0), 9) < 0))))) {
          R.child(R.slot($, "p"), "tr_guard").value = 78;
        }
        if (R.bool((R.bool((R.bool((R.bool(c.f.title_reward_has($.p, 92)) && R.bool(c.f.is_array((R.lookup($.c, "tr_92", true) ?? null))))) && R.bool(R.eq(R.at(R.at($.c, "tr_92"), "pls"), R.at($.p, "pls"))))) && R.bool(R.eq(R.at(R.at($.c, "tr_92"), "pgroup"), R.at($.p, "pgroup")))))) {
          R.child(R.slot($, "p"), "tr_guard").value = 92;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_battle_guard", function rule_title_battle_guard(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","damage"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.cmp($.damage, 0) <= 0)) || R.bool(!R.bool(R.lookup($.p, "tr_guard")))))) {
        return $.damage;
      }
      if (R.bool(R.eq(R.at($.p, "tr_guard"), 78))) {
        $.cut = R.copy(c.f.min(300, c.f.round((R.num($.damage) * R.num(.2)))));
        R.child(R.child(R.slot($, "p"), "clbpara"), "tr_78").value = R.add((R.lookup(R.lookup($.p, "clbpara", true), "tr_78", true) ?? 0), 1);
        $.msg=event("titleGuardValue",{title:"⟪005681⟫",amount:$.cut});
      } else {
        $.cut = R.copy(c.f.min(1000, c.f.floor(R.arithmetic($.damage, "/", 2))));
        R.child(R.child(R.slot($, "p"), "clbpara"), "tr_92").value = "used";
        $.msg=event("titleGuardValue",{title:"⟪005724⟫",amount:$.cut});
      }
      R.remove($.p, "tr_guard");
      R.modify(R.slot($,"log"),".",event("titleGuard",{whose:possessive(R.at($.p,"nm"),true),block:$.msg})+"<br>");
      R.child(R.slot($, "p"), "logsave").value = (R.str((R.str((R.lookup($.p, "logsave", true) ?? "")) + R.str($.msg))) + R.str("<br>"));
      return (R.num($.damage) - R.num($.cut));
      return null;
    } finally { R.release($); }
  });
  c.declare("title_battle_end", function rule_title_battle_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","before"], [0]);
    try {
      c.f.title_reward_half_hp(R.slot($, "p"), $.before);
      $.site = R.copy((R.lookup(R.lookup($.p, "clbpara", true), "tr_92", true) ?? null));
      if (R.bool((R.bool(c.f.is_array($.site)) && R.bool((R.bool(!R.eq(R.at($.site, "pls"), R.at($.p, "pls"))) || R.bool(!R.eq(R.at($.site, "pgroup"), R.at($.p, "pgroup")))))))) {
        R.remove(R.at($.p, "clbpara"), "tr_92");
      }
      R.remove($.p, "tr_last_two");
      R.remove($.p, "tr_guard");
      R.remove($.p, "tr_base");
      R.remove($.p, "tr_weapon_kind");
      R.remove($.p, "tr_chaos_heal");
      return null;
    } finally { R.release($); }
  });
  c.declare("title_battle_save_splash", function rule_title_battle_save_splash(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","before"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_73"))) && R.bool(c.f.title_reward_has($.p, 73))))) {
        R.child(R.slot($, "p"), "nm").value = R.copy(c.f.htmlspecialchars(R.at($.p, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
        c.f.title_reward_half_hp(R.slot($, "p"), $.before);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "tr_73"))))) {
          c.f.player_save($.p);
          return null;
        }
      }
      $.hp = R.int(R.at($.p, "hp"));
      $.pid = R.int(R.at($.p, "pid"));
      $.para = R.copy(c.f.bin2hex(c.f.json_encode(R.at($.p, "clbpara"), c.constant("JSON_UNESCAPED_UNICODE"))));
      $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str($.hp) + "',clbpara=X'" + R.str($.para) + "' WHERE pid='" + R.str($.pid) + "'"));
      return null;
    } finally { R.release($); }
  });
  c.declare("title_battle_kill", function rule_title_battle_kill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","enemy"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "skillinfo"), R.slot(c.globals, "skillinfo"));
      if (R.bool((R.bool((R.bool(R.at($.p, "type")) || R.bool((R.cmp(R.at($.p, "hp"), 0) <= 0)))) || R.bool(R.eq(R.at($.p, "pid"), R.at($.enemy, "pid")))))) {
        return null;
      }
      R.alias(R.slot($, "c"), R.child(R.slot($, "p"), "clbpara"));
      $.type = R.int(R.at($.enemy, "type"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.type)) && R.bool(R.eq($.gamestate, 50)))) && R.bool(c.f.title_reward_has($.p, 80)))) && R.bool((R.cmp((R.lookup($.c, "tr_80_kills", true) ?? 0), 3) < 0))))) {
        R.child(R.slot($, "c"), "tr_80_kills").value = R.add((R.lookup($.c, "tr_80_kills", true) ?? 0), 1);
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), c.f.round(R.arithmetic(R.at($.p, "mhp"), "/", 4)))));
        R.modify(R.slot($,"log"),".",asActor("titleRestore",R.at($.p,"nm"))+"<br>");
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.type, 20) >= 0)) && R.bool((R.cmp($.type, 22) <= 0)))) && R.bool(c.f.title_reward_has($.p, 68)))) && R.bool((R.cmp((R.lookup($.c, "tr_68", true) ?? 0), 3) < 0))))) {
        R.child(R.slot($, "c"), "tr_68").value = R.add((R.lookup($.c, "tr_68", true) ?? 0), 1);
        R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
        c.f.title_reward_mastery(R.slot($, "p"), 25);
        R.modify(R.slot($,"log"),".",event("titleFireworks",{title:"⟪005649⟫",target:target(R.at($.p,"nm")),value:25})+"<br>");
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.type, 14)) && R.bool(c.f.title_reward_has($.p, 92)))) && R.bool(!R.eq((R.lookup($.c, "tr_92", true) ?? ""), "used", true)))) && R.bool(R.eq(R.at($.p, "pls"), R.at($.enemy, "pls"))))) && R.bool(R.eq(R.at($.p, "pgroup"), R.at($.enemy, "pgroup")))))) {
        R.child(R.slot($, "c"), "tr_92").value = R.dict(["pls", R.copy(R.at($.p, "pls")), "pgroup", R.copy(R.at($.p, "pgroup"))]);
        R.modify(R.slot($, "log"), ".", "⟪023968⟫<br>");
      }
      if (R.bool((R.bool(!R.bool($.type)) || R.bool(!R.bool(R.lookup($.p, "tr_weapon_kind")))))) {
        return null;
      }
      $.skill = R.copy((R.lookup($.skillinfo, R.at($.p, "tr_weapon_kind"), true) ?? ""));
      if (R.bool((R.bool((R.bool($.skill) && R.bool(c.f.title_reward_has($.p, 103)))) && R.bool(!R.bool(R.lookup(R.lookup($.c, "tr_103", true), $.skill)))))) {
        R.child(R.child(R.slot($, "c"), "tr_103"), $.skill).value = 1;
        c.f.title_reward_mastery(R.slot($, "p"), 10);
        R.modify(R.slot($,"log"),".",event("titleEveryone",{title:"⟪005762⟫",whose:possessive(R.at($.p,"nm")),value:10})+"<br>");
        if (R.bool(R.eq(c.f.count(R.at($.c, "tr_103")), 6))) {
          R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
          R.modify(R.slot($,"log"),".",asActor("titleSix",R.at($.p,"nm"))+"<br>");
        }
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.cmp($.type, 90) >= 0)) && R.bool((R.cmp($.type, 93) <= 0)))) && R.bool(c.f.title_reward_has($.p, 104)))) && R.bool(!R.bool(R.lookup($.c, "tr_104"))))) && R.bool((R.cmp(R.at($.p, "final_damage"), R.at($.enemy, "mhp")) >= 0))))) {
        R.child(R.slot($, "c"), "tr_104").value = 1;
        R.child(R.slot($, "p"), "hp").value = R.copy(c.f.min(R.at($.p, "mhp"), R.add(R.at($.p, "hp"), c.f.round(R.arithmetic(R.at($.p, "mhp"), "/", 2)))));
        R.child(R.slot($, "p"), "sp").value = R.copy(R.at($.p, "msp"));
        R.modify(R.slot($,"log"),".",asActor("titleLunch",R.at($.p,"nm"),{title:"⟪005765⟫"})+"<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("title_helmet_block", function rule_title_helmet_block(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(!R.eq((R.lookup($.p, "arh", true) ?? ""), "⟦i02168⟧", true)) || R.bool(!R.bool(R.lookup($.p, "arhs"))))) || R.bool(!R.bool(c.f.title_reward_has($.p, 107)))))) {
        return false;
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, true);
      R.modify(R.slot($, "log"), ".", "⟪023975⟫<br>");
      c.f.armor_hurt(R.slot($, "p"), "arh", 1);
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_search.func.php")), $, true, true);
  return 1;
}
