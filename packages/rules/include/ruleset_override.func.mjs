// BUFFALO · include/ruleset_override.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("get_current_ruleset_id", function rule_get_current_ruleset_id(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool((R.bool((R.bool(!R.bool(($.groomid != null))) || R.bool(!R.bool(($.db != null))))) || R.bool(!R.bool(($.gtablepre != null)))))) {
        return "";
      }
      $.room_id = R.copy(c.f.intval($.groomid));
      $.result = R.copy($.db.query(("SELECT gruleset FROM " + R.str($.gtablepre) + "game WHERE groomid = " + R.str($.room_id))));
      if (R.bool($.db.num_rows($.result))) {
        $.room_data = R.copy($.db.fetch_array($.result));
        return R.at($.room_data, "gruleset");
      }
      return "";
      return null;
    } finally { R.release($); }
  });
  c.declare("is_all_random_mode", function rule_is_all_random_mode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.eq(c.f.get_current_ruleset_id(), "ACDTS_298SP4_AR");
    return null;
  });
  c.declare("init_ruleset_override", function rule_init_ruleset_override(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      $.ruleset_id = R.copy(c.f.get_current_ruleset_id());
      if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
        $.current_ruleset_config = R.copy(c.f.get_ruleset_config($.ruleset_id));
        c.f.error_log((R.str((R.str("RuleSet Override: ⟪007742⟫ ") + R.str(R.at(c.globals, "groomid")))) + R.str((" ⟪000486⟫ RuleSet: " + R.str($.ruleset_id)))));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("load_ruleset_override_functions", function rule_load_ruleset_override_functions(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.ruleset_id = R.copy(c.f.get_current_ruleset_id());
    if (R.bool((R.bool(!R.bool(!R.bool($.ruleset_id))) && R.bool(c.f.preg_match("/^[A-Za-z0-9_]+$/", $.ruleset_id))))) {
      $.override_files = R.list([
        (R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/"))) + R.str($.ruleset_id))) + R.str("/include/ruleset.func.php")),
        (R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/"))) + R.str($.ruleset_id))) + R.str("/include/ruleset_functions.php"))
      ]);
      const _loop1Source = $.override_files;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.override_file = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.file_exists($.override_file)))) {
          continue _loop1;
        }
        c.include($.override_file, $, true, false);
        c.f.error_log(("RuleSet Override: ⟪024603⟫ " + R.str($.ruleset_id) + " ⟪024604⟫"));
        break _loop1;
      }
    }
    return null;
  });
  c.declare("debug_ruleset_override", function rule_debug_ruleset_override(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.ruleset_id = R.copy(c.f.get_current_ruleset_id());
    $.is_all_random = R.copy(c.f.is_all_random_mode());
    c.emit("<pre>RuleSet Debug Info:\n");
    c.emit((R.str((R.str("⟪007742⟫ID: ") + R.str(R.at(c.globals, "groomid")))) + R.str("\n")));
    c.emit((R.str((R.str("RuleSet ID: ") + R.str((R.bool($.ruleset_id) ? $.ruleset_id : "NONE")))) + R.str("\n")));
    c.emit((R.str((R.str("⟪024605⟫: ") + R.str((R.bool($.is_all_random) ? "YES" : "NO")))) + R.str("\n")));
    c.emit("</pre>");
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
  R.alias(R.slot($, "ruleset_function_overrides"), R.slot(c.globals, "ruleset_function_overrides"));
  $.current_ruleset_config = null;
  $.ruleset_function_overrides = R.record();
  return 1;
}
