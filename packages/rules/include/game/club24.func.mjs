import {event} from "../../../engine/events.mjs"
import {target} from "../../../engine/combat-text.mjs"
// BUFFALO · include/game/club24.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("club24_config", function rule_club24_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.include(c.f.config("club24cfg", 1), $, false, false);
    return null;
  });
  c.declare("club24_places", function rule_club24_places(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","move"]);
    if (_args.length <= 1) $.move = false;
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.group = R.int(R.at($.data, "pgroup"));
      $.places = R.copy((R.bool((R.bool($.group) && R.bool((R.lookup($.hplsinfo, $.group) != null)))) ? c.f.array_keys(R.at($.hplsinfo, $.group)) : c.f.array_keys($.plsinfo)));
      if (R.bool(!R.bool($.group))) {
        const _loop1Source = $.hplsinfo;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.hidden = R.copy(_loop1Source[_loop1Key]);
          $.places = R.copy(c.f.array_diff($.places, c.f.array_keys($.hidden)));
        }
      }
      $.allowed = R.record();
      const _loop2Source = $.places;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.place = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_numeric($.place))) || R.bool((R.cmp($.place, 0) < 0)))) || R.bool(R.eq($.place, 254))))) {
          continue _loop2;
        }
        if (R.bool($.move)) {
          if (R.bool(R.eq($.place, R.at($.data, "pls")))) {
            continue _loop2;
          }
          if (R.bool((R.bool((R.bool(!R.bool($.group)) && R.bool(!R.bool($.hack)))) && R.bool((R.cmp(c.f.array_search($.place, $.arealist), $.areanum) <= 0))))) {
            continue _loop2;
          }
          if (R.bool((R.bool(c.f.function_exists("ruleset_move_allowed_hook")) && R.bool(!R.bool(c.f.ruleset_move_allowed_hook(R.slot($, "data"), $.place)))))) {
            continue _loop2;
          }
        }
        R.child(R.slot($, "allowed")).value = R.int($.place);
      }
      return $.allowed;
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_remote_npc", function rule_club24_remote_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","target","corpse"]);
    if (_args.length <= 2) $.corpse = false;
    $.available = (R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)) || R.bool((R.bool((R.bool((R.bool($.corpse) && R.bool(c.f.in_array(R.at($.data, "action"), R.list(["corpse", "focus"]), true)))) && R.bool(R.eq(R.at($.data, "bid"), R.at($.target, "pid"))))) && R.bool(R.eq(R.at($.target, "bid"), R.at($.data, "pid"))))));
    return (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.data, "club"), 24)) && R.bool((R.cmp(R.at($.target, "type"), 0) > 0)))) && R.bool($.available))) && R.bool(R.eq(R.int(R.at($.data, "pgroup")), R.int(R.at($.target, "pgroup")))))) && R.bool(c.f.in_array(R.int(R.at($.target, "pls")), c.f.club24_places($.data), true)));
    return null;
  });
  c.declare("club24_item_exempt", function rule_club24_item_exempt(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","kind"]);
    $.cfg = R.copy(c.f.club24_config());
    return (R.bool((R.bool((R.bool(R.eq($.kind, "ZB")) || R.bool(R.eq($.kind, "VS")))) || R.bool(R.eq(c.objects.position($.name, "songbook"), 0, true)))) || R.bool(c.f.in_array($.name, R.at($.cfg, "exempt_items"), true)));
    return null;
  });
  c.declare("club24_roll_item", function rule_club24_roll_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","slot","lock","attributes"], [0]);
    if (_args.length <= 2) $.lock = "";
    if (_args.length <= 3) $.attributes = true;
    try {
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      $.kind = R.copy(R.at($.data, (R.str("itmk") + R.str($.slot))));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot))))) || R.bool(!R.bool(c.f.preg_match("/^[WDAHP]/", $.kind))))) || R.bool(c.f.club24_item_exempt(R.at($.data, (R.str("itm") + R.str($.slot))), $.kind))))) {
        return false;
      }
      $.cfg = R.copy(c.f.club24_config());
      if (R.bool(!R.eq($.lock, "E"))) {
        R.child(R.slot($, "data"), (R.str("itme") + R.str($.slot))).value = R.copy(c.f.rand(1, c.f.max(1, R.int(c.f.min(4294967295, (R.num(R.at($.data, (R.str("itme") + R.str($.slot)))) * R.num(R.at($.cfg, "item_effect_mult"))))))));
      }
      if (R.bool((R.bool(!R.eq($.lock, "D")) && R.bool(!R.eq(R.at($.data, (R.str("itms") + R.str($.slot))), $.nosta, true))))) {
        R.child(R.slot($, "data"), (R.str("itms") + R.str($.slot))).value = R.copy(c.f.rand(1, c.f.max(1, R.int(c.f.min(9999999999, (R.num(R.at($.data, (R.str("itms") + R.str($.slot)))) * R.num(R.at($.cfg, "item_durability_mult"))))))));
      }
      if (R.bool((R.bool((R.bool($.attributes) && R.bool(!R.eq($.lock, "S")))) && R.bool(c.f.preg_match("/^[WDA]/", $.kind))))) {
        $.old = R.copy(c.f.get_itmsk_array(R.at($.data, (R.str("itmsk") + R.str($.slot)))));
        $.bound = R.copy((R.bool(c.f.in_array("v", $.old, true)) ? "v" : ""));
        $.key = R.copy((R.bool(R.eq(R.at($.kind, 0), "W")) ? "weapon_attrs" : (R.bool(R.eq(R.at($.kind, 0), "D")) ? "armor_attrs" : "accessory_attrs")));
        $.pool = R.copy(c.f.array_values(c.f.array_diff(c.f.array_unique(c.f.str_split(R.at($.cfg, $.key))), R.list(["X", "v"]))));
        c.f.shuffle(R.slot($, "pool"));
        $.count = R.copy(c.f.max(1, c.f.count(c.f.array_diff($.old, R.list(["v"])))));
        R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.slot))).value = (R.str(c.f.implode("", c.f.array_slice($.pool, 0, $.count))) + R.str($.bound));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_item_signature", function rule_club24_item_signature(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.item = R.record();
    const _loop3Source = R.list(["itm", "itmk", "itme", "itms", "itmsk"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.key = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "item")).value = R.str(R.at($.data, (R.str($.key) + R.str("0"))));
    }
    R.child(R.slot($, "item")).value = R.copy(c.f.get_itmpara(R.at($.data, "itmpara0")));
    return c.f.sha1(c.f.json_encode($.item, c.constant("JSON_UNESCAPED_UNICODE")));
    return null;
  });
  c.declare("club24_pickup", function rule_club24_pickup(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","source"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.eq((R.lookup($.data, "club", true) ?? 0), 24)) || R.bool(!R.bool(R.lookup($.data, "itms0")))))) {
        return null;
      }
      if (R.bool(R.eq((R.lookup(R.lookup($.data, "clbpara", true), "c24_pickup", true) ?? ""), c.f.club24_item_signature($.data), true))) {
        return null;
      }
      if (R.bool(c.f.club24_roll_item(R.slot($, "data"), 0, "", !R.eq($.source, "mix")))) {
        R.modify(R.slot($, "log"), ".", "⟪019370⟫<br>");
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "c24_pickup").value = R.copy(c.f.club24_item_signature($.data));
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_shop_price", function rule_club24_shop_price(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["price","data","reroll"], [1]);
    if (_args.length <= 2) $.reroll = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.eq(R.at($.data, "club"), 24))) {
        return $.price;
      }
      if (R.bool((R.bool($.reroll) || R.bool(!R.bool((R.lookup(R.lookup($.data, "clbpara", true), "c24_shopmult") != null)))))) {
        $.cfg = R.copy(c.f.club24_config());
        $.mult = R.arithmetic(c.f.rand(R.int(c.f.round((R.num(R.at($.cfg, "shop_mult_min")) * R.num(100)))), R.int(c.f.round((R.num(R.at($.cfg, "shop_mult_max")) * R.num(100))))), "/", 100);
        R.child(R.child(R.slot($, "data"), "clbpara"), "c24_shopmult").value = R.copy($.mult);
        if (R.bool($.reroll)) {
          if (R.bool((R.cmp($.mult, 0.5) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("priceBargain",{rate:$.mult}))+'</span>'+"<br>");
          } else if (R.bool((R.cmp($.mult, 0.9) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("priceReduced",{rate:$.mult}))+'</span>'+"<br>");
          } else if (R.bool((R.cmp($.mult, 1.1) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("priceEven",{rate:$.mult}))+'</span>'+"<br>");
          } else if (R.bool((R.cmp($.mult, 1.5) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("priceRise",{rate:$.mult}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("priceSurge",{rate:$.mult}))+'</span>'+"<br>");
          }
        }
      }
      return c.f.max(1, R.int(c.f.ceil((R.num($.price) * R.num(R.at(R.at($.data, "clbpara"), "c24_shopmult"))))));
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_allin_factor", function rule_club24_allin_factor(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool((R.bool((R.bool(!R.eq(R.at($.data, "club"), 24)) || R.bool(!R.bool(c.f.get_skilllvl("c24_allin", $.data))))) || R.bool(!R.bool(c.f.get_skillpara("c24_allin", "active", R.at($.data, "clbpara"))))))) {
      return 1;
    }
    $.cfg = R.copy(c.f.club24_config());
    $.factor = R.arithmetic(c.f.rand(R.int(c.f.round((R.num(R.at($.cfg, "allin_fluc_min")) * R.num(100)))), R.int(c.f.round((R.num(R.at($.cfg, "allin_fluc_max")) * R.num(100))))), "/", 100);
    return (R.bool((R.cmp(c.f.rand(1, 100), R.at($.cfg, "allin_neg_pct")) <= 0)) ? (-R.num($.factor)) : $.factor);
    return null;
  });
  c.declare("club24_upgrade", function rule_club24_upgrade(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"], [1]);
    try {
      $.cfg = R.copy(c.f.club24_config());
      $.level = R.add(c.f.get_skilllvl($.sk, $.data), 1);
      $.gains = R.dict([
        "c24_verdict", R.dict([1, R.dict(["faces", 1]), 2, R.dict(["faces", 1]), 3, R.dict(["rageback", 10])]),
        "c24_roulette", R.dict([2, R.dict(["chambers", 1]), 3, R.dict(["chambers", 1])]),
        "c24_gamble", R.dict([2, R.dict(["rerolls", 1]), 3, R.dict(["ragecut", (R.num(R.at($.cfg, "gamble_rage")) - R.num(R.at($.cfg, "gamble_rage_lv3")))])]),
        "c24_reforge", R.dict([3, R.dict(["ragecut", (R.num(R.at($.cfg, "reforge_rage")) - R.num(R.at($.cfg, "reforge_rage_lv3")))])])
      ]);
      if (R.bool((R.lookup(R.lookup($.gains, $.sk, true), $.level) != null))) {
        $.factor = R.copy(c.f.club24_allin_factor($.data));
        const _loop4Source = R.at(R.at($.gains, $.sk), $.level);
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.key = _loop4Key;
          $.gain = R.copy(_loop4Source[_loop4Key]);
          R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "skillpara"), $.sk), $.key).value = R.add(c.f.get_skillpara($.sk, $.key, R.at($.data, "clbpara")), R.int(c.f.round((R.num($.gain) * R.num($.factor)))));
        }
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_skill_rage", function rule_club24_skill_rage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    $.cfg = R.copy(c.f.club24_config());
    if (R.bool(R.eq($.sk, "c24_roulette"))) {
      return R.at($.cfg, "roulette_rage");
    }
    if (R.bool((R.bool(R.eq($.sk, "c24_coin")) || R.bool(R.eq($.sk, "c24_dice"))))) {
      return 10;
    }
    $.base = R.copy((R.bool(R.eq($.sk, "c24_gamble")) ? R.at($.cfg, "gamble_rage") : R.at($.cfg, "reforge_rage")));
    return c.f.max(0, (R.num($.base) - R.num(c.f.get_skillpara($.sk, "ragecut", R.at($.data, "clbpara")))));
    return null;
  });
  c.declare("club24_skill", function rule_club24_skill(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data","input"], [1]);
    if (_args.length <= 2) $.input = "";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.data, "club"), 24)) || R.bool(R.at($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(c.f.check_skill_unlock($.sk, $.data))))) {
        R.modify(R.slot($, "log"), ".", "⟪019377⟫<br>");
        return 0;
      }
      if (R.bool(R.eq($.sk, "c24_allin"))) {
        $.active = !R.bool(c.f.get_skillpara($.sk, "active", R.at($.data, "clbpara")));
        c.f.set_skillpara($.sk, "active", R.int($.active), R.child(R.slot($, "data"), "clbpara"));
        R.modify(R.slot($, "log"), ".", (R.bool($.active) ? "⟪019378⟫<br>" : "⟪019379⟫<br>"));
        return 1;
      }
      if (R.bool(!R.bool(c.f.in_array($.sk, R.list(["c24_reforge", "c24_coin", "c24_dice"]), true)))) {
        return 0;
      }
      $.cost = R.copy(c.f.club24_skill_rage($.sk, $.data));
      if (R.bool((R.cmp(R.at($.data, "rage"), $.cost) < 0))) {
        R.modify(R.slot($,"log"),".",event("wheelCost",{rage:$.cost})+"<br>");
        return 0;
      }
      if (R.bool(R.eq($.sk, "c24_reforge"))) {
        if (R.bool((R.bool(!R.bool(c.f.is_string($.input))) || R.bool(!R.bool(c.f.preg_match("/^([0-6])(?:\\s*([EDS]))?$/i", c.f.trim($.input), R.slot($, "match"))))))) {
          R.modify(R.slot($, "log"), ".", "⟪019382⟫0～6⟪019383⟫E、D⟪000650⟫S⟪019384⟫3E⟪025703⟫<br>");
          return 0;
        }
        $.slot = R.int(R.at($.match, 1));
        $.lock = R.copy((R.bool((R.lookup($.match, 2) != null)) ? c.f.strtoupper(R.at($.match, 2)) : ""));
        if (R.bool((R.bool($.lock) && R.bool((R.cmp(c.f.get_skilllvl($.sk, $.data), 2) < 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪019385⟫<br>");
          return 0;
        }
        if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.slot))))) || R.bool(!R.bool(c.f.preg_match("/^[WDA]/", R.at($.data, (R.str("itmk") + R.str($.slot)))))))) || R.bool(c.f.club24_item_exempt(R.at($.data, (R.str("itm") + R.str($.slot))), R.at($.data, (R.str("itmk") + R.str($.slot)))))))) {
          R.modify(R.slot($, "log"), ".", "⟪019386⟫<br>");
          return 0;
        }
        c.f.club24_roll_item(R.slot($, "data"), $.slot, $.lock);
        if (R.bool(R.eq($.slot, 0))) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "c24_pickup").value = R.copy(c.f.club24_item_signature($.data));
        }
        R.modify(R.slot($,"log"),".",event("wheelRoll",{item:R.at($.data,"itm"+R.str($.slot))})+"<br>");
      } else {
        if (R.bool(R.eq($.sk, "c24_coin"))) {
          $.face = R.copy((R.bool(c.f.rand(0, 1)) ? "⟪019389⟫" : "⟪019390⟫"));
          $.message = ("⟪019391⟫" + R.str(R.at($.data, "name")) + "⟪019392⟫" + R.str($.face));
        } else {
          $.dice = R.copy(c.f.rand(1, 20));
          $.message = ("⟪019393⟫" + R.str(R.at($.data, "name")) + "⟪019394⟫ D20——【" + R.str($.dice) + "】！");
          if (R.bool(R.eq($.dice, 20))) {
            R.modify(R.slot($, "message"), ".", "⟪019395⟫");
          }
          if (R.bool(R.eq($.dice, 1))) {
            R.modify(R.slot($, "message"), ".", "⟪019396⟫");
          }
        }
        $.db.array_insert((R.str($.tablepre) + R.str("chat")), R.dict(["type", "0", "time", R.copy($.now), "send", R.copy(R.at($.data, "name")), "recv", "", "msg", R.copy($.message)]));
        R.modify(R.slot($, "log"), ".", (R.str(c.f.htmlspecialchars($.message, c.constant("ENT_QUOTES"), "UTF-8")) + R.str("<br>")));
      }
      R.modify(R.child(R.slot($, "data"), "rage"), "-", $.cost);
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_verdict", function rule_club24_verdict(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","damage"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(R.at($.pa, "club"), 24)) || R.bool(R.at($.pa, "type")))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "is_counter")))))) || R.bool(!R.bool(!R.bool(R.lookup($.pa, "c24_verdict_done")))))) || R.bool(c.f.check_skill_unlock("c24_verdict", $.pa))))) {
        return $.damage;
      }
      R.child(R.slot($, "pa"), "c24_verdict_done").value = true;
      $.dice = R.copy(c.f.rand(1, 6));
      $.text = ("⟪019397⟫" + R.str($.dice) + "】！");
      if (R.bool(R.eq($.dice, 1))) {
        $.damage = R.int(c.f.floor(R.arithmetic($.damage, "/", 2)));
        R.child(R.slot($, "pa"), "rage").value = R.copy(c.f.max(0, c.f.min(255, R.add(R.at($.pa, "rage"), c.f.get_skillpara("c24_verdict", "rageback", R.at($.pa, "clbpara"))))));
        R.modify(R.slot($, "text"), ".", "⟪019398⟫");
      } else if (R.bool((R.cmp($.dice, (R.num(6) - R.num(c.f.get_skillpara("c24_verdict", "faces", R.at($.pa, "clbpara"))))) > 0))) {
        R.child(R.slot($, "pa"), "c24_rapid").value = true;
        R.modify(R.slot($, "text"), ".", "⟪019399⟫");
      } else {
        R.modify(R.slot($, "text"), ".", "⟪019400⟫");
      }
      R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str($.text))) + R.str("</span><br>")));
      if (R.bool(!R.bool(R.at($.pd, "type")))) {
        R.child(R.slot($, "pd"), "logsave").value = (R.str((R.str((R.lookup($.pd, "logsave", true) ?? "")) + R.str($.text))) + R.str("<br>"));
      }
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("club24_battle_damage", function rule_club24_battle_damage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.eq(R.at($.pa, "club"), 24))) {
        return null;
      }
      if (R.bool((R.lookup($.pa, "bskill_c24_roulette") != null))) {
        $.cfg = R.copy(c.f.club24_config());
        $.sides = R.copy(c.f.max(2, (R.num(6) - R.num(c.f.get_skillpara("c24_roulette", "chambers", R.at($.pa, "clbpara"))))));
        $.dice = R.copy(c.f.rand(1, $.sides));
        if (R.bool(R.eq(R.at($.pa, "wep_kind"), "N"))) {
          $.cap = R.copy(R.at($.cfg, "roulette_unarmed_cap"));
          $.damage = R.copy(c.f.rand(c.f.min($.cap, c.f.max(0, R.int(R.at($.pa, "att")))), $.cap));
        } else {
          $.damage = R.copy(c.f.rand(c.f.max(0, R.int(c.f.round((R.num(R.at($.pa, "wepe")) * R.num(R.at($.cfg, "roulette_mult_low")))))), c.f.max(0, R.int(c.f.round((R.num(R.at($.pa, "wepe")) * R.num(R.at($.cfg, "roulette_mult_high"))))))));
        }
        R.child(R.slot($, "pa"), "c24_selfshot").value = !R.eq($.dice, $.sides);
        R.modify(R.slot($,"log"),".",(R.bool(R.at($.pa,"c24_selfshot"))?event("battleOwnShot",{number:$.dice}):event("battleLuckyShot",{number:$.dice,target:target(R.at($.pd,"nm"))}))+"<br>");
        return $.damage;
      }
      if (R.bool((R.lookup($.pa, "bskill_c24_gamble") != null))) {
        R.child(R.slot($, "pa"), "base_att").value = R.copy(c.f["revattr\\get_base_att"](R.slot($, "pa"), R.slot($, "pd"), $.active));
        $.target = R.copy($.pd);
        R.child(R.slot($, "target"), "base_def").value = 1;
        $.base = R.copy(c.f.max(0, R.int(R.add(c.f["revattr\\get_original_dmg_rev"](R.slot($, "pa"), R.slot($, "target"), $.active), c.f["revattr\\get_original_fix_dmg_rev"](R.slot($, "pa"), R.slot($, "target"), $.active)))));
        $.rolled = R.copy(c.f.diceroll($.base));
        $.rerolls = R.copy(c.f.get_skillpara("c24_gamble", "rerolls", R.at($.pa, "clbpara")));
        _loop5: for (($.i = 0); R.bool(((R.cmp($.i, c.f.abs($.rerolls)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.next = R.copy(c.f.diceroll($.base));
          $.rolled = R.copy((R.bool((R.cmp($.rerolls, 0) > 0)) ? c.f.max($.rolled, $.next) : c.f.min($.rolled, $.next)));
        }
        R.modify(R.slot($,"log"),".",event("highStakes",{base:$.base,rolled:$.rolled})+"<br>");
        return $.rolled;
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
