// BUFFALO · gamedata/templates/1_quest.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.quest_pending = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "quest", true), "pending")))) ? R.at(R.at($.clbpara, "quest"), "pending") : R.record()));
  $.quest_candidates = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.quest_pending, "candidates")))) ? R.at($.quest_pending, "candidates") : R.record()));
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"quest\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"quest_accept\">\n");
  if (R.bool((R.bool(!R.bool($.quest_pending)) || R.bool(!R.bool($.quest_candidates))))) {
    c.emit("⟪016556⟫QUEST⟪025703⟫<br><br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪000046⟫\" onclick=\"$('mode').value='command';$('command').value='menu';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  } else {
    if (R.bool(R.eq(R.at($.quest_pending, "source"), "debug"))) {
      c.emit("QUEST⟪016557⟫<br><br>\n");
      if (R.bool(c.f.is_array($.quest_candidates))) {
        const _loop1Source = $.quest_candidates;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.qid = _loop1Key;
          $.qinfo = R.copy(_loop1Source[_loop1Key]);
          c.emit("<input type=\"radio\" name=\"questselect\" id=\"quest_");
          c.emit($.qid);
          c.emit("\" value=\"");
          c.emit($.qid);
          c.emit("\" \n");
          if (R.bool(!R.bool($.checked_qid))) {
            $.checked_qid = R.copy($.qid);
            c.emit("checked\n");
          }
          c.emit(">\n<a onclick=\"sl('quest_");
          c.emit($.qid);
          c.emit("');\" href=\"javascript:void(0);\">\n<span class=\"yellow\">");
          c.emit(R.at($.qinfo, "title"));
          c.emit("</span>\n");
          if (R.bool(!R.bool(!R.bool(R.lookup($.qinfo, "desc"))))) {
            c.emit(" - ");
            c.emit(R.at($.qinfo, "desc"));
          }
          c.emit("</a><br>\n");
        }
      }
      c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016558⟫QUEST\" onclick=\"$('command').value='quest_accept';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016559⟫\" onclick=\"$('command').value='quest_cancel';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    } else {
      $.offer_qid = R.copy(R.at($.quest_pending, "qid"));
      $.qinfo = R.copy(R.at($.quest_candidates, $.offer_qid));
      c.emit("⟪016560⟫QUEST⟪016561⟫<br><br>\n<span class=\"yellow\">");
      c.emit(R.at($.qinfo, "title"));
      c.emit("</span><br>\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.qinfo, "desc"))))) {
        c.emit(R.at($.qinfo, "desc"));
        c.emit("<br>\n");
      }
      c.emit("<br>\n⟪016562⟫<br>\n<input type=\"hidden\" name=\"questselect\" value=\"");
      c.emit($.offer_qid);
      c.emit("\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016563⟫QUEST\" onclick=\"$('command').value='quest_accept';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪016564⟫\" onclick=\"$('command').value='quest_reject';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    }
  }
  return 1;
}
