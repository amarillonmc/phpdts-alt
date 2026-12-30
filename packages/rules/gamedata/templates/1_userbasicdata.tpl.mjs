// BUFFALO · gamedata/templates/1_userbasicdata.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table align=\"center\">\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "register"))) {
    c.emit("<tr>\n<td>⟪011559⟫</td>\n<td><input type=\"text\" name=\"username\" size=\"15\" maxlength=\"15\" value=\"\"></td>\n<td>⟪017383⟫</td>\n</tr>\n<tr>\n<td>⟪017284⟫</td>\n<td><input type=\"password\" id=\"npass\" name=\"npass\" size=\"15\" maxlength=\"24\" value=\"\"></td>\n<td>⟪017384⟫</td>\n</tr>\n<tr>\n<td>⟪017285⟫</td>\n<td><input type=\"password\" id=\"rnpass\" name=\"rnpass\" size=\"15\" maxlength=\"24\" value=\"\"></td>\n<td>⟪017384⟫</td>\n</tr>\n");
  } else if (R.bool(R.eq(c.constant("CURSCRIPT"), "user"))) {
    c.emit("<tr>\n<td>⟪011559⟫</td>\n<td>");
    c.emit($.username);
    c.emit("</td>\n<td> </td>\n</tr>\n<tr>\n<td>⟪017283⟫</td>\n<td><input type=\"password\" id=\"opass\" name=\"opass\" size=\"15\" maxlength=\"24\" value=\"\"></td>\n<td> </td>\n</tr>\n<tr>\n<td>⟪017284⟫</td>\n<td><input type=\"password\" id=\"npass\" name=\"npass\" size=\"15\" maxlength=\"24\" value=\"\"></td>\n<td>⟪017384⟫</td>\n</tr>\n<tr>\n<td>⟪017285⟫</td>\n<td><input type=\"password\" id=\"rnpass\" name=\"rnpass\" size=\"15\" maxlength=\"24\" value=\"\"></td>\n<td>⟪017384⟫</td>\n</tr>\n<tr>\n<td>⟪017279⟫</td>\n");
    $.volume = R.copy((R.bool((R.lookup(c.globals._COOKIE, "volume") != null)) ? (R.num(c.f.filter_var(R.at(c.globals._COOKIE, "volume"), c.constant("FILTER_VALIDATE_FLOAT"))) * R.num(100)) : 20));
    $.v = R.copy((R.bool(($.volume != null)) ? $.volume : 20));
    c.emit("<td><input type=\"number\" name=\"volume\" min=\"0\" max=\"100\" value=\"");
    c.emit($.v);
    c.emit("\">%</td>\n<td>⟪017281⟫</td>\n</tr>\n");
  } else {
    c.emit("<tr>\n<td>⟪011559⟫</td>\n<td>");
    c.emit($.username);
    c.emit("</td>\n<td> </td>\n</tr>\n<tr>\n<td>⟪011698⟫</td>\n<td>!cannotedit!</td>\n<td> </td>\n</tr>\n");
  }
  c.emit("</table>");
  return 1;
}
