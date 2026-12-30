// BUFFALO · gamedata/templates/1_large_avatar.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.portrait_webp = R.copy(c.f.preg_replace("/\\.[^.\\/]+$/", ".webp", $.portrait));
  $.portrait_webp_url = R.copy((R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str($.portrait_webp)))) ? c.f.htmlspecialchars($.portrait_webp, c.constant("ENT_QUOTES"), "UTF-8") : ""));
  $.portrait_url = R.copy(c.f.htmlspecialchars($.portrait, c.constant("ENT_QUOTES"), "UTF-8"));
  if (R.bool((R.bool($.portrait_preview) || R.bool($.portrait_webp_url)))) {
    c.emit("<img width=\"140\" height=\"340\" alt=\"\" style=\"");
    c.emit($.portrait_style);
    c.emit("\" hidden data-fallback=\"avatar\" data-portrait-static=\"");
    c.emit($.portrait_url);
    c.emit("\"\n");
    if (R.bool($.portrait_webp_url)) {
      c.emit(" data-portrait-animation=\"");
      c.emit($.portrait_webp_url);
      c.emit("\"\n");
    }
    if (R.bool($.portrait_preview)) {
      c.emit(" data-portrait-preview\n");
    }
    c.emit(">\n");
    if (R.bool(!R.bool($.portrait_preview))) {
      c.emit("<noscript><img width=\"140\" height=\"340\" alt=\"\" style=\"");
      c.emit($.portrait_style);
      c.emit("\" src=\"");
      c.emit($.portrait_url);
      c.emit("\"></noscript>\n");
    }
  } else {
    c.emit("<img width=\"140\" height=\"340\" alt=\"\" style=\"");
    c.emit($.portrait_style);
    c.emit("\" src=\"");
    c.emit($.portrait_url);
    c.emit("\" data-fallback=\"avatar\">\n");
  }
  return 1;
}
