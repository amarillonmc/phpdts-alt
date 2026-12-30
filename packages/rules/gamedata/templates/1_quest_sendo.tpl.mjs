// BUFFALO · gamedata/templates/1_quest_sendo.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<div class=\"yellow b\">⟪016565⟫</div>\n");
  $.sendo_flavour_idx = R.copy((R.bool((R.lookup($.sendo_world, "cycle") != null)) ? R.arithmetic(R.int(R.at($.sendo_world, "cycle")), "%", 4) : 0));
  c.emit("<p class=\"grey\" style=\"margin:4px 0 6px;\">\n");
  if (R.bool(R.eq($.sendo_flavour_idx, 0, true))) {
    c.emit("⟪016566⟫Blasty ⟪016567⟫Dante ⟪016568⟫\n");
  } else if (R.bool(R.eq($.sendo_flavour_idx, 1, true))) {
    c.emit("Akane ⟪016569⟫Sandy ⟪016570⟫\n");
  } else if (R.bool(R.eq($.sendo_flavour_idx, 2, true))) {
    c.emit("Albert ⟪016571⟫Holly ⟪016572⟫Kiko ⟪016573⟫\n");
  } else {
    c.emit("⟪016574⟫\n");
  }
  c.emit("</p>\n<p>⟪016575⟫</p>\n");
  if (R.bool(c.f.is_array($.sendo_view))) {
    const _loop1Source = $.sendo_view;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.qid = _loop1Key;
      $.task = R.copy(_loop1Source[_loop1Key]);
      c.emit("<p><span class=\"yellow\">");
      c.emit(R.at($.task, "title"));
      c.emit("</span>：");
      c.emit(R.at($.task, "desc"));
      c.emit("<br>\n");
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.sendo_state, "gentle", true), $.qid))))) {
        c.emit("<span class=\"lime\">⟪016576⟫</span>\n");
      } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.sendo_state, "done", true), $.qid))))) {
        c.emit("<span class=\"yellow\">⟪016577⟫</span>\n");
      } else {
        c.emit("⟪011241⟫\n");
      }
      if (R.bool(!R.bool(R.lookup(R.lookup($.sendo_state, "gentle", true), $.qid)))) {
        c.emit("<input type=\"button\" value=\"⟪016578⟫\" onclick=\"$('command').value='sendo_reset_");
        c.emit($.qid);
        c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
      }
      c.emit("</p>\n");
    }
  }
  $.sendo_places = R.copy(R.at($.sendo_world, "points"));
  c.emit("<p>⟪016579⟫ ");
  c.emit(R.at($.plsinfo, R.at($.sendo_places, "0")));
  c.emit("／⟪016580⟫ ");
  c.emit(R.at($.plsinfo, R.at($.sendo_places, "1")));
  c.emit("／⟪005469⟫ ");
  c.emit(R.at($.plsinfo, R.at($.sendo_places, "2")));
  c.emit("／⟪016581⟫ ");
  c.emit(R.at($.plsinfo, R.at($.sendo_places, "3")));
  c.emit("／⟪000173⟫ ");
  c.emit(R.at($.plsinfo, R.at($.sendo_places, "4")));
  c.emit("⟪025703⟫<br>⟪016582⟫");
  c.emit(R.at($.plsinfo, R.at($.sendo_world, "bye")));
  c.emit("⟪016583⟫</p>\n<input type=\"button\" value=\"⟪016584⟫\" onclick=\"$('command').value='sendo_tool_rope';postCmd('gamecmd','command.php');\">\n<input type=\"button\" value=\"⟪016585⟫\" onclick=\"$('command').value='sendo_tool_glasses';postCmd('gamecmd','command.php');\">\n<input type=\"button\" value=\"⟪016586⟫\" onclick=\"$('command').value='sendo_tool_lantern';postCmd('gamecmd','command.php');\">\n<input type=\"button\" value=\"⟪016587⟫ Holly ⟪016588⟫\" onclick=\"$('command').value='sendo_bait';postCmd('gamecmd','command.php');\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.sendo_state, "lantern_route"))))) {
    c.emit("<p>⟪016589⟫\n");
    if (R.bool(c.f.is_array(R.at($.sendo_state, "lantern_route")))) {
      const _loop2Source = R.at($.sendo_state, "lantern_route");
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.point = R.copy(_loop2Source[_loop2Key]);
        c.emit(R.at($.plsinfo, $.point));
        c.emit(" → \n");
      }
    }
    c.emit("⟪016590⟫ ");
    c.emit(R.at($.sendo_state, "lantern_step"));
    c.emit(" ⟪016591⟫</p>\n");
  }
  c.emit("<p><input type=\"button\" value=\"⟪016592⟫\" onclick=\"$('command').value='sendo_batteries';postCmd('gamecmd','command.php');\"></p>\n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.sendo_state, "batteries")))) && R.bool(!R.bool(R.lookup(R.lookup($.sendo_state, "gentle", true), "QD6")))))) {
    c.emit("<p>⟪016593⟫</p>\n");
    if (R.bool(c.f.is_array(R.list([1, 2, 3, 4, 5, 6])))) {
      const _loop3Source = R.list([1, 2, 3, 4, 5, 6]);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.slot = R.copy(_loop3Source[_loop3Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pdata, (R.str("itms") + R.str($.slot)))))) && R.bool(c.f.preg_match("/^[WDA]/", R.at($.pdata, (R.str("itmk") + R.str($.slot)))))))) {
          c.emit("<input type=\"button\" value=\"⟪016594⟫ ");
          c.emit(R.at($.pdata, (R.str("itm") + R.str($.slot))));
          c.emit("\" onclick=\"$('command').value='sendo_donate_");
          c.emit($.slot);
          c.emit("';postCmd('gamecmd','command.php');\">\n");
        }
      }
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.sendo_state, "donate_confirm"))))) {
      c.emit("<p>⟪016595⟫");
      c.emit(R.at(R.at(R.at($.sendo_state, "donate_confirm"), "item"), "0"));
      c.emit("⟪016596⟫</p><input type=\"button\" value=\"⟪016597⟫\" onclick=\"$('command').value='sendo_donate_confirm';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
    }
  }
  c.emit("<p><input type=\"button\" value=\"⟪016598⟫\" onclick=\"$('command').value='sendo_ticket';postCmd('gamecmd','command.php');this.disabled=true;\">\n<input type=\"button\" value=\"⟪016599⟫\" onclick=\"$('command').value='menu';postCmd('gamecmd','command.php');\"></p>\n");
  return 1;
}
