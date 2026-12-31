import {submittedOptions,ingredientField,ingredientOption} from "../../../engine/recipes.mjs"
// BUFFALO · gamedata/templates/1_vn_postitem.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<div class=\"subtitle\">⟪013176⟫</div>\n<center>\n<form method=\"post\" name=\"vn_postitem\" onsubmit=\"return false;\">\n<input type=\"hidden\" name=\"vnmode\" id=\"vnmode\" value=\"none\">\n    <span class=\"grey\"><div id=\"vmixtips\">");
  c.emit($.vnmix_top_tips);
  c.emit("</div></span>\n    <span class=\"yellow\"><div id=\"vmixc2\">⟪017427⟫");
  c.emit(R.at($.udata, "credits2"));
  c.emit("</div></span>\n<table>\n        <tr>\n            <td class=\"b1\" height=20px><span>⟪011745⟫</span></td>\n            <td class=\"b1\"><span>⟪011746⟫</span></td>\n            <td class=\"b1\"><span>⟪011747⟫</span></td>\n            <td class=\"b1\"><span>⟪011748⟫</span></td>\n            <td class=\"b1\"><span>⟪011749⟫</span></td>\n        </tr>\n        <tr>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vsname0\" list=\"vsnamelist\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "stf0"))))) {
    c.emit(ingredientField(c,$.carr.stf0));
  }
  c.emit("\" maxlength=\"256\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vsname1\" list=\"vsnamelist\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "stf1"))))) {
    c.emit(ingredientField(c,$.carr.stf1));
  }
  c.emit("\" maxlength=\"256\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vsname2\" list=\"vsnamelist\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "stf2"))))) {
    c.emit(ingredientField(c,$.carr.stf2));
  }
  c.emit("\" maxlength=\"256\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vsname3\" list=\"vsnamelist\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "stf3"))))) {
    c.emit(ingredientField(c,$.carr.stf3));
  }
  c.emit("\" maxlength=\"256\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vsname4\" list=\"vsnamelist\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "stf4"))))) {
    c.emit(ingredientField(c,$.carr.stf4));
  }
  c.emit("\" maxlength=\"256\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n        </tr>\n    </table>\n    <br>\n    <table>\n        <tr>\n            <td class=\"b1\" width=20px></td>\n            <td class=\"b1\"><span>⟪017498⟫</span></td>\n            <td class=\"b1\"><span>⟪011750⟫</span></td>\n            <td class=\"b1\"><span>⟪014118⟫</span></td>\n            <td class=\"b1\"><span>⟪017479⟫</span></td>\n            <td class=\"b1\"><span>⟪017480⟫</span></td>\n            <td class=\"b1\"><span>⟪011751⟫</span></td>\n            <td class=\"b1\"><span>⟪017482⟫</span></td>\n        </tr>\n        <tr>\n            <td class=\"b3\" width=20px>↪</td>\n            <td class=\"b3\">\n                <select name=\"vrck\">\n                    \n");
  $.tmpck = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.carr, "class")))) ? R.at($.carr, "class") : "item"));
  if (R.bool(c.f.is_array($.vrclassinfo))) {
    const _loop1Source = $.vrclassinfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.ck = _loop1Key;
      $.vcarr = R.copy(_loop1Source[_loop1Key]);
      c.emit("<option value=\"");
      c.emit($.ck);
      c.emit("\" \n");
      if (R.bool(R.eq($.ck, R.at($.carr, "class"), true))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit(R.at($.vcarr, "0"));
      c.emit("                    \n");
    }
  }
  c.emit("                </select>\n            </td>\n            <td class=\"b3\">\n                <input type=\"text\" name=\"vrname\" placeholder=\"⟦i02695⟧\" value=\"\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "itm"))))) {
    if($.self_edit_flag)c.emit(c.f.htmlspecialchars($.carr.itm,3));
  } else {
    c.emit("⟪017491⟫\n");
  }
  c.emit("\" maxlength=\"30\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <select name=\"vrk\">\n                    \n");
  $.tmpk = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.carr, "itmk")))) ? R.at($.carr, "itmk") : "Y"));
  if (R.bool(c.f.is_array($.temp_vn_iteminfo))) {
    const _loop2Source = $.temp_vn_iteminfo;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.k = _loop2Key;
      $.info = R.copy(_loop2Source[_loop2Key]);
      c.emit("<option value=\"");
      c.emit($.k);
      c.emit("\" \n");
      if (R.bool(R.eq($.k, R.at($.carr, "itmk"), true))) {
        c.emit("selected\n");
      }
      c.emit(">");
      c.emit($.info);
      c.emit("                    \n");
    }
  }
  c.emit("                </select>\n            </td>\n            <td class=\"b3\">\t\n                <input type=\"number\" name=\"vre\" style=\"width:45px\" value=\"");
  c.emit(R.at($.carr, "itme"));
  c.emit("\" min=\"1\" max=\"16777214\" oninput=\"if(value>16777214)value=16777214;if(value<1)value=1\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n            </td>\n            <td class=\"b3\">\n                <span tooltip2=\"⟪017493⟫0⟪017494⟫∞”\">\n                <input type=\"number\" name=\"vrs\" style=\"width:45px\" value=\"");
  c.emit(R.at($.carr, "itms"));
  c.emit("\" min=\"0\" max=\"65535\" oninput=\"if(value>65535)value=65535;if(value<0)value=0\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n                </span>\n            </td>\n            <td class=\"b3\" style=\"min-width: 200px;\">\n                <div id=\"tmpsk\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "itmsk_desc"))))) {
    c.emit(R.at($.carr, "itmsk_desc"));
  }
  c.emit("</div>\n                <input type=\"hidden\" id=\"vrsk\" name=\"vrsk\" value=\"");
  c.emit(R.at($.carr, "itmsk"));
  c.emit("\">\n            </td>\n            <td class=\"b3\">\n                <span tooltip2=\"⟪017495⟫\"><input type=\"button\" value=\"-\" onclick=\"changeVrskResult(-1);\"></span> \n                <select id=\"evrsk\" name=\"evrsk\">\n                    \n");
  $.tmpk = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.carr, "itmk")))) ? R.at($.carr, "itmk") : "Y"));
  if (R.bool(c.f.is_array($.temp_vn_itemspkinfo))) {
    const _loop3Source = $.temp_vn_itemspkinfo;
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.sk = _loop3Key;
      $.info = R.copy(_loop3Source[_loop3Key]);
      c.emit("<option value=\"");
      c.emit($.sk);
      c.emit("\">");
      c.emit($.info);
      c.emit("</option>\n                    \n");
    }
  }
  c.emit("                </select>\n                <span tooltip2=\"⟪017497⟫\"><input type=\"button\" value=\"+\" onclick=\"changeVrskResult();\"></span>\n            </td>\n        </tr>\n</table>\n    \n");
  if (R.bool($.vnmix_name_assoc)) {
    c.emit("    <datalist id=\"vsnamelist\">\n        \n");
    if (R.bool(c.f.is_array($.temp_item_namelist))) {
      const _loop4Source = $.temp_item_namelist;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.in = R.copy(_loop4Source[_loop4Key]);
        c.emit("            <option value=\"");
        c.emit(ingredientOption(c,$.in));
        c.emit("\">\n        \n");
      }
    }
    c.emit(submittedOptions(c));
    c.emit("    </datalist>\n    \n");
  }
  c.emit("    <br>\n    <div id=\"vmixlog\">");
  c.emit($.vmixlog);
  c.emit("</div>\n    <div id=\"vmixprint\"></div>\n    \n");
  if (R.bool(($.self_edit_flag != null))) {
    c.emit("        \n");
    $.ep = (R.str("ep+") + R.str($.editid));
    $.dp = (R.str("dp+") + R.str($.editid));
    $.c1 = (R.str((R.str("cs+") + R.str($.editid))) + R.str("+1"));
    $.c2 = (R.str((R.str("cs+") + R.str($.editid))) + R.str("+2"));
    c.emit("            \n");
    if (R.bool((R.bool((R.cmp(R.at($.udata, "groupid"), $.vnmix_editor_group) >= 0)) || R.bool(R.eq(R.at($.udata, "username"), $.gamefounder))))) {
      c.emit("                <input type=\"radio\" id=\"c1\" name=\"exmode\" value=\"");
      c.emit($.c1);
      c.emit("\" style=\"margin-left: 10px;\"><a onclick=\"$('c1').click();\" href=\"javascript:void(0);\">⟪017499⟫</a>\n                <input type=\"radio\" id=\"c2\" name=\"exmode\"value=\"");
      c.emit($.c2);
      c.emit("\" style=\"margin-left: 10px;\"><a onclick=\"$('c2').click();\" href=\"javascript:void(0);\">⟪017500⟫</a>\n            \n");
    }
    c.emit("            <input type=\"radio\" id=\"ep\" name=\"exmode\" value=\"");
    c.emit($.ep);
    c.emit("\" style=\"margin-left: 10px;\" checked><a onclick=\"$('ep').click();\" href=\"javascript:void(0);\">⟪011561⟫</a>\n            <input type=\"radio\" id=\"dp\" name=\"exmode\" value=\"");
    c.emit($.dp);
    c.emit("\" style=\"margin-left: 10px;\"><a onclick=\"$('dp').click();\" href=\"javascript:void(0);\"><span class=\"red\">⟪017501⟫</span></a>\n        <br>\n    \n");
  }
  c.emit("    <br>\n    <input type=\"button\" value=\"⟪011508⟫\" data-publish>\n    <a href=\"vnworld.php\"><input type=\"button\" value=\"⟪000046⟫\"></a>\n    <br>\n</form> \n<script>\nfunction changeVrskResult(mode=0)\n{\n    var sk = $('vrsk').value;\n    var tsk = sk ? $('tmpsk').innerHTML : '';\n    var key = $('evrsk').selectedIndex;\n    var arr = $('evrsk').options;\n    if(!mode && sk.length>=7)\n    {\n        window.alert(\"⟪017487⟫7⟪017488⟫\");\n        return;\n    }\n    if(key || mode<0)\n    {\n        var skarr = sk.length>0 ? sk.split('') : [];\n        var tarr = tsk.length>0 ? tsk.split('+') : [];\n        if(!mode)\n        {\n            skarr.push(arr[key].value);\n            tarr.push(arr[key].text);\n        }\n        else\n        {\n            skarr.pop(); tarr.pop();\n        }\n        $('vrsk').value = skarr.join('');\n        $('tmpsk').innerHTML = tarr.join('+');\n    }\n}\n</script>\n</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
