// BUFFALO · announce.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "announce");
  c.include("./include/common.inc.php", $, false, true);
  c.include(c.f.template("announce"), $, false, false);
  c.emit("\n");
  return 1;
}
