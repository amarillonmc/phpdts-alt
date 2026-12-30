// BUFFALO · gamedata/templates/1_sp_extract_trait.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" name=\"command\" value=\"special\">\n<input type=\"hidden\" name=\"sp_cmd\" value=\"sp_extract_trait_selected\">\n<input type=\"hidden\" id=\"choice\" name=\"choice\" value=\"menu\">\n\n<span class=\"glitchb\">／＊</span><br>\n<span class=\"blueseed\">\n    ⟪017040⟫<br>\n    ⟪016982⟫<br>\n    <br>\n    ⟪017041⟫<br>\n    ⟪017042⟫<br>\n    <br>\n    ⟪017043⟫<br>\n    ⟪017044⟫<br>\n    <br>\n    ⟪017045⟫NPC⟪017046⟫<br>\n    ⟪017047⟫<br>\n    <br>\n    ⟪017048⟫<br>\n    ⟪017049⟫<br>\n    <br>\n    ⟪016993⟫\n    <br> \n</span>\n<span class=\"glitchb\">＊／</span><br>\n⟪016994⟫<br>⟪017039⟫<br>\n<br>\n");
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk1, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk1, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm1);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme1);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms1);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk1_words);
    c.emit("<br>\n<br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk2, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk2, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm2);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme2);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms2);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk2_words);
    c.emit("<br>\n<br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk3, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk3, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm3);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme3);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms3);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk3_words);
    c.emit("<br>\n<br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk4, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk4, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm4);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme4);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms4);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk4_words);
    c.emit("<br>\n<br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk5, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk5, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm5);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme5);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms5);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk5_words);
    c.emit("<br>\n<br>\n");
  }
  if (R.bool((R.bool(R.eq(c.f.strpos($.itmk6, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk6, "W"), 0, true))))) {
    c.emit("<input type=\"button\" onclick=\"$('choice').value='itm6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪011680⟫\">");
    c.emit($.itm6);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itme6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007408⟫\">");
    c.emit($.itme6);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itms6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪007659⟫\">");
    c.emit($.itms6);
    c.emit("<br>\n<input type=\"button\" onclick=\"$('choice').value='itmsk6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001193⟫\">");
    c.emit($.itmsk6_words);
    c.emit("<br>\n<br>\n");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪012068⟫\">");
  return 1;
}
