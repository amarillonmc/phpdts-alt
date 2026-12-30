// BUFFALO · gamedata/templates/3_index.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"mb-lobby\">\n    <section class=\"mb-card mb-card--hero\" aria-label=\"⟪017568⟫\">\n        <div class=\"mb-card__head\">\n            <span class=\"mb-card__title\">⟪017659⟫</span>\n            <span class=\"mb-card__meta\">");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  c.emit("</span>\n        </div>\n        <div class=\"mb-card__body\">\n            <div class=\"mb-lobby-round\">\n                <div class=\"mb-lobby-round__main\">\n                    <span class=\"evergreen2\">⟪007132⟫ ");
  c.emit($.gamenum);
  c.emit(" ⟪014496⟫ </span>\n                    <span class=\"mb-status-pill\">");
  c.emit(R.at($.gstate, $.gamestate));
  c.emit("</span>\n                </div>\n                <div class=\"mb-lobby-timing\">\n                    \n");
  if (R.bool((R.cmp($.gamestate, 10) > 0))) {
    c.emit("                    ⟪017660⟫ <span id=\"timing\" class=\"yellow\"></span><script type=\"text/javascript\">updateTime(");
    c.emit($.timing);
    c.emit(",1);</script>\n                    \n");
  } else if (R.bool((R.cmp($.starttime, $.now) > 0))) {
    c.emit("                    ⟪017661⟫ <span id=\"timing\" class=\"yellow\"></span><script type=\"text/javascript\">updateTime(");
    c.emit($.timing);
    c.emit(",0);</script> ⟪002269⟫\n                    \n");
  } else {
    c.emit("                    ⟪017662⟫ <span id=\"timing\"></span>⟪003293⟫\n                    \n");
  }
  c.emit("                </div>\n            </div>\n\n            <div class=\"mb-lobby-counters\">\n                <div class=\"mb-counter-box\">\n                    <span>⟪017572⟫</span>\n                    <strong id=\"alivenum\">");
  c.emit($.validnum);
  c.emit("</strong>\n                </div>\n                <div class=\"mb-counter-box\">\n                    <span>⟪017573⟫</span>\n                    <strong class=\"lime\">");
  c.emit($.alivenum);
  c.emit("</strong>\n                </div>\n                <div class=\"mb-counter-box\">\n                    <span>⟪017574⟫</span>\n                    <strong class=\"red\">");
  c.emit($.deathnum);
  c.emit("</strong>\n                </div>\n            </div>\n\n            <div class=\"mb-lobby-auth\">\n                \n");
  if (R.bool($.cuser)) {
    c.emit("                <div class=\"mb-user-welcome\">\n                    <span class=\"mb-user-welcome__text\">⟪014514⟫");
    c.emit($.cuser);
    c.emit("⟪025704⟫</span>\n                    \n");
    if (R.bool($.groomid)) {
      c.emit("                    <span class=\"mb-room-pill\">⟪014501⟫");
      c.emit($.groomid);
      c.emit(" ⟪000055⟫</span>\n                    \n");
    }
    c.emit("                </div>\n                <div class=\"mb-lobby-cta-grid\">\n                    <form method=\"post\" name=\"togame\" action=\"game.php\" class=\"mb-block-form\">\n                        <input type=\"hidden\" name=\"mode\" value=\"main\">\n                        <input type=\"submit\" name=\"enter\" class=\"cmdbutton mb-btn-hero\" value=\"⟪010991⟫\">\n                    </form>\n                    <button type=\"button\" class=\"cmdbutton mb-btn-secondary\" onclick=\"showModalDialog($('roomlist'));\">⟪017663⟫ / ⟪017664⟫</button>\n                    <form method=\"post\" name=\"quitgame\" action=\"game.php\" class=\"mb-block-form\">\n                        <input type=\"hidden\" name=\"mode\" value=\"quit\">\n                        <input type=\"submit\" name=\"quit\" class=\"cmdbutton\" value=\"⟪014515⟫\">\n                    </form>\n                </div>\n                \n");
  } else {
    c.emit("                <form method=\"post\" name=\"login\" action=\"login.php\" class=\"mb-login-form\">\n                    <input type=\"hidden\" name=\"mode\" value=\"main\">\n                    <label class=\"mb-field\">\n                        <span>⟪011559⟫</span>\n                        <input type=\"text\" name=\"username\" maxlength=\"20\" value=\"");
    c.emit($.cuser);
    c.emit("\" autocomplete=\"username\">\n                    </label>\n                    <label class=\"mb-field\">\n                        <span>⟪011698⟫</span>\n                        <input type=\"password\" name=\"password\" maxlength=\"24\" value=\"");
    c.emit($.cpass);
    c.emit("\" autocomplete=\"current-password\">\n                    </label>\n                    <div class=\"mb-login-actions\">\n                        <input type=\"submit\" name=\"enter\" class=\"cmdbutton mb-btn-hero\" value=\"⟪014516⟫\">\n                        <a href=\"register.php\" class=\"cmdbutton mb-btn-link\">⟪013170⟫</a>\n                    </div>\n                </form>\n                <div class=\"mb-guest-room-row\">\n                    <button type=\"button\" class=\"cmdbutton mb-btn-secondary\" onclick=\"showModalDialog($('roomlist'));\">⟪017665⟫</button>\n                </div>\n                \n");
  }
  c.emit("            </div>\n\n            <div class=\"mb-lobby-facts\">\n                \n");
  if (R.bool($.systemmsg)) {
    c.emit("                <div><span class=\"yellow\">⟪014494⟫</span><span class=\"evergreen\">");
    c.emit($.systemmsg);
    c.emit("</span></div>\n                \n");
  }
  c.emit("                \n");
  if (R.bool($.hplayer)) {
    c.emit("                <div>\n");
    if (R.bool((R.cmp($.gamestate, 10) > 0))) {
      c.emit("⟪014498⟫\n");
    } else {
      c.emit("⟪014500⟫\n");
    }
    c.emit("：<span class=\"clan\">");
    c.emit($.hplayer);
    c.emit(" (");
    c.emit($.hdamage);
    c.emit(")</span></div>\n                \n");
  }
  c.emit("                \n");
  if (R.bool(!R.bool($.groomid))) {
    c.emit("                <div>⟪014502⟫<span id=\"lastwin\">");
    c.emit(R.at($.gwin, $.winmode));
    c.emit("</span>\n");
    if (R.bool($.winner)) {
      c.emit("⟪014503⟫<span id=\"lastwinner\" class=\"yellow\">");
      c.emit($.winner);
      c.emit("</span>\n");
    }
    c.emit("</div>\n                \n");
  }
  c.emit("                <div>⟪017666⟫<strong>");
  c.emit($.areahour);
  c.emit("</strong> ⟪017667⟫<strong>");
  c.emit($.areaadd);
  c.emit("</strong>⟪017668⟫ <strong>");
  c.emit($.areanum);
  c.emit("</strong>，<strong>");
  c.emit($.arealimit);
  c.emit("</strong> ⟪017669⟫</div>\n                <div>⟪017670⟫\n");
  if (R.bool((R.bool($.areaesc) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
    c.emit("<span class=\"yellow\">⟪014509⟫</span>\n");
  } else {
    c.emit("<span class=\"red\">⟪011868⟫</span>\n");
  }
  c.emit(" <span class=\"grey\">⟪017671⟫</span></div>\n            </div>\n\n            <div class=\"mb-lobby-help\">\n                ⟪017674⟫ <a href=\"help.php\" class=\"clit\">⟪017575⟫</a> ⟪017672⟫ <a href=\"?ui_mode=desktop\" onclick=\"return typeof dtsSwitchUiMode === 'function' ? dtsSwitchUiMode('desktop') : true;\" class=\"cyan\">⟪017673⟫</a>\n            </div>\n        </div>\n    </section>\n\n    <section class=\"mb-card mb-card--announce\" aria-label=\"⟪017576⟫\">\n        <div class=\"mb-card__head\">\n            <span class=\"mb-card__title\">⟪014489⟫</span>\n            <button type=\"button\" class=\"mb-chip-btn\" onclick=\"showModalDialog($('roomlist'));\">⟪017663⟫</button>\n        </div>\n        <div class=\"mb-card__body\">\n            <div id=\"adminmsg\" class=\"mb-adminmsg evergreen\">\n                ");
  c.emit($.adminmsg);
  c.emit("            </div>\n        </div>\n    </section>\n\n    \n");
  c.include(c.f.template("roomlist"), $, false, false);
  c.emit("</div>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
