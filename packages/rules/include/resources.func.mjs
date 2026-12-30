// BUFFALO · include/resources.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("get_ruleset_plain_resource_file", function rule_get_ruleset_plain_resource_file(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["filename"]);
    if (R.bool(c.f.function_exists("get_current_ruleset_id"))) {
      $.ruleset_id = R.copy(c.f.get_current_ruleset_id());
      if (R.bool(!R.bool(!R.bool($.ruleset_id)))) {
        $.ruleset_file = (R.str((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/"))) + R.str($.ruleset_id))) + R.str("/"))) + R.str($.filename));
        if (R.bool(c.f.file_exists($.ruleset_file))) {
          return $.ruleset_file;
        }
      }
    }
    return (R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/"))) + R.str($.filename));
    return null;
  });
  c.declare("get_equip_list", function rule_get_equip_list(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (_args.length <= 0) $.mode = 0;
    $.equip_list = R.list(["wep", "wep2", "arb", "arh", "ara", "arf", "art"]);
    $.equip_list2 = R.dict(["W", "wep", "DB", "arb", "DH", "arh", "DA", "ara", "DF", "arf", "A", "art"]);
    if (R.bool($.mode)) {
      return $.equip_list2;
    }
    return $.equip_list;
    return null;
  });
  c.declare("get_mixinfo", function rule_get_mixinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include(c.f.config("mixitem", $.gamecfg), $, false, false);
      if (R.bool(c.f.file_exists(c.f.config("vnmixitem", $.gamecfg)))) {
        c.include(c.f.config("vnmixitem", $.gamecfg), $, false, false);
      }
      if (R.bool(!R.bool(!R.bool($.vn_mixinfo)))) {
        $.mixinfo = R.copy(c.f.array_merge($.mixinfo, $.vn_mixinfo));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "random_mixlist"))))) {
        $.mixinfo = R.copy(c.f.array_merge($.mixinfo, R.at($.gamevars, "random_mixlist")));
      }
      return $.mixinfo;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_syncmixinfo", function rule_get_syncmixinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.file = R.copy(c.f.config("synitem", $.gamecfg));
      $.slist = R.copy(c.f.openfile($.file));
      $.n = R.copy(c.f.count($.slist));
      $.prp_res = R.record();
      _loop1: for (($.i = 0); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "prp_res")).value = R.copy(c.f.explode(",", R.at($.slist, $.i)));
      }
      return $.prp_res;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_overlaymixinfo", function rule_get_overlaymixinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.file = R.copy(c.f.config("overlay", $.gamecfg));
      $.olist = R.copy(c.f.openfile($.file));
      $.n = R.copy(c.f.count($.olist));
      $.prp_res = R.record();
      _loop2: for (($.i = 0); R.bool(((R.cmp($.i, $.n) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "prp_res")).value = R.copy(c.f.explode(",", R.at($.olist, $.i)));
      }
      return $.prp_res;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_addnpcinfo", function rule_get_addnpcinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("addnpc", $.gamecfg), $, false, false);
      $.quest_npc_file = R.copy(c.f.get_ruleset_plain_resource_file("addnpc_quest_1.php"));
      if (R.bool(c.f.file_exists($.quest_npc_file))) {
        c.include($.quest_npc_file, $, false, false);
        if (R.bool((R.bool(!R.bool(!R.bool($.quest_anpcinfo))) && R.bool(c.f.is_array($.quest_anpcinfo))))) {
          const _loop3Source = $.quest_anpcinfo;
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.qtype = _loop3Key;
            $.qinfo = R.copy(_loop3Source[_loop3Key]);
            if (R.bool(!R.bool((R.lookup($.anpcinfo, $.qtype) != null)))) {
              R.child(R.slot($, "anpcinfo"), $.qtype).value = R.copy($.qinfo);
              continue _loop3;
            }
            if (R.bool((R.bool((R.lookup($.qinfo, "sub") != null)) && R.bool(c.f.is_array(R.at($.qinfo, "sub")))))) {
              if (R.bool(!R.bool(R.lookup(R.lookup($.anpcinfo, $.qtype, true), "sub")))) {
                R.child(R.child(R.slot($, "anpcinfo"), $.qtype), "sub").value = R.record();
              }
              R.child(R.child(R.slot($, "anpcinfo"), $.qtype), "sub").value = R.copy(c.f.array_merge(R.at(R.at($.anpcinfo, $.qtype), "sub"), R.at($.qinfo, "sub")));
            }
          }
        }
      }
      return $.anpcinfo;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_npcinit", function rule_get_npcinit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("npc", $.gamecfg), $, false, false);
      return $.npcinit;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_achtype", function rule_get_achtype(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (_args.length <= 0) $.mode = 0;
    c.include(c.f.config("achievement", 1), $, false, false);
    if (R.bool($.mode)) {
      return $.diary_type;
    }
    return $.ach_type;
    return null;
  });
  c.declare("get_hidden_achtype", function rule_get_hidden_achtype(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.include(c.f.config("achievement", 1), $, false, false);
    return $.hidden_ach_type;
    return null;
  });
  c.declare("get_achlist", function rule_get_achlist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["a"]);
    if (_args.length <= 0) $.a = null;
    c.include(c.f.config("achievement", 1), $, false, false);
    if (R.bool((R.bool(($.a != null)) && R.bool((R.lookup($.ach_list, $.a) != null))))) {
      return R.at($.ach_list, $.a);
    }
    return $.ach_list;
    return null;
  });
  c.declare("get_set_items", function rule_get_set_items(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.include(c.f.config("setitems", 1), $, false, false);
    return $.set_items;
    return null;
  });
  c.declare("get_set_items_info", function rule_get_set_items_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.include(c.f.config("setitems", 1), $, false, false);
    return $.set_items_info;
    return null;
  });
  c.declare("get_questcfg", function rule_get_questcfg(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.questcfg = R.record();
    $.questcfg_global = R.record();
    $.quest_file = R.copy(c.f.get_ruleset_plain_resource_file("questcfg_1.php"));
    if (R.bool(c.f.file_exists($.quest_file))) {
      c.include($.quest_file, $, false, false);
    }
    return R.list([R.copy($.questcfg), R.copy($.questcfg_global)]);
    return null;
  });
  c.declare("get_questiteminfo", function rule_get_questiteminfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.questiteminfo = R.record();
    $.quest_item_file = R.copy(c.f.get_ruleset_plain_resource_file("questitem_1.php"));
    if (R.bool(c.f.file_exists($.quest_item_file))) {
      c.include($.quest_item_file, $, false, false);
    }
    return $.questiteminfo;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
