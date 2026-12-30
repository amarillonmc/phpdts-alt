// BUFFALO · chat.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "chat");
  c.include("./include/common.inc.php", $, false, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool(c.f.defined("IN_GAME")))))) {
    c.exit("Not in game.");
  }
  if (R.bool((R.bool(R.eq($.sendmode, "send")) && R.bool($.chatmsg)))) {
    $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.cuser) + "' AND type='0'")));
    if (R.bool(!R.bool($.db.num_rows($.result)))) {
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.udata)) || R.bool(!R.bool($.cpass)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.udata, "password")), R.str($.cpass)))))) || R.bool((R.cmp(R.int(R.at($.udata, "groupid")), 0) <= 0))))) {
        c.exit("Not in game.");
      }
      $.result = R.copy($.db.query((R.str((R.str(("SELECT groomid FROM " + R.str($.gtablepre) + "game WHERE groomid=")) + R.str(R.int(R.at($.udata, "roomid"))))) + R.str(" AND gruleset='FCG'"))));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        c.exit("Not in game.");
      }
    }
    if (R.bool(R.eq(c.f.strpos($.chatmsg, "/"), 0, true))) {
      $.result = R.copy($.db.query(("SELECT groupid FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
      $.groupid = R.copy($.db.result($.result));
      if (R.bool((R.cmp($.groupid, 1) > 0))) {
        if (R.bool(R.eq(c.f.strpos($.chatmsg, "/post"), 0, true))) {
          $.chatmsg = R.copy(c.f.substr($.chatmsg, 6));
          if (R.bool($.chatmsg)) {
            $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('4','" + R.str($.now) + "','" + R.str($.cuser) + "','" + R.str($.chatmsg) + "')"));
          }
        } else {
          $.chatdata = R.dict(["lastcid", R.copy($.lastcid), "msg", R.list(["<span class=\"red\">⟪000082⟫</span><br>"])]);
        }
      } else {
        $.chatdata = R.dict(["lastcid", R.copy($.lastcid), "msg", R.list(["<span class=\"red\">⟪000083⟫ / ⟪000084⟫</span><br>"])]);
      }
    } else {
      if (R.bool(R.eq($.chattype, 0))) {
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.cuser) + "','" + R.str($.chatmsg) + "')"));
      } else if (R.bool(R.eq($.chattype, 1))) {
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('1','" + R.str($.now) + "','" + R.str($.cuser) + "','" + R.str($.teamID) + "','" + R.str($.chatmsg) + "')"));
      }
    }
  }
  if (R.bool(!R.bool($.chatdata))) {
    $.chatdata = R.copy(c.f.getchat($.lastcid, $.teamID));
  }
  if (R.bool(!R.bool($.emdata))) {
    $.emdata = R.copy(c.f.get_emdata());
  }
  c.f.ob_clean();
  $.jgamedata = R.copy(c.f.compatible_json_encode($.chatdata));
  c.emit($.jgamedata);
  c.f.ob_end_flush();
  return 1;
}
