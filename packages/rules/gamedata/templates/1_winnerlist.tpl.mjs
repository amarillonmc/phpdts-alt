import {victoryLabel} from "../../../engine/champions.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_winnerlist.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<br>\n\n<form method=\"post\" name=\"info\" onsubmit=\"winner.php\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"info\">\n<input type=\"hidden\" id=\"start\" name=\"start\" value=\"");
  c.emit($.gamenum);
  c.emit("\">\n<input type=\"hidden\" id=\"gnum\" name=\"gnum\" value=\"\">\n<center>\n<p>\n<input type=\"checkbox\" id=\"winner_show_wmode_2\" name=\"winner_show_wmode_2\" \n");
  if (R.bool(!R.bool(!R.bool($.winner_show_wmode_2)))) {
    c.emit("checked\n");
  }
  c.emit("><a onclick=\"$('winner_show_wmode_2').click();\">");
  c.emit(R.at($.gwin, "2"));
  c.emit("</a>&nbsp;&nbsp;\n<input type=\"checkbox\" id=\"winner_show_wmode_3\" name=\"winner_show_wmode_3\" \n");
  if (R.bool(!R.bool(!R.bool($.winner_show_wmode_3)))) {
    c.emit("checked\n");
  }
  c.emit("><a onclick=\"$('winner_show_wmode_3').click();\">");
  c.emit(R.at($.gwin, "3"));
  c.emit("</a>&nbsp;&nbsp;\n<input type=\"checkbox\" id=\"winner_show_wmode_5\" name=\"winner_show_wmode_5\" \n");
  if (R.bool(!R.bool(!R.bool($.winner_show_wmode_5)))) {
    c.emit("checked\n");
  }
  c.emit("><a onclick=\"$('winner_show_wmode_5').click();\">");
  c.emit(R.at($.gwin, "5"));
  c.emit("</a>&nbsp;&nbsp;\n<input type=\"checkbox\" id=\"winner_show_wmode_7\" name=\"winner_show_wmode_7\" \n");
  if (R.bool(!R.bool(!R.bool($.winner_show_wmode_7)))) {
    c.emit("checked\n");
  }
  c.emit("><a onclick=\"$('winner_show_wmode_7').click();\">");
  c.emit(R.at($.gwin, "7"));
  c.emit("</a>&nbsp;&nbsp;\n⟪017517⟫<input id=\"winner_show_winner\" name=\"winner_show_winner\" style=\"width: 120px;\" type=\"text\" value=\"");
  c.emit($.winner_show_winner);
  c.emit("\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪002663⟫\" onclick=\"document.info.command.value='list';document.info.submit();\">\n</p>\n<p>\n");
  if (R.bool((R.cmp($.result_num, $.winlimit) > 0))) {
    if (R.bool(!R.eq($.start, $.largest_mark))) {
      c.emit("<a onclick=\"document.info.start.value = '");
      c.emit($.largest_mark);
      c.emit("';document.info.command.value='list';document.info.submit();\">");
      c.emit(event("hallRound",{round:R.str($.largest_mark)}));
      c.emit("</a>&nbsp;&nbsp;...&nbsp;&nbsp;\n");
    }
    if (R.bool((R.bool($.larger_mark) && R.bool((R.cmp($.larger_mark, $.largest_mark) < 0))))) {
      c.emit("<a onclick=\"document.info.start.value = '");
      c.emit($.larger_mark);
      c.emit("';document.info.command.value='list';document.info.submit();\">");
      c.emit(event("hallRound",{round:R.str($.larger_mark)}));
      c.emit("</a>&nbsp;&nbsp;\n");
    }
    c.emit("<span class=\"evergreen b\">");
    c.emit(event("hallRound",{round:R.str($.start)}));
    c.emit("</span>&nbsp;&nbsp;\n");
    if (R.bool((R.bool($.smaller_mark) && R.bool((R.cmp($.smaller_mark, $.smallest_mark) > 0))))) {
      c.emit("<a onclick=\"document.info.start.value = '");
      c.emit($.smaller_mark);
      c.emit("';document.info.command.value='list';document.info.submit();\">");
      c.emit(event("hallRound",{round:R.str($.smaller_mark)}));
      c.emit("</a>&nbsp;&nbsp;\n");
    }
    if (R.bool(!R.eq($.start, $.smallest_mark))) {
      c.emit("...&nbsp;&nbsp;<a onclick=\"document.info.start.value = '");
      c.emit($.smallest_mark);
      c.emit("';document.info.command.value='list';document.info.submit();\">");
      c.emit(event("hallRound",{round:R.str($.smallest_mark)}));
      c.emit("</a>\n");
    }
    c.emit("&nbsp;&nbsp;&nbsp;<input id=\"winnermark\" style=\"width: 60px;\" type=\"text\" value=\"");
    c.emit($.start);
    c.emit("\">\n&nbsp;<input style=\"width: 80px\" type=\"button\" value=\"⟪017519⟫\" onclick=\"document.info.start.value = $('winnermark').value;document.info.command.value='list';document.info.submit();\">\n");
  }
  c.emit("</p>\n<br>\n<TABLE border=\"1\" cellspacing=\"0\" cellpadding=\"0\">\n<TR height=\"20\">\n<TD class=\"b1\" width=\"30px\"><span>⟪017518⟫</span></TD>\n<TD class=\"b1\" width=\"60px\"><span>⟪017520⟫</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪011670⟫</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪017521⟫</span></TD>\n<TD class=\"b1\"><span>⟪011580⟫</span></TD>\n<TD class=\"b1\"><span>⟪017522⟫</span></TD>\n<TD class=\"b1\" width=\"240px\"><span>⟪017523⟫</span></TD>\n<TD class=\"b1\" width=\"240px\"><span>⟪017524⟫</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪017525⟫</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪017526⟫</span></TD>\n<TD class=\"b1\"><span>⟪017527⟫</span></TD>\n</TR>\n");
  if (R.bool(c.f.is_array($.winfo))) {
    const _loop1Source = $.winfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.gid = _loop1Key;
      $.info = R.copy(_loop1Source[_loop1Key]);
      c.emit("<TR height=\"20\">\n<TD class=\"b2\" ><span>");
      c.emit($.gid);
      c.emit("</span></TD>\n<TD class=\"b3\" ><span>");
      c.emit(victoryLabel(R.at($.gwin,$.info.wmode),$.info.wmode,$.info.clbpara));
      c.emit("</span></TD>\n<TD class=\"b3\" >\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.info, "nickinfo"))))) {
        c.emit("<span>");
        c.emit(R.at($.info, "nickinfo"));
      } else {
        c.emit("<span class=\"grey\">-</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\"  style=\"white-space: nowrap;\">\n");
      if (R.bool(R.at($.info, "name"))) {
        if (R.bool(c.f.is_array(R.at($.info, "name")))) {
          c.emit("<span>");
          c.emit(R.at($.info, "teamID"));
          c.emit("</span><br>\n");
          if (R.bool(c.f.is_array(R.at($.info, "name")))) {
            const _loop2Source = R.at($.info, "name");
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.tname = R.copy(_loop2Source[_loop2Key]);
              c.emit("<span class=\"evergreen\"><u><a href=\"user_profile.php?playerID=");
              c.emit($.tname);
              c.emit("\">");
              c.emit($.tname);
              c.emit("</a></u></span><br>\n");
            }
          }
        } else {
          c.emit("<span class=\"evergreen\"><u><a href=\"user_profile.php?playerID=");
          c.emit(R.at($.info, "name"));
          c.emit("\">");
          c.emit(R.at($.info, "name"));
          c.emit("</a></u></span>\n");
        }
      } else {
        c.emit("<span class=\"grey\">⟪011768⟫</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\">\n");
      if (R.bool(c.f.is_array(R.at($.info, "name")))) {
        c.emit("<span><img src=\"img/");
        c.emit(R.at($.info, "iconImg"));
        c.emit("\" style=\"width:70;height:60;\"></span>\n");
      } else {
        c.emit("<span><img src=\"img/");
        c.emit(R.at($.info, "iconImg"));
        c.emit("\" style=\"width:70;height:40;\"></span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.info, "date"));
      c.emit("</span><br><span>");
      c.emit(R.at($.info, "time"));
      c.emit("</span></TD>\n<TD class=\"b3\" >\n");
      if (R.bool(R.at($.info, "motto"))) {
        c.emit("<span class=\"white\">");
        c.emit(R.at($.info, "motto"));
        c.emit("</span>\n");
      } else {
        c.emit("<span class=\"grey\">⟪011768⟫</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\" width=\"80px\">\n");
      if (R.bool(R.at($.info, "wep"))) {
        c.emit("<span class=\"white\">");
        c.emit(R.at($.info, "wep"));
        c.emit("</span>\n");
      } else {
        c.emit("<span class=\"grey\">⟪011768⟫</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\">\n");
      if (R.bool(R.at($.info, "hdmg"))) {
        c.emit("<span class=\"white\"><u><a href=\"user_profile.php?playerID=");
        c.emit(R.at($.info, "hdp"));
        c.emit("\">");
        c.emit(R.at($.info, "hdp"));
        c.emit("</a></u></span>\n");
      } else {
        c.emit("<span class=\"grey\">⟪011768⟫</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\">\n");
      if (R.bool(R.at($.info, "hkill"))) {
        c.emit("<span class=\"white\"><u><a href=\"user_profile.php?playerID=");
        c.emit(R.at($.info, "hkp"));
        c.emit("\">");
        c.emit(R.at($.info, "hkp"));
        c.emit("</a></u></span>\n");
      } else {
        c.emit("<span class=\"grey\">⟪011768⟫</span>\n");
      }
      c.emit("</TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool((R.bool((R.bool((R.bool(R.at($.info, "wmode")) && R.bool(!R.eq(R.at($.info, "wmode"), 1)))) && R.bool(!R.eq(R.at($.info, "wmode"), 4)))) && R.bool(!R.eq(R.at($.info, "wmode"), 6))))) {
        c.emit("<span class=\"white\"><a href=\"winner.php?command=info&amp;gnum=");
        c.emit(R.at($.info, "gid"));
        c.emit("\">🥇</a></span>\n");
      } else {
        c.emit("　\n");
      }
      c.emit("<input type=\"button\" value=\"⟪017528⟫\" \n");
      if (R.bool((R.bool((R.bool((R.bool(R.at($.info, "wmode")) && R.bool(!R.eq(R.at($.info, "wmode"), 1)))) && R.bool(!R.eq(R.at($.info, "wmode"), 4)))) && R.bool(!R.eq(R.at($.info, "wmode"), 6))))) {
        c.emit("onclick=\"$('command').value='info';$('gnum').value='");
        c.emit($.gid);
        c.emit("';document.info.submit();\"\n");
      } else {
        c.emit("disabled\n");
      }
      c.emit(">\n");
      if (R.bool((R.bool(R.at($.info, "wmode")) && R.bool(!R.eq(R.at($.info, "wmode"), 4))))) {
        c.emit("<span class=\"white\"><a href=\"winner.php?command=news&amp;gnum=");
        c.emit(R.at($.info, "gid"));
        c.emit("\">📼</a></span>\n");
      } else {
        c.emit("　\n");
      }
      c.emit("<input type=\"button\" value=\"⟪017529⟫\" \n");
      if (R.bool((R.bool(R.at($.info, "wmode")) && R.bool(!R.eq(R.at($.info, "wmode"), 4))))) {
        c.emit("onclick=\"$('command').value='news';$('gnum').value='");
        c.emit($.gid);
        c.emit("';document.info.submit();\"\n");
      } else {
        c.emit("disabled\n");
      }
      c.emit(">\n                    \n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.download_buttons, $.gid))))) {
        c.emit(R.at($.download_buttons, $.gid));
      }
      c.emit("</span>\n</TD>\n</TR>\n");
    }
  }
  c.emit("</TABLE>\n</center>\n</form>");
  return 1;
}
