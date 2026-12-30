// BUFFALO · gamedata/templates/1_news.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<div class=\"subtitle\" >⟪011873⟫</div>\n\n<div align=\"left\">\n<div class=\"clearfix\">\n<span style=\"float:left;\" ><img border=\"0\" src=\"img/Crimzonnews.gif\"></span>\n<span><span class=\"evergreen\">⟪015910⟫<br />⟪015911⟫<br />⟪015912⟫<br />⟪015913⟫</span></span>\n</div>\n<br>\n<span class=\"evergreen\">⟪015914⟫");
  c.emit($.month);
  c.emit("⟪000368⟫");
  c.emit($.day);
  c.emit("⟪003246⟫ ⟪014491⟫");
  c.emit(R.at($.week, (R.str($.wday))));
  c.emit(" ");
  c.emit($.hour);
  c.emit(":");
  c.emit($.min);
  c.emit("</span><br />\n<span class=\"evergreen\">⟪015915⟫");
  c.emit(R.at($.wthinfo, $.weather));
  c.emit("</span><br />\n");
  if (R.bool(R.eq($.gamestate, 40))) {
    c.emit("<span class=\"yellow\">⟪015916⟫</span><br />\n");
  }
  if (R.bool(R.eq($.gamestate, 50))) {
    c.emit("<span class=\"red\">⟪015917⟫</span><br />\n");
  }
  if (R.bool($.hack)) {
    c.emit("<span class=\"evergreen\">⟪015918⟫</span>\n");
  }
  c.include(c.f.template("areainfo"), $, false, false);
  c.emit("<br><br>\n<form method=\"post\" name=\"news\" onSubmit=\"return false;\">\n<input type=\"hidden\" id=\"newsmode\" name=\"newsmode\" value=\"last\">\n<button onClick=\"$('newsmode').value='last';postCmd('news','news.php');\">⟪015919⟫");
  c.emit($.newslimit);
  c.emit("⟪015922⟫</button>\n<button onClick=\"$('newsmode').value='all';postCmd('news','news.php');\">⟪015920⟫</button>\n<button onClick=\"$('newsmode').value='chat';postCmd('news','news.php');\">⟪015921⟫</button>\n</form>\n\n\n<div id=\"newsinfo\">\n");
  c.emit($.last_newsinfo);
  c.emit("</div>\n\n</div>\n<br>\n<form method=\"post\" name=\"backindex\" action=\"index.php\">\n<input type=\"submit\" name=\"enter\" value=\"⟪008695⟫\">\n</form>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
