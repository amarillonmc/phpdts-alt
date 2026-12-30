// BUFFALO · gamedata/templates/1_fish_basket.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/fishing.func.php")), $, true, false);
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"choose_fish\">\n<div class=\"subtitle\">⟪013080⟫</div>\n<div class=\"fish-basket-content\">\n⟪013081⟫<br>\n");
  if (R.bool(c.f.is_array(R.at(R.at($.clbpara, "fish_basket"), "items")))) {
    const _loop1Source = R.at(R.at($.clbpara, "fish_basket"), "items");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.index = _loop1Key;
      $.item = R.copy(_loop1Source[_loop1Key]);
      $.fb_line = R.copy(c.f.fish_basket_format_entry($.item, $.horizon));
      c.emit("<label style=\"cursor:pointer;\">\n<input type=\"radio\" name=\"choose\" value=\"");
      c.emit($.index);
      c.emit("\"\n");
      if (R.bool(R.eq($.index, 0))) {
        c.emit(" checked\n");
      }
      c.emit(">\n");
      c.emit($.fb_line);
      c.emit("</label><br>\n");
    }
  }
  c.emit("<br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013082⟫\" onclick=\"if(document.querySelector('input[name=choose]:checked')) { $('command').value='choose_fish';postCmd('gamecmd','command.php');this.disabled=true; } else { alert('⟪013083⟫'); }\">\n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fish_basket", true), "cookable_portions")))) && R.bool((R.cmp(R.at(R.at($.clbpara, "fish_basket"), "cookable_portions"), 2) >= 0))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013084⟫\" onclick=\"$('command').value='grill_fish';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "fish_basket", true), "can_stall_soup"))))) {
    c.emit("<br><br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013085⟫\" onclick=\"$('command').value='soup_fish';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪000046⟫\" onclick=\"$('command').value='close_fish_basket';$('mode').value='command';postCmd('gamecmd','command.php');this.disabled=true;\">\n</div>");
  return 1;
}
