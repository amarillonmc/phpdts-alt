// BUFFALO · gamedata/templates/1_set_actions.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(c.f.in_array("set_nurse", (R.lookup($.clbpara, "skill", true) ?? R.record()), true))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪001218⟫\" tooltip=\"⟪016664⟫1⟪016665⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_set_nurse'}}))this.disabled=true;\">\n");
  } else if (R.bool(c.f.in_array("set_season", (R.lookup($.clbpara, "skill", true) ?? R.record()), true))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪000597⟫\" tooltip=\"⟪016666⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_set_season'}}))this.disabled=true;\">\n");
  }
  return 1;
}
