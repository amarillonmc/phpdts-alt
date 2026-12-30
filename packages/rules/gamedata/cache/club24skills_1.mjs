// BUFFALO · gamedata/cache/club24skills_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club24.func.php")), $, true, false);
  $.club24cfg = R.copy(c.f.club24_config());
  R.child(R.slot($, "club_skillslist"), 24).value = R.list(["s_hp", "s_ad", "f_heal", "c24_verdict", "c24_roulette", "c24_gamble", "c24_reforge", "c24_allin"]);
  R.child(R.slot($, "cskills"), "c24_verdict").value = R.dict([
    "name", "⟪001077⟫",
    "tags", R.list(["passive"]),
    "maxlvl", 3,
    "cost", R.list([1, 2, 3, (-R.num(1))]),
    "input", "⟪001078⟫",
    "desc", "⟪001079⟫D6⟪001080⟫1⟪001081⟫6⟪001082⟫5⟪025972⟫6⟪001083⟫1⟪001084⟫+10⟪025703⟫<br>⟪001085⟫[^skillpara|c24_verdict-faces^]⟪025706⟫1⟪001086⟫[^skillpara|c24_verdict-rageback^]⟪025703⟫",
    "svars", R.dict(["lvl", 0, "faces", 0, "rageback", 0]),
    "pvars", R.list(["skillpara|c24_verdict-faces", "skillpara|c24_verdict-rageback"])
  ]);
  R.child(R.slot($, "cskills"), "c24_roulette").value = R.dict([
    "name", "⟪001087⟫",
    "tags", R.list(["battle"]),
    "maxlvl", 3,
    "cost", R.list([3, 4, 5, (-R.num(1))]),
    "input", "⟪001078⟫",
    "desc", ("⟪000600⟫" + R.str(R.at($.club24cfg, "roulette_rage")) + "⟪001088⟫D6⟪001089⟫D5⟪001090⟫D4⟪001091⟫" + R.str(R.at($.club24cfg, "roulette_mult_low")) + "⟪025972⟫" + R.str(R.at($.club24cfg, "roulette_mult_high")) + "⟪001092⟫" + R.str(R.at($.club24cfg, "roulette_unarmed_cap")) + "⟪001093⟫<br>⟪001094⟫[^skillpara|c24_roulette-chambers^]⟪025703⟫"),
    "bdesc", ("⟪000600⟫" + R.str(R.at($.club24cfg, "roulette_rage")) + "⟪001095⟫[^skillpara|c24_roulette-chambers^]⟪025703⟫"),
    "svars", R.dict(["lvl", 0, "chambers", 0]),
    "vars", R.dict(["ragecost", R.copy(R.at($.club24cfg, "roulette_rage"))]),
    "pvars", R.list(["skillpara|c24_roulette-chambers"])
  ]);
  R.child(R.slot($, "cskills"), "c24_gamble").value = R.dict([
    "name", "⟪001096⟫",
    "tags", R.list(["battle"]),
    "maxlvl", 3,
    "cost", R.list([2, 3, 4, (-R.num(1))]),
    "input", "⟪001078⟫",
    "desc", ("⟪000600⟫" + R.str(R.at($.club24cfg, "gamble_rage")) + "⟪001097⟫0⟪001098⟫" + R.str(R.at($.club24cfg, "gamble_rage_lv3")) + "⟪001099⟫<br>⟪001100⟫[^skillpara|c24_gamble-rerolls^]⟪001101⟫[^skillpara|c24_gamble-ragecut^]⟪025703⟫"),
    "bdesc", "⟪001102⟫[^skillpara|c24_gamble-rerolls^]⟪001103⟫[^skillpara|c24_gamble-ragecut^]⟪025703⟫",
    "svars", R.dict(["lvl", 0, "rerolls", 0, "ragecut", 0]),
    "vars", R.dict(["ragecost", R.copy(R.at($.club24cfg, "gamble_rage"))]),
    "pvars", R.list(["skillpara|c24_gamble-rerolls", "skillpara|c24_gamble-ragecut"])
  ]);
  R.child(R.slot($, "cskills"), "c24_reforge").value = R.dict([
    "name", "⟪001104⟫",
    "tags", R.list(["active"]),
    "maxlvl", 3,
    "cost", R.list([2, 3, 4, (-R.num(1))]),
    "input", "⟪001078⟫",
    "desc", ("⟪000600⟫" + R.str(R.at($.club24cfg, "reforge_rage")) + "⟪001105⟫0⟪025972⟫6⟪001106⟫E⟪001107⟫D⟪001108⟫S⟪001109⟫3E⟪001110⟫" + R.str(R.at($.club24cfg, "reforge_rage_lv3")) + "⟪025703⟫<br>⟪001111⟫[^skillpara|c24_reforge-ragecut^]⟪025703⟫"),
    "svars", R.dict(["lvl", 0, "ragecut", 0]),
    "pvars", R.list(["skillpara|c24_reforge-ragecut"])
  ]);
  R.child(R.slot($, "cskills"), "c24_allin").value = R.dict([
    "name", "⟪001112⟫",
    "tags", R.list(["switch"]),
    "maxlvl", 1,
    "cost", R.list([5, (-R.num(1))]),
    "input", "⟪001078⟫",
    "desc", ("⟪001113⟫" + R.str(R.at($.club24cfg, "allin_fluc_min")) + "⟪025972⟫" + R.str(R.at($.club24cfg, "allin_fluc_max")) + "⟪001114⟫" + R.str(R.at($.club24cfg, "allin_neg_pct")) + "%⟪001115⟫<br>⟪001116⟫[^skillpara|c24_allin-active^]（0⟪001117⟫1⟪001118⟫"),
    "svars", R.dict(["lvl", 0, "active", 0]),
    "pvars", R.list(["skillpara|c24_allin-active"])
  ]);
  const _loop1Source = R.list(["c24_verdict", "c24_roulette", "c24_gamble", "c24_reforge", "c24_allin"]);
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.c24sk = R.copy(_loop1Source[_loop1Key]);
    R.child(R.child(R.slot($, "cskills"), $.c24sk), "log").value = (R.str((R.str("⟪001119⟫") + R.str(R.at(R.at($.cskills, $.c24sk), "name")))) + R.str("⟪001120⟫<br>"));
    R.child(R.child(R.slot($, "cskills"), $.c24sk), "events").value = R.list(["club24_upgrade"]);
    R.child(R.child(R.slot($, "cskills"), $.c24sk), "status").value = R.list([(R.str((R.str("skillpara|") + R.str($.c24sk))) + R.str("-lvl"))]);
    R.child(R.child(R.slot($, "cskills"), $.c24sk), "effect").value = R.dict([0, R.dict([(R.str((R.str("skillpara|") + R.str($.c24sk))) + R.str("-lvl")), "+=::1"])]);
  }
  const _loop2Source = R.dict(["c24_coin", "⟪001121⟫", "c24_dice", "⟪001122⟫"]);
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.c24sk = _loop2Key;
    $.c24name = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "cskills"), $.c24sk).value = R.dict([
      "name", R.copy($.c24name),
      "tags", R.list(["active"]),
      "input", "⟪001123⟫",
      "desc", (R.str((R.str("⟪001124⟫") + R.str((R.bool(R.eq($.c24sk, "c24_coin")) ? "⟪001125⟫" : "⟪001126⟫")))) + R.str("⟪001127⟫")),
      "events", R.list(["club24_skill"]),
      "log", "",
      "vars", R.dict(["ragecost", 10])
    ]);
  }
  R.remove($, "c24sk");
  R.remove($, "c24name");
  return 1;
}
