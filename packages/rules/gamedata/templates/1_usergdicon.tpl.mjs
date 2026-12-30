// BUFFALO · gamedata/templates/1_usergdicon.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  $.u_templateid = c.options.skinIndex;
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table align=\"center\">\n<tr>\n<td>⟪011577⟫&nbsp;&nbsp;</td>\n<td>\n<input type=\"radio\" id=\"male\" name=\"gender\" onclick=\"userIconMover()\" value=\"m\" \n");
  if (R.bool(!R.eq($.gender, "f"))) {
    c.emit("checked\n");
  }
  c.emit(" >");
  c.emit(R.at($.sexinfo, "m"));
  c.emit(" &nbsp;&nbsp;\n<input type=\"radio\" name=\"gender\" onclick=\"userIconMover()\" value=\"f\" \n");
  if (R.bool(R.eq($.gender, "f"))) {
    c.emit("checked\n");
  }
  c.emit(">");
  c.emit(R.at($.sexinfo, "f"));
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪011580⟫</td>\n<td>\n<div>\n<div style=\"display:inline-block; vertical-align:top\">\n<br><br>\n<select id=\"icon\" name=\"icon\" style=\"width:80px\" onchange=\"userIconMover()\">\n");
  if (R.bool(c.f.is_array($.iconarray))) {
    const _loop1Source = $.iconarray;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.icon = R.copy(_loop1Source[_loop1Key]);
      c.emit($.icon);
    }
  }
  c.emit("</select>\n<br>\n（0⟪017388⟫\n</div>\n<div id=\"userIconImg\" class=\"iconImg\" style=\"display:inline-block;\" >\n");
  $.select_icon = R.int(($.select_icon ?? 0));
  if (R.bool((R.bool((R.cmp($.select_icon, 0) < 0)) || R.bool((R.cmp($.select_icon, c.f.player_icon_limit($.gender)) > 0))))) {
    $.select_icon = 0;
  }
  $.preview = R.copy(c.f.htmlspecialchars(c.f.avatar_image_path($.gender, $.select_icon), c.constant("ENT_QUOTES"), "UTF-8"));
  c.emit("<img src=\"");
  c.emit($.preview);
  c.emit("\" alt=\"");
  c.emit($.select_icon);
  c.emit("\">\n</div>\n</div>\n</td>\n</tr>\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "user"))) {
    c.emit("<tr>\n<td>⟪017269⟫</td>\n<td>\n<input type=\"radio\" id=\"template_1\" name=\"templateid\" value=\"0\" \n");
    if (R.bool(!R.bool($.u_templateid))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=\"sl('template_1')\">⟪017271⟫</a> &nbsp;&nbsp;\n<input type=\"radio\" id=\"template_2\" name=\"templateid\" value=\"1\" \n");
    if (R.bool(R.eq($.u_templateid, 1))) {
      c.emit("checked\n");
    }
    c.emit("><label for=\"template_2\">⟪017277⟫</label> &nbsp;&nbsp;\n<input type=\"radio\" id=\"template_3\" name=\"templateid\" value=\"2\" \n");
    if (R.bool(R.eq($.u_templateid, 2))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=\"sl('template_3')\">⟪017273⟫</a> &nbsp;&nbsp;\n<input type=\"radio\" id=\"template_4\" name=\"templateid\" value=\"3\" \n");
    if (R.bool(R.eq($.u_templateid, 3))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=\"sl('template_4')\">⟪017275⟫</a>\n</td>\n</tr>\n");
  }
  c.emit("</table>\n");
  return 1;
}
