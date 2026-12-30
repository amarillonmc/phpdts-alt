// BUFFALO · gamedata/ruleset/FLASH/include/flash.content.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_cfg", function rule_flash_cfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    return R.at(R.at(c.globals, "flash_config"), $.key);
    return null;
  });
  c.declare("flash_html", function rule_flash_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    return c.f.htmlspecialchars(R.str($.s), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("flash_say", function rule_flash_say(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["s"]);
    R.modify(R.child(R.temp(c.globals), "log"), ".", (R.str(c.f.flash_html($.s)) + R.str("<br>")));
    return null;
  });
  c.declare("flash_story", function rule_flash_story(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","title","text"], [0]);
    try {
      R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "scene").value = R.dict(["title", R.copy($.title), "text", R.copy($.text)]);
      R.modify(R.child(R.temp(c.globals), "log"), ".", (R.str((R.str("<span class=\"yellow\">") + R.str(c.f.flash_html($.title)))) + R.str("</span><br>")));
      c.f.flash_say($.text);
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_revival_text", function rule_flash_revival_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    $.lines = c.table("FLASH/extra/flash.content","lines");
    return R.at($.lines, c.f.min(12, c.f.max(1, R.int($.n))));
    return null;
  });
  c.declare("flash_report_text", function rule_flash_report_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    $.texts = c.table("FLASH/extra/flash.content","texts");
    return (R.lookup($.texts, $.key, true) ?? "");
    return null;
  });
  c.declare("flash_friends", function rule_flash_friends(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict(["porter", R.list([90, 0]), "nurse", R.list([93, 17]), "cook", R.list([93, 16])]);
    return null;
  });
  c.declare("flash_ending_copy", function rule_flash_ending_copy(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "flash"));
    $.res = R.copy((R.lookup($.s, "result", true) ?? ""));
    $.reason = R.copy((R.lookup($.s, "reason", true) ?? ""));
    if (R.bool(R.eq($.res, "lost", true))) {
      return R.list(["⟪010021⟫", (R.str((R.bool(R.eq($.reason, "timeout", true)) ? "⟪010022⟫" : "⟪010023⟫")) + R.str("⟪010024⟫"))]);
    }
    if (R.bool(R.eq($.res, "escape_bad", true))) {
      return R.list(["⟪010025⟫", "⟪010026⟫"]);
    }
    if (R.bool(R.eq($.res, "easter", true))) {
      if (R.bool(R.eq($.reason, "gameover", true))) {
        return R.list(["⟪010027⟫", "⟪010028⟫G.A.M.E.O.V.E.R⟪010029⟫"]);
      }
      return R.list(["⟪010027⟫", "⟪010030⟫"]);
    }
    $.text = "⟪010031⟫";
    if (R.bool(R.eq($.res, "true", true))) {
      R.modify(R.slot($, "text"), ".", "⟪010032⟫");
      R.modify(R.slot($, "text"), ".", (R.bool((R.cmp(R.at($.s, "deaths"), c.f.flash_cfg("boundary_revives")) >= 0)) ? "⟪010033⟫" : "⟪010034⟫"));
    } else if (R.bool(!R.bool(R.lookup($.s, "jojo_missing")))) {
      R.modify(R.slot($, "text"), ".", "⟪010035⟫");
    }
    return R.list([R.copy((R.bool(R.eq($.res, "true", true)) ? "⟪010036⟫" : "⟪010037⟫")), R.copy($.text)]);
    return null;
  });
  c.declare("flash_ending_extras", function rule_flash_ending_extras(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    $.s = R.copy(R.at(R.at($.p, "clbpara"), "flash"));
    $.out = R.record();
    if (R.bool((R.cmp((R.lookup($.s, "deaths", true) ?? 0), 1) <= 0))) {
      R.child(R.slot($, "out"), "⟪010038⟫").value = "⟪010039⟫";
    }
    if (R.bool((R.cmp(R.int((R.lookup($.p, "killnum", true) ?? 0)), 35) >= 0))) {
      R.child(R.slot($, "out"), "⟪010040⟫").value = "⟪010041⟫";
    }
    if (R.bool((R.cmp((R.lookup($.s, "fed", true) ?? 0), 12) >= 0))) {
      R.child(R.slot($, "out"), "⟪010042⟫").value = "⟪010043⟫";
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "death_places")))) && R.bool((R.cmp(c.f.max(R.at($.s, "death_places")), 3) >= 0))))) {
      R.child(R.slot($, "out"), "⟪010044⟫").value = "⟪010045⟫";
    }
    if (R.bool((R.cmp((R.num((R.lookup($.s, "finished", true) ?? 0)) - R.num(R.at(R.at(R.at(c.globals, "gamevars"), "flash"), "start"))), 3000) >= 0))) {
      R.child(R.slot($, "out"), "⟪010046⟫").value = "⟪010047⟫";
    }
    if (R.bool((R.bool((R.cmp((R.lookup($.s, "gate_trips", true) ?? 0), 3) >= 0)) || R.bool((R.cmp((R.lookup($.s, "origin_trips", true) ?? 0), 16) >= 0))))) {
      R.child(R.slot($, "out"), "⟪010048⟫").value = "⟪010049⟫";
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.s, "jojo_missing")))) && R.bool(!R.eq((R.lookup($.s, "result", true) ?? ""), "escape_bad", true))))) {
      R.child(R.slot($, "out"), "⟪010050⟫").value = "⟪010051⟫";
    }
    return $.out;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
