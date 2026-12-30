// BUFFALO · gamedata/templates/1_club23_status.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "subliminal")))) && R.bool((R.cmp($.hp, 0) > 0))))) {
    $.c23_view_cfg = R.copy(c.f.club23_config());
    c.emit("<div class=\"purple\" style=\"padding:6px\" role=\"status\">\n    <strong class=\"\n");
    if (R.bool((R.cmp(R.at($.clbpara, "subliminal"), R.at($.c23_view_cfg, "distortion_threshold")) >= 0))) {
      c.emit("glitchb\n");
    }
    c.emit("\">⟪011876⟫");
    c.emit(R.at($.clbpara, "subliminal"));
    c.emit("</strong>\n    \n");
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "subliminal_afterimage_until")))) && R.bool((R.cmp(R.at($.clbpara, "subliminal_afterimage_until"), $.now) > 0))))) {
      c.emit("    \n");
      $.c23_view_left = (R.num(R.at($.clbpara, "subliminal_afterimage_until")) - R.num($.now));
      c.emit("    <span>／⟪011877⟫");
      c.emit($.c23_view_left);
      c.emit("⟪000091⟫</span>\n    \n");
    }
    c.emit("    <br><span>⟪011878⟫</span>\n</div>\n");
  }
  return 1;
}
