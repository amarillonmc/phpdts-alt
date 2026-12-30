// BUFFALO · gamedata/templates/1_team.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"team\">\n<input type=\"hidden\" name=\"command\" value=\"");
  c.emit($.teamcmd);
  c.emit("\">\n");
  if (R.bool(R.eq($.teamcmd, "teammake"))) {
    c.emit("<div>⟪011764⟫ :\n<select id=\"ticon\" name=\"ticon\" onchange=\"IconMover('ticonImg','ticon','t')\">\n    \n");
    if (R.bool(c.f.is_array(c.f.range(0, 12)))) {
      const _loop1Source = c.f.range(0, 12);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.icon = R.copy(_loop1Source[_loop1Key]);
        c.emit("        <option value=\"");
        c.emit($.icon);
        c.emit("\">");
        c.emit($.icon);
        c.emit("</option>\n    \n");
      }
    }
    c.emit("</select>\n</div>\n<div id=\"ticonImg\" class=\"iconimg\" >\n    <img src=\"img/t_0.gif\" alt=\"0\">\n</div>\n");
  }
  c.emit("<div>⟪011597⟫ : <input size=\"15\" type=\"text\" name=\"nteamID\" maxlength=\"30\"></div>\n<div>⟪017197⟫<div>\n<div>⟪011598⟫ : <input size=\"15\" type=\"text\" name=\"nteamPass\" maxlength=\"30\"></div>\n<div>⟪017197⟫<div>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
