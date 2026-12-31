import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_validover.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\" >⟪017402⟫</div>\n");
  if (R.bool(!R.bool(!R.bool($.title_box_notice)))) {
    c.emit("<p class=\"yellow\" align=\"center\">");
    c.emit($.title_box_notice);
    c.emit("</p>\n");
  }
  if (R.bool(!R.bool(!R.bool($.entry_boon_notice)))) {
    c.emit("<p class=\"yellow\" align=\"center\">\n");
    c.emit(c.f.account_reward_html($.entry_boon_notice));
    c.emit("</p>\n");
  }
  c.emit("<p><img border=\"0\" src=\"img/story_0.gif\" style=\"align:center\"></p>\n<table border=\"0\" cellspacing=\"0\" align=\"center\">\n  <tbody>\n<tr>\n<td class=\"b1\"><span>⟪011574⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.cuser);
  c.emit("</span></td>\n<td rowspan=\"3\" colspan=\"2\" class=\"b3\"><span><img src=\"./img/");
  c.emit($.gd);
  c.emit("_");
  c.emit($.icon);
  c.emit(".gif\" border=\"0\" /></span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪011579⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit(event("arenaNumber",{sex:R.str(R.at($.sexinfo,$.gd)),n:R.str($.sNo)}));
  c.emit("</span></td>\n\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪011670⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.nickinfo);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪001280⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.hp);
  c.emit(" / ");
  c.emit($.mhp);
  c.emit("</span></td>\n<td class=\"b1\"><span>⟪001913⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.sp);
  c.emit(" / ");
  c.emit($.msp);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪002956⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.att);
  c.emit("</span></td>\n<td class=\"b1\"><span>⟪013603⟫</span></td>\n<td class=\"b3\"><span>");
  c.emit($.def);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪013209⟫</span></td>\n<td class=\"b3\" colspan=\"3\"><span>");
  c.emit(R.at($.clubinfo, $.club));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪011575⟫</span></td>\n<td class=\"b3\" colspan=\"3\"><span>");
  c.emit($.wep);
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪017403⟫</span></td>\n<td class=\"b3\" colspan=\"3\"><span>");
  c.emit(R.at($.itm, "3"));
  c.emit("</span></td>\n</tr>\n<tr>\n<td class=\"b1\"><span>⟪017404⟫</span></td>\n<td class=\"b3\" colspan=\"3\"><span>");
  c.emit(R.at($.itm, "4"));
  c.emit("</span></td>\n</tr>\n  </tbody>\n</table>\n<p align=\"center\">“");
  c.emit($.cuser);
  c.emit("⟪017405⟫<br>\n⟪017406⟫\n<br>\n⟪017407⟫<br><br>\n\n<form method=\"post\"  action=\"valid.php\" style=\"margin: 0px\">\n<input type=\"hidden\" name=\"mode\" value=\"notice\">\n<input type=\"submit\" name=\"enter\" value=\"⟪017408⟫\">\n</form>\n</p>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
