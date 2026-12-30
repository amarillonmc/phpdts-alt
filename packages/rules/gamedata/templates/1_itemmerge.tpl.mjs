// BUFFALO · gamedata/templates/1_itemmerge.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪015437⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n\n<!-- ⟪015434⟫ -->\n<input type=\"radio\" name=\"command\" id=\"itemmerge\" value=\"itemmerge\"><a onclick=sl('itemmerge'); href=\"javascript:void(0);\">⟪015434⟫</a>\n<div style=\"padding: 5px;\">\n    <span class=\"grey\">⟪015435⟫</span><br>\n    <select name=\"merge1\" onclick=sl('itemmerge'); href=\"javascript:void(0);\">\n    <option value=\"0\">⟪015436⟫<br />\n    \n");
  if (R.bool($.itms1)) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool($.itms2)) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool($.itms3)) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool($.itms4)) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool($.itms5)) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("<br />\n");
  }
  c.emit("    \n");
  if (R.bool($.itms6)) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("<br />\n");
  }
  c.emit("    </select>\n    <br><br>\n    <select name=\"merge2\" onclick=sl('itemmerge'); href=\"javascript:void(0);\">\n        <option value=\"0\">⟪015438⟫<br />\n        \n");
  if (R.bool($.itms1)) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool($.itms2)) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool($.itms3)) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool($.itms4)) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool($.itms5)) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("<br />\n");
  }
  c.emit("        \n");
  if (R.bool($.itms6)) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("<br />\n");
  }
  c.emit("        </select>\n</div>\n\n<br>\n\n<!-- ⟪015441⟫ -->\n<input type=\"radio\" name=\"command\" id=\"itemmove\" value=\"itemmove\"><a onclick=sl('itemmove'); href=\"javascript:void(0);\">⟪015439⟫</a>\n<div style=\"padding: 5px;\">\n    <span class=\"grey\">⟪015440⟫</span><br>\n    ⟪015442⟫\n    <select name=\"from\" onclick=sl('itemmove'); href=\"javascript:void(0);\">\n    <option value=\"0\">■ ⟪015443⟫  ⟪015444⟫ ■\n        \n");
  if (R.bool($.itms1)) {
    c.emit("<option value=\"1\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
  }
  c.emit("        \n");
  if (R.bool($.itms2)) {
    c.emit("<option value=\"2\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
  }
  c.emit("        \n");
  if (R.bool($.itms3)) {
    c.emit("<option value=\"3\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
  }
  c.emit("        \n");
  if (R.bool($.itms4)) {
    c.emit("<option value=\"4\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
  }
  c.emit("        \n");
  if (R.bool($.itms5)) {
    c.emit("<option value=\"5\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
  }
  c.emit("        \n");
  if (R.bool($.itms6)) {
    c.emit("<option value=\"6\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
  }
  c.emit("    </select>\n    <br>\n    ⟪015445⟫/⟪015446⟫\n    <select name=\"to\" onclick=sl('itemmove'); href=\"javascript:void(0);\">\n    <option value=\"0\">■ ⟪000553⟫  ⟪015447⟫ ■\n        \n");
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
  c.emit("        \n");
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
  c.emit("        \n");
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
  c.emit("        \n");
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
  c.emit("        \n");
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
  c.emit("        \n");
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
  c.emit("    </select>\n</div>\n\n<br>\n\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
