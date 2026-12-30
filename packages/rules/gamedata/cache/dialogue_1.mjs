// BUFFALO · gamedata/cache/dialogue_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dialogues = c.table("BUFFALO/dialogue_1","dialogues");
  $.dialogue_icon = c.table("BUFFALO/dialogue_1","dialogue_icon");
  $.dialogue_log = c.table("BUFFALO/dialogue_1","dialogue_log");
  $.dialogue_branch = c.table("BUFFALO/dialogue_1","dialogue_branch");
  $.dialogue_ending = R.record();
  R.child(R.slot($, "dialogues"), "club23entry").value = R.list(["⟪002153⟫<br>⟪002154⟫", "⟪002157⟫<br>⟪002155⟫<br><span class=\"grey\">⟪002156⟫</span>", "⟪002158⟫<br>⟪002159⟫", "⟪002160⟫<br>⟪002161⟫"]);
  R.child(R.slot($, "dialogue_log"), "club23entry").value = "<span class=\"purple\">⟪002162⟫</span><br>⟪002163⟫<br>";
  R.child(R.slot($, "dialogues"), "club23_intrusion").value = R.list(["⟪002164⟫<br>⟪002165⟫", "⟪002167⟫<br>⟪002166⟫<br><br>⟪002168⟫"]);
  R.child(R.slot($, "dialogue_log"), "club23_intrusion").value = "<span class=\"grey\">⟪002169⟫</span><br>";
  R.child(R.slot($, "dialogues"), "xharmer_meet").value = R.dict([0, "⟪002170⟫", 1, "⟪002171⟫", 2, "⟪002172⟫", 3, "⟪002173⟫", 4, "⟪002174⟫", 5, "⟪002175⟫"]);
  R.child(R.slot($, "dialogue_branch"), "xharmer_meet").value = R.list(["⟪002176⟫", "⟪002177⟫"]);
  R.child(R.slot($, "dialogues"), "sendo_goodbye").value = R.dict([0, "⟪002178⟫", 1, "⟪002179⟫", 2, "⟪002180⟫", 3, "⟪002181⟫"]);
  R.child(R.slot($, "dialogues"), "xharmer_quest_gift").value = R.dict([0, "⟪002182⟫", 1, "⟪002183⟫", 2, "<span class=\"tmagenta\">⟪002184⟫</span>", 3, "<span class=\"tmagenta\">⟪002185⟫</span>"]);
  R.child(R.slot($, "dialogue_log"), "xharmer_quest_gift").value = "<span class=\"tmagenta\">⟪002186⟫</span><br>";
  R.child(R.slot($, "dialogues"), "xharmer_wing_coat").value = R.dict([0, "⟪002187⟫", 1, "⟪002188⟫", 2, "<span class=\"tmagenta\">⟪002189⟫</span>"]);
  R.child(R.slot($, "dialogue_log"), "xharmer_wing_coat").value = "<span class=\"spitem2\">⟪002190⟫</span><br>";
  R.child(R.slot($, "dialogues"), "xharmer_iris_coat").value = R.dict([0, "⟪002191⟫", 1, "⟪002192⟫", 2, "<span class=\"tmagenta\">⟪002193⟫</span>"]);
  R.child(R.slot($, "dialogue_log"), "xharmer_iris_coat").value = "<span class=\"spitem2\">⟪002194⟫</span><br>";
  R.child(R.slot($, "dialogues"), "xharmer_corebox").value = R.dict([0, "⟪002195⟫", 1, "⟪002196⟫", 2, "⟪002197⟫", 3, "<span class=\"tmagenta\">⟪002198⟫</span>"]);
  R.child(R.slot($, "dialogue_log"), "xharmer_corebox").value = "<span class=\"spitem2\">⟪002199⟫</span><br>";
  return 1;
}
