// BUFFALO · gamedata/templates/1_messages.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div style=\"position:relative\">\n<div id=\"loading\"></div>\n<div>\n");
  if (R.bool((R.bool(R.eq("showdel", $.mode)) && R.bool(!R.bool($.info))))) {
    c.emit("<div><span class=\"yellow b\">⟪015484⟫</span></div>\n");
  }
  if (R.bool((R.bool(R.eq("showdel", $.mode)) || R.bool(R.eq("recover", $.mode))))) {
    c.emit("<div style=\"display:inline-block;width:160px\"></div>\n<input type=\"button\" class=\"b_button bc_black\" value=\"⟪015485⟫\" onclick=\"$('mode').value='showmail';postCmd('message_cmd', 'messages.php');this.disabled=true;\" />&nbsp;&nbsp;&nbsp;\n");
    if (R.bool(!R.bool(!R.bool($.messages)))) {
      c.emit("<input type=\"button\" class=\"b_button bc_black\" value=\"⟪011618⟫/⟪015486⟫\" onclick=\"forEachMessage(function(){this.click();});\" />&nbsp;\n<input type=\"button\" class=\"b_button bc_black\" style=\"width:114px\" value=\"⟪001841⟫\" onclick=\"\nvar recflag=0;\nforEachMessage(function(){\nif(this.checked)recflag=1;\nthis.value=this.checked?1:0;\n});\nif(recflag){\nif($('mode').value!='recover') {\n$('rec_confirm').style.display='inline';\n$('del2_confirm').style.display='none';\nthis.value='⟪015487⟫';\n$('mode').value='recover';\n}else{\n$('rec_confirm').style.display='none';\npostCmd('message_cmd', 'messages.php');this.disabled=true;\n$('mode').value='';\n}\n}\n\" />&nbsp;\n<input type=\"button\" class=\"b_button bc_black\" style=\"width:114px\" value=\"⟪015488⟫\" onclick=\"\nvar del2flag=0;\nforEachMessage(function(){\nif(this.checked)del2flag=1;\nthis.value=this.checked?1:0;\n});\nif(del2flag){\nif($('mode').value!='del2') {\n$('del2_confirm').style.display='inline';\n$('rec_confirm').style.display='none';\nthis.value='⟪015489⟫';\n$('mode').value='del2';\n}else{\n$('del2_confirm').style.display='none';\npostCmd('message_cmd', 'messages.php');this.disabled=true;\n$('mode').value='';\n}\n}\n\" />\n");
    }
    c.emit("<div style=\"display:inline-block;width:160px\">\n<span class=\"yellow b\" id=\"rec_confirm\" style=\"display:none\">⟪015490⟫");
    c.emit($.message_rec_cost);
    c.emit("⟪015492⟫</span>\n<span class=\"yellow b\" id=\"del2_confirm\" style=\"display:none\">⟪015491⟫</span>\n</div>\n");
  } else {
    c.emit("<div style=\"display:inline-block;width:80px\"></div>\n<input type=\"button\" class=\"b_button bc_black\" value=\"⟪015493⟫\" onclick=\"$('mode').value='showdel';postCmd('message_cmd', 'messages.php');this.disabled=true;\" />&nbsp;&nbsp;&nbsp;\n");
    if (R.bool(!R.bool(!R.bool($.messages)))) {
      c.emit("<input type=\"button\" class=\"b_button bc_black\" value=\"⟪011618⟫/⟪015486⟫\" onclick=\"forEachMessage(function(){this.click();});\" />\n<input type=\"button\" class=\"b_button bc_black\" value=\"⟪015494⟫\" onclick=\"$('mode').value='check';postCmd('message_cmd', 'messages.php');this.disabled=true;\" />\n<input type=\"button\" class=\"b_button bc_black\" style=\"width:114px\" value=\"⟪011562⟫\" onclick=\"\nvar delflag=0;\nforEachMessage(function(){\nif(this.checked)delflag=1;\nthis.value=this.checked?1:0;\n});\nif(delflag){\nif($('mode').value!='del') {\n$('del_confirm').style.display='inline';\nthis.value='⟪015489⟫';\n$('mode').value='del';\n}else{\n$('del_confirm').style.display='none';\npostCmd('message_cmd', 'messages.php');this.disabled=true;\n$('mode').value='';\n}\n}\n\" />\n");
    }
    c.emit("<div style=\"display:inline-block;width:80px\"><span class=\"yellow b\" id=\"del_confirm\" style=\"display:none\">⟪015495⟫</span></div>\n");
  }
  c.emit("</div>\n<div class=\"scroll-pane\" style=\"max-width:1210px;max-height:640px;overflow:hidden;vertical-align:top\">\n");
  if (R.bool(!R.bool($.messages))) {
    c.emit("<span class=\"grey b\">⟪015496⟫</span>\n");
  } else {
    $.i = 0;
    if (R.bool(c.f.is_array($.messages))) {
      const _loop1Source = $.messages;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.mi = _loop1Key;
        $.mv = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(R.eq(R.arithmetic($.i, "%", 4), 0))) {
          c.emit("<div class=\"message_line\">\n");
        }
        c.emit("<div class=\"message_ib\">\n<div class=\"message_box\" onclick=\"$('message_sl");
        c.emit($.mi);
        c.emit("').click();if($('message_sl");
        c.emit($.mi);
        c.emit("').checked) {$('sign");
        c.emit($.mi);
        c.emit("').style.display='block';} else {$('sign");
        c.emit($.mi);
        c.emit("').style.display='none';}\">\n<div class=\"message_title_bar\">\n<img id=\"sign");
        c.emit($.mi);
        c.emit("\" class=\"message_sign\" src=\"img/message_sl_sign.png\">\n<input type=\"checkbox\" name=\"sl");
        c.emit($.mi);
        c.emit("\" id=\"message_sl");
        c.emit($.mi);
        c.emit("\" style=\"display:none\" class=\"message_sl\" value=\"0\" onchange=\"this.value=this.checked?1:0;\" />\n<span class=\"message_title\">");
        c.emit(R.at($.mv, "title"));
        c.emit("</span> <div class=\"message_hint\">");
        c.emit(R.at($.mv, "hint"));
        c.emit("</div>\n</div>\n<div class=\"message_cont\"><span>");
        c.emit(R.at($.mv, "content"));
        c.emit("</span></div>\n<hr class=\"message_hr\">\n<div class=\"message_encl\">\n<div class=\"message_encl_hint\">");
        c.emit(R.at($.mv, "encl_hint"));
        c.emit("</div>\n<div style=\"text-align:center\">\n<span>");
        c.emit(R.at($.mv, "encl_disp"));
        c.emit("</span>\n</div>\n</div>\n<hr class=\"message_hr\">\n<div class=\"grey b message_date\">\n");
        if (R.bool((R.lookup($.mv, "del_time_disp") != null))) {
          c.emit("<span>⟪015497⟫: ");
          c.emit(R.at($.mv, "del_time_disp"));
          c.emit("</span>\n");
        } else {
          c.emit("<span>");
          c.emit(R.at($.mv, "time_disp"));
          c.emit("</span>\n");
        }
        c.emit("</div>\n</div>\n</div>\n");
        if (R.bool((R.bool(R.eq(R.arithmetic($.i, "%", 4), 3)) || R.bool(R.eq($.i, (R.num(c.f.count($.messages)) - R.num(1))))))) {
          c.emit("</div>\n");
        }
        R.increment(R.slot($, "i"), 1, true);
      }
    }
  }
  c.emit(" \n</div>\n<!--<img type=\"hidden\" style=\"display:none\" src=\"img/blank.png\" onload=\"jQuery(function() { jQuery('.scroll-pane').jScrollPane(); });\">--> \n</div>\n");
  return 1;
}
