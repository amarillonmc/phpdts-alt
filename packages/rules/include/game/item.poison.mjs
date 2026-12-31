import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.poison.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_poison", function rule_item_poison(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.itmn)))));
      if (R.bool(!R.bool(c.f.club25_item_hide($.itmn, R.slot($, "data"))))) {
        return null;
      }
      if (R.bool((R.bool((R.bool(($.nick != null)) && R.bool(R.eq($.nick, 22)))) && R.bool((R.cmp(c.f.diceroll(99), 75) < 0))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021892⟫</span><br>");
        if (R.bool((R.bool(R.eq(c.f.substr($.itmk, 1, 1), "H")) || R.bool(R.eq(c.f.substr($.itmk, 1, 1), "B"))))) {
          $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.itme)));
        }
        if (R.bool((R.bool(R.eq(c.f.substr($.itmk, 1, 1), "S")) || R.bool(R.eq(c.f.substr($.itmk, 1, 1), "B"))))) {
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.itme)));
        }
        R.modify(R.slot($,"log"),".",event("poisonMeal",{item:'<span class="red">'+R.str($.itm)+'</span>',amount:'<span class="yellow">'+R.str($.itme)+'</span>'})+"<br>");
        if (R.bool(R.eq($.itm, "⟦i01127⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_weiqi").value = 1;
        }
        if (R.bool(R.eq($.itm, "⟦i00589⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_jelly").value = 1;
        }
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
            $.itme = R.copy(($.itms = 0));
          }
        }
        return null;
      }
      if (R.bool(c.f.set_skill_equipped($.data, "set_jc"))) {
        R.modify(R.slot($, "log"), ".", "⟪021896⟫1⟪001062⟫<br>");
        c.f.armor_hurt(R.slot($, "data"), "art", 1);
        if (R.bool((R.bool(!R.eq($.itms, $.nosta)) && R.bool((R.cmp(R.increment(R.slot($, "itms"), -1, false), 0) <= 0))))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
        }
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.itmk, "2"), 2, true))) {
        $.damage = R.copy(c.f.round((R.num($.itme) * R.num(2))));
      } else if (R.bool(R.eq(c.f.strpos($.itmk, "1"), 2, true))) {
        $.damage = R.copy(c.f.round((R.num($.itme) * R.num(1.5))));
      } else {
        $.damage = R.copy(c.f.round($.itme));
      }
      $.new_poison = R.eq(c.f.strpos($.inf, "p"), false, true);
      if (R.bool($.new_poison)) {
        R.modify(R.slot($, "inf"), ".", "p");
        R.remove($.clbpara, "c25_poison_owner");
        if (R.bool((R.bool(c.f.is_numeric($.itmsk)) && R.bool((R.cmp(c.f.intval($.itmsk), 0) > 0))))) {
          R.child(R.slot($, "clbpara"), "c25_poison_owner").value = R.copy(c.f.intval($.itmsk));
        }
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "skill")))) && R.bool(c.f.in_array("fireseed4", R.at(R.at($.data, "clbpara"), "skill")))))) {
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("poisonImmune",{name:$.name}))+'</span>'+"<br>");
        $.damage = 0;
      }
      if (R.bool(R.eq(c.f.intval($.club), 25))) {
        $.cfg = R.copy(c.f.club25_config());
        $.damage = R.copy(c.f.intval(c.f.round(R.arithmetic((R.num($.damage) * R.num(R.at($.cfg, "hazard_percent"))), "/", 100))));
      }
      if (R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))) {
        $.ruleset_damage = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "data"), "poison", $.damage));
        if (R.bool(!R.eq($.ruleset_damage, null, true))) {
          $.damage = R.copy(c.f.max(0, c.f.intval($.ruleset_damage)));
        }
      }
      R.modify(R.slot($, "hp"), "-", $.damage);
      $.poison_para = R.copy(c.f.get_itmpara((R.lookup($.data, (R.str("itmpara") + R.str($.itmn)), true) ?? "")));
      c.f.vanity_broadcast_sponsor($.itm, $.poison_para, "", true);
      if (R.bool((R.bool(!R.bool(R.lookup($.poison_para, "c25_poison_done"))) && R.bool((R.bool((R.cmp($.damage, 0) > 0)) || R.bool($.new_poison)))))) {
        R.child(R.slot($, "poison_para"), "c25_poison_done").value = 1;
        c.f.club25_item_write_para(R.child(R.slot($, "data"), (R.str("itmpara") + R.str($.itmn))), $.poison_para);
        c.f.club25_effect_reward(R.slot($, "data"), (R.bool(c.f.is_numeric($.itmsk)) ? c.f.intval($.itmsk) : 0), "food", $.damage, $.new_poison, $.itm);
      }
      if (R.bool((R.bool($.itmsk) && R.bool(c.f.is_numeric($.itmsk))))) {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid='" + R.str($.itmsk) + "'")));
        $.wdata = R.copy($.db.fetch_array($.result));
        R.modify(R.slot($,"log"),".",event("poisonOwner",{owner:'<span class="yellow">'+R.str(R.at($.wdata,"name"))+'</span>',food:'<span class="yellow">'+R.str($.itm)+'</span>',damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
        c.f.addnews($.now, "poison", $.name, R.at($.wdata, "name"), $.itm, $.nick);
      } else {
        R.modify(R.slot($,"log"),".",event("poisonWild",{food:'<span class="yellow">'+R.str($.itm)+'</span>',damage:'<span class="dmg">'+R.str($.damage)+'</span>'})+"<br>");
      }
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        c.f.club25_item_kill(R.slot($, "data"), (R.bool(c.f.is_numeric($.itmsk)) ? c.f.intval($.itmsk) : 0), $.itm, "poison");
        if (R.bool((R.cmp($.hp, 0) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021904⟫");
        }
      } else {
        if (R.bool(R.eq($.itm, "⟦i01127⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_weiqi").value = 1;
        }
        if (R.bool(R.eq($.itm, "⟦i00589⟧"))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "eat_jelly").value = 1;
        }
        if (R.bool((R.bool(R.eq($.itm, "⟦i01127⟧")) || R.bool(R.eq($.itm, "⟦i00589⟧"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.recovery.php")), $, true, true);
          c.f.title_reward_breakfast(R.slot($, "data"), $.itm);
        }
      }
      if (R.bool(!R.eq($.itms, $.nosta))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
  return 1;
}
