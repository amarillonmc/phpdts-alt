import {anotherView} from "../../../../../engine/replay-view.mjs"
import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ANOTHER/include/another.ui.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_ui_open_form", function rule_another_ui_open_form(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["action","fields","class"]);
    if (_args.length <= 1) $.fields = R.record();
    if (_args.length <= 2) $.class = "";
    $.fields = R.copy(c.f.array_merge(R.dict(["action", R.copy($.action), "seq", R.copy(R.at(c.globals, "another_ui_seq")), "csrf", R.copy(R.at(c.globals, "another_ui_csrf"))]), $.fields));
    $.html = (R.str((R.str("<form method=\"post\" action=\"command.php\" data-another-action class=\"") + R.str(c.f.another_html($.class)))) + R.str("\">"));
    const _loop1Source = $.fields;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.value = R.copy(_loop1Source[_loop1Key]);
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<input type=\"hidden\" name=\"") + R.str(c.f.another_html($.key)))) + R.str("\" value=\""))) + R.str(c.f.another_html($.value)))) + R.str("\">")));
    }
    return $.html;
    return null;
  });
  c.declare("another_ui_action", function rule_another_ui_action(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["action","label","fields","class","disabled"]);
    if (_args.length <= 2) $.fields = R.record();
    if (_args.length <= 3) $.class = "";
    if (_args.length <= 4) $.disabled = false;
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str(c.f.another_ui_open_form($.action, $.fields, "an-inline")) + R.str("<button type=\"submit\" class=\""))) + R.str(c.f.another_html($.class)))) + R.str("\""))) + R.str((R.bool($.disabled) ? " disabled" : "")))) + R.str(">"))) + R.str(c.f.another_html($.label)))) + R.str("</button></form>"));
    return null;
  });
  c.declare("another_ui_time", function rule_another_ui_time(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["seconds"]);
    $.seconds = R.copy(c.f.max(0, R.int($.seconds)));
    return c.f.sprintf("%02d:%02d", c.f.floor(R.arithmetic($.seconds, "/", 60)), R.arithmetic($.seconds, "%", 60));
    return null;
  });
  c.declare("another_ui_preset", function rule_another_ui_preset(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name"]);
    $.trees = R.copy((R.bool(R.eq($.name, "support", true)) ? R.list(["P", "C", "I"]) : (R.bool(R.eq($.name, "escape", true)) ? R.list(["A", "E", "L"]) : R.list(["S", "E", "A"]))));
    $.points = R.record();
    const _loop2Source = c.f.another_talent_definitions();
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.id = _loop2Key;
      $.def = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(c.f.in_array(R.at($.def, "tree"), $.trees, true))) {
        R.child(R.slot($, "points"), $.id).value = R.copy(R.at($.def, "max"));
      }
    }
    if (R.bool(R.eq($.name, "support", true))) {
      R.child(R.slot($, "points"), "E1").value = 5;
    } else if (R.bool(R.eq($.name, "escape", true))) {
      R.child(R.slot($, "points"), "P1").value = 3;
      R.child(R.slot($, "points"), "P2").value = 1;
      R.child(R.slot($, "points"), "C2").value = 1;
    } else {
      R.child(R.slot($, "points"), "P1").value = 3;
      R.child(R.slot($, "points"), "P2").value = 1;
      R.child(R.slot($, "points"), "L4").value = 1;
    }
    return $.points;
    return null;
  });
  c.declare("another_ui_item_line", function rule_another_ui_item_line(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    return (R.str((R.str((R.str((R.str((R.str((R.str("<strong>") + R.str(c.f.another_html(R.at($.item, "name"))))) + R.str("</strong><span class=\"an-count\">×"))) + R.str(R.int(R.at($.item, "count"))))) + R.str("</span><small>"))) + R.str(c.f.another_html(c.f.another_item_description($.item))))) + R.str("</small>"));
    return null;
  });
  c.declare("another_ui_portrait", function rule_another_ui_portrait(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (R.bool(R.at($.p, "type"))) {
      $.role = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "another", true), "npc_role") != null)) ? R.at(R.at(R.at($.p, "clbpara"), "another"), "npc_role") : "grunt"));
      if (R.bool(!R.bool(c.f.in_array($.role, R.list(["grunt", "elite", "hunter", "poisoner", "engineer", "mirror"]), true)))) {
        $.role = "grunt";
      }
      return (R.str((R.str("gamedata/ruleset/ANOTHER/img/") + R.str($.role))) + R.str(".svg"));
    }
    $.gd = R.copy((R.bool((R.bool((R.lookup($.p, "gd") != null)) && R.bool(R.eq(R.at($.p, "gd"), "f", true)))) ? "f" : "m"));
    return (R.str((R.str((R.str((R.str("img/") + R.str($.gd))) + R.str("_"))) + R.str(c.f.max(0, R.int(R.at($.p, "icon")))))) + R.str(".gif"));
    return null;
  });
  c.declare("another_ui_join", function rule_another_ui_join(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["csrf","room","error"]);
    $.cfg = R.copy(c.f.another_config());
    $.defs = R.copy(c.f.another_talent_definitions());
    $.names = R.dict(["S", "⟪007658⟫", "P", "⟪001656⟫", "E", "⟪007659⟫", "C", "⟪007660⟫", "I", "⟪007661⟫", "A", "⟪007662⟫", "L", "⟪007663⟫"]);
    c.f.ob_start();
    c.emit("<section class=\"an-panel an-intro\"><div class=\"an-kicker\">⟪007664⟫</div><h1>⟪007665⟫</h1>");
    const _loop3Source = R.at(R.at($.cfg, "story"), "intro");
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.paragraph = R.copy(_loop3Source[_loop3Key]);
      c.emit((R.str((R.str("<p>") + R.str(c.f.another_html($.paragraph)))) + R.str("</p>")));
    }
    c.emit("<div class=\"an-callout\">⟪007666⟫</div></section>");
    if (R.bool(!R.eq($.error, "", true))) {
      c.emit((R.str((R.str("<div class=\"an-error\" role=\"alert\">") + R.str(c.f.another_html($.error)))) + R.str("</div>")));
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.room, "entry_closed")))) || R.bool(!R.bool(!R.bool(R.lookup($.room, "result"))))))) {
      c.emit("<section class=\"an-panel\"><h2>⟪007667⟫</h2><p>⟪007668⟫</p><a href=\"index.php\">⟪007669⟫</a></section>");
      return c.f.ob_get_clean();
    }
    c.emit((R.str((R.str("<form method=\"post\" action=\"valid.php\" id=\"an-join\"><input type=\"hidden\" name=\"csrf\" value=\"") + R.str(c.f.another_html($.csrf)))) + R.str("\">")));
    c.emit("<section class=\"an-panel\"><h2>⟪007670⟫</h2><div class=\"an-control-choice\"><label><input type=\"radio\" name=\"controls\" value=\"1\" checked> ⟪007671⟫</label><label><input type=\"radio\" name=\"controls\" value=\"2\"> ⟪007672⟫</label></div><p class=\"an-muted\">⟪007673⟫</p></section>");
    _loop4: for (($.slot = 1); R.bool(((R.cmp($.slot, 2) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      $.preset = R.copy(c.f.another_ui_preset((R.bool(R.eq($.slot, 1, true)) ? "melee" : "support")));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<section class=\"an-panel an-build\" data-build=\"") + R.str($.slot))) + R.str("\""))) + R.str((R.bool(R.eq($.slot, 2, true)) ? " hidden" : "")))) + R.str("><div class=\"an-panel-heading\"><h2>⟪007366⟫ "))) + R.str($.slot))) + R.str(" ⟪007674⟫</h2><strong class=\"an-budget\" data-budget=\""))) + R.str($.slot))) + R.str("\">35 / 35</strong></div>")));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-preset-row\"><span>⟪007675⟫</span><button type=\"button\" data-preset=\"melee\" data-build-target=\"") + R.str($.slot))) + R.str("\">⟪007676⟫</button><button type=\"button\" data-preset=\"support\" data-build-target=\""))) + R.str($.slot))) + R.str("\">⟪007677⟫</button><button type=\"button\" data-preset=\"escape\" data-build-target=\""))) + R.str($.slot))) + R.str("\">⟪007678⟫</button><button type=\"button\" data-preset=\"clear\" data-build-target=\""))) + R.str($.slot))) + R.str("\">⟪007679⟫</button></div>")));
      c.emit("<p class=\"an-muted\">⟪007680⟫</p><div class=\"an-trees\">");
      const _loop5Source = $.names;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.tree = _loop5Key;
        $.name = R.copy(_loop5Source[_loop5Key]);
        c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<details class=\"an-tree\" data-tree=\"") + R.str($.tree))) + R.str("\" id=\"build"))) + R.str($.slot))) + R.str($.tree))) + R.str("\" open><summary><b>"))) + R.str($.tree))) + R.str("</b> "))) + R.str($.name))) + R.str(" <span data-tree-budget>0 / 10</span></summary>")));
        const _loop6Source = $.defs;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.id = _loop6Key;
          $.def = R.copy(_loop6Source[_loop6Key]);
          if (R.bool(R.eq(R.at($.def, "tree"), $.tree, true))) {
            c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<label class=\"an-talent") + R.str((R.bool(!R.bool(!R.bool(R.lookup($.def, "ultimate")))) ? " an-ultimate" : "")))) + R.str("\"><span><strong>"))) + R.str(c.f.another_html(R.at($.def, "name"))))) + R.str("</strong><small>"))) + R.str(c.f.another_html(R.at($.def, "text"))))) + R.str("</small></span><select name=\"talents"))) + R.str($.slot))) + R.str("["))) + R.str($.id))) + R.str("]\" data-talent=\""))) + R.str($.id))) + R.str("\" data-tree=\""))) + R.str($.tree))) + R.str("\" data-ultimate=\""))) + R.str((R.bool(!R.bool(!R.bool(R.lookup($.def, "ultimate")))) ? "1" : "0")))) + R.str("\" aria-label=\""))) + R.str(c.f.another_html(R.at($.def, "name"))))) + R.str("⟪007681⟫\">")));
            _loop7: for (($.level = 0); R.bool(((R.cmp($.level, R.at($.def, "max")) <= 0))); R.increment(R.slot($, "level"), 1, true)) {
              c.tick();
              c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<option value=\"") + R.str($.level))) + R.str("\""))) + R.str((R.bool(R.eq((R.bool((R.lookup($.preset, $.id) != null)) ? R.at($.preset, $.id) : 0), $.level, true)) ? " selected" : "")))) + R.str(">"))) + R.str($.level))) + R.str("</option>")));
            }
            c.emit("</select></label>");
          }
        }
        c.emit("</details>");
      }
      c.emit("</div><p class=\"an-build-error\" data-build-error aria-live=\"polite\"></p></section>");
    }
    c.emit("<div class=\"an-join-submit\"><button class=\"an-primary\" type=\"submit\">⟪007682⟫ AN:OTHER</button><span>⟪007683⟫</span></div></form>");
    return c.f.ob_get_clean();
    return null;
  });
  c.declare("another_ui_map", function rule_another_ui_map(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["cfg","room","actor"]);
    $.current = R.int(R.at($.actor, "pls"));
    $.closed = R.copy((R.bool((R.lookup($.room, "closed") != null)) ? R.at($.room, "closed") : R.record()));
    $.neighbors = R.copy(R.at(R.at(R.at($.cfg, "maps"), $.current), "neighbors"));
    c.f.ob_start();
    c.emit("<details class=\"an-panel an-map-panel\" id=\"an-full-map\"><summary>⟪007684⟫ <span>⟪007685⟫</span></summary><div class=\"an-map-scroll\"><svg viewBox=\"0 0 1240 640\" role=\"img\" aria-label=\"⟪007686⟫\">");
    const _loop8Source = R.at($.cfg, "edges");
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.edge = R.copy(_loop8Source[_loop8Key]);
      $.a = R.copy(R.at(R.at($.cfg, "maps"), R.at($.edge, 0)));
      $.b = R.copy(R.at(R.at($.cfg, "maps"), R.at($.edge, 1)));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<line x1=\"") + R.str(R.at($.a, "x")))) + R.str("\" y1=\""))) + R.str(R.at($.a, "y")))) + R.str("\" x2=\""))) + R.str(R.at($.b, "x")))) + R.str("\" y2=\""))) + R.str(R.at($.b, "y")))) + R.str("\" class=\""))) + R.str((R.bool((R.bool(c.f.in_array(R.at($.edge, 0), $.closed, true)) || R.bool(c.f.in_array(R.at($.edge, 1), $.closed, true)))) ? "closed" : "")))) + R.str("\"/>")));
    }
    const _loop9Source = R.at($.cfg, "maps");
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.id = _loop9Key;
      $.map = R.copy(_loop9Source[_loop9Key]);
      $.blocked = R.copy(c.f.in_array($.id, $.closed, true));
      $.move = (R.bool((R.bool((R.bool(!R.bool(R.lookup($.room, "result"))) && R.bool((R.cmp(R.at($.actor, "hp"), 0) > 0)))) && R.bool(!R.bool($.blocked)))) && R.bool(c.f.in_array($.id, $.neighbors, true)));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<g class=\"an-map-node") + R.str((R.bool(R.eq($.id, $.current, true)) ? " current" : "")))) + R.str((R.bool($.blocked) ? " closed" : "")))) + R.str((R.bool($.move) ? " available" : "")))) + R.str("\""))) + R.str((R.bool($.move) ? (R.str((R.str((R.str((R.str(" data-another-move=\"") + R.str($.id))) + R.str("\" role=\"button\" tabindex=\"0\" aria-label=\"⟪007687⟫"))) + R.str(c.f.another_html(R.at($.map, "name"))))) + R.str("\"")) : "")))) + R.str("><circle cx=\""))) + R.str(R.at($.map, "x")))) + R.str("\" cy=\""))) + R.str(R.at($.map, "y")))) + R.str("\" r=\"16\"/><text x=\""))) + R.str(R.at($.map, "x")))) + R.str("\" y=\""))) + R.str(R.add(R.at($.map, "y"), 5)))) + R.str("\" class=\"an-node-id\">"))) + R.str(c.f.sprintf("%02d", $.id)))) + R.str("</text><text x=\""))) + R.str(R.at($.map, "x")))) + R.str("\" y=\""))) + R.str(R.add(R.at($.map, "y"), 34)))) + R.str("\">"))) + R.str(c.f.another_html(R.at($.map, "name"))))) + R.str("</text></g>")));
    }
    c.emit("</svg></div><p class=\"an-muted\">⟪007688⟫</p></details>");
    return c.f.ob_get_clean();
    return null;
  });
  c.declare("another_ui_inventory", function rule_another_ui_inventory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","alive"]);
    $.catalog = R.copy(c.f.another_item_catalog());
    $.cfg = R.copy(c.f.another_items_config());
    c.f.ob_start();
    c.emit("<section class=\"an-panel\" id=\"an-inventory\"><h2>⟪007689⟫</h2><div class=\"an-inventory\">");
    $.slots = c.table("ANOTHER/extra/another.ui","slots");
    const _loop10Source = $.slots;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.slot = _loop10Key;
      $.label = R.copy(_loop10Source[_loop10Key]);
      $.item = R.copy(c.f.another_item_get($.actor, $.slot));
      $.present = R.copy(c.f.another_item_present($.item));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.present)) && R.bool(!R.bool(c.f.is_int($.slot))))) && R.bool(!R.eq($.slot, "wep", true)))) && R.bool(!R.eq($.slot, "arb", true))))) {
        continue _loop10;
      }
      c.emit((R.str((R.str("<div class=\"an-item\"><span class=\"an-slot\">") + R.str($.label))) + R.str("</span>")));
      if (R.bool(!R.bool($.present))) {
        c.emit("<span class=\"an-muted\">⟪007696⟫</span></div>");
        continue _loop10;
      }
      c.emit(c.f.another_ui_item_line($.item));
      if (R.bool($.alive)) {
        $.id = R.copy(c.f.another_item_id($.item));
        $.def = R.copy((R.bool((R.lookup($.catalog, $.id) != null)) ? R.at($.catalog, $.id) : R.record()));
        c.emit("<div class=\"an-item-actions\">");
        if (R.bool(c.f.is_int($.slot))) {
          if (R.bool(c.f.in_array(R.at($.item, "kind"), R.list(["WK", "WG", "WC", "DB", "DH", "DA", "DF", "A"]), true))) {
            c.emit(c.f.another_ui_action("equip", "⟪007697⟫", R.dict(["slot", R.copy($.slot)])));
          }
          if (R.bool((R.bool((R.bool((R.bool((R.lookup($.def, "hp") != null)) || R.bool((R.lookup($.def, "sp") != null)))) || R.bool((R.lookup($.def, "bundle") != null)))) || R.bool(R.eq($.id, "antidote", true))))) {
            c.emit(c.f.another_ui_action("use", (R.bool((R.lookup($.def, "bundle") != null)) ? "⟪007698⟫" : "⟪000486⟫"), R.dict(["slot", R.copy($.slot)]), "an-primary"));
          }
          if (R.bool((R.lookup($.def, "trap") != null))) {
            c.emit(c.f.another_ui_action("plant", "⟪007699⟫", R.dict(["slot", R.copy($.slot)])));
          }
        } else {
          c.emit(c.f.another_ui_action("unequip", "⟪007700⟫", R.dict(["slot", R.copy($.slot)])));
        }
        c.emit((R.str((R.str("<details id=\"item-actions-") + R.str(c.f.another_html($.slot)))) + R.str("\" class=\"an-mini-details\"><summary>⟪007701⟫</summary><div class=\"an-item-tools\">")));
        if (R.bool(R.eq(R.at($.item, "kind"), "WG", true))) {
          c.emit(c.f.another_ui_action("reload", "⟪007702⟫", R.dict(["target", R.copy($.slot)])));
          c.emit(c.f.another_ui_action("upgrade", "⟪007703⟫", R.dict(["target", R.copy($.slot)])));
          c.emit(c.f.another_ui_action("upgrade", "⟪007704⟫", R.dict(["target", R.copy($.slot), "material", "high_part"])));
        }
        if (R.bool(R.eq(R.at($.item, "kind"), "WK", true))) {
          c.emit(c.f.another_ui_action("sharpen", "⟪007705⟫", R.dict(["target", R.copy($.slot)])));
          c.emit(c.f.another_ui_action("sharpen", "⟪007706⟫", R.dict(["target", R.copy($.slot), "material", "high_part"])));
          c.emit((R.str(c.f.another_ui_open_form("socket", R.dict(["target", R.copy($.slot)]))) + R.str("<label>⟪007707⟫ <select name=\"effect\"><option value=\"poison\">⟪007708⟫</option><option value=\"burn\">⟪007642⟫</option><option value=\"slow\">⟪007643⟫</option><option value=\"pierce\">⟪007709⟫</option></select></label><button>⟪007710⟫</button></form>")));
        }
        if (R.bool(c.f.in_array(R.at($.item, "kind"), R.list(["WK", "WG"]), true))) {
          c.emit(c.f.another_ui_action("repair", "⟪007711⟫", R.dict(["target", R.copy($.slot)])));
        }
        if (R.bool(R.eq(c.f.substr(R.at($.item, "kind"), 0, 1), "D", true))) {
          c.emit(c.f.another_ui_action("armor_upgrade", "⟪007712⟫", R.dict(["target", R.copy($.slot)])));
          c.emit(c.f.another_ui_action("armor_upgrade", "⟪007713⟫", R.dict(["target", R.copy($.slot), "material", "high_part"])));
        }
        if (R.bool((R.bool((R.lookup($.def, "hp") != null)) || R.bool((R.lookup($.def, "sp") != null))))) {
          const _loop11Source = R.dict(["test_food", R.list(["poison_test", "⟪007714⟫"]), "clean_food", R.list(["food_antidote", "⟪007715⟫"]), "poison", R.list(["poison", "⟪007716⟫"])]);
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.action = _loop11Key;
            $.tool = R.copy(_loop11Source[_loop11Key]);
            $.toolslot = R.copy(c.f.another_item_find($.actor, R.at($.tool, 0)));
            c.emit(c.f.another_ui_action($.action, R.at($.tool, 1), R.dict(["slot", R.copy((R.bool(R.eq($.toolslot, false, true)) ? 0 : $.toolslot)), "target", R.copy($.slot)]), "", R.eq($.toolslot, false, true)));
          }
        }
        c.emit((R.str((R.str((R.str((R.str((R.str(c.f.another_ui_open_form("drop", R.dict(["slot", R.copy($.slot)]))) + R.str("<label>⟪007717⟫ <input type=\"number\" name=\"qty\" value=\""))) + R.str(R.int(R.at($.item, "count"))))) + R.str("\" min=\"1\" max=\""))) + R.str(R.int(R.at($.item, "count"))))) + R.str("\"></label><button>⟪007718⟫</button></form>")));
        c.emit("</div></details></div>");
      }
      c.emit("</div>");
    }
    c.emit("</div><p class=\"an-muted\">⟪007719⟫</p>");
    if (R.bool($.alive)) {
      c.emit("<details id=\"an-crafting\"><summary>⟪007720⟫</summary><div class=\"an-craft-list\">");
      const _loop12Source = R.at($.cfg, "recipes");
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.recipe = _loop12Key;
        $.parts = R.copy(_loop12Source[_loop12Key]);
        $.text = R.record();
        const _loop13Source = $.parts;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.part = _loop13Key;
          $.count = R.copy(_loop13Source[_loop13Key]);
          R.child(R.slot($, "text")).value = (R.str((R.str(R.at(R.at($.catalog, $.part), "name")) + R.str("×"))) + R.str($.count));
        }
        c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<div><span>") + R.str(c.f.another_html(R.at(R.at($.catalog, $.recipe), "name"))))) + R.str("<small>"))) + R.str(c.f.another_html(c.f.implode(event("list"), $.text))))) + R.str("</small></span>"))) + R.str(c.f.another_ui_action("craft", "⟪000614⟫", R.dict(["recipe", R.copy($.recipe)]))))) + R.str("</div>")));
      }
      c.emit("</div></details>");
    }
    c.emit("</section>");
    return c.f.ob_get_clean();
    return null;
  });
  c.declare("another_ui_shop", function rule_another_ui_shop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["actor","room","alive"]);
    $.catalog = R.copy(c.f.another_item_catalog());
    $.itemcfg = R.copy(c.f.another_items_config());
    c.f.ob_start();
    c.emit((R.str((R.str((R.str((R.str("<details class=\"an-panel\" id=\"an-shop\"><summary>⟪007721⟫ <span>⟪007722⟫") + R.str(R.int(R.at($.itemcfg, "falcon_seconds"))))) + R.str("⟪007723⟫"))) + R.str(R.int(R.at($.itemcfg, "balloon_seconds"))))) + R.str("⟪000091⟫</span></summary>")));
    c.emit("<p class=\"an-muted\">⟪007724⟫</p><div class=\"an-shop-list\">");
    const _loop14Source = $.catalog;
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.id = _loop14Key;
      $.def = R.copy(_loop14Source[_loop14Key]);
      if (R.bool((R.bool((R.lookup($.def, "money") != null)) || R.bool((R.lookup($.def, "rep") != null))))) {
        $.rep = (R.lookup($.def, "rep") != null);
        $.price = R.copy(R.at($.def, (R.bool($.rep) ? "rep" : "money")));
        if (R.bool((R.bool(!R.bool($.rep)) && R.bool(c.f.another_talent($.actor, "C2"))))) {
          $.price = R.copy(c.f.max(1, R.int(c.f.floor((R.num($.price) * R.num((R.num(1) - R.num(R.arithmetic(c.f.another_talent_value($.actor, "C2"), "/", 100)))))))));
        }
        $.stock = R.copy((R.bool((R.lookup(R.lookup($.room, "stock", true), $.id) != null)) ? R.at(R.at($.room, "stock"), $.id) : (R.bool((R.lookup($.def, "stock") != null)) ? R.at($.def, "stock") : (-R.num(1)))));
        c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-shop-item\"><div><strong>") + R.str(c.f.another_html(R.at($.def, "name"))))) + R.str("</strong><small>⟪007725⟫ "))) + R.str(R.at($.def, "count")))) + R.str(" ⟪007726⟫ "))) + R.str($.price))) + R.str(" "))) + R.str((R.bool($.rep) ? "REP" : "⟪007727⟫")))) + R.str(" · "))) + R.str((R.bool((R.cmp($.stock, 0) < 0)) ? "⟪007728⟫" : (R.str("⟪007729⟫ ") + R.str($.stock)))))) + R.str("</small><small>"))) + R.str(c.f.another_html(c.f.another_item_description(c.f.another_item_make($.id)))))) + R.str("</small></div>")));
        c.emit((R.str((R.str((R.str(c.f.another_ui_open_form("buy", R.dict(["id", R.copy($.id)]))) + R.str("<label class=\"an-sr-only\">⟪007730⟫</label><input name=\"qty\" type=\"number\" value=\"1\" min=\"1\" max=\"9999\" aria-label=\""))) + R.str(c.f.another_html(R.at($.def, "name"))))) + R.str("⟪007730⟫\">")));
        if (R.bool($.rep)) {
          c.emit((R.str((R.str("<input type=\"hidden\" name=\"channel\" value=\"rep\"><button") + R.str((R.bool((R.bool(!R.bool($.alive)) || R.bool(R.eq(c.f.another_item_find($.actor, "satellite"), false, true)))) ? " disabled" : "")))) + R.str(">⟪007731⟫</button>")));
        } else {
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<select name=\"channel\" aria-label=\"⟪007732⟫\"><option value=\"local\"") + R.str((R.bool(!R.eq(R.at($.actor, "pls"), 1)) ? " disabled" : "")))) + R.str(">⟪007733⟫</option><option value=\"radio\""))) + R.str((R.bool(!R.eq(R.at($.actor, "pls"), 1)) ? " selected" : "")))) + R.str(">⟪007734⟫</option></select><button"))) + R.str((R.bool((R.bool(!R.bool($.alive)) || R.bool((R.bool(!R.eq(R.at($.actor, "pls"), 1)) && R.bool(R.eq(c.f.another_item_find($.actor, "radio"), false, true)))))) ? " disabled" : "")))) + R.str(">⟪007735⟫</button>")));
        }
        c.emit("</form></div>");
      }
    }
    c.emit("</div></details>");
    return c.f.ob_get_clean();
    return null;
  });
  c.declare("another_render_body", function rule_another_render_body(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["room","players","owner","active_pid","seq","csrf","now","join","error"]);
    if (_args.length <= 7) $.join = false;
    if (_args.length <= 8) $.error = "";
    try {
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.child(R.temp(c.globals), "another_ui_seq").value = R.copy($.seq);
      R.child(R.temp(c.globals), "another_ui_csrf").value = R.copy($.csrf);
      $.cfg = R.copy(c.f.another_config());
      $.started = R.copy((R.bool((R.lookup($.room, "started_at") != null)) ? R.int(R.at($.room, "started_at")) : (R.bool(($.starttime != null)) ? R.int($.starttime) : $.now)));
      $.ended = !R.bool(!R.bool(R.lookup($.room, "result")));
      $.elapsed = R.copy(c.f.max(0, (R.num((R.bool((R.bool($.ended) && R.bool((R.lookup(R.lookup($.room, "result", true), "time") != null)))) ? R.int(R.at(R.at($.room, "result"), "time")) : $.now)) - R.num($.started))));
      $.owned = R.copy(c.f.another_current_player_ids($.players, $.owner));
      $.actor = R.copy((R.bool((R.lookup($.players, $.active_pid) != null)) ? R.at($.players, $.active_pid) : null));
      $.alive = (R.bool((R.bool($.actor) && R.bool((R.cmp(R.at($.actor, "hp"), 0) > 0)))) && R.bool(!R.bool($.ended)));
      c.f.ob_start();
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div id=\"another-app\" data-seq=\"") + R.str(R.int($.seq)))) + R.str("\" data-csrf=\""))) + R.str(c.f.another_html($.csrf)))) + R.str("\" data-server-now=\""))) + R.str(R.int($.now)))) + R.str("\" data-ended=\""))) + R.str((R.bool($.ended) ? "1" : "0")))) + R.str("\" data-join=\""))) + R.str((R.bool($.join) ? "1" : "0")))) + R.str("\">")));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<header class=\"an-header\"><a class=\"an-brand\" href=\"game.php\">AN<span>:</span>OTHER</a><div class=\"an-header-note\">⟪007736⟫ <span>⟪007737⟫</span></div><div class=\"an-clock\">⟪007738⟫ <b data-elapsed=\"") + R.str($.elapsed))) + R.str("\">"))) + R.str(c.f.another_ui_time($.elapsed)))) + R.str("</b><small>"))) + R.str((R.bool($.ended) ? "⟪007739⟫" : (R.str((R.str((R.str((R.str("⟪007740⟫ <span data-countdown=\"") + R.str(R.add($.started, R.at($.cfg, "deadline"))))) + R.str("\">"))) + R.str(c.f.another_ui_time((R.num(R.at($.cfg, "deadline")) - R.num($.elapsed)))))) + R.str("</span> ⟪007741⟫")))))) + R.str("</small></div><a href=\"index.php\" class=\"an-home-link\">⟪007742⟫</a></header>")));
      c.emit("<div id=\"an-network\" role=\"status\" aria-live=\"polite\"></div>");
      if (R.bool((R.bool($.join) || R.bool(!R.bool($.actor))))) {
        c.emit(c.f.another_ui_join($.csrf, $.room, $.error));
        c.emit("</div>");
        return c.f.ob_get_clean();
      }
      if (R.bool(!R.eq($.error, "", true))) {
        c.emit((R.str((R.str("<div class=\"an-error\" role=\"alert\">") + R.str(c.f.another_html($.error)))) + R.str("</div>")));
      }
      if (R.bool($.ended)) {
        $.result = R.copy(R.at($.room, "result"));
        $.won = R.copy(c.f.in_array(R.int($.active_pid), R.at($.result, "winners"), true));
        $.kind = R.copy(R.at($.result, "kind"));
        c.emit((R.str((R.str("<section class=\"an-panel an-result\"><div class=\"an-kicker\">⟪007743⟫</div><h1>") + R.str((R.bool($.won) ? (R.bool(R.eq($.kind, "escape", true)) ? "⟪007744⟫" : "⟪007745⟫") : (R.bool(R.at($.result, "winners")) ? "⟪007746⟫" : "⟪007120⟫"))))) + R.str("</h1>")));
        $.winner_names = R.record();
        const _loop15Source = R.at($.result, "winners");
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.pid = R.copy(_loop15Source[_loop15Key]);
          if (R.bool((R.lookup($.players, $.pid) != null))) {
            R.child(R.slot($, "winner_names")).value = R.copy(c.f.another_name(R.at($.players, $.pid)));
          }
        }
        if (R.bool($.winner_names)) {
          c.emit((R.str((R.str("<p>⟪007747⟫") + R.str(c.f.another_html(c.f.implode(event("list"), $.winner_names))))) + R.str("</p>")));
        }
        const _loop16Source = (R.bool((R.lookup(R.lookup($.cfg, "story", true), $.kind) != null)) ? R.at(R.at($.cfg, "story"), $.kind) : R.at(R.at($.cfg, "story"), "timeout"));
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.paragraph = R.copy(_loop16Source[_loop16Key]);
          c.emit((R.str((R.str("<p>") + R.str(c.f.another_html($.paragraph)))) + R.str("</p>")));
        }
        c.emit("<a class=\"an-link-button\" href=\"index.php\">⟪007748⟫</a></section>");
      }
      c.emit("<div class=\"an-layout\"><aside class=\"an-sidebar\"><section class=\"an-panel\"><h2>⟪007749⟫</h2>");
      if (R.bool((R.cmp(c.f.count($.owned), 1) > 0))) {
        c.emit("<p class=\"an-muted\">⟪007750⟫</p>");
      }
      c.emit("<div class=\"an-characters\">");
      const _loop17Source = $.owned;
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.pid = R.copy(_loop17Source[_loop17Key]);
        $.p = R.copy(R.at($.players, $.pid));
        c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-character") + R.str((R.bool(R.eq($.pid, $.active_pid, true)) ? " current" : "")))) + R.str("\"><img src=\""))) + R.str(c.f.another_html(c.f.another_ui_portrait($.p))))) + R.str("\" alt=\"\"><div><strong>"))) + R.str(c.f.another_html(c.f.another_name($.p))))) + R.str("</strong><small>"))) + R.str((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) ? (R.str((R.str((R.str("HP ") + R.str(R.at($.p, "hp")))) + R.str(" / "))) + R.str(c.f.another_max_hp($.p))) : "⟪007751⟫")))) + R.str("</small><small>"))) + R.str(c.f.another_html(R.at(R.at(R.at($.cfg, "maps"), R.at($.p, "pls")), "name"))))) + R.str("</small></div>")));
        if (R.bool(!R.eq($.pid, $.active_pid, true))) {
          c.emit(c.f.another_ui_action("switch", "⟪001415⟫", R.dict(["target_pid", R.copy($.pid)]), "", false));
        } else {
          c.emit("<span class=\"an-tag\">⟪007752⟫</span>");
        }
        c.emit("</div>");
      }
      $.an = R.copy(R.at(R.at($.actor, "clbpara"), "another"));
      $.maxhp = R.copy(c.f.another_max_hp($.actor));
      $.maxsp = R.copy(c.f.another_max_sp($.actor));
      $.stats = R.copy(c.f.another_effective_stats($.actor, $.players, $.now));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("</div><div class=\"an-vitals\"><label>⟪001280⟫ <b>") + R.str(R.at($.actor, "hp")))) + R.str(" / "))) + R.str($.maxhp))) + R.str("</b></label><meter min=\"0\" max=\""))) + R.str($.maxhp))) + R.str("\" value=\""))) + R.str(R.at($.actor, "hp")))) + R.str("\"></meter><label>⟪001913⟫ <b>"))) + R.str(R.at($.actor, "sp")))) + R.str(" / "))) + R.str($.maxsp))) + R.str("</b></label><meter class=\"an-sp\" min=\"0\" max=\""))) + R.str($.maxsp))) + R.str("\" value=\""))) + R.str(R.at($.actor, "sp")))) + R.str("\"></meter></div>")));
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-stats\"><span>⟪007681⟫ <b>") + R.str(R.int(R.at($.actor, "lvl"))))) + R.str("</b></span><span>⟪007753⟫ <b>"))) + R.str(R.int(R.at($.actor, "exp"))))) + R.str("</b></span><span>⟪001978⟫ <b>"))) + R.str(c.f.round(R.at($.stats, "attack"), 1)))) + R.str("</b></span><span>⟪007754⟫ <b>"))) + R.str(c.f.round((R.num(R.add(R.at($.stats, "base_defense"), R.at($.stats, "armor"))) * R.num(R.at($.stats, "defense_multiplier"))), 1)))) + R.str("</b></span><span>⟪007727⟫ <b>"))) + R.str(R.int(R.at($.actor, "money"))))) + R.str("</b></span><span>REP <b>"))) + R.str(c.f.number_format((R.bool((R.lookup($.an, "rep") != null)) ? R.at($.an, "rep") : 0), 2, ".", "")))) + R.str("</b></span></div>")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.an, "digestion_until")))) && R.bool((R.cmp(R.at($.an, "digestion_until"), $.now) > 0))))) {
        c.emit((R.str((R.str((R.str((R.str("<p class=\"an-status\">⟪007755⟫<span data-countdown=\"") + R.str(R.int(R.at($.an, "digestion_until"))))) + R.str("\">"))) + R.str(c.f.another_ui_time((R.num(R.at($.an, "digestion_until")) - R.num($.now)))))) + R.str("</span></p>")));
      }
      if (R.bool(c.f.another_talent($.actor, "EU"))) {
        c.emit((R.str((R.str("<p class=\"an-status\">⟪007756⟫") + R.str((R.bool(!R.bool(!R.bool(R.lookup($.an, "earth_left")))) ? (R.str((R.str("⟪007757⟫ ") + R.str(R.at($.an, "earth_left")))) + R.str(" ⟪007758⟫")) : (R.bool(!R.bool(!R.bool(R.lookup($.an, "earth_cd")))) ? (R.str((R.str("⟪007759⟫ ") + R.str(R.at($.an, "earth_cd")))) + R.str(" ⟪007758⟫")) : "⟪007760⟫"))))) + R.str("</p>")));
      }
      $.status_names = R.dict(["poison", "⟪001616⟫", "burn", "⟪007642⟫", "slow", "⟪007643⟫", "weaken", "⟪007644⟫", "attack", "⟪007761⟫", "defense", "⟪007762⟫"]);
      if (R.bool(!R.bool(!R.bool(R.lookup($.an, "statuses"))))) {
        const _loop18Source = R.at($.an, "statuses");
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.status = _loop18Key;
          $.details = R.copy(_loop18Source[_loop18Key]);
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<p class=\"an-status\">") + R.str(c.f.another_html((R.bool((R.lookup($.status_names, $.status) != null)) ? R.at($.status_names, $.status) : $.status))))) + R.str(" · <span data-countdown=\""))) + R.str(R.int(R.at($.details, "until"))))) + R.str("\">"))) + R.str(c.f.another_ui_time((R.num(R.at($.details, "until")) - R.num($.now)))))) + R.str("</span></p>")));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.an, "rest"))))) {
        c.emit("<p class=\"an-status\">⟪007763⟫</p>");
      }
      c.emit((R.str("<div class=\"an-buttons\">") + R.str(c.f.another_ui_action("rest", "⟪007764⟫", R.record(), "", (R.bool(!R.bool($.alive)) || R.bool(!R.bool(!R.bool(R.lookup($.an, "rest")))))))));
      if (R.bool(c.f.another_talent($.actor, "LU"))) {
        c.emit(c.f.another_ui_action("hack", (R.bool(!R.bool(!R.bool(R.lookup($.an, "hack_used")))) ? "⟪007765⟫" : "⟪007766⟫"), R.record(), "an-warning", (R.bool((R.bool(!R.bool($.alive)) || R.bool(!R.bool(!R.bool(R.lookup($.an, "hack_used")))))) || R.bool(R.eq(c.f.another_item_find($.actor, "satellite"), false, true)))));
      }
      c.emit((R.str((R.str("</div></section><details class=\"an-panel\" id=\"an-my-talents\"><summary>⟪007767⟫ <span>") + R.str(c.f.another_talent_points(R.at($.an, "talents"))))) + R.str(" / 35</span></summary>")));
      const _loop19Source = c.f.another_talent_definitions();
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.id = _loop19Key;
        $.def = R.copy(_loop19Source[_loop19Key]);
        if (R.bool((R.cmp(c.f.another_talent($.actor, $.id), 0) > 0))) {
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-talent-read\"><strong>") + R.str(c.f.another_html(R.at($.def, "name"))))) + R.str(" "))) + R.str(R.at(R.at($.an, "talents"), $.id)))) + R.str("/"))) + R.str(R.at($.def, "max")))) + R.str("</strong><small>"))) + R.str(c.f.another_html(R.at($.def, "text"))))) + R.str("</small></div>")));
        }
      }
      c.emit("</details><section class=\"an-panel\"><h2>⟪000647⟫</h2>");
      const _loop20Source = $.players;
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.pid = _loop20Key;
        $.p = R.copy(_loop20Source[_loop20Key]);
        if (R.bool((R.bool(!R.bool(R.at($.p, "type"))) && R.bool(c.f.another_talent_same_team($.actor, $.p))))) {
          c.emit((R.str((R.str((R.str((R.str("<div class=\"an-team-member\"><strong>") + R.str(c.f.another_html(c.f.another_name($.p))))) + R.str("</strong><small>"))) + R.str((R.bool((R.cmp(R.at($.p, "hp"), 0) > 0)) ? (R.str((R.str((R.str("HP ") + R.str(R.at($.p, "hp")))) + R.str(" · "))) + R.str(c.f.another_html(R.at(R.at(R.at($.cfg, "maps"), R.at($.p, "pls")), "name")))) : "⟪007751⟫")))) + R.str("</small></div>")));
        }
      }
      if (R.bool($.alive)) {
        c.emit(c.f.another_ui_action("leave_team", "⟪007768⟫", R.record()));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.an, "invites"))))) {
        const _loop21Source = R.at($.an, "invites");
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.pid = _loop21Key;
          $.time = R.copy(_loop21Source[_loop21Key]);
          if (R.bool((R.bool((R.lookup($.players, $.pid) != null)) && R.bool((R.cmp(R.at(R.at($.players, $.pid), "hp"), 0) > 0))))) {
            c.emit((R.str((R.str((R.str("<p>") + R.str(c.f.another_html(c.f.another_name(R.at($.players, $.pid)))))) + R.str("⟪007168⟫</p>"))) + R.str(c.f.another_ui_action("accept_team", "⟪007769⟫", R.dict(["target_pid", R.copy($.pid)]), "", !R.bool($.alive)))));
          }
        }
      }
      c.emit("</section></aside><main class=\"an-main\">");
      c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<section class=\"an-panel an-location\"><div class=\"an-kicker\">⟪007770⟫ · ") + R.str((R.bool(R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "indoor")) ? "⟪007771⟫" : "⟪007772⟫")))) + R.str("</div><div class=\"an-panel-heading\"><h1>"))) + R.str(c.f.another_html(R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "name"))))) + R.str("</h1>"))) + R.str(c.f.another_ui_action("search", "⟪007773⟫", R.record(), "an-primary", !R.bool($.alive))))) + R.str("</div><p>"))) + R.str(c.f.another_html(R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "description"))))) + R.str("</p>")));
      $.weather = R.copy((R.bool((R.lookup($.room, "weather") != null)) ? R.at($.room, "weather") : 0));
      anotherView(c, $);
      c.emit((R.str((R.str((R.str((R.str("<p class=\"an-muted\">⟪007774⟫") + R.str(c.f.another_html((R.bool((R.lookup(R.lookup($.cfg, "weather_effects", true), $.weather) != null)) ? R.at(R.at(R.at($.cfg, "weather_effects"), $.weather), "name") : "⟪003275⟫"))))) + R.str(" · "))) + R.str((R.bool((R.cmp(R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "cover"), 1) < 0)) ? "⟪007775⟫" : (R.bool((R.cmp(R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "cover"), 1) > 0)) ? "⟪007776⟫" : "⟪007777⟫"))))) + R.str("</p>")));
      if (R.bool(!R.bool($.ended))) {
        const _loop22Source = R.at($.cfg, "zones");
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.time = _loop22Key;
          $.closing = R.copy(_loop22Source[_loop22Key]);
          if (R.bool((R.cmp($.time, $.elapsed) > 0))) {
            $.labels = R.record();
            const _loop23Source = $.closing;
            _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
              c.tick();
              $.id = R.copy(_loop23Source[_loop23Key]);
              R.child(R.slot($, "labels")).value = R.copy(R.at(R.at(R.at($.cfg, "maps"), $.id), "name"));
            }
            c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-zone-warning\">⟪007778⟫ <span data-countdown=\"") + R.str(R.add($.started, $.time)))) + R.str("\">"))) + R.str(c.f.another_ui_time((R.num($.time) - R.num($.elapsed)))))) + R.str("</span> ⟪007779⟫"))) + R.str(c.f.another_html(c.f.implode(event("list"), $.labels))))) + R.str("</div>")));
            break _loop22;
          }
        }
      }
      c.emit("<div class=\"an-moves\"><span>⟪007780⟫</span>");
      const _loop24Source = R.at(R.at(R.at($.cfg, "maps"), R.at($.actor, "pls")), "neighbors");
      _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
        c.tick();
        $.id = R.copy(_loop24Source[_loop24Key]);
        c.emit(c.f.another_ui_action("move", (R.str(R.at(R.at(R.at($.cfg, "maps"), $.id), "name")) + R.str((R.bool(c.f.in_array($.id, R.at($.room, "closed"), true)) ? " ⟪007781⟫" : ""))), R.dict(["to", R.copy($.id)]), "", (R.bool(!R.bool($.alive)) || R.bool(c.f.in_array($.id, R.at($.room, "closed"), true)))));
      }
      c.emit("</div></section>");
      c.emit(c.f.another_ui_map($.cfg, $.room, $.actor));
      if (R.bool((R.bool(!R.bool($.alive)) && R.bool(!R.bool($.ended))))) {
        c.emit("<div class=\"an-error\">⟪007782⟫</div>");
      }
      c.emit("<section class=\"an-panel\"><h2>⟪007783⟫</h2><div class=\"an-sight\">");
      $.seen = false;
      const _loop25Source = $.players;
      _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
        c.tick();
        $.pid = _loop25Key;
        $.target = R.copy(_loop25Source[_loop25Key]);
        if (R.bool((R.bool(!R.eq($.pid, $.active_pid, true)) && R.bool(c.f.another_can_target($.actor, $.target))))) {
          $.seen = true;
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<article class=\"an-target\"><img src=\"") + R.str(c.f.another_html(c.f.another_ui_portrait($.target))))) + R.str("\" alt=\"\"><div class=\"an-target-main\"><h3>"))) + R.str(c.f.another_html(c.f.another_name($.target))))) + R.str("</h3><p>"))) + R.str((R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)) ? (R.str((R.str((R.str("⟪001280⟫ ") + R.str(R.at($.target, "hp")))) + R.str(" / "))) + R.str(c.f.another_max_hp($.target))) : "⟪007784⟫")))) + R.str((R.bool((R.cmp(R.at($.target, "hp"), 0) > 0)) ? (R.str(" · ") + R.str(c.f.another_html(R.at($.target, "wep")))) : "")))) + R.str("</p>")));
          if (R.bool((R.bool(R.at($.target, "type")) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.target, "clbpara", true), "another", true), "description"))))))) {
            c.emit((R.str((R.str("<small>") + R.str(c.f.another_html(R.at(R.at(R.at($.target, "clbpara"), "another"), "description"))))) + R.str("</small>")));
          }
          if (R.bool((R.bool($.alive) && R.bool((R.cmp(R.at($.target, "hp"), 0) > 0))))) {
            c.emit((R.str("<div class=\"an-buttons\">") + R.str(c.f.another_ui_action("attack", "⟪001978⟫", R.dict(["target_pid", R.copy($.pid)]), "an-danger"))));
            if (R.bool(c.f.another_talent($.actor, "SU"))) {
              c.emit(c.f.another_ui_action("sun", "⟪007547⟫", R.dict(["target_pid", R.copy($.pid)]), "an-danger"));
            }
            if (R.bool(!R.bool(R.at($.target, "type")))) {
              if (R.bool(c.f.another_talent($.actor, "PU"))) {
                c.emit(c.f.another_ui_action("moon", "⟪007785⟫", R.dict(["target_pid", R.copy($.pid)])));
              }
              if (R.bool(c.f.another_talent($.actor, "CU"))) {
                c.emit(c.f.another_ui_action("fire", "⟪007786⟫", R.dict(["target_pid", R.copy($.pid)])));
              }
              if (R.bool(!R.bool(c.f.another_talent_same_team($.actor, $.target)))) {
                c.emit(c.f.another_ui_action("invite", "⟪007787⟫", R.dict(["target_pid", R.copy($.pid)])));
              }
            }
            c.emit("</div>");
            if (R.bool(!R.bool(R.at($.target, "type")))) {
              c.emit((R.str((R.str((R.str((R.str("<details id=\"trade-") + R.str($.pid))) + R.str("\"><summary>⟪007788⟫</summary>"))) + R.str(c.f.another_ui_open_form("give", R.dict(["target_pid", R.copy($.pid)]))))) + R.str("<select name=\"slot\" aria-label=\"⟪007789⟫\">")));
              const _loop26Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", 1, 2, 3, 4, 5, 6]);
              _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
                c.tick();
                $.slot = R.copy(_loop26Source[_loop26Key]);
                $.item = R.copy(c.f.another_item_get($.actor, $.slot));
                if (R.bool(c.f.another_item_present($.item))) {
                  c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<option value=\"") + R.str(c.f.another_html($.slot)))) + R.str("\">"))) + R.str(c.f.another_html(R.at($.item, "name"))))) + R.str(" ×"))) + R.str(R.at($.item, "count")))) + R.str("</option>")));
                }
              }
              c.emit("</select><button>⟪007790⟫</button></form>");
              const _loop27Source = R.dict(["give_money", "⟪007727⟫", "give_rep", "REP"]);
              _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
                c.tick();
                $.action = _loop27Key;
                $.label = R.copy(_loop27Source[_loop27Key]);
                c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str(c.f.another_ui_open_form($.action, R.dict(["target_pid", R.copy($.pid)]))) + R.str("<label>"))) + R.str($.label))) + R.str(" <input name=\"amount\" type=\"number\" min=\""))) + R.str((R.bool(R.eq($.action, "give_rep", true)) ? "0.01" : "1")))) + R.str("\" step=\""))) + R.str((R.bool(R.eq($.action, "give_rep", true)) ? "0.01" : "1")))) + R.str("\" value=\"1\"></label><button>⟪007791⟫</button></form>")));
              }
              c.emit("</details>");
            }
          } else if (R.bool((R.bool($.alive) && R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))))) {
            c.emit("<div class=\"an-loot\">");
            if (R.bool((R.cmp(R.at($.target, "money"), 0) > 0))) {
              c.emit(c.f.another_ui_action("loot", (R.str("⟪007792⟫ ") + R.str(R.at($.target, "money"))), R.dict(["target_pid", R.copy($.pid), "slot", "money"])));
            }
            const _loop28Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", 0, 1, 2, 3, 4, 5, 6]);
            _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
              c.tick();
              $.slot = R.copy(_loop28Source[_loop28Key]);
              $.item = R.copy(c.f.another_item_get($.target, $.slot));
              if (R.bool(c.f.another_item_present($.item))) {
                c.emit(c.f.another_ui_action("loot", (R.str((R.str(R.at($.item, "name")) + R.str(" ×"))) + R.str(R.at($.item, "count"))), R.dict(["target_pid", R.copy($.pid), "slot", R.copy($.slot)])));
              }
            }
            c.emit("</div>");
          }
          c.emit("</div></article>");
        }
      }
      const _loop29Source = (R.bool((R.lookup($.an, "known_ground") != null)) ? R.at($.an, "known_ground") : R.record());
      _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
        c.tick();
        $.id = _loop29Key;
        $.known = R.copy(_loop29Source[_loop29Key]);
        if (R.bool((R.bool((R.lookup(R.lookup($.room, "ground", true), $.id) != null)) && R.bool(R.eq(R.int(R.at(R.at(R.at($.room, "ground"), $.id), "pls")), R.int(R.at($.actor, "pls")), true))))) {
          $.seen = true;
          $.item = R.copy(R.at(R.at(R.at($.room, "ground"), $.id), "item"));
          c.emit((R.str((R.str((R.str((R.str("<div class=\"an-ground\"><div>") + R.str(c.f.another_ui_item_line($.item)))) + R.str("</div>"))) + R.str(c.f.another_ui_action("pickup", "⟪005560⟫", R.dict(["id", R.copy($.id)]), "", !R.bool($.alive))))) + R.str("</div>")));
        }
      }
      const _loop30Source = (R.bool((R.lookup($.an, "known_traps") != null)) ? R.at($.an, "known_traps") : R.record());
      _loop30: for (const _loop30Key of R.keys(_loop30Source)) {
        c.tick();
        $.id = _loop30Key;
        $.known = R.copy(_loop30Source[_loop30Key]);
        if (R.bool((R.bool((R.lookup(R.lookup($.room, "traps", true), $.id) != null)) && R.bool(R.eq(R.int(R.at(R.at(R.at($.room, "traps"), $.id), "pls")), R.int(R.at($.actor, "pls")), true))))) {
          $.seen = true;
          $.trap = R.copy(R.at(R.at($.room, "traps"), $.id));
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-ground an-trap\"><div><strong>") + R.str(c.f.another_html(R.at(R.at($.trap, "item"), "name"))))) + R.str("</strong><small>"))) + R.str((R.bool(!R.bool(!R.bool(R.lookup($.trap, "gold")))) ? "⟪007793⟫" : "⟪007794⟫")))) + R.str("</small></div>"))) + R.str(c.f.another_ui_action("disarm", "⟪007795⟫", R.dict(["id", R.copy($.id)]), "", !R.bool($.alive))))) + R.str("</div>")));
        }
      }
      const _loop31Source = (R.bool((R.lookup($.room, "deliveries") != null)) ? R.at($.room, "deliveries") : R.record());
      _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
        c.tick();
        $.id = _loop31Key;
        $.delivery = R.copy(_loop31Source[_loop31Key]);
        if (R.bool((R.bool(R.eq(R.at($.delivery, "owner"), $.active_pid, true)) || R.bool((R.bool((R.bool(R.eq(R.at($.delivery, "kind"), "balloon", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.an, "known_deliveries", true), $.id)))))) && R.bool(R.eq(R.int(R.at($.delivery, "pls")), R.int(R.at($.actor, "pls")), true))))))) {
          $.seen = true;
          c.emit((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"an-ground\"><div><strong>") + R.str((R.bool(R.eq(R.at($.delivery, "kind"), "falcon", true)) ? "⟪007734⟫" : (R.bool(R.eq(R.at($.delivery, "owner"), $.active_pid, true)) ? "⟪007796⟫" : "⟪007797⟫"))))) + R.str("</strong><small>"))) + R.str((R.bool(R.eq(R.at($.delivery, "kind"), "balloon", true)) ? (R.str(c.f.another_html(R.at(R.at(R.at($.cfg, "maps"), R.at($.delivery, "pls")), "name"))) + R.str(" · ")) : "")))) + R.str("⟪007798⟫ <span data-countdown=\""))) + R.str(R.int(R.at($.delivery, "due"))))) + R.str("\">"))) + R.str(c.f.another_ui_time((R.num(R.at($.delivery, "due")) - R.num($.now)))))) + R.str("</span></small></div>")));
          c.emit((R.bool(R.eq(R.at($.delivery, "kind"), "falcon", true)) ? c.f.another_ui_action("collect", "⟪001049⟫", R.dict(["id", R.copy($.id)]), "", (R.bool(!R.bool($.alive)) || R.bool((R.cmp(R.at($.delivery, "due"), $.now) > 0)))) : c.f.another_ui_action("shoot_balloon", "⟪007799⟫", R.dict(["id", R.copy($.id)]), "", (R.bool((R.bool(!R.bool($.alive)) || R.bool((R.cmp(R.at($.delivery, "due"), $.now) <= 0)))) || R.bool(!R.eq(R.int(R.at($.delivery, "pls")), R.int(R.at($.actor, "pls")), true))))));
          c.emit("</div>");
        }
      }
      if (R.bool(!R.bool($.seen))) {
        c.emit("<p class=\"an-muted\">⟪007800⟫</p>");
      }
      c.emit("</div></section>");
      c.emit((R.str(c.f.another_ui_inventory($.actor, $.alive)) + R.str(c.f.another_ui_shop($.actor, $.room, $.alive))));
      c.emit("<section class=\"an-panel\"><h2>⟪007801⟫</h2><div class=\"an-logs\" aria-live=\"polite\">");
      $.logs = R.copy((R.bool((R.lookup($.an, "messages") != null)) ? R.at($.an, "messages") : R.record()));
      const _loop32Source = c.f.array_reverse($.logs);
      _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
        c.tick();
        $.entry = R.copy(_loop32Source[_loop32Key]);
        c.emit((R.str((R.str((R.str((R.str("<p><time>") + R.str(c.f.gmdate("H:i:s", R.at($.entry, "time"))))) + R.str("</time> "))) + R.str(c.f.another_html(R.at($.entry, "text"))))) + R.str("</p>")));
      }
      if (R.bool(!R.bool($.logs))) {
        c.emit("<p class=\"an-muted\">⟪007802⟫</p>");
      }
      c.emit("</div></section>");
      c.emit("<details class=\"an-panel\" id=\"an-city-news\" open><summary>⟪007803⟫</summary><div class=\"an-logs\">");
      const _loop33Source = c.f.array_reverse((R.bool((R.lookup($.room, "traces") != null)) ? R.at($.room, "traces") : R.record()));
      _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
        c.tick();
        $.trace = R.copy(_loop33Source[_loop33Key]);
        if (R.bool(R.eq(R.at($.trace, "pid"), $.active_pid, true))) {
          continue _loop33;
        }
        $.age = (R.num($.now) - R.num(R.at($.trace, "time")));
        if (R.bool(R.eq(R.at($.trace, "kind"), "footstep", true))) {
          if (R.bool((R.bool(!R.eq(R.int(R.at($.trace, "pls")), R.int(R.at($.actor, "pls")), true)) || R.bool((R.cmp($.age, R.at(R.at($.cfg, "discovery"), "trail_lifetime")) > 0))))) {
            continue _loop33;
          }
          $.text = (R.str((R.str(R.at(R.at(R.at($.cfg, "maps"), R.at($.trace, "pls")), "name")) + R.str("⟪007804⟫"))) + R.str(R.at(R.at(R.at($.cfg, "maps"), R.at($.trace, "to")), "name")));
        } else {
          if (R.bool((R.cmp($.age, R.at(R.at($.cfg, "discovery"), "noise_lifetime")) > 0))) {
            continue _loop33;
          }
          $.text = (R.str((R.str(R.at(R.at(R.at($.cfg, "maps"), R.at($.trace, "pls")), "name")) + R.str("⟪007805⟫"))) + R.str((R.bool(R.eq(R.at($.trace, "kind"), "gunshot", true)) ? "⟪003484⟫" : "⟪007806⟫")));
        }
        c.emit((R.str((R.str((R.str((R.str("<p><time>") + R.str(c.f.max(0, R.int($.age))))) + R.str("⟪007807⟫</time> "))) + R.str(c.f.another_html($.text)))) + R.str("。</p>")));
      }
      const _loop34Source = c.f.array_reverse((R.bool((R.lookup($.room, "news") != null)) ? R.at($.room, "news") : R.record()));
      _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
        c.tick();
        $.entry = R.copy(_loop34Source[_loop34Key]);
        c.emit((R.str((R.str((R.str((R.str("<p><time>") + R.str(c.f.gmdate("H:i:s", R.at($.entry, "time"))))) + R.str("</time> "))) + R.str(c.f.another_html(R.at($.entry, "text"))))) + R.str("</p>")));
      }
      c.emit("</div></details></main></div><footer class=\"an-footer\">AN:OTHER · ⟪007808⟫</footer></div>");
      return c.f.ob_get_clean();
      return null;
    } finally { R.release($); }
  });
  c.declare("another_render_page", function rule_another_render_page(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["body"]);
    $.another_body = R.copy($.body);
    c.include(c.f.template("another", 1, "gamedata/ruleset/ANOTHER/templates"), $, false, false);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
