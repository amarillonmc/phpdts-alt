// BUFFALO · gamedata/templates/1_sp_depot.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
  c.emit("<input type=\"hidden\" name=\"mode\" value=\"depot\">\n⟪017020⟫<br>\n⟪017021⟫<br>\n⟪017022⟫<br>\n⟪017023⟫<br>\n<br>\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" onmouseover=\"status=' ';return true;\">⟪017013⟫</a>\n<br>\n<input type=\"radio\" name=\"command\" id=\"sp_depot_save\" value=\"sp_depot_save\"><a onclick=sl('sp_depot_save'); href=\"javascript:void(0);\" onmouseover=\"status=' ';return true;\">⟪017014⟫</a><br>\n<span class=\"grey\">⟪017015⟫<span class=\"yellow\">⟪017016⟫</span>⟪017017⟫<br>⟪017018⟫<span class=\"yellow\">⟪017019⟫</span>⟪025707⟫\n");
  if (R.bool((R.cmp($.max_saveitem_num, 0) > 0))) {
    c.emit("⟪017024⟫<span class=\"yellow\">");
    c.emit($.max_saveitem_num);
    c.emit("</span>⟪017025⟫\n");
  }
  c.emit("⟪017026⟫<span class=\"yellow\">");
  c.emit($.saveitem_cost);
  c.emit("</span>⟪017027⟫<br>\n\n<input type=\"radio\" name=\"command\" id=\"sp_depot_load\" value=\"sp_depot_load\"><a onclick=sl('sp_depot_load'); href=\"javascript:void(0);\" onmouseover=\"status=' ';return true;\">⟪017028⟫</a><br>\n<span class=\"grey\">⟪017029⟫<span class=\"yellow\">⟪010115⟫</span>⟪025703⟫<br>⟪017030⟫<span class=\"yellow\">");
  c.emit($.loaditem_cost);
  c.emit("</span>⟪017031⟫<br>\n<br>\n<input type=\"button\" class=\"cmdbutton\" name=\"submit\" id=\"⟪011508⟫\" value=\"⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  return 1;
}
