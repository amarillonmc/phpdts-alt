// BUFFALO · gamedata/templates/1_sp_pose.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017070⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"special\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool(c.f.is_array($.apose))) {
    const _loop1Source = $.apose;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = R.copy(_loop1Source[_loop1Key]);
      c.emit("<input type=\"radio\" name=\"command\" id=\"pose");
      c.emit($.key);
      c.emit("\" value=\"pose");
      c.emit($.key);
      c.emit("\"><a onclick=sl('pose");
      c.emit($.key);
      c.emit("'); href=\"javascript:void(0);\" >");
      c.emit(R.at($.poseinfo, $.key));
      c.emit("</a><br>\n");
    }
  }
  c.emit(" \n\n");
  return 1;
}
