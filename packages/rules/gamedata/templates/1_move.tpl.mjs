// BUFFALO · gamedata/templates/1_move.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<option value=\"main\">⟪013238⟫</option>\n<optgroup label=\"⟪015904⟫\">\n<!--⟪015905⟫-->\n");
  if (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null))))) {
    if (R.bool(c.f.is_array(R.at($.hplsinfo, $.pgroup)))) {
      const _loop1Source = R.at($.hplsinfo, $.pgroup);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = _loop1Key;
        $.value = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(R.eq($.pls, $.key))) {
          c.emit("<optgroup label=\"■ ⟪015906⟫ ■\">\n");
        } else {
          c.emit("<option value=\"");
          c.emit($.key);
          c.emit("\">");
          c.emit($.value);
          c.emit("(");
          c.emit(R.at($.xyinfo, "hidden"));
          c.emit(")</option>\n");
        }
      }
    }
    c.emit("<!--⟪015907⟫-->\n");
  } else {
    c.emit(" \n");
    if (R.bool(c.f.is_array($.plsinfo))) {
      const _loop2Source = $.plsinfo;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = _loop2Key;
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool((R.cmp(c.f.array_search($.key, $.arealist), $.areanum) > 0)) || R.bool($.hack)))) {
          if (R.bool(R.eq($.pls, $.key))) {
            c.emit("<optgroup label=\"■ ⟪015906⟫ ■\">\n");
          } else {
            c.emit("<option value=\"");
            c.emit($.key);
            c.emit("\">");
            c.emit($.value);
            c.emit("(");
            c.emit(R.at($.xyinfo, $.key));
            c.emit(")</option>\n");
          }
        }
      }
    }
  }
  return 1;
}
