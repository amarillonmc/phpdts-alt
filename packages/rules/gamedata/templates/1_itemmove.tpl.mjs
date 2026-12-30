// BUFFALO · gamedata/templates/1_itemmove.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪015440⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" name=\"command\" id=\"command\" value=\"menu\">\n<br>\n⟪015442⟫\n<select name=\"from\">\n<option value=\"0\">■ ⟪015443⟫  ⟪015444⟫ ■\n");
  if (R.bool($.itms1)) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
  }
  if (R.bool($.itms2)) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
  }
  if (R.bool($.itms3)) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
  }
  if (R.bool($.itms4)) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
  }
  if (R.bool($.itms5)) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
  }
  if (R.bool($.itms6)) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
  }
  c.emit("</select>\n<br>\n⟪015445⟫/⟪015446⟫\n<select name=\"to\">\n<option value=\"0\">■ ⟪000553⟫  ⟪015447⟫ ■\n");
  if (R.bool($.itms1)) {
    c.emit("<option value=\"1\">⟪010146⟫1：");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
  } else {
    c.emit("<option value=\"1\">⟪010146⟫1\n");
  }
  if (R.bool($.itms2)) {
    c.emit("<option value=\"2\">⟪010146⟫2：");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
  } else {
    c.emit("<option value=\"2\">⟪010146⟫2\n");
  }
  if (R.bool($.itms3)) {
    c.emit("<option value=\"3\">⟪010146⟫3：");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
  } else {
    c.emit("<option value=\"3\">⟪010146⟫3\n");
  }
  if (R.bool($.itms4)) {
    c.emit("<option value=\"4\">⟪010146⟫4：");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
  } else {
    c.emit("<option value=\"4\">⟪010146⟫4\n");
  }
  if (R.bool($.itms5)) {
    c.emit("<option value=\"5\">⟪010146⟫5：");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
  } else {
    c.emit("<option value=\"5\">⟪010146⟫5\n");
  }
  if (R.bool($.itms6)) {
    c.emit("<option value=\"6\">⟪010146⟫6：");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
  } else {
    c.emit("<option value=\"6\">⟪010146⟫6\n");
  }
  c.emit("</select>\n<br>\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪011508⟫\" onclick=\"$('command').value='itemmove';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" value=\"⟪012068⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
