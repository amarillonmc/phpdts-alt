// BUFFALO · news.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "news");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/game.func.php", $, true, true);
  $.last_newsinfo = R.copy(c.f.nparse_news(0, 50));
  if (R.bool(!R.bool(($.newsmode != null)))) {
    $.newsmode = "";
  }
  if (R.bool((R.bool(($.sendmode != null)) && R.bool(R.eq($.sendmode, "news"))))) {
    $.newsinfo = R.copy(c.f.nparse_news(0, $.newslimit));
    c.f.ob_clean();
    $.jgamedata = R.copy($.newsinfo);
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else if (R.bool(R.eq($.newsmode, "last"))) {
    c.emit($.last_newsinfo);
    R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "newsinfo").value = R.copy(c.f.ob_get_contents());
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "error").value = R.copy($.error);
    }
    c.f.ob_clean();
    $.jgamedata = R.copy(c.f.compatible_json_encode($.newsdata));
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else if (R.bool(R.eq($.newsmode, "all"))) {
    $.newsinfo = R.copy(c.f.nparse_news(0, 65535));
    c.emit($.newsinfo);
    R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "newsinfo").value = R.copy(c.f.ob_get_contents());
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "error").value = R.copy($.error);
    }
    c.f.ob_clean();
    $.jgamedata = R.copy(c.f.compatible_json_encode($.newsdata));
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else if (R.bool(R.eq($.newsmode, "chat"))) {
    R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "newsinfo").value = "";
    $.chats = R.copy(c.f.getchat(0, "", $.chatinnews));
    $.chatmsg = R.copy(R.at($.chats, "msg"));
    const _loop1Source = $.chatmsg;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.val = R.copy(_loop1Source[_loop1Key]);
      R.modify(R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "newsinfo"), ".", $.val);
    }
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "newsdata"), "innerHTML"), "error").value = R.copy($.error);
    }
    c.f.ob_clean();
    $.jgamedata = R.copy(c.f.compatible_json_encode($.newsdata));
    c.emit($.jgamedata);
    c.f.ob_end_flush();
  } else {
    c.include(c.f.template("news"), $, false, false);
  }
  c.emit("\t\n");
  return 1;
}
