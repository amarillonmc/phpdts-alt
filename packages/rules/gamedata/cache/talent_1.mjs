import {event} from "../../../engine/events.mjs"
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
        "desc", event("talentStats",{bonus:R.keys($.talent_tree.bonus).map(key=>c.table("BUFFALO/talent_1","names")[key]+" +"+$.talent_tree.bonus[key]).join(event("list"))})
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
        "desc", event("talentCurrent",{bonus:R.keys($.talent_tree.benefit).map(key=>{
          const message=c.table("BUFFALO/talent_1","descs")[key];
          return event(message,{amount:$.talent_tree.benefit[key]});
        }).reduce((first,next)=>first?event("talentBenefits",{first,next}):next,"")})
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
