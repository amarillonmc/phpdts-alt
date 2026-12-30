// BUFFALO · gamedata/templates/1_flash_controls.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" id=\"subcmd\" name=\"subcmd\" value=\"\">\n");
  if (R.bool(R.eq($.club, 20))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" id=\"elementmix\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='elementmix';postCmd('gamecmd','command.php');\">⟪011938⟫</button>\n");
  } else {
    c.emit("<button type=\"button\" class=\"cmdbutton\" id=\"itemmix\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemmix';postCmd('gamecmd','command.php');\">⟪011939⟫</button>\n");
  }
  c.emit("<button type=\"button\" class=\"cmdbutton\" id=\"itemmerge\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemmerge';postCmd('gamecmd','command.php');\">⟪011941⟫</button>\n<button type=\"button\" class=\"cmdbutton\" id=\"itemdrop\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemdrop';postCmd('gamecmd','command.php');\">⟪011942⟫</button>\n<button type=\"button\" class=\"cmdbutton\" id=\"cc\" data-action=\"swap\">[C]⟪011946⟫</button>\n<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_weapon';postCmd('gamecmd','command.php');\">⟪011948⟫</button>\n");
  if (R.bool((R.bool(!R.eq(c.f.strpos($.artk, "ss"), false, true)) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "songbook"))))))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='song';$('subcmd').name='song';postCmd('gamecmd','command.php');\">⟪000687⟫</button>\n");
  }
  if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemencase';postCmd('gamecmd','command.php');\">⟪011951⟫</button>\n<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemout';postCmd('gamecmd','command.php');\">⟪011952⟫</button>\n<button type=\"button\" class=\"cmdbutton\" onclick=\"$('mode').value='itemmain';$('command').value='iteminfo';postCmd('gamecmd','command.php');\">⟪011954⟫</button>\n");
  }
  c.emit("<br>\n");
  if (R.bool((R.bool(c.f.in_array($.pls, $.shops)) || R.bool(!R.bool(c.f.check_skill_unlock("c11_ebuy", $.pdata)))))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" id=\"aa\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_shop';postCmd('gamecmd','command.php');\">[A]⟪011969⟫</button>\n");
  } else {
    c.emit("<button type=\"button\" class=\"cmdbutton\" disabled title=\"⟪013095⟫\">⟪013094⟫</button>\n");
  }
  if (R.bool(c.f.in_array($.pls, $.depots))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_depot';postCmd('gamecmd','command.php');\">⟪011971⟫</button>\n");
  }
  if (R.bool((R.bool(R.eq($.club, 7)) || R.bool(R.eq($.club, 8))))) {
    c.emit("<button type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_adtsk';postCmd('gamecmd','command.php');\">\n");
    if (R.bool(R.eq($.club, 7))) {
      c.emit("⟪011974⟫\n");
    } else {
      c.emit("⟪011977⟫\n");
    }
    c.emit("</button>\n");
  }
  c.emit("<button type=\"button\" class=\"cmdbutton\" id=\"s\" onclick=\"showModalDialog($('terminal'));\">[S]⟪013096⟫ / ⟪013097⟫</button>\n<button type=\"button\" class=\"cmdbutton\" id=\"v\" onclick=\"showModalDialog($('skillpage'));\">[V]⟪011996⟫</button>\n<p class=\"grey\">⟪013098⟫ \n");
  c.emit(c.f.flash_cfg("idle_seconds"));
  c.emit(" ⟪013099⟫ \n");
  c.emit(c.f.flash_cfg("idle_hp"));
  c.emit(" ⟪007449⟫\n");
  c.emit(c.f.flash_cfg("idle_sp"));
  c.emit(" ⟪013100⟫ID⟪013101⟫</p>\n");
  return 1;
}
