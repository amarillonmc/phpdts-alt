// BUFFALO · gamedata/ruleset/FLASH/cache/resources_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/resources_1.php")), $, false, true);
  R.child(R.slot($, "typeinfo"), 96).value = "⟪009854⟫";
  R.child(R.slot($, "typeinfo"), 97).value = "⟪009855⟫";
  R.child(R.slot($, "typeinfo"), 98).value = "⟪009856⟫";
  R.child(R.slot($, "killmsginfo"), 96).value = "……";
  R.child(R.slot($, "killmsginfo"), 97).value = "⟪009857⟫";
  R.child(R.slot($, "killmsginfo"), 98).value = "⟪009858⟫";
  R.child(R.slot($, "lwinfo"), 96).value = "⟪009859⟫";
  R.child(R.slot($, "lwinfo"), 97).value = "⟪009860⟫";
  R.child(R.slot($, "lwinfo"), 98).value = "……";
  R.child(R.slot($, "lwinfo"), "⟦n00195⟧").value = "⟪009859⟫";
  R.child(R.slot($, "lwinfo"), "⟦n00194⟧").value = "⟪009861⟫";
  return 1;
}
