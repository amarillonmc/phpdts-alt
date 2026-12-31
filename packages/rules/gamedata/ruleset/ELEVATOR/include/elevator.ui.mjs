import {elevatorView} from "../../../../../engine/replay-view.mjs"
import {liftControls} from "../../../../../engine/lift.mjs"
import {event} from "../../../../../engine/events.mjs"
// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.ui.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_button", function rule_elevator_button(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["label","command","args","fields"]);
    if (_args.length <= 2) $.args = R.record();
    if (_args.length <= 3) $.fields = R.record();
    return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<button type=\"button\" data-el-command=\"") + R.str(c.f.elevator_html($.command)))) + R.str("\" data-el-args=\""))) + R.str(c.f.elevator_html(c.f.json_encode($.args, c.constant("JSON_UNESCAPED_UNICODE")))))) + R.str("\" data-el-fields=\""))) + R.str(c.f.elevator_html(c.f.json_encode($.fields))))) + R.str("\">"))) + R.str(c.f.elevator_html($.label)))) + R.str("</button>"));
    return null;
  });
  c.declare("elevator_native_button", function rule_elevator_native_button(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["label","command","data"]);
    if (_args.length <= 2) $.data = R.record();
    return (R.str((R.str((R.str((R.str((R.str((R.str("<button type=\"button\" data-el-native=\"") + R.str(c.f.elevator_html($.command)))) + R.str("\" data-el-args=\""))) + R.str(c.f.elevator_html(c.f.json_encode($.data))))) + R.str("\">"))) + R.str(c.f.elevator_html($.label)))) + R.str("</button>"));
    return null;
  });
  c.declare("elevator_item_label", function rule_elevator_item_label(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item"]);
    try {
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.kind = R.copy((R.lookup($.iteminfo, R.at($.item, "itmk"), true) ?? R.at($.item, "itmk")));
      $.extra = "";
      const _loop1Source = c.f.str_split((R.lookup($.item, "itmsk", true) ?? ""));
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.c = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup($.itemspkinfo, $.c) != null))) {
          R.modify(R.slot($, "extra"), ".", (R.str(" ") + R.str(R.at($.itemspkinfo, $.c))));
        }
      }
      if (R.bool(R.eq(R.at($.item, "itmk"), "R", true))) {
        $.extra = "⟪008505⟫";
      }
      if (R.bool(R.eq(R.at($.item, "itmk"), "VS", true))) {
        $.extra = (R.str("⟪008506⟫") + R.str((R.lookup(R.lookup($.cskills, R.at($.item, "itmsk"), true), "name", true) ?? "⟪008507⟫")));
      }
      $.para = R.copy(c.f.elevator_decode((R.lookup($.item, "itmpara", true) ?? R.record())));
      if (R.bool(!R.bool(!R.bool(R.lookup($.para, "elevator_skill"))))) {
        R.modify(R.slot($, "extra"), ".", (R.str(" ⟪008508⟫") + R.str((R.lookup(R.lookup($.cskills, R.at($.para, "elevator_skill"), true), "name", true) ?? "⟪008509⟫"))));
      }
      return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(c.f.elevator_html(R.at($.item, "itm"))) + R.str(" <small>"))) + R.str(c.f.elevator_html($.kind)))) + R.str(" ⟪008510⟫ "))) + R.str(R.int(R.at($.item, "itme"))))) + R.str(" · ⟪008511⟫/⟪007659⟫ "))) + R.str(c.f.elevator_html(R.at($.item, "itms"))))) + R.str(c.f.elevator_html($.extra)))) + R.str("</small>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_panel", function rule_elevator_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e","at"]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.child(R.slot($, "p"), "clbpara").value = R.copy(c.f.elevator_decode(R.at($.p, "clbpara")));
      $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
      $.floor = R.copy((R.bool(R.at($.s, "in")) ? R.at($.e, "floor") : R.at($.s, "floor")));
      $.state = R.copy(R.at(R.dict(["idle", "⟪008512⟫", "doors", "⟪008513⟫", "closing", "⟪008514⟫", "travel", "⟪008515⟫", "hold", "⟪008516⟫", "ended", "⟪008517⟫"]), R.at($.e, "state")));
      elevatorView(c, $);
      $.deadline = R.copy((R.bool(R.eq(R.at($.e, "state"), "travel", true)) ? R.at($.e, "travel_end") : (R.bool(c.f.in_array(R.at($.e, "state"), R.list(["doors", "closing"]), true)) ? R.at($.e, "door_deadline") : 0)));
      $.players = R.copy(c.f.elevator_read_players());
      $.active = R.copy(c.f.array_filter($.players, "elevator_active"));
      $.html = (R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"el-panel\" data-el-pls=\"") + R.str(R.int(R.at($.p, "pls"))))) + R.str("\" data-el-seq=\""))) + R.str(R.int(R.at($.s, "seq"))))) + R.str("\" data-el-csrf=\""))) + R.str(c.f.elevator_html(R.at($.s, "csrf"))))) + R.str("\">"));
      R.modify(R.slot($, "html"), ".", "<nav class=\"el-quicknav\"><a href=\"#elevator-panel\">⟪008518⟫</a><a href=\"#main\">⟪008519⟫</a><a href=\"#cmd\">⟪008520⟫</a><a href=\"#log\">⟪008521⟫</a><button type=\"button\" data-el-quest-open>⟪008522⟫</button></nav>");
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<template id=\"el-quest-source\">") + R.str(c.f.elevator_quest_panel($.p)))) + R.str("</template>")));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"el-heading\"><div><span class=\"el-kicker\">ELEVATOR / ⟪008523⟫</span><h2>") + R.str(c.f.elevator_html(c.f.elevator_floor_label($.floor))))) + R.str("</h2></div><div class=\"el-badge\">"))) + R.str((R.bool(R.at($.s, "in")) ? "⟪008524⟫" : "⟪008525⟫")))) + R.str(" · "))) + R.str($.state))) + R.str("</div></div>")));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"el-stats\"><span>⟪001280⟫ <b>") + R.str(R.int(R.at($.p, "hp"))))) + R.str(" / "))) + R.str(R.int(R.at($.p, "mhp"))))) + R.str("</b></span><span>⟪001913⟫ <b>"))) + R.str(R.int(R.at($.p, "sp"))))) + R.str(" / "))) + R.str(R.int(R.at($.p, "msp"))))) + R.str("</b></span><span>⟪008526⟫ <b>"))) + R.str(R.int(R.at($.p, "money"))))) + R.str("</b></span><span>"))) + R.str(event("elRevive",{count:"<b>"+R.int($.s.revive)+"</b>"})))) + R.str("</span><span>⟪008527⟫ <b>"))) + R.str(c.f.count($.active)))) + R.str(" / 8</b></span><span>⟪008528⟫ <b data-el-countdown=\""))) + R.str(c.f.max(0, (R.num(R.add(R.at($.e, "start_time"), R.at($.e, "limit"))) - R.num($.at)))))) + R.str("\">"))) + R.str(c.f.max(0, (R.num(R.add(R.at($.e, "start_time"), R.at($.e, "limit"))) - R.num($.at)))))) + R.str(" ⟪000091⟫</b></span></div>")));
      if (R.bool(!R.bool(c.f.elevator_active($.p)))) {
        return (R.str($.html) + R.str("<p>⟪008529⟫<a href=\"end.php\">⟪008530⟫</a></p></div>"));
      }
      $.safe = (R.bool((R.bool(R.at($.s, "in")) || R.bool(R.eq($.floor, (-R.num(8)), true)))) || R.bool((R.bool(R.at($.s, "protected")) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "board_req")))) || R.bool((R.cmp(R.at($.s, "protect_until"), $.at) > 0)))))));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"el-budget\"><span>⟪008531⟫<b>") + R.str(R.int(R.at($.s, "budget"))))) + R.str(" ⟪000091⟫</b> · "))) + R.str((R.bool($.safe) ? "⟪008532⟫" : (R.str((R.str("⟪008533⟫") + R.str(c.f.elevator_config("erosion")))) + R.str("⟪001280⟫")))))) + R.str("</span><meter min=\"0\" max=\""))) + R.str(c.f.elevator_budget($.floor)))) + R.str("\" value=\""))) + R.str(R.int(R.at($.s, "budget"))))) + R.str("\"></meter></div>")));
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<div class=\"el-columns\"><section class=\"el-card\"><h3>⟪008534⟫</h3><p>⟪008535⟫ ") + R.str(c.f.elevator_html(c.f.elevator_floor_label(R.at($.e, "floor")))))) + R.str(" · "))) + R.str($.state)));
      if (R.bool($.deadline)) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str(" · <b data-el-countdown=\"") + R.str(c.f.max(0, (R.num($.deadline) - R.num($.at)))))) + R.str("\">"))) + R.str(c.f.max(0, (R.num($.deadline) - R.num($.at)))))) + R.str(" ⟪000091⟫</b>")));
      }
      if (R.bool(R.at($.e, "route"))) {
        R.modify(R.slot($, "html"), ".", (R.str("<br>⟪008536⟫") + R.str(c.f.elevator_html(c.f.elevator_floor_label(R.at(R.at(R.at($.e, "route"), 0), "floor"))))));
      }
      R.modify(R.slot($, "html"), ".", "</p>");
      if (R.bool(R.eq(R.at($.e, "state"), "hold", true))) {
        R.modify(R.slot($, "html"), ".", "<p class=\"el-warning\">⟪008537⟫</p>");
      } else if (R.bool(R.at($.s, "in"))) {
        R.modify(R.slot($, "html"), ".", "<div class=\"el-buttons\">");
        const _loop2Source = R.list([1, 2, 3, 4, 5, 6, 7, (-R.num(1)), (-R.num(2)), (-R.num(3)), (-R.num(4)), (-R.num(5)), (-R.num(6)), (-R.num(7)), (-R.num(8))]);
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.f = R.copy(_loop2Source[_loop2Key]);
          R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.str((R.bool((R.cmp($.f, 0) > 0)) ? "+" : "")) + R.str($.f)), "elevator_target", R.dict(["value", R.copy($.f)])));
        }
        R.modify(R.slot($, "html"), ".", "</div>");
        if (R.bool(R.eq(R.at($.e, "phase"), "endless", true))) {
          $.next = R.add(R.at($.e, "floor"), R.at($.e, "endless_dir"));
          if (R.bool(!R.bool($.next))) {
            $.next = R.copy(R.at($.e, "endless_dir"));
          }
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>") + R.str(c.f.elevator_button((R.str("⟪008538⟫") + R.str(c.f.elevator_floor_label($.next))), "elevator_target", R.dict(["value", R.copy($.next)]))))) + R.str(" <input id=\"el-destination\" type=\"number\" aria-label=\"⟪008539⟫\" placeholder=\"⟪008540⟫\"> "))) + R.str(c.f.elevator_button("⟪008541⟫", "elevator_target", R.record(), R.dict(["value", "el-destination"]))))) + R.str("</p>")));
        }
        if (R.bool(R.eq(R.at($.e, "state"), "doors", true))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_button("⟪008542⟫", "elevator_leave")))) + R.str("</p>")));
        }
      } else if (R.bool(R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls($.floor), true))) {
        R.modify(R.slot($, "html"), ".", (R.str("<p>") + R.str(c.f.elevator_button((R.bool(!R.bool(!R.bool(R.lookup($.s, "board_req")))) ? "⟪008543⟫" : "⟪008544⟫"), "elevator_call"))));
        if (R.bool((R.bool(R.eq(R.at($.e, "state"), "doors", true)) && R.bool(R.eq(R.at($.e, "floor"), $.floor, true))))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008545⟫", "elevator_board"));
        }
        R.modify(R.slot($, "html"), ".", "</p><p class=\"el-muted\">⟪008546⟫</p>");
      } else {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_native_button("⟪008547⟫", "move", R.dict(["moveto", R.copy(c.f.elevator_pls($.floor))]))))) + R.str("</p>")));
      }
      if (R.bool(R.at($.e, "reqs"))) {
        $.labels = R.record();
        const _loop3Source = R.at($.e, "reqs");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.r = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "labels")).value = (R.str(c.f.elevator_floor_label(R.at($.r, "floor"))) + R.str((R.bool(R.eq(R.at($.r, "via"), "cabin", true)) ? "⟪008548⟫" : "⟪008549⟫")));
        }
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"el-muted\">⟪008550⟫") + R.str(c.f.elevator_html(c.f.implode(" → ", $.labels))))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", "</section><section class=\"el-card\">");
      if (R.bool(R.at($.s, "in"))) {
        R.modify(R.slot($, "html"), ".", "<div class=\"el-scene el-scene-0\" role=\"img\" aria-label=\"⟪008553⟫\"></div><h3>⟪008551⟫</h3><p>⟪008552⟫</p>");
        $.names = R.record();
        const _loop4Source = $.active;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.other = R.copy(_loop4Source[_loop4Key]);
          R.child(R.slot($, "names")).value = (R.str((R.str(c.f.elevator_html(R.at($.other, "name"))) + R.str(" · "))) + R.str((R.bool(R.at(R.at(R.at($.other, "clbpara"), "elevator"), "in")) ? "⟪008554⟫" : c.f.elevator_html(c.f.elevator_floor_label(R.at(R.at(R.at($.other, "clbpara"), "elevator"), "floor"))))));
        }
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"el-muted\">") + R.str(c.f.implode("<br>", $.names)))) + R.str("</p>")));
      } else if (R.bool(R.eq($.floor, (-R.num(8)), true))) {
        R.modify(R.slot($, "html"), ".", "<img class=\"el-fireseed\" src=\"gamedata/ruleset/ELEVATOR/img/fireseed.png\" alt=\"⟪008557⟫\"><h3>⟪008555⟫</h3><p>⟪008556⟫</p>");
      } else {
        $.data = R.copy(c.f.elevator_floor_read($.floor));
        $.index = (R.num(R.int(R.at($.p, "pls"))) - R.num(c.f.elevator_pls($.floor)));
        $.maps = R.copy(c.f.elevator_maps());
        $.map = R.copy((R.bool((R.lookup(R.lookup($.data, "tpls", true), (R.num($.index) - R.num(1))) != null)) ? R.at($.maps, R.at(R.at($.data, "tpls"), (R.num($.index) - R.num(1)))) : null));
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div class=\"el-scene el-scene-") + R.str((R.bool($.map) ? R.at($.map, "pool") : 0)))) + R.str("\" role=\"img\" aria-label=\""))) + R.str(c.f.elevator_html((R.bool($.map) ? R.at($.map, "name") : "⟪008558⟫"))))) + R.str("\"></div>")));
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<h3>") + R.str(c.f.elevator_html((R.bool($.map) ? R.at($.map, "name") : "⟪008559⟫"))))) + R.str("</h3><p>"))) + R.str(c.f.elevator_html((R.bool($.map) ? R.at($.map, "text") : "⟪008560⟫"))))) + R.str("</p><div class=\"el-buttons\">")));
        const _loop5Source = R.at($.data, "tpls");
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.i = _loop5Key;
          $.tpl = R.copy(_loop5Source[_loop5Key]);
          $.loc = R.copy(c.f.elevator_pls($.floor, R.add($.i, 1)));
          if (R.bool(R.eq($.loc, R.int(R.at($.p, "pls")), true))) {
            continue _loop5;
          }
          R.modify(R.slot($, "html"), ".", c.f.elevator_native_button(R.at(R.at($.maps, $.tpl), "name"), "move", R.dict(["moveto", R.copy($.loc)])));
        }
        if (R.bool((R.cmp($.index, 0) > 0))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_native_button("⟪008561⟫", "search"));
        }
        R.modify(R.slot($, "html"), ".", "</div>");
        if (R.bool($.map)) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_environment_panel($.p, $.data, $.index));
        }
        const _loop6Source = R.at($.data, "objects");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.o = R.copy(_loop6Source[_loop6Key]);
          if (R.bool(R.eq(R.at($.o, "index"), $.index, true))) {
            R.modify(R.slot($, "html"), ".", c.f.elevator_object_panel($.p, R.at($.o, "id")));
          }
        }
      }
      R.modify(R.slot($, "html"), ".", "</section></div>");
      R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_fate_panel($.p)) + R.str(c.f.elevator_skills_panel($.p, $.at))));
      if (R.bool(R.at($.e, "event"))) {
        R.modify(R.slot($, "html"), ".", c.f.elevator_event_panel($.p, $.e, $.at));
      }
      if (R.bool((R.bool(!R.bool(R.at($.s, "in"))) && R.bool(R.eq($.floor, (-R.num(8)), true))))) {
        R.modify(R.slot($, "html"), ".", c.f.elevator_fireseed_panel($.p));
      }
      if (R.bool((R.bool((R.bool(R.eq(R.at($.e, "phase"), "finite", true)) && R.bool((R.bool(R.at($.s, "in")) || R.bool(R.eq(R.int(R.at($.p, "pls")), c.f.elevator_pls($.floor), true)))))) && R.bool((R.bool(R.at($.e, "endless_vote")) || R.bool(c.f.in_array($.floor, R.list([3, 5, 7, (-R.num(3)), (-R.num(5)), (-R.num(7)), (-R.num(8))]), true))))))) {
        R.modify(R.slot($, "html"), ".", "<div class=\"el-card el-recap\">");
        if (R.bool(c.f.in_array($.floor, R.list([3, 5, 7, (-R.num(3)), (-R.num(5)), (-R.num(7)), (-R.num(8))]), true))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008562⟫", "elevator_escape"));
        }
        if (R.bool(R.at($.e, "endless_vote"))) {
          $.v = R.copy(R.at($.e, "endless_vote"));
          R.modify(R.slot($, "html"), ".", (R.str((R.str("<h3>⟪008563⟫ · ⟪008564⟫ ") + R.str(c.f.max(0, (R.num(R.at($.v, "deadline")) - R.num($.at)))))) + R.str(" ⟪000091⟫</h3><p>⟪008565⟫</p>")));
          R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_button("⟪008566⟫", "elevator_vote", R.dict(["value", 1]))) + R.str(c.f.elevator_button("⟪008567⟫", "elevator_vote", R.dict(["value", (-R.num(1))])))));
          R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>⟪008568⟫") + R.str((R.bool(R.eq((R.lookup(R.lookup($.v, "opts", true), R.at($.p, "pid"), true) ?? 0), 1, true)) ? "⟪008569⟫" : (R.bool(R.eq((R.lookup(R.lookup($.v, "opts", true), R.at($.p, "pid"), true) ?? 0), (-R.num(1)), true)) ? "⟪008570⟫" : "⟪008571⟫"))))) + R.str("</p>")));
        } else if (R.bool(c.f.in_array($.floor, R.list([7, (-R.num(7)), (-R.num(8))]), true))) {
          R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008572⟫", "elevator_vote", R.dict(["value", 1])));
        }
        R.modify(R.slot($, "html"), ".", "</div>");
      } else if (R.bool(R.at($.e, "endless_vote"))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<div class=\"el-card el-recap\"><h3>⟪008573⟫</h3><p>⟪008574⟫</p>") + R.str(c.f.elevator_button("⟪008569⟫", "elevator_vote", R.dict(["value", 1]))))) + R.str(c.f.elevator_button("⟪008570⟫", "elevator_vote", R.dict(["value", (-R.num(1))]))))) + R.str("</div>")));
      }
      R.modify(R.slot($, "html"), ".", c.f.elevator_recipe_panel($.p, $.e));
      if (R.bool((R.bool(R.at($.s, "in")) && R.bool(!R.eq(R.at($.e, "state"), "hold", true))))) {
        R.modify(R.slot($, "html"), ".", c.f.elevator_cabin_panel($.p, $.e, $.at, $.players));
      }
      if (R.bool(R.at($.s, "in"))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<details id=\"el-honors\"><summary>⟪008575⟫</summary>") + R.str(c.f.elevator_honor_wall()))) + R.str("</details>")));
      }
      if (R.bool(R.at($.s, "pending"))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p class=\"el-warning\">⟪008564⟫ ") + R.str(c.f.count(R.at($.s, "pending"))))) + R.str(" ⟪008576⟫"))) + R.str(c.f.elevator_button("⟪008577⟫", "elevator_claim")))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", "<details id=\"el-notes\"><summary>⟪008578⟫</summary><div class=\"el-columns\"><div>");
      const _loop7Source = c.f.array_reverse((R.lookup($.s, "messages", true) ?? R.record()));
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.msg = R.copy(_loop7Source[_loop7Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_html($.msg)))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", "</div><div>");
      const _loop8Source = c.f.array_reverse(R.at($.e, "news"));
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.msg = R.copy(_loop8Source[_loop8Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>") + R.str(c.f.date("H:i:s", R.at($.msg, "time"))))) + R.str(" · "))) + R.str(c.f.elevator_html(R.at($.msg, "text"))))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", "</div></div></details>");
      if (R.bool(!R.bool(!R.bool(R.lookup($.s, "dictionary"))))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<details id=\"el-dictionary\"><summary>⟪008579⟫</summary><p class=\"el-cipher\">a b c d e f g h i j k l m n o p q r s t u v w x y z é è œ<br>") + R.str(c.f.elevator_html(c.f.elevator_cipher("a b c d e f g h i j k l m n o p q r s t u v w x y z é è œ"))))) + R.str("</p></details>")));
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<details id=\"el-help\"><summary>⟪008580⟫</summary>") + R.str(c.f.elevator_help()))) + R.str("<p><a href=\"end.php\">⟪008581⟫</a> · "))) + R.str(c.f.elevator_button("⟪008582⟫", "elevator_quit")))) + R.str("</p></details>")));
      $.html = liftControls($.html, $.e, $.s, $.floor);
      return (R.str($.html) + R.str("</div>"));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_environment_panel", function rule_elevator_environment_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","data","index"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    $.pr = R.copy((R.lookup(R.lookup(R.lookup(R.lookup($.s, "floors", true), R.at($.s, "floor"), true), "environment", true), $.index, true) ?? R.record()));
    if (R.bool(!R.bool(!R.bool(R.lookup($.pr, "done"))))) {
      return "<p class=\"el-muted\">⟪008583⟫</p>";
    }
    $.tpl = R.copy(R.at(R.at($.data, "tpls"), (R.num($.index) - R.num(1))));
    $.html = "<div class=\"el-actions\">";
    if (R.bool(R.eq($.tpl, 507, true))) {
      R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_button("⟪008584⟫", "elevator_environment", R.dict(["value", "left"]))) + R.str(c.f.elevator_button("⟪008585⟫", "elevator_environment", R.dict(["value", "right"])))));
    } else if (R.bool(R.eq($.tpl, 604, true))) {
      R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_button("⟪008586⟫", "elevator_environment", R.dict(["value", "unlock"]))) + R.str(c.f.elevator_button("⟪008587⟫", "elevator_environment", R.dict(["value", "knock"])))));
    } else if (R.bool((R.bool((R.cmp(R.at($.s, "floor"), 7) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.pr, "word"))))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<p class=\"el-cipher\">") + R.str(c.f.elevator_html(c.f.elevator_cipher(R.at($.pr, "word")))))) + R.str("</p><input id=\"el-word\" placeholder=\"⟪008588⟫\" aria-label=\"⟪008589⟫\">"))) + R.str(c.f.elevator_button("⟪008590⟫", "elevator_environment", R.record(), R.dict(["value", "el-word"])))));
    } else {
      R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪008591⟫", "elevator_environment", R.dict(["value", "inspect"])));
    }
    return (R.str($.html) + R.str("</div>"));
    return null;
  });
  c.declare("elevator_object_panel", function rule_elevator_object_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","id"]);
    $.o = R.copy(R.at(c.f.elevator_objects(), $.id));
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.s, "floors", true), R.at($.s, "floor"), true), "objects", true), $.id, true), "done"))))) {
      return (R.str((R.str("<p class=\"el-muted\">") + R.str(c.f.elevator_html(R.at($.o, 0))))) + R.str(" · ⟪008592⟫</p>"));
    }
    $.html = (R.str((R.str((R.str((R.str("<div class=\"el-object\"><h4>") + R.str(c.f.elevator_html(R.at($.o, 0))))) + R.str("</h4><p>"))) + R.str(c.f.elevator_html(R.at($.o, 2))))) + R.str("</p>"));
    $.options = R.dict([
      "cat", R.dict(["feed", "⟪008593⟫"]),
      "catloot", R.dict(["feed", "⟪008593⟫"]),
      "student", R.dict(["talk", "⟪008594⟫"]),
      "guard", R.dict(["talk", "⟪008595⟫"]),
      "projection", R.dict(["touch", "⟪008596⟫"]),
      "scavenger", R.dict(["info", "⟪008597⟫", "trade", "⟪008598⟫"]),
      "data", R.dict(["yes", "⟪008599⟫", "unsure", "⟪008600⟫"]),
      "watch", R.dict(["listen", "⟪008601⟫ / ⟪008602⟫"])
    ]);
    if (R.bool(c.f.in_array(R.at($.o, 3), R.list(["turret", "burnt", "soldier", "tap", "mirror", "error", "half"]), true))) {
      R.child(R.slot($, "options"), R.at($.o, 3)).value = R.dict(["fight", R.copy((R.bool(R.eq(R.at($.o, 3), "turret", true)) ? "⟪008603⟫" : "⟪008604⟫"))]);
    }
    if (R.bool(R.eq(R.at($.o, 3), "armory", true))) {
      $.data = R.copy(c.f.elevator_floor_read(R.at($.s, "floor")));
      $.state = R.copy((R.lookup(R.lookup($.data, "objects_state", true), R.str($.id), true) ?? R.record()));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.state, "open")))) || R.bool(!R.bool(!R.bool(R.lookup($.state, "locked"))))))) {
        return (R.str((R.str((R.str($.html) + R.str("<p>"))) + R.str((R.bool(!R.bool(!R.bool(R.lookup($.state, "open")))) ? "⟪008269⟫" : "⟪008605⟫")))) + R.str("</p></div>"));
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>⟪008606⟫<b>") + R.str(c.f.elevator_html(c.f.strtoupper((R.lookup($.data, "armory_word", true) ?? R.at(c.f.elevator_armory_codes(), 0))))))) + R.str("</b> · "))) + R.str(event("elFails",{count:R.int($.state?.fails??0)})))) + R.str("</p>")));
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "dictionary")))) || R.bool((R.cmp(c.f.elevator_find_named($.p, "⟦i02597⟧"), 0) >= 0))))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"el-cipher\">a b c d e f g h i j k l m n o p q r s t u v w x y z<br>") + R.str(c.f.elevator_html(c.f.elevator_cipher("a b c d e f g h i j k l m n o p q r s t u v w x y z"))))) + R.str("</p>")));
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<input id=\"el-answer-") + R.str($.id))) + R.str("\" aria-label=\"⟪008608⟫\" placeholder=\"⟪008609⟫\">"))) + R.str(c.f.elevator_button("⟪008610⟫", "elevator_object", R.dict(["object", R.copy($.id), "value", "puzzle"]), R.dict(["answer", (R.str("el-answer-") + R.str($.id))])))));
      R.modify(R.slot($, "html"), ".", (R.str(c.f.elevator_button((R.str((R.str("⟪008611⟫") + R.str(c.f.elevator_config("armory_price")))) + R.str("⟪008526⟫")), "elevator_object", R.dict(["object", R.copy($.id), "value", "pay"]))) + R.str(c.f.elevator_button("⟪008612⟫", "elevator_object", R.dict(["object", R.copy($.id), "value", "key"])))));
    } else if (R.bool(R.eq(R.at($.o, 3), "forest", true))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str("<input id=\"el-answer-") + R.str($.id))) + R.str("\" aria-label=\"⟪008613⟫\" placeholder=\"⟪008614⟫\">"))) + R.str(c.f.elevator_button("⟪008615⟫", "elevator_object", R.dict(["object", R.copy($.id), "value", "answer"]), R.dict(["answer", (R.str("el-answer-") + R.str($.id))])))));
    } else {
      const _loop9Source = (R.lookup($.options, R.at($.o, 3), true) ?? R.dict(["talk", "⟪008616⟫"]));
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.choice = _loop9Key;
        $.label = R.copy(_loop9Source[_loop9Key]);
        R.modify(R.slot($, "html"), ".", c.f.elevator_button($.label, "elevator_object", R.dict(["object", R.copy($.id), "value", R.copy($.choice)])));
      }
    }
    R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.bool(R.eq(R.at($.o, 3), "turret", true)) ? "⟪008617⟫" : "⟪008570⟫"), "elevator_object", R.dict(["object", R.copy($.id), "value", "leave"])));
    return (R.str($.html) + R.str("</div>"));
    return null;
  });
  c.declare("elevator_event_panel", function rule_elevator_event_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e","at"]);
    $.v = R.copy(R.at($.e, "event"));
    $.type = R.copy(R.at($.v, "type"));
    $.html = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<section class=\"el-card el-recap el-event\"><h3>") + R.str(c.f.elevator_html(R.at(c.f.elevator_intrusion_names(), $.type))))) + R.str("</h3><p>"))) + R.str((R.bool(R.eq(R.at($.v, "stage"), "announce", true)) ? "⟪008618⟫" : "⟪008619⟫")))) + R.str(" · <b data-el-countdown=\""))) + R.str(c.f.max(0, (R.num(R.at($.v, "deadline")) - R.num($.at)))))) + R.str("\">"))) + R.str(c.f.max(0, (R.num(R.at($.v, "deadline")) - R.num($.at)))))) + R.str(" ⟪000091⟫</b></p>"));
    if (R.bool(!R.bool(R.at(R.at(R.at($.p, "clbpara"), "elevator"), "in")))) {
      return (R.str($.html) + R.str("<p>⟪008620⟫</p></section>"));
    }
    $.copy = R.dict(["echo", "⟪008621⟫", "watcher", "⟪008622⟫", "rule", "⟪008623⟫", "fans", "⟪008624⟫", "fragment", "⟪008625⟫", "overflow", "⟪008626⟫", "passenger", "⟪008627⟫"]);
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(R.at($.copy, $.type)))) + R.str("</p>")));
    $.options = R.dict([
      "echo", R.record(),
      "watcher", R.dict(["look", "⟪008628⟫", "away", "⟪008629⟫", "touch", "⟪008630⟫"]),
      "rule", R.dict(["volunteer", "⟪008631⟫", "offer", "⟪008632⟫", "refuse", "⟪008633⟫"]),
      "fans", R.dict(["pose", "⟪008634⟫", "refuse", "⟪002177⟫"]),
      "fragment", R.dict(["hit", "⟪008635⟫"]),
      "overflow", R.dict(["take", "⟪008636⟫", "expel", "⟪008637⟫", "ignore", "⟪008638⟫"]),
      "passenger", R.dict(["listen", "⟪008639⟫"])
    ]);
    if (R.bool(!R.bool(R.at($.v, "npcs")))) {
      const _loop10Source = R.at($.options, $.type);
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.choice = _loop10Key;
        $.label = R.copy(_loop10Source[_loop10Key]);
        R.modify(R.slot($, "html"), ".", c.f.elevator_button($.label, "elevator_event", R.dict(["value", R.copy($.choice), "event", R.copy(R.at($.v, "id"))])));
      }
    }
    if (R.bool(R.eq($.type, "fragment", true))) {
      $.html+="<p>"+event("elTaps",{count:$.v.actions,goal:Math.max(3,2*c.f.count($.v.participants))})+"</p>";
    }
    const _loop11Source = R.at($.v, "npcs");
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.id = R.copy(_loop11Source[_loop11Key]);
      $.npc = R.copy(c.f.fetch_playerdata_by_pid($.id));
      if (R.bool((R.bool($.npc) && R.bool((R.cmp(R.at($.npc, "hp"), 0) > 0))))) {
        R.modify(R.slot($, "html"), ".", c.f.elevator_button((R.str((R.str(R.at($.npc, "name")) + R.str(" · HP "))) + R.str(R.at($.npc, "hp"))), "elevator_fight", R.dict(["value", R.copy($.id)])));
      }
    }
    return (R.str($.html) + R.str("</section>"));
    return null;
  });
  c.declare("elevator_fireseed_panel", function rule_elevator_fireseed_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    $.step = R.int((R.lookup($.s, "riddle_step", true) ?? 0));
    $.dictionary = !R.bool(!R.bool(R.lookup($.s, "dictionary")));
    $.html = "<section class=\"el-card el-recap\"><h3>⟪000284⟫</h3>";
    if (R.bool((R.cmp($.step, 3) >= 0))) {
      return (R.str($.html) + R.str("<p>⟪008641⟫</p></section>"));
    }
    $.q = R.copy(R.at(c.f.elevator_questions(), $.step));
    R.modify(R.slot($, "html"), ".", (R.str((R.str("<p class=\"el-cipher\">") + R.str(c.f.elevator_html(c.f.elevator_cipher(R.at($.q, 0)))))) + R.str("</p>")));
    if (R.bool($.dictionary)) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_html(event("dreamQuestion"+$.step))))) + R.str("</p>")));
    }
    const _loop12Source = R.at($.q, 1);
    _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
      c.tick();
      $.i = _loop12Key;
      $.answer = R.copy(_loop12Source[_loop12Key]);
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_button((R.str((R.str(c.f.chr(R.add(65, $.i))) + R.str(" · "))) + R.str((R.bool($.dictionary) ? event("dreamChoice"+$.step+$.i) : c.f.elevator_cipher($.answer)))), "elevator_riddle", R.dict(["value", R.copy($.i)]))))) + R.str("</p>")));
    }
    return $.html+'<p class="el-muted">'+event("dreamStep",{step:$.step+1})+'</p></section>';
    return null;
  });
  c.declare("elevator_recipe_panel", function rule_elevator_recipe_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "elevator"));
    $.view = R.copy((R.lookup($.s, "view", true) ?? R.record()));
    $.html = "";
    if (R.bool(R.eq((R.lookup($.view, "kind", true) ?? ""), "relic", true))) {
      $.slot = R.int(R.at($.view, "slot"));
      $.item = R.copy(c.f.elevator_slot($.p, $.slot));
      if (R.bool((R.bool(R.eq(R.at($.item, "itmk"), "ER", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.item, "itmpara", true), "rr_choices"))))))) {
        R.modify(R.slot($, "html"), ".", "<section class=\"el-card\"><h3>⟪008643⟫</h3><p>⟪008644⟫</p><div class=\"el-goods\">");
        const _loop13Source = R.at(R.at($.item, "itmpara"), "rr_choices");
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.i = _loop13Key;
          $.choice = R.copy(_loop13Source[_loop13Key]);
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div>") + R.str(c.f.elevator_item_label($.choice)))) + R.str("<br>"))) + R.str(c.f.elevator_button("⟪008645⟫", "elevator_relic", R.dict(["slot", R.copy($.slot), "token", R.copy(c.f.elevator_slot_token($.p, $.slot)), "value", R.copy($.i)]))))) + R.str("</div>")));
        }
        R.modify(R.slot($, "html"), ".", "</div></section>");
      }
    }
    $.available = R.record();
    const _loop14Source = (R.lookup(R.lookup($.p, "clbpara", true), "rr_learned", true) ?? R.record());
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.key = _loop14Key;
      $.v = R.copy(_loop14Source[_loop14Key]);
      if (R.bool((R.bool($.v) && R.bool(R.eq((R.lookup(R.lookup($.p, "clbpara", true), "rr_learned_round", true) ?? ""), R.at($.e, "round"), true))))) {
        R.child(R.slot($, "available"), $.key).value = (-R.num(1));
      }
    }
    $.buttons = "";
    _loop15: for (($.slot = 0); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      $.item = R.copy(c.f.elevator_slot($.p, $.slot));
      if (R.bool(!R.bool(R.lookup($.item, "itms")))) {
        continue _loop15;
      }
      if (R.bool(R.eq(R.at($.item, "itmk"), "R", true))) {
        R.child(R.slot($, "available"), R.int(R.at($.item, "itmsk"))).value = R.copy($.slot);
      }
      if (R.bool((R.bool(R.eq(R.at($.item, "itmk"), "ER", true)) || R.bool(R.eq(R.at($.item, "itmk"), "R", true))))) {
        R.modify(R.slot($, "buttons"), ".", c.f.elevator_native_button((R.str("⟪008646⟫") + R.str(R.at($.item, "itm"))), (R.str("itm") + R.str($.slot))));
      }
    }
    if (R.bool((R.bool(!R.bool($.available)) && R.bool(!R.bool($.buttons))))) {
      return $.html;
    }
    R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<details id=\"el-recipes\"") + R.str((R.bool(R.eq((R.lookup($.view, "kind", true) ?? ""), "recipes", true)) ? " open" : "")))) + R.str("><summary>⟪008647⟫</summary><div class=\"el-buttons\">"))) + R.str($.buttons))) + R.str("</div>")));
    const _loop16Source = $.available;
    _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
      c.tick();
      $.key = _loop16Key;
      $.slot = R.copy(_loop16Source[_loop16Key]);
      $.recipe = R.copy(c.f.rr_get_recipe($.key));
      if (R.bool(!R.bool($.recipe))) {
        continue _loop16;
      }
      $.learned = !R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "rr_learned", true), $.key)));
      if (R.bool($.learned)) {
        $.slot = (-R.num(1));
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<div class=\"el-object\"><h4>") + R.str(c.f.elevator_item_label(R.at($.recipe, "result"))))) + R.str("</h4><p>⟪008648⟫")));
      $.list = R.record();
      _loop17: for (($.i = 1); R.bool(((R.cmp($.i, 5) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.lookup($.recipe, (R.str("stuff") + R.str($.i))) != null))) {
          $.part = R.copy(R.at($.recipe, (R.str("stuff") + R.str($.i))));
          $.label = R.copy((R.lookup($.part, "name", true) ?? (R.lookup(R.dict(["H", "⟪008649⟫", "W", "⟪008650⟫", "D", "⟪008651⟫"]), R.at(R.at($.part, "kind"), 0), true) ?? "⟪008652⟫")));
          if (R.bool((R.lookup($.part, "upgrade") != null))) {
            $.label += event("elGrade",{grade:$.part.upgrade});
          }
          R.child(R.slot($, "list")).value = (R.str((R.str(c.f.elevator_html($.label)) + R.str(" × "))) + R.str(R.at($.part, "count")));
        }
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str(c.f.implode(" + ", $.list)) + R.str("</p><p>"))) + R.str((R.bool($.learned) ? "⟪008654⟫" : (R.bool(R.at(R.at($.recipe, "extra"), "learnable")) ? "⟪008655⟫" : "⟪008656⟫"))))) + R.str("⟪008657⟫</p>")));
      R.modify(R.slot($, "html"), ".", c.f.elevator_button("⟪000614⟫", "elevator_craft", R.dict(["value", R.copy($.key), "slot", R.copy($.slot), "token", R.copy((R.bool((R.cmp($.slot, 0) >= 0)) ? c.f.elevator_slot_token($.p, $.slot) : ""))])));
      R.modify(R.slot($, "html"), ".", "</div>");
    }
    return (R.str($.html) + R.str("</details>"));
    return null;
  });
  c.declare("elevator_cabin_panel", function rule_elevator_cabin_panel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","e","at","players"]);
    $.merchant = R.copy(c.f.elevator_merchant($.e, $.at));
    $.html = "";
    if (R.bool((R.bool((R.bool($.merchant) && R.bool((R.cmp(R.at($.merchant, "hp"), 0) > 0)))) && R.bool(!R.bool(R.lookup(R.lookup($.merchant, "clbpara", true), "hostile")))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("<details id=\"el-shop\"><summary>") + R.str(c.f.elevator_html(R.at($.merchant, "name"))))) + R.str(" · ⟪008658⟫</summary><p>"))) + R.str(c.f.elevator_html(c.f.elevator_merchant_voice(R.at($.merchant, "name"), "greet"))))) + R.str("</p><p class=\"el-muted\">"))) + R.str(event("elStock",{period:180,seconds:Math.max(0,R.num($.merchant.clbpara.stock_until)-R.num($.at))})))) + R.str("</p><div class=\"el-goods\">")));
      const _loop18Source = R.at(R.at($.merchant, "clbpara"), "stock");
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.i = _loop18Key;
        $.row = R.copy(_loop18Source[_loop18Key]);
        if (R.bool((R.cmp(R.at($.row, "count"), 0) > 0))) {
          $.price = R.int(c.f.ceil((R.num(R.at($.row, "price")) * R.num((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "discount")))) ? .8 : 1)))));
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div>") + R.str(c.f.elevator_item_label(R.at($.row, "item"))))) + R.str("<p>⟪008660⟫ "))) + R.str(R.at($.row, "count")))) + R.str(" · "))) + R.str($.price))) + R.str("⟪008526⟫</p>"))) + R.str(c.f.elevator_button("⟪007735⟫", "elevator_buy", R.dict(["value", R.copy($.i), "stock", R.copy(R.at(R.at($.merchant, "clbpara"), "stock_id"))]))))) + R.str("</div>")));
        }
      }
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str("</div><p>") + R.str(c.f.elevator_button("⟪008661⟫", "elevator_shop", R.dict(["value", "info"]))))) + R.str(c.f.elevator_button("⟪008662⟫", "elevator_shop", R.dict(["value", "tip"]))))) + R.str("</p><details id=\"el-shop-attack\"><summary>⟪008663⟫</summary><p class=\"el-warning\">⟪008664⟫</p>"))) + R.str(c.f.elevator_button("⟪008665⟫", "elevator_shop", R.dict(["value", "attack"]))))) + R.str("</details></details>")));
      R.modify(R.slot($, "html"), ".", "<details id=\"el-sell\"><summary>⟪008666⟫</summary><p>⟪008667⟫</p>");
      _loop19: for (($.slot = 0); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) {
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<p>") + R.str(c.f.elevator_item_label(c.f.elevator_slot($.p, $.slot))))) + R.str(" "))) + R.str(c.f.elevator_button((R.str((R.str("⟪008668⟫ ") + R.str(c.f.elevator_sale_price(c.f.elevator_slot($.p, $.slot))))) + R.str("⟪008526⟫")), "elevator_sell", R.dict(["slot", R.copy($.slot), "token", R.copy(c.f.elevator_slot_token($.p, $.slot))]))))) + R.str("</p>")));
        }
      }
      R.modify(R.slot($, "html"), ".", "</details>");
    } else if (R.bool((R.bool($.merchant) && R.bool((R.cmp(R.at($.merchant, "hp"), 0) > 0))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>") + R.str(c.f.elevator_button("⟪008669⟫", "elevator_fight", R.dict(["value", R.copy(R.at($.merchant, "pid"))]))))) + R.str("</p>")));
    }
    R.modify(R.slot($, "html"), ".", "<details id=\"el-storage\"><summary>⟪008670⟫</summary><div class=\"el-goods\">");
    const _loop20Source = R.at(R.at(R.at($.p, "clbpara"), "elevator"), "box");
    _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
      c.tick();
      $.slot = _loop20Key;
      $.item = R.copy(_loop20Source[_loop20Key]);
      R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<div>") + R.str(c.f.elevator_item_label($.item)))) + R.str("<br>"))) + R.str(c.f.elevator_button("⟪008671⟫", "elevator_withdraw", R.dict(["slot", R.copy($.slot), "token", R.copy(c.f.hash("sha256", c.f.json_encode($.item, c.constant("JSON_UNESCAPED_UNICODE"))))]))))) + R.str("</div>")));
    }
    R.modify(R.slot($, "html"), ".", "</div><p>⟪008672⟫<select id=\"el-buyer\" aria-label=\"⟪008674⟫\"><option value=\"0\">⟪008673⟫</option>");
    const _loop21Source = $.players;
    _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
      c.tick();
      $.other = R.copy(_loop21Source[_loop21Key]);
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.other, "pid"), R.at($.p, "pid"))) && R.bool(c.f.elevator_active($.other)))) && R.bool(R.at(R.at(R.at($.other, "clbpara"), "elevator"), "in"))))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str("<option value=\"") + R.str(R.at($.other, "pid")))) + R.str("\">"))) + R.str(c.f.elevator_html(R.at($.other, "name"))))) + R.str("</option>")));
      }
    }
    R.modify(R.slot($, "html"), ".", "</select> <input id=\"el-price\" aria-label=\"⟪008676⟫\" type=\"number\" min=\"0\" max=\"1000000\" value=\"0\"> ⟪008675⟫</p><div class=\"el-goods\">");
    _loop22: for (($.slot = 0); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
      c.tick();
      if (R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.slot))))))) {
        $.args = R.dict(["slot", R.copy($.slot), "token", R.copy(c.f.elevator_slot_token($.p, $.slot))]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str("<div>") + R.str(c.f.elevator_item_label(c.f.elevator_slot($.p, $.slot))))) + R.str("<br>"))) + R.str(c.f.elevator_button("⟪008677⟫", "elevator_store", $.args)))) + R.str(c.f.elevator_button("⟪008678⟫", "elevator_offer", $.args, R.dict(["target", "el-buyer", "price", "el-price"]))))) + R.str("</div>")));
      }
    }
    R.modify(R.slot($, "html"), ".", "</div><p class=\"el-muted\">⟪008679⟫</p>");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "elevator", true), "trade"))))) {
      R.modify(R.slot($, "html"), ".", (R.str((R.str("<p>⟪008680⟫") + R.str(c.f.elevator_button("⟪008681⟫", "elevator_cancel")))) + R.str("</p>")));
    }
    const _loop23Source = $.players;
    _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
      c.tick();
      $.other = R.copy(_loop23Source[_loop23Key]);
      $.offer = R.copy((R.lookup(R.lookup(R.lookup($.other, "clbpara", true), "elevator", true), "trade", true) ?? null));
      if (R.bool((R.bool((R.bool($.offer) && R.bool(R.eq(R.at($.offer, "target"), R.at($.p, "pid"), true)))) && R.bool((R.cmp(R.at($.offer, "until"), $.at) > 0))))) {
        R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<div class=\"el-object\">") + R.str(c.f.elevator_html(R.at($.other, "name"))))) + R.str(" ⟪008682⟫"))) + R.str(c.f.elevator_item_label(R.at($.offer, "item"))))) + R.str(" · "))) + R.str(R.at($.offer, "price")))) + R.str("⟪008526⟫ "))) + R.str(c.f.elevator_button("⟪008683⟫", "elevator_accept", R.dict(["seller", R.copy(R.at($.other, "pid")), "value", R.copy(R.at($.offer, "id"))]))))) + R.str("</div>")));
      }
    }
    return (R.str($.html) + R.str("</details>"));
    return null;
  });
  c.declare("elevator_help", function rule_elevator_help(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return "<p>⟪008684⟫</p><p>⟪008685⟫</p><p>⟪008686⟫150⟪005769⟫100⟪008687⟫60⟪008688⟫30%⟪008689⟫</p><p>⟪008690⟫</p><p>⟪008691⟫</p><p>⟪008692⟫</p><p>⟪008693⟫</p><p>⟪008694⟫</p>";
    return null;
  });
  c.declare("elevator_page_start", function rule_elevator_page_start(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["title"]);
    c.f.header("Content-Type: text/html; charset=utf-8");
    c.f.header("Cache-Control: no-store");
    c.emit((R.str((R.str("<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>") + R.str(c.f.elevator_html($.title)))) + R.str(" · ⟪008697⟫</title><link rel=\"stylesheet\" href=\"gamedata/ruleset/ELEVATOR/elevator.css\"></head><body class=\"el-page\"><main class=\"el-shell\"><nav><a href=\"index.php\">⟪008695⟫</a> <a href=\"game.php\">⟪008696⟫</a></nav>")));
    return null;
  });
  c.declare("elevator_join_page", function rule_elevator_join_page(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      try {
        $.user = R.copy(c.f.elevator_authorized());
        if (R.bool(!R.bool(c.f.elevator_lock()))) {
          throw c.create("RuntimeException", ["⟪008698⟫"]);
        }
        c.f.elevator_request_tick();
        $.e = R.copy((R.lookup($.gamevars, "elevator", true) ?? R.record()));
        const _loop24Source = c.f.elevator_read_players();
        _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
          c.tick();
          $.p = R.copy(_loop24Source[_loop24Key]);
          if (R.bool(R.eq(R.at($.p, "name"), R.at($.user, "username"), true))) {
            c.f.header((R.str("Location: ") + R.str((R.bool(c.f.elevator_active($.p)) ? "game.php" : "end.php"))));
            return null;
          }
        }
        if (R.bool(R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? "GET"), "POST", true))) {
          if (R.bool((R.bool((R.bool(!R.bool($.e)) || R.bool(!R.bool(c.f.is_string((R.lookup(c.globals._POST, "el_join_token", true) ?? null)))))) || R.bool(!R.bool(c.f.hash_equals(c.f.elevator_join_csrf($.user, $.e), R.at(c.globals._POST, "el_join_token"))))))) {
            throw c.create("RuntimeException", ["⟪008699⟫"]);
          }
          if (R.bool(!R.bool(c.f.is_scalar((R.lookup(c.globals._POST, "el_club", true) ?? null))))) {
            throw c.create("RuntimeException", ["⟪008700⟫"]);
          }
          c.f.elevator_join($.user, R.int(R.at(c.globals._POST, "el_club")), $.now);
          c.f.header("Location: game.php");
          return null;
        }
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.ex = _error;
          $.error = R.copy($.ex.getMessage());
        } else throw _error;
      }
      c.f.elevator_page_start("⟪008701⟫");
      c.emit("<div class=\"el-hero\"><div class=\"el-scene el-scene-0\"></div><span class=\"el-kicker\">ELEVATOR</span><h1>⟪008702⟫<br>⟪008703⟫</h1><p>⟪008704⟫</p></div>");
      if (R.bool(!R.bool(!R.bool($.error)))) {
        c.emit((R.str((R.str("<p class=\"el-warning\">") + R.str(c.f.elevator_html($.error)))) + R.str("</p>")));
      }
      if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($.e))) && R.bool((R.cmp($.gamestate, 20) >= 0)))) && R.bool(R.eq(R.at($.e, "phase"), "finite", true)))) && R.bool(!R.eq(R.at($.e, "state"), "ended", true)))) && R.bool((R.cmp($.now, R.add(R.at($.e, "start_time"), 600)) < 0)))) && R.bool((R.cmp(R.at($.e, "joined"), 8) < 0))))) {
        c.emit((R.str((R.str("<section class=\"el-card\"><h2>⟪008705⟫</h2><p>"+event("elKit",{base:400,kits:8,money:300})+"</p><form method=\"post\"><input type=\"hidden\" name=\"el_join_token\" value=\"") + R.str(c.f.elevator_html(c.f.elevator_join_csrf($.user, $.e))))) + R.str("\"><div class=\"el-buttons\">")));
        const _loop25Source = R.dict([1, "⟪008709⟫", 2, "⟪008710⟫", 3, "⟪008711⟫", 4, "⟪008712⟫", 5, "⟪008713⟫", 9, "⟪008714⟫"]);
        _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
          c.tick();
          $.id = _loop25Key;
          $.label = R.copy(_loop25Source[_loop25Key]);
          c.emit((R.str((R.str((R.str((R.str("<button type=\"submit\" name=\"el_club\" value=\"") + R.str($.id))) + R.str("\">"))) + R.str($.label))) + R.str("</button>")));
        }
        c.emit((R.str((R.str((R.str((R.str("</div></form><p>⟪008715⟫ ") + R.str(R.at($.e, "joined")))) + R.str(" / 8 ⟪008716⟫ · ⟪008717⟫ "))) + R.str(c.f.max(0, (R.num(R.add(R.at($.e, "start_time"), 600)) - R.num($.now)))))) + R.str(" ⟪000091⟫</p></section>")));
      } else {
        c.emit("<section class=\"el-card\"><h2>⟪008718⟫</h2><p>⟪008719⟫</p></section>");
      }
      c.emit((R.str((R.str("<section class=\"el-card\"><h2>⟪008580⟫</h2>") + R.str(c.f.elevator_help()))) + R.str("</section></main></body></html>")));
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_ending_page", function rule_elevator_ending_page(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      try {
        $.user = R.copy(c.f.elevator_authorized());
        if (R.bool(!R.bool(c.f.elevator_lock()))) {
          throw c.create("RuntimeException", ["⟪008720⟫"]);
        }
        c.f.elevator_request_tick();
      } catch (_error) {
        if (c.catches(_error, "RuntimeException")) {
          $.ex = _error;
          c.f.elevator_page_start("⟪008721⟫");
          c.emit((R.str((R.str("<p>") + R.str(c.f.elevator_html($.ex.getMessage())))) + R.str("</p></main></body></html>")));
          return null;
        } else throw _error;
      }
      c.f.elevator_page_start("⟪008721⟫");
      c.emit("<span class=\"el-kicker\">ELEVATOR / JOURNAL</span><h1>⟪008722⟫</h1>");
      $.q = R.copy($.db.query((R.str((R.str((R.str((R.str("SELECT * FROM ") + R.str($.gtablepre))) + R.str("elevator_results WHERE username="))) + R.str(c.f.elevator_sql(R.at($.user, "username"))))) + R.str(" ORDER BY finished_at DESC LIMIT 1"))));
      $.result = R.copy($.db.fetch_array($.q));
      if (R.bool($.result)) {
        $.d = R.copy(c.f.elevator_decode(R.at($.result, "details")));
        if (R.bool(R.eq(R.at($.result, "result"), "escape", true))) {
          $.ecopy = R.copy(c.f.elevator_escape_copy(R.int((R.lookup($.d, "floor", true) ?? 0)), !R.bool(!R.bool(R.lookup($.d, "perfect")))));
          $.heading = R.copy(R.at($.ecopy, "title"));
          $.afterglow = (R.str((R.str("<p>") + R.str(c.f.elevator_html(R.at($.ecopy, "afterglow"))))) + R.str("</p>"));
        } else {
          $.heading = R.copy(R.at(R.dict(["dead", "⟪008723⟫", "quit", "⟪008724⟫"]), R.at($.result, "result")));
          $.afterglow = R.copy((R.bool(R.eq(R.at($.result, "phase"), "endless", true)) ? (R.str((R.str("<p>") + R.str(c.f.elevator_html((R.bool((R.cmp(R.int(R.at($.result, "direction")), 0) > 0)) ? "⟪008725⟫" : "⟪008726⟫"))))) + R.str("</p>")) : ""));
        }
        const report = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<section class=\"el-card\"><h2>") + R.str(c.f.elevator_html($.heading)))) + R.str("</h2>"))) + R.str($.afterglow))) + R.str("<p>⟪008727⟫ "))) + R.str(R.int(R.at($.result, "depth"))))) + R.str(" ⟪008728⟫ "))) + R.str((R.bool(R.eq(R.at($.result, "phase"), "endless", true)) ? "⟪008729⟫" : "⟪008730⟫")))) + R.str(" ⟪008731⟫ "))) + R.str(R.int(R.at($.result, "reward"))))) + R.str(" ⟪008732⟫"))) + R.str((R.bool(R.at($.result, "paid")) ? "⟪008733⟫" : "⟪008734⟫")))) + R.str("</p><p>⟪008735⟫"))) + R.str(c.f.elevator_html(c.f.date("Y-m-d H:i:s", R.at($.result, "finished_at")))))) + R.str("</p></section>"));
        if ($.result.round_id && $.result.round_id === $.gamevars.elevator?.round) c.replayEnding = report;
        c.emit(report);
      } else {
        c.emit("<p>⟪008736⟫<a href=\"game.php\">⟪008737⟫</a></p>");
      }
      c.emit(c.f.elevator_honor_wall());
      c.emit("<section class=\"el-card\"><h2>⟪008738⟫</h2><p>⟪008739⟫</p><p>⟪008740⟫</p></section></main></body></html>");
      return null;
    } finally { R.release($); }
  });
  c.declare("elevator_honor_wall", function rule_elevator_honor_wall(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.html = "";
      const _loop26Source = R.dict([1, "⟪008741⟫", (-R.num(1)), "⟪008742⟫"]);
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.dir = _loop26Key;
        $.label = R.copy(_loop26Source[_loop26Key]);
        R.modify(R.slot($, "html"), ".", (R.str((R.str("<section class=\"el-card\"><h2>") + R.str(c.f.elevator_html($.label)))) + R.str("</h2><p class=\"el-muted\">⟪008743⟫</p><table><thead><tr><th>⟪008744⟫</th><th>⟪008745⟫</th><th>⟪008746⟫</th><th>⟪008747⟫</th></tr></thead><tbody>")));
        $.q = R.copy($.db.query(("SELECT username,depth,depth_time,finished_at FROM " + R.str($.gtablepre) + "elevator_results WHERE phase='endless' AND direction=" + R.str($.dir) + " ORDER BY depth DESC,depth_time ASC,finished_at ASC LIMIT 20")));
        _loop27: while (R.bool(($.r = R.copy($.db.fetch_array($.q))))) {
          c.tick();
          R.modify(R.slot($, "html"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<tr><td>") + R.str(c.f.elevator_html(R.at($.r, "username"))))) + R.str("</td><td>"))) + R.str(R.int(R.at($.r, "depth"))))) + R.str("</td><td>"))) + R.str(R.int(R.at($.r, "depth_time"))))) + R.str(" ⟪000091⟫</td><td>"))) + R.str(c.f.date("Y-m-d", R.at($.r, "finished_at"))))) + R.str("</td></tr>")));
        }
        R.modify(R.slot($, "html"), ".", "</tbody></table></section>");
      }
      return $.html;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
