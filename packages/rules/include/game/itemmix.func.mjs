import {event} from "../../../engine/events.mjs"
import {roseHint} from "../../../engine/clues.mjs"
import {currentProduct} from "../../../engine/recipes.mjs"
import {checkMixChoice} from "../../../engine/mix-choice.mjs"
// BUFFALO · include/game/itemmix.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("itemmix_rev", function rule_itemmix_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist","itemselect","data"], [2]);
    if (_args.length <= 1) $.itemselect = (-R.num(1));
    if (_args.length <= 2) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "itemcmd"), R.slot(c.globals, "itemcmd"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(c.f.itemmix_place_check($.mlist, R.slot($, "data"))))) {
        return null;
      }
      $.mix_res = R.copy(c.f.itemmix_get_result($.mlist, R.slot($, "data")));
      if(!checkMixChoice(c,$)){ $.log=R.str($.log)+"⟪010055⟫<br>"; $.mode="itemmix"; $.itemcmd="itemmix"; return null; }
      if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "achvars", true), "immix")))) {
        R.child(R.child(R.slot($, "clbpara"), "achvars"), "immix").value = 1;
      }
      $.mixitemname = R.record();
      const _loop1Source = $.mlist;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.val = R.copy(_loop1Source[_loop1Key]);
        R.child(R.slot($, "mixitemname")).value = R.copy($[R.str((R.str("itm") + R.str($.val)))]);
      }
      $.itmstr = R.copy(c.f.implode(" + ", $.mixitemname));
      $.mixmask = R.copy(c.f.calc_mixmask($.mlist));
      if (R.bool(!R.bool($.mix_res))) {
        R.modify(R.slot($,"log"),".",event("mixNoMatch",{parts:'<span class="yellow">'+R.str($.itmstr)+'</span>'})+"<br>");
        $.mode = "itemmix";
        $.itemcmd = "itemmix";
      } else if (R.bool((R.cmp(c.f.count($.mix_res), 1) > 0))) {
        if (R.bool((R.cmp($.itemselect, 0) >= 0))) {
          c.f.itemmix_proc($.mlist, R.at($.mix_res, $.itemselect), $.itmstr, R.slot($, "data"));
        } else {
          R.modify(R.slot($, "cmd"), ".", c.f.itemmix_option_show($.mix_res, $.mixmask));
        }
      } else {
        c.f.itemmix_proc($.mlist, R.at($.mix_res, 0), $.itmstr, R.slot($, "data"));
        if (R.bool(R.eq($.club, 19))) {
          $.rpup = (-R.num(30));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.rpup_rev(R.slot($, "data"), $.rpup);
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_get_result", function rule_itemmix_get_result(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.mixitem = R.record();
      const _loop2Source = $.mlist;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.val = R.copy(_loop2Source[_loop2Key]);
        R.child(R.slot($, "mixitem"), $.val).value = R.dict([
          "itm", R.copy($[R.str((R.str("itm") + R.str($.val)))]),
          "itmk", R.copy($[R.str((R.str("itmk") + R.str($.val)))]),
          "itme", R.copy($[R.str((R.str("itme") + R.str($.val)))]),
          "itms", R.copy($[R.str((R.str("itms") + R.str($.val)))]),
          "itmsk", R.copy($[R.str((R.str("itmsk") + R.str($.val)))]),
          "itmpara", R.copy($[R.str((R.str("itmpara") + R.str($.val)))])
        ]);
      }
      $.mixresult = R.copy(c.f.itemmix_recipe_check($.mixitem));
      $.chc_res = R.copy(c.f.itemmix_sync_check($.mlist));
      if (R.bool($.chc_res)) {
        const _loop3Source = $.chc_res;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.cv = R.copy(_loop3Source[_loop3Key]);
          const _loop4Source = $.cv;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.v = R.copy(_loop4Source[_loop4Key]);
            R.child(R.slot($, "mixresult")).value = R.copy($.v);
          }
        }
      }
      $.chc_res = R.copy(c.f.itemmix_overlay_check($.mlist));
      if (R.bool($.chc_res)) {
        const _loop5Source = $.chc_res;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.cv = R.copy(_loop5Source[_loop5Key]);
          const _loop6Source = $.cv;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.v = R.copy(_loop6Source[_loop6Key]);
            R.child(R.slot($, "mixresult")).value = R.copy($.v);
          }
        }
      }
      return $.mixresult;
      return null;
    } finally { R.release($); }
  });
  c.declare("calc_mixmask", function rule_calc_mixmask(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist"]);
    $.mask = 0;
    const _loop7Source = $.mlist;
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.k = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.bool((R.cmp($.k, 1) >= 0)) && R.bool((R.cmp($.k, 6) <= 0))))) {
        R.modify(R.slot($, "mask"), "|", R.arithmetic(1, "<<", (R.num(R.int($.k)) - R.num(1))));
      }
    }
    return $.mask;
    return null;
  });
  c.declare("itemmix_option_show", function rule_itemmix_option_show(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mix_res","mixmask"]);
    try {
      R.alias(R.slot($, "mix_type"), R.slot(c.globals, "mix_type"));
      c.f.ob_start();
      c.include(c.f.template("itemmix_result"), $, false, false);
      $.res = R.copy(c.f.ob_get_contents());
      c.f.ob_end_clean();
      return $.res;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_place_check", function rule_itemmix_place_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist","data"], [1]);
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "itemcmd"), R.slot(c.globals, "itemcmd"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(R.eq($.club, 20))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022733⟫</span><br>");
        $.mode = "command";
        $.main = "";
        return false;
      }
      $.main = "itemmix_tips";
      $.mlist2 = R.copy(c.f.array_unique($.mlist));
      if (R.bool(!R.eq(c.f.count($.mlist), c.f.count($.mlist2)))) {
        R.modify(R.slot($, "log"), ".", "⟪022734⟫<br>");
        $.mode = "itemmix";
        $.itemcmd = "itemmix";
        return false;
      }
      if (R.bool((R.cmp(c.f.count($.mlist), 2) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪022735⟫");
        $.mode = "itemmix";
        $.itemcmd = "itemmix";
        return false;
      }
      const _loop8Source = $.mlist;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.val = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(!R.bool(R.at($.data, (R.str("itm") + R.str($.val)))))) {
          R.modify(R.slot($,"log"),".",event("mixNoItem",{slot:$.val}));
          $.mode = "itemmix";
          $.itemcmd = "itemmix";
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_recipe_check", function rule_itemmix_recipe_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mixitem"]);
    $.mixinfo = R.copy(c.f.get_mixinfo());
    $.res = R.record();
    if (R.bool((R.cmp(c.f.count($.mixitem), 2) >= 0))) {
      $.mi_names = R.record();
      const _loop9Source = $.mixitem;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.i = R.copy(_loop9Source[_loop9Key]);
        R.child(R.slot($, "mi_names")).value = R.copy(c.f.itemmix_name_proc(R.at($.i, "itm")));
      }
      c.f.sort(R.slot($, "mi_names"));
      const _loop10Source = $.mixinfo;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.minfo = R.copy(_loop10Source[_loop10Key]);
        $.ms = R.copy(R.at($.minfo, "stuff"));
        c.f.sort(R.slot($, "ms"));
        if (R.bool((R.bool(R.eq(c.f.count($.mi_names), c.f.count($.ms))) && R.bool(R.eq($.mi_names, $.ms))))) {
          R.child(R.slot($, "minfo"), "type").value = "normal";
          R.child(R.slot($, "res")).value = R.copy($.minfo);
        }
      }
    }
    return $.res;
    return null;
  });
  c.declare("itemmix_sync_check", function rule_itemmix_sync_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist"]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.star = R.copy(($.star2 = 0));
      $.tunner = R.copy(($.stuff = R.record()));
      const _loop11Source = $.mlist;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.mval = R.copy(_loop11Source[_loop11Key]);
        R.child(R.slot($, "stuff")).value = R.copy($[R.str((R.str("itm") + R.str($.mval)))]);
        ((_items12) => {
          $.mstar = R.copy(R.at(_items12, 0));
          $.mtunner = R.copy(R.at(_items12, 1));
          return _items12;
        })(R.copy(c.f.itemmix_star_culc_sync($.mval)));
        if (R.bool(R.eq($.mstar, 0))) {
          $.star = 0;
          break _loop11;
        } else {
          R.modify(R.slot($, "star"), "+", $.mstar);
        }
        if (R.bool($.mtunner)) {
          R.child(R.slot($, "tunner")).value = R.copy($.mval);
        }
      }
      $.chc_res = R.record();
      if (R.bool((R.bool($.star) && R.bool(R.eq(c.f.count($.tunner), 1))))) {
        if (R.bool(!R.bool(!R.bool($.streamstar)))) {
          $.star2 = (R.num(R.add($.streamstar, c.f.count($.mlist))) - R.num(1));
        }
        $.prp_res = R.copy(c.f.get_syncmixinfo());
        const _loop13Source = $.prp_res;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.pra = R.copy(_loop13Source[_loop13Key]);
          $.pstar = R.copy(R.at($.pra, 5));
          $.preq = R.copy(R.at($.pra, 6));
          $.preqflag = true;
          if (R.bool($.preq)) {
            $.req = R.copy(c.f.explode("+", $.preq));
            $.mname = R.record();
            const _loop14Source = $.mlist;
            _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
              c.tick();
              $.mi = R.copy(_loop14Source[_loop14Key]);
              R.child(R.slot($, "mname")).value = R.copy(c.f.itemmix_name_proc($[R.str((R.str("itm") + R.str($.mi)))]));
            }
            const _loop15Source = $.req;
            _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
              c.tick();
              $.rv = R.copy(_loop15Source[_loop15Key]);
              if (R.bool(R.eq("st", $.rv))) {
                $.tunnersk = R.copy($[R.str((R.str("itmsk") + R.str(R.at($.tunner, 0))))]);
                if (R.bool(!R.bool(c.f.in_array("s", c.f.get_itmsk_array($.tunnersk))))) {
                  $.preqflag = false;
                }
              } else if (R.bool(R.eq(c.f.strpos($.rv, "sm"), 0, true))) {
                $.smnum = R.int(c.f.substr($.rv, 2));
                const _loop16Source = $.mlist;
                _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
                  c.tick();
                  $.mi = R.copy(_loop16Source[_loop16Key]);
                  if (R.bool(!R.bool(c.f.in_array($.mi, $.tunner)))) {
                    $.misk = R.copy($[R.str((R.str("itmsk") + R.str($.mi)))]);
                    if (R.bool(!R.bool(c.f.in_array("s", c.f.get_itmsk_array($.misk))))) {
                      $.preqflag = false;
                      break _loop16;
                    }
                  }
                }
                if (R.bool((R.cmp(c.f.count($.mlist), $.smnum) <= 0))) {
                  $.preqflag = false;
                }
              } else {
                if (R.bool(!R.bool(c.f.in_array($.rv, $.mname)))) {
                  $.preqflag = false;
                }
              }
            }
          }
          if (R.bool((R.bool((R.bool(R.eq($.pstar, $.star)) || R.bool(R.eq($.pstar, $.star2)))) && R.bool($.preqflag)))) {
            if (R.bool(R.eq($.pstar, $.star2))) {
              ((_items17) => {
                $.star = R.copy(R.at(_items17, 0));
                $.star2 = R.copy(R.at(_items17, 1));
                return _items17;
              })(R.list([R.copy($.star2), R.copy($.star)]));
            }
            if (R.bool(!R.bool(R.lookup($.chc_res, $.star)))) {
              R.child(R.slot($, "chc_res"), $.star).value = R.record();
            }
            R.child(R.child(R.slot($, "chc_res"), $.star)).value = R.dict(["stuff", R.copy($.stuff), "list", R.copy($.mlist), "result", R.copy($.pra), "type", "sync"]);
          }
        }
      }
      return $.chc_res;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_star_culc_sync", function rule_itemmix_star_culc_sync(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.star = 0;
      $.tunner = false;
      if (R.bool($[R.str((R.str("itms") + R.str($.itmn)))])) {
        $.star = R.copy(c.f.itemmix_get_star($[R.str((R.str("itmk") + R.str($.itmn)))]));
        if (R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.itmn)))], "s"), false, true))) {
          $.tunner = true;
        }
      }
      return R.list([R.copy($.star), R.copy($.tunner)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_get_star", function rule_itemmix_get_star(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["z"]);
    $.star = 0;
    _loop18: for (($.i = 0); R.bool(((R.cmp($.i, c.f.strlen($.z)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool((R.cmp("0", R.at($.z, $.i)) <= 0)) && R.bool((R.cmp(R.at($.z, $.i), "9") <= 0))))) {
        $.star = R.add((R.num($.star) * R.num(10)), R.int(R.at($.z, $.i)));
      }
    }
    return $.star;
    return null;
  });
  c.declare("itemmix_overlay_check", function rule_itemmix_overlay_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist"]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.star = R.copy(($.num = 0));
      $.stuff = R.record();
      const _loop19Source = $.mlist;
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.mval = R.copy(_loop19Source[_loop19Key]);
        R.child(R.slot($, "stuff")).value = R.copy($[R.str((R.str("itm") + R.str($.mval)))]);
        $.mstar = R.copy(c.f.itemmix_star_culc_overlay($.mval));
        if (R.bool((R.bool((R.bool($.star) && R.bool(!R.eq($.mstar, $.star)))) || R.bool(R.eq($.mstar, 0))))) {
          $.star = 0;
          break _loop19;
        } else {
          $.star = R.copy($.mstar);
          R.increment(R.slot($, "num"), 1, true);
        }
      }
      $.chc_res = R.record();
      if (R.bool((R.bool($.star) && R.bool((R.cmp($.num, 1) > 0))))) {
        $.prp_res = R.copy(c.f.get_overlaymixinfo());
        const _loop20Source = $.prp_res;
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.pra = R.copy(_loop20Source[_loop20Key]);
          $.pstar = R.copy(R.at($.pra, 5));
          $.pnum = R.copy(R.at($.pra, 6));
          if (R.bool((R.bool(R.eq($.star, $.pstar)) && R.bool(R.eq($.num, $.pnum))))) {
            if (R.bool(!R.bool(R.lookup($.chc_res, (R.str((R.str($.star) + R.str("-"))) + R.str($.num)))))) {
              R.child(R.slot($, "chc_res"), (R.str((R.str($.star) + R.str("-"))) + R.str($.num))).value = R.record();
            }
            R.child(R.child(R.slot($, "chc_res"), (R.str((R.str($.star) + R.str("-"))) + R.str($.num)))).value = R.dict(["stuff", R.copy($.stuff), "list", R.copy($.mlist), "result", R.copy($.pra), "type", "overlay"]);
          }
        }
      }
      return $.chc_res;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_star_culc_overlay", function rule_itemmix_star_culc_overlay(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn"]);
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.star = 0;
      if (R.bool($[R.str((R.str("itms") + R.str($.itmn)))])) {
        $.star = R.copy(c.f.itemmix_get_star($[R.str((R.str("itmk") + R.str($.itmn)))]));
        if (R.bool(!R.bool(c.f.check_valid_overlay_material($[R.str((R.str("itm") + R.str($.itmn)))], $[R.str((R.str("itmsk") + R.str($.itmn)))], $.star)))) {
          $.star = 0;
        }
      }
      return $.star;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_valid_overlay_material", function rule_check_valid_overlay_material(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","itmsk","star"]);
    return c.objects.overlay($.itm, $.itmsk, $.star);
    return null;
  });
  c.declare("itemmix_name_proc", function rule_itemmix_name_proc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    return currentProduct(c,c.objects.material($.n));
    return null;
  });
  c.declare("itemmix_proc", function rule_itemmix_proc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mlist","minfo","itmstr","data"], [3]);
    if (_args.length <= 3) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "mix_type"), R.slot(c.globals, "mix_type"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.fcg_material = false;
      const _loop21Source = $.mlist;
      _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
        c.tick();
        $.val = R.copy(_loop21Source[_loop21Key]);
        if (R.bool(c.f.fcg_phantom($[R.str((R.str("itmpara") + R.str($.val)))]))) {
          $.fcg_material = true;
        }
        c.f.itemreduce((R.str("itm") + R.str($.val)));
      }
      $.itm0 = R.copy(R.at(R.at($.minfo, "result"), 0));
      $.itmk0 = R.copy(R.at(R.at($.minfo, "result"), 1));
      $.itme0 = R.copy(R.at(R.at($.minfo, "result"), 2));
      $.itms0 = R.copy(R.at(R.at($.minfo, "result"), 3));
      if (R.bool((R.lookup(R.lookup($.minfo, "result", true), 4) != null))) {
        $.itmsk0 = R.copy(R.at(R.at($.minfo, "result"), 4));
      } else {
        $.itmsk0 = "";
      }
      if (R.bool((R.lookup(R.lookup($.minfo, "result", true), 5) != null))) {
        $.itmpara0 = R.copy(R.at(R.at($.minfo, "result"), 5));
      } else {
        $.itmpara0 = "";
      }
      R.child(R.slot($, "uip"), "mixcls").value = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.minfo, "class")))) ? R.at($.minfo, "class") : ""));
      R.child(R.slot($, "uip"), "mixtp").value = R.copy(R.at($.minfo, "type"));
      if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.minfo, "type"), "sync", true)) && R.bool(R.eq($.itm0, "⟦i02163⟧", true)))) && R.bool(!R.bool(R.lookup($.clbpara, "tr_36"))))) && R.bool(c.f.title_reward_has($.data, 36))))) {
        $.itm0 = "⟦i01690⟧";
        $.itmk0 = "WC10";
        $.itme0 = 700;
        $.itms0 = "∞";
        $.itmsk0 = "crj";
        $.itmpara0 = "";
        R.child(R.slot($, "clbpara"), "tr_36").value = 1;
        R.modify(R.slot($, "wc"), "+", 60);
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022738⟫</span><br>");
      }
      $.main = "";
      $.tpstr = R.copy((R.bool(R.eq(R.at($.mix_type, R.at($.uip, "mixtp")), "⟦v00004⟧")) ? "" : R.at($.mix_type, R.at($.uip, "mixtp"))));
      R.modify(R.slot($,"log"),".",($.tpstr?event("mixSpecial",{type:$.tpstr,parts:'<span class="yellow">'+R.str($.itmstr)+'</span>',result:'<span class="yellow">'+R.str($.itm0)+'</span>'}):event("mixProduct",{parts:'<span class="yellow">'+R.str($.itmstr)+'</span>',result:'<span class="yellow">'+R.str($.itm0)+'</span>'}))+"<br>");
      c.f.addnews($.now, "itemmix", $.name, $.itm0, $.tpstr, $.nick);
      c.f.itemmix_events(R.slot($, "data"));
      if (R.bool(c.f.function_exists("build_on_itemmix"))) {
        c.f.build_on_itemmix(R.slot($, "data"));
      }
      c.f.itemmix_title_reward(R.slot($, "data"), $.fcg_material);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      c.f.check_mixitem_achievement_rev($.name, $.itm0, R.slot($, "data"));
      if (R.bool($.fcg_material)) {
        $.itm0 = (R.str("⟦m00006⟧") + R.str($.itm0));
        $.itmpara0 = R.copy(c.f.get_itmpara($.itmpara0));
        R.child(R.slot($, "itmpara0"), "fcg_phantom").value = 1;
        if (R.bool(R.eq(c.f.strpos($.itmsk0, "v"), false, true))) {
          R.modify(R.slot($, "itmsk0"), ".", "v");
        }
      }
      R.remove($.clbpara, "c24_pickup");
      c.f.itemget(R.slot($, "data"), "mix");
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_title_reward", function rule_itemmix_title_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","fcg_material"], [0]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      $.id = R.int((R.lookup($.data, "nick", true) ?? 0));
      if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.id, R.list([25, 27, 28, 32, 39, 42, 106]), true))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), (R.str("tr_") + R.str($.id)))))))) || R.bool(!R.bool(c.f.title_reward_has($.data, $.id)))))) {
        return null;
      }
      $.result = R.copy(R.at($.data, "itm0"));
      if (R.bool((R.bool(R.eq($.id, 25)) && R.bool(R.eq($.result, "⟦i00014⟧", true))))) {
        R.modify(R.child(R.slot($, "data"), "itme0"), "+", 30);
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022739⟫</span><br>");
      } else if (R.bool((R.bool((R.bool(R.eq($.id, 27)) || R.bool(R.eq($.id, 28)))) && R.bool((R.bool(R.eq($.result, "⟦i01475⟧", true)) || R.bool(R.eq($.result, "⟦i01476⟧", true))))))) {
        $.other = R.copy((R.bool(R.eq($.result, "⟦i01475⟧", true)) ? "⟦i01476⟧" : "⟦i01475⟧"));
        if (R.bool(R.eq($.id, 27))) {
          R.modify(R.child(R.slot($, "data"), "wk"), "+", 25);
          R.modify(R.slot($,"log"),".",event("mixThaw",{item:$.other})+"<br>");
        } else {
          $.extra = R.list([R.copy($.other), "WK", 300, 10, R.copy((R.bool(R.eq($.other, "⟦i01476⟧", true)) ? "i" : "u"))]);
        }
      } else if (R.bool((R.bool(R.eq($.id, 32)) && R.bool(R.eq($.result, "⟦i01509⟧", true))))) {
        R.child(R.slot($, "data"), "itms0").value = 3;
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022743⟫</span><br>");
      } else if (R.bool((R.bool(R.eq($.id, 39)) && R.bool(R.eq($.result, "⟦i01523⟧", true))))) {
        R.modify(R.child(R.slot($, "data"), "itms0"), "+", 20);
        R.modify(R.slot($, "log"), ".", "⟪022744⟫20⟪025703⟫<br>");
      } else if (R.bool((R.bool(R.eq($.id, 42)) && R.bool(R.eq($.result, "⟦i01534⟧", true))))) {
        R.modify(R.child(R.slot($, "data"), "wd"), "+", 60);
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪022745⟫</span><br>");
      } else if (R.bool((R.bool((R.bool(R.eq($.id, 106)) && R.bool((R.cmp($.now, $.starttime) >= 0)))) && R.bool((R.cmp((R.num($.now) - R.num($.starttime)), 900) <= 0))))) {
        $.cards = R.copy(c.f.title_element_cards());
        $.index = R.copy(c.f.array_search($.result, c.f.array_column($.cards, 0), true));
        if (R.bool(R.eq($.index, false, true))) {
          return null;
        }
        R.remove($.cards, $.index);
        $.extra = R.copy(R.at($.cards, c.f.array_rand($.cards)));
      } else {
        return null;
      }
      if (R.bool(($.extra != null))) {
        if (R.bool($.fcg_material)) {
          R.child(R.slot($, "extra"), 0).value = (R.str("⟦m00006⟧") + R.str(R.at($.extra, 0)));
          R.modify(R.child(R.slot($, "extra"), 4), ".", "v");
          R.child(R.slot($, "extra"), 5).value = R.dict(["fcg_phantom", 1]);
        }
        if (R.bool(!R.bool(c.f.title_reward_give(R.slot($, "data"), $.extra)))) {
          R.modify(R.slot($, "log"), ".", "⟪022746⟫<br>");
          return null;
        }
        R.modify(R.slot($,"log"),".",event("mixExtra",{item:'<span class="yellow">'+R.str(R.at($.extra,0))+'</span>'})+"<br>");
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), (R.str("tr_") + R.str($.id))).value = 1;
      return null;
    } finally { R.release($); }
  });
  c.declare("itemmix_events", function rule_itemmix_events(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(c.f.function_exists("ruleset_itemmix_hook"))) {
        c.f.ruleset_itemmix_hook(R.slot($, "data"));
        R.extract($, $.data, c.constant("EXTR_REFS"));
      }
      R.modify(R.slot($, "wd"), "+", 1);
      if (R.bool((R.bool((R.bool(R.eq(c.f.strpos($.itmk0, "H"), 0, true)) && R.bool(R.eq($.club, 12)))) && R.bool(!R.eq($.itms0, $.nosta, true))))) {
        $.itms0 = R.copy(c.f.ceil((R.num($.itms0) * R.num(2))));
      }
      if (R.bool((R.bool((R.bool(R.eq($.itmk0, "WD")) || R.bool(R.eq($.itmk0, "WDG")))) && R.bool(R.eq($.club, 5))))) {
        $.itms0 = R.copy(c.f.ceil((R.num($.itms0) * R.num(1.5))));
      }
      if (R.bool((R.bool((R.bool(R.eq($.itmk0, "EE")) || R.bool(R.eq($.itmk0, "ER")))) && R.bool(R.eq($.club, 7))))) {
        R.modify(R.slot($, "itme0"), "*", 5);
      }
      if (R.bool(R.eq($.itm0, "⟦i01484⟧"))) {
        if (R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "random_mixlist", true), "royal_rose")))) {
          $.slip_list = c.table("BUFFALO/game/itemmix.func","slip_list");
          $.royal_rose_stuff = R.copy(R.at($.slip_list, c.f.array_rand($.slip_list)));
          $.royal_rose = R.dict(["class", "hidden", "stuff", R.list(["⟦i01484⟧", "⟦i01731⟧", R.copy($.royal_rose_stuff)]), "result", R.list(["⟦i01485⟧", "WK", 179310, "∞", "BNnrfcV"])]);
          R.child(R.child(R.slot($, "gamevars"), "random_mixlist"), "royal_rose").value = R.copy($.royal_rose);
          c.f.save_gameinfo();
        } else {
          $.royal_rose = R.copy(R.at(R.at($.gamevars, "random_mixlist"), "royal_rose"));
          $.royal_rose_stuff = R.copy(R.at(R.at($.royal_rose, "stuff"), 2));
        }
        $.royal_rose_stuff = roseHint($.royal_rose_stuff);
        R.modify(R.slot($, "log"), ".", ("⟪022749⟫<br>\n\t\t<br>\n\t\t<span class='redseed'>⟪022748⟫<br>\n\t\t⟪022750⟫<br>\n\t\t⟪022751⟫‘" + R.str($.royal_rose_stuff) + "’⟪022752⟫<br>\n\t\t⟪022753⟫‘＊’⟪022754⟫<br>\n\t\t‘＊’⟪022755⟫<br>\n\t\t⟪022756⟫</span><br>\n\t\t<br>\n\t\t⟪022757⟫<br>"));
      }
      if (R.bool(R.eq($.itm0, "⟦i02927⟧"))) {
        if (R.bool((R.bool((R.bool((R.bool((R.cmp(R.at($.clbpara, "iAmHandsome"), 0) > 0)) && R.bool((R.cmp(R.at($.clbpara, "iAmGreat"), 0) > 0)))) && R.bool((R.cmp(R.at($.clbpara, "iAmRich"), 0) > 0)))) && R.bool((R.cmp(R.at($.clbpara, "iAmStrong"), 0) > 0))))) {
          R.modify(R.slot($, "log"), ".", "<span class='minirainbow'>⟪022758⟫<br>\n\t\t\t⟪022759⟫</span><br>");
          $.itm0 = "⟦i02679⟧";
          $.itme0 = 1;
          $.itmk0 = "TNd";
          $.itmsk0 = "xX";
          R.modify(R.slot($, "log"), ".", "⟪022761⟫<br><span class='minirainbow'>⟪022760⟫</span><br>");
          R.child(R.slot($, "clbpara"), "iAmHandsome").value = 0;
          R.child(R.slot($, "clbpara"), "iAmGreat").value = 0;
          R.child(R.slot($, "clbpara"), "iAmRich").value = 0;
          R.child(R.slot($, "clbpara"), "iAmStrong").value = 0;
        } else {
          R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022762⟫<br>⟪022763⟫</span><br>");
        }
      }
      if (R.bool(R.eq($.itm0, "⟦i00402⟧"))) {
        if (R.bool(R.eq($.art, "⟦i00402⟧"))) {
          R.modify(R.slot($, "log"), ".", "<span class='minirainbow'>⟪022764⟫<br>\n\t\t\t\t⟪022765⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class='minirainbow'>⟪022764⟫<br>\n\t\t\t\t⟪022767⟫<br>⟪022766⟫</span><br>");
          $.itm1 = R.copy(($.itmk1 = R.copy(($.itmsk1 = R.copy(($.itm2 = R.copy(($.itmk2 = R.copy(($.itmsk2 = R.copy(($.itm3 = R.copy(($.itmk3 = R.copy(($.itmsk3 = R.copy(($.itm4 = R.copy(($.itmk4 = R.copy(($.itmsk4 = R.copy(($.itm5 = R.copy(($.itmk5 = R.copy(($.itmsk5 = R.copy(($.itm6 = R.copy(($.itmk6 = R.copy(($.itmsk6 = ""))))))))))))))))))))))))))))))))));
          $.itmpara1 = R.copy(($.itmpara2 = R.copy(($.itmpara3 = R.copy(($.itmpara4 = R.copy(($.itmpara5 = R.copy(($.itmpara6 = ""))))))))));
          $.itme1 = R.copy(($.itms1 = R.copy(($.itme2 = R.copy(($.itms2 = R.copy(($.itme3 = R.copy(($.itms3 = R.copy(($.itme4 = R.copy(($.itms4 = R.copy(($.itme5 = R.copy(($.itms5 = R.copy(($.itme6 = R.copy(($.itms6 = 0))))))))))))))))))))));
        }
      }
      if (R.bool(R.eq($.itm0, "⟦i01711⟧"))) {
        R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022768⟫<br>\n\t\t\t⟪022769⟫</span><br>");
        $.itm1 = R.copy(($.itmk1 = R.copy(($.itmsk1 = R.copy(($.itm2 = R.copy(($.itmk2 = R.copy(($.itmsk2 = R.copy(($.itm3 = R.copy(($.itmk3 = R.copy(($.itmsk3 = R.copy(($.itm4 = R.copy(($.itmk4 = R.copy(($.itmsk4 = R.copy(($.itm5 = R.copy(($.itmk5 = R.copy(($.itmsk5 = R.copy(($.itm6 = R.copy(($.itmk6 = R.copy(($.itmsk6 = ""))))))))))))))))))))))))))))))))));
        $.itmpara1 = R.copy(($.itmpara2 = R.copy(($.itmpara3 = R.copy(($.itmpara4 = R.copy(($.itmpara5 = R.copy(($.itmpara6 = ""))))))))));
        $.itme1 = R.copy(($.itms1 = R.copy(($.itme2 = R.copy(($.itms2 = R.copy(($.itme3 = R.copy(($.itms3 = R.copy(($.itme4 = R.copy(($.itms4 = R.copy(($.itme5 = R.copy(($.itms5 = R.copy(($.itme6 = R.copy(($.itms6 = 0))))))))))))))))))))));
      }
      if (R.bool(R.eq($.itm0, "⟦i01543⟧"))) {
        R.modify(R.slot($, "log"), ".", (R.str("<span class='spitem2'>⟪022770⟫<br>") + R.str("⟪022771⟫</span><br>")));
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/title_entry.php")), $, true, true);
  $.mix_type = R.dict(["normal", "⟦v00004⟧", "sync", "⟪022731⟫", "overlay", "⟪001840⟫"]);
  return 1;
}
