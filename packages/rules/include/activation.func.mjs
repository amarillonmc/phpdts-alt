// BUFFALO · include/activation.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("activation_ensure_storage", function rule_activation_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "dbcharset"), R.slot(c.globals, "dbcharset"));
      R.alias(R.slot($, "ready"), c.localStatic("activation_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.sql = R.copy(c.f.file_get_contents((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/sql/activation.sql"))));
      $.charset = R.copy((R.bool(c.f.preg_match("/\\A[a-zA-Z0-9_]+\\z/", R.str($.dbcharset))) ? $.dbcharset : "utf8"));
      const _loop1Source = c.f.explode(";", c.f.str_replace("bra_", $.gtablepre, $.sql));
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.statement = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.bool(!R.eq(c.f.trim($.statement), "", true)) && R.bool(!R.bool($.db.query((R.str((R.str(c.f.trim($.statement)) + R.str(" DEFAULT CHARSET="))) + R.str($.charset)), "SILENT")))))) {
          throw c.create("RuntimeException", ["⟪017779⟫"]);
        }
      }
      $.ready = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("activation_generate", function rule_activation_generate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.f.activation_ensure_storage();
      $.custom_code = R.copy((R.lookup($.input, "custom_code", true) ?? ""));
      if (R.bool(!R.bool(c.f.is_string($.custom_code)))) {
        throw c.create("InvalidArgumentException", ["⟪017780⟫"]);
      }
      $.once = R.copy(c.f.account_reward_int((R.lookup($.input, "per_account_once", true) ?? 1), 0, 1));
      $.limited = R.copy(c.f.account_reward_int((R.lookup($.input, "limited", true) ?? 0), 0, 1));
      $.uid = 0;
      if (R.bool(!R.eq($.custom_code, "", true))) {
        $.codes = R.list([R.copy(c.f.activation_normalize_code($.custom_code))]);
      } else {
        $.seed = R.copy((R.lookup($.input, "seed", true) ?? ""));
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.seed))) || R.bool((R.cmp(c.f.strlen($.seed), 16) < 0)))) || R.bool((R.cmp(c.f.strlen($.seed), 200) > 0))))) {
          throw c.create("InvalidArgumentException", ["⟪017781⟫"]);
        }
        $.count = R.copy(c.f.account_reward_int((R.lookup($.input, "count", true) ?? 1), 1, 200));
        $.bound = R.copy((R.lookup($.input, "bound_username", true) ?? ""));
        if (R.bool(!R.bool(c.f.is_string($.bound)))) {
          throw c.create("InvalidArgumentException", ["⟪017782⟫"]);
        }
        if (R.bool(!R.eq(c.f.trim($.bound), "", true))) {
          $.user = R.copy($.db.fetch_array($.db.query((R.str(("SELECT uid,username FROM " + R.str($.gtablepre) + "users WHERE username=")) + R.str(c.f.account_reward_sql(c.f.trim($.bound)))))));
          if (R.bool(!R.bool($.user))) {
            throw c.create("InvalidArgumentException", ["⟪017783⟫"]);
          }
          $.uid = R.int(R.at($.user, "uid"));
          $.bound = R.copy(R.at($.user, "username"));
        } else {
          $.bound = "";
        }
        $.codes = R.record();
        _loop2: for (($.i = 1); R.bool(((R.cmp($.i, $.count) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "codes")).value = R.copy(c.f.strtoupper(c.f.substr(c.f.hash_hmac("sha256", (R.str((R.str((R.str((R.str((R.str("activation:") + R.str($.uid))) + R.str(":"))) + R.str($.bound))) + R.str(":"))) + R.str($.i)), $.seed), 0, 32)));
        }
      }
      ((_items3) => {
        $.title = R.copy(R.at(_items3, 0));
        $.content = R.copy(R.at(_items3, 1));
        return _items3;
      })(R.copy(c.f.account_reward_mail_text((R.lookup($.input, "stitle", true) ?? ""), (R.lookup($.input, "scontent", true) ?? ""))));
      $.enclosure = R.copy(c.f.account_reward_encode(c.f.account_reward_from_form($.input)));
      if (R.bool(R.eq($.enclosure, "", true))) {
        throw c.create("InvalidArgumentException", ["⟪017784⟫"]);
      }
      if (R.bool(!R.bool($.db.query(("LOCK TABLES " + R.str($.gtablepre) + "activation_codes WRITE"), "SILENT")))) {
        throw c.create("RuntimeException", ["⟪017785⟫"]);
      }
      try {
        $.values = R.record();
        const _loop4Source = $.codes;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.code = R.copy(_loop4Source[_loop4Key]);
          $.old = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "activation_codes WHERE code=")) + R.str(c.f.account_reward_sql($.code))))));
          if (R.bool($.old)) {
            if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(R.int(R.at($.old, "bound_uid")), $.uid, true)) || R.bool(!R.eq(R.int(R.at($.old, "per_account_once")), $.once, true)))) || R.bool(!R.eq(R.int(R.at($.old, "limited")), $.limited, true)))) || R.bool(!R.eq(R.at($.old, "title"), $.title, true)))) || R.bool(!R.eq(R.at($.old, "content"), $.content, true)))) || R.bool(!R.eq(R.at($.old, "enclosure"), $.enclosure, true))))) {
              throw c.create("InvalidArgumentException", [(R.bool(!R.eq($.custom_code, "", true)) ? "⟪017786⟫" : "⟪017787⟫")]);
            }
            continue _loop4;
          }
          R.child(R.slot($, "values")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("(") + R.str(c.f.account_reward_sql($.code)))) + R.str(("," + R.str($.uid) + "," + R.str($.once) + "," + R.str($.limited) + ",")))) + R.str(c.f.account_reward_sql($.title)))) + R.str(","))) + R.str(c.f.account_reward_sql($.content)))) + R.str(","))) + R.str(c.f.account_reward_sql($.enclosure)))) + R.str(","))) + R.str(R.int($.now)))) + R.str(")"));
        }
        if (R.bool((R.bool($.values) && R.bool(!R.bool($.db.query((R.str(("INSERT INTO " + R.str($.gtablepre) + "activation_codes (code,bound_uid,per_account_once,limited,title,content,enclosure,created_at) VALUES ")) + R.str(c.f.implode(",", $.values))), "SILENT")))))) {
          throw c.create("RuntimeException", ["⟪017788⟫"]);
        }
      } finally {
        $.db.query("UNLOCK TABLES");
      }
      return $.codes;
      return null;
    } finally { R.release($); }
  });
  c.declare("activation_normalize_code", function rule_activation_normalize_code(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["code"]);
    if (R.bool((R.bool(!R.bool(c.f.is_string($.code))) || R.bool((R.cmp(c.f.strlen($.code), 256) > 0))))) {
      throw c.create("InvalidArgumentException", ["⟪017789⟫"]);
    }
    $.code = R.copy(c.f.strtr(c.f.trim($.code, " \t\n\r"), "abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"));
    $.compact = R.copy(c.f.preg_replace("/[\\s-]+/", "", $.code));
    if (R.bool(c.f.preg_match("/\\A[0-9A-F]{32}\\z/", $.compact))) {
      return $.compact;
    }
    if (R.bool(!R.bool(c.f.preg_match("/\\A[\\x{4E00}-\\x{9FFF}A-Z0-9_-]{1,32}\\z/u", $.code)))) {
      throw c.create("InvalidArgumentException", ["⟪017790⟫"]);
    }
    return $.code;
    return null;
  });
  c.declare("activation_redeem", function rule_activation_redeem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","password","code","request_key"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool((R.bool(!R.bool(c.f.is_string($.request_key))) || R.bool(!R.bool(c.f.preg_match("/\\A[0-9a-f]{32}\\z/", $.request_key)))))) {
        throw c.create("InvalidArgumentException", ["⟪017791⟫"]);
      }
      $.code = R.copy(c.f.activation_normalize_code($.code));
      $.uid = R.int($.uid);
      c.f.activation_ensure_storage();
      if (R.bool(!R.bool($.db.query(("LOCK TABLES " + R.str($.gtablepre) + "activation_codes WRITE, " + R.str($.gtablepre) + "activation_uses WRITE, " + R.str($.gtablepre) + "messages WRITE, " + R.str($.gtablepre) + "users READ"), "SILENT")))) {
        throw c.create("RuntimeException", ["⟪017792⟫"]);
      }
      try {
        $.user = R.copy($.db.fetch_array($.db.query(("SELECT uid,username,password,groupid FROM " + R.str($.gtablepre) + "users WHERE uid=" + R.str($.uid)))));
        if (R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool((R.cmp(R.int(R.at($.user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.user, "password")), R.str($.password))))))) {
          throw c.create("InvalidArgumentException", ["⟪017793⟫"]);
        }
        $.row = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "activation_codes WHERE code=")) + R.str(c.f.account_reward_sql($.code))))));
        if (R.bool((R.bool(!R.bool($.row)) || R.bool((R.bool(R.int(R.at($.row, "bound_uid"))) && R.bool(!R.eq(R.int(R.at($.row, "bound_uid")), $.uid, true))))))) {
          throw c.create("InvalidArgumentException", ["⟪017794⟫"]);
        }
        $.id = R.int(R.at($.row, "id"));
        $.previous = R.copy($.db.fetch_array($.db.query(("SELECT code_id,mid FROM " + R.str($.gtablepre) + "activation_uses WHERE uid=" + R.str($.uid) + " AND request_key='" + R.str($.request_key) + "'"))));
        if (R.bool($.previous)) {
          if (R.bool(!R.eq(R.int(R.at($.previous, "code_id")), $.id, true))) {
            throw c.create("InvalidArgumentException", ["⟪017795⟫"]);
          }
          return "⟪017796⟫";
        }
        if (R.bool(!R.bool(R.at($.row, "enabled")))) {
          throw c.create("InvalidArgumentException", ["⟪017797⟫"]);
        }
        if (R.bool((R.bool(R.at($.row, "limited")) || R.bool(R.at($.row, "per_account_once"))))) {
          $.where = R.copy((R.bool(R.at($.row, "limited")) ? "" : (" AND uid=" + R.str($.uid))));
          $.used = R.copy($.db.query(("SELECT id FROM " + R.str($.gtablepre) + "activation_uses WHERE code_id=" + R.str($.id) + R.str($.where) + " LIMIT 1")));
          if (R.bool($.db.num_rows($.used))) {
            throw c.create("InvalidArgumentException", [(R.bool(R.at($.row, "limited")) ? "⟪017798⟫" : "⟪017799⟫")]);
          }
        }
        c.f.account_reward_decode(R.at($.row, "enclosure"));
        $.mid = R.copy(c.f.message_create(R.at($.user, "username"), R.at($.row, "title"), R.at($.row, "content"), R.at($.row, "enclosure")));
        $.sql = (R.str((R.str((R.str((R.str(("INSERT INTO " + R.str($.gtablepre) + "activation_uses (code_id,uid,request_key,mid,used_at) VALUES (" + R.str($.id) + "," + R.str($.uid) + ",'" + R.str($.request_key) + "',")) + R.str(R.int($.mid)))) + R.str(","))) + R.str(R.int($.now)))) + R.str(")"));
        if (R.bool(!R.bool($.db.query($.sql, "SILENT")))) {
          $.db.query((R.str(("DELETE FROM " + R.str($.gtablepre) + "messages WHERE mid=")) + R.str(R.int($.mid))));
          throw c.create("RuntimeException", ["⟪017800⟫"]);
        }
        return "⟪017801⟫";
      } finally {
        $.db.query("UNLOCK TABLES");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/account_rewards.func.php")), $, true, true);
  return 1;
}
