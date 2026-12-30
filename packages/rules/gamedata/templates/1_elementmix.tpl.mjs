// BUFFALO · gamedata/templates/1_elementmix.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!-- ⟪012031⟫ -->\n<div style=\"display: none;\">\n    \n");
  if (R.bool(c.f.is_array(c.f.range(0, 5)))) {
    const _loop1Source = c.f.range(0, 5);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.ekey = R.copy(_loop1Source[_loop1Key]);
      c.emit("    <span id=\"edesc");
      c.emit($.ekey);
      c.emit("\">");
      c.emit(R.at($.elements_info, $.ekey));
      c.emit("</span>\n    \n");
    }
  }
  c.emit("</div>\n<!-- ⟪012032⟫ -->\n<input type=\"hidden\" id=\"emixlist\" name=\"emixlist\" value=\"\">\n<input type=\"hidden\" id=\"emixnums\" name=\"emixnums\" value=\"\">\n\n<!-- ⟪012033⟫ -->\n⟪012034⟫<br>\n⟪012035⟫<br>\n<input type=\"hidden\" id=\"emax\" name=\"emax\" value=\"");
  c.emit($.emax);
  c.emit("\">\n<input type=\"hidden\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" name=\"command\" id=\"command\" value=\"menu\">\n<br>\n\n<div id=\"emixinfotop\" style=\"display: none;\"><span class=\"yellow\">⟪012036⟫</span></div>\n<div id=\"emixinfo\"></div>\n<br>\n<style>\n    div.emixpage input{\n        max-width: 55px;\n        margin-right: 5px; margin-bottom: 3px;\n    }\n</style>\n<div class=\"emixpage\">\n");
  if (R.bool($.element0)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(0,$('e0num').value);\">");
    c.emit(R.at($.elements_info, "0"));
    c.emit("<input type=\"hidden\" id=\"maxe0num\" value=\"");
    c.emit($.element0);
    c.emit("\">\n<input type=\"number\" id=\"e0num\" value=\"");
    c.emit($.element0);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element0);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element0);
    c.emit(")value=");
    c.emit($.element0);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  if (R.bool($.element1)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(1,$('e1num').value);\">");
    c.emit(R.at($.elements_info, "1"));
    c.emit("<input type=\"hidden\" id=\"maxe1num\" value=\"");
    c.emit($.element1);
    c.emit("\">\n<input type=\"number\" id=\"e1num\" value=\"");
    c.emit($.element1);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element1);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element1);
    c.emit(")value=");
    c.emit($.element1);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  if (R.bool($.element2)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(2,$('e2num').value);\">");
    c.emit(R.at($.elements_info, "2"));
    c.emit("<input type=\"hidden\" id=\"maxe2num\" value=\"");
    c.emit($.element2);
    c.emit("\">\n<input type=\"number\" id=\"e2num\" value=\"");
    c.emit($.element2);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element2);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element2);
    c.emit(")value=");
    c.emit($.element2);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  if (R.bool($.element3)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(3,$('e3num').value);\">");
    c.emit(R.at($.elements_info, "3"));
    c.emit("<input type=\"hidden\" id=\"maxe3num\" value=\"");
    c.emit($.element3);
    c.emit("\">\n<input type=\"number\" id=\"e3num\" value=\"");
    c.emit($.element3);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element3);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element3);
    c.emit(")value=");
    c.emit($.element3);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  if (R.bool($.element4)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(4,$('e4num').value);\">");
    c.emit(R.at($.elements_info, "4"));
    c.emit("<input type=\"hidden\" id=\"maxe4num\" value=\"");
    c.emit($.element4);
    c.emit("\">\n<input type=\"number\" id=\"e4num\" value=\"");
    c.emit($.element4);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element4);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element4);
    c.emit(")value=");
    c.emit($.element4);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  if (R.bool($.element5)) {
    c.emit("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddElementsToList(5,$('e5num').value);\">");
    c.emit(R.at($.elements_info, "5"));
    c.emit("<input type=\"hidden\" id=\"maxe5num\" value=\"");
    c.emit($.element5);
    c.emit("\">\n<input type=\"number\" id=\"e5num\" value=\"");
    c.emit($.element5);
    c.emit("\" min=\"0\" max=\"");
    c.emit($.element5);
    c.emit("\" oninput=\"if(value>");
    c.emit($.element5);
    c.emit(")value=");
    c.emit($.element5);
    c.emit(";if(value<0)value=0\" /> ⟪000026⟫<br>\n");
  }
  c.emit("</div>\n<br>\n\n<!--⟪012038⟫-->\n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
  $.quickmix = R.copy(c.f.quick_add_mix_elements($.pdata));
  c.emit("<span class=\"yellow\" >⟪012039⟫</span><br>\n");
  c.emit($.quickmix);
  c.emit("<br>\n<!--⟪012053⟫-->\n<span class=\"yellow\" >⟪012040⟫</span><br>\n› ⟪012054⟫<span class=\"lime\">⟪012041⟫</span>⟪012042⟫<br>\n⟪012055⟫<span class=\"lime\">⟪002223⟫</span>⟪012043⟫<span class=\"lime\">⟪011578⟫</span>⟪025703⟫<br>\n› ⟪012056⟫<span class=\"redseed\">⟪012044⟫</span>|<span class=\"blueseed\">⟪012045⟫</span>⟪012046⟫<br>\n⟪012057⟫<span class=\"redseed\">⟪012047⟫</span>|<span class=\"blueseed\">⟪012048⟫</span>⟪012049⟫<br>\n<br>\n<!-- ⟪012058⟫ -->\n<span class=\"yellow\">⟪012050⟫</span><span class=\"grey\">⟪012051⟫</span><input type=\"checkbox\" id=\"change_emax\" name=\"change_emax\" value=\"0\"><br>\n› ⟪012059⟫<span class=\"lime\">⟪012052⟫</span>⟪025703⟫<br>\n› ⟪012060⟫+⟪012061⟫<span class=\"yellow\">【<span id=\"s_emitme_max\" name=\"s_emitme_max\">");
  c.emit($.emax);
  c.emit("</span>】</span><br>\n<input type=\"range\" class=\"range\" style=\"width:220px\" id=\"emitme_max_r\" name=\"emixitmemax\" min=\"1\" max=\"100\" value=\"100\" onchange=\"getEmitmeR(1)\"><br>\n<br>\n<!-- ⟪012065⟫ -->\n<span class=\"yellow\">⟪012062⟫</span><span class=\"grey\">⟪012051⟫</span><input type=\"checkbox\" id=\"change_emr\" name=\"change_emr\" value=\"0\"><br>\n› ⟪012066⟫<span class=\"lime\">⟪012063⟫</span>⟪025703⟫<br>\n› ⟪012067⟫<span class=\"yellow\">【<span id=\"s_emitme_r\" name=\"s_emitme_r\">55</span>%】</span>⟪012064⟫<span class=\"yellow\">【<span id=\"s_emitms_r\" name=\"s_emitms_r\">45</span>%】</span><br>\n<input type=\"range\" class=\"range\" style=\"width:220px\" id=\"emitme_r\" name=\"emixitmer\" min=\"2\" max=\"98\" value=\"55\" onchange=\"getEmitmeR(0)\"><br>\n<span id=\"sr_warning\" name=\"sr_warning\" class=\"red\"></span>\n<br>\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"submit\" value=\"[Z]⟪011508⟫\" onclick=\"itemmixchooser();$('command').value='elementmix';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"submit\" value=\"[X]⟪012068⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">");
  return 1;
}
