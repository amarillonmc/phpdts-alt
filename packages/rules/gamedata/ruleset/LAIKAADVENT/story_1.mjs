// BUFFALO · gamedata/ruleset/LAIKAADVENT/story_1.php · f9b507c
import * as R from "../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "ruleset_stories"), R.slot(c.globals, "ruleset_stories"));
  R.alias(R.slot($, "ruleset_story_pages"), R.slot(c.globals, "ruleset_story_pages"));
  R.child(R.slot($, "ruleset_stories"), "LAIKAADVENT").value = R.dict([
    "opening", R.dict([
      "title", "⟪010605⟫",
      "content", "\n            <div class=\"story-content\">\n                <h3>⟪010606⟫</h3>\n                <p>⟪010607⟫</p>\n                <p>⟪010608⟫</p>\n                <p class=\"story-note\">⟪010609⟫</p>\n            </div>\n        ",
      "buttons", R.list([R.dict(["text", "⟪010610⟫", "action", "close"])])
    ]),
    "ending", R.dict([
      "title", "⟪010611⟫",
      "content", "\n            <div class=\"story-content\">\n                <h3>⟪010612⟫</h3>\n                <p>⟪010613⟫</p>\n            </div>\n        ",
      "buttons", R.list([R.dict(["text", "⟪010105⟫", "action", "redirect", "url", "index.php"])])
    ])
  ]);
  R.child(R.slot($, "ruleset_story_pages"), "LAIKAADVENT").value = R.dict([
    "opening", R.list(["⟪010616⟫<br><br>⟪010614⟫<span class=\"yellow\">⟪010615⟫</span>", "⟪010617⟫<br><br>⟪010618⟫", "<span class=\"red b\">■ LAIKA ADVENT ■</span><br><br>⟪010619⟫"]),
    "death", R.list(["⟪010620⟫<br><br>⟪010621⟫", "<span class=\"grey\">⟪010622⟫</span>"]),
    "end1", R.list(["⟪010623⟫<br><br>⟪010624⟫", "<span class=\"grey\">⟪010625⟫</span>"]),
    "end2_winner", R.list(["⟪010626⟫<br><br>⟪010627⟫", "<span class=\"evergreen b\">■ ⟪000449⟫ - ⟪026056⟫ ■</span><br><br><span class=\"grey\">⟪010628⟫</span>"]),
    "end2_other", R.list(["⟪010629⟫<br><br>⟪010630⟫"]),
    "end3_winner", R.list(["⟪010631⟫<br><br>⟪010632⟫", "<span class=\"evergreen b\">■ ⟪000468⟫ - ⟪026057⟫ ■</span><br><br><span class=\"grey\">⟪010633⟫</span>"]),
    "end3_other", R.list(["⟪010634⟫<br><br>⟪010635⟫"]),
    "end5_winner", R.list(["⟪010636⟫<br><br>⟪010637⟫", "<span class=\"evergreen b\">■ ⟪000463⟫ - ⟪026058⟫ ■</span>"]),
    "end5_other", R.list(["⟪010638⟫<br><br>⟪010639⟫"]),
    "end7_winner", R.list(["⟪010640⟫G.A.M.E.O.V.E.R⟪010641⟫<br><br>⟪010642⟫", "<span class=\"evergreen b\">■ ⟪000476⟫ - ⟪026059⟫ ■</span><br><br><span class=\"grey\">⟪010643⟫</span>"]),
    "end7_other", R.list(["⟪010644⟫<br><br>⟪010645⟫"])
  ]);
  return 1;
}
