// BUFFALO · gamedata/ruleset/ELEVATOR/include/elevator.skills.config.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("elevator_skill_definitions", function rule_elevator_skill_definitions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.defs = c.table("ELEVATOR/extra/elevator.skills.config","defs");
    return c.f.array_replace_recursive($.defs, (R.lookup(c.globals, "elevator_skill_definitions", true) ?? R.record()));
    return null;
  });
  c.declare("elevator_skill_pool_config", function rule_elevator_skill_pool_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return (R.lookup(c.globals, "elevator_skill_pool", true) ?? R.list([582, 572, 535, 723, 552, 458, 710, 738, 449, 456, 464, 513, 515, 532, 558, 570, 755, 760, 437, 443, 471, 422, 455, 442, 401, 761, 430, 801, 803, 804]));
    return null;
  });
  c.declare("elevator_equipment_skill_pool", function rule_elevator_equipment_skill_pool(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.ids = R.copy((R.lookup(c.globals, "elevator_equipment_skills", true) ?? R.list([582, 723, 449, 456, 464, 513, 515, 532, 558, 760, 437, 471, 422, 442, 401, 761])));
    return c.f.array_values(c.f.array_intersect(c.f.elevator_round_skill_pool(), c.f.array_map(function rule_closure_gamedata_ruleset_ELEVATOR_include_elevator_skills_config_php_46(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["id"]);
      return (R.str("el_") + R.str($.id));
      return null;
    }, $.ids)));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
