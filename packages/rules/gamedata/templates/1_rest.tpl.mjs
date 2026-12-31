import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_rest.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
  if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fishing"))))) {
    $.fishing_count = R.copy((R.bool((R.bool((R.lookup(R.lookup($.clbpara, "fishing", true), "caught_items") != null)) && R.bool(c.f.is_array(R.at(R.at($.clbpara, "fishing"), "caught_items"))))) ? c.f.count(R.at(R.at($.clbpara, "fishing"), "caught_items")) : 0));
    c.include(c.f.template("fishing"), $, false, false);
  } else {
    c.emit(event(["restSleeping","restTreating","restRecovering"][R.int($.state)-1]??"restRecovering"));
    c.emit("<br>\n<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"rest\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"rest\">\n<input type=\"button\" class=\"cmdbutton\" id=\"zz\" name=\"rest\" value=\"[Z]");
    c.emit(event(["restMoreSleep","restMoreCare","restMoreRecovery"][R.int($.state)-1]??"restRecovering"));
    c.emit("\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" id=\"x\" name=\"back\" value=\"[X]"); c.emit(event("restExit")); c.emit("\" onclick=\"$('command').value='back';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    if (R.bool(c.f.can_fishing($.pls, $.pdata))) {
      c.emit("<input type=\"button\" class=\"cmdbutton\" id=\"f\" name=\"fishing\" value=\"[F]⟪016633⟫\" onclick=\"$('command').value='fishing';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    }
  }
  return 1;
}
