// BUFFALO · gamedata/templates/1_vn_creation_item.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.vitem_name = R.copy(c.f.vncreation_html(R.at($.vitem, "name")));
  $.vitem_e = R.copy(c.f.vncreation_html(R.at($.vitem, "e")));
  $.vitem_s = R.copy(c.f.vncreation_html(R.at($.vitem, "s")));
  $.vsk_display = R.copy(c.f.vncreation_sk_display(R.at($.vitem, "sk"), $.vcfg));
  c.emit("<td class=\"b3\">\n<input type=\"text\" name=\"");
  c.emit($.vprefix);
  c.emit("[name]\" id=\"vn_name_");
  c.emit($.vsk_id);
  c.emit("\" list=\"vsnamelist\" maxlength=\"30\" \n");
  if (R.bool(!R.bool(!R.bool($.vitem_req)))) {
    c.emit("required placeholder=\"⟪017491⟫\"\n");
  } else {
    c.emit("placeholder=\"⟪017492⟫\"\n");
  }
  c.emit(" value=\"");
  c.emit($.vitem_name);
  c.emit("\" oninput=\"vnUpdateQuote();\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</td>\n<td class=\"b3\">\n<select name=\"");
  c.emit($.vprefix);
  c.emit("[k]\" aria-label=\"⟪013938⟫\">\n");
  if (R.bool(c.f.is_array(R.at($.vcfg, "kinds")))) {
    const _loop1Source = R.at($.vcfg, "kinds");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.vk = _loop1Key;
      $.vlabel = R.copy(_loop1Source[_loop1Key]);
      c.emit("<option value=\"");
      c.emit($.vk);
      c.emit("\" \n");
      if (R.bool(R.eq(R.at($.vitem, "k"), $.vk, true))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit($.vlabel);
      c.emit("</option>\n");
    }
  }
  c.emit("</select>\n</td>\n<td class=\"b3\">\n<input type=\"number\" name=\"");
  c.emit($.vprefix);
  c.emit("[e]\" id=\"vn_e_");
  c.emit($.vsk_id);
  c.emit("\" style=\"width:65px\" min=\"1\" max=\"16777214\" value=\"");
  c.emit($.vitem_e);
  c.emit("\" oninput=\"if(value>16777214)value=16777214;if(value<1&&value!=='')value=1;vnUpdateQuote();\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</td>\n<td class=\"b3\">\n<span tooltip2=\"⟪017493⟫0⟪017494⟫∞”\">\n<input type=\"number\" name=\"");
  c.emit($.vprefix);
  c.emit("[s]\" id=\"vn_s_");
  c.emit($.vsk_id);
  c.emit("\" style=\"width:60px\" min=\"0\" max=\"65535\" value=\"");
  c.emit($.vitem_s);
  c.emit("\" oninput=\"if(value>65535)value=65535;if(value<0&&value!=='')value=0;vnUpdateQuote();\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</span>\n</td>\n<td class=\"b3\" style=\"min-width: 190px;\">\n<div id=\"tmpsk_");
  c.emit($.vsk_id);
  c.emit("\">");
  c.emit($.vsk_display);
  c.emit("</div>\n<div id=\"vrsk_inputs_");
  c.emit($.vsk_id);
  c.emit("\">\n");
  if (R.bool(c.f.is_array(R.at($.vitem, "sk")))) {
    const _loop2Source = R.at($.vitem, "sk");
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.vsk = R.copy(_loop2Source[_loop2Key]);
      if (R.bool((R.lookup(R.lookup($.vcfg, "attributes", true), $.vsk) != null))) {
        $.vsk_val = R.copy(c.f.vncreation_html($.vsk));
        $.vsk_lbl = R.copy(c.f.vncreation_html(R.at(R.at($.vcfg, "attributes"), $.vsk)));
        c.emit("<input type=\"hidden\" name=\"");
        c.emit($.vprefix);
        c.emit("[sk][]\" value=\"");
        c.emit($.vsk_val);
        c.emit("\" data-label=\"");
        c.emit($.vsk_lbl);
        c.emit("\">\n");
      }
    }
  }
  c.emit("</div>\n</td>\n<td class=\"b3\">\n<span tooltip2=\"⟪017495⟫\"><input type=\"button\" value=\"-\" onclick=\"vnChangeSk('");
  c.emit($.vsk_id);
  c.emit("', '");
  c.emit($.vprefix);
  c.emit("', -1);\"></span>\n<select id=\"evrsk_");
  c.emit($.vsk_id);
  c.emit("\" aria-label=\"⟪017496⟫\">\n");
  if (R.bool(c.f.is_array(R.at($.vcfg, "attributes")))) {
    const _loop3Source = R.at($.vcfg, "attributes");
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.vsk = _loop3Key;
      $.vlabel = R.copy(_loop3Source[_loop3Key]);
      c.emit("<option value=\"");
      c.emit($.vsk);
      c.emit("\">");
      c.emit($.vlabel);
      c.emit("</option>\n");
    }
  }
  c.emit("</select>\n<span tooltip2=\"⟪017497⟫\"><input type=\"button\" value=\"+\" onclick=\"vnChangeSk('");
  c.emit($.vsk_id);
  c.emit("', '");
  c.emit($.vprefix);
  c.emit("', 1);\"></span>\n</td>\n");
  return 1;
}
