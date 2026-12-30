// BUFFALO · vn_postitem.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      c.f.define("CURSCRIPT", "vn_postitem");
      c.include("./include/common.inc.php", $, false, true);
      c.include(c.f.config("vnworld", $.gamecfg), $, false, false);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/vnworld/vnmix.func.php")), $, true, false);
      if (R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass))))) {
        c.f.gexit(R.at($._ERROR, "no_login"), "/vn_postitem.php", 10);
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.cuser) + "'")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        c.f.gexit(R.at($._ERROR, "login_check"), "/vn_postitem.php", 13);
      }
      $.udata = R.copy($.db.fetch_array($.result));
      if (R.bool(!R.eq(R.at($.udata, "password"), $.cpass))) {
        c.f.gexit(R.at($._ERROR, "wrong_pw"), "/vn_postitem.php", 15);
      }
      if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
        c.f.gexit(R.at($._ERROR, "user_ban"), "/vn_postitem.php", 16);
      }
      $.gmflag = R.copy((R.bool((R.bool((R.cmp(R.at($.udata, "groupid"), $.vnmix_editor_group) >= 0)) || R.bool(R.eq(R.at($.udata, "username"), $.gamefounder)))) ? 1 : 0));
      $.vmixlog = "";
      $.flag = null;
      $.carr = R.dict(["class", "item", "itm", "⟦i02695⟧", "itmk", "Y", "itme", 0, "itms", 0, "itmsk", ""]);
      if (R.bool(!R.bool(($.vnmode != null)))) {
        $.vnmode = "";
      }
      if (R.bool((R.bool((R.lookup(c.globals._POST, "editid") != null)) || R.bool((R.lookup(c.globals._POST, "editor") != null))))) {
        if (R.bool(!R.eq(R.at(c.globals._POST, "editor"), $.cuser))) {
          c.f.gexit("⟪024833⟫", "/vn_postitem.php", 34);
        }
        $.carr = R.copy(c.f.check_exists_queue_vnmix(R.at(c.globals._POST, "editid"), R.at(c.globals._POST, "editor"), $.gmflag));
        if (R.bool(!R.bool(c.f.is_array($.carr)))) {
          c.f.gexit($.flag, "/vn_postitem.php", 36);
        }
        if (R.bool(R.eq(R.at($.carr, "itms"), $.nosta))) {
          R.child(R.slot($, "carr"), "itms").value = 0;
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.carr, "itmsk"))))) {
          R.child(R.slot($, "carr"), "itmsk_desc").value = R.copy(c.f.parse_skinfo_desc(R.at($.carr, "itmsk"), R.at($.carr, "itmk")));
        } else {
          R.child(R.slot($, "carr"), "itmsk").value = "";
          R.child(R.slot($, "carr"), "itmsk_desc").value = "-";
        }
        $.self_edit_flag = 1;
      }
      if (R.bool(($.exmode != null))) {
        $.exarr = R.copy(c.f.explode("+", $.exmode));
        $.exmode = R.copy(R.at($.exarr, 0));
        $.edit_id = R.int(R.at($.exarr, 1));
        if (R.bool(!R.bool(($.edit_id != null)))) {
          c.f.gexit("⟪024834⟫", "/vn_postitem.php", 57);
        }
        $.earr = R.copy(c.f.check_exists_queue_vnmix($.edit_id, R.at($.udata, "username"), $.gmflag));
        if (R.bool(!R.bool(c.f.is_array($.earr)))) {
          c.f.gexit($.earr, "/vn_postitem.php", 60);
        }
        if (R.bool(R.eq($.exmode, "cs"))) {
          if (R.bool(!R.bool($.gmflag))) {
            c.f.gexit("⟪024835⟫", "/vn_postitem.php", 64);
          }
          if (R.bool(!R.bool(R.lookup($.exarr, 2)))) {
            c.f.gexit("⟪024836⟫", "/vn_postitem.php", 65);
          }
          $.edit_st = R.int(R.at($.exarr, 2));
        }
      }
      $.temp_vn_iteminfo = R.copy((R.bool($.gmflag) ? R.add($.vn_iteminfo, $.vn_gm_iteminfo) : $.vn_iteminfo));
      $.temp_vn_itemspkinfo = R.copy((R.bool($.gmflag) ? R.add($.vn_itemspkinfo, $.vn_gm_itemspkinfo) : $.vn_itemspkinfo));
      if (R.bool($.vnmix_name_assoc)) {
        $.in_file = R.copy(c.f.config("itmlist", $.gamecfg));
        c.include($.in_file, $, false, false);
        $.temp_item_namelist = R.copy($.item_namelist);
      }
    }
    if ((!_jump && R.bool(($.exmode != null)))) {
      if (R.bool(R.eq($.exmode, "ep"))) {
        _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.child(R.slot($, "earr"), (R.str("stf") + R.str($.i))).value = R.copy($[R.str((R.str("vsname") + R.str($.i)))]);
        }
        R.child(R.slot($, "earr"), "itm").value = R.copy($.vrname);
        R.child(R.slot($, "earr"), "itmk").value = R.copy($.vrk);
        R.child(R.slot($, "earr"), "itme").value = R.copy($.vre);
        R.child(R.slot($, "earr"), "itms").value = R.copy($.vrs);
        R.child(R.slot($, "earr"), "itmsk").value = R.copy($.vrsk);
        R.child(R.slot($, "earr"), "class").value = R.copy($.vrck);
        $.flag = R.copy(c.f.check_post_queue_vmix(R.slot($, "earr"), $.gmflag));
        if (R.bool($.flag)) {
          $.vlog = R.copy($.flag);
          _jump = "error_flag"; continue _flow;
        }
        $.db.array_update((R.str($.gtablepre) + "vnmixitem"), $.earr, ("iid = '" + R.str($.edit_id) + "'"));
        if (R.bool($.gmflag)) {
          c.f.vn_adminlog("⟪024837⟫", $.edit_result);
        }
        R.modify(R.slot($, "vlog"), ".", "<span class=\"yellow\">⟪006489⟫</span><br>");
        R.child(R.slot($, "vdata"), "url").value = "vnworld.php?vtips=1";
        _jump = "error_flag"; continue _flow;
      } else if (R.bool(R.eq($.exmode, "dp"))) {
        $.db.query(("DELETE FROM " + R.str($.gtablepre) + "vnmixitem WHERE iid = '" + R.str($.edit_id) + "'"));
        if (R.bool($.gmflag)) {
          c.f.vn_adminlog("⟪024838⟫", $.edit_result);
        }
        $.vlog = "⟪006490⟫<br>";
        R.child(R.slot($, "vdata"), "url").value = "vnworld.php?vtips=2";
        _jump = "error_flag"; continue _flow;
      } else if (R.bool(R.eq($.exmode, "cs"))) {
        if (R.bool(R.eq($.edit_st, 1))) {
          $.flag = R.copy(c.f.check_post_queue_vmix(R.slot($, "earr"), $.gmflag));
          if (R.bool($.flag)) {
            $.vlog = R.copy($.flag);
            _jump = "error_flag"; continue _flow;
          }
          c.f.writeover_vn_mixilst($.earr);
          $.db.query(("DELETE FROM " + R.str($.gtablepre) + "vnmixitem WHERE iid = '" + R.str($.edit_id) + "'"));
          R.child(R.slot($, "vdata"), "url").value = (R.str((R.str("vnworld.php?vtips=3&vcs=") + R.str($.edit_st))) + R.str(""));
        } else {
          $.db.query(("UPDATE " + R.str($.gtablepre) + "vnmixitem SET istatus = '" + R.str($.edit_st) + "' WHERE iid = '" + R.str($.edit_id) + "'"));
          R.child(R.slot($, "vdata"), "url").value = (R.str((R.str("vnworld.php?vtips=4&vcs=") + R.str($.edit_st))) + R.str(""));
        }
        if (R.bool($.gmflag)) {
          c.f.vn_adminlog("⟪024839⟫", $.edit_result, $.edit_st);
        }
        $.vlog = "⟪024840⟫<br>";
        _jump = "error_flag"; continue _flow;
      }
    } else if ((!_jump && R.bool(R.eq($.vnmode, "postmode")))) {
      $.c2 = R.copy(R.at($.udata, "credits2"));
      $.earr = R.record();
      if (R.bool((R.cmp($.c2, $.vnmix_c2_cost) < 0))) {
        $.vlog = (R.str((R.str("<span class=\"red\">⟪024841⟫") + R.str($.vnmix_c2_cost))) + R.str("⟪025703⟫</span><br>"));
        _jump = "error_flag"; continue _flow;
      }
      _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "earr"), (R.str("stf") + R.str($.i))).value = R.copy($[R.str((R.str("vsname") + R.str($.i)))]);
      }
      R.child(R.slot($, "earr"), "itm").value = R.copy($.vrname);
      R.child(R.slot($, "earr"), "itmk").value = R.copy($.vrk);
      R.child(R.slot($, "earr"), "itme").value = R.copy($.vre);
      R.child(R.slot($, "earr"), "itms").value = R.copy($.vrs);
      R.child(R.slot($, "earr"), "itmsk").value = R.copy($.vrsk);
      R.child(R.slot($, "earr"), "class").value = R.copy($.vrck);
      $.flag = R.copy(c.f.check_post_queue_vmix(R.slot($, "earr"), $.gmflag));
      if (R.bool($.flag)) {
        $.vlog = R.copy($.flag);
        _jump = "error_flag"; continue _flow;
      }
      R.child(R.slot($, "earr"), "creator").value = R.copy(R.at($.udata, "username"));
      R.child(R.slot($, "earr"), "istatus").value = 0;
      $.db.array_insert((R.str($.gtablepre) + "vnmixitem"), $.earr);
      R.modify(R.slot($, "c2"), "-", $.vnmix_c2_cost);
      $.db.query(("UPDATE " + R.str($.gtablepre) + "users SET credits2='" + R.str($.c2) + "' WHERE uid='" + R.str($.cid) + "'"));
      R.modify(R.slot($, "vlog"), ".", (R.str((R.str("<span class=\"yellow\">⟪024842⟫") + R.str($.c2))) + R.str("</span><br>")));
      R.child(R.slot($, "vdata"), "url").value = "vnworld.php?vtips=0";
      _jump = "error_flag"; continue _flow;
    } else if (["error_flag"].includes(_jump) || (!_jump && R.bool(!R.bool(!R.bool($.vdata))))) {
      if (_jump === "error_flag") _jump = null;
      if (!_jump) {
        R.child(R.child(R.slot($, "vdata"), "innerHTML"), "vmixprint").value = R.copy($.vlog);
        c.f.ob_clean();
        $.jgamedata = R.copy(c.f.compatible_json_encode($.vdata));
        c.emit($.jgamedata);
        c.f.ob_end_flush();
      }
    } else if (!_jump) {
      c.include(c.f.template("vn_postitem"), $, false, false);
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
