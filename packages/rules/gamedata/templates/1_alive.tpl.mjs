// BUFFALO · gamedata/templates/1_alive.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<div id=\"aliveinfo\">\n<center>\n<span class=\"subtitle\">⟪011754⟫</span>\n<form method=\"post\" name=\"alive\" onSubmit=\"return false;\">\n<input type=\"hidden\" id=\"alivemode\" name=\"alivemode\" value=\"last\">\n<input type=\"hidden\" id=\"gbmode\" name=\"gbmode\" value=\"none\">\n<p>\n<input type=\"button\" value=\"⟪011755⟫");
  c.emit($.alivelimit);
  c.emit("⟪011756⟫\" onClick=\"$('alivemode').value='last';$('gbmode').value='none';postCmd('alive','alive.php');\">\n⟪011757⟫");
  c.emit($.alivenum);
  c.emit("⟪011758⟫\n<input type=\"button\" value=\"⟪011759⟫\" onClick=\"$('alivemode').value='all';$('gbmode').value='none';postCmd('alive','alive.php');\">\n</p>\n");
  if (R.bool((R.bool($.gamblingon) && R.bool((R.cmp($.gamestate, 20) >= 0))))) {
    c.emit("<p>\n");
    c.include(c.f.template("gambling"), $, false, false);
    c.emit("</p>\n");
  } else if (R.bool((R.bool($.gamblingon) && R.bool((R.cmp($.gamestate, 10) <= 0))))) {
    c.emit("<p>\n");
    c.include(c.f.template("gbresult"), $, false, false);
    c.emit("</p>\n");
  }
  c.emit("</form>\n\n<div id=\"alivelist\">\n");
  c.include(c.f.template("alivelist"), $, false, false);
  c.emit("</div>\n<form method=\"post\" name=\"backindex\" action=\"index.php\">\n<input type=\"submit\" value=\"⟪008695⟫\">\n</form>\n</center>\n</div>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
