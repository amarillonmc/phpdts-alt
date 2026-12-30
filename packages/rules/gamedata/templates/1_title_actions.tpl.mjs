// BUFFALO · gamedata/templates/1_title_actions.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.title_choices = R.copy(c.f.title_reward_choices($.pdata));
  if (R.bool(c.f.is_array($.title_choices))) {
    const _loop1Source = $.title_choices;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.title_key = _loop1Key;
      $.title_choice = R.copy(_loop1Source[_loop1Key]);
      $.title_label = R.copy(c.f.htmlspecialchars(R.at($.title_choice, "0"), c.constant("ENT_QUOTES"), "UTF-8"));
      c.emit("<br><input type=\"button\" class=\"cmdbutton\" style=\"max-width:100%;\" value=\"");
      c.emit($.title_label);
      c.emit("\" onclick=\"\n");
      if (R.bool(R.eq(R.at($.pdata, "nick"), 85))) {
        c.emit("if(!confirm(this.value+'⟪017198⟫'))return false;\n");
      }
      c.emit("if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'title_use_");
      c.emit($.title_key);
      c.emit("',title_turn:'");
      c.emit(R.at($.pdata, "cmdnum"));
      c.emit("'}}))this.disabled=true;\">\n");
    }
  }
  return 1;
}
