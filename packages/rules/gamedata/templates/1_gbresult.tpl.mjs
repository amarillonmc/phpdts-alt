// BUFFALO · gamedata/templates/1_gbresult.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.gblog = R.copy(R.at($.gamevars, "gblog"));
  $.bwlist = R.copy(R.at($.gamevars, "bwlist"));
  c.emit("<h3 style=\"font-size:16pt\" class=\"lime\">⟪013157⟫</h3>\n<div class=\"lime\">");
  c.emit($.gblog);
  c.emit("</div>\n");
  if (R.bool(!R.bool(!R.bool($.bwlist)))) {
    c.emit("<table border=\"1\">\n<tr>\n<th class=\"b1\"><span>⟪013158⟫</span></th>\n<th class=\"b1\"><span>⟪013159⟫</span></th>\n<th class=\"b1\"><span>⟪013160⟫</span></th>\n<th class=\"b1\"><span>⟪013161⟫</span></th>\n<th class=\"b1\"><span>⟪013162⟫</span></th>\n<th class=\"b1\"><span>⟪013163⟫</span></th>\n</tr>\n");
    if (R.bool(c.f.is_array($.bwlist))) {
      const _loop1Source = $.bwlist;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.bw = R.copy(_loop1Source[_loop1Key]);
        c.emit("<tr>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "uname"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "wager"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "bname"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "odds"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "crup"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.bw, "crrst"));
        c.emit("</span></td>\n</tr>\n");
      }
    }
    c.emit("</table>\n");
  }
  return 1;
}
