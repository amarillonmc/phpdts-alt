// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/story_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "ruleset_stories"), R.slot(c.globals, "ruleset_stories"));
  R.alias(R.slot($, "ruleset_story_pages"), R.slot(c.globals, "ruleset_story_pages"));
  R.child(R.slot($, "ruleset_stories"), "RAIDCAGEDBIRD").value = R.dict([
    "opening", R.dict([
      "title", "⟪010840⟫",
      "content", "\n\t\t\t<div class=\"story-content\">\n\t\t\t\t<h3>⟪010891⟫</h3>\n\t\t\t\t<p>⟪010892⟫</p>\n\t\t\t\t<p>⟪010893⟫</p>\n\t\t\t\t<p><span class=\"yellow\">⟪010894⟫</span>⟪010895⟫</p>\n\t\t\t\t<p><span class=\"yellow\">⟪010896⟫</span>⟪010897⟫</p>\n\t\t\t\t<p class=\"story-note\">⟪010898⟫</p>\n\t\t\t</div>\n\t\t",
      "buttons", R.list([R.dict(["text", "⟪010899⟫", "action", "close"])])
    ]),
    "ending", R.dict([
      "title", "⟪010900⟫",
      "content", "\n\t\t\t<div class=\"story-content\">\n\t\t\t\t<h3>⟪010901⟫</h3>\n\t\t\t\t<p>⟪010902⟫</p>\n\t\t\t</div>\n\t\t",
      "buttons", R.list([R.dict(["text", "⟪010105⟫", "action", "redirect", "url", "index.php"])])
    ])
  ]);
  R.child(R.slot($, "ruleset_story_pages"), "RAIDCAGEDBIRD").value = R.dict([
    "opening", R.list([
      "⟪010905⟫<br><br>⟪010903⟫<span class=\"red\">⟪010904⟫</span>",
      "⟪010909⟫<br><br>⟪010906⟫<span class=\"yellow\">⟪010907⟫</span>⟪010908⟫<span class=\"yellow\">⟪010718⟫</span>。",
      "<span class=\"evergreen b\">■ ROUTE A⟪010910⟫ / PvP ■</span><br>⟪010911⟫",
      "<span class=\"evergreen b\">■ ROUTE B⟪010912⟫ / PvE ■</span><br>⟪010913⟫",
      "⟪010915⟫<br><br><span class=\"red b\">⟪010914⟫</span>"
    ]),
    "death", R.list(["⟪010916⟫RAID⟪010917⟫<br><br>⟪010918⟫", "<span class=\"grey\">⟪010919⟫</span>"]),
    "end1", R.list(["⟪010920⟫<br><br>⟪010921⟫", "<span class=\"red b\">■ ⟪026060⟫ ■</span><br><br><span class=\"grey\">⟪010922⟫</span>"]),
    "extract", R.list(["⟪010923⟫<br><br>⟪010924⟫", "<span class=\"evergreen b\">⟪010925⟫</span><br><br><span class=\"grey\">⟪010926⟫</span>"]),
    "end8_winner", R.list(["⟪010927⟫", "⟪010929⟫<br><br><span class=\"evergreen b\">⟪010928⟫</span>", "⟪010930⟫"]),
    "end8_other", R.list(["⟪010931⟫", "<span class=\"evergreen b\">⟪010928⟫</span><br><br>⟪010932⟫"]),
    "end8", R.list(["⟪010933⟫", "<span class=\"evergreen b\">⟪010928⟫</span><br><br>⟪010934⟫"])
  ]);
  return 1;
}
