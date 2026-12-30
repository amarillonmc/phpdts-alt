// BUFFALO · gamedata/cache/club23skills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club23.func.php")), $, true, false);
  $.club23cfg = R.copy(c.f.club23_config());
  R.child(R.slot($, "club_skillslist"), 23).value = R.list(["s_hp", "s_ad", "f_heal", "c23_trauma", "c23_scrape", "c23_shroud", "c23_afterimage", "c23_patch", "c23_vacancy"]);
  R.child(R.slot($, "cskills"), "c23_trauma").value = R.dict([
    "name", "⟪001029⟫",
    "tags", R.list(["active"]),
    "input", "⟪001030⟫",
    "desc", ("⟪001033⟫<span class='purple'>⟪001031⟫</span>⟪001032⟫<br>⟪001034⟫" + R.str(R.at($.club23cfg, "memory_durability")) + "⟪025703⟫<br>⟪001035⟫" + R.str(R.at($.club23cfg, "memory_hit_rate")) + "%⟪001036⟫" + R.str(R.at($.club23cfg, "subliminal_per_effect")) + "⟪001038⟫S⟪001039⟫ NPC ⟪001040⟫ S⟪025703⟫<br>⟪001037⟫<br><span class='red'>⟪001041⟫ NPC ⟪001042⟫" + R.str(R.at($.club23cfg, "ordinary_damage_percent")) + "%⟪025703⟫</span><br><span class='grey'>⟪001043⟫</span>"),
    "events", R.list(["club23_skill"]),
    "log", ""
  ]);
  R.child(R.slot($, "cskills"), "c23_scrape").value = R.dict(["name", "⟪001044⟫", "tags", R.list(["passive"]), "desc", ("⟪001045⟫" + R.str(R.at($.club23cfg, "scrape_damage_percent")) + "%⟪001047⟫<br><span class='grey'>⟪001046⟫</span>")]);
  R.child(R.slot($, "cskills"), "c23_shroud").value = R.dict([
    "name", "⟪001048⟫",
    "tags", R.list(["active"]),
    "input", "⟪001049⟫",
    "desc", ("⟪001050⟫" + R.str(R.at($.club23cfg, "shroud_steps")) + "⟪001051⟫" + R.str(R.at($.club23cfg, "memory_effect")) + "⟪001052⟫" + R.str(R.at($.club23cfg, "memory_durability")) + "⟪001053⟫" + R.str(R.at($.club23cfg, "initial_claims")) + "⟪001056⟫<br>⟪001054⟫<span class='yellow'>[^skillpara|c23_shroud-steps^]</span>⟪025703⟫<br><span class='grey'>⟪001055⟫</span>"),
    "events", R.list(["club23_skill"]),
    "log", "",
    "svars", R.dict(["steps", (R.num(R.at($.club23cfg, "shroud_steps")) * R.num(R.at($.club23cfg, "initial_claims")))]),
    "pvars", R.list(["skillpara|c23_shroud-steps"])
  ]);
  R.child(R.slot($, "cskills"), "c23_afterimage").value = R.dict([
    "name", "⟪001057⟫",
    "tags", R.list(["passive"]),
    "desc", ("⟪001058⟫" + R.str(R.at($.club23cfg, "afterimage_seconds")) + "⟪001059⟫ S ⟪001060⟫" + R.str(R.at($.club23cfg, "afterimage_decay_percent")) + "%⟪001061⟫1⟪001062⟫<br>⟪001063⟫" + R.str(R.at($.club23cfg, "decay")) + "⟪001065⟫<br><span class='grey'>⟪001064⟫</span>")
  ]);
  R.child(R.slot($, "cskills"), "c23_patch").value = R.dict([
    "name", "⟪001066⟫",
    "tags", R.list(["active"]),
    "input", "⟪001066⟫",
    "desc", ("⟪001067⟫" + R.str(R.at($.club23cfg, "patch_durability")) + "⟪001068⟫" + R.str(R.at($.club23cfg, "patch_heal_percent")) + "%⟪001070⟫<br><span class='grey'>⟪001069⟫</span>"),
    "events", R.list(["club23_skill"]),
    "log", ""
  ]);
  R.child(R.slot($, "cskills"), "c23_vacancy").value = R.dict(["name", "⟪001071⟫", "tags", R.list(["passive"]), "desc", "⟪001074⟫1⟪001075⟫ S⟪001076⟫<br>⟪001072⟫<br><span class=\"grey\">⟪001073⟫</span>"]);
  return 1;
}
