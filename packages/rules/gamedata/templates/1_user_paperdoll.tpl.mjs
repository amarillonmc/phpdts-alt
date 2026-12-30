// BUFFALO · gamedata/templates/1_user_paperdoll.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(($.paperdoll_boot != null)) && R.bool($.paperdoll_boot)))) {
    c.emit("<script type=\"application/json\" id=\"paperdoll-bootstrap\">");
    c.emit($.paperdoll_boot);
    c.emit("</script>\n<form id=\"paperdoll-editor\" method=\"post\" action=\"user.php?mode=paperdoll\">\n<h3>⟪016539⟫</h3>\n<p>⟪017323⟫</p>\n<div class=\"pd-editor-body\">\n<div class=\"pd-preview\">\n<div><canvas width=\"150\" height=\"210\" data-pd-preview=\"normal\" role=\"img\" aria-label=\"⟪017330⟫\"></canvas><span>⟪017324⟫</span></div>\n<div><canvas width=\"110\" height=\"160\" data-pd-preview=\"classic\" role=\"img\" aria-label=\"⟪017331⟫\"></canvas><span>⟪017325⟫</span></div>\n</div>\n<div class=\"pd-fields\"></div>\n</div>\n<div class=\"pd-footer\">\n<label class=\"pd-preference\"><input type=\"checkbox\" data-pd-classic> ⟪017326⟫</label>\n<p>⟪017327⟫<span data-pd-balance></span>　<span class=\"pd-cost\" aria-live=\"polite\"></span></p>\n<p class=\"pd-insufficient\" hidden>⟪017328⟫</p>\n<button type=\"submit\" data-pd-save disabled>⟪017329⟫</button>\n<p class=\"pd-message\" role=\"status\" aria-live=\"polite\"></p>\n</div>\n</form>\n");
  }
  return 1;
}
