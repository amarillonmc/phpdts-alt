// BUFFALO · gamedata/templates/2_index.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"nv-index-stage\">\n    <div class=\"nv-index-grid\">\n        <section class=\"nv-index-card nv-index-card--main\" aria-label=\"⟪017568⟫\">\n            <div class=\"nv-index-card__head\">\n                <span class=\"nv-index-card__title\">⟪017567⟫</span>\n                <span class=\"nv-index-card__meta\">\n                    <span class=\"yellow\">⟪014488⟫</span><span class=\"evergreen\">");
  c.emit($.gameversion);
  c.emit("</span>\n                </span>\n            </div>\n            <div class=\"nv-index-card__body\">\n                <div class=\"nv-index-info-list\">\n                    <div class=\"nv-index-info-row\">\n                        <span class=\"yellow\">⟪014490⟫</span>\n                        <span class=\"evergreen\">");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  c.emit("</span>\n                    </div>\n                    <div class=\"nv-index-info-row\">\n                        <span class=\"yellow\">⟪014494⟫</span>\n                        <span class=\"evergreen\">");
  c.emit($.systemmsg);
  c.emit("</span>\n                    </div>\n                    <div class=\"nv-index-info-row\">\n                        <span class=\"yellow\">⟪014495⟫</span>\n                        <span class=\"evergreen\"><span class=\"evergreen2\">⟪007132⟫ ");
  c.emit($.gamenum);
  c.emit(" ⟪014496⟫ ");
  c.emit(R.at($.gstate, $.gamestate));
  c.emit("</span></span>\n                    </div>\n                </div>\n\n                <div class=\"nv-index-status-box\">\n                    <div class=\"nv-index-timing\">\n                        \n");
  if (R.bool((R.cmp($.gamestate, 10) > 0))) {
    c.emit("                        ⟪014497⟫ <span id=\"timing\" class=\"yellow\"></span><script type=\"text/javascript\">updateTime(");
    c.emit($.timing);
    c.emit(",1);</script>\n                        \n");
  } else if (R.bool((R.cmp($.starttime, $.now) > 0))) {
    c.emit("                        ⟪014499⟫ <span id=\"timing\" class=\"yellow\"></span><script type=\"text/javascript\">updateTime(");
    c.emit($.timing);
    c.emit(",0);</script> ⟪002269⟫\n                        \n");
  } else {
    c.emit("                        ⟪011545⟫ <span id=\"timing\"></span>⟪003293⟫\n                        \n");
  }
  c.emit("                    </div>\n                    \n");
  if (R.bool($.hplayer)) {
    c.emit("                    <div class=\"nv-index-hplayer\">\n                        \n");
    if (R.bool((R.cmp($.gamestate, 10) > 0))) {
      c.emit("⟪014498⟫\n");
    } else {
      c.emit("⟪014500⟫\n");
    }
    c.emit("：<span class=\"clan\">");
    c.emit($.hplayer);
    c.emit(" (");
    c.emit($.hdamage);
    c.emit(")</span>\n                    </div>\n                    \n");
  }
  c.emit("                    <div class=\"nv-index-roomline\">\n                        \n");
  if (R.bool($.groomid)) {
    c.emit("                        <span class=\"yellow\">⟪014501⟫");
    c.emit($.groomid);
    c.emit(" ⟪000055⟫</span>\n                        \n");
  } else {
    c.emit("                        ⟪014502⟫<span id=\"lastwin\">");
    c.emit(R.at($.gwin, $.winmode));
    c.emit("</span>\n");
    if (R.bool($.winner)) {
      c.emit("⟪014503⟫<span id=\"lastwinner\" class=\"yellow\">");
      c.emit($.winner);
      c.emit("</span>\n");
    }
    c.emit("                        \n");
  }
  c.emit("                    </div>\n                </div>\n\n                <div class=\"nv-index-rules\">\n                    <div>⟪014504⟫<strong>");
  c.emit($.areahour);
  c.emit("</strong> ⟪017569⟫ <strong>");
  c.emit($.arealimit);
  c.emit("</strong> ⟪014505⟫</div>\n                    <div>⟪014506⟫<strong>");
  c.emit($.areaadd);
  c.emit("</strong> ⟪017570⟫<strong>");
  c.emit($.areanum);
  c.emit("</strong></div>\n                    <div>⟪014508⟫\n");
  if (R.bool((R.bool($.areaesc) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
    c.emit("<span class=\"yellow\">⟪014509⟫</span>\n");
  } else {
    c.emit("<span class=\"red\">⟪011868⟫</span>\n");
  }
  c.emit(" <span class=\"red\">⟪017571⟫</span></div>\n                </div>\n\n                <div class=\"nv-index-counters\">\n                    <div class=\"nv-index-counter\"><span>⟪017572⟫</span><strong id=\"alivenum\">");
  c.emit($.validnum);
  c.emit("</strong></div>\n                    <div class=\"nv-index-counter\"><span>⟪017573⟫</span><strong class=\"lime\">");
  c.emit($.alivenum);
  c.emit("</strong></div>\n                    <div class=\"nv-index-counter\"><span>⟪017574⟫</span><strong class=\"red\">");
  c.emit($.deathnum);
  c.emit("</strong></div>\n                </div>\n\n                <div class=\"nv-index-auth\">\n                    \n");
  if (R.bool($.cuser)) {
    c.emit("                    <div class=\"nv-index-user-bar\">\n                        <span class=\"nv-index-greeting\">⟪014514⟫");
    c.emit($.cuser);
    c.emit("⟪025704⟫</span>\n                        <div class=\"nv-index-actions\">\n                            <form method=\"post\" name=\"togame\" action=\"game.php\" class=\"nv-inline-form\">\n                                <input type=\"hidden\" name=\"mode\" value=\"main\">\n                                <input type=\"submit\" name=\"enter\" class=\"cmdbutton nv-btn-primary\" value=\"⟪010991⟫\">\n                            </form>\n                            <form method=\"post\" name=\"quitgame\" action=\"game.php\" class=\"nv-inline-form\">\n                                <input type=\"hidden\" name=\"mode\" value=\"quit\">\n                                <input type=\"submit\" name=\"quit\" class=\"cmdbutton\" value=\"⟪014515⟫\">\n                            </form>\n                        </div>\n                    </div>\n                    \n");
  } else {
    c.emit("                    <form method=\"post\" name=\"login\" action=\"login.php\" class=\"nv-index-login-form\">\n                        <input type=\"hidden\" name=\"mode\" value=\"main\">\n                        <label class=\"nv-index-field\">\n                            <span>⟪011559⟫</span>\n                            <input type=\"text\" name=\"username\" size=\"20\" maxlength=\"20\" value=\"");
    c.emit($.cuser);
    c.emit("\">\n                        </label>\n                        <label class=\"nv-index-field\">\n                            <span>⟪011698⟫</span>\n                            <input type=\"password\" name=\"password\" size=\"20\" maxlength=\"20\" value=\"");
    c.emit($.cpass);
    c.emit("\">\n                        </label>\n                        <div class=\"nv-index-actions\">\n                            <input type=\"submit\" name=\"enter\" class=\"cmdbutton nv-btn-primary\" value=\"⟪014516⟫\">\n                            <a href=\"register.php\" class=\"cmdbutton nv-btn-link\">⟪013170⟫</a>\n                        </div>\n                    </form>\n                    \n");
  }
  c.emit("                </div>\n\n                <div class=\"nv-index-help evergreen2\">\n                    ⟪014517⟫ <a href=\"help.php\" class=\"clit yellow\">⟪017575⟫</a> ！！！！\n                </div>\n            </div>\n        </section>\n\n        <section class=\"nv-index-card nv-index-card--side\" aria-label=\"⟪017576⟫\">\n            <div class=\"nv-index-card__head\">\n                <span class=\"nv-index-card__title\">⟪014489⟫</span>\n                <div class=\"nv-index-room-trigger\">\n                    <span>⟪014492⟫</span>\n                    <input type=\"button\" class=\"cmdbutton nv-btn-primary\" value=\"⟪014493⟫\" onclick=\"showModalDialog($('roomlist'));\">\n                </div>\n            </div>\n            <div class=\"nv-index-card__body nv-index-card__body--side\">\n                <div id=\"adminmsg\" class=\"nv-index-adminmsg evergreen\">\n                    ");
  c.emit($.adminmsg);
  c.emit("                </div>\n            </div>\n        </section>\n    </div>\n    \n");
  c.include(c.f.template("roomlist"), $, false, false);
  c.emit("</div>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
