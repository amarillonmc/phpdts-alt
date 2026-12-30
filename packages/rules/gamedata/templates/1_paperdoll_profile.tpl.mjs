// BUFFALO · gamedata/templates/1_paperdoll_profile.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"paperdoll-stage paperdoll-");
  c.emit($.pd_mode);
  c.emit("\">\n<canvas width=\"");
  c.emit($.pd_width);
  c.emit("\" height=\"");
  c.emit($.pd_height);
  c.emit("\" data-pd-state=\"");
  c.emit($.pd_state_json);
  c.emit("\" data-pd-fill=\"");
  c.emit($.pd_fill);
  c.emit("\" data-pd-hp=\"");
  c.emit($.pd_hp);
  c.emit("\" data-pd-sp=\"");
  c.emit($.pd_sp);
  c.emit("\" data-pd-height=\"");
  c.emit($.pd_draw_height);
  c.emit("\" role=\"img\" aria-label=\"\n");
  if (R.bool($.pd_fill)) {
    c.emit("⟪016538⟫\n");
  } else {
    c.emit("⟪016539⟫\n");
  }
  c.emit("\"></canvas>\n");
  if (R.bool(c.f.is_array(R.dict(["h", "⟦i02207⟧", "b", "⟪016540⟫", "a", "⟦i02208⟧", "f", "⟦i02209⟧"])))) {
    const _loop1Source = R.dict(["h", "⟦i02207⟧", "b", "⟪016540⟫", "a", "⟦i02208⟧", "f", "⟦i02209⟧"]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.pd_wound = _loop1Key;
      $.pd_wound_name = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(!R.eq(c.f.strpos($.inf, $.pd_wound), false, true))) {
        if (R.bool((R.bool(R.eq(c.constant("CURSCRIPT"), "game")) && R.bool(R.eq($.mode, "command"))))) {
          c.emit("<button type=\"button\" class=\"paperdoll-wound paperdoll-wound-");
          c.emit($.pd_wound);
          c.emit("\" title=\"⟪000600⟫");
          c.emit($.inf_sp);
          c.emit("⟪016541⟫");
          c.emit($.pd_wound_name);
          c.emit("⟪016542⟫\" aria-label=\"⟪016543⟫");
          c.emit($.pd_wound_name);
          c.emit("⟪016542⟫\" onclick=\"$('mode').value='special';$('command').value='inf");
          c.emit($.pd_wound);
          c.emit("';postCmd('gamecmd','command.php');return false;\"><img src=\"img/hurt.gif\" alt=\"\"></button>\n");
        } else {
          c.emit("<span class=\"paperdoll-wound paperdoll-wound-");
          c.emit($.pd_wound);
          c.emit("\"><img src=\"img/hurt.gif\" alt=\"");
          c.emit($.pd_wound_name);
          c.emit("⟪011589⟫\"></span>\n");
        }
      }
    }
  }
  c.emit("</div>\n");
  return 1;
}
