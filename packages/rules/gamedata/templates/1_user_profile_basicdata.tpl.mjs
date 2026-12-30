// BUFFALO · gamedata/templates/1_user_profile_basicdata.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table>\n<tr>\n<td>⟪011559⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.username);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪011670⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.nickinfo);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪016623⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.validgames);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪016624⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.wingames);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪011765⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.winning_rate);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪016622⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.credits);
  c.emit("</td>\n</tr>\n<tr>\n<td>⟪008732⟫</td>\n<td><pre>&#9;</pre></td>\n<td>");
  c.emit($.credits2);
  c.emit("</td>\n</tr>\n</table>\n");
  return 1;
}
