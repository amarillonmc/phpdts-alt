import {event} from "../../engine/events.mjs"
// BUFFALO · include/roommng.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("roommng_ensure_ruleset_game_structure", function rule_roommng_ensure_ruleset_game_structure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "game LIKE 'gruleset'")));
      if (R.bool($.db.num_rows($.result))) {
        return null;
      }
      $.structure_lock = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.structure_lock)) || R.bool(!R.bool(c.f.flock($.structure_lock, c.constant("LOCK_EX"))))))) {
        if (R.bool($.structure_lock)) {
          c.f.fclose($.structure_lock);
        }
        c.f.gexit("Unable to lock the RuleSet schema migration.", "/include/roommng.func.php", 22);
      }
      try {
        $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "game LIKE 'gruleset'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game ADD gruleset varchar(50) NOT NULL DEFAULT '' AFTER groomid"));
        }
      } finally {
        c.f.flock($.structure_lock, c.constant("LOCK_UN"));
        c.f.fclose($.structure_lock);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_verify_db_game_structure", function rule_roommng_verify_db_game_structure(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "users roomid")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD roomid tinyint(3) unsigned NOT NULL DEFAULT '0' AFTER groupid"));
        c.emit("⟪023387⟫users⟪024591⟫roomid<br>");
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "game groomid")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game ADD groomid tinyint(3) unsigned NOT NULL DEFAULT '0' AFTER gamestate"));
        c.emit("⟪023387⟫game⟪024591⟫groomid<br>");
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "game gruleset")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game ADD gruleset varchar(50) NOT NULL DEFAULT '' AFTER groomid"));
        c.emit("⟪023387⟫game⟪024591⟫gruleset<br>");
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "game groomnums")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game ADD groomnums tinyint(3) unsigned NOT NULL DEFAULT '0' AFTER groomid"));
        c.emit("⟪023387⟫game⟪024591⟫groomnums<br>");
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "game groomownid")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game ADD groomownid char(15) NOT NULL default '' AFTER groomnums"));
        c.emit("⟪023387⟫game⟪024591⟫groomownid<br>");
      }
      $.winner_column = R.copy($.db.fetch_array($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "game LIKE 'winner'"))));
      if (R.bool((R.bool((R.bool($.winner_column) && R.bool(c.f.preg_match("/^(?:var)?char\\((\\d+)\\)$/i", R.at($.winner_column, "Type"), R.slot($, "winner_width"))))) && R.bool((R.cmp(R.int(R.at($.winner_width, 1)), 40) < 0))))) {
        $.winner_lock = R.copy(c.f.roommng_acquire_create_lock());
        if (R.bool(R.eq($.winner_lock, false, true))) {
          throw c.create("RuntimeException", ["⟪024592⟫"]);
        }
        try {
          $.winner_column = R.copy($.db.fetch_array($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "game LIKE 'winner'"))));
          if (R.bool((R.bool((R.bool($.winner_column) && R.bool(c.f.preg_match("/^(?:var)?char\\((\\d+)\\)$/i", R.at($.winner_column, "Type"), R.slot($, "winner_width"))))) && R.bool((R.cmp(R.int(R.at($.winner_width, 1)), 40) < 0))))) {
            if (R.bool(!R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "game MODIFY winner char(40) NOT NULL DEFAULT ''"), "SILENT")))) {
              throw c.create("RuntimeException", ["⟪024593⟫"]);
            }
          }
        } finally {
          c.f.roommng_release_create_lock($.winner_lock);
        }
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "users u_templateid")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD u_templateid tinyint(3) unsigned NOT NULL DEFAULT '0' AFTER lastword"));
        c.emit("⟪023387⟫users⟪024591⟫u_templateid<br>");
      }
      $.result = R.copy($.db.query(("DESCRIBE " + R.str($.gtablepre) + "users nicksrev")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD nicksrev text NOT NULL default '' AFTER nicks"));
        c.emit("⟪023387⟫users⟪024591⟫nicksrev<br>");
      }
      $.result = R.copy($.db.query(("SHOW INDEX FROM " + R.str($.gtablepre) + "game")));
      $.gr = R.copy($.db.fetch_array($.result));
      if (R.bool(!R.eq(R.at($.gr, "Column_name"), "groomid"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.gr, "Key_name"))))) {
          $.db.query(("ALTER TABLE`" + R.str($.gtablepre) + "game` DROP PRIMARY KEY"));
          c.emit(("⟪024594⟫game⟪024595⟫" + R.str(R.at($.gr, "Key_name")) + "<br>"));
        }
        $.db.query(("ALTER TABLE`" + R.str($.gtablepre) + "game` ADD PRIMARY KEY (`groomid`)"));
        c.emit("⟪000058⟫game⟪024596⟫groomid<br>");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_acquire_create_lock", function rule_roommng_acquire_create_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
      if (R.bool((R.bool(($.plock != null)) && R.bool(c.f.is_resource($.plock))))) {
        return null;
      }
      $.lock_handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.lock_handle)) || R.bool(!R.bool(c.f.flock($.lock_handle, c.constant("LOCK_EX"))))))) {
        if (R.bool($.lock_handle)) {
          c.f.fclose($.lock_handle);
        }
        return false;
      }
      return $.lock_handle;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_release_create_lock", function rule_roommng_release_create_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["lock_handle"]);
    if (R.bool(!R.bool(c.f.is_resource($.lock_handle)))) {
      return null;
    }
    c.f.flock($.lock_handle, c.constant("LOCK_UN"));
    c.f.fclose($.lock_handle);
    return null;
  });
  c.declare("roommng_create_new_room", function rule_roommng_create_new_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata","ruleset_id"], [0]);
    if (_args.length <= 1) $.ruleset_id = "";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "startmin"), R.slot(c.globals, "startmin"));
      R.alias(R.slot($, "max_rooms"), R.slot(c.globals, "max_rooms"));
      R.alias(R.slot($, "ip_max_rooms"), R.slot(c.globals, "ip_max_rooms"));
      R.alias(R.slot($, "rerror"), R.slot(c.globals, "rerror"));
      $.room_lock = R.copy(c.f.roommng_acquire_create_lock());
      if (R.bool(R.eq($.room_lock, false, true))) {
        $.rerror = "room_num_limit";
        return null;
      }
      try {
        $.username_literal = (R.str((R.str("X'") + R.str(c.f.bin2hex(R.at($.udata, "username"))))) + R.str("'"));
        $.user_result = R.copy($.db.query(("SELECT roomid,credits2,ip,groupid FROM " + R.str($.gtablepre) + "users WHERE username=" + R.str($.username_literal))));
        if (R.bool(!R.bool($.db.num_rows($.user_result)))) {
          $.rerror = "login_check";
          return null;
        }
        $.current_user = R.copy($.db.fetch_array($.user_result));
        const _loop1Source = R.list(["roomid", "credits2", "ip", "groupid"]);
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.user_field = R.copy(_loop1Source[_loop1Key]);
          R.child(R.slot($, "udata"), $.user_field).value = R.copy(R.at($.current_user, $.user_field));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.udata, "roomid"))))) {
          $.rerror = "alreay_in_room";
          return null;
        }
        $.ruleset_cost = 0;
        if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
          if (R.bool(!R.bool(c.f.can_create_ruleset_room($.ruleset_id, $.udata)))) {
            $.rerror = "ruleset_no_permission";
            return null;
          }
          $.config = R.copy(c.f.get_ruleset_config($.ruleset_id));
          if (R.bool((R.bool($.config) && R.bool(!R.bool((R.bool(!R.bool(!R.bool(R.lookup($.config, "admin_free")))) && R.bool((R.cmp(R.at($.udata, "groupid"), 2) >= 0)))))))) {
            $.ruleset_cost = R.copy(c.f.max(0, c.f.intval(R.at($.config, "credits_cost"))));
          }
        }
        $.ip_literal = (R.str((R.str("X'") + R.str(c.f.bin2hex(R.at($.udata, "ip"))))) + R.str("'"));
        $.ipresult = R.copy($.db.query(("SELECT roomid FROM " + R.str($.gtablepre) + "users WHERE roomid>0 AND ip=" + R.str($.ip_literal))));
        if (R.bool((R.cmp($.db.num_rows($.ipresult), $.ip_max_rooms) >= 0))) {
          $.rerror = "room_ip_limit";
          return null;
        }
        $.result = R.copy($.db.query(("SELECT groomid FROM " + R.str($.gtablepre) + "game WHERE groomid>0 ")));
        $.now_room_nums = R.copy($.db.num_rows($.result));
        if (R.bool((R.cmp($.now_room_nums, $.max_rooms) >= 0))) {
          $.rerror = "room_num_limit";
          return null;
        }
        if (R.bool($.now_room_nums)) {
          $.room_ids = R.copy(c.f.range(1, $.max_rooms));
          $.now_room_ids = R.record();
          _loop2: while (R.bool(($.room_data = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            R.child(R.slot($, "now_room_ids")).value = R.copy(R.at($.room_data, "groomid"));
          }
          $.available_room_ids = R.copy(c.f.array_diff($.room_ids, $.now_room_ids));
          $.new_room_id = R.copy(c.f.array_shift(R.slot($, "available_room_ids")));
        } else {
          $.new_room_id = 1;
        }
        $.result = R.copy($.db.query(("SELECT max(gamenum) AS max_value FROM " + R.str($.gtablepre) + "game WHERE groomid>=0 ")));
        $.new_gamenum = R.copy(R.at($.db.fetch_array($.result), "max_value"));
        $.starttime = R.add($.now, (R.num($.startmin) * R.num(5)));
        $.ruleset_sql = R.copy((R.bool(!R.bool(!R.bool($.ruleset_id))) ? (",'" + R.str($.ruleset_id) + "'") : ",''"));
        $.db.query(("INSERT INTO " + R.str($.gtablepre) + "game (gamenum,groomid,groomownid,gamestate,starttime,gruleset,roominstance) VALUES ('" + R.str($.new_gamenum) + "','" + R.str($.new_room_id) + "','" + R.str(R.at($.udata, "username")) + "','0','" + R.str($.starttime) + "'" + R.str($.ruleset_sql) + ",'" + c.f.bin2hex(c.f.random_bytes(16)) + "')"));
        if (R.bool((R.cmp($.ruleset_cost, 0) > 0))) {
          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2=credits2-'" + R.str($.ruleset_cost) + "' WHERE username=" + R.str($.username_literal) + " AND credits2>='" + R.str($.ruleset_cost) + "'"));
          if (R.bool(!R.eq($.db.affected_rows(), 1))) {
            $.db.query(("DELETE FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str($.new_room_id) + "'"));
            $.rerror = "insufficient_credits";
            return null;
          }
          R.modify(R.child(R.slot($, "udata"), "credits2"), "-", $.ruleset_cost);
        }
        c.f.roommng_join_room($.new_room_id, R.slot($, "udata"));
      } finally {
        c.f.roommng_release_create_lock($.room_lock);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_join_room", function rule_roommng_join_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rkey","udata"], [1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "rerror"), R.slot(c.globals, "rerror"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.udata, "roomid"))))) {
        $.rerror = "alreay_in_room";
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str($.rkey) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.gdata = R.copy($.db.fetch_array($.result));
        R.increment(R.child(R.slot($, "gdata"), "groomnums"), 1, true);
        $.db.query(("UPDATE " + R.str($.gtablepre) + "game SET groomnums='" + R.str(R.at($.gdata, "groomnums")) + "' WHERE groomid='" + R.str($.rkey) + "'"));
        $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET roomid='" + R.str($.rkey) + "' WHERE username='" + R.str(R.at($.udata, "username")) + "'"));
      } else {
        c.f.roommng_create_new_room(R.slot($, "udata"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_exit_room", function rule_roommng_exit_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "rerror"), R.slot(c.globals, "rerror"));
      if (R.bool(!R.bool(R.lookup($.udata, "roomid")))) {
        $.rerror = "not_in_room";
        return null;
      }
      c.emit(("⟪024597⟫" + R.str(R.at($.udata, "roomid")) + "<br>"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str(R.at($.udata, "roomid")) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.gdata = R.copy($.db.fetch_array($.result));
        R.increment(R.child(R.slot($, "gdata"), "groomnums"), -1, true);
        if (R.bool((R.cmp(R.at($.gdata, "groomnums"), 0) > 0))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gdata, "groomownid")))) && R.bool(R.eq(R.at($.gdata, "groomownid"), R.at($.udata, "username")))))) {
            $.result2 = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE roomid='" + R.str(R.at($.udata, "roomid")) + "' AND username!='" + R.str(R.at($.udata, "username")) + "'")));
            if (R.bool($.db.num_rows($.result2))) {
              $.udata2 = R.copy($.db.fetch_array($.result2));
              $.new_ownid = R.copy(R.at($.udata2, "username"));
              c.emit(("⟪024598⟫" + R.str(R.at($.udata2, "username")) + "<br>"));
            }
          }
          if (R.bool(($.new_ownid != null))) {
            $.db.query(("UPDATE " + R.str($.gtablepre) + "game SET groomnums='" + R.str(R.at($.gdata, "groomnums")) + "',groomownid='" + R.str($.new_ownid) + "' WHERE groomid='" + R.str(R.at($.udata, "roomid")) + "'"));
          } else {
            $.db.query(("UPDATE " + R.str($.gtablepre) + "game SET groomnums='" + R.str(R.at($.gdata, "groomnums")) + "' WHERE groomid='" + R.str(R.at($.udata, "roomid")) + "'"));
          }
        } else {
          c.f.roommng_close_room(R.at($.udata, "roomid"));
        }
      }
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET roomid = 0 WHERE username='" + R.str(R.at($.udata, "username")) + "'"));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_close_own_room", function rule_roommng_close_own_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "rerror"), R.slot(c.globals, "rerror"));
      if (R.bool(!R.bool(R.lookup($.udata, "roomid")))) {
        $.rerror = "not_in_room";
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str(R.at($.udata, "roomid")) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.gdata = R.copy($.db.fetch_array($.result));
        if (R.bool((R.bool(!R.bool(R.lookup($.gdata, "groomownid"))) || R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gdata, "groomownid")))) && R.bool(!R.eq(R.at($.gdata, "groomownid"), R.at($.udata, "username")))))))) {
          $.rerror = "room_close_limit";
          return null;
        }
        if (R.bool((R.bool((R.cmp(R.at($.gdata, "gamestate"), 10) > 0)) && R.bool(R.at($.gdata, "alivenum"))))) {
          $.rerror = "room_close_limit2";
          return null;
        }
        c.f.roommng_close_room(R.at($.udata, "roomid"));
      }
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET roomid = 0 WHERE username='" + R.str(R.at($.udata, "username")) + "'"));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("roommng_close_room", function rule_roommng_close_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rkey","adminlog","check_in_game"]);
    if (_args.length <= 1) $.adminlog = 0;
    if (_args.length <= 2) $.check_in_game = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "rerror"), R.slot(c.globals, "rerror"));
      R.alias(R.slot($, "cmd_info"), R.slot(c.globals, "cmd_info"));
      if (R.bool(!R.bool($.rkey))) {
        R.modify(R.slot($, "cmd_info"), ".", "⟪024599⟫<br>");
        return null;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str($.rkey) + "'")));
      if (R.bool($.db.num_rows($.result))) {
        $.gdata = R.copy($.db.fetch_array($.result));
        if (R.bool($.check_in_game)) {
          if (R.bool((R.bool((R.cmp(R.at($.gdata, "gamestate"), 10) > 0)) && R.bool(R.at($.gdata, "alivenum"))))) {
            R.modify(R.slot($, "cmd_info"), ".", ("⟪007742⟫ " + R.str($.rkey) + " ⟪024600⟫<br>"));
            return null;
          }
        }
        if (R.bool(R.at($.gdata, "groomnums"))) {
          $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET roomid=0 WHERE roomid='" + R.str($.rkey) + "'"));
        }
        $.db.query(("DELETE FROM " + R.str($.gtablepre) + "game WHERE groomid='" + R.str($.rkey) + "'"));
        R.modify(R.slot($, "cmd_info"), ".", event("closedRoomNo",{id:$.rkey})+"<br>");
        if (R.bool($.adminlog)) {
          c.f.adminlog("closeroom", $.rkey);
        }
      } else {
        R.modify(R.slot($, "cmd_info"), ".", ("⟪007742⟫ " + R.str($.rkey) + " ⟪024602⟫<br>"));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
