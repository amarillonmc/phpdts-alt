// BUFFALO · gamedata/templates/1_dialogue.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.dialogue_skippable = (R.bool((R.bool((R.bool(!R.bool(R.lookup($.clbpara, "noskip_dialogue"))) && R.bool(!R.bool((R.lookup($.dialogue_branch, $.dialogue_id) != null))))) && R.bool(!R.bool((R.lookup($.dialogue_ending, $.dialogue_id) != null))))) && R.bool(!R.bool((R.lookup($.dialogue_end, $.dialogue_id) != null))));
  c.emit("<dialog id=\"dialogue\" style=\"width: 460px; max-width: 90%;max-height: 80%;\" \n");
  if (R.bool($.dialogue_skippable)) {
    c.emit("data-skippable=\"1\" oncancel=\"event.preventDefault();endSkippableDialogue();\"\n");
  }
  c.emit(">\n");
  if (R.bool($.dialogue_skippable)) {
    c.emit("<div style=\"text-align: right;\">\n    <input type=\"button\" class=\"cmdbutton\" value=\"⟪012022⟫Esc）\" onclick=\"endSkippableDialogue();\">\n</div>\n");
  }
  c.emit("<p><center>\n\n<!-- ⟪012023⟫ -->\n<div id=\"dmarkpage\" style=\"display: none;\">0</div>\n<!-- ⟪012024⟫ -->\n");
  $.endpage = (R.num(c.f.count(R.at($.dialogues, $.dialogue_id))) - R.num(1));
  $.maxdkey = R.add($.endpage, 1);
  c.emit("<div id=\"dendpage\" style=\"display: none;\">");
  c.emit($.endpage);
  c.emit("</div>\n\n<!-- ⟪012025⟫ -->\n");
  if (R.bool(c.f.is_array(R.at($.dialogues, $.dialogue_id)))) {
    const _loop1Source = R.at($.dialogues, $.dialogue_id);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.dkey = _loop1Key;
      $.dinfo = R.copy(_loop1Source[_loop1Key]);
      c.emit("<div id=\"d");
      c.emit($.dkey);
      c.emit("\" \n");
      if (R.bool(R.eq($.dkey, 0))) {
        c.emit(" class=\"ach_box\" style=\"overflow-y: auto; border:0; text-align: center; min-height: min-content; width: max-content; max-width: 560px;\" \n");
      } else {
        c.emit("  style=\"display: none;\"  \n");
      }
      c.emit(">\n    <table>\n        <tr>\n        <!-- ⟪012026⟫ -->\n        \n");
      if (R.bool((R.lookup(R.lookup($.dialogue_icon, $.dialogue_id, true), $.dkey) != null))) {
        c.emit("            <td>\n                <img style=\"width:140px;height:80px;\" src=\"");
        c.emit(R.at(R.at($.dialogue_icon, $.dialogue_id), $.dkey));
        c.emit("\">\n            </td>\n            <td class=\"ach-cont\" style=\"border: 1px; width:280px;height:80px;text-align: left; padding: 3% 6%;\">\n                ");
        c.emit($.dinfo);
        c.emit("            </td>\n        <!-- ⟪012027⟫ -->\n        \n");
      } else {
        c.emit("            <td class=\"ach-cont\" style=\"width:320px;height:80px;text-align: center; padding: 3% 6%;\">\n                ");
        c.emit($.dinfo);
        c.emit("            </td>\n        \n");
      }
      c.emit("        </tr>\n    </table>\n    <br>\n    \n");
      if (R.bool((R.cmp($.dkey, 0) > 0))) {
        c.emit("        <input type=\"button\" class=\"cmdbutton\" id=\"i\" style=\"margin-right: 5%;\" value=\"[I]⟪011612⟫\" onclick=\"changePages('d',-1);\">\n    \n");
      }
      c.emit("    \n");
      if (R.bool((R.bool((R.cmp($.dkey, (R.num($.endpage) - R.num(1))) <= 0)) || R.bool((R.lookup($.dialogue_branch, $.dialogue_id) != null))))) {
        c.emit("        <input type=\"button\" class=\"cmdbutton\" id=\"p\" value=\"[P]⟪011615⟫\" onclick=\"changePages('d',1);\">\n    \n");
      } else if (R.bool((R.lookup($.dialogue_ending, $.dialogue_id) != null))) {
        c.emit("        ");
        c.emit(R.at($.dialogue_ending, $.dialogue_id));
        c.emit("    \n");
      } else if (R.bool((R.lookup($.dialogue_end, $.dialogue_id) != null))) {
        c.emit("        ");
        c.emit(R.at($.dialogue_end, $.dialogue_id));
        c.emit("    \n");
      } else if (R.bool(R.lookup($.clbpara,"noskip_dialogue")) && ["laika_intro","laika_pc_warning","laika_cog_start"].includes($.dialogue_id)) {
        c.emit(`<button type="button" class="cmdbutton" data-finish-opening>`,$.dialogue_id==="laika_intro"?"⟪016430⟫":"⟪008569⟫","</button>");
      }
      c.emit("</div>\n \n");
    }
  }
  c.emit("<!-- ⟪012028⟫ -->\n \n");
  if (R.bool((R.lookup($.dialogue_branch, $.dialogue_id) != null))) {
    c.emit("<div id=\"d");
    c.emit($.maxdkey);
    c.emit("\" style=\"display: none;\" class=\"ach_box\">\n    <table border=\"0\" style=\"text-align: center;\"><tr><td style=\"width:320px;height:80px; text-align: center; padding: 3% 6%;\">\n    <div style=\"margin-bottom: 10px;\">⟪012029⟫</div>\n    \n");
    if (R.bool(c.f.is_array(R.at($.dialogue_branch, $.dialogue_id)))) {
      const _loop2Source = R.at($.dialogue_branch, $.dialogue_id);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.bkey = _loop2Key;
        $.binfo = R.copy(_loop2Source[_loop2Key]);
        c.emit("        <input type=\"button\" class=\"cmdbutton\" style=\"margin: 5px; display: block; width: 200px;\" value=\"");
        c.emit($.binfo);
        c.emit("\" onclick=\"handleDialogueChoice('");
        c.emit($.dialogue_id);
        c.emit("', '");
        c.emit($.bkey);
        c.emit("'); return false;\">\n     \n");
      }
    }
    c.emit("    </td></tr></table>\n</div>\n");
  }
  c.emit("<!-- ⟪012030⟫ -->\n\n</center></p>\n");
  if (R.bool($.dialogue_skippable)) {
    c.emit("    <img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"endSkippableDialogue();\">\n");
  } else {
    c.emit("    <img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"\">\n");
  }
  c.emit("</dialog>\n");
  return 1;
}
