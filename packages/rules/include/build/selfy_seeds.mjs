// BUFFALO · include/build/selfy_seeds.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return c.table("BUFFALO/build/selfy_seeds","selfy_seeds");
  return 1;
}
