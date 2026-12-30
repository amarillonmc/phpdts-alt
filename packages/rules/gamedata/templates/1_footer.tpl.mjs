// BUFFALO · gamedata/templates/1_footer.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("\t\t\t</div>\n</td>\n</tr>\n</table>\n</center>\n<div width=\"100%\" id=\"footer\">\n<table width=\"100%\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\">\n<tr>\n<td colspan=\"4\"><hr></td>\n</tr>\n<tr>\n<td colspan=\"4\">\n<details class=\"classic-settings\" id=\"classic-settings\">\n<summary>\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("⟪013102⟫\n");
  } else {
    c.emit("⟪013103⟫\n");
  }
  c.emit("</summary>\n<div class=\"classic-settings-body\">\n<div class=\"classic-settings-row\">\n<label for=\"classic-font\">⟪013104⟫</label>\n<select id=\"classic-font\">\n<option value=\"fusion\">⟪013105⟫</option>\n<option value=\"hzk\">⟪013106⟫</option>\n<option value=\"yahei\">⟪012368⟫</option>\n</select>\n<label for=\"classic-preset\">⟪013107⟫</label>\n<select id=\"classic-preset\">\n<option value=\"denpa\">⟪013108⟫</option>\n<option value=\"ocean\">⟪013109⟫</option>\n<option value=\"pine\">⟪013110⟫</option>\n<option value=\"amber\">⟪013111⟫</option>\n<option value=\"violet\">⟪013112⟫</option>\n<option value=\"graphite\">⟪013113⟫</option>\n<option value=\"custom\">⟪013114⟫</option>\n</select>\n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("<label for=\"weather-effects-level\">⟪013115⟫</label>\n<select id=\"weather-effects-level\">\n<option value=\"standard\">⟪013116⟫</option>\n<option value=\"light\">⟪013117⟫</option>\n<option value=\"off\">⟪011868⟫</option>\n</select>\n");
  }
  c.emit("</div>\n<div class=\"classic-colors\" aria-label=\"⟪013129⟫\">\n<label>⟪013118⟫ <input type=\"color\" data-classic-color=\"background\" value=\"#111111\"></label>\n<label>⟪013119⟫ <input type=\"color\" data-classic-color=\"panel\" value=\"#111111\"></label>\n<label>⟪013120⟫ <input type=\"color\" data-classic-color=\"text\" value=\"#dddddd\"></label>\n<label>⟪013121⟫ <input type=\"color\" data-classic-color=\"accent\" value=\"#e17ce2\"></label>\n<label>⟪013122⟫ <input type=\"color\" data-classic-color=\"link\" value=\"#dddddd\"></label>\n</div>\n<div class=\"classic-settings-row\">\n<button type=\"button\" id=\"classic-reset\">⟪013123⟫</button>\n<span id=\"classic-settings-status\" role=\"status\">⟪013124⟫</span>\n</div>\n<p class=\"classic-settings-note\">⟪013125⟫</p>\n</div>\n</details>\n<div>\n<a href=\"http://en.wikipedia.org/wiki/Wikipedia:CC-BY-SA\"><img src=\"img/cc-by-sa.png\" style=\"width:96px;height:32px;\"></a>\n</div>\n<div align=\"left\">\nACFUN⟪013130⟫ <a class=\"evergreen\" href=\"http://en.wikipedia.org/wiki/Wikipedia:CC-BY-SA\">⟪013126⟫</a>⟪025706⟫<br>⟪013127⟫ <b class=\"evergreen\">⟪013128⟫</b>⟪025703⟫\n</div>\n<div class=\"ver\" style=\"text-align:right\">\n<a href=\"https://amarillonmc.github.io/\">DTS ");
  c.emit($.gameversion);
  c.emit(" by ⟪013133⟫</a><br>\n<a>⟪013131⟫</a><br>\n<a href=\"http://www.b-r-u.net/\">BRU (Battle Royale Ultimate) V0.22</a>\n</div>\n</td>\n</tr>\n<tr><td style=\"height:15px\"></td></tr>\n<tr>\n<td style=\"vertical-align:top;\">\n<p style=\"text-align:left;valign:top;\">\n<a>\n<!-- Histats.com  START  (standard)-->\n<script type=\"text/javascript\">document.write(unescape(\"%3Cscript src=%27http://s10.histats.com/js15_gif.js%27 type=%27text/javascript%27%3E%3C/script%3E\"));</script>\n<a href=\"http://www.histats.com\" target=\"_blank\" title=\"site hit counter\" ><script  type=\"text/javascript\" >\ntry {Histats.startgif(1,1323746,4,10043,\"\");\nHistats.track_hits();} catch(err){};\n</script></a>\n<noscript><a href=\"http://www.histats.com\" alt=\"site hit counter\" target=\"_blank\" ><div id=\"histatsC\"><img border=\"0\" src=\"http://s4is.histats.com/stats/i/1323746.gif?1323746&amp;103\"></div></a>\n</noscript>\n<!-- Histats.com  END  -->\n</a>\n</p>\n</td>\n<td valign=\"top\">\t\t\t\n<a href=\"https://bbs.brdts.online/?thread-2.htm\">⟪013132⟫</a><br>\n⟪013134⟫JewelSaviorFREE[http://www.jewel-s.jp/]⟪013135⟫<br>\n</td>\n\n</td>\n<td valign=\"top\">\n⟪013136⟫<br>\n<a href=\"https://afdian.com/@brdts\">https://afdian.com/@brdts</a>\n</td>\n</tr>\n<tr valign=\"top\">\n<td colspan=\"2\">\n<p style=\"text-align: left\" id=\"error\">\n");
  c.emit($.error);
  c.emit("</p>\n</td>\n<td colspan=\"2\">\n</td>\n</tr>\n</table>\n</div>\n</body>\n</html>\n");
  return 1;
}
