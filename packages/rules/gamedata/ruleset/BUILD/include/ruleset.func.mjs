// BUFFALO · gamedata/ruleset/BUILD/include/ruleset.func.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_round_clock_hook", function rule_ruleset_round_clock_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return true;
    return null;
  });
  c.declare("ruleset_game_page_hook", function rule_ruleset_game_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.header("Location: build.php");
    return true;
    return null;
  });
  c.declare("ruleset_valid_page_hook", function rule_ruleset_valid_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.header("Location: build.php");
    return true;
    return null;
  });
  c.declare("ruleset_command_page_hook", function rule_ruleset_command_page_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.f.ob_clean();
    c.f.header("Content-Type: application/json; charset=utf-8");
    c.emit(c.f.json_encode(R.dict(["url", "build.php"])));
    return true;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
