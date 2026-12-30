// BUFFALO · register.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "register");
  c.include("./include/common.inc.php", $, false, true);
    $.icon = 0;
    $.gender = "m";
    $.iconarray = R.copy(c.f.get_iconlist());
    $.select_icon = 0;
    $.motto = R.copy(($.criticalmsg = R.copy(($.killmsg = R.copy(($.lastword = ""))))));
    c.include(c.f.template("register"), $, false, false);
  return 1;
}
