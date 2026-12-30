// BUFFALO · gamedata/templates/1_death.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<br>\n");
  $.death_page_copy = R.copy((R.bool(c.f.function_exists("ruleset_death_page_copy_hook")) ? c.f.ruleset_death_page_copy_hook($.state) : null));
  $.death_time_label = R.copy((R.bool((R.bool(c.f.is_array($.death_page_copy)) && R.bool((R.lookup($.death_page_copy, "time_label") != null)))) ? R.at($.death_page_copy, "time_label") : "⟪012009⟫"));
  $.death_status_copy = R.copy((R.bool((R.bool(c.f.is_array($.death_page_copy)) && R.bool((R.lookup($.death_page_copy, "status") != null)))) ? R.at($.death_page_copy, "status") : "⟪012010⟫"));
  $.death_button_copy = R.copy((R.bool((R.bool(c.f.is_array($.death_page_copy)) && R.bool((R.lookup($.death_page_copy, "button") != null)))) ? R.at($.death_page_copy, "button") : "⟪012011⟫"));
  c.emit("<div class=\"subtitle\">");
  c.emit(R.at($.stateinfo, $.state));
  c.emit("</div>\n<div>");
  c.emit(R.at($.dinfo, $.state));
  c.emit("</div>\n<div>");
  c.emit($.death_time_label);
  c.emit("：");
  c.emit($.dtime);
  c.emit("</div>\n");
  if (R.bool((R.bool(!R.bool(!R.bool($.kname))) && R.bool(c.f.in_array($.state, R.list([20, 21, 22, 23, 24, 28, 29])))))) {
    c.emit("<div>⟪012012⟫");
    c.emit($.kname);
    c.emit("</div>\n");
  }
  c.emit("<br>\n<span class=\"dmg\">");
  c.emit($.death_status_copy);
  c.emit("</span>\n<br><br>\n");
  if (R.bool((R.bool(c.f.is_array($.death_page_copy)) && R.bool((R.lookup($.death_page_copy, "controls") != null))))) {
    c.emit(R.at($.death_page_copy, "controls"));
  } else if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.death_page_copy))) && R.bool(($.weibolog != null)))) && R.bool(!R.eq(c.f.strpos($.gameurl, "dianbo"), false, true))))) {
    c.emit("<input type=\"button\" value=\"⟪012013⟫\" onclick=\"window.location.href='http://dianbo.me/index.php?app=home&mod=Widget&act=share&url=http%3A%2F%2Flg.dianbo.me%2F&title=%");
    c.emit($.weibolog);
    c.emit("%'\">\n");
  } else {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"");
    c.emit($.death_button_copy);
    c.emit("\" disabled>\n");
  }
  return 1;
}
