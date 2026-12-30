// BUFFALO · messages.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "messages");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/messages.func.php", $, true, true);
  if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/messages.php", 8);
  }
  if (R.bool(!R.bool($.udata))) {
    c.f.gexit(R.at($._ERROR, "login_check"), "/messages.php", 9);
  }
  if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
    c.f.gexit(R.at($._ERROR, "wrong_pw"), "/messages.php", 10);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/messages.php", 11);
  }
  $.username = R.copy(R.at($.udata, "username"));
  $.message_rec_cost = 100;
  if (R.bool(!R.bool(($.mode != null)))) {
    $.mode = "show";
  }
  $.info = R.record();
  $.message_csrf = R.copy(c.f.hash_hmac("sha256", (R.str("messages:") + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
  $.message_locked = false;
  try {
    c.f.account_boons_ensure_storage();
    if (R.bool(c.f.in_array($.mode, R.list(["check", "del", "del2", "recover"]), true))) {
      c.f.account_reward_post_check("messages", c.globals._POST);
      if (R.bool(!R.bool($.db.query(("LOCK TABLES " + R.str($.gtablepre) + "users WRITE, " + R.str($.gtablepre) + "messages WRITE, " + R.str($.gtablepre) + "del_messages WRITE"), "SILENT")))) {
        throw c.create("RuntimeException", ["⟪024782⟫"]);
      }
      $.message_locked = true;
      $.message_user = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int(R.at($.udata, "uid")))))));
      if (R.bool((R.bool((R.bool(!R.bool($.message_user)) || R.bool((R.cmp(R.int(R.at($.message_user, "groupid")), 0) <= 0)))) || R.bool(!R.bool(c.f.hash_equals(R.str(R.at($.message_user, "password")), R.str($.cpass))))))) {
        throw c.create("InvalidArgumentException", ["⟪017793⟫"]);
      }
      $.udata = R.copy(c.f.format_userdata($.message_user));
    }
    $.messages = R.copy(c.f.init_messages($.mode));
    $.editflag = 0;
    if (R.bool((R.bool(R.eq($.mode, "del")) || R.bool(R.eq($.mode, "del2"))))) {
      $.dellist = R.record();
      const _loop1Source = c.f.array_keys($.messages);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.mi = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(c.globals._POST, (R.str("sl") + R.str($.mi))))))) {
          R.child(R.slot($, "dellist")).value = R.copy($.mi);
        }
      }
      if (R.bool(!R.bool(!R.bool($.dellist)))) {
        $.editflag = 1;
      }
    } else if (R.bool(R.eq($.mode, "check"))) {
      $.checklist = R.record();
      const _loop2Source = c.f.array_keys($.messages);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.mi = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(c.globals._POST, (R.str("sl") + R.str($.mi)))))) && R.bool(!R.bool(R.at(R.at($.messages, $.mi), "checked"))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.messages, $.mi, true), "enclosure"))))))) {
          R.child(R.slot($, "checklist")).value = R.copy($.mi);
        }
      }
      if (R.bool(!R.bool(!R.bool($.checklist)))) {
        $.editflag = 1;
      }
    } else if (R.bool(R.eq($.mode, "recover"))) {
      $.reclist = R.record();
      const _loop3Source = c.f.array_keys($.messages);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.mi = R.copy(_loop3Source[_loop3Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(c.globals._POST, (R.str("sl") + R.str($.mi))))))) {
          R.child(R.slot($, "reclist")).value = R.copy($.mi);
        }
      }
      if (R.bool(!R.bool(!R.bool($.reclist)))) {
        $.cost = (R.num($.message_rec_cost) * R.num(c.f.sizeof($.reclist)));
        if (R.bool((R.cmp(R.at($.udata, "credits2"), $.cost) < 0))) {
          R.child(R.slot($, "info")).value = "⟪024783⟫";
        } else {
          R.modify(R.child(R.slot($, "udata"), "credits2"), "-", $.cost);
          R.child(R.slot($, "info")).value = (R.str((R.str("⟪024784⟫") + R.str($.cost))) + R.str("⟪008732⟫"));
          $.db.array_update((R.str($.gtablepre) + "users"), R.dict(["credits2", R.copy(R.at($.udata, "credits2"))]), (R.str((R.str("username='") + R.str(R.at($.udata, "username")))) + R.str("'")));
          $.editflag = 1;
        }
      }
    }
    if (R.bool($.editflag)) {
      if (R.bool(!R.bool(!R.bool($.checklist)))) {
        $.checked_count = R.copy(c.f.message_check($.checklist, $.messages));
        if (R.bool($.checked_count)) {
          R.child(R.slot($, "info")).value = (R.str((R.str("⟪024785⟫") + R.str($.checked_count))) + R.str("⟪024786⟫"));
        }
      }
      if (R.bool(!R.bool(!R.bool($.dellist)))) {
        $.ins_arr = R.record();
        if (R.bool(R.eq("del", $.mode))) {
          const _loop4Source = $.dellist;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.di = R.copy(_loop4Source[_loop4Key]);
            $.tmp = R.copy(R.at($.messages, $.di));
            R.child(R.slot($, "tmp"), "dtimestamp").value = R.copy($.now);
            R.remove($.tmp, "mid");
            R.child(R.slot($, "ins_arr")).value = R.copy($.tmp);
          }
          if (R.bool(!R.bool(!R.bool($.ins_arr)))) {
            $.db.array_insert((R.str($.gtablepre) + "del_messages"), $.ins_arr);
          }
        }
        $.delc = R.copy(c.f.implode(",", $.dellist));
        if (R.bool(R.eq("del", $.mode))) {
          $.db.query(("DELETE FROM " + R.str($.gtablepre) + "messages WHERE mid IN (" + R.str($.delc) + ") AND receiver='" + R.str($.username) + "'"));
          $.dnum = R.copy($.db.affected_rows());
          R.child(R.slot($, "info")).value = (R.str((R.str("⟪024787⟫") + R.str($.dnum))) + R.str("⟪024786⟫"));
        } else if (R.bool(R.eq("del2", $.mode))) {
          $.db.query(("DELETE FROM " + R.str($.gtablepre) + "del_messages WHERE mid IN (" + R.str($.delc) + ") AND receiver='" + R.str($.username) + "'"));
          $.dnum = R.copy($.db.affected_rows());
          R.child(R.slot($, "info")).value = (R.str((R.str("⟪024788⟫") + R.str($.dnum))) + R.str("⟪024786⟫"));
        }
      }
      if (R.bool(!R.bool(!R.bool($.reclist)))) {
        $.ins_arr = R.record();
        const _loop5Source = $.reclist;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.ri = R.copy(_loop5Source[_loop5Key]);
          $.tmp = R.copy(R.at($.messages, $.ri));
          R.remove($.tmp, "mid");
          R.remove($.tmp, "dtimestamp");
          R.child(R.slot($, "ins_arr")).value = R.copy($.tmp);
        }
        if (R.bool(!R.bool(!R.bool($.ins_arr)))) {
          $.db.array_insert((R.str($.gtablepre) + "messages"), $.ins_arr);
        }
        $.recc = R.copy(c.f.implode(",", $.reclist));
        $.db.query(("DELETE FROM " + R.str($.gtablepre) + "del_messages WHERE mid IN (" + R.str($.recc) + ") AND receiver='" + R.str($.username) + "'"));
        $.rnum = R.copy($.db.affected_rows());
        R.child(R.slot($, "info")).value = (R.str((R.str("⟪024789⟫") + R.str($.rnum))) + R.str("⟪024786⟫"));
      }
      if (R.bool((R.bool(R.eq("recover", $.mode)) || R.bool(R.eq("del2", $.mode))))) {
        $.mode = "showdel";
      }
      $.messages = R.copy(c.f.init_messages($.mode));
    } else if (R.bool((R.bool(!R.eq(c.f.strpos($.mode, "show"), 0, true)) && R.bool(!R.bool($.info))))) {
      R.child(R.slot($, "info")).value = "⟪024790⟫";
    }
    if (R.bool(R.eq("show", $.mode))) {
      const _loop6Source = $.messages;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.mv = R.copy(_loop6Source[_loop6Key]);
        if (R.bool(!R.bool(R.at($.mv, "rd")))) {
          $.db.query(("UPDATE " + R.str($.gtablepre) + "messages SET rd='1' WHERE receiver='" + R.str($.username) + "' AND rd='0'"));
          break _loop6;
        }
      }
    }
  } catch (_error) {
    if (c.catches(_error, "Throwable")) {
      $.e = _error;
      R.child(R.slot($, "info")).value = R.copy(c.f.account_reward_html($.e.getMessage()));
      if (R.bool(!R.bool(c.instanceOf($.e, "InvalidArgumentException")))) {
        c.f.error_log((R.str("Messages: ") + R.str($.e.getMessage())));
      }
      if (R.bool(!R.eq($.mode, "show", true))) {
        $.mode = "showmail";
      }
      $.messages = R.copy(c.f.init_messages($.mode));
    } else throw _error;
  } finally {
    if (R.bool($.message_locked)) {
      $.db.query("UNLOCK TABLES");
    }
  }
  $.messages = R.copy(c.f.message_disp($.messages));
  if (R.bool(R.eq("show", $.mode))) {
    c.include(c.f.template("message_page"), $, false, false);
  } else {
    $.gamedata = R.record();
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "info").value = R.copy(c.f.implode("<br>", $.info));
    if (R.bool(($.error != null))) {
      R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "error").value = R.copy($.error);
    }
    c.include(c.f.template("messages"), $, false, false);
    R.child(R.child(R.slot($, "gamedata"), "innerHTML"), "messages").value = R.copy(c.f.ob_get_contents());
    $.jgamedata = R.copy(c.f.compatible_json_encode($.gamedata));
    c.f.ob_clean();
    c.emit($.jgamedata);
  }
  return 1;
}
