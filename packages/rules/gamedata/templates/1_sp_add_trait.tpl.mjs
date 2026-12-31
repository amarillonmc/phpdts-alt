// BUFFALO · gamedata/templates/1_sp_add_trait.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"command\" />\n<input type=\"hidden\" name=\"command\" value=\"special\" />\n<input type=\"hidden\" name=\"sp_cmd\" value=\"sp_add_trait_selected\" />\n\n<span class=\"glitchb\">／＊</span><br>\n<span class=\"blueseed\">\n    ⟪016981⟫<br>\n    ⟪016982⟫<br>\n    <br>\n    ⟪016983⟫<br>\n    ⟪016984⟫~”<br>\n    <br>\n    ⟪016985⟫<br>\n    ⟪016986⟫<br>\n    <br>\n    ⟪016987⟫<br>\n    ⟪016988⟫50⟪016989⟫NPC⟪016990⟫<br>\n    <br>\n    ⟪016991⟫<br>\n    ⟪016992⟫<br>\n    <br>\n    ⟪016993⟫\n    <br> \n</span>\n<span class=\"glitchb\">＊／</span><br>\n⟪016994⟫<br>⟪016980⟫<br>\n\n<div style=\"padding: 5px;\">\n    <select data-code-slot data-power=\"⟪007408⟫\" data-uses=\"⟪007659⟫\" id=\"choice\" name=\"choice\" aria-label=\"⟪015436⟫\">\n    <option value=\"0\">⟪015436⟫<br />\n    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk1, "🥚"), 0, true))) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk2, "🥚"), 0, true))) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk3, "🥚"), 0, true))) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk4, "🥚"), 0, true))) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk5, "🥚"), 0, true))) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool(R.eq(c.f.strpos($.itmk6, "🥚"), 0, true))) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("<br />\n");
  }
  c.emit("    </select>\n    <br><br>\n    <select data-code-slot data-power=\"⟪007408⟫\" data-uses=\"⟪007659⟫\" id=\"choice2\" name=\"choice2\" aria-label=\"⟪015438⟫\">\n        <option value=\"0\">⟪015438⟫<br />\n        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk1, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk1, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk1, "🥚"), 0, true))))) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk2, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk2, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk2, "🥚"), 0, true))))) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk3, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk3, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk3, "🥚"), 0, true))))) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk4, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk4, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk4, "🥚"), 0, true))))) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk5, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk5, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk5, "🥚"), 0, true))))) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk6, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk6, "W"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk6, "🥚"), 0, true))))) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("<br />\n");
  }
  c.emit("        </select>\n</div>\n\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  c.emit(" <input type=\"button\" class=\"cmdbutton\" data-fragment-return value=\"⟪016656⟫\" onclick=\"this.form.elements.command.value='menu';postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
