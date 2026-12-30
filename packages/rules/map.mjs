// BUFFALO · map.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "map");
  c.include("./include/common.inc.php", $, false, true);
  $.mapvcoordinate = R.list(["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"]);
  _loop1: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count($.plsinfo)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
    c.tick();
    if (R.bool((R.bool($.hack) || R.bool((R.cmp(c.f.array_search($.i, $.arealist), R.add($.areanum, $.areaadd)) > 0))))) {
      R.child(R.slot($, "plscolor"), $.i).value = "mapspanlime";
    } else if (R.bool((R.cmp(c.f.array_search($.i, $.arealist), $.areanum) <= 0))) {
      R.child(R.slot($, "plscolor"), $.i).value = "mapspanred";
    } else {
      R.child(R.slot($, "plscolor"), $.i).value = "mapspanyellow";
    }
    $.position = R.copy(c.f.explode("-", R.at($.xyinfo, $.i)));
    R.child(R.child(R.slot($, "mpp"), R.at($.position, 0)), R.at($.position, 1)).value = R.copy($.i);
  }
  $.mapcontent = "<TABLE border=\"1\" cellspacing=\"0\" cellpadding=\"0\" align=center background=\"map/neomap.jpg\" style=\"position:relative;background-repeat:no-repeat;background-position:right bottom;\">";
  R.modify(R.slot($, "mapcontent"), ".", "<TR align=\"center\">\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>⟪018968⟫</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>1</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>2</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>3</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>4</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>5</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>6</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>7</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>8</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>9</div></TD>\n\t\t<TD width=\"48\" height=\"48\" class=map align=center><div class=nttx>10</div></TD>\n\t</TR>");
  _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 10) < 0))); R.increment(R.slot($, "i"), 1, true)) {
    c.tick();
    R.modify(R.slot($, "mapcontent"), ".", (R.str((R.str("<tr align=\"center\"><TD class=map align=center><div class=nttx>") + R.str(R.at($.mapvcoordinate, $.i)))) + R.str("</div></TD>")));
    _loop3: for (($.j = 1); R.bool(((R.cmp($.j, 10) <= 0))); R.increment(R.slot($, "j"), 1, true)) {
      c.tick();
      if (R.bool((R.lookup(R.lookup($.mpp, R.at($.mapvcoordinate, $.i), true), $.j) != null))) {
        R.modify(R.slot($, "mapcontent"), ".", (R.str((R.str((R.str((R.str("<td width=\"48\" height=\"48\" class=\"map2\" align=middle><span class=\"") + R.str(R.at($.plscolor, R.at(R.at($.mpp, R.at($.mapvcoordinate, $.i)), $.j))))) + R.str("\">"))) + R.str(R.at($.plsinfo, R.at(R.at($.mpp, R.at($.mapvcoordinate, $.i)), $.j))))) + R.str("</span></td>")));
      } else {
        R.modify(R.slot($, "mapcontent"), ".", "<td width=\"48\" height=\"48\" class=\"map2\" align=middle><IMG src=\"map/blank.gif\" width=\"48\" height=\"48\" border=0></td>");
      }
    }
    R.modify(R.slot($, "mapcontent"), ".", "</tr>");
  }
  R.modify(R.slot($, "mapcontent"), ".", "</table>");
  c.include(c.f.template("map"), $, false, false);
  c.emit("\n");
  return 1;
}
