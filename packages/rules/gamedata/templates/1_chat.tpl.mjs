import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_chat.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table id=\"chat\" border=\"0\" width=\"720\" cellspacing=\"0\" cellpadding=\"0\" style=\"valign:top\">\n<tr>\n<td height=\"20px\" width=\"100%\" class=\"b1\"><span id=\"chattitle\">⟪011869⟫</span></td>\n</tr>\n<tr>\n<td valign=\"top\" class=\"b3\" style=\"text-align: left\" height=\"1px\">\n<div id=\"chatlist\" class=\"chatlist\">\n");
  if (R.bool(c.f.is_array(R.at($.chatdata, "msg")))) {
    const _loop1Source = R.at($.chatdata, "msg");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.msg = R.copy(_loop1Source[_loop1Key]);
      c.emit($.msg);
    }
  }
  c.emit("</div>\n<div id=\"newslist\" style=\"display:none\" class=\"newslist\">\n");
  $.chat_news = R.copy(c.f.nparse_news(0, $.newslimit));
  c.emit($.chat_news);
  c.emit("</div>\n</td>\n</tr>\n<tr>\n<td class=\"b3\" height=\"5\"></td>\n</tr>\n<tr>\n<td class=\"b3\" height=\"35\">\n<div>\n<form type=\"post\" id=\"sendchat\" name=\"sendchat\" action=\"chat.php\" onsubmit=\"return false;\">\n<input type=\"hidden\" id=\"lastcid\" name=\"lastcid\" value=\"");
  c.emit(R.at($.chatdata, "lastcid"));
  c.emit("\">\n<input type=\"hidden\" id=\"teamID\" name=\"teamID\" value=\"");
  c.emit($.teamID);
  c.emit("\">\n<input type=\"hidden\" id=\"sendmode\" name=\"sendmode\" value=\"ref\">\n<span id=\"chattype\">\n<select name=\"chattype\" value=\"2\">\n<option value=\"0\" selected>");
  c.emit(R.at($.chatinfo, "0"));
  if (R.bool($.teamID)) {
    c.emit("<option value=\"1\">");
    c.emit(R.at($.chatinfo, "1"));
  }
  c.emit("</select>\n</span>\n<input type=\"text\" id=\"chatmsg\" name=\"chatmsg\" maxlength=\"60\">\n<input type=\"button\" id=\"send\" onClick=\"\nif($('sendmode').value=='ref')\n{\ndocument['sendchat']['sendmode'].value='send';\nchat('send',");
  c.emit($.chatrefresh);
  c.emit(");\n}\nreturn false;\"\nvalue=\"⟪011870⟫\">\n<input type=\"button\" id=\"ref\" onClick=\"\nif($('sendmode').value=='news'){\nchat('news',");
  c.emit($.chatrefresh);
  c.emit(");\n}else{\ndocument['sendchat']['sendmode'].value='ref';chat('ref',");
  c.emit($.chatrefresh);
  c.emit(");\n}\nreturn false;\"\nvalue=\"⟪011871⟫\">\n<!-- ⟪011872⟫ -->\n<input type=\"button\" id=\"switch\" onClick=\"\nif($('sendmode').value=='news'){\n$('sendmode').value='ref';\n$('chatlist').style.display='';\n$('newslist').style.display='none';\n$('chattitle').innerHTML='⟪011869⟫';\n}else{\n$('sendmode').value='news';\n$('chatlist').style.display='none';\n$('newslist').style.display='';\n$('chattitle').innerHTML='⟪011873⟫';\n}\nchat($('sendmode').value,");
  c.emit($.chatrefresh);
  c.emit(");\nreturn false;\" value=\"⟪001415⟫\">\n<!-- ⟪011874⟫ -->\n<input type=\"button\" id=\"embtn\" value=\"⟪011874⟫\">\n<div id=\"empanel\" style=\"display:none;\">\n");
  if (R.bool(c.f.is_array($.emdata))) {
    const _loop2Source = $.emdata;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.em = R.copy(_loop2Source[_loop2Key]);
      c.emit($.em);
    }
  }
  c.emit("</div>");
  c.emit("<span class=\"red\" hidden role=\"status\" id=\"chat-send-issue\">",event("chatSendIssue"),"</span>");
  c.emit("<span class=\"red\" hidden role=\"status\" id=\"chat-read-issue\">",event("chatReadIssue"),"</span>");
  c.emit("\n</form>\n<script type=\"text/javascript\">chat('ref', ");
  c.emit($.chatrefresh);
  c.emit(");</script>\n</div>\n</td>\n</tr>\n</table>\n\n<!-- JavaScript ⟪011875⟫ -->\n<script>\nfunction insertEm(em) {\ndocument.getElementById('chatmsg').value += \"[\" + em + \"]\";\n}\n\ndocument.getElementById('embtn').addEventListener('click', function () {\nvar panel = document.getElementById('empanel');\npanel.style.display = (panel.style.display == 'none') ? 'block' : 'none';\n});\n</script>");
  return 1;
}
