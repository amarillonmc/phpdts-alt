import {npcCaption} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_battle_rev.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<TABLE border=\"0\" width=720px height=430px align=\"center\" cellspacing=\"0\" cellpadding=\"0\" class=\"battle\">\n<tr>\n<td class=\"b8\" valign=\"top\" rowspan=2>\n<div style=\"position:relative;width:140px;height:340px;\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.tdata, "iconImgB"))))) {
    $.portrait = R.copy(R.at($.tdata, "iconImgB"));
    $.portrait_preview = false;
    $.portrait_style = (R.str("border:0;position:absolute;left:0;top:0;") + R.str((R.bool(R.eq(R.at($.tdata, "hp"), 0)) ? "filter:grayscale(100%)" : "")));
    c.include(c.f.template("large_avatar"), $, false, false);
  } else {
    c.emit("<IMG src=\"");
    c.emit(R.at($.tdata, "iconImg"));
    c.emit("\" style=\"border:0;height:80px;\n");
    if (R.bool(R.eq(R.at($.tdata, "hp"), 0))) {
      c.emit("filter: grayscale(100%)\n");
    }
    c.emit("\" />\n");
  }
  c.emit("</div>\n</td>\n<td colspan=2 width=580px>\n<table border=\"0\" cellspacing=\"0\" height=75px width=580px cellpadding=\"0\" width=\"100%\" valign=\"middle\">\n<tr>\n<td class=\"b1\" colspan=2 height=20px><span>");
  c.emit(R.at($.tdata, "lvlinfo"));
  c.emit("</span></td>\t\t\t\t\t\t\t\t\t\t\t\n<td class=\"b1\" colspan=2><span>");
  c.emit(R.at($.tdata, "nameinfo"));
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at(R.at($.tdata, "clbpara"), "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</span></td>\t\t\t\t\t\t\t\t\t\t\t\n<td class=\"b1\" colspan=2><span>");
  c.emit(R.at($.tdata, "typeinfo"));
  c.emit(R.at($.tdata, "sNoinfo"));
  c.emit("</span>\n");
  if (R.bool(R.eq(R.at($.sdata, "club"), 19))) {
    c.emit(" 【<span class=\"lime\">⟪011816⟫<span data-roll=\"rp\">");
    c.emit(R.at($.tdata, "rp"));
    c.emit("</span></span>】\n");
  }
  c.emit("</td>\t\t\t\t\t\t\t\t\t\t\t\n</tr>\n<tr>\n<td class=\"b2\" width=70px height=20px><span>⟪001313⟫</span></td>\n<td class=\"b3\" width=95px><span>");
  c.emit(R.at($.tdata, "ragestate"));
  c.emit("</span></td>\n<td class=\"b2\" width=70px><span>⟪001913⟫</span></td>\n<td class=\"b3\" width=105px><span>");
  c.emit(R.at($.tdata, "spstate"));
  c.emit("</span></td>\n<td class=\"b2\" width=70px><span>⟪001280⟫</span></td>\n<td class=\"b3\" width=170px><span>");
  c.emit(R.at($.tdata, "hpstate"));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪011817⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tdata, "wepestate"));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011818⟫</span></td>\n<td class=\"b3\"><span>\n");
  if (R.bool(!R.eq(R.at($.tdata, "wepk"), ""))) {
    c.emit(R.at($.tdata, "wepk_words"));
  } else {
    c.emit("？？？\n");
  }
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011575⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tdata, "wep_words"));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪011591⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tdata, "tacinfo"));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011590⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tdata, "poseinfo"));
  c.emit("</span></td>\n<td height=\"20px\" class=\"b2\"><span>⟪011819⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tdata, "infdata"));
  c.emit("</span></td>\n</tr>\n<tr>\n");
  if (R.bool((R.lookup(R.lookup($.sdata, "clbpara", true), "battle_turns") != null))) {
    c.emit("<td class=\"b2\" height=20px><span>⟪011820⟫</span></td>\n<td class=\"b3\"><span>");
    c.emit(R.at(R.at($.sdata, "clbpara"), "battle_turns"));
    c.emit("</span></td>\n");
  } else {
    c.emit("<td height=20px></td>\n<td></td>\n");
  }
  c.emit("<td></td>\n<td></td>\n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "skill"))))) {
    c.emit("<td class=\"b2\" height=20px>\n<span>⟪011821⟫</span>\n</td>\n<td class=\"b3\">\n<span><input type=\"button\" class=\"cmdbutton\" value=\"⟪011822⟫\" onclick=\"showModalDialog($('enemy_skillpage'));\"></span>\n</td>\n");
  }
  c.emit("</tr>\n</table>\n</td>\n</tr>\n<tr>\n<TD class=\"b8\" height=270px width=440px>\n<div style=\"position:relative;height:268px;width:438px;display: flex;align-items:center;justify-content: center;\">\n<span><B><FONT color=\"#ff0000\" size=\"5\" face=\"⟪011823⟫\">");
  c.emit($.battle_title);
  c.emit("</FONT></B></span>\n</div>\n</TD>\n<td class=\"b8\" width=140px rowspan=\"2\" valign=\"bottom\">\n<div style=\"position:relative;width:140px;height:350px;\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.sdata, "iconImgB"))))) {
    $.portrait = R.copy(R.at($.sdata, "iconImgB"));
    $.portrait_preview = false;
    $.portrait_style = (R.str("border:0;position:absolute;left:0;bottom:-10px;") + R.str((R.bool(R.eq(R.at($.sdata, "hp"), 0)) ? "filter:grayscale(100%)" : "")));
    c.include(c.f.template("large_avatar"), $, false, false);
  } else {
    c.emit("<IMG src=\"");
    c.emit(R.at($.sdata, "iconImg"));
    c.emit("\" style=\"border:0;height:80px;position:absolute;left:0;bottom:0;\n");
    if (R.bool(R.eq(R.at($.sdata, "hp"), 0))) {
      c.emit("filter: grayscale(100%)\n");
    }
    c.emit("\" />\n");
  }
  c.emit("</div>\n</td>\n</TR>\n<tr>\n<td colspan=2 width=580px>\n<table border=\"0\" width=580px height=80px cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td class=\"b1\" colspan=2 height=20px><span>");
  c.emit(R.at($.typeinfo, R.at($.sdata, "type")));
  c.emit("(");
  c.emit(event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.sdata.gd)),n:R.str($.sdata.sNo)}));
  c.emit(")</span></td>\n<td class=\"b1\" colspan=2><span>");
  c.emit(R.at($.sdata, "nameinfo"));
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.sdata, "clbpara", true), "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at(R.at($.sdata, "clbpara"), "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</span></td>\n<td class=\"b1\" colspan=2><span>Lv. ");
  c.emit(R.at($.sdata, "lvl"));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\" width=70px height=20px><span>⟪001280⟫</span></td>\n<td class=\"b3\" width=170px><span><span class=\"");
  c.emit($.hpcolor);
  c.emit("\">\n");
  if (R.bool((R.lookup($.sdata, "shield_info") != null))) {
    c.emit(R.at($.sdata, "shield_info"));
  }
  c.emit(R.at($.sdata, "hp"));
  c.emit(" / ");
  c.emit(R.at($.sdata, "mhp"));
  c.emit("</span></span></td>\n<td class=\"b2\" width=70px><span>⟪001913⟫</span></td>\n<td class=\"b3\" width=105px><span>");
  c.emit(R.at($.sdata, "sp"));
  c.emit(" / ");
  c.emit(R.at($.sdata, "msp"));
  c.emit("</span></td>\n<td class=\"b2\" width=70px><span>⟪001313⟫</span></td>\n<td class=\"b3\" width=95px><span>\n");
  if (R.bool((R.cmp(R.at($.sdata, "rage"), 30) >= 0))) {
    c.emit("<span class=\"yellow\">");
    c.emit(R.at($.sdata, "rage"));
    c.emit("</span>\n");
  } else {
    c.emit(R.at($.sdata, "rage"));
  }
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪011575⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.sdata, "wep_words"));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011818⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.sdata, "wepk_words"));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011817⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.sdata, "wepe"));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪011819⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.sdata, "infdata"));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011590⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.poseinfo, R.at($.sdata, "pose")));
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011591⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(R.at($.tacinfo, R.at($.sdata, "tactic")));
  c.emit("</span></td>\n</tr>\n</table>\n</td>\n</tr>\n</TABLE>\n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.tdata, "clbpara", true), "skill"))))) {
    c.emit("<dialog id=\"enemy_skillpage\" style=\"width: 568px; max-width: 90%;max-height: 80%;\">\n\n<p style=\"margin-left:0px; margin-top:0px; margin-right:0px; margin-bottom:0px;\">\n⟪011824⟫<span class=\"yellow\">");
    c.emit(R.at($.typeinfo, R.at($.tdata, "type")));
    c.emit(" ");
    c.emit(npcCaption($.tdata));
    c.emit("</span>⟪011827⟫\n⟪011828⟫<span class=\"yellow\">⟪011825⟫</span>⟪011829⟫\n<br><br>\n<table class=\"skilltable\" style=\"width:559px\">\n<tr>\n<td class=\"b1\" width=\"40\">\n<span>⟪011680⟫</span>\n</td>\n<td class=\"b1\">\n<span>⟪011826⟫</span>\n</td>\n</tr>\n");
    $.uidata = R.copy($.tdata);
    $.no_skill_input = 1;
    if (R.bool(c.f.is_array(R.at(R.at($.uidata, "clbpara"), "skill")))) {
      const _loop1Source = R.at(R.at($.uidata, "clbpara"), "skill");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.sknm = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.get_skilltags($.sknm, "player")))) {
          $.skdata = R.copy(c.f.init_clubskillsdata($.sknm, $.uidata));
          if (R.bool(c.f.is_array($.skdata))) {
            c.include(c.f.template(R.at($.skdata, "0")), $, false, false);
          } else if (R.bool(!R.bool(!R.bool($.skdata)))) {
            $.skid = R.copy($.skdata);
            c.include(c.f.template("skill_temp"), $, false, false);
          }
        }
      }
    }
    c.emit("</table>\n<br>⟪011830⟫<br>\n</p>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('enemy_skillpage'));this.disabled=true;\">\n</dialog>\n");
  }
  return 1;
}
