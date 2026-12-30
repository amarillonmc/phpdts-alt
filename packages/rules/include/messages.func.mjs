// BUFFALO · include/messages.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("init_messages", function rule_init_messages(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (R.bool((R.bool((R.bool(R.eq("showdel", $.mode)) || R.bool(R.eq("recover", $.mode)))) || R.bool(R.eq("del2", $.mode))))) {
      return c.f.deleted_message_load();
    } else {
      return c.f.message_load();
    }
    return null;
  });
  c.declare("message_check_new", function rule_message_check_new(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["username"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "messages_autocreatedb"), R.slot(c.globals, "messages_autocreatedb"));
      $.num = 0;
      if (R.bool($.username)) {
        if (R.bool(!R.bool(!R.bool($.messages_autocreatedb)))) {
          const _loop1Source = R.list(["messages", "del_messages"]);
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.message_table = R.copy(_loop1Source[_loop1Key]);
            $.result = R.copy($.db.query(("SHOW TABLES LIKE '" + R.str($.gtablepre) + R.str($.message_table) + "'")));
            if (R.bool(!R.bool($.db.num_rows($.result)))) {
              c.f.create_messages_db();
              break _loop1;
            }
          }
        }
        $.result = R.copy($.db.query((R.str((R.str(("SELECT mid FROM " + R.str($.gtablepre) + "messages WHERE receiver=")) + R.str(c.f.account_reward_sql($.username)))) + R.str(" AND rd=0"))));
        $.num = R.copy($.db.num_rows($.result));
      }
      return $.num;
      return null;
    } finally { R.release($); }
  });
  c.declare("create_messages_db", function rule_create_messages_db(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.query = "CREATE TABLE IF NOT EXISTS bra_messages (\n  `mid` int(10) unsigned NOT NULL AUTO_INCREMENT,\n  `timestamp` int(10) unsigned NOT NULL DEFAULT '0',\n  `rd` tinyint(1) unsigned NOT NULL DEFAULT '0',\n  `checked` tinyint(1) unsigned NOT NULL DEFAULT '0',\n  `receiver` char(15) NOT NULL DEFAULT '',\n  `sender` char(15) NOT NULL DEFAULT '',\n  `title` varchar(255) NOT NULL DEFAULT '',\n  `content` text NOT NULL DEFAULT '',\n  `enclosure` text NOT NULL DEFAULT '',\n  PRIMARY KEY (`mid`),\n  INDEX `RECEIVER` (`receiver`),\n  INDEX `SENDER` (`sender`)\n  \n) ENGINE=MyISAM;\n\nCREATE TABLE IF NOT EXISTS bra_del_messages (\n  `mid` int(10) unsigned NOT NULL AUTO_INCREMENT,\n  `timestamp` int(10) unsigned NOT NULL DEFAULT '0',\n  `dtimestamp` int(10) unsigned NOT NULL DEFAULT '0',\n  `rd` tinyint(1) unsigned NOT NULL DEFAULT '0',\n  `checked` tinyint(1) unsigned NOT NULL DEFAULT '0',\n  `receiver` char(15) NOT NULL DEFAULT '',\n  `sender` char(15) NOT NULL DEFAULT '',\n  `title` varchar(255) NOT NULL DEFAULT '',\n  `content` text NOT NULL DEFAULT '',\n  `enclosure` text NOT NULL DEFAULT '',\n  PRIMARY KEY (`mid`),\n  INDEX `RECEIVER` (`receiver`),\n  INDEX `SENDER` (`sender`)\n  \n) ENGINE=MyISAM;";
      $.db.queries(c.f.str_replace("bra_", $.gtablepre, $.query));
      return null;
    } finally { R.release($); }
  });
  c.declare("message_create", function rule_message_create(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["to","title","content","enclosure","from","t"]);
    if (_args.length <= 1) $.title = "";
    if (_args.length <= 2) $.content = "";
    if (_args.length <= 3) $.enclosure = "";
    if (_args.length <= 4) $.from = "sys";
    if (_args.length <= 5) $.t = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      if (R.bool(!R.bool($.t))) {
        $.t = R.copy($.now);
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string($.to))) || R.bool(R.eq($.to, "", true))))) {
        throw c.create("InvalidArgumentException", ["⟪024333⟫"]);
      }
      $.ins_arr = R.dict(["timestamp", R.int($.t), "sender", R.copy($.from), "receiver", R.copy($.to), "title", R.copy($.title), "content", R.copy($.content), "enclosure", R.copy($.enclosure)]);
      $.values = R.copy(c.f.array_map("account_reward_sql", c.f.array_values($.ins_arr)));
      if (R.bool(!R.bool($.db.query((R.str((R.str((R.str((R.str(("INSERT INTO " + R.str($.gtablepre) + "messages (")) + R.str(c.f.implode(",", c.f.array_keys($.ins_arr))))) + R.str(") VALUES ("))) + R.str(c.f.implode(",", $.values)))) + R.str(")")), "SILENT")))) {
        throw c.create("RuntimeException", ["⟪024334⟫"]);
      }
      return R.int($.db.insert_id());
      return null;
    } finally { R.release($); }
  });
  c.declare("message_load", function rule_message_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mid_only"]);
    if (_args.length <= 0) $.mid_only = 0;
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.username = R.copy(c.f.account_reward_sql(R.at($.udata, "username")));
      if (R.bool($.mid_only)) {
        $.result = R.copy($.db.query(("SELECT mid FROM " + R.str($.gtablepre) + "messages WHERE receiver=" + R.str($.username) + " ORDER BY timestamp DESC, mid DESC")));
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "messages WHERE receiver=" + R.str($.username) + " ORDER BY timestamp DESC, mid DESC")));
      }
      $.messages = R.record();
      _loop2: while (R.bool(($.r = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "messages"), R.at($.r, "mid")).value = R.copy($.r);
      }
      return $.messages;
      return null;
    } finally { R.release($); }
  });
  c.declare("deleted_message_load", function rule_deleted_message_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mid_only"]);
    if (_args.length <= 0) $.mid_only = 0;
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.username = R.copy(c.f.account_reward_sql(R.at($.udata, "username")));
      if (R.bool($.mid_only)) {
        $.result = R.copy($.db.query(("SELECT mid FROM " + R.str($.gtablepre) + "del_messages WHERE receiver=" + R.str($.username) + " ORDER BY timestamp DESC, mid DESC")));
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "del_messages WHERE receiver=" + R.str($.username) + " ORDER BY dtimestamp DESC, mid DESC")));
      }
      $.d_messages = R.record();
      _loop3: while (R.bool(($.r = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "d_messages"), R.at($.r, "mid")).value = R.copy($.r);
      }
      return $.d_messages;
      return null;
    } finally { R.release($); }
  });
  c.declare("message_get_encl_num", function rule_message_get_encl_num(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["encl","tp"]);
    c.f.preg_match((R.str((R.str("/") + R.str($.tp))) + R.str("_(\\d+)/s")), $.encl, R.slot($, "matches"));
    if (R.bool((R.bool($.matches) && R.bool(c.f.is_numeric(R.at($.matches, 1)))))) {
      return R.at($.matches, 1);
    } else {
      return 0;
    }
    return null;
  });
  c.declare("message_disp", function rule_message_disp(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["messages"]);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      $.owned = R.copy((R.lookup($.udata, "nicksrev", true) ?? R.record()));
      if (R.bool(c.f.is_string($.owned))) {
        $.owned = R.copy(c.f.json_decode($.owned, true));
      }
      $.owned = R.copy((R.lookup($.owned, "nicks", true) ?? R.record()));
      $.catalog = R.copy(c.f.account_reward_catalog());
      const _loop4Source = $.messages;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.mi = _loop4Key;
        R.alias(R.slot($, "mv"), R.slot(_loop4Source, _loop4Key));
        R.child(R.slot($, "mv"), "hint").value = "<span class=\"L5 b\">NEW!</span>";
        if (R.bool(R.at($.mv, "rd"))) {
          R.child(R.slot($, "mv"), "hint").value = "";
        }
        R.child(R.slot($, "mv"), "time_disp").value = R.copy(c.f.date("⟪025784⟫", R.at($.mv, "timestamp")));
        if (R.bool((R.lookup($.mv, "dtimestamp") != null))) {
          R.child(R.slot($, "mv"), "del_time_disp").value = R.copy(c.f.date("⟪025784⟫", R.at($.mv, "dtimestamp")));
        }
        R.child(R.slot($, "mv"), "encl_disp").value = "";
        R.child(R.slot($, "mv"), "encl_hint").value = "";
        if (R.bool(!R.bool(!R.bool(R.lookup($.mv, "enclosure"))))) {
          if (R.bool(R.at($.mv, "checked"))) {
            R.child(R.slot($, "mv"), "encl_hint").value = "<span class=\"grey b\">⟪024335⟫</span>";
          } else if (R.bool((R.lookup($.mv, "dtimestamp") != null))) {
            R.child(R.slot($, "mv"), "encl_hint").value = "⟪024336⟫<br>⟪024337⟫";
          } else {
            R.child(R.slot($, "mv"), "encl_hint").value = ("<a class='L5 b' onclick=\"$('message_sl" + R.str($.mi) + "').checked=true;$('message_sl" + R.str($.mi) + "').value='1';$('mode').value='check';postCmd('message_cmd', 'messages.php');event.stopPropagation();return false;\">⟪024338⟫<br>⟪024339⟫</a>");
          }
          try {
            const _loop5Source = c.f.account_reward_describe(c.f.account_reward_decode(R.at($.mv, "enclosure")));
            _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
              c.tick();
              $.key = _loop5Key;
              $.line = R.copy(_loop5Source[_loop5Key]);
              $.class = R.copy((R.bool(R.eq($.key, "credits2", true)) ? "gold b" : ""));
              $.hint = "";
              if (R.bool(R.eq(c.f.strpos($.key, "title_"), 0, true))) {
                $.id = R.int(c.f.substr($.key, 6));
                $.class = R.copy((R.lookup(R.lookup(R.lookup($.catalog, "title_desc", true), $.id, true), "class", true) ?? ""));
                if (R.bool(!R.bool(c.f.in_array($.id, $.owned)))) {
                  $.hint = " <span class=\"L5 b\">NEW!</span>";
                }
              }
              R.modify(R.child(R.slot($, "mv"), "encl_disp"), ".", (R.str((R.str((R.str((R.str((R.str("<div class=\"") + R.str(c.f.account_reward_html($.class)))) + R.str("\">"))) + R.str(c.f.account_reward_html($.line)))) + R.str($.hint))) + R.str("</div>")));
            }
          } catch (_error) {
            if (c.catches(_error, "Throwable")) {
              $.e = _error;
              R.child(R.slot($, "mv"), "encl_disp").value = "⟪024340⟫";
            } else throw _error;
          }
        }
      }
      return $.messages;
      return null;
    } finally { R.release($); }
  });
  c.declare("message_check", function rule_message_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["checklist","messages"]);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "info"), R.slot(c.globals, "info"));
      R.alias(R.slot($, "title2qiegao"), R.slot(c.globals, "title2qiegao"));
      c.f.account_boons_ensure_storage();
      $.uid = R.int(R.at($.udata, "uid"));
      $.count = 0;
      $.checklist = R.copy(c.f.array_unique(c.f.array_map("intval", $.checklist)));
      c.f.sort(R.slot($, "checklist"));
      const _loop6Source = $.checklist;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.cid = R.copy(_loop6Source[_loop6Key]);
        $.user = R.copy($.db.fetch_array($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.uid)))));
        if (R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool((R.cmp(R.int(R.at($.user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.user, "password")), R.str(R.at($.udata, "password")))))))) {
          throw c.create("InvalidArgumentException", ["⟪024341⟫"]);
        }
        $.mail = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "messages WHERE mid=" + R.str($.cid) + " AND receiver=")) + R.str(c.f.account_reward_sql(R.at($.user, "username")))))));
        if (R.bool((R.bool((R.bool(!R.bool($.mail)) || R.bool(R.at($.mail, "checked")))) || R.bool(R.eq(R.at($.mail, "enclosure"), "", true))))) {
          continue _loop6;
        }
        try {
          $.reward = R.copy(c.f.account_reward_decode(R.at($.mail, "enclosure")));
          $.nicks = R.copy(c.f.get_clbpara(R.at($.user, "nicksrev")));
          $.ach = R.copy(c.f.get_clbpara(R.at($.user, "achrev")));
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.nicks))) || R.bool(!R.bool(c.f.is_array($.ach))))) || R.bool((R.bool((R.lookup($.nicks, "nicks") != null)) && R.bool(!R.bool(c.f.is_array(R.at($.nicks, "nicks"))))))))) {
            throw c.create("InvalidArgumentException", ["⟪024342⟫"]);
          }
          if (R.bool(!R.bool(R.lookup($.nicks, "nicks")))) {
            R.child(R.slot($, "nicks"), "nicks").value = R.list([0]);
          }
          $.queue = R.copy(c.f.account_boons_load(R.at($.user, "boons")));
          $.extra = 0;
          const _loop7Source = R.at($.reward, "titles");
          _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
            c.tick();
            $.id = R.copy(_loop7Source[_loop7Key]);
            if (R.bool(c.f.in_array($.id, R.at($.nicks, "nicks")))) {
              R.modify(R.slot($, "extra"), "+", $.title2qiegao);
            } else {
              R.child(R.child(R.slot($, "nicks"), "nicks")).value = R.copy($.id);
            }
          }
          const _loop8Source = R.at($.reward, "achievements");
          _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
            c.tick();
            $.id = _loop8Key;
            $.level = R.copy(_loop8Source[_loop8Key]);
            R.child(R.child(R.slot($, "ach"), $.id), "l").value = R.copy(c.f.max((R.lookup(R.lookup($.ach, $.id, true), "l", true) ?? 0), $.level));
            if (R.bool(!R.bool((R.lookup(R.lookup($.ach, $.id, true), "v") != null)))) {
              R.child(R.child(R.slot($, "ach"), $.id), "v").value = 0;
            }
          }
          if (R.bool((R.lookup($.reward, "boon") != null))) {
            R.child(R.slot($, "queue")).value = R.copy(R.at($.reward, "boon"));
          }
          $.c1 = R.copy(R.at($.reward, "credits"));
          $.c2 = R.add(R.at($.reward, "credits2"), $.extra);
          if (R.bool((R.bool((R.cmp(R.at($.user, "credits"), (R.num(2147483647) - R.num($.c1))) > 0)) || R.bool((R.cmp(R.at($.user, "credits2"), (R.num(8388607) - R.num($.c2))) > 0))))) {
            throw c.create("InvalidArgumentException", ["⟪024343⟫"]);
          }
          $.set = R.list([
            (R.str($.gtablepre) + "users.credits=" + R.str($.gtablepre) + "users.credits+" + R.str($.c1)),
            (R.str($.gtablepre) + "users.credits2=" + R.str($.gtablepre) + "users.credits2+" + R.str($.c2)),
            (R.str($.gtablepre) + "messages.checked=1"),
            (R.str($.gtablepre) + "messages.rd=1")
          ]);
          $.where = "";
          const _loop9Source = R.dict(["nicksrev", R.copy($.nicks), "achrev", R.copy($.ach), "boons", R.copy($.queue)]);
          _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
            c.tick();
            $.key = _loop9Key;
            $.value = R.copy(_loop9Source[_loop9Key]);
            $.encoded = R.copy(c.f.json_encode($.value, R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_THROW_ON_ERROR"))));
            if (R.bool((R.cmp(c.f.strlen($.encoded), (R.bool(R.eq($.key, "boons", true)) ? 16777215 : 65535)) > 0))) {
              throw c.create("InvalidArgumentException", ["⟪024344⟫"]);
            }
            R.child(R.slot($, "set")).value = (R.str((R.str($.gtablepre) + "users." + R.str($.key) + "=")) + R.str(c.f.account_reward_sql($.encoded)));
            R.modify(R.slot($, "where"), ".", (R.str((" AND BINARY COALESCE(" + R.str($.gtablepre) + "users." + R.str($.key) + ",'')=")) + R.str(c.f.account_reward_sql(R.at($.user, $.key)))));
          }
          $.sql = (R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users, " + R.str($.gtablepre) + "messages SET ")) + R.str(c.f.implode(",", $.set)))) + R.str((" WHERE " + R.str($.gtablepre) + "users.uid=" + R.str($.uid) + " AND " + R.str($.gtablepre) + "messages.mid=" + R.str($.cid) + " AND " + R.str($.gtablepre) + "messages.receiver=" + R.str($.gtablepre) + "users.username AND " + R.str($.gtablepre) + "messages.checked=0" + R.str($.where))));
          if (R.bool(!R.bool($.db.query($.sql, "SILENT")))) {
            throw c.create("RuntimeException", ["⟪024345⟫"]);
          }
          if (R.bool(!R.bool($.db.affected_rows()))) {
            throw c.create("InvalidArgumentException", ["⟪024346⟫"]);
          }
          R.increment(R.slot($, "count"), 1, true);
          const _loop10Source = c.f.account_reward_describe($.reward);
          _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
            c.tick();
            $.line = R.copy(_loop10Source[_loop10Key]);
            R.child(R.slot($, "info")).value = (R.str("⟪024347⟫") + R.str(c.f.account_reward_html($.line)));
          }
          if (R.bool($.extra)) {
            R.child(R.slot($, "info")).value = (R.str((R.str("⟪024348⟫ ") + R.str($.extra))) + R.str(" ⟪017386⟫"));
          }
          if (R.bool((R.lookup($.reward, "boon") != null))) {
            R.child(R.slot($, "info")).value = "⟪024349⟫";
          }
        } catch (_error) {
          if (c.catches(_error, "InvalidArgumentException")) {
            $.e = _error;
            R.child(R.slot($, "info")).value = R.copy(c.f.account_reward_html($.e.getMessage()));
          } else throw _error;
        }
      }
      $.udata = R.copy(c.f.format_userdata($.db.fetch_array($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.uid))))));
      return $.count;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/account_rewards.func.php")), $, true, true);
  $.title2qiegao = 50;
  $.messages_autocreatedb = 1;
  return 1;
}
