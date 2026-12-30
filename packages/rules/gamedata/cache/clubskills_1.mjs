// BUFFALO · gamedata/cache/clubskills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.club_skillslist = c.table("BUFFALO/clubskills_1","club_skillslist");
  $.cskills_blist = c.table("BUFFALO/clubskills_1","cskills_blist");
  $.cskills_wlist = R.record();
  $.cskills_tags = c.table("BUFFALO/clubskills_1","cskills_tags");
  $.sktrapidatk = "<span class=\"gold\" tooltip2=\"⟪001183⟫\">⟪001182⟫</span>";
  $.sktpshield = "<span class=\"gold\" tooltip2=\"⟪001185⟫\">⟪001184⟫</span>";
  $.sktprp = "<span class=\"yellow\">⟪001186⟫</span>";
  $.sktpwhitedmg = "<span class=\"gold\" tooltip2=\"⟪001188⟫\">⟪001187⟫</span>";
  $.sktpzombie = "<span class=\"gold\" tooltip2=\"⟪001190⟫50%⟪001191⟫25%⟪001192⟫\">⟪001189⟫</span>";
  $.sktpemsdmg = "<span class=\"gold\" tooltip2=\"⟪001195⟫\r⟪001196⟫\r⟪001197⟫\r⟪001198⟫\r⟪001199⟫\r⟪001200⟫\">⟪025973⟫/⟪001187⟫</span>";
  $.cskills = c.table("BUFFALO/clubskills_1","cskills");
  c.include(c.f.config("club23skills", 1), $, false, true);
  c.include(c.f.config("club24skills", 1), $, false, true);
  const _loop1Source = R.dict(["c24_verdict", "⟪002019⟫", "c24_roulette", "⟪002020⟫", "c24_gamble", "⟪002021⟫", "c24_reforge", "⟪002022⟫", "c24_allin", "⟪002023⟫"]);
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.c24_fid = _loop1Key;
    $.c24_fline = R.copy(_loop1Source[_loop1Key]);
    if (R.bool((R.lookup(R.lookup($.cskills, $.c24_fid, true), "desc") != null))) {
      R.child(R.child(R.slot($, "cskills"), $.c24_fid), "desc").value = (R.str((R.str((R.str("<span class=\"grey\">") + R.str($.c24_fline))) + R.str("</span><br>"))) + R.str(R.at(R.at($.cskills, $.c24_fid), "desc")));
    }
  }
  if (R.bool((R.lookup($.cskills, "c24_allin") != null))) {
    R.child(R.child(R.slot($, "cskills"), "c24_allin"), "desc").value = R.copy(c.f.str_replace("⟪001116⟫[^skillpara|c24_allin-active^]（0⟪001117⟫1⟪001118⟫", "[^skill-active^]", R.at(R.at($.cskills, "c24_allin"), "desc")));
    R.child(R.child(R.slot($, "cskills"), "c24_allin"), "pvars").value = R.list(["skill-active"]);
  }
  R.remove($, "c24_fid");
  R.remove($, "c24_fline");
  c.include(c.f.config("club25skills", 1), $, false, true);
  c.include(c.f.config("fcgskills", 1), $, false, true);
  c.include(c.f.config("ending_skills", 1), $, false, true);
  if (R.bool((R.cmp((R.lookup($.current_ruleset_config, "title_system", true) ?? 2), 2) >= 0))) {
    const _loop2Source = c.include((R.str("/gamedata/cache") + R.str("/title_rewards_1.php")), $, false, true);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.tid = _loop2Key;
      $.reward = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.bool(R.at($.reward, 0)))) {
        continue _loop2;
      }
      R.child(R.slot($, "cskills"), (R.str("tl_reward_") + R.str($.tid))).value = R.dict(["name", R.copy(R.at($.reward, 0)), "desc", R.copy(R.at($.reward, 1)), "tags", R.list([R.copy((R.bool(c.f.in_array($.tid, R.list([46, 85, 112]), true)) ? "active" : "passive"))])]);
    }
    R.remove($, "tid");
    R.remove($, "reward");
  }
  return 1;
}
