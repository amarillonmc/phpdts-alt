// BUFFALO · gamedata/templates/1_vn_records.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<form method=\"post\" name=\"vnworld\" onsubmit=\"return false;\">\n<input type=\"hidden\" name=\"vnmode\" id=\"vnmode\" value=\"none\">\n</form>\n<div id=\"vlog\">");
  c.emit($.vtips);
  c.emit("</div>\n⟪017503⟫<br>\n<span class=\"grey\">⟪017502⟫</span><br>\n<a href=\"vn_postitem.php\"><input type=\"button\" value=\"⟪017504⟫\"></a>\n<br><br>\n");
  if (R.bool(!R.bool(!R.bool($.carr)))) {
    c.emit("<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px width=\"100px\">⟪011743⟫</td>\n<td class=\"b1\">⟪011744⟫</td>\n<td class=\"b1\" width=\"60px\">⟪017498⟫</td>\n<td class=\"b1\">⟪011745⟫</td>\n<td class=\"b1\">⟪011746⟫</td>\n<td class=\"b1\">⟪011747⟫</td>\n<td class=\"b1\">⟪011748⟫</td>\n<td class=\"b1\">⟪011749⟫</td>\n<td class=\"b1\" width=\"25px\"></td>\n<td class=\"b1\" style=\"padding-left: 2px; padding-right: 2px;\">⟪011750⟫</td>\n<td class=\"b1\" style=\"padding-left: 3px; padding-right: 3px;\">⟪011751⟫</td>\n<td class=\"b1\" width=\"45px\">⟪011561⟫</td>\n\n</tr>\n");
    if (R.bool(c.f.is_array($.carr))) {
      const _loop1Source = $.carr;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.cid = _loop1Key;
        $.cinfo = R.copy(_loop1Source[_loop1Key]);
        c.emit("<tr>\n<td class=\"b3\">");
        c.emit(R.at($.cinfo, "creator"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.check_tips, R.at($.cinfo, "istatus")));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at(R.at($.vrclassinfo, R.at($.cinfo, "class")), "0"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:100px\">");
        c.emit(R.at($.cinfo, "stf0"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:100px\">");
        c.emit(R.at($.cinfo, "stf1"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:100px\">");
        c.emit(R.at($.cinfo, "stf2"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:100px\">");
        c.emit(R.at($.cinfo, "stf3"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:100px\">");
        c.emit(R.at($.cinfo, "stf4"));
        c.emit("</td>\n<td class=\"b3\"> → </td>\n<td class=\"b3\" >");
        c.emit(R.at($.cinfo, "itm_desc"));
        c.emit("</td>\n<td class=\"b3\" style=\"max-width:200px\">");
        c.emit(R.at($.cinfo, "result"));
        c.emit("</td>\n<td class=\"b3\">\n");
        if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.cinfo, "creator"), R.at($.udata, "username"))) || R.bool((R.cmp(R.at($.udata, "groupid"), $.vnmix_editor_group) >= 0)))) || R.bool(R.eq(R.at($.udata, "username"), $.gamefounder)))) && R.bool(!R.eq(R.at($.cinfo, "istatus"), 1))))) {
          c.emit("<form method=\"post\" action=\"vn_postitem.php\" name=\"vn_postitem\" onsubmit=\"vn_postitem.php\" style=\"margin: 0px\">\n<input type=\"hidden\" name=\"editor\" value=\"");
          c.emit($.cuser);
          c.emit("\">\n<input type=\"hidden\" name=\"editid\" value=\"");
          c.emit($.cid);
          c.emit("\">\n<input type=\"submit\" name=\"vnmode\" value=\"⟪011561⟫\">\n</form>\n");
        }
        c.emit("</td>\n</tr>\n");
      }
    }
    c.emit("</table>\n");
  } else {
    c.emit("<br>⟪017505⟫<br>\n");
  }
  return 1;
}
