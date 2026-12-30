// BUFFALO · gamedata/cache/club25skills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  $.club25cfg = R.copy(c.f.club25_config());
  R.child(R.slot($, "club_skillslist"), 25).value = R.list(["s_hp", "s_ad", "f_heal", "c25_karma", "c25_modify", "c25_hide", "c25_feed", "c25_field", "c25_trip", "c25_line", "c25_net"]);
  R.child(R.slot($, "cskills"), "c25_karma").value = R.dict([
    "name", "⟪001128⟫",
    "tags", R.list(["passive"]),
    "desc", ("⟪001129⟫" + R.str(R.at($.club25cfg, "weapon_percent")) + "%⟪001130⟫" + R.str(R.at($.club25cfg, "hazard_percent")) + "%⟪001131⟫<br>⟪001132⟫" + R.str(R.at($.club25cfg, "reward_wd")) + "⟪001134⟫<br><span class='grey'>⟪001133⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c25_modify").value = R.dict([
    "name", "⟪001135⟫",
    "tags", R.list(["active"]),
    "input", "⟪001135⟫",
    "desc", ("⟪001136⟫" + R.str(R.at($.club25cfg, "modify_durability")) + "⟪001139⟫<br>⟪001137⟫<br><span class='grey'>⟪001138⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c25_hide").value = R.dict([
    "name", "⟪001140⟫",
    "tags", R.list(["active"]),
    "input", "⟪001141⟫",
    "desc", ("⟪000600⟫" + R.str(R.at($.club25cfg, "hide_sp")) + "⟪001142⟫" + R.str(R.at($.club25cfg, "hide_att_rate")) + "＋⟪001143⟫" + R.str(R.at($.club25cfg, "hide_wd_rate")) + "⟪001145⟫<br><span class='grey'>⟪001144⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c25_feed").value = R.dict([
    "name", "⟪001146⟫",
    "tags", R.list(["active"]),
    "input", "⟪001146⟫",
    "desc", ("⟪000600⟫" + R.str(R.at($.club25cfg, "feed_rage")) + "⟪001147⟫" + R.str(R.at($.club25cfg, "feed_effect")) + "⟪001148⟫" + R.str(R.at($.club25cfg, "feed_count")) + "⟪001150⟫<br><span class='grey'>⟪001149⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c25_field").value = R.dict(["name", "⟪001151⟫", "tags", R.list(["active"]), "input", "⟪001152⟫", "desc", "⟪001154⟫3⟪001155⟫<br><span class=\"grey\">⟪001153⟫</span>"]);
  R.child(R.slot($, "cskills"), "c25_trip").value = R.dict(["name", "⟪001156⟫", "tags", R.list(["active"]), "input", "⟪001157⟫", "desc", ("⟪000600⟫" + R.str(R.at($.club25cfg, "trip_sp")) + "⟪001159⟫<br><span class='grey'>⟪001158⟫</span>")]);
  R.child(R.slot($, "cskills"), "c25_line").value = R.dict([
    "name", "⟪001160⟫",
    "tags", R.list(["passive"]),
    "desc", ("⟪001161⟫" + R.str(R.at($.club25cfg, "trap_wd_rate")) + "⟪001162⟫" + R.str(R.at($.club25cfg, "copy_count")) + "⟪001163⟫" + R.str(R.at($.club25cfg, "trap_floor")) + "%⟪001166⟫<br>⟪001164⟫<br><span class='grey'>⟪001165⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c25_net").value = R.dict(["name", "⟪001167⟫", "tags", R.list(["battle"]), "desc", "⟪001168⟫", "bdesc", "⟪001169⟫"]);
  return 1;
}
