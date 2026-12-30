// BUFFALO · gamedata/templates/1_gambling.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool($.cuser) && R.bool(($.credits2 != null))))) {
    c.emit("⟪013137⟫<span id=\"credits2\" class=\"yellow\">");
    c.emit($.credits2);
    c.emit("</span>⟪025703⟫\n⟪013141⟫<span class=\"yellow\">⟪008732⟫</span>⟪013138⟫<span class=\"yellow\">⟪013139⟫</span>⟪000650⟫<span class=\"yellow\">⟪013140⟫</span>⟪025703⟫\n⟪013142⟫\n<select name=\"bet\">\n<option value=\"none\">⟪013143⟫\n");
    if (R.bool(c.f.is_array($.alivedata))) {
      const _loop1Source = $.alivedata;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.alive = R.copy(_loop1Source[_loop1Key]);
        c.emit("<option value=\"");
        c.emit(R.at($.alive, "pid"));
        c.emit("\">");
        c.emit(R.at($.alive, "name"));
      }
    }
    c.emit("</select>\n<br>\n");
  }
  if (R.bool((R.bool($.cuser) && R.bool(($.credits2 != null))))) {
    c.emit("⟪013145⟫\n<span id=\"gbshop_box\">\n<select id=\"gbid\" name=\"gbid\" style=\"width:100px\" onchange=\"$('command').value='gbid';postCmd('gamecmd','command.php');this.disabled=true;\">\n<option  value=\"main\">⟪013144⟫</option>\n");
    if (R.bool(c.f.is_array($.gshoplist))) {
      const _loop2Source = $.gshoplist;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.gshopid = _loop2Key;
        $.gshopname = R.copy(_loop2Source[_loop2Key]);
        c.emit("<optgroup label=\"");
        c.emit($.gshopname);
        c.emit("\">\n");
        if (R.bool(c.f.is_array(c.f.shoplist($.gshopid, 1)))) {
          const _loop3Source = c.f.shoplist($.gshopid, 1);
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.idata = R.copy(_loop3Source[_loop3Key]);
            $.price = R.copy(c.f.ceil(R.arithmetic(R.at($.idata, "price"), "/", $.credits2_values)));
            if (R.bool((R.bool((R.lookup($.idata, "sid") != null)) && R.bool((R.cmp($.price, (R.num($.credits2) * R.num($.credits2_values))) <= 0))))) {
              c.emit("<option value=\"");
              c.emit(R.at($.idata, "sid"));
              c.emit("\">");
              c.emit(R.at($.idata, "item"));
              c.emit("/");
              c.emit(R.at($.idata, "itmk"));
              c.emit("/");
              c.emit(R.at($.idata, "itme"));
              c.emit("/");
              c.emit(R.at($.idata, "itms"));
              if (R.bool(R.at($.idata, "itmsk_words"))) {
                c.emit("/");
                c.emit(R.at($.idata, "itmsk_words"));
              }
              c.emit(" ⟪013146⟫:");
              c.emit($.price);
              c.emit(",⟪013147⟫:");
              c.emit(R.at($.idata, "num"));
              c.emit("】</option>\n");
            }
          }
        }
      }
    }
    c.emit("</select>\n</span>\n ⟪000066⟫<input type=\"text\" name=\"gbinum\" value=\"1\" size=\"4\" maxlength=\"6\">\n<input type=\"button\" value=\"⟪013148⟫\" onClick=\"$('gbmode').value='gsponsor';postCmd('alive','alive.php');\">\n<br>\n");
  }
  if (R.bool($.gbnum)) {
    c.emit("⟪013149⟫");
    c.emit($.gbpool);
    c.emit("⟪013150⟫");
    c.emit($.nowodds);
    c.emit("⟪025703⟫\n");
  } else {
    c.emit("⟪013151⟫\n");
  }
  if (R.bool((R.bool($.cuser) && R.bool(($.credits2 != null))))) {
    c.emit("⟪013152⟫<input type=\"text\" name=\"wager\" value=\"1\" size=\"4\" maxlength=\"6\">\n<input type=\"button\" \n");
    if (R.bool(R.eq($.gbact, 1))) {
      c.emit("value=\"⟪013153⟫\"\n");
    } else {
      c.emit("value=\"⟪013139⟫\"\n");
    }
    c.emit(" onClick=\"$('gbmode').value='gamble';postCmd('alive','alive.php');\">\n<br>\n");
  }
  c.emit("<span class=\"yellow\" id=\"gbinfo\">\n");
  c.emit($.gbinfo);
  c.emit("</span>");
  return 1;
}
