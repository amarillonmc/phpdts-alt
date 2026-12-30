// BUFFALO · rank.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.declare("schname", function rule_schname(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["schname"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.schrst = R.record();
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.schname) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.schobj = R.copy($.db.fetch_array($.result));
        $.result2 = R.copy($.db.query(("SELECT COUNT FROM " + R.str($.gtablepre) + "users WHERE ")));
      }
      return null;
    } finally { R.release($); }
  });
  c.f.define("CURSCRIPT", "rank");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/game.func.php", $, false, true);
  $.result = R.copy($.db.query(("SELECT COUNT(*) FROM " + R.str($.gtablepre) + "users")));
  $.count = R.copy($.db.result($.result, 0));
  if (R.bool((R.cmp($.ranklimit, 1) < 0))) {
    $.ranklimit = 1;
  }
  if (R.bool((R.bool(!R.bool(($.checkmode != null))) || R.bool(R.eq($.checkmode, "credits"))))) {
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE validgames>0 ORDER BY credits DESC, credits2 DESC, wingames DESC, uid ASC LIMIT " + R.str($.ranklimit))));
  } else if (R.bool(R.eq($.checkmode, "credits2"))) {
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE validgames>0 ORDER BY credits2 DESC, credits DESC, wingames DESC, uid ASC LIMIT " + R.str($.ranklimit))));
  } else if (R.bool(R.eq($.checkmode, "winrate"))) {
    $.mingames = R.copy((R.bool((R.cmp($.winratemingames, 1) >= 0)) ? $.winratemingames : 1));
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE validgames>='" + R.str($.mingames) + "' ORDER BY (wingames/validgames) DESC, credits DESC, credits2 DESC, uid ASC LIMIT " + R.str($.ranklimit))));
  }
  $.rankdata = R.record();
  $.n = 1;
  _loop1: while (R.bool(($.data = R.copy($.db.fetch_array($.result))))) {
    c.tick();
    R.child(R.slot($, "data"), "img").value = R.copy((R.bool(R.eq(R.at($.data, "gender"), "m")) ? (R.str((R.str("m_") + R.str(R.at($.data, "icon")))) + R.str(".gif")) : (R.str((R.str("f_") + R.str(R.at($.data, "icon")))) + R.str(".gif"))));
    R.child(R.slot($, "data"), "number").value = R.copy($.n);
    R.child(R.slot($, "data"), "winrate").value = R.copy((R.bool(R.at($.data, "wingames")) ? (R.str(c.f.round((R.num(R.arithmetic(R.at($.data, "wingames"), "/", R.at($.data, "validgames"))) * R.num(100)))) + R.str("%")) : "0%"));
    R.child(R.slot($, "data"), "nickinfo").value = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.data, "nick")))) ? c.f.titles_get_desc(R.at($.data, "nick")) : c.f.titles_get_desc(0)));
    R.child(R.slot($, "rankdata")).value = R.copy($.data);
    R.increment(R.slot($, "n"), 1, true);
  }
  if (R.bool((R.bool(($.schname != null)) && R.bool(!R.bool(!R.bool($.schname)))))) {
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.schname) + "'")));
    if (R.bool(!R.bool($.db.num_rows($.result)))) {

    }
  }
  if (R.bool(($.checkmode != null))) {
    c.include(c.f.template("rankinfo"), $, false, false);
    R.child(R.child(R.slot($, "showdata"), "innerHTML"), "rank").value = R.copy(c.f.ob_get_contents());
    c.f.ob_clean();
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "showdata"), "innerHTML"), "error").value = R.copy($.error);
    }
    $.jgamedata = R.copy(c.f.compatible_json_encode($.showdata));
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else {
    c.include(c.f.template("rank"), $, false, false);
  }
  return 1;
}
