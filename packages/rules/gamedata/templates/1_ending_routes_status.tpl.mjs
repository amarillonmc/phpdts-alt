// BUFFALO · gamedata/templates/1_ending_routes_status.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "dissociation_deadline")))) && R.bool(R.eq($.pgroup, 3))))) {
      $.projection_seconds = R.copy(c.f.max(0, (R.num(R.at($.clbpara, "dissociation_deadline")) - R.num($.now))));
      c.emit("<div class=\"yellow\">⟪012470⟫ <span id=\"projection-clock\" data-remaining=\"");
      c.emit($.projection_seconds);
      c.emit("\">");
      c.emit($.projection_seconds);
      c.emit("</span> ⟪000091⟫\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ex_lock"))))) {
        c.emit(" · ⟪012471⟫ＥＸ⟪012472⟫\n");
      }
      c.emit("</div>\n");
    }
    if (R.bool(R.eq($.horizon, 2))) {
      c.emit("<style>body{background-color:#1c1017}.nv-panel,.game-table{border-color:#914855}.yellow{color:#ffc9b5}</style>\n");
    }
    $.route_status = R.copy(c.f.severe_visible_status($.pdata));
    if (R.bool($.route_status)) {
      c.emit("<div class=\"yellow\">⟪012473⟫\n");
      c.emit(c.f.implode(" ／ ", $.route_status));
      c.emit("</div>\n");
    }
  }
  return 1;
}
