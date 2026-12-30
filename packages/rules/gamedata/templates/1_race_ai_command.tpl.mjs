// BUFFALO · gamedata/templates/1_race_ai_command.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(c.f.race_ai_is($.pdata))) {
    $.ai_family = R.copy(c.f.race_ai_family($.pdata));
    c.emit("<select name=\"body\">\n");
    if (R.bool(c.f.is_array($.ai_family))) {
      const _loop1Source = $.ai_family;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.body_id = _loop1Key;
        $.ai_body = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool((R.cmp(R.at($.ai_body, "hp"), 0) > 0)) && R.bool(!R.eq($.body_id, $.pid))))) {
          c.emit("<option value=\"");
          c.emit($.body_id);
          c.emit("\">");
          c.emit(R.at($.ai_body, "name"));
          c.emit("（");
          c.emit(R.at($.ai_body, "hp"));
          c.emit("/");
          c.emit(R.at($.ai_body, "mhp"));
          c.emit("）</option>\n");
        }
      }
    }
    c.emit("</select>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016601⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'race_ai_switch'}})) this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016602⟫20 ⟪011911⟫\" onclick=\"if(confirm('⟪000600⟫ 20 ⟪016603⟫') && postCmd('gamecmd','command.php',{data:{mode:'command',command:'race_ai_deploy'}})) this.disabled=true;\"><br>\n<span class=\"grey\">⟪016600⟫</span><br>\n");
  }
  return 1;
}
