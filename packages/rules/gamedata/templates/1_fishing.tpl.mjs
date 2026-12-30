// BUFFALO · gamedata/templates/1_fishing.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.fish_pls_name = R.copy((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls) != null)))) ? R.at(R.at($.hplsinfo, $.pgroup), $.pls) : R.at($.plsinfo, $.pls)));
  c.emit("⟪013086⟫<span class=\"yellow\">");
  c.emit($.fish_pls_name);
  c.emit("</span>⟪013087⟫");
  c.emit(R.at($.restinfo, $.state));
  c.emit("⟪013088⟫\n");
  if (R.bool((R.bool(!R.bool(!R.bool($.horizon))) && R.bool((R.lookup($.horizoninfo, $.horizon) != null))))) {
    c.emit("<span class=\"clan\">（");
    c.emit(R.at($.horizoninfo, $.horizon));
    c.emit("）</span>\n");
  }
  c.emit("<br>\n<span class=\"yellow\">⟪013089⟫ ");
  c.emit($.fishing_count);
  c.emit(" ⟪013090⟫</span><br>\n<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"fishing\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"rest\">\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"rest\" value=\"[Z]⟪013091⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"back\" value=\"[X]⟪013092⟫\" onclick=\"$('command').value='back';postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
