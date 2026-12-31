import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_alivelist.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<TABLE border=\"1\">\n<tr align=\"center\" class=\"b1\">\n<td class=\"b1\"><span>⟪011760⟫&⟪011663⟫</span></td>\n<td class=\"b1\"><span>⟪011670⟫</span></td>\n<td width=\"140\" class=\"b1\"><span>⟪011580⟫</span></td>\n<td class=\"b1\"><span>⟪007681⟫</span></td>\n<td class=\"b1\"><span>⟪011761⟫</span></td>\n<td class=\"b1\"><span>⟪011762⟫</span></td>\n<td class=\"b1\"><span>APM</span></td>\n");
  if (R.bool((R.cmp($.gamestate, 40) < 0))) {
    c.emit("<td class=\"b1\"><span>⟪011763⟫</span></td>\n");
  }
  if (R.bool((R.cmp($.gamestate, 40) < 0))) {
    c.emit("<td class=\"b1\"><span>⟪011764⟫</span></td>\n");
  }
  c.emit("<td width=\"300\" class=\"b1\"><span>⟪011702⟫</span></td>\n<td class=\"b1\"><span>⟪011765⟫</span></td>\n");
  if (R.bool($.gamblingon)) {
    c.emit("<td class=\"b1\"><span>⟪011766⟫</span></td>\n<td class=\"b1\"><span>⟪011767⟫</span></td>\n");
  }
  c.emit("</tr>\n");
  if (R.bool(c.f.is_array($.alivedata))) {
    const _loop1Source = $.alivedata;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.alive = R.copy(_loop1Source[_loop1Key]);
      c.emit("<tr class=\"b3\">\n<td align=\"center\" class=\"b3\"><span><u><a href=\"user_profile.php?playerID=");
      c.emit(R.at($.alive, "name"));
      c.emit("\">");
      c.emit(R.at($.alive, "name"));
      c.emit("</a></u><br>");
      c.emit(event("arenaNumber",{sex:R.str($.sexinfo[$.alive.gd]),n:R.str($.alive.sNo)}));
      c.emit("</span></td>\n<td class=\"b3\" style=\"padding: 5px;\"><span>");
      c.emit(R.at($.alive, "nick"));
      c.emit("</span></td>\n<td align=\"center\" class=\"b3\"><span><img loading=\"lazy\" alt=\"\" src=\"");
      c.emit(R.at($.alive, "iconImg"));
      c.emit("\" width=\"140\" height=\"80\" border=\"0\" align=\"absmiddle\"></span></td>\n<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "lvl"));
      c.emit("</span></td>\n<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "killnum"));
      c.emit("</span></td>\n<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "money"));
      c.emit("</span></td>\n<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "apm"));
      c.emit("</span></td>\n");
      if (R.bool((R.cmp($.gamestate, 40) < 0))) {
        c.emit("<td class=\"b3\"><span>\n");
        if (R.bool(R.at($.alive, "teamID"))) {
          c.emit(R.at($.alive, "teamID"));
        } else {
          c.emit("⟪011768⟫\n");
        }
        c.emit("</span></td>\n");
      }
      if (R.bool((R.cmp($.gamestate, 40) < 0))) {
        c.emit("<td class=\"b3\"><span>\n");
        if (R.bool(R.at($.alive, "teamID"))) {
          c.emit("<img loading=\"lazy\" src=\"img/t_");
          c.emit(R.at($.alive, "teamIcon"));
          c.emit(".gif\" alt=\"0\" style=\"max-height: 80px;\">\n");
        } else {
          c.emit("⟪011768⟫\n");
        }
        c.emit("</span></td>\n");
      }
      c.emit("<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "motto"));
      c.emit("</span></td>\n<td class=\"b3\"><span>");
      c.emit(R.at($.alive, "winrate"));
      c.emit("</span></td>\n");
      if (R.bool($.gamblingon)) {
        c.emit("<td class=\"b3\"><span>");
        c.emit(R.at($.alive, "gbnum"));
        c.emit("</span></td>\n<td class=\"b3\"><span>");
        c.emit(R.at($.alive, "gbsum"));
        c.emit("</span></td>\n");
      }
      c.emit("</tr>\n");
    }
  }
  c.emit("</table>\n");
  return 1;
}
