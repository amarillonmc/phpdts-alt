// BUFFALO · gamedata/templates/1_race_command.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(c.f.talent_enabled())) {
    c.include(c.f.template("race_equip"), $, false, false);
    if (R.bool(c.f.race_is($.pdata, 3))) {
      c.emit("<select name=\"sell_slot\">\n");
      if (R.bool(c.f.is_array(R.list([1, 2, 3, 4, 5, 6])))) {
        const _loop1Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.sell_id = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.pdata, (R.str("itms") + R.str($.sell_id))))))) {
            c.emit("<option value=\"");
            c.emit($.sell_id);
            c.emit("\">");
            c.emit($.sell_id);
            c.emit("：");
            c.emit(R.at($.pdata, (R.str("itm") + R.str($.sell_id))));
            c.emit("</option>\n");
          }
        }
      }
      c.emit("</select>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016604⟫\" onclick=\"if(confirm('⟪016605⟫')){$('mode').value='command';$('command').value='race_sell';postCmd('gamecmd','command.php');this.disabled=true;}\"><br>\n");
    }
    c.include(c.f.template("race_ai_command"), $, false, false);
  }
  return 1;
}
