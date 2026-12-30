// BUFFALO · gamedata/templates/1_index.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<table align=\"center\" style=\"text-align:center;border:0;padding:0;\">\n<tr>\n<td><span class=\"yellow\">⟪014488⟫</span></td>\n<td style=\"text-align:left;\"><span class=\"evergreen\">");
  c.emit($.gameversion);
  c.emit("</span></td>\n<td style=\"text-align:center;padding:0 0 0 25px;\"><span class=\"yellow\">⟪014489⟫</span></td>\n</tr>\n<tr>\n<td><span class=\"yellow\">⟪014490⟫</span></td>\n<td style=\"text-align:left;\"><span class=\"evergreen\">");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  c.emit("</span></td>\n<td rowspan=\"4\" style=\"width:400px;vertical-align:top;text-align:left;padding:0 0 0 25px;\">\n<span class=\"evergreen\">\n");
  c.emit($.adminmsg);
  c.emit("</span>\n<br>\n<span class=\"evergreen\">⟪014492⟫\n<input type=\"button\" value=\"⟪014493⟫\" onclick=\"showModalDialog($('roomlist'));\">\n<div style=\"height:5px;\">&nbsp;</div>\n");
  c.include(c.f.template("roomlist"), $, false, false);
  c.emit("</span>\n</td>\n</tr>\n<tr>\n<td><span class=\"yellow\">⟪014494⟫</span></td>\n<td style=\"text-align:left;\"><span class=\"evergreen\">");
  c.emit($.systemmsg);
  c.emit("</span></td>\n</tr>\n<tr>\n<td><span class=\"yellow\">⟪014495⟫</span></td>\n<td style=\"text-align:left;\"><span class=\"evergreen\"><span class=\"evergreen2\">⟪007132⟫ ");
  c.emit($.gamenum);
  c.emit(" ⟪014496⟫ ");
  c.emit(R.at($.gstate, $.gamestate));
  c.emit("</span></span></td>\n<td rowspan=\"4\" style=\"float: right;\">\n\n</td>\n</tr>\n<tr>\n<td colspan=\"2\" style=\"vertical-align:top;\">\n<div>\n");
  if (R.bool((R.cmp($.gamestate, 10) > 0))) {
    c.emit("⟪014497⟫  <span id=\"timing\"></span><script type=\"text/javascript\">updateTime(");
    c.emit($.timing);
    c.emit(",1);</script><br> \n");
    if (R.bool($.hplayer)) {
      c.emit("⟪014498⟫ ");
      c.emit($.hplayer);
      c.emit(" (");
      c.emit($.hdamage);
      c.emit(")<br>\n");
    }
  } else {
    if (R.bool((R.cmp($.starttime, $.now) > 0))) {
      c.emit("⟪014499⟫  <span id=\"timing\"></span><script type=\"text/javascript\">updateTime(");
      c.emit($.timing);
      c.emit(",0);</script>   ⟪002269⟫<br>\n");
    } else {
      c.emit("⟪011545⟫  <span id=\"timing\"></span>⟪003293⟫<br>\n");
    }
    if (R.bool($.hplayer)) {
      c.emit("⟪014500⟫ ");
      c.emit($.hplayer);
      c.emit(" (");
      c.emit($.hdamage);
      c.emit(")<br>\n");
    }
  }
  c.emit("</div>\n<div>\n");
  if (R.bool($.groomid)) {
    c.emit("<span class=\"yellow\">⟪014501⟫");
    c.emit($.groomid);
    c.emit(" ⟪000055⟫</span> \n");
  } else {
    c.emit("⟪014502⟫<span id=\"lastwin\">");
    c.emit(R.at($.gwin, $.winmode));
    c.emit("</span>\n");
    if (R.bool($.winner)) {
      c.emit("⟪014503⟫<span id=\"lastwinner\">");
      c.emit($.winner);
      c.emit("</span>\n");
    }
  }
  c.emit("</div>\n\n⟪014504⟫ ");
  c.emit($.areahour);
  c.emit(" ⟪007349⟫ ， ");
  c.emit($.arealimit);
  c.emit(" ⟪014505⟫<br>\n⟪014506⟫ ");
  c.emit($.areaadd);
  c.emit(" ⟪007061⟫ ， ⟪014507⟫ ");
  c.emit($.areanum);
  c.emit("<br>\n⟪014508⟫\n");
  if (R.bool((R.bool($.areaesc) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
    c.emit("<span class=\"yellow\">⟪014509⟫</span>\n");
  } else {
    c.emit("<span class=\"red\">⟪011868⟫</span>\n");
  }
  c.emit("<br>\n<span class=\"red\">⟪014510⟫</span><br><br>\n\n\n⟪014511⟫<span id=\"alivenum\">");
  c.emit($.validnum);
  c.emit("</span>\n⟪014512⟫<span id=\"alivenum\">");
  c.emit($.alivenum);
  c.emit("</span>\n⟪014513⟫<span id=\"alivenum\">");
  c.emit($.deathnum);
  c.emit("</span>\n<br />\n");
  if (R.bool($.cuser)) {
    c.emit("<br />⟪014514⟫");
    c.emit($.cuser);
    c.emit("⟪025704⟫\n<form method=\"post\" name=\"togame\" action=\"game.php\">\n<input type=\"hidden\" name=\"mode\" value=\"main\">\n<input type=\"submit\" name=\"enter\" value=\"⟪010991⟫\">\n</form>\n\n<form method=\"post\" name=\"quitgame\" action=\"game.php\">\n<input type=\"hidden\" name=\"mode\" value=\"quit\">\n<input type=\"submit\" name=\"quit\" value=\"⟪014515⟫\">\n</form>\n");
  } else {
    c.emit("<form method=\"post\" name=\"login\" action=\"login.php\">\n<input type=\"hidden\" name=\"mode\" value=\"main\">\n⟪011559⟫<input type=\"text\" name=\"username\" size=\"20\" maxlength=\"20\" value=\"");
    c.emit($.cuser);
    c.emit("\">\n⟪011698⟫<input type=\"password\" name=\"password\" size=\"20\" maxlength=\"20\" value=\"");
    c.emit($.cpass);
    c.emit("\">\n<input type=\"submit\" name=\"enter\" value=\"⟪014516⟫\">\n</form>\n");
  }
  c.emit("<span class=\"evergreen2\">⟪014517⟫ <a href=\"help.php\" class=\"clit\">⟪013175⟫</a> ！！！！</span><br>\n</td>\n</tr>\n</table>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
