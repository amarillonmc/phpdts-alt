// BUFFALO · gamedata/templates/1_announce.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  $.local_admin = R.copy(c.f.file_get_contents("gamedata/adminmsg.htm"));
  $.local_system = R.copy(c.f.file_get_contents("gamedata/systemmsg.htm"));
  c.emit("<section class=\"bf-announcements\"><h2>⟪025709⟫</h2>\n ");
  if (R.bool((R.bool(!R.bool($.local_admin)) && R.bool(!R.bool($.local_system))))) {
    c.emit("<p>⟪025710⟫</p>");
  }
  c.emit(" <p>");
  c.emit($.local_admin);
  c.emit("</p><p>");
  c.emit($.local_system);
  c.emit("</p>\n </section>");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
