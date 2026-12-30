// BUFFALO · vn_create.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "vnworld");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/vnworld/vncreation.func.php")), $, true, true);
  if (R.bool((R.bool((R.bool((R.bool(!R.bool($.cuser)) || R.bool(!R.bool($.cpass)))) || R.bool(!R.bool($.udata)))) || R.bool(!R.eq(R.at($.udata, "password"), $.cpass, true))))) {
    c.f.gexit(R.at($._ERROR, "no_login"), "/vn_create.php", 6);
  }
  if (R.bool((R.cmp(R.at($.udata, "groupid"), 0) <= 0))) {
    c.f.gexit(R.at($._ERROR, "user_ban"), "/vn_create.php", 7);
  }
  c.f.vncreation_start_session();
  $.vcfg = R.copy(c.f.vncreation_config());
  c.f.vncreation_ensure_table();
  $.vkind = R.copy((R.bool((R.bool((R.lookup(c.globals._GET, "kind") != null)) && R.bool(R.eq(R.at(c.globals._GET, "kind"), "item", true)))) ? "item" : "npc"));
  $.vtitle = R.copy((R.bool(R.eq($.vkind, "npc", true)) ? "⟪003336⟫" : "⟪013177⟫"));
  $.vstatus = R.list(["⟪018246⟫", "⟪006486⟫", "⟪006487⟫"]);
  $.vmessage = R.copy((R.lookup(c.globals._SESSION, "vncreation_message", true) ?? ""));
  R.remove(c.globals._SESSION, "vncreation_message");
  $.verror = false;
  $.vid = 0;
  $.vrow = null;
  $.vinput = R.record();
  $.vquote = null;
  $.vresult = null;
  try {
    $.vid = R.copy(c.f.vncreation_int((R.lookup(c.globals._GET, "id", true) ?? 0), 0, 2147483647));
    $.vrow = R.copy((R.bool($.vid) ? c.f.vncreation_get($.vid) : null));
    if (R.bool((R.bool($.vid) && R.bool((R.bool(!R.bool($.vrow)) || R.bool(!R.eq(R.at($.vrow, "kind"), $.vkind, true))))))) {
      throw c.create("InvalidArgumentException", ["⟪024830⟫"]);
    }
    $.vinput = R.copy((R.bool($.vrow) ? c.f.json_decode(R.at($.vrow, "content"), true) : R.record()));
    if (R.bool(R.eq(R.at(c.globals._SERVER, "REQUEST_METHOD"), "POST", true))) {
      $.vaction = R.copy((R.lookup(c.globals._POST, "action", true) ?? ""));
      $.vtoken = R.copy((R.lookup(c.globals._POST, "token", true) ?? ""));
      $.vstamp = R.copy(c.f.vncreation_check_token($.vtoken, (R.str((R.str((R.str((R.str($.vkind) + R.str(":"))) + R.str($.vid))) + R.str(":"))) + R.str((R.bool(R.eq($.vaction, "reroll", true)) ? "reroll" : "save")))));
      if (R.bool((R.bool($.vrow) && R.bool(!R.eq(R.int(R.at($.vrow, "uid")), R.int(R.at($.udata, "uid")), true))))) {
        throw c.create("InvalidArgumentException", ["⟪024750⟫"]);
      }
      if (R.bool(R.eq($.vaction, "reroll", true))) {
        $.vresult = R.copy(c.f.vncreation_save($.udata, $.vkind, $.vid, $.vaction, R.dict(["slot", R.copy((R.lookup(c.globals._POST, "slot", true) ?? ""))]), $.vstamp, $.vcfg));
      } else {
        $.vinput = R.copy((R.lookup(c.globals._POST, "data", true) ?? R.record()));
        if (R.bool(R.eq($.vaction, "quote", true))) {
          $.vdata = R.copy(c.f.vncreation_normalize($.vkind, $.vinput, $.vcfg));
          $.vquote = R.copy(c.f.vncreation_edit_cost($.vkind, $.vdata, (R.bool($.vrow) ? c.f.json_decode(R.at($.vrow, "content"), true) : null), $.vcfg));
        } else {
          $.vresult = R.copy(c.f.vncreation_save($.udata, $.vkind, $.vid, $.vaction, $.vinput, $.vstamp, $.vcfg));
        }
      }
      if (R.bool(($.vresult != null))) {
        R.remove(R.at(c.globals._SESSION, "vncreation_forms"), $.vtoken);
        R.child(R.slot(c.globals, "_SESSION"), "vncreation_message").value = (R.str((R.str((R.str((R.str("⟪024831⟫ ") + R.str(R.at($.vresult, "cost")))) + R.str(" ⟪024832⟫ "))) + R.str(R.at($.vresult, "balance")))) + R.str(" ⟪017386⟫"));
        c.f.session_write_close();
        c.f.header((R.str((R.str((R.str("Location: vn_create.php?kind=") + R.str($.vkind))) + R.str("&id="))) + R.str(R.at($.vresult, "id"))), true, 303);
        c.exit(null);
      }
    }
  } catch (_error) {
    if (c.catches(_error, "Exception")) {
      $.e = _error;
      $.vmessage = R.copy($.e.getMessage());
      $.verror = true;
      if (R.bool(!R.bool($.vrow))) {
        $.vid = 0;
      }
    } else throw _error;
  }
  $.vmode = R.copy((R.bool((R.bool((R.lookup(c.globals._GET, "mode") != null)) && R.bool(c.f.is_scalar(R.at(c.globals._GET, "mode"))))) ? R.str(R.at(c.globals._GET, "mode")) : ""));
  $.vpostmode = (R.bool((R.bool((R.bool(R.eq($.vmode, "post", true)) || R.bool(R.eq($.vmode, "edit", true)))) || R.bool((R.cmp($.vid, 0) > 0)))) || R.bool(R.eq(R.at(c.globals._SERVER, "REQUEST_METHOD"), "POST", true)));
  $.vnotice = R.copy((R.bool(R.eq($.vkind, "npc", true)) ? R.at($.vcfg, "npc_notice") : R.at($.vcfg, "item_notice")));
  $.vtop_tips = R.copy((R.bool(R.eq($.vkind, "npc", true)) ? R.at($.vcfg, "npc_tips") : R.at($.vcfg, "item_tips")));
  $.vcanedit = (R.bool(R.at($.vcfg, "enabled")) && R.bool((R.bool(!R.bool($.vid)) || R.bool((R.bool($.vrow) && R.bool(R.eq(R.int(R.at($.vrow, "uid")), R.int(R.at($.udata, "uid")), true)))))));
  $.vform = R.copy(c.f.vncreation_form_data($.vkind, $.vinput, $.vcfg));
  $.vold_data = R.copy((R.bool($.vrow) ? c.f.json_decode(R.at($.vrow, "content"), true) : null));
  $.vlines = R.copy((R.bool($.vrow) ? c.f.vncreation_describe($.vkind, $.vold_data, $.vcfg) : R.record()));
  $.vformtoken = R.copy((R.bool((R.bool($.vpostmode) && R.bool($.vcanedit))) ? c.f.vncreation_form_token((R.str((R.str((R.str($.vkind) + R.str(":"))) + R.str($.vid))) + R.str(":save")), $.vrow) : ""));
  $.vrerolls = R.record();
  if (R.bool((R.bool((R.bool((R.bool($.vpostmode) && R.bool($.vcanedit))) && R.bool($.vrow))) && R.bool(R.eq($.vkind, "npc", true))))) {
    const _loop1Source = R.at($.vold_data, "equip");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.vslot = _loop1Key;
      $.vpart = R.copy(_loop1Source[_loop1Key]);
      if (R.bool((R.cmp(R.at($.vpart, "tier"), 1) > 0))) {
        R.child(R.slot($, "vrerolls"), $.vslot).value = R.dict([
          "label", R.copy(R.at(R.at($.vcfg, "equip_slots"), $.vslot)),
          "cost", (R.num(R.at($.vpart, "tier")) * R.num(R.at($.vcfg, "reroll_cost"))),
          "token", R.copy(c.f.vncreation_form_token((R.str((R.str((R.str($.vkind) + R.str(":"))) + R.str($.vid))) + R.str(":reroll")), $.vrow))
        ]);
      }
    }
  }
  if (R.bool($.vrow)) {
    $.vrow = R.copy(c.f.vncreation_format_record($.vrow, $.vcfg));
  }
  $.vinitial_quote = R.copy((R.bool(!R.eq($.vquote, null, true)) ? $.vquote : (R.bool($.vrow) ? 0 : (R.bool(R.eq($.vkind, "npc", true)) ? R.at(R.at(R.at($.vcfg, "npc_levels"), R.at($.vform, "level")), "cost") : R.at($.vcfg, "item_base")))));
  $.vjs_cfg = R.copy(c.f.json_encode(R.dict([
    "kind", R.copy($.vkind),
    "max_sk", R.copy(R.at($.vcfg, "max_sk")),
    "item_base", R.copy(R.at($.vcfg, "item_base")),
    "bag_base", R.copy(R.at($.vcfg, "bag_base")),
    "effect_cost", R.copy(R.at($.vcfg, "effect_cost")),
    "durability_cost", R.copy(R.at($.vcfg, "durability_cost")),
    "attribute_cost", R.copy(R.at($.vcfg, "attribute_cost")),
    "infinite_cost", R.copy(R.at($.vcfg, "infinite_cost")),
    "reroll_cost", R.copy(R.at($.vcfg, "reroll_cost")),
    "npc_levels", R.copy(R.at($.vcfg, "npc_levels")),
    "equip_levels", R.copy(R.at($.vcfg, "equip_levels")),
    "equip_slots", R.copy(c.f.array_keys(R.at($.vcfg, "equip_slots"))),
    "old", R.copy($.vold_data)
  ]), R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_HEX_TAG")), "|", c.constant("JSON_HEX_AMP"))));
  $.temp_item_namelist = R.record();
  if (R.bool((R.bool((R.bool($.vpostmode) && R.bool($.vcanedit))) && R.bool(R.at($.vcfg, "name_assoc"))))) {
    $.in_file = R.copy(c.f.config("itmlist", $.gamecfg));
    if (R.bool(c.f.file_exists($.in_file))) {
      c.include($.in_file, $, false, false);
      if (R.bool((R.bool(($.item_namelist != null)) && R.bool(c.f.is_array($.item_namelist))))) {
        $.temp_item_namelist = R.copy($.item_namelist);
      }
    }
  }
  $.vpage = R.copy((R.bool((R.bool((R.lookup(c.globals._GET, "page") != null)) && R.bool(c.f.is_scalar(R.at(c.globals._GET, "page"))))) ? c.f.max(0, c.f.min(100000, R.int(R.at(c.globals._GET, "page")))) : 0));
  $.vprevpage = (R.num($.vpage) - R.num(1));
  $.vnextpage = R.add($.vpage, 1);
  $.voffset = (R.num($.vpage) * R.num(20));
  $.vlist = R.record();
  if (R.bool(!R.bool($.vpostmode))) {
    $.vquery = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "vncreation WHERE kind='" + R.str($.vkind) + "' ORDER BY id DESC LIMIT " + R.str($.voffset) + ",21")));
    _loop2: while (R.bool(($.vrecord = R.copy($.db.fetch_array($.vquery))))) {
      c.tick();
      R.child(R.slot($, "vlist")).value = R.copy(c.f.vncreation_format_record($.vrecord, $.vcfg));
    }
  }
  $.vnext = (R.cmp(c.f.count($.vlist), 20) > 0);
  if (R.bool($.vnext)) {
    c.f.array_pop(R.slot($, "vlist"));
  }
  c.f.session_write_close();
  c.include(c.f.template("vn_creation"), $, false, false);
  return 1;
}
