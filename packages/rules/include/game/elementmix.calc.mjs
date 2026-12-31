import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/elementmix.calc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("get_clbskill_emgain_r", function rule_get_clbskill_emgain_r(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ev","data"], [1]);
    try {
      if (R.bool(!R.bool(c.f.check_skill_unlock("c20_fertile", $.data)))) {
        $.sk = "c20_fertile";
        $.sk_lvl = R.copy(c.f.get_skilllvl($.sk, $.data));
        $.sk_var = R.copy(c.f.rand(0, c.f.get_skillvars($.sk, "emsgain", $.sk_lvl)));
        if (R.bool(!R.bool(!R.bool($.sk_var)))) {
          $.ev = R.copy(c.f.ceil((R.num($.ev) * R.num(R.add(1, R.arithmetic($.sk_var, "/", 100))))));
        }
      }
      return $.ev;
      return null;
    } finally { R.release($); }
  });
  c.declare("split_to_elements_filter", function rule_split_to_elements_filter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["i"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool($.i)) {
        if (R.bool((R.bool((R.bool(!R.bool(c.f.is_array(R.at($.i, "itmk")))) && R.bool(c.f.in_array(R.at($.i, "itmk"), $.no_itmk_to_e_list)))) || R.bool((R.bool(c.f.is_array(R.at($.i, "itmk"))) && R.bool(c.f.array_intersect(R.at($.i, "itmk"), $.no_itmsk_to_e_list))))))) {
          return 1;
        }
        const _loop1Source = $.no_itm_to_e_list;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.no_itm = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(c.objects.has(R.at($.i, "itm"), $.no_itm))) {
            return 1;
          }
        }
        if (R.bool(R.at($.i, "itmsk"))) {
          $.tmp_itmsk_arr = R.copy(c.f.get_itmsk_array(R.at($.i, "itmsk")));
          if (R.bool(c.f.array_intersect($.tmp_itmsk_arr, $.no_itmsk_to_e_list))) {
            return 1;
          }
        }
        return 0;
      }
      return 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("esplit_vip_things", function rule_esplit_vip_things(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ev_arr","edata","data","spt"], [2]);
    if (_args.length <= 3) $.spt = "corpse";
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool($.ev_arr))) {
        $.ev_arr = R.dict([0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0]);
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "rand_emixfixres")))) {
        R.child(R.slot($, "gamevars"), "rand_emixfixres").value = R.copy(c.f.esp_spawn_rand_emixfixres());
      }
      if (R.bool(R.eq($.spt, "corpse"))) {
        $.e_list = R.copy(R.at($.split_spcorpse_fix, R.at($.edata, "type")));
        if (R.bool(c.f.is_array($.e_list))) {
          $.e_list = R.copy(R.at($.e_list, R.at($.edata, "name")));
        }
      } else {
        $.e_list = R.copy(R.at($.split_itm_fix, R.at($.edata, "itm")));
      }
      $.e_list = R.copy(c.f.explode("-", c.f.str_replace("r_", "", $.e_list)));
      $.erkey = R.copy(R.at($.e_list, 0));
      $.eskey = R.copy(R.at($.e_list, 1));
      if (R.bool(R.eq($.eskey, "r"))) {
        $.eskey = R.copy(c.f.array_rand(R.at(R.at(R.at($.gamevars, "rand_emixfixres"), $.erkey), "stuff")));
      }
      $.earr = R.copy(R.at(R.at(R.at(R.at($.gamevars, "rand_emixfixres"), $.erkey), "stuff"), $.eskey));
      $.esid = R.copy(R.at($.earr, 0));
      $.esnum = R.copy(R.at($.earr, 1));
      if (R.bool(R.eq($.spt, "corpse"))) {
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementCorpseClue",{body:R.str(R.at($.typeinfo,R.at($.edata,"type"))),amount:'<span class="red">'+R.str($.esnum)+'</span>',element:R.str(R.at($.elements_info,$.esid))}))+'</span>'+"<br>");
      } else {
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementItemClue",{item:R.str(R.at($.edata,"itm")),amount:'<span class="red">'+R.str($.esnum)+'</span>',element:R.str(R.at($.elements_info,$.esid))}))+'</span>'+"<br>");
      }
      if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd", true), (R.str("h") + R.str($.erkey)), true), (R.str("s") + R.str($.eskey)))))) {
        R.child(R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "hd"), (R.str("h") + R.str($.erkey))), (R.str("s") + R.str($.eskey))).value = 1;
      }
      R.modify(R.child(R.slot($, "ev_arr"), $.esid), "+", $.esnum);
      return $.ev_arr;
      return null;
    } finally { R.release($); }
  });
  c.declare("esplit_get_values_by_iarr", function rule_esplit_get_values_by_iarr(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["iarr","ev_arr","data"], [2]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool($.ev_arr))) {
        $.ev_arr = R.dict([0, 0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0]);
      }
      const _loop2Source = $.iarr;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.i = _loop2Key;
        $.t = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.lookup($.split_itm_fix, R.at($.t, "itm")) != null))) {
          if (R.bool((R.bool(!R.bool(c.f.is_array(R.at($.split_itm_fix, R.at($.t, "itm"))))) && R.bool(R.eq(c.f.strpos(R.at($.split_itm_fix, R.at($.t, "itm")), "r_"), 0, true))))) {
            c.f.esplit_vip_things($.ev_arr, $.t, R.slot($, "data"), "itm");
            continue _loop2;
          } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.split_itm_fix, R.at($.t, "itm"), true), "spitm"))))) {
            if (R.bool((R.lookup($.ev_arr, "spitm") != null))) {
              R.remove($.ev_arr, "spitm");
            }
            R.child(R.slot($, "ev_arr"), "spitm").value = R.copy(R.at(R.at($.split_itm_fix, R.at($.t, "itm")), "spitm"));
            continue _loop2;
          } else {
            const _loop3Source = R.at($.split_itm_fix, R.at($.t, "itm"));
            _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
              c.tick();
              $.ekey = _loop3Key;
              $.ev = R.copy(_loop3Source[_loop3Key]);
              R.modify(R.child(R.slot($, "ev_arr"), $.ekey), "+", $.ev);
            }
          }
          continue _loop2;
        }
        if (R.bool((R.bool(!R.eq(c.objects.position(R.at($.t, "itm"), "cube"), false, true)) || R.bool(!R.eq(c.objects.position(R.at($.t, "itm"), "jewelCube"), false, true))))) {
          $.ev = R.copy((R.bool(!R.eq(c.objects.position(R.at($.t, "itm"), "jewelCube"), false, true)) ? 1000 : 400));
          $.ekey = R.copy(c.f.rand(0, 5));
          R.modify(R.child(R.slot($, "ev_arr"), $.ekey), "+", $.ev);
          continue _loop2;
        }
        if (R.bool(c.f.split_to_elements_filter($.t))) {
          continue _loop2;
        }
        $.ekey = R.copy((R.bool((R.lookup($.flip_d_tag, R.at($.t, "itmk")) != null)) ? R.at($.flip_d_tag, R.at($.t, "itmk")) : c.f.array_rand($.elements_info)));
        $.ev = R.copy(c.f.esplit_calc_itm_value(R.at($.t, "itmk"), R.at($.t, "itme"), R.at($.t, "itms"), R.slot($, "data")));
        R.modify(R.child(R.slot($, "ev_arr"), $.ekey), "+", $.ev);
        if (R.bool(!R.bool(!R.bool(R.lookup($.t, "itmsk"))))) {
          R.child(R.slot($, "t"), "itmsk").value = R.copy(c.f.get_itmsk_array(R.at($.t, "itmsk")));
          const _loop4Source = R.at($.t, "itmsk");
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.tsk = R.copy(_loop4Source[_loop4Key]);
            $.ekey = R.copy((R.bool((R.lookup($.flip_s_tag, $.tsk) != null)) ? R.at($.flip_s_tag, $.tsk) : c.f.array_rand($.elements_info)));
            if (R.bool(($.ekey != null))) {
              $.ev = R.copy(c.f.emix_calc_subtag_value($.tsk, R.at($.t, "itme"), R.at($.t, "itmk"), R.slot($, "data")));
              R.modify(R.child(R.slot($, "ev_arr"), $.ekey), "+", $.ev);
            }
          }
        }
      }
      return $.ev_arr;
      return null;
    } finally { R.release($); }
  });
  c.declare("esplit_calc_itm_value", function rule_esplit_calc_itm_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dom","itme","itms","data"], [3]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool((R.lookup($.split_itmk_r, $.dom) != null))) {
        $.evr = R.copy(R.at($.split_itmk_r, $.dom));
      } else {
        $.dom = R.copy(c.f.filter_itemkind($.dom));
        $.evr = R.copy((R.bool((R.lookup($.split_itmk_r, $.dom) != null)) ? R.at($.split_itmk_r, $.dom) : $.split_default_itmk_r));
      }
      if (R.bool(R.eq($.itms, $.nosta))) {
        $.itms = 0;
      }
      $.ev = (R.num($.evr) * R.num(R.arithmetic(R.add($.itme, $.itms), "/", 2)));
      return $.ev;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_calc_subtag_value", function rule_emix_calc_subtag_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sub","itme","itmk","data"], [3]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "ex_base_dmg"), R.slot(c.globals, "ex_base_dmg"));
      R.alias(R.slot($, "ex_wep_dmg"), R.slot(c.globals, "ex_wep_dmg"));
      R.alias(R.slot($, "ex_max_dmg"), R.slot(c.globals, "ex_max_dmg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.sub_value = R.copy((R.bool((R.lookup($.split_itmsk_fix, $.sub) != null)) ? R.at($.split_itmsk_fix, $.sub) : $.split_default_itmsk_fix));
      if (R.bool(c.f.is_array($.sub_value))) {
        $.sub_value = R.copy((R.bool((R.lookup($.sub_value, $.itmk) != null)) ? R.at($.sub_value, $.itmk) : R.at($.sub_value, "default")));
      }
      if (R.bool((R.bool((R.bool(c.f.array_key_exists($.sub, $.ex_wep_dmg)) && R.bool(R.eq(c.f.strpos($.itmk, "W"), 0, true)))) && R.bool(!R.bool(!R.bool($.itme)))))) {
        $.ex_dmg = R.add(R.at($.ex_base_dmg, $.sub), R.arithmetic($.itme, "/", R.at($.ex_wep_dmg, $.sub)));
        $.ex_dmg = R.copy((R.bool(R.eq(R.at($.ex_max_dmg, $.sub), 0)) ? $.ex_dmg : c.f.min($.ex_dmg, R.at($.ex_max_dmg, $.sub))));
        $.sub_value = R.copy(c.f.max($.ex_dmg, $.sub_value));
        if (R.bool((R.bool(R.eq($.sub, "d")) && R.bool(!R.eq(c.f.strpos($.itmk, "D"), false, true))))) {
          $.sub_value = R.copy(c.f.round((R.num($.sub_value) * R.num(0.33))));
        }
      }
      return $.sub_value;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_check_fix_result", function rule_emix_check_fix_result(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","data"], [2]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      const _loop5Source = $.emix_fixlist;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.ffkey = _loop5Key;
        $.femix = R.copy(_loop5Source[_loop5Key]);
        if (R.bool(R.eq(c.f.count(R.at($.femix, "stuff")), c.f.count($.emlist)))) {
          $.fix_flag = 1;
          const _loop6Source = R.at($.femix, "stuff");
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.fkey = _loop6Key;
            $.farr = R.copy(_loop6Source[_loop6Key]);
            if (R.bool((R.bool(!R.eq(R.at($.farr, 0), R.at($.emlist, $.fkey))) || R.bool(!R.eq(R.at($.farr, 1), R.at($.emnums, $.fkey)))))) {
              $.fix_flag = 0;
              break _loop6;
            }
          }
          if (R.bool(R.eq($.fix_flag, 1))) {
            $.fix_flag = R.copy(R.at($.femix, "result"));
            if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "d", true), (R.str("d") + R.str($.ffkey)))))) {
              R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "d"), (R.str("d") + R.str($.ffkey))).value = 1;
            }
            break _loop5;
          }
        }
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "rand_emixfixres")))) {
        R.child(R.slot($, "gamevars"), "rand_emixfixres").value = R.copy(c.f.esp_spawn_rand_emixfixres());
      }
      if (R.bool(R.eq($.fix_flag, 0))) {
        const _loop7Source = R.at($.gamevars, "rand_emixfixres");
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.fkkey = _loop7Key;
          $.femix = R.copy(_loop7Source[_loop7Key]);
          if (R.bool(R.eq(c.f.count(R.at($.femix, "stuff")), c.f.count($.emlist)))) {
            $.fix_flag = 1;
            const _loop8Source = R.at($.femix, "stuff");
            _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
              c.tick();
              $.fkey = _loop8Key;
              $.farr = R.copy(_loop8Source[_loop8Key]);
              if (R.bool((R.bool(!R.eq(R.at($.farr, 0), R.at($.emlist, $.fkey))) || R.bool(!R.eq(R.at($.farr, 1), R.at($.emnums, $.fkey)))))) {
                $.fix_flag = 0;
                break _loop8;
              }
            }
            if (R.bool(R.eq($.fix_flag, 1))) {
              $.fix_flag = R.copy(R.at(R.at($.rand_emix_fixlist, $.fkkey), "result"));
              break _loop7;
            }
          }
        }
      }
      if (R.bool(!R.bool(!R.bool($.fix_flag)))) {
        R.modify(R.slot($, "log"), ".", "<br>⟪019824⟫<br>⟪019825⟫<br><br>");
        $.itm0 = R.copy(R.at($.fix_flag, 0));
        $.itmk0 = R.copy(R.at($.fix_flag, 1));
        $.itmsk0 = R.copy(R.at($.fix_flag, 4));
        $.itme0 = R.copy(R.at($.fix_flag, 2));
        $.itms0 = R.copy(R.at($.fix_flag, 3));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget();
        c.f.addnews($.now, "emix_success", $.name, R.at($.fix_flag, 0));
        return 1;
      }
      return $.fix_flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_check_mix_luck", function rule_emix_check_mix_luck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["downfix","upfix"]);
    if (_args.length <= 0) $.downfix = 0;
    if (_args.length <= 1) $.upfix = 0;
    $.emix_dice = (R.num(R.add(c.f.rand(1, 100), $.upfix)) - R.num($.downfix));
    const _loop9Test = $.emix_dice;
    _loop9: switch (true) {
      case R.eq(_loop9Test, (R.cmp($.emix_dice, 5) <= 0)): {
        $.emix_flag = 4;
        break _loop9;
      }
      case R.eq(_loop9Test, (R.cmp($.emix_dice, 15) <= 0)): {
        $.emix_flag = 3;
        break _loop9;
      }
      case R.eq(_loop9Test, (R.cmp($.emix_dice, 50) <= 0)): {
        $.emix_flag = 2;
        break _loop9;
      }
      case R.eq(_loop9Test, (R.cmp($.emix_dice, 96) <= 0)): {
        $.emix_flag = 1;
        break _loop9;
      }
      default: {
        $.emix_flag = (-R.num(2));
      }
    }
    return $.emix_flag;
    return null;
  });
  c.declare("emix_get_domtags", function rule_emix_get_domtags(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","domkey","data"], [3]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      $.tags = R.record();
      const _loop10Source = $.domkey;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.key = R.copy(_loop10Source[_loop10Key]);
        $.tag = R.copy(R.at(R.at($.temp_etags, R.at($.emlist, $.key)), "dom"));
        if (R.bool(c.f.is_array($.tag))) {
          $.f = R.copy(c.f.fmod(R.at($.emnums, $.key), 2));
          $.f = R.copy((R.bool($.f) ? 0 : 1));
          $.tag = R.copy(R.at($.tag, $.f));
        }
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "elements", true), "tags", true), R.at($.emlist, $.key), true), "dom", true), $.f)))) {
          R.child(R.child(R.child(R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "elements"), "tags"), R.at($.emlist, $.key)), "dom"), $.f).value = 1;
        }
        R.child(R.slot($, "tags")).value = R.copy($.tag);
      }
      return $.tags;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_spawn_itmk", function rule_emix_spawn_itmk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["dom_tags","emix_flag"]);
    if (_args.length <= 1) $.emix_flag = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      $.emix_itmk = "";
      $.obbs_fix = 0;
      if (R.bool($.emix_flag)) {
        $.obbs_fix = (R.num($.emix_flag) * R.num(10));
      }
      if (R.bool((R.cmp(c.f.count($.dom_tags), 1) > 0))) {
        $.mixflag = false;
        const _loop11Source = $.dommix_list;
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.mkey = _loop11Key;
          $.minfo = R.copy(_loop11Source[_loop11Key]);
          if (R.bool((R.bool((R.bool(!R.bool(c.f.array_diff($.dom_tags, R.at($.minfo, "stuff")))) && R.bool(!R.bool(c.f.array_diff(R.at($.minfo, "stuff"), $.dom_tags))))) && R.bool(R.eq(c.f.count($.dom_tags), c.f.count(R.at($.minfo, "stuff"))))))) {
            if (R.bool((R.bool(R.at($.minfo, "obbs")) && R.bool((R.cmp((R.num(c.f.rand(0, 100)) - R.num($.obbs_fix)), R.at($.minfo, "obbs")) > 0))))) {
              continue _loop11;
            }
            $.emix_itmk = R.copy(R.at($.minfo, "result"));
            $.mixflag = true;
            if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "dd", true), (R.str("dd") + R.str($.mkey)))))) {
              R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "dd"), (R.str("dd") + R.str($.mkey))).value = 1;
            }
            break _loop11;
          }
        }
        if (R.bool(!R.bool($.mixflag))) {
          $.emix_itmk = R.copy(R.at($.dom_tags, c.f.array_rand($.dom_tags)));
        }
      } else {
        $.emix_itmk = R.copy(R.at($.dom_tags, 0));
      }
      return $.emix_itmk;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_calc_maxenum", function rule_emix_calc_maxenum(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.max_enum = R.copy((R.bool((R.cmp($.lvl, 31) < 0)) ? c.f.ceil(R.add($.max_emix_itme_start, (R.num((R.num($.max_emix_itme_up) * R.num($.lvl))) * R.num(R.arithmetic((R.num(255) - R.num($.lvl)), "/", 255))))) : c.f.ceil(R.add($.max_emix_itme_start, (R.num(R.add($.max_emix_itme_up, $.lvl)) * R.num($.lvl))))));
      return $.max_enum;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_spawn_itmes", function rule_emix_spawn_itmes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","domkey","eitmemax","eitmesr","total_enum","emix_itmk","data","emix_flag"], [0,1,5,7]);
    if (_args.length <= 8) $.emix_flag = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.max_enum = R.copy(c.f.emix_calc_maxenum(R.slot($, "data")));
      $.max_enum = R.copy(c.f.ceil(R.arithmetic((R.num($.max_enum) * R.num($.eitmemax)), "/", 100)));
      $.max_enum = R.copy(c.f.min($.max_enum, $.total_enum));
      if (R.bool((R.cmp($.max_enum, 2) < 0))) {
        return 0;
      }
      const _loop12Source = $.emnums;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.ekey = _loop12Key;
        $.enum = R.copy(_loop12Source[_loop12Key]);
        $.tmp_cost = R.copy(c.f.round((R.num($.max_enum) * R.num(R.arithmetic($.enum, "/", $.total_enum)))));
        R.modify(R.child(R.slot($, "emnums"), $.ekey), "-", $.tmp_cost);
      }
      R.modify(R.slot($, "total_enum"), "-", $.max_enum);
      if (R.bool((R.bool(!R.eq($.emix_flag, 4)) && R.bool((R.bool((R.cmp($.eitmesr, 80) >= 0)) || R.bool((R.cmp($.eitmesr, 20) <= 0))))))) {
        $.dice = R.copy(c.f.rand(0, 99));
        $.obbs = R.copy((R.bool((R.cmp($.eitmesr, 80) >= 0)) ? (R.num(21) - R.num((R.num(100) - R.num($.eitmesr)))) : (R.num(21) - R.num($.eitmesr))));
        if (R.bool((R.cmp($.dice, $.obbs) < 0))) {
          return 0;
        }
      }
      $.itmer = R.copy($.eitmesr);
      $.itmsr = (R.num(100) - R.num($.eitmesr));
      $.eitme = R.copy((R.bool(R.eq($.emix_flag, 4)) ? $.max_enum : c.f.ceil((R.num(R.arithmetic((R.num($.max_enum) * R.num($.itmer)), "/", 100)) * R.num(R.add(R.arithmetic($.emix_flag, "/", 10), 1))))));
      $.eitms = R.copy((R.bool(R.eq($.emix_flag, 4)) ? "∞" : c.f.ceil((R.num(R.arithmetic((R.num($.max_enum) * R.num($.itmsr)), "/", 100)) * R.num(R.add(R.arithmetic($.emix_flag, "/", 10), 1))))));
      if (R.bool(R.eq(c.f.strpos($.emix_itmk, "D"), 0, true))) {
        if (R.bool(R.eq($.emix_flag, (-R.num(2))))) {
          $.eitms = "∞";
        }
        if (R.bool(R.eq($.emix_flag, 4))) {
          $.eitms = R.copy(c.f.max($.eitme, $.eitms));
          $.eitme = R.copy($.eitms);
        }
      }
      if (R.bool((R.bool((R.bool((R.bool(R.eq(c.f.strpos($.emix_itmk, "M"), 0, true)) || R.bool(R.eq(c.f.strpos($.emix_itmk, "HM"), 0, true)))) || R.bool(R.eq(c.f.strpos($.emix_itmk, "HT"), 0, true)))) || R.bool(R.eq(c.f.strpos($.emix_itmk, "V"), 0, true))))) {
        $.eitme = R.copy(c.f.min($.lvl, c.f.floor(R.arithmetic($.eitme, "/", $.lvl))));
        $.eitms = R.copy(c.f.min(c.f.ceil(c.f.sqrt($.lvl)), c.f.floor(R.arithmetic($.eitms, "/", $.lvl))));
      }
      if (R.bool((R.bool(!R.bool($.eitme)) || R.bool(!R.bool($.eitms))))) {
        return 0;
      }
      return R.list([R.copy($.eitme), R.copy($.eitms)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_get_subtags", function rule_emix_get_subtags(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","emix_itme","emix_itmk","data","emix_flag"], [4]);
    if (_args.length <= 5) $.emix_flag = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.subtags = R.record();
      const _loop13Source = $.emlist;
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.ekey = _loop13Key;
        $.eid = R.copy(_loop13Source[_loop13Key]);
        if (R.bool((R.cmp(R.at($.emnums, $.ekey), 0) > 0))) {
          $.esubkey = R.copy(R.at(R.at($.temp_etags, $.eid), "sub"));
          c.f.shuffle(R.slot($, "esubkey"));
          const _loop14Source = $.esubkey;
          _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
            c.tick();
            $.sub = R.copy(_loop14Source[_loop14Key]);
            $.sub_value = R.copy(c.f.emix_calc_subtag_value($.sub, $.emix_itme, $.emix_itmk, R.slot($, "data")));
            if (R.bool((R.cmp($.sub_value, R.at($.emnums, $.ekey)) < 0))) {
              R.child(R.slot($, "subtags")).value = R.copy($.sub);
              R.modify(R.child(R.slot($, "emnums"), $.ekey), "-", $.sub_value);
              $.eskey = R.copy(c.f.array_search($.sub, R.at(R.at($.temp_etags, $.eid), "sub")));
              if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "tags", true), $.eid, true), "sub", true), $.eskey)))) {
                R.child(R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "tags"), $.eid), "sub"), $.eskey).value = 1;
              }
            }
            if (R.bool((R.cmp(R.at($.emnums, $.ekey), 0) < 0))) {
              break _loop14;
            }
          }
        }
      }
      return $.subtags;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_spawn_itmsk", function rule_emix_spawn_itmsk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["subtags","itmk","data","emix_flag"], [2]);
    if (_args.length <= 3) $.emix_flag = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.sk = R.record();
      $.max_sk = R.copy(c.f.max(1, c.f.min(7, c.f.ceil(c.f.sqrt($.lvl)))));
      if (R.bool(!R.bool(R.lookup($.gamevars, "rand_emixsubres")))) {
        R.child(R.slot($, "gamevars"), "rand_emixsubres").value = R.copy(c.f.esp_spawn_rand_emixsubres());
      }
      if (R.bool((R.cmp(c.f.count($.subtags), 1) > 0))) {
        $.submix_list = R.copy(c.f.array_merge_recursive($.submix_list, R.at($.gamevars, "rand_emixsubres")));
        const _loop15Source = $.submix_list;
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.mkey = _loop15Key;
          $.minfo = R.copy(_loop15Source[_loop15Key]);
          if (R.bool((R.bool((R.cmp(c.f.count(c.f.array_intersect($.subtags, R.at($.minfo, "stuff"))), c.f.count(R.at($.minfo, "stuff"))) >= 0)) && R.bool((R.bool(c.f.in_array(R.at($.minfo, "result"), $.repeat_subtags)) || R.bool(!R.bool(c.f.in_array(R.at($.minfo, "result"), $.sk)))))))) {
            if (R.bool((R.lookup($.minfo, "obbs") != null))) {
              $.obbs = R.copy(R.at($.minfo, "obbs"));
              if (R.bool(c.f.is_array($.obbs))) {
                $.obbs = R.copy((R.bool((R.lookup($.obbs, $.itmk) != null)) ? R.at($.obbs, $.itmk) : R.at($.obbs, "default")));
              }
              if (R.bool((R.cmp(c.f.rand(0, 100), $.obbs) > 0))) {
                continue _loop15;
              }
            }
            $.count_delsub = 0;
            if (R.bool(!R.bool(!R.bool(R.lookup($.minfo, "stuff"))))) {
              $.count_delsub = R.copy(c.f.count(R.at($.minfo, "stuff")));
            }
            _loop16: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count($.subtags)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              if (R.bool(c.f.in_array(R.at($.subtags, $.i), R.at($.minfo, "stuff")))) {
                R.remove($.subtags, $.i);
                R.modify(R.slot($, "count_delsub"), "-", 1);
                if (R.bool((R.cmp($.count_delsub, 0) <= 0))) {
                  break _loop16;
                }
              }
            }
            $.subtags = R.copy(c.f.array_values($.subtags));
            R.child(R.slot($, "sk")).value = R.copy(R.at($.minfo, "result"));
            if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "sd", true), (R.str("sd") + R.str($.mkey)))))) {
              R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "sd"), (R.str("sd") + R.str($.mkey))).value = 1;
            }
          }
        }
      }
      $.sk = R.copy(c.f.array_merge($.sk, $.subtags));
      $.kind = R.copy(c.f.substr($.itmk, 0, 1));
      const _loop17Source = $.sk;
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.key = _loop17Key;
        $.skv = R.copy(_loop17Source[_loop17Key]);
        if (R.bool((R.bool(R.eq($.kind, "W")) && R.bool(c.f.in_array($.skv, R.at($.itmk_to_itmsk_tags, "D")))))) {
          R.remove($.sk, $.key);
        }
        if (R.bool((R.bool(!R.eq($.kind, "W")) && R.bool(c.f.in_array($.skv, R.at($.itmk_to_itmsk_tags, "W")))))) {
          R.remove($.sk, $.key);
        }
        if (R.bool((R.bool((R.bool(!R.eq($.kind, "W")) && R.bool(!R.eq($.kind, "D")))) && R.bool(!R.bool(c.f.in_array($.skv, R.at($.itmk_to_itmsk_tags, "misc"))))))) {
          R.remove($.sk, $.key);
        }
      }
      _loop18: while (R.bool((R.cmp(c.f.count($.sk), $.max_sk) > 0))) {
        c.tick();
        c.f.array_pop(R.slot($, "sk"));
      }
      return $.sk;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_spawn_itmname", function rule_emix_spawn_itmname(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","domkey","emix_itmk","emix_itme","emix_itms","emix_itmsk","data","emix_flag"], [7]);
    if (_args.length <= 8) $.emix_flag = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.domid = R.copy(R.at($.domkey, c.f.array_rand($.domkey)));
      $.domid = R.copy(R.at($.emlist, $.domid));
      $.emix_itm = "";
      $.emix_itm_prefix = "";
      $.emix_itm_meta = "";
      $.emix_itm_tail = "";
      $.emix_name_brackets = "";
      $.emix_itm_prefix = R.copy(c.f.array_rand(R.at($.emix_name_prefix_arr, $.domid)));
      $.emix_itm_prefix = R.copy(R.at(R.at($.emix_name_prefix_arr, $.domid), $.emix_itm_prefix));
      $.meta_emlist_id = R.copy((R.bool((R.bool(R.eq($.emix_flag, 4)) || R.bool(R.eq($.emix_flag, (-R.num(2)))))) ? 6 : c.f.array_rand($.emlist)));
      $.emix_itm_meta = R.copy(c.f.array_rand(R.at($.emix_name_meta_arr, $.meta_emlist_id)));
      $.emix_itm_meta = R.copy(R.at(R.at($.emix_name_meta_arr, $.meta_emlist_id), $.emix_itm_meta));
      $.tmp_kind = R.copy($.emix_itmk);
      $.tmp_kind = R.copy(c.f.filter_itemkind($.emix_itmk, 1));
      if (R.bool(R.eq(c.f.strpos($.tmp_kind, "H"), 0, true))) {
        $.tmp_kind = "H";
      }
      if (R.bool(c.f.is_array($.tmp_kind))) {
        _loop19: for (($.k = 0); R.bool(((R.cmp($.k, c.f.count($.tmp_kind)) < 0))); R.increment(R.slot($, "k"), 1, true)) {
          c.tick();
          $.tmp_k_name = R.copy(R.at(R.at($.emix_name_tail_arr, R.at($.tmp_kind, $.k)), c.f.array_rand(R.at($.emix_name_tail_arr, R.at($.tmp_kind, $.k)))));
          if (R.bool(R.eq($.k, 0))) {
            $.tmp_k_name = R.copy(c.objects.dualStem($.tmp_k_name));
          }
          R.modify(R.slot($, "emix_itm_tail"), ".", $.tmp_k_name);
        }
      } else {
        $.emix_itm_tail = R.copy((R.bool(R.at($.emix_name_tail_arr, $.tmp_kind)) ? R.at(R.at($.emix_name_tail_arr, $.tmp_kind), c.f.array_rand(R.at($.emix_name_tail_arr, $.tmp_kind))) : R.at(R.at($.emix_name_tail_arr, "0"), c.f.array_rand(R.at($.emix_name_tail_arr, "0")))));
      }
      if (R.bool(R.eq(c.f.strpos($.emix_itmk, "W"), 0, true))) {
        $.emix_name_brackets = R.add(R.arithmetic($.emix_itme, "/", 100), c.f.rand((-R.num(1)), 1));
        $.emix_name_brackets = R.copy(c.f.min(c.f.max(0, $.emix_name_brackets), (R.num(c.f.count($.emix_name_brackets_arr)) - R.num(c.f.rand(1, 2)))));
        $.emix_name_brackets = R.copy(c.f.explode("+", R.at($.emix_name_brackets_arr, $.emix_name_brackets)));
      }
      $.emix_itm = (R.str((R.str($.emix_itm_prefix) + R.str($.emix_itm_meta))) + R.str($.emix_itm_tail));
      if (R.bool(!R.bool(!R.bool($.emix_name_brackets)))) {
        $.emix_itm = (R.str((R.str(R.at($.emix_name_brackets, 0)) + R.str($.emix_itm))) + R.str(R.at($.emix_name_brackets, 1)));
      }
      return $.emix_itm;
      return null;
    } finally { R.release($); }
  });
  c.declare("esp_spawn_rand_emixfixres", function rule_esp_spawn_rand_emixfixres(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      R.child(R.slot($, "gamevars"), "rand_emixfixres").value = R.record();
      const _loop20Source = $.rand_emix_fixlist;
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.ekey = _loop20Key;
        $.elist = R.copy(_loop20Source[_loop20Key]);
        const _loop21Source = R.at($.elist, "stuff");
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.eid = _loop21Key;
          $.enum = R.copy(_loop21Source[_loop21Key]);
          $.s_eid = R.copy(c.f.array_rand($.elements_info));
          $.enum = R.copy(c.f.explode("-", c.f.substr($.enum, 1)));
          $.s_enum = R.copy(c.f.rand(R.at($.enum, 0), R.at($.enum, 1)));
          R.child(R.child(R.child(R.child(R.slot($, "gamevars"), "rand_emixfixres"), $.ekey), "stuff"), $.eid).value = R.list([R.copy($.s_eid), R.copy($.s_enum)]);
        }
      }
      c.f.save_gameinfo();
      return R.at($.gamevars, "rand_emixfixres");
      return null;
    } finally { R.release($); }
  });
  c.declare("esp_spawn_rand_emixsubres", function rule_esp_spawn_rand_emixsubres(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      R.child(R.slot($, "gamevars"), "rand_emixsubres").value = R.record();
      const _loop22Source = $.random_submix_list;
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.mainkey = _loop22Key;
        $.slist = R.copy(_loop22Source[_loop22Key]);
        const _loop23Source = R.at($.slist, "stuff");
        _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
          c.tick();
          $.sid = _loop23Key;
          $.snum = R.copy(_loop23Source[_loop23Key]);
          if (R.bool(R.eq(c.f.strpos($.snum, "v_"), 0, true))) {
            $.snum = R.copy(c.f.str_replace("v_", "", $.snum));
            _loop24: do {
              c.tick();
              $.skey = R.copy(c.f.array_rand($.flip_s_tag));
              $.sv = R.copy(c.f.emix_calc_subtag_value($.skey, 0, "default", R.slot($, "data")));
            } while (R.bool((R.cmp($.sv, $.snum) < 0)));
          } else if (R.bool(R.eq(c.f.strpos($.snum, "tags_"), 0, true))) {
            $.snum = R.copy(R.at($.itmk_to_itmsk_tags, (R.str(c.f.str_replace("tags_", "", $.snum)) + R.str("_0"))));
            c.f.shuffle(R.slot($, "snum"));
            $.skey = R.copy(R.at($.snum, 0));
          } else {
            $.skey = R.copy($.snum);
          }
          R.child(R.child(R.child(R.child(R.slot($, "gamevars"), "rand_emixsubres"), $.mainkey), "stuff"), $.sid).value = R.copy($.skey);
        }
        R.child(R.child(R.child(R.slot($, "gamevars"), "rand_emixsubres"), $.mainkey), "obbs").value = R.copy(R.at($.slist, "obbs"));
        R.child(R.child(R.child(R.slot($, "gamevars"), "rand_emixsubres"), $.mainkey), "result").value = R.copy(R.at($.slist, "result"));
      }
      c.f.save_gameinfo();
      return R.at($.gamevars, "rand_emixsubres");
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
