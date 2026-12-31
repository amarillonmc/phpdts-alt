import {event} from "../../../engine/events.mjs"
import {recipeLink,recipeTarget} from "../../../engine/recipes.mjs"
// BUFFALO · include/game/itemplace.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("smartmix_create_recipe_quest", function rule_smartmix_create_recipe_quest(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","tp","data"], [2]);
    if (_args.length <= 1) $.tp = 0;
    if (_args.length <= 2) $.data = null;
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "smartmix"))))) {
        R.remove($.clbpara, "smartmix");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("smartmix_find_recipe", function rule_smartmix_find_recipe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","tp"]);
    if (_args.length <= 1) $.tp = 0;
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmix.func.php")), $, true, false);
    $.mix_res = R.record();
    $.itm = R.copy(c.f.htmlspecialchars_decode(c.f.itemmix_name_proc($.itm)));
    $.mixinfo = R.copy(c.f.get_mixinfo());
    const _loop1Source = $.mixinfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.ma = R.copy(_loop1Source[_loop1Key]);
      if ($.ma.class === "hidden") continue;
      R.child(R.slot($, "ma"), "type").value = "normal";
      if (R.bool((R.bool((R.bool((R.bool(R.arithmetic($.tp, "&", 1)) && R.bool(c.f.in_array($.itm, R.at($.ma, "stuff"))))) && R.bool(!R.eq(R.at($.ma, "class"), "hidden")))) || R.bool((R.bool(R.arithmetic($.tp, "&", 2)) && R.bool(R.eq($.itm, R.at(R.at($.ma, "result"), 0)))))))) {
        R.child(R.slot($, "mix_res")).value = R.copy($.ma);
      }
    }
    return $.mix_res;
    return null;
  });
  c.declare("smartmix_check_available", function rule_smartmix_check_available(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmix.func.php")), $, true, false);
      R.extract($, $.data);
      $.packn = R.record();
      _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))])))) {
          R.child(R.slot($, "packn")).value = R.copy($.i);
        }
      }
      $.fc = R.copy(c.f.full_combination($.packn, 2));
      $.mix_available = R.copy(($.mix_overlay_available = R.copy(($.mix_sync_available = R.record()))));
      const _loop3Source = $.fc;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.fcval = R.copy(_loop3Source[_loop3Key]);
        $.mix_res = R.copy(c.f.itemmix_get_result($.fcval, R.slot($, "data")));
        if (R.bool($.mix_res)) {
          R.child(R.slot($, "mix_available")).value = R.copy($.mix_res);
        }
      }
      const _loop4Source = $.fc;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.fval = R.copy(_loop4Source[_loop4Key]);
        $.mix_overlay_res = R.copy(c.f.itemmix_overlay_check($.fval));
        if (R.bool($.mix_overlay_res)) {
          const _loop5Source = $.mix_overlay_res;
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.mkey = _loop5Key;
            $.mval = R.copy(_loop5Source[_loop5Key]);
            if (R.bool(!R.bool((R.lookup($.mix_overlay_available, $.mkey) != null)))) {
              R.child(R.slot($, "mix_overlay_available"), $.mkey).value = R.list([R.copy($.mval)]);
            } else {
              R.child(R.child(R.slot($, "mix_overlay_available"), $.mkey)).value = R.copy($.mval);
            }
          }
        }
        $.mix_sync_res = R.copy(c.f.itemmix_sync_check($.fval));
        if (R.bool($.mix_sync_res)) {
          const _loop6Source = $.mix_sync_res;
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.mkey = _loop6Key;
            $.mval = R.copy(_loop6Source[_loop6Key]);
            if (R.bool(!R.bool((R.lookup($.mix_sync_available, $.mkey) != null)))) {
              R.child(R.slot($, "mix_sync_available"), $.mkey).value = R.list([R.copy($.mval)]);
            } else {
              R.child(R.child(R.slot($, "mix_sync_available"), $.mkey)).value = R.copy($.mval);
            }
          }
        }
      }
      return R.list([R.copy($.mix_available), R.copy($.mix_overlay_available), R.copy($.mix_sync_available)]);
      return null;
    } finally { R.release($); }
  });
  c.declare("init_itemmix_tips", function rule_init_itemmix_tips(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itemindex","data"], [1]);
    if (_args.length <= 0) $.itemindex = "";
    if (_args.length <= 1) $.data = null;
    try {
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.mix_type = R.dict(["normal", "⟦v00004⟧", "sync", "⟪022731⟫", "overlay", "⟪001840⟫"]);
      $.mhint = "";
      $.smhint = "";
      if (R.bool(!R.bool(!R.bool($.itemindex)))) {
        $.itemindex = recipeTarget(c,$.itemindex);
        if (!$.itemindex) return "";
        $.mix_res = R.copy(c.f.smartmix_find_recipe($.itemindex, R.add(1, 2)));
        if (R.bool($.mix_res)) {
          R.modify(R.slot($,"smhint"),".",event("craftUsing",{item:'<span class="blueseed b">'+R.str($.itemindex)+'</span>'})+"<br><ul>");
          const _loop7Source = $.mix_res;
          _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
            c.tick();
            $.mval = R.copy(_loop7Source[_loop7Key]);
            if (R.bool((R.bool(!R.bool((R.lookup($.mval, "type") != null))) || R.bool(R.eq(R.at($.mval, "type"), "normal"))))) {
              const _loop8Source = R.at($.mval, "stuff");
              _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
                c.tick();
                $.key = _loop8Key;
                $.ms = R.copy(_loop8Source[_loop8Key]);
                if (R.bool(R.eq($.key, 0))) {
                  R.modify(R.slot($, "smhint"), ".", "<li>");
                }
                if (R.bool(R.eq($.ms, $.itemindex))) {
                  R.modify(R.slot($, "smhint"), ".", (R.str(c.f.parse_smartmix_recipelink($.ms)) + R.str(" + ")));
                } else {
                  R.modify(R.slot($, "smhint"), ".", (R.str(c.f.parse_smartmix_recipelink($.ms, "", "grey")) + R.str(" + ")));
                }
              }
              $.smhint = R.copy(c.f.substr($.smhint, 0, (-R.num(3))));
            }
            $.mr = R.copy(R.at(R.at($.mval, "result"), 0));
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str(" → ") + R.str(c.f.parse_smartmix_recipelink($.mr, c.f.parse_itemmix_resultshow(R.at($.mval, "result")), "grey")))) + R.str("</li>")));
          }
          R.modify(R.slot($, "smhint"), ".", "</ul>");
        } else {
          R.modify(R.slot($,"smhint"),".",event("craftMissing",{item:'<span class="blueseed b">'+R.str($.itemindex)+'</span>',why:'<span class="grey">'+R.str("⟪022775⟫")+'</span>'}));
        }
        return $.smhint;
      }
      ((_items9) => {
        $.mix_available = R.copy(R.at(_items9, 0));
        $.mix_overlay_available = R.copy(R.at(_items9, 1));
        $.mix_sync_available = R.copy(R.at(_items9, 2));
        return _items9;
      })(R.copy(c.f.smartmix_check_available($.data)));
      if (R.bool((R.bool((R.bool(!R.bool($.mix_available)) && R.bool(!R.bool($.mix_overlay_available)))) && R.bool(!R.bool($.mix_sync_available))))) {
        R.modify(R.slot($, "mhint"), ".", "");
      } else {
        R.modify(R.slot($,"mhint"),".",'<span class="blueseed b">'+R.str(event("craftNow"))+'</span>'+"<br>");
        $.shown_list = R.record();
        const _loop10Source = $.mix_available;
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.mlist = R.copy(_loop10Source[_loop10Key]);
          $.mstuff = R.copy(($.mresult = ""));
          $.o_type = "";
          const _loop11Source = $.mlist;
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.mval = R.copy(_loop11Source[_loop11Key]);
            if (R.bool((R.bool(!R.bool(!R.bool($.o_type))) && R.bool(!R.eq($.o_type, R.at($.mval, "type")))))) {
              $.mtstr = "";
              if (R.bool((R.lookup($.mix_type, $.o_type) != null))) {
                $.mtstr = R.copy(R.at($.mix_type, $.o_type));
              }
              $.show_str = event("craftReady",{parts:"<span>"+$.mstuff+"</span>",kind:$.mtstr})+"<ul>"+$.mresult+"</ul><br>";
              if (R.bool(!R.bool(c.f.in_array($.show_str, $.shown_list)))) {
                R.child(R.slot($, "shown_list")).value = R.copy($.show_str);
                R.modify(R.slot($, "mhint"), ".", $.show_str);
              }
              $.mstuff = R.copy(($.mresult = ""));
            }
            $.o_type = R.copy(R.at($.mval, "type"));
            if (R.bool(!R.bool($.mstuff))) {
              c.f.sort(R.child(R.slot($, "mval"), "stuff"));
              const _loop12Source = R.at($.mval, "stuff");
              _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
                c.tick();
                $.ms = R.copy(_loop12Source[_loop12Key]);
                R.modify(R.slot($, "mstuff"), ".", (R.str(c.f.parse_smartmix_recipelink($.ms)) + R.str(" + ")));
              }
              $.mstuff = R.copy(c.f.substr($.mstuff, 0, (-R.num(3))));
            }
            R.modify(R.slot($, "mresult"), ".", (R.str((R.str("<li>") + R.str(c.f.parse_smartmix_recipelink(R.at(R.at($.mval, "result"), 0), c.f.parse_itemmix_resultshow(R.at($.mval, "result")), "yellow")))) + R.str("</li>")));
          }
          $.mtstr = "";
          if (R.bool((R.lookup($.mix_type, $.o_type) != null))) {
            $.mtstr = R.copy(R.at($.mix_type, $.o_type));
          }
          $.show_str = event("craftReady",{parts:'<span class="b">'+R.str($.mstuff)+'</span>',kind:$.mtstr})+"<ul>"+$.mresult+"</ul>";
          if (R.bool(!R.bool(c.f.in_array($.show_str, $.shown_list)))) {
            R.child(R.slot($, "shown_list")).value = R.copy($.show_str);
            R.modify(R.slot($, "mhint"), ".", $.show_str);
          }
        }
      }
      _loop13: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.itemindex = R.copy($[R.str((R.str("itm") + R.str($.i)))]);
        $.mix_res = R.copy(c.f.smartmix_find_recipe($.itemindex, R.add(1, 2)));
        if (R.bool($.mix_res)) {
          R.modify(R.slot($,"smhint"),".",event("craftUsing",{item:'<span class="blueseed b">'+R.str($.itemindex)+'</span>'})+"<br><ul>");
          const _loop14Source = $.mix_res;
          _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
            c.tick();
            $.mval = R.copy(_loop14Source[_loop14Key]);
            if (R.bool((R.bool(!R.bool((R.lookup($.mval, "type") != null))) || R.bool(R.eq(R.at($.mval, "type"), "normal"))))) {
              const _loop15Source = R.at($.mval, "stuff");
              _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
                c.tick();
                $.key = _loop15Key;
                $.ms = R.copy(_loop15Source[_loop15Key]);
                if (R.bool(R.eq($.key, 0))) {
                  R.modify(R.slot($, "smhint"), ".", "<li>");
                }
                if (R.bool(R.eq($.ms, $[R.str((R.str("itm") + R.str($.i)))]))) {
                  R.modify(R.slot($, "smhint"), ".", (R.str(c.f.parse_smartmix_recipelink($.ms)) + R.str(" + ")));
                } else {
                  R.modify(R.slot($, "smhint"), ".", (R.str(c.f.parse_smartmix_recipelink($.ms, "", "grey")) + R.str(" + ")));
                }
              }
              $.smhint = R.copy(c.f.substr($.smhint, 0, (-R.num(3))));
            }
            $.mr = R.copy(R.at(R.at($.mval, "result"), 0));
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str(" → ") + R.str(c.f.parse_smartmix_recipelink($.mr, c.f.parse_itemmix_resultshow(R.at($.mval, "result")), "grey")))) + R.str("</li>")));
          }
          R.modify(R.slot($, "smhint"), ".", "</ul>");
        }
      }
      if (R.bool(!R.bool(!R.bool($.smhint)))) {
        R.modify(R.slot($, "mhint"), ".", $.smhint);
      }
      R.modify(R.slot($, "mhint"), ".", "<br>");
      return $.mhint;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_smartmix_recipelink", function rule_parse_smartmix_recipelink(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itemindex","stext","sstyle"]);
    if (_args.length <= 1) $.stext = "";
    if (_args.length <= 2) $.sstyle = "";
    $.tt = R.copy(c.f.get_item_place($.itemindex));
    return (R.str((R.str((R.str((R.str(("<span tooltip2=\"" + R.str($.tt) + "\"><a href=\"#itemmix_tips\" ")) + R.str((R.bool($.sstyle) ? ("class=\"" + R.str($.sstyle) + "\" ") : "")))) + R.str(("onclick=\"$('itemindex').value='" + recipeLink($.itemindex) + "';postCmd('maincmd','command.php');return false;\">")))) + R.str((R.bool($.stext) ? $.stext : $.itemindex)))) + R.str("</a></span>"));
    return null;
  });
  c.declare("parse_itemmix_resultshow", function rule_parse_itemmix_resultshow(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rarr"]);
    $.ret = (R.str((R.str((R.str((R.str((R.str((R.str(R.at($.rarr, 0)) + R.str("/"))) + R.str(c.f.parse_kinfo_desc(R.at($.rarr, 1), "", "", "none")))) + R.str("/"))) + R.str(R.at($.rarr, 2)))) + R.str("/"))) + R.str(R.at($.rarr, 3)));
    $.itmskw = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.rarr, 4)))) ? c.f.parse_skinfo_desc(R.at($.rarr, 4), R.at($.rarr, 1), "", "none") : ""));
    if (R.bool($.itmskw)) {
      R.modify(R.slot($, "ret"), ".", (R.str("/") + R.str($.itmskw)));
    }
    return $.ret;
    return null;
  });
  c.declare("get_npc_helpinfo", function rule_get_npc_helpinfo(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["nlist","tooltip"]);
    if (_args.length <= 1) $.tooltip = 1;
    try {
      R.alias(R.slot($, "npcinit"), R.slot(c.globals, "npcinit"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "clubinfo"), R.slot(c.globals, "clubinfo"));
      R.alias(R.slot($, "posetips"), R.slot(c.globals, "posetips"));
      R.alias(R.slot($, "tactips"), R.slot(c.globals, "tactips"));
      R.alias(R.slot($, "poseinfo"), R.slot(c.globals, "poseinfo"));
      R.alias(R.slot($, "tacinfo"), R.slot(c.globals, "tacinfo"));
      const _loop16Source = $.hplsinfo;
      _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
        c.tick();
        $.hgroup = _loop16Key;
        $.hpls = R.copy(_loop16Source[_loop16Key]);
        R.modify(R.slot($, "plsinfo"), "+", $.hpls);
      }
      $.tnlist = R.copy($.nlist);
      const _loop17Source = $.tnlist;
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.i = _loop17Key;
        $.npcs = R.copy(_loop17Source[_loop17Key]);
        if (R.bool(!R.bool(!R.bool($.npcs)))) {
          const _loop18Source = R.list(["sub", "asub", "esub", "asub_ibis", "asub_classic"]);
          _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
            c.tick();
            $.tsub = R.copy(_loop18Source[_loop18Key]);
            if (R.bool(!R.bool(!R.bool(R.lookup($.npcs, $.tsub))))) {
              const _loop19Source = R.at($.npcs, $.tsub);
              _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
                c.tick();
                $.n = _loop19Key;
                $.npc = R.copy(_loop19Source[_loop19Key]);
                $.snpc = R.copy(c.f.array_merge($.npcs, $.npc));
                $.snpc = R.copy(c.f.array_merge($.npcinit, $.snpc));
                R.remove($.snpc, "sub");
                R.remove($.snpc, "asub");
                R.remove($.snpc, "esub");
                R.remove($.snpc, "asub_ibis");
                R.remove($.snpc, "asub_classic");
                const _loop20Source = R.list(["p", "k", "g", "c", "d", "f"]);
                _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
                  c.tick();
                  $.val = R.copy(_loop20Source[_loop20Key]);
                  if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, (R.str("w") + R.str($.val))))))) {
                    if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, "skill"))))) {
                      R.modify(R.child(R.slot($, "snpc"), "skill"), ".", "(?)");
                    } else {
                      R.child(R.slot($, "snpc"), "skill").value = "⟪022777⟫";
                    }
                    break _loop20;
                  }
                }
                if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.snpc, "gd")))) && R.bool((R.bool(R.eq(R.at($.snpc, "gd"), "m")) || R.bool(R.eq(R.at($.snpc, "gd"), "f"))))))) {
                  R.child(R.slot($, "snpc"), "gd").value = R.copy((R.bool(R.eq(R.at($.snpc, "gd"), "m")) ? "⟪022778⟫" : "⟪022779⟫"));
                } else {
                  R.child(R.slot($, "snpc"), "gd").value = "⟪016918⟫";
                }
                if (R.bool((R.lookup($.snpc, "pls") != null))) {
                  if (R.bool(c.f.is_array(R.at($.snpc, "pls")))) {
                    $.splss = "";
                    const _loop21Source = R.at($.snpc, "pls");
                    _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
                      c.tick();
                      $.spls = R.copy(_loop21Source[_loop21Key]);
                      R.modify(R.slot($, "splss"), ".", (R.bool(!R.bool($.splss)) ? R.at($.plsinfo, $.spls) : (R.str("|") + R.str(R.at($.plsinfo, $.spls)))));
                    }
                    R.child(R.slot($, "snpc"), "pls").value = R.copy($.splss);
                  } else {
                    if (R.bool(R.eq($.tsub, "esub"))) {
                      R.child(R.slot($, "snpc"), "pls").value = "⟪022780⟫";
                    } else if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(c.f.in_array($.i, R.list([20, 21, 22, 24, 26]))))) && R.bool(R.eq(R.at($.snpc, "pls"), 34)))) && R.bool((R.lookup(R.lookup($.hplsinfo, 4, true), 134) != null))))) {
                      R.child(R.slot($, "snpc"), "pls").value = R.copy(R.at(R.at($.hplsinfo, 4), 134));
                    } else {
                      R.child(R.slot($, "snpc"), "pls").value = R.copy((R.bool(R.eq(R.at($.snpc, "pls"), 99)) ? "⟪001649⟫" : (R.bool((R.lookup($.plsinfo, R.at($.snpc, "pls")) != null)) ? R.at($.plsinfo, R.at($.snpc, "pls")) : "")));
                    }
                  }
                }
                if (R.bool((R.lookup($.snpc, "pose") != null))) {
                  R.child(R.slot($, "snpc"), "poseinfo").value = (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.posetips, R.at($.snpc, "pose"))) + "\">")) + R.str(R.at($.poseinfo, R.at($.snpc, "pose"))))) + R.str("</span>"));
                }
                if (R.bool((R.lookup($.snpc, "tactic") != null))) {
                  R.child(R.slot($, "snpc"), "tacinfo").value = (R.str((R.str(("<span tooltip=\"" + R.str(R.at($.tactips, R.at($.snpc, "tactic"))) + "\">")) + R.str(R.at($.tacinfo, R.at($.snpc, "tactic"))))) + R.str("</span>"));
                }
                if (R.bool((R.lookup($.snpc, "club") != null))) {
                  R.child(R.slot($, "snpc"), "club").value = R.copy((R.bool(R.eq(R.at($.snpc, "club"), 99)) ? "⟪003274⟫" : (R.bool((R.lookup($.clubinfo, R.at($.snpc, "club")) != null)) ? R.at($.clubinfo, R.at($.snpc, "club")) : "")));
                }
                const _loop22Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm0", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
                _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
                  c.tick();
                  $.value = R.copy(_loop22Source[_loop22Key]);
                  if (R.bool(!R.eq(c.f.strpos($.value, "itm"), false, true))) {
                    $.k_value = R.copy(c.f.str_replace("itm", "itmk", $.value));
                    $.e_value = R.copy(c.f.str_replace("itm", "itme", $.value));
                    $.s_value = R.copy(c.f.str_replace("itm", "itms", $.value));
                    $.sk_value = R.copy(c.f.str_replace("itm", "itmsk", $.value));
                  } else {
                    $.e_value = (R.str($.value) + R.str("e"));
                    $.k_value = (R.str($.value) + R.str("k"));
                    $.s_value = (R.str($.value) + R.str("s"));
                    $.sk_value = (R.str($.value) + R.str("sk"));
                  }
                  if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, $.s_value))))) {
                    if (R.bool($.tooltip)) {
                      if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, $.value))))) {
                        $.para_value = (R.str($.value) + R.str("para"));
                        R.child(R.slot($, "snpc"), $.value).value = R.copy(c.f.parse_nameinfo_desc(R.at($.snpc, $.value), "", "", "", (R.bool((R.lookup($.snpc, $.para_value) != null)) ? R.at($.snpc, $.para_value) : ""), R.at($.snpc, $.k_value)));
                      }
                      if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, $.sk_value))))) {
                        R.child(R.slot($, "snpc"), (R.str($.sk_value) + R.str("_words"))).value = R.copy(c.f.parse_skinfo_desc(R.at($.snpc, $.sk_value), R.at($.snpc, $.k_value)));
                      }
                      if (R.bool(!R.bool(!R.bool(R.lookup($.snpc, $.k_value))))) {
                        R.child(R.slot($, "snpc"), $.k_value).value = R.copy(c.f.parse_kinfo_desc(R.at($.snpc, $.k_value)));
                      }
                    }
                  }
                }
                R.child(R.child(R.child(R.slot($, "tnlist"), $.i), $.tsub), $.n).value = R.copy($.snpc);
                R.remove($, "snpc");
              }
            }
          }
        }
      }
      return $.tnlist;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_item_place", function rule_get_item_place(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      const _loop23Source = $.hplsinfo;
      _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
        c.tick();
        $.hgroup = _loop23Key;
        $.hpls = R.copy(_loop23Source[_loop23Key]);
        R.modify(R.slot($, "plsinfo"), "+", $.hpls);
      }
      $.result = "";
      $.file = R.copy(c.f.config("mapitem", $.gamecfg));
      $.itemlist = R.copy(c.f.openfile($.file));
      $.in = R.copy(c.f.sizeof($.itemlist));
      _loop24: for (($.i = 1); R.bool(((R.cmp($.i, $.in) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.itemlist, $.i)))) && R.bool(!R.eq(c.f.strpos(R.at($.itemlist, $.i), ","), false, true))))) {
          ((_items25) => {
            $.iarea = R.copy(R.at(_items25, 0));
            $.imap = R.copy(R.at(_items25, 1));
            $.inum = R.copy(R.at(_items25, 2));
            $.iname = R.copy(R.at(_items25, 3));
            $.ikind = R.copy(R.at(_items25, 4));
            $.ieff = R.copy(R.at(_items25, 5));
            $.ista = R.copy(R.at(_items25, 6));
            $.iskind = R.copy(R.at(_items25, 7));
            return _items25;
          })(R.copy(c.f.explode(",", R.at($.itemlist, $.i))));
          if (R.bool(R.eq($.iname, $.which))) {
            if (R.bool(R.eq($.iarea, 99))) {
              R.modify(R.slot($, "result"), ".", "⟪022781⟫");
            } else {
              R.modify(R.slot($, "result"), ".", (R.str($.iarea) + "⟪010133⟫"));
            }
            if (R.bool(R.eq($.imap, 99))) {
              R.modify(R.slot($, "result"), ".", "⟪014713⟫");
            } else {
              R.modify(R.slot($, "result"), ".", ("⟪019728⟫" + R.str(R.at($.plsinfo, $.imap))));
            }
            R.modify(R.slot($, "result"), ".", ("⟪011871⟫" + R.str($.inum) + "⟪007061⟫ \r"));
          }
        }
      }
      $.file = R.copy(c.f.config("shopitem", $.gamecfg));
      $.shoplist = R.copy(c.f.openfile($.file));
      const _loop26Source = $.shoplist;
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.lst = R.copy(_loop26Source[_loop26Key]);
        if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
          ((_items27) => {
            $.kind = R.copy(R.at(_items27, 0));
            $.num = R.copy(R.at(_items27, 1));
            $.price = R.copy(R.at(_items27, 2));
            $.area = R.copy(R.at(_items27, 3));
            $.item = R.copy(R.at(_items27, 4));
            return _items27;
          })(R.copy(c.f.explode(",", $.lst)));
          if (R.bool(R.eq($.item, $.which))) {
            R.modify(R.slot($, "result"), ".", (R.str($.area) + "⟪015858⟫(" + R.str($.price) + "⟪000047⟫) \r"));
          }
        }
      }
      $.mixinfo = R.copy(c.f.get_mixinfo());
      const _loop28Source = $.mixinfo;
      _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
        c.tick();
        $.lst = R.copy(_loop28Source[_loop28Key]);
        if (R.bool((R.bool(R.eq(R.at(R.at($.lst, "result"), 0), $.which)) || R.bool(R.eq(R.at(R.at($.lst, "result"), 0), (R.str($.which) + R.str(" "))))))) {
          R.modify(R.slot($, "result"), ".", "⟪015859⟫ \r");
          break _loop28;
        }
      }
      $.file = R.copy(c.f.config("synitem", $.gamecfg));
      $.synlist = R.copy(c.f.openfile($.file));
      const _loop29Source = $.synlist;
      _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
        c.tick();
        $.lst = R.copy(_loop29Source[_loop29Key]);
        if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
          ((_items30) => {
            $.item = R.copy(R.at(_items30, 0));
            $.kind = R.copy(R.at(_items30, 1));
            return _items30;
          })(R.copy(c.f.explode(",", $.lst)));
          if (R.bool(R.eq($.item, $.which))) {
            R.modify(R.slot($, "result"), ".", "⟪015903⟫ \r");
            break _loop29;
          }
        }
      }
      $.file = R.copy(c.f.config("overlay", $.gamecfg));
      $.ovllist = R.copy(c.f.openfile($.file));
      const _loop31Source = $.ovllist;
      _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
        c.tick();
        $.lst = R.copy(_loop31Source[_loop31Key]);
        if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
          ((_items32) => {
            $.item = R.copy(R.at(_items32, 0));
            $.kind = R.copy(R.at(_items32, 1));
            return _items32;
          })(R.copy(c.f.explode(",", $.lst)));
          if (R.bool(R.eq($.item, $.which))) {
            R.modify(R.slot($, "result"), ".", "⟪015902⟫ \r");
            break _loop31;
          }
        }
      }
      $.file = R.copy(c.f.config("present", $.gamecfg));
      $.prslist = R.copy(c.f.openfile($.file));
      const _loop33Source = $.prslist;
      _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
        c.tick();
        $.lst = R.copy(_loop33Source[_loop33Key]);
        if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
          ((_items34) => {
            $.item = R.copy(R.at(_items34, 0));
            $.kind = R.copy(R.at(_items34, 1));
            return _items34;
          })(R.copy(c.f.explode(",", $.lst)));
          if (R.bool(R.eq($.item, $.which))) {
            R.modify(R.slot($, "result"), ".", "⟪015865⟫ \r");
            break _loop33;
          }
        }
      }
      $.file = R.copy(c.f.config("box", $.gamecfg));
      $.boxlist = R.copy(c.f.openfile($.file));
      const _loop35Source = $.boxlist;
      _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
        c.tick();
        $.lst = R.copy(_loop35Source[_loop35Key]);
        if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
          ((_items36) => {
            $.item = R.copy(R.at(_items36, 0));
            $.kind = R.copy(R.at(_items36, 1));
            return _items36;
          })(R.copy(c.f.explode(",", $.lst)));
          if (R.bool(R.eq($.item, $.which))) {
            R.modify(R.slot($, "result"), ".", "⟪015901⟫ \r");
            break _loop35;
          }
        }
      }
      R.modify(R.slot($, "result"), ".", c.f.get_item_npcdrop($.which));
      R.alias(R.slot($, "title_valid"), R.slot(c.globals, "title_valid"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      const _loop37Source = $.title_valid;
      _loop37: for (const _loop37Key of R.keys(_loop37Source)) {
        c.tick();
        $.tv = _loop37Key;
        $.tvarr = R.copy(_loop37Source[_loop37Key]);
        const _loop38Source = $.tvarr;
        _loop38: for (const _loop38Key of R.keys(_loop38Source)) {
          c.tick();
          $.tvkey = _loop38Key;
          $.tvitm = R.copy(_loop38Source[_loop38Key]);
          if (R.bool((R.bool(c.f.in_array($.tvkey, R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]))) && R.bool(R.eq($.which, $.tvitm))))) {
            R.modify(R.slot($, "result"), ".", ("⟪022782⟫" + R.str(R.at($.titles_list, $.tv)) + "⟪022783⟫ \r"));
            break _loop38;
          }
        }
      }
      if (R.bool(R.eq($.which, "⟦i02678⟧"))) {
        R.modify(R.slot($, "result"), ".", "⟪015875⟫ \r");
      }
      if (R.bool(!R.eq(c.objects.position($.which, "hiddenIngredient"), false, true))) {
        R.modify(R.slot($, "result"), ".", "⟪022784⟫\r⟪022785⟫");
      }
      return $.result;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_item_npcdrop", function rule_get_item_npcdrop(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which"]);
    try {
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "cached_npclist"), c.localStatic("get_item_npcdrop", "cached_npclist", () => R.record()));
      $.npcfile = R.copy(c.f.config("npc", $.gamecfg));
      $.addnpcfile = R.copy(c.f.config("addnpc", $.gamecfg));
      $.evonpcfile = R.copy(c.f.config("evonpc", $.gamecfg));
      $.cache_key = (R.str((R.str((R.str((R.str((R.str((R.str($.npcfile) + R.str("|"))) + R.str($.addnpcfile))) + R.str("|"))) + R.str($.evonpcfile))) + R.str("|"))) + R.str((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) ? "1" : "0")));
      if (R.bool(!R.bool((R.lookup($.cached_npclist, $.cache_key) != null)))) {
        $.npcinfo = R.copy(($.anpcinfo = R.copy(($.enpcinfo = R.record()))));
        if (R.bool(c.f.file_exists($.npcfile))) {
          c.include($.npcfile, $, false, false);
        }
        if (R.bool(c.f.file_exists($.addnpcfile))) {
          c.include($.addnpcfile, $, false, false);
        }
        if (R.bool(c.f.file_exists($.evonpcfile))) {
          c.include($.evonpcfile, $, false, false);
        }
        $.nownpclist = R.copy($.npcinfo);
        const _loop39Source = $.anpcinfo;
        _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
          c.tick();
          $.akey = _loop39Key;
          $.anpcs = R.copy(_loop39Source[_loop39Key]);
          if (R.bool(!R.bool((R.lookup($.nownpclist, $.akey) != null)))) {
            R.child(R.slot($, "nownpclist"), $.akey).value = R.copy($.anpcs);
            R.remove(R.at($.nownpclist, $.akey), "sub");
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.anpcs, "sub"))))) {
            const _loop40Source = R.at($.anpcs, "sub");
            _loop40: for (const _loop40Key of R.keys(_loop40Source)) {
              c.tick();
              $.aid = _loop40Key;
              $.anpc = R.copy(_loop40Source[_loop40Key]);
              R.child(R.child(R.child(R.slot($, "nownpclist"), $.akey), "sub"), (R.str("a") + R.str($.aid))).value = R.copy($.anpc);
            }
          }
        }
        const _loop41Source = $.enpcinfo;
        _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
          c.tick();
          $.ekey = _loop41Key;
          $.enpcs = R.copy(_loop41Source[_loop41Key]);
          const _loop42Source = $.enpcs;
          _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
            c.tick();
            $.sname = _loop42Key;
            $.enpc = R.copy(_loop42Source[_loop42Key]);
            R.child(R.child(R.child(R.slot($, "nownpclist"), $.ekey), "sub"), $.sname).value = R.copy($.enpc);
          }
        }
        R.child(R.slot($, "cached_npclist"), $.cache_key).value = R.copy($.nownpclist);
      }
      $.nownpclist = R.copy(R.at($.cached_npclist, $.cache_key));
      $.result = "";
      const _loop43Source = $.nownpclist;
      _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
        c.tick();
        $.ntype = _loop43Key;
        $.npcs = R.copy(_loop43Source[_loop43Key]);
        const _loop44Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
        _loop44: for (const _loop44Key of R.keys(_loop44Source)) {
          c.tick();
          $.nipval = R.copy(_loop44Source[_loop44Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.npcs, "sub"))))) {
            const _loop45Source = R.at($.npcs, "sub");
            _loop45: for (const _loop45Key of R.keys(_loop45Source)) {
              c.tick();
              $.npc = R.copy(_loop45Source[_loop45Key]);
              $.npc = R.copy(c.f.array_merge($.npcs, $.npc));
              if (R.bool((R.bool((R.lookup($.npc, $.nipval) != null)) && R.bool(R.eq($.which, R.at($.npc, $.nipval)))))) {
                $.nresult = ("⟪007199⟫" + R.str(R.at($.npc, "name")) + "⟪022786⟫ \r");
                if (R.bool(R.eq(c.f.strpos($.result, $.nresult), false, true))) {
                  R.modify(R.slot($, "result"), ".", $.nresult);
                }
              }
            }
          }
        }
      }
      return $.result;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
