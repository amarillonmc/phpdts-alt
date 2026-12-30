// BUFFALO · gamedata/templates/1_profile.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("club23_status"), $, false, false);
  c.include(c.f.template("paperdoll_state"), $, false, false);
  c.include(c.f.template("ending_routes_status"), $, false, false);
  c.include(c.f.template("laika_status"), $, false, false);
  c.include(c.f.template("raid_status"), $, false, false);
  c.emit("<table border=\"0\" width=\"720\" height=\"100%\" cellspacing=\"0\" cellpadding=\"0\"  valign=\"middle\">\n<tr>\n<td>\n<table border=\"0\" width=\"720\" cellspacing=\"0\" cellpadding=\"0\"  valign=\"middle\">\n<tr>\n");
  $.nickinfo = R.copy(c.f.titles_get_desc($.nick, 1));
  $.fcg_name_class = R.copy((R.bool(c.f.in_array(R.int($.nick), R.list([9111, 9112, 9113, 9344, 9384, 9385, 9403, 9407, 9408]))) ? (R.str("fcg-title fcg-title-") + R.str(R.int($.nick))) : ""));
  c.emit("                    <td width=\"210\" colspan=\"3\" class=\"b1\" id=\"nickinfo\"><span class=\"");
  c.emit($.fcg_name_class);
  c.emit("\">");
  c.emit($.nickinfo);
  c.emit(" ");
  c.emit($.name);
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "PlatformName"))))) {
    c.emit(" （");
    c.emit(R.at($.clbpara, "PlatformName"));
    c.emit("）\n");
  }
  c.emit("</span></td>\n<td width=\"100\" colspan=\"1\" class=\"b1\"><span>");
  c.emit(R.at($.sexinfo, $.gd));
  c.emit($.sNo);
  c.emit("⟪000055⟫</span></td>\n<td width=\"95\" colspan=\"2\" class=\"b1\"><span>⟪013201⟫:<span id=\"weather-name\">");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</span></span></td>\n<td width=\"215\" colspan=\"1\" class=\"b1\"><span>");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  if (R.bool(R.eq($.gamestate, 40))) {
    c.emit("<span class=\"yellow\">⟪016545⟫</span>\n");
  }
  if (R.bool(R.eq($.gamestate, 50))) {
    c.emit("<span class=\"red\">⟪016546⟫</span>\n");
  }
  c.emit("</span></td>\n</tr>\n<tr>\n<td rowspan=\"4\" colspan=\"2\" width=\"150\" height=\"80\" class=\"b3\">\n<img src=\"");
  c.emit($.playerAvatar);
  c.emit("\" border=\"0\" style=\"width:140;height:80\" \n");
  if (R.bool(R.eq($.hp, 0))) {
    c.emit("style=\"filter:Xray()\"\n");
  }
  c.emit(" />\n</td>\n<td width=\"70\" class=\"b2\"><span>⟪007681⟫</span></td>\n<td width=\"120\" class=\"b3\"><span>Lv. ");
  c.emit($.lvl);
  c.emit("</span></td>\n<td width=\"60\" class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wp, 100) >= 0))) {
    c.emit("⟪005541⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005541⟫</span>\n");
  }
  c.emit("</span></td>\n<td width=\"80\" class=\"b3\"><span>");
  c.emit($.wp);
  c.emit("</span></td>\n<td rowspan=\"9\" width=\"215\" height=\"160\" class=\"b3\">\n<div>\n<table border=\"0\" width=215px height=160px cellspacing=\"0\" cellpadding=\"0\" style=\"position:relative\">\n<tr height=160px>\n<td width=160px \n");
  if (R.bool(!R.bool(R.at($.pd_state, "classic")))) {
    c.emit("background=\"img/state1.gif\"\n");
  }
  c.emit(" style=\"position:relative;background-repeat:no-repeat;background-position:right top;\">\n<div style=\"border:0; margin:0; cellspacing:0; cellpadding:0; position:absolute;z-index:10;top:0;left:0;\">\n<img id=\"injuerd\" \n");
  if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.inf, "h"), false, true)) || R.bool(!R.eq(c.f.strpos($.inf, "b"), false, true)))) || R.bool(!R.eq(c.f.strpos($.inf, "a"), false, true)))) || R.bool(!R.eq(c.f.strpos($.inf, "f"), false, true))))) {
    c.emit("src=\"img/injured.gif\"\n");
  } else {
    c.emit("src=\"img/injured2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:0;left:10;width:84;height:20;\">\n<img id=\"poisoned\" \n");
  if (R.bool(!R.eq(c.f.strpos($.inf, "p"), false, true))) {
    if (R.bool((R.bool((R.bool(R.eq($.club, 16)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
      c.emit("onclick=\"$('mode').value='special';$('command').value='infp';postCmd('gamecmd','command.php');return false;\" \n");
    }
    c.emit("src=\"img/p.gif\"\n");
  } else {
    c.emit("src=\"img/p2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:20;left:4;width:98;height:20;\">\n<img id=\"burned\" \n");
  if (R.bool(!R.eq(c.f.strpos($.inf, "u"), false, true))) {
    if (R.bool((R.bool((R.bool(R.eq($.club, 16)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
      c.emit("onclick=\"$('mode').value='special';$('command').value='infu';postCmd('gamecmd','command.php');return false;\" \n");
    }
    c.emit("src=\"img/u.gif\"\n");
  } else {
    c.emit("src=\"img/u2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:40;left:11;width:81;height:20;\">\n<img id=\"frozen\" \n");
  if (R.bool(!R.eq(c.f.strpos($.inf, "i"), false, true))) {
    if (R.bool((R.bool((R.bool(R.eq($.club, 16)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
      c.emit("onclick=\"$('mode').value='special';$('command').value='infi';postCmd('gamecmd','command.php');return false;\" \n");
    }
    c.emit("src=\"img/i.gif\"\n");
  } else {
    c.emit("src=\"img/i2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:60;left:13;width:77;height:20;\">\n<img id=\"paralysed\" \n");
  if (R.bool(!R.eq(c.f.strpos($.inf, "e"), false, true))) {
    if (R.bool((R.bool((R.bool(R.eq($.club, 16)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
      c.emit("onclick=\"$('mode').value='special';$('command').value='infe';postCmd('gamecmd','command.php');return false;\" \n");
    }
    c.emit("src=\"img/e.gif\"\n");
  } else {
    c.emit("src=\"img/e2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:80;left:2;width:101;height:20;\">\n<img id=\"confused\" \n");
  if (R.bool(!R.eq(c.f.strpos($.inf, "w"), false, true))) {
    if (R.bool((R.bool((R.bool(R.eq($.club, 16)) && R.bool(R.eq(c.constant("CURSCRIPT"), "game")))) && R.bool(R.eq($.mode, "command"))))) {
      c.emit("onclick=\"$('mode').value='special';$('command').value='infw';postCmd('gamecmd','command.php');return false;\" \n");
    }
    c.emit("src=\"img/w.gif\"\n");
  } else {
    c.emit("src=\"img/w2.gif\"\n");
  }
  c.emit(" style=\"position:absolute;top:100;left:3;width:100;height:20;\">\n");
  if (R.bool(!R.bool(R.at($.pd_state, "classic")))) {
    if (R.bool(!R.eq(c.f.strpos($.inf, "h"), false, true))) {
      c.emit("<img src=\"img/hurt.gif\" style=\"position:absolute;top:0;left:121;width:37;height:37;\" \n");
      if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
        c.emit("onclick=\"$('mode').value='special';$('command').value='infh';postCmd('gamecmd','command.php');return false;\"\n");
      }
      c.emit(">\n");
    }
    if (R.bool(!R.eq(c.f.strpos($.inf, "b"), false, true))) {
      c.emit("<img src=\"img/hurt.gif\" style=\"position:absolute;top:43;left:121;width:37;height:37;\" \n");
      if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
        c.emit("onclick=\"$('mode').value='special';$('command').value='infb';postCmd('gamecmd','command.php');return false;\"\n");
      }
      c.emit(">\n");
    }
    if (R.bool(!R.eq(c.f.strpos($.inf, "a"), false, true))) {
      c.emit("<img src=\"img/hurt.gif\" style=\"position:absolute;top:17;left:102;width:37;height:37;\" \n");
      if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
        c.emit("onclick=\"$('mode').value='special';$('command').value='infa';postCmd('gamecmd','command.php');return false;\"\n");
      }
      c.emit(">\n");
    }
    if (R.bool(!R.eq(c.f.strpos($.inf, "f"), false, true))) {
      c.emit("<img src=\"img/hurt.gif\" style=\"position:absolute;top:111;left:121;width:37;height:37;\" \n");
      if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
        c.emit("onclick=\"$('mode').value='special';$('command').value='inff';postCmd('gamecmd','command.php');return false;\"\n");
      }
      c.emit(">\n");
    }
  }
  if (R.bool((R.cmp($.hp, 0) <= 0))) {
    c.emit("<img src=\"img/dead.gif\" style=\"position:absolute;top:120;left:6;width:94;height:40\">\n");
  } else if (R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.2))) <= 0))) {
    c.emit("<img src=\"img/danger.gif\" style=\"position:absolute;top:120;left:5;width:95;height:37\">\n");
  } else if (R.bool((R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.5))) <= 0)) || R.bool(!R.eq($.inf, ""))))) {
    c.emit("<img src=\"img/caution.gif\" style=\"position:absolute;top:120;left:5;width:95;height:36\">\n");
  } else if (R.bool(!R.bool($.inf))) {
    c.emit("<img src=\"img/fine.gif\" style=\"position:absolute;top:120;left:12;width:81;height:38\">\n");
  }
  c.emit("</div>\n");
  if (R.bool(R.at($.pd_state, "classic"))) {
    $.pd_mode = "classic";
    $.pd_width = 110;
    $.pd_height = 160;
    $.pd_draw_height = 160;
    $.pd_fill = 1;
    c.include(c.f.template("paperdoll_profile"), $, false, false);
  } else {
    c.emit("<div style=\"border:0; margin:0; cellspacing:0; cellpadding:0; position:absolute;top:0px;left:105px;z-index:1;\">\n");
    c.emit($.newspimg);
    c.emit("</div>\n");
  }
  c.emit("</td>\n<td width=55px \n");
  if (R.bool(!R.bool(R.at($.pd_state, "classic")))) {
    c.emit("background=\"img/state2.gif\"\n");
  }
  c.emit(" style=\"position:relative;background-repeat:no-repeat;background-position:left top;\">\n");
  if (R.bool(!R.bool(R.at($.pd_state, "classic")))) {
    c.emit("<div style=\"border:0; margin:0; cellspacing:0; cellpadding:0; position:absolute;top:0px;right:55px;z-index:1;\">\n<span \n");
    if (R.bool($.inf)) {
      c.emit("tooltip=\"⟪000600⟫");
      c.emit($.inf_sp);
      c.emit("⟪016547⟫\"\n");
    }
    c.emit(">");
    c.emit($.newhpimg);
    c.emit("</span>\n</div>\n");
  }
  c.emit("</td>\n</tr>\n</table>\n</div>\n</td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪016548⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.exp);
  c.emit(" / ");
  c.emit($.upexp);
  c.emit("</span></td>\n<td class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wk, 100) >= 0))) {
    c.emit("⟪005542⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005542⟫</span>\n");
  }
  c.emit("</span></td>\n<td class=\"b3\"><span>");
  c.emit($.wk);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪000647⟫</span></td>\n<td class=\"b3\"><span>\n");
  if (R.bool((R.bool($.teamID) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
    c.emit($.teamID);
  } else {
    c.emit(" ⟪011768⟫ \n");
  }
  c.emit("</span></td>\n<td class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wg, 100) >= 0))) {
    c.emit("⟪005543⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005543⟫</span>\n");
  }
  c.emit("</span></td>\n<td class=\"b3\"><span>");
  c.emit($.wg);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪013209⟫</span></td>\n<td class=\"b3\"><span>\n");
  if (R.bool(!R.eq($.club, 0))) {
    c.emit(R.at($.clubinfo, $.club));
  } else {
    c.emit("<!-- ⟪016549⟫ -->\n");
    if (R.bool((R.bool(c.f.function_exists("valid_getclublist_t1")) && R.bool(c.f.function_exists("valid_getclublist_t2"))))) {
      $.t1_list = R.copy(c.f.valid_getclublist_t1($.udata));
      $.t2_list = R.copy(c.f.valid_getclublist_t2($.udata));
      c.emit("<select id=\"clubsel\" name=\"clubsel\" onchange=\"$('mode').value='special';$('command').value=$('clubsel').value;postCmd('gamecmd','command.php');return false;\" \n");
      if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
        c.emit("disabled\n");
      }
      c.emit(">\n<optgroup label=\"⟪010102⟫\">\n");
      if (R.bool(c.f.is_array($.t2_list))) {
        const _loop1Source = $.t2_list;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.key = R.copy(_loop1Source[_loop1Key]);
          c.emit("<option value=\"clubsel");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n");
        }
      }
      c.emit("</optgroup>\n<optgroup label=\"⟪010103⟫\">\n");
      if (R.bool(c.f.is_array($.t1_list))) {
        const _loop2Source = $.t1_list;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = R.copy(_loop2Source[_loop2Key]);
          c.emit("<option value=\"clubsel");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n");
        }
      }
      c.emit("</optgroup>\n</select>\n");
    } else {
      c.emit(R.at($.clubinfo, $.club));
    }
  }
  c.emit("</span></td>\n<td class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wc, 100) >= 0))) {
    c.emit("⟪005544⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005544⟫</span>\n");
  }
  c.emit("</span></td>\n<td class=\"b3\"><span>");
  c.emit($.wc);
  c.emit("</span></td>\n</tr>\n<tr>\n<td width=\"70\" class=\"b2\"><span>⟪002956⟫</span></td>\n<td width=\"80\" class=\"b3\"><span>");
  c.emit($.atkinfo);
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪007727⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.money);
  c.emit(" ⟪000047⟫</span></td>\n<td class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wd, 100) >= 0))) {
    c.emit("⟪005545⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005545⟫</span>\n");
  }
  c.emit("</span></td>\n<td class=\"b3\"><span>");
  c.emit($.wd);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪013603⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.definfo);
  c.emit("</span></td>\n<td class=\"b2\"><span>⟪011819⟫</span></td>\n<td class=\"b3\">\n<span>\n");
  if (R.bool($.inf)) {
    if (R.bool(c.f.is_array($.infinfo))) {
      const _loop3Source = $.infinfo;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.key = _loop3Key;
        $.val = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.eq(c.f.strpos($.inf, $.key), false, true))) {
          c.emit($.val);
        }
      }
    }
  } else {
    c.emit("⟪011768⟫\n");
  }
  c.emit("</span>\n</td>\n<td class=\"b2\"><span>\n");
  if (R.bool((R.cmp($.wf, 100) >= 0))) {
    c.emit("⟪005546⟫\n");
  } else {
    c.emit("<span class=\"grey\">⟪005546⟫</span>\n");
  }
  c.emit("</span></td>\n<td class=\"b3\"><span>");
  c.emit($.wf);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪011590⟫</span></td>\n<td class=\"b3\">\n<span tooltip=\"");
  c.emit(R.at($.posetips, $.pose));
  c.emit("\">\n<select id=\"pose\" name=\"pose\" onchange=\"$('mode').value='special';$('command').value=$('pose').value;postCmd('gamecmd','command.php');return false;\" \n");
  if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n");
  if (R.bool(c.f.is_array($.apose))) {
    const _loop4Source = $.apose;
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.key = R.copy(_loop4Source[_loop4Key]);
      c.emit("<option value=\"pose");
      c.emit($.key);
      c.emit("\"\n");
      if (R.bool(R.eq($.pose, $.key))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit(R.at($.poseinfo, $.key));
    }
  }
  c.emit("</select>\n</span>\n</td>\n<td class=\"b2\"><span>⟪001913⟫</span></td>\n<td class=\"b3\"><span><span class=\"\n");
  if (R.bool((R.cmp($.sp, (R.num($.msp) * R.num(0.2))) <= 0))) {
    c.emit("grey\n");
  } else if (R.bool((R.cmp($.sp, (R.num($.msp) * R.num(0.5))) <= 0))) {
    c.emit("yellow\n");
  } else {
    c.emit("clan\n");
  }
  c.emit("\">");
  c.emit($.sp);
  c.emit(" / ");
  c.emit($.msp);
  c.emit("</span></span></td>\n<td class=\"b2\"><span>⟪001313⟫</span></td>\n<td class=\"b3\"><span>\n");
  if (R.bool((R.cmp($.rage, 30) >= 0))) {
    c.emit("<span class=\"yellow\">");
    c.emit($.rage);
    c.emit("</span>\n");
  } else {
    c.emit($.rage);
  }
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b2\"><span>⟪011591⟫</span></td>\n<td class=\"b3\">\n<span tooltip=\"");
  c.emit(R.at($.tactips, $.tactic));
  c.emit("\">\n<select id=\"tactic\" name=\"tactic\" onchange=\"$('mode').value='special';$('command').value=$('tactic').value;postCmd('gamecmd','command.php');return false;\" \n");
  if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n");
  if (R.bool(c.f.is_array($.atac))) {
    const _loop5Source = $.atac;
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.key = R.copy(_loop5Source[_loop5Key]);
      c.emit("<option value=\"tac");
      c.emit($.key);
      c.emit("\"\n");
      if (R.bool(R.eq($.tactic, $.key))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit(R.at($.tacinfo, $.key));
    }
  }
  c.emit("</select>\n</span>\n</td>\n<td class=\"b2\"><span>⟪001280⟫</span></td>\n<td class=\"b3\">\n<span>\n<span class=\"\n");
  if (R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.2))) <= 0))) {
    c.emit("red\n");
  } else if (R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.5))) <= 0))) {
    c.emit("yellow\n");
  } else {
    c.emit("clan\n");
  }
  c.emit("\">\n");
  if (R.bool(($.shield_info != null))) {
    c.emit($.shield_info);
  }
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp"))))) {
    c.emit("<span class=\"grey\">⟪016550⟫");
    c.emit(R.at($.clbpara, "kimi_charge"));
    c.emit("/");
    c.emit(R.at($.clbpara, "kimi_recorded_mss"));
    c.emit("）</span>\n");
  } else {
    c.emit($.hp);
    c.emit(" / ");
    c.emit($.mhp);
  }
  c.emit("</span>\n</span>\n</td>\n<td class=\"b2\"><span>⟪016551⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool((R.cmp($.skillpoint, 0) > 0))) {
    c.emit("<span class=\"lime\">");
    c.emit($.skillpoint);
    c.emit("</span>\n");
  } else {
    c.emit("<span>");
    c.emit($.skillpoint);
    c.emit("</span>\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\">⟪013194⟫</td>\n<td class=\"b3\">\n<select \n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ex_lock")))) || R.bool((R.bool(c.f.function_exists("severe_can_horizon")) && R.bool(!R.bool(c.f.severe_can_horizon($.pdata)))))))) {
    c.emit("disabled\n");
  }
  c.emit(" id=\"horizon\" name=\"horizon\" onchange=\"$('mode').value='special';$('command').value=$('horizon').value;postCmd('gamecmd','command.php');return false;\" \n");
  if (R.bool((R.bool(!R.eq(c.constant("CURSCRIPT"), "game")) || R.bool(!R.eq($.mode, "command"))))) {
    c.emit("disabled\n");
  }
  c.emit(">\n");
  if (R.bool(c.f.is_array($.horizoninfo))) {
    const _loop6Source = $.horizoninfo;
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.key = _loop6Key;
      $.value = R.copy(_loop6Source[_loop6Key]);
      if (R.bool((R.bool(!R.eq($.key, 2)) || R.bool(R.eq($.horizon, 2))))) {
        c.emit("<option value=\"hor");
        c.emit($.key);
        c.emit("\"\n");
        if (R.bool(R.eq($.horizon, $.key))) {
          c.emit("selected\n");
        }
        c.emit(">");
        c.emit($.value);
      }
    }
  }
  c.emit("</select>\n</td>\n<td class=\"b2\"><span>⟪011622⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss"))))) {
    c.emit("<span class=\"grey\">⟪016552⟫</span>\n");
  } else {
    c.emit("<span class=\"\n");
    if (R.bool((R.cmp($.ss, (R.num($.mss) * R.num(0.2))) <= 0))) {
      c.emit("red\n");
    } else if (R.bool((R.cmp($.ss, (R.num($.mss) * R.num(0.5))) <= 0))) {
      c.emit("yellow\n");
    } else {
      c.emit("clan\n");
    }
    c.emit("\">");
    c.emit($.ss);
    c.emit(" / ");
    c.emit($.mss);
    c.emit("</span>\n");
  }
  c.emit("</td>\n<td class=\"b2\"><span>⟪016553⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.killnum);
  c.emit("</span></td>\n</tr>\n</table>\n</td>\n</tr>\n<tr>\n<td height=\"10\" class=\"b5\"></td>\n</tr>\n<tr>\n<td>\n  \t\t<TABLE border=\"0\" cellSpacing=0 cellPadding=0 height=140 width=720>\n  \t\t\t<tr>\n      \t\t<td>\n      \t<TABLE border=\"0\" cellSpacing=0 cellPadding=0 height=100% width=100%>\n  \t\t\t\t\t\t<TR>\n          \t\t\t<TD class=b1 width=\"60\"><span>⟪016554⟫</span></TD>\n          \t\t\t<TD class=b1><span>⟪011680⟫</span></TD>\n          \t\t\t<TD class=b1 width=\"70\"><span>⟪001193⟫</span></TD>\n          \t\t\t<TD class=b1 width=\"40\"><span>⟪005841⟫</span></TD>\n          \t\t\t<TD class=b1 width=\"40\"><span>⟪013076⟫</span></TD>\n          \t\t</tr>\n          \t\t<tr>\n    \t\t\t\t\t\t<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.wepk_words)) {
    c.emit($.wepk_words);
  } else {
    c.emit($.mltwk);
  }
  c.emit("</span></TD>\n                <TD class=b3>\n<span \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.wep2e)))) {
    c.emit("tooltip=\"⟪016555⟫");
    c.emit($.wep2);
    c.emit("\"\n");
  }
  c.emit(">\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.wepe)))) {
    c.emit("<span>\n<input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offwep';postCmd('gamecmd','command.php');return false;\">\n</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.weps)) {
    c.emit($.wep_words);
  } else {
    c.emit($.nowep);
  }
  c.emit("</span>\n</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.wepsk_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.wepe);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.weps);
  c.emit("</span></TD>\n          </tr>\n          <tr>\n    \t          <TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.arbs)) {
    c.emit(R.at($.iteminfo, "DB"));
  } else {
    c.emit("<span class=\"grey\">");
    c.emit(R.at($.iteminfo, "DB"));
    c.emit("</span>\n");
  }
  c.emit("</span></TD>\n                <TD class=b3>\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arbe)))) {
    c.emit("<span><input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offarb';postCmd('gamecmd','command.php');return false;\"</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.arbs)) {
    c.emit($.arb_words);
  } else {
    c.emit($.noarb);
  }
  c.emit("</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.arbsk_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arbe);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arbs);
  c.emit("</span></TD>\n          </tr>\n          <tr>\n    \t\t\t\t\t\t<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.arhs)) {
    c.emit(R.at($.iteminfo, "DH"));
  } else {
    c.emit("<span class=\"grey\">");
    c.emit(R.at($.iteminfo, "DH"));
    c.emit("</span>\n");
  }
  c.emit("</span></TD>\n                <TD class=b3>\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arhs)))) {
    c.emit("<span><input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offarh';postCmd('gamecmd','command.php');return false;\"</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.arhs)) {
    c.emit($.arh_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.arhsk_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arhe);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arhs);
  c.emit("</span></TD>\n          </tr>\n          <tr>\n    \t\t\t  \t\t<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.aras)) {
    c.emit(R.at($.iteminfo, "DA"));
  } else {
    c.emit("<span class=\"grey\">");
    c.emit(R.at($.iteminfo, "DA"));
    c.emit("</span>\n");
  }
  c.emit("</span></TD>\n                <TD class=b3>\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.aras)))) {
    c.emit("<span><input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offara';postCmd('gamecmd','command.php');return false;\"</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.aras)) {
    c.emit($.ara_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.arask_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arae);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.aras);
  c.emit("</span></TD>\n          </tr>\n          <tr>\n    \t\t\t\t\t\t<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.arfs)) {
    c.emit(R.at($.iteminfo, "DF"));
  } else {
    c.emit("<span class=\"grey\">");
    c.emit(R.at($.iteminfo, "DF"));
    c.emit("</span>\n");
  }
  c.emit("</span></TD>\n                <TD class=b3>\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arfs)))) {
    c.emit("<span><input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offarf';postCmd('gamecmd','command.php');return false;\"</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.arfs)) {
    c.emit($.arf_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.arfsk_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arfe);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arfs);
  c.emit("</span></TD>\n          </tr>\n          <tr>\n    \t\t\t\t\t\t<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.arts)) {
    c.emit($.artk_words);
  } else {
    c.emit("<span class=\"grey\">");
    c.emit(R.at($.iteminfo, "A"));
    c.emit("</span>\n");
  }
  c.emit("</span></TD>\n                <TD class=b3>\n                \n");
  if (R.bool((R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command")))) && R.bool($.arts)))) {
    c.emit("<span><input type=\"button\" value=\"⟪007700⟫\" onclick=\"$('mode').value='itemmain';$('command').value='offart';postCmd('gamecmd','command.php');return false;\"</span>\n");
  }
  c.emit("                \t<span>\n");
  if (R.bool($.arts)) {
    c.emit($.art_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span>\n                </TD>\n                <TD class=b3><span>");
  c.emit($.artsk_words);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arte);
  c.emit("</span></TD>\n                <TD class=b3><span>");
  c.emit($.arts);
  c.emit("</span></TD>\n          \t\t</tr>\n        \t\t</table>\n</td>\n<td>\n  \t\t\t\t\t<TABLE border=\"0\" cellSpacing=0 cellPadding=0 height=100% width=100%>\n      \t\t<tr>\n<TD class=b1 width=\"60\"><span>⟪014118⟫</span></TD>\n<TD class=b1><span>⟪011680⟫</span></TD>\n<TD class=b1 width=\"70\"><span>⟪001193⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪005841⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪013076⟫</span></TD>\n</TR>\n<tr>          \t\t\t  \n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk1_words)) {
    c.emit($.itmk1_words);
  } else {
    c.emit("<span class=\"grey\">⟪011576⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms1)) {
    c.emit($.itm1_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk1_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme1);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms1);
  c.emit("</span></TD>\n</tr>\n<tr>\n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk2_words)) {
    c.emit($.itmk2_words);
  } else {
    c.emit("<span class=\"grey\">⟪011583⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms2)) {
    c.emit($.itm2_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk2_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme2);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms2);
  c.emit("</span></TD>\n</tr>\n<tr>          \t\t\t  \n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk3_words)) {
    c.emit($.itmk3_words);
  } else {
    c.emit("<span class=\"grey\">⟪011584⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms3)) {
    c.emit($.itm3_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk3_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme3);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms3);
  c.emit("</span></TD>\n</tr>\n<tr>          \t\n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk4_words)) {
    c.emit($.itmk4_words);
  } else {
    c.emit("<span class=\"grey\">⟪011588⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms4)) {
    c.emit($.itm4_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk4_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme4);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms4);
  c.emit("</span></TD>\n</tr>\n<tr>          \t\t\t  \n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk5_words)) {
    c.emit($.itmk5_words);
  } else {
    c.emit("<span class=\"grey\">⟪011593⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms5)) {
    c.emit($.itm5_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk5_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme5);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms5);
  c.emit("</span></TD>\n</tr>\n<tr>          \t\t\t  \n<TD class=b2 height=\"26\"><span>\n");
  if (R.bool($.itmk6_words)) {
    c.emit($.itmk6_words);
  } else {
    c.emit("<span class=\"grey\">⟪011596⟫</span>\n");
  }
  c.emit("</span></TD>\n<TD class=b3><span>\n");
  if (R.bool($.itms6)) {
    c.emit($.itm6_words);
  } else {
    c.emit($.noitm);
  }
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itmsk6_words);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itme6);
  c.emit("</span></TD>\n<TD class=b3><span>");
  c.emit($.itms6);
  c.emit("</span></TD>\n</tr>\n</table>\n      \t\t</td>\n      \t</tr>\n</TABLE>\n</td>\n</tr>\n</table>\n");
  return 1;
}
