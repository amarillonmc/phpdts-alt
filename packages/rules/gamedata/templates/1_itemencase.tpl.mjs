// BUFFALO · gamedata/templates/1_itemencase.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪014524⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" name=\"command\" id=\"command\" value=\"menu\">\n<br>\n");
  if (R.bool($.itms1)) {
    c.emit("<input type=\"checkbox\" id=\"mitm1\" name=\"mitm1\" value=\"0\"><a onclick=\"$('mitm1').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm1);
    c.emit("/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk1,$.itmk1));
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("<input type=\"checkbox\" id=\"mitm2\" name=\"mitm2\" value=\"0\"><a onclick=\"$('mitm2').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm2);
    c.emit("/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk2,$.itmk2));
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("<input type=\"checkbox\" id=\"mitm3\" name=\"mitm3\" value=\"0\"><a onclick=\"$('mitm3').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm3);
    c.emit("/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk3,$.itmk3));
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("<input type=\"checkbox\" id=\"mitm4\" name=\"mitm4\" value=\"0\"><a onclick=\"$('mitm4').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm4);
    c.emit("/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk4,$.itmk4));
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("<input type=\"checkbox\" id=\"mitm5\" name=\"mitm5\" value=\"0\"><a onclick=\"$('mitm5').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm5);
    c.emit("/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk5,$.itmk5));
    c.emit("</a><br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("<input type=\"checkbox\" id=\"mitm6\" name=\"mitm6\" value=\"0\"><a onclick=\"$('mitm6').click();\" href=\"javascript:void(0);\">");
    c.emit($.itm6);
    c.emit("/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit(" · "+c.f.parse_skinfo_desc($.itmsk6,$.itmk6));
    c.emit("</a><br>\n");
  }
  c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011508⟫\" onclick=\"$('command').value='itemencase';itemmixchooser();postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"submit\" value=\"[X]⟪012068⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
