// BUFFALO · gamedata/templates/1_command.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<input type=\"hidden\" id=\"subcmd\" name=\"subcmd\" value=\"\">\n<input type=\"hidden\" id=\"subcmd2\" name=\"subcmd2\" value=\"\">\n⟪011831⟫<br /><br />\n");
  c.include(c.f.template("race_command"), $, false, false);
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    if (R.bool((R.bool(R.eq($.pls, 34)) && R.bool(R.eq($.pgroup, 0))))) {
      c.emit("<input type=\"button\" value=\"⟪011903⟫\" onclick=\"$('command').value='sendo';postCmd('gamecmd','command.php');\">\n");
      if (R.bool((R.bool(R.eq($.art, "⟦i00402⟧")) && R.bool($.arts)))) {
        c.emit("<input type=\"button\" value=\"⟪011904⟫\" onclick=\"$('command').value='legacy_hall';postCmd('gamecmd','command.php');\">\n");
      }
    }
    if (R.bool(R.eq($.pgroup, 4))) {
      c.emit("<input type=\"button\" value=\"⟪011905⟫\" onclick=\"$('command').value='legacy_leave';postCmd('gamecmd','command.php');\">\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "platform", true), "active"))))) {
      c.emit("<input type=\"button\" value=\"⟪011906⟫\" onclick=\"$('command').value='projection_off';postCmd('gamecmd','command.php');\">\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "animal_debuff", true), "2"))))) {
      c.emit("<input type=\"button\" value=\"⟪011907⟫\" onclick=\"$('command').value='ending_struggle';postCmd('gamecmd','command.php');\">\n");
    }
    if (R.bool(c.f.erc_has($.pdata, "npc_talisman"))) {
      c.emit("<input type=\"button\" value=\"⟪011908⟫400⟪011909⟫\" onclick=\"$('command').value='ending_talisman';postCmd('gamecmd','command.php');\">\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "curses"))))) {
      c.emit("<input type=\"button\" value=\"⟪011910⟫2⟪011911⟫\" onclick=\"$('command').value='severe_cleanse';postCmd('gamecmd','command.php');\">\n");
    }
    if (R.bool((R.bool(R.eq($.pgroup, 3)) && R.bool(c.f.in_array($.pls, R.list([120, 126])))))) {
      c.emit("<input type=\"button\" value=\"⟪011912⟫\" onclick=\"$('mode').value='special';$('command').value='shop30';postCmd('gamecmd','command.php');\">\n");
    }
    c.emit("<br>\n");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"search\" value=\"[Z]⟪011913⟫\" onclick=\"$('command').value='search';postCmd('gamecmd','command.php');this.disabled=true;\" \n");
  if (R.bool((R.bool((R.bool((R.cmp(c.f.array_search($.pls, $.arealist), $.areanum) <= 0)) && R.bool(!R.bool($.hack)))) && R.bool((R.bool((R.lookup($.plsinfo, $.pls) != null)) && R.bool(!R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n<select id=\"moveto\" name=\"moveto\" id=\"d\" onchange=\"$('command').value='move';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  c.include(c.f.template("move"), $, false, false);
  c.emit("</select>\n<!-- ⟪011914⟫ -->\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "smeo"))))) {
    c.emit("<br>\n");
    if (R.bool(c.f.is_array(R.at($.clbpara, "smeo")))) {
      const _loop1Source = R.at($.clbpara, "smeo");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.smkey = _loop1Key;
        $.sm = R.copy(_loop1Source[_loop1Key]);
        c.emit("<input type=\"button\" class=\"cmdbutton\" style=\"padding: 0px; margin-top: 15px;\"\n");
        $.sm_nm = R.copy(c.f.parse_itmname_words(R.at($.sm, "2"), 1, 10));
        if (R.bool(R.eq(R.at($.sm, "1"), "itm"))) {
          c.emit("value=\"⟪011915⟫ ");
          c.emit($.sm_nm);
          c.emit("\"\n");
        } else if (R.bool(R.eq(R.at($.sm, "1"), "enemy"))) {
          c.emit("value=\"⟪010155⟫ ");
          c.emit($.sm_nm);
          c.emit("\"\n");
        } else if (R.bool(R.eq(R.at($.sm, "1"), "corpse"))) {
          c.emit("value=\"⟪011916⟫ ");
          c.emit($.sm_nm);
          c.emit(" ⟪011917⟫\"\n");
        } else if (R.bool(R.eq(R.at($.sm, "1"), "corpse"))) {
          c.emit("value=\"⟪002252⟫ ");
          c.emit($.sm_nm);
          c.emit(" ⟪011918⟫\"\n");
        }
        c.emit("onclick=\"$('mode').value='command';$('command').value='memory");
        c.emit($.smkey);
        c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
      }
    }
  }
  c.emit("<br />\n<!-- ⟪011919⟫ -->\n<br />\n");
  if (R.bool($.itms1)) {
    c.emit("<input type=\"button\" id=\"11\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk1, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk1, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk1, "A"), 0, true))))) {
      c.emit("value=\"[1]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[1]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk1, "ZB")) && R.bool(R.eq($.itme1, 24))))) {
      c.emit("if(useClub24Card(1)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm1';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm1);
    c.emit("</span>/");
    c.emit($.itme1);
    c.emit("/");
    c.emit($.itms1);
    c.emit("<br>\n");
  }
  if (R.bool($.itms2)) {
    c.emit("<input type=\"button\" id=\"22\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk2, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk2, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk2, "A"), 0, true))))) {
      c.emit("value=\"[2]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[2]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk2, "ZB")) && R.bool(R.eq($.itme2, 24))))) {
      c.emit("if(useClub24Card(2)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm2';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm2);
    c.emit("</span>/");
    c.emit($.itme2);
    c.emit("/");
    c.emit($.itms2);
    c.emit("<br>\n");
  }
  if (R.bool($.itms3)) {
    c.emit("<input type=\"button\" id=\"33\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk3, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk3, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk3, "A"), 0, true))))) {
      c.emit("value=\"[3]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[3]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk3, "ZB")) && R.bool(R.eq($.itme3, 24))))) {
      c.emit("if(useClub24Card(3)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm3';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm3);
    c.emit("</span>/");
    c.emit($.itme3);
    c.emit("/");
    c.emit($.itms3);
    c.emit("<br>\n");
  }
  if (R.bool($.itms4)) {
    c.emit("<input type=\"button\" id=\"44\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk4, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk4, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk4, "A"), 0, true))))) {
      c.emit("value=\"[4]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[4]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk4, "ZB")) && R.bool(R.eq($.itme4, 24))))) {
      c.emit("if(useClub24Card(4)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm4';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm4);
    c.emit("</span>/");
    c.emit($.itme4);
    c.emit("/");
    c.emit($.itms4);
    c.emit("<br>\n");
  }
  if (R.bool($.itms5)) {
    c.emit("<input type=\"button\" id=\"55\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk5, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk5, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk5, "A"), 0, true))))) {
      c.emit("value=\"[5]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[5]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk5, "ZB")) && R.bool(R.eq($.itme5, 24))))) {
      c.emit("if(useClub24Card(5)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm5';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm5);
    c.emit("</span>/");
    c.emit($.itme5);
    c.emit("/");
    c.emit($.itms5);
    c.emit("<br>\n");
  }
  if (R.bool($.itms6)) {
    c.emit("<input type=\"button\" id=\"66\" class=\"cmdbutton\" \n");
    if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk6, "W"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk6, "D"), 0, true)))) || R.bool(R.eq(c.f.strpos($.itmk6, "A"), 0, true))))) {
      c.emit("value=\"[6]⟪007697⟫\"\n");
    } else {
      c.emit("value=\"[6]⟪000486⟫\"\n");
    }
    c.emit(" onclick=\"\n");
    if (R.bool((R.bool(R.eq($.itmk6, "ZB")) && R.bool(R.eq($.itme6, 24))))) {
      c.emit("if(useClub24Card(6)) this.disabled=true;return false;\n");
    }
    c.emit("$('mode').value='command';$('command').value='itm6';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"yellow\">");
    c.emit($.itm6);
    c.emit("</span>/");
    c.emit($.itme6);
    c.emit("/");
    c.emit($.itms6);
    c.emit("<br>\n");
  }
  c.emit("<br>\n\n<!-- ⟪007132⟫ -1 ⟪011920⟫-->\n");
  if (R.bool(R.eq($.club, 19))) {
    c.emit("【<span class=\"lime\">⟪011816⟫<span data-roll=\"rp\">");
    c.emit($.rp);
    c.emit("</span></span>】<br>\n");
  }
  if (R.bool(R.eq($.nick, 69))) {
    c.emit("【<span class=\"lime\">⟪011921⟫<span data-roll=\"randver1\">");
    c.emit(R.at($.clbpara, "randver1"));
    c.emit("</span>，<span data-roll=\"randver2\">");
    c.emit(R.at($.clbpara, "randver2"));
    c.emit("</span>，<span data-roll=\"randver3\">");
    c.emit(R.at($.clbpara, "randver3"));
    c.emit("</span></span>】<br>\n");
  }
  if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
    c.emit("【<span class=\"lime\">⟪011922⟫<span data-roll=\"diceRolled\">");
    c.emit(R.at($.clbpara, "diceRolled"));
    c.emit("</span></span>】<br>\n<br>\n【🍀<span class=\"minirainbow\">⟪011923⟫</span>🍀】<br>\n💥⟪011933⟫<span class=\"lime\">⟪011924⟫</span>⟪011925⟫<span class=\"yellow\">⟪011926⟫</span>⟪025704⟫<br>\n💥⟪011933⟫<span class=\"lime\">⟪011924⟫</span>⟪011925⟫<span class=\"yellow\">⟪011927⟫</span>⟪025704⟫<br>\n💥⟪011934⟫<span class=\"lime\">⟪011928⟫</span>⟪011929⟫<span class=\"yellow\">⟪011930⟫</span>⟪025704⟫<br>\n💥⟪011935⟫<span class=\"lime\">⟪011931⟫</span>⟪011929⟫<span class=\"yellow\">⟪011930⟫</span>⟪025704⟫<br>\n<br>\n【<span class=\"lime\">⟪011932⟫<span data-roll=\"traitorRoll\">");
    c.emit(R.at($.clbpara, "traitorRoll"));
    c.emit("</span></span>】<br>\n");
  }
  c.emit("<!-- ⟪007132⟫ 1 ⟪011936⟫ : ⟪011937⟫-->\n");
  if (R.bool(R.eq($.club, 20))) {
    if (R.bool($.clbstatusa)) {
      c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"elementmix\" name=\"elementmix\" value=\"■■■■\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='elementmix';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    } else {
      c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"elementmix\" name=\"elementmix\" value=\"⟪011938⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='elementmix';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    }
  } else {
    c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"itemmix\" name=\"itemmix\" value=\"⟪011939⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemmix';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  }
  c.emit("<span tooltip=\"⟪011940⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"itemmerge\" name=\"itemmerge\" value=\"⟪011941⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemmerge';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<input type=\"button\" class=\"cmdbutton\" id=\"itemdrop\" name=\"itemdrop\" value=\"⟪011942⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemdrop';postCmd('gamecmd','command.php');this.disabled=true;\">\n<br>\n\n<!-- ⟪007132⟫ 2 ⟪011936⟫: ⟪011943⟫-->\n<span tooltip=\"⟪011944⟫/⟪011945⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"cc\" name=\"sw_weapon\" value=\"[C]⟪011946⟫\" onclick=\"$('mode').value='itemmain';$('command').value='changewep';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<span tooltip=\"⟪011947⟫\">\n<input type=\"button\" class=\"cmdbutton\" name=\"sp_weapon\" value=\"⟪011948⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_weapon';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<span tooltip=\"⟪011949⟫\">\n");
  if (R.bool((R.bool(!R.eq(c.f.strpos($.artk, "ss"), false, true)) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "songbook"))))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"sp_weapon\" name=\"sp_weapon\" value=\"⟪000687⟫\" onclick=\"$('command').value='song';$('subcmd').name='song';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  }
  c.emit("</span>\n<br>\n\n<!-- ⟪007132⟫ 2.5 ⟪011936⟫: ⟪011950⟫-->\n");
  if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"itemencase\" name=\"itemencase\" value=\"⟪011951⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemencase';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"itemout\" name=\"itemout\" value=\"⟪011952⟫\" onclick=\"$('command').value='itemmain';$('subcmd').name='itemcmd';$('subcmd').value='itemout';postCmd('gamecmd','command.php');this.disabled=true;\">\n<span tooltip=\"⟪011953⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"itemmain\" name=\"itemmain\" value=\"⟪011954⟫\" onclick=\"$('mode').value='itemmain';$('command').value='iteminfo';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<br>\n");
  }
  c.emit("<!-- ⟪007132⟫ 3 ⟪011955⟫-->\n<span tooltip=\"⟪011956⟫\n");
  if (R.bool(R.eq($.pose, 8))) {
    c.emit("⟪011957⟫\n");
  }
  c.emit("\">\n<input type=\"button\" class=\"cmdbutton\" id=\"q\" name=\"rest1\" value=\"[Q]⟪003482⟫\" onclick=\"$('command').value='rest1';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<span tooltip=\"⟪011958⟫\n");
  if (R.bool(R.eq($.pose, 8))) {
    c.emit("⟪011957⟫\n");
  }
  c.emit("\">\n<input type=\"button\" class=\"cmdbutton\" id=\"w\" name=\"rest2\" value=\"[W]⟪001220⟫\" onclick=\"$('command').value='rest2';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n");
  if (R.bool(c.f.in_array($.pls, $.hospitals))) {
    c.emit("<span tooltip=\"⟪011959⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"e\" name=\"rest3\" value=\"[E]⟪003483⟫\" onclick=\"$('command').value='rest3';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n");
  }
  c.emit("<br>\n\n<!-- ⟪007132⟫ 3.5 ⟪011960⟫-->\n");
  if (R.bool((R.bool((R.cmp($.gamestate, 40) < 0)) && R.bool(!R.eq($.club, 22))))) {
    if (R.bool(!R.bool($.teamID))) {
      c.emit("<span tooltip=\"⟪000600⟫");
      c.emit($.team_sp);
      c.emit("⟪011961⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"teammake\" name=\"teammake\" value=\"⟪011962⟫\" onclick=\"$('command').value='team';$('subcmd').name='teamcmd';$('subcmd').value='teammake';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<span tooltip=\"⟪000600⟫");
      c.emit($.teamj_sp);
      c.emit("⟪011963⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"teammake\" name=\"teamjoin\" value=\"⟪011964⟫\" onclick=\"$('command').value='team';$('subcmd').name='teamcmd';$('subcmd').value='teamjoin';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n");
    } else {
      c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"teammake\" name=\"teamquit\" value=\"⟪011965⟫\" onclick=\"$('command').value='team';$('subcmd').name='teamcmd';$('subcmd').value='teamquit';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    }
    c.emit("<br />\n");
  }
  if (R.bool(R.eq($.club, 22))) {
    c.emit("<span tooltip=\"⟪011966⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"fireseed_manage\" name=\"fireseed_manage\" value=\"⟪011967⟫\" onclick=\"openSidePanelToFireseedTab();\">\n</span>\n<br />\n");
  }
  c.emit("<!-- ⟪007132⟫ 4 ⟪011968⟫-->\n");
  if (R.bool((R.bool(c.f.in_array($.pls, $.shops)) || R.bool(!R.bool(c.f.check_skill_unlock("c11_ebuy", $.pdata)))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"aa\" name=\"sp_shop\" value=\"[A]⟪011969⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_shop';postCmd('gamecmd','command.php');this.disabled=true;\">\n<br>\n");
  }
  if (R.bool(c.f.in_array($.pls, $.depots))) {
    c.emit("<span tooltip=\"⟪011970⟫\">\n<input type=\"button\" class=\"cmdbutton\" name=\"sp_depot\" value=\"⟪011971⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_depot';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<br>\n");
  }
  c.emit("<!-- ⟪007132⟫ 5 ⟪011972⟫-->\n");
  if (R.bool(R.eq($.club, 7))) {
    c.emit("<span tooltip=\"⟪011973⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_adtsk\" name=\"sp_adtsk\" value=\"⟪011974⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_adtsk';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_trapadtsk\" name=\"sp_trapadtsk\" value=\"⟪011975⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_trapadtsk';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<br />\n");
  } else if (R.bool(R.eq($.club, 8))) {
    c.emit("<span tooltip=\"⟪011976⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_adtsk\" name=\"sp_adtsk\" value=\"⟪011977⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_adtsk';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_trapadtsk\" name=\"sp_trapadtsk\" value=\"⟪011978⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_trapadtsk';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<span tooltip=\"⟪011979⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_poison\" name=\"sp_poison\" value=\"⟪011980⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_poison';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<br />\n    \n");
  } else if (R.bool(R.eq($.club, 21))) {
    c.emit("        <span tooltip=\"⟪011981⟫·⟪011982⟫\">\n            <input type=\"button\" class=\"cmdbutton\" id=\"sp_extract_trait\" name=\"sp_extract_trait\" value=\"⟪011983⟫🥚」\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_extract_trait';postCmd('gamecmd','command.php');this.disabled=true;\">\n        </span>\n        <span tooltip=\"⟪011984⟫\">\n            <input type=\"button\" class=\"cmdbutton\" id=\"sp_add_trait\" name=\"sp_add_trait\" value=\"⟪011985⟫🥚」\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_add_trait';postCmd('gamecmd','command.php');this.disabled=true;\">\n        </span>\n<span tooltip=\"⟪011986⟫/⟪011987⟫/⟪011988⟫\">\n            <input type=\"button\" class=\"cmdbutton\" id=\"sp_consume_trait\" name=\"sp_consume_trait\" value=\"⟪011989⟫🥚」\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_consume_trait';postCmd('gamecmd','command.php');this.disabled=true;\">\n        </span>\n        <br />\n");
  } else if (R.bool(R.eq($.club, 99))) {
    c.emit("<span tooltip=\"⟪011990⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"sp_pbomb\" name=\"sp_pbomb\" value=\"X ⟪011991⟫\" onclick=\"$('command').value='special';$('subcmd').name='sp_cmd';$('subcmd').value='sp_pbomb';postCmd('gamecmd','command.php');this.disabled=true;\">\n</span>\n<br />\n");
  }
  c.emit("<br />\n\n<!-- ⟪011992⟫ -->\n<span tooltip=\"⟪011993⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"s\" name=\"sp_terminal\" value=\"[S]⟪011992⟫\" onclick=\"showModalDialog($('terminal'));\">\n</span>\n");
  c.include(c.f.template("sp_terminal"), $, false, false);
  if (R.bool((R.bool((R.lookup($.gamevars, "apis") != null)) && R.bool((R.lookup($.clbpara, "console") != null))))) {
    c.include(c.f.template("sp_console_search"), $, false, false);
  }
  c.emit("<!-- ⟪011994⟫ -->\n<span tooltip=\"⟪011995⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"v\" name=\"skillstable\" value=\"[V]⟪011996⟫\" onclick=\"showModalDialog($('skillpage'));\">\n</span>\n");
  c.include(c.f.template("skillpage"), $, false, false);
  if (R.bool(!R.bool(!R.bool(c.f.get_skillpara("c11_merc", "id", $.clbpara))))) {
    c.emit("<span tooltip=\"⟪011997⟫\">\n<input type=\"button\" class=\"cmdbutton\" name=\"sp_mercpage\" value=\"⟪011998⟫\" onclick=\"showModalDialog($('mercpage'));\">\n</span>\n");
    c.include(c.f.template("skill_mercpage"), $, false, false);
  }
  c.emit("<!--<br>\n<span tooltip=\"⟪011999⟫\">\n<input type=\"button\" class=\"cmdbutton\" id=\"v\" name=\"skillstable\" value=\"⟪012000⟫\" onclick=\"showModalDialog($('skillpage'));\">\n</span> -->\n");
  return 1;
}
