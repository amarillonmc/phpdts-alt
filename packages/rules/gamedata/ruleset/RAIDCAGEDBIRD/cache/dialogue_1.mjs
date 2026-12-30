// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/dialogue_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dialogues = c.table("RAIDCAGEDBIRD/dialogue_1","dialogues");
  $.dialogue_icon = c.table("RAIDCAGEDBIRD/dialogue_1","dialogue_icon");
  $.dialogue_log = c.table("RAIDCAGEDBIRD/dialogue_1","dialogue_log");
  $.dialogue_branch = c.table("RAIDCAGEDBIRD/dialogue_1","dialogue_branch");
  $.dialogue_ending = R.record();
  R.child(R.slot($, "dialogues"), "club23entry").value = R.list(["⟪002153⟫<br>⟪002154⟫", "⟪002157⟫<br>⟪002155⟫<br><span class=\"grey\">⟪002156⟫</span>", "⟪002158⟫<br>⟪002159⟫", "⟪002160⟫<br>⟪002161⟫"]);
  R.child(R.slot($, "dialogue_log"), "club23entry").value = "<span class=\"purple\">⟪002162⟫</span><br>⟪002163⟫<br>";
  R.child(R.slot($, "dialogues"), "club23_intrusion").value = R.list(["⟪002164⟫<br>⟪002165⟫", "⟪002167⟫<br>⟪002166⟫<br><br>⟪002168⟫"]);
  R.child(R.slot($, "dialogue_log"), "club23_intrusion").value = "<span class=\"grey\">⟪002169⟫</span><br>";
  return 1;
}
