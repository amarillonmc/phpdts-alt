// BUFFALO · gamedata/templates/1_itemfind.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪014525⟫ <span class=\"yellow\">");
  c.emit($.itm0_words);
  c.emit("</span>⟪014526⟫");
  c.emit($.itmk0_words);
  if (R.bool((R.bool($.itmsk0) && R.bool(!R.bool(c.f.is_numeric($.itmsk0)))))) {
    c.emit("⟪014527⟫");
    c.emit($.itmsk0_words);
  }
  c.emit("⟪014528⟫");
  c.emit($.itme0);
  c.emit("⟪014529⟫");
  c.emit($.itms0);
  c.emit("⟪025703⟫\n<br>\n<br>\n⟪014530⟫\n");
  c.include(c.f.template("race_equip"), $, false, false);
  c.emit("<br>\n<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"itemmain\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"itemget\">\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"itemget\" value=\"[Z]⟪005560⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"aa\" value=\"[A]⟪000486⟫\" onclick=\"\n");
  if (R.bool((R.bool(R.eq($.itmk0, "ZB")) && R.bool(R.eq($.itme0, 24))))) {
    c.emit("if(useClub24Card(0)) this.disabled=true;return false;\n");
  }
  c.emit("$('mode').value='command';$('command').value='itm0';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  if (R.bool(R.eq($.club, 20))) {
    c.emit("<input type=\"button\" id=\"cc\" class=\"cmdbutton\" name=\"split_itm\" value=\"[C]⟪014531⟫\" onclick=\"$('command').value='split_itm0';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  }
  c.emit("<br><br>\n<input type=\"button\" class=\"cmdbutton\" id=\"xx\" name=\"dropitm0\" value=\"[X]⟪014532⟫\" onclick=\"$('command').value='dropitm0';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  c.include(c.f.template("set_actions"), $, false, false);
  c.include(c.f.template("title_actions"), $, false, false);
  c.include(c.f.template("race_ai_command"), $, false, false);
  return 1;
}
