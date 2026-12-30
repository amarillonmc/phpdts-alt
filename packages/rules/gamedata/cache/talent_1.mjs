// BUFFALO · gamedata/cache/talent_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.talent_trees = c.table("BUFFALO/talent_1","talent_trees");
  $.talent_race_rules = c.table("BUFFALO/talent_1","talent_race_rules");
  $.talent_title_index = 9310;
  const _loop1Source = $.talent_trees;
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.talent_tree_id = _loop1Key;
    R.alias(R.slot($, "talent_tree"), R.slot(_loop1Source, _loop1Key));
    R.child(R.slot($, "talent_tree"), "title_id").value = R.increment(R.slot($, "talent_title_index"), 1, true);
    R.child(R.slot($, "talent_tree"), "nodes").value = R.list([
      R.dict(["name", R.copy(R.at($.talent_tree, "title")), "cost", 1, "kind", "title", "desc", "⟪005536⟫"]),
      R.dict([
        "name", "⟪005537⟫",
        "cost", 1,
        "kind", "bonus",
        "value", R.copy(R.at($.talent_tree, "bonus")),
        "desc", (R.str((R.str("⟪005538⟫") + R.str(c.f.implode("、", c.f.array_map(function rule_closure_gamedata_cache_talent_1_php_30(..._args) {
          const $ = R.bindArgs(R.scope(), _args, ["key","value"]);
          $.names = c.table("BUFFALO/talent_1","names");
          return (R.str((R.str(R.at($.names, $.key)) + R.str(" +"))) + R.str($.value));
          return null;
        }, c.f.array_keys(R.at($.talent_tree, "bonus")), c.f.array_values(R.at($.talent_tree, "bonus"))))))) + R.str("。"))
      ]),
      R.dict([
        "name", R.copy(R.at(R.at($.talent_tree, "skillnames"), 0)),
        "cost", 2,
        "kind", "skill",
        "value", R.asArray(R.at(R.at($.talent_tree, "skills"), 0)),
        "desc", (R.str(R.at(R.at($.talent_tree, "skilldesc"), 0)) + R.str(" ⟪005547⟫"))
      ]),
      R.dict([
        "name", R.copy(R.at($.talent_tree, "benefitname")),
        "cost", 1,
        "kind", "bonus",
        "value", R.copy(R.at($.talent_tree, "benefit")),
        "desc", (R.str((R.str("⟪005538⟫") + R.str(c.f.implode("；", c.f.array_map(function rule_closure_gamedata_cache_talent_1_php_32(..._args) {
          const $ = R.bindArgs(R.scope(), _args, ["key","value"]);
          $.descs = c.table("BUFFALO/talent_1","descs");
          return c.f.sprintf(R.at($.descs, $.key), $.value);
          return null;
        }, c.f.array_keys(R.at($.talent_tree, "benefit")), c.f.array_values(R.at($.talent_tree, "benefit"))))))) + R.str("。"))
      ]),
      R.copy((R.bool((R.lookup($.talent_tree, "race") != null)) ? R.dict(["name", "⟪005563⟫", "cost", 2, "kind", "race", "value", R.copy(R.at($.talent_tree, "race")), "desc", "⟪005564⟫"]) : R.dict(["name", "⟪005565⟫", "cost", 2, "kind", "bonus", "value", R.copy(R.at($.talent_tree, "bonus")), "desc", "⟪005566⟫"]))),
      R.dict([
        "name", R.copy(R.at(R.at($.talent_tree, "skillnames"), 1)),
        "cost", 3,
        "kind", "skill",
        "value", R.asArray(R.at(R.at($.talent_tree, "skills"), 1)),
        "desc", (R.str(R.at(R.at($.talent_tree, "skilldesc"), 1)) + R.str(" ⟪005547⟫"))
      ])
    ]);
  }
  R.remove($, "talent_tree");
  R.remove($, "talent_tree_id");
  R.remove($, "talent_title_index");
  return 1;
}
