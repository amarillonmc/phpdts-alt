import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/club21.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_extract_trait", function rule_item_extract_trait(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["which","item_position"]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/club21cfg.php")), $, true, false);
      $.which = R.copy(c.f.substr($.which, 0, (-R.num(1))));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "exp"), R.slot(c.globals, "exp"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.eq($.club, 21))) {
        R.modify(R.slot($, "log"), ".", "⟪019236⟫");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.cmp($.item_position, 1) < 0)) || R.bool((R.cmp($.item_position, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.item_position)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.item_position)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.item_position)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.item_position)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.item_position)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.item_position)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.item_position)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.item_position)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.item_position)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.item_position)))));
      R.alias(R.slot($, "oriitm"), R.slot($, R.str((R.str("itm") + R.str($.item_position)))));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.item_position)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.item_position)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.item_position)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.item_position)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.item_position)))));
      if(!["itm","itme","itms","itmsk"].includes($.which)) { R.modify(R.slot($,"log"),".","⟪019237⟫<br>"); $.mode="command"; return null; }
      $.tmp_trait = R.copy($[R.str((R.str($.which) + R.str($.item_position)))]);
      if (R.bool((R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "c21_sacrifice", true), "active") != null))) {
        $.sacrifice_flag = R.copy(R.at(R.at(R.at($.clbpara, "skillpara"), "c21_sacrifice"), "active"));
      }
      if (R.bool(!R.eq(c.f.strpos($.itmsk, "🔰"), false, true))) {
        R.modify(R.slot($, "log"), ".", "⟪019239⟫<br>⟪019238⟫<br><br>");
        R.modify(R.slot($, "log"), ".", "⟪019240⟫<br>");
        return null;
      }
      if (R.bool((R.bool(R.eq(c.f.strpos($.itmk, "D"), 0, true)) || R.bool(R.eq(c.f.strpos($.itmk, "W"), 0, true))))) {
        if (R.bool(R.eq($.which, "itm"))) {
          if (R.bool(R.eq(c.objects.position($.itm, "marked"), false, true))) {
            $.namefrags = R.copy(c.f.item_extract_namefrag_check($.itm));
            if (R.bool(!R.bool(!R.bool($.namefrags)))) {
              if (R.bool((R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "c21_discovery", true), "frag") != null))) {
                $.discover_frag = R.copy(R.at(R.at(R.at($.clbpara, "skillpara"), "c21_discovery"), "frag"));
              }
              if (R.bool(!R.eq(c.objects.findFragment($.itm,$.discover_frag), false, true))) {
                R.modify(R.slot($,"log"),".",event("fragmentFind",{fragment:'<span class="yellow">'+R.str($.discover_frag)+'</span>'})+"<br>");
                R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), "c21_discovery"), "frag").value = "⟦v00013⟧";
                if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "skillpara", true), "c21_discovery", true), "count")))) {
                  R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), "c21_discovery"), "count").value = 1;
                } else {
                  R.modify(R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), "c21_discovery"), "count"), "+", 1);
                  if (R.bool((R.cmp(R.at(R.at(R.at($.clbpara, "skillpara"), "c21_discovery"), "count"), 4) >= 0))) {
                    R.child(R.child(R.child(R.slot($, "clbpara"), "skillpara"), "c21_discovery"), "rank").value = 2;
                  }
                  if (R.bool(R.eq(R.at(R.at(R.at($.clbpara, "skillpara"), "c21_discovery"), "count"), 7))) {
                    R.modify(R.slot($, "log"), ".", "⟪019242⟫<br>");
                    $.exp = R.add($.exp, 888);
                  }
                }
              }
              $.itm = (R.str((R.str("🥚") + R.str($.namefrags))) + R.str("⟪019243⟫"));
              $.itmk = "🥚";
              $.itme = "0";
              $.itms = "1";
              $.itmsk = "";
              R.modify(R.slot($, "log"), ".", "⟪019244⟫<br>");
              return null;
            } else {
              R.modify(R.slot($, "log"), ".", "⟪019245⟫<br>");
              return null;
            }
          } else {
            R.modify(R.slot($, "log"), ".", "⟪019245⟫<br>");
            return null;
          }
        } else if (R.bool(R.eq($.which, "itme"))) {
          $.sp_cost = (R.num($.itme_extract_rate) * R.num($.itme));
          if (R.bool((R.cmp($.sp, $.sp_cost) < 0))) {
            if (R.bool(!R.bool(!R.bool($.sacrifice_flag)))) {
              $.result = R.copy(c.f.extract_sacrifice($.sp_cost));
              if (R.bool(($.result != null))) {
                if (R.bool(R.eq($.result, (-R.num(1))))) {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
                  c.f.death("club21_burnout");
                  return null;
                } else {
                  $.sp_cost = R.copy($.result);
                }
              }
            } else {
              R.modify(R.slot($, "log"), ".", "⟪019246⟫<br>");
              return null;
            }
          }
          $.itm = (R.str((R.str("🥚") + R.str($.oriitm))) + R.str("⟪019247⟫"));
          R.modify(R.slot($,"log"),".",event("fragmentCost",{points:$.sp_cost})+"<br>");
          R.modify(R.slot($, "sp"), "-", $.sp_cost);
        } else if (R.bool(R.eq($.which, "itms"))) {
          if (R.bool(R.eq($.itms, "∞"))) {
            $.sp_cost = (R.num($.itms_infinite_extract_rate) * R.num(1));
            if (R.bool((R.cmp($.sp, $.sp_cost) < 0))) {
              if (R.bool(!R.bool(!R.bool($.sacrifice_flag)))) {
                $.result = R.copy(c.f.extract_sacrifice($.sp_cost));
                if (R.bool(($.result != null))) {
                  if (R.bool(R.eq($.result, (-R.num(1))))) {
                    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
                    c.f.death("club21_burnout");
                    return null;
                  } else {
                    $.sp_cost = R.copy($.result);
                  }
                }
              } else {
                R.modify(R.slot($, "log"), ".", "⟪019246⟫<br>");
                return null;
              }
            }
            $.itm = (R.str((R.str("🥚") + R.str($.oriitm))) + R.str("⟪019249⟫"));
            R.modify(R.slot($,"log"),".",event("fragmentCost",{points:$.sp_cost})+"<br>");
            R.modify(R.slot($, "sp"), "-", $.sp_cost);
            $.itmk = "";
            $.itme = "0";
            $.itms = "∞";
            $.itmsk = "";
            $[R.str((R.str($.which) + R.str($.item_position)))] = R.copy($.tmp_trait);
            $.itmk = "🥚";
            R.modify(R.slot($, "log"), ".", "⟪019244⟫<br>");
            return null;
          }
          $.sp_cost = (R.num($.itms_extract_rate) * R.num($.itms));
          if (R.bool((R.cmp($.sp, $.sp_cost) < 0))) {
            if (R.bool(!R.bool(!R.bool($.sacrifice_flag)))) {
              $.result = R.copy(c.f.extract_sacrifice($.sp_cost));
              if (R.bool(($.result != null))) {
                if (R.bool(R.eq($.result, (-R.num(1))))) {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
                  c.f.death("club21_burnout");
                  return null;
                } else {
                  $.sp_cost = R.copy($.result);
                }
              }
            } else {
              R.modify(R.slot($, "log"), ".", "⟪019246⟫<br>");
              return null;
            }
          }
          $.itm = (R.str((R.str("🥚") + R.str($.oriitm))) + R.str("⟪019249⟫"));
          R.modify(R.slot($,"log"),".",event("fragmentCost",{points:$.sp_cost})+"<br>");
          R.modify(R.slot($, "sp"), "-", $.sp_cost);
        } else if (R.bool(R.eq($.which, "itmsk"))) {
          c.f.preg_match_all("/./u", $.itmsk, R.slot($, "matches"));
          if (R.bool(!R.bool(R.lookup($.matches, 0)))) {
            R.modify(R.slot($, "log"), ".", "⟪019245⟫<br>");
            return null;
          }
          $.sp_cost = 0;
          const _loop1Source = R.at($.matches, 0);
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.single_itmsk = R.copy(_loop1Source[_loop1Key]);
            if (R.bool((R.lookup($.itmsk_extract_rate, $.single_itmsk) != null))) {
              R.modify(R.slot($, "sp_cost"), "+", (R.num(1) * R.num(R.at($.itmsk_extract_rate, $.single_itmsk))));
            }
          }
          if (R.bool((R.cmp($.sp, $.sp_cost) < 0))) {
            if (R.bool(!R.bool(!R.bool($.sacrifice_flag)))) {
              $.result = R.copy(c.f.extract_sacrifice($.sp_cost));
              if (R.bool(($.result != null))) {
                if (R.bool(R.eq($.result, (-R.num(1))))) {
                  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
                  c.f.death("club21_burnout");
                  return null;
                } else {
                  $.sp_cost = R.copy($.result);
                }
              }
            } else {
              R.modify(R.slot($, "log"), ".", "⟪019246⟫<br>");
              return null;
            }
          }
          $.itm = (R.str((R.str("🥚") + R.str($.oriitm))) + R.str("⟪019250⟫"));
          R.modify(R.slot($,"log"),".",event("fragmentCost",{points:$.sp_cost})+"<br>");
          R.modify(R.slot($, "sp"), "-", $.sp_cost);
        }
        $.itmk = "";
        $.itme = "0";
        $.itms = "0";
        $.itmsk = "";
        $[R.str((R.str($.which) + R.str($.item_position)))] = R.copy($.tmp_trait);
        R.modify(R.slot($, "itms"), "+", 1);
        $.itmk = "🥚";
        R.modify(R.slot($, "log"), ".", "⟪019244⟫<br>");
      } else {
        R.modify(R.slot($, "log"), ".", "⟪019245⟫<br>");
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("item_add_trait", function rule_item_add_trait(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["choice1","choice2"]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/club21cfg.php")), $, true, false);
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      if (R.bool(!R.eq($.club, 21))) {
        R.modify(R.slot($, "log"), ".", "⟪019236⟫");
        $.mode = "command";
        return null;
      }
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.choice1)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.choice1)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.choice1)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.choice1)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.choice1)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.choice1)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.choice1)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.choice1)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.choice1)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.choice1)))));
      R.alias(R.slot($, R.str((R.str("itm") + R.str($.choice2)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.choice2)))));
      R.alias(R.slot($, R.str((R.str("itmk") + R.str($.choice2)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.choice2)))));
      R.alias(R.slot($, R.str((R.str("itme") + R.str($.choice2)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.choice2)))));
      R.alias(R.slot($, R.str((R.str("itms") + R.str($.choice2)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.choice2)))));
      R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.choice2)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.choice2)))));
      R.alias(R.slot($, "itmc1"), R.slot($, R.str((R.str("itm") + R.str($.choice1)))));
      R.alias(R.slot($, "itmkc1"), R.slot($, R.str((R.str("itmk") + R.str($.choice1)))));
      R.alias(R.slot($, "itmec1"), R.slot($, R.str((R.str("itme") + R.str($.choice1)))));
      R.alias(R.slot($, "itmsc1"), R.slot($, R.str((R.str("itms") + R.str($.choice1)))));
      R.alias(R.slot($, "itmskc1"), R.slot($, R.str((R.str("itmsk") + R.str($.choice1)))));
      R.alias(R.slot($, "itmc2"), R.slot($, R.str((R.str("itm") + R.str($.choice2)))));
      R.alias(R.slot($, "itmkc2"), R.slot($, R.str((R.str("itmk") + R.str($.choice2)))));
      R.alias(R.slot($, "itmec2"), R.slot($, R.str((R.str("itme") + R.str($.choice2)))));
      R.alias(R.slot($, "itmsc2"), R.slot($, R.str((R.str("itms") + R.str($.choice2)))));
      R.alias(R.slot($, "itmskc2"), R.slot($, R.str((R.str("itmsk") + R.str($.choice2)))));
      if (R.bool((R.bool(!R.eq($.itmkc1, "🥚")) || R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.itmkc2, "D"), 0, true)) && R.bool(!R.eq(c.f.strpos($.itmkc2, "W"), 0, true)))) && R.bool(!R.eq($.itmkc2, "🥚", true))))))) {
        R.modify(R.slot($, "log"), ".", "⟪019251⟫<br>");
        return null;
      }
      if (R.bool((R.bool(R.eq($.itmkc1, "🥚")) && R.bool(R.eq($.itmkc2, "🥚"))))) {
        $.itmn_result = R.copy(c.f.item_extract_namefrag_check((R.str($.itmc1) + R.str($.itmc2))));
        if (R.bool(!R.bool(!R.bool($.itmn_result)))) {
          $.itmc2 = (R.str((R.str("🥚") + R.str($.itmn_result))) + R.str("⟪019252⟫"));
        } else {
          $.itmc2 = "⟪019253⟫";
        }
        $.itmkc2 = (R.str($.itmkc1) + R.str($.itmkc2));
        $.itmec2 = R.add(R.int($.itmec1), R.int($.itmec2));
        if (R.bool((R.bool(R.eq($.itmsc1, "∞")) || R.bool(R.eq($.itmsc2, "∞"))))) {
          $.itmsc2 = "∞";
        } else {
          $.itmsc2 = (R.num(R.add(R.int($.itmsc1), R.int($.itmsc2))) - R.num(1));
        }
        $.itmskc2 = (R.str($.itmskc1) + R.str($.itmskc2));
        $.itmkc2 = "🥚";
        R.modify(R.slot($, "log"), ".", "⟪019254⟫<br>");
        c.f.destory_single_item(R.slot($, "pdata"), $.choice1);
        return null;
      } else if (R.bool((R.cmp($.rage, 50) < 0))) {
        R.modify(R.slot($, "log"), ".", "⟪019255⟫<br>");
        return null;
      }
      R.modify(R.slot($, "rage"), "-", 50);
      $.itmn_result = R.copy(c.f.item_extract_namefrag_check($.itmc1));
      $.namefrag_total_rate = R.copy(c.f.item_add_namefrag_check($.itmn_result));
      if (R.bool(!R.bool(!R.bool($.itmn_result)))) {
        if (R.bool(!R.eq(c.f.strpos($.itmc2, "🥚"), false, true))) {
          $.loc = R.copy(c.f.mb_strpos($.itmc2, "🥚"));
          $.itmn_result = (R.str($.itmn_result) + R.str(c.f.mb_substr($.itmc2, 0, $.loc)));
          $.itmc2 = R.copy(c.f.mb_substr($.itmc2, R.add($.loc, 1), null));
        }
        $.len_ori_name = R.copy(c.objects.width($.itmc2));
        if (R.bool((R.cmp(c.objects.width($.itmn_result), (R.num(29) - R.num($.len_ori_name))) > 0))) {
          $.itmn_result = R.copy(c.objects.truncate($.itmn_result, (R.num(29) - R.num($.len_ori_name))));
        }
        $.itmn_result = R.copy(c.f.namefrag_unique($.itmn_result));
        $.itmc2 = (R.str((R.str($.itmn_result) + R.str("🥚"))) + R.str($.itmc2));
      }
      $.itmkc2 = (R.str($.itmkc1) + R.str($.itmkc2));
      $.itmec2 = R.add(R.int($.itmec1), R.int($.itmec2));
      $.itmec2 = R.int((R.num($.itmec2) * R.num($.namefrag_total_rate)));
      if (R.bool((R.bool(R.eq($.itmsc1, "∞")) || R.bool(R.eq($.itmsc2, "∞"))))) {
        $.itmsc2 = "∞";
      } else {
        $.itmsc2 = (R.num(R.add(R.int($.itmsc1), R.int($.itmsc2))) - R.num(1));
      }
      $.itmskc2 = (R.str($.itmskc1) + R.str($.itmskc2));
      R.modify(R.slot($, "log"), ".", "⟪019256⟫<br>");
      c.f.destory_single_item(R.slot($, "pdata"), $.choice1);
      $.itmskc2 = R.copy([...new Set(R.str($.itmskc2))].join(""));
      $.itmkc2 = R.copy(c.f.str_replace("🥚", "", $.itmkc2));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("generate_name_fragment_list", function rule_generate_name_fragment_list(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/club21cfg.php")), $, false, false);
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.child(R.slot($, "gamevars"), "name_fragment_list").value = R.record();
      _loop2: for (($.i = 0); R.bool(((R.cmp($.i, 4) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.fragment_keys = R.copy(c.f.array_rand(R.at($.item_name_fragment_list, $.i), R.at($.name_fragment_available_num, $.i)));
        $.fragments = R.record();
        const _loop3Source = $.fragment_keys;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.key = R.copy(_loop3Source[_loop3Key]);
          R.child(R.slot($, "fragments")).value = R.copy(R.at(R.at($.item_name_fragment_list, $.i), $.key));
        }
        R.child(R.child(R.slot($, "gamevars"), "name_fragment_list"), $.i).value = R.copy($.fragments);
      }
      c.f.save_gameinfo();
      return R.at($.gamevars, "name_fragment_list");
      return null;
    } finally { R.release($); }
  });
  c.declare("item_extract_namefrag_check", function rule_item_extract_namefrag_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    return c.objects.fragments(c,$.itm,"extract");
    return null;
  });
  c.declare("item_add_namefrag_check", function rule_item_add_namefrag_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    return c.objects.fragments(c,$.itm,"factor");
    return null;
  });
  c.declare("namefrag_unique", function rule_namefrag_unique(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm"]);
    return c.objects.fragments(c,$.itm,"unique");
    return null;
  });
  c.declare("consume_trait", function rule_consume_trait(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item_position"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "club"), R.slot(c.globals, "club"));
      if (R.bool(!R.eq($.club, 21))) {
        R.modify(R.slot($, "log"), ".", "⟪019236⟫");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.cmp($.item_position, 1) < 0)) || R.bool((R.cmp($.item_position, 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if($.data["itmk"+$.item_position]!=="🥚"||!R.bool($.data["itms"+$.item_position])) { R.modify(R.slot($,"log"),".","⟪019237⟫<br>"); $.mode="command"; return null; }
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.item_position)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.item_position)))));
      if (R.bool(R.eq($.itms, "∞", true))) {
        $.itms = 120;
      }
      if (R.bool(!R.bool(R.lookup($.clbpara, "consumpt")))) {
        R.child(R.slot($, "clbpara"), "consumpt").value = 0;
      }
      R.child(R.slot($, "clbpara"), "consumpt").value = R.add(R.add(R.at($.clbpara, "consumpt"), $.itme), $.itms);
      c.f.destory_single_item(R.slot($, "pdata"), $.item_position);
      R.modify(R.slot($, "log"), ".", "⟪019257⟫<br>");
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("extract_sacrifice", function rule_extract_sacrifice(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sp_cost"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
        $.hp_reset_dice = R.copy(c.f.rand(0, 99));
        $.hp_difference = (R.num($.hp) - R.num($.mhp));
        if (R.bool((R.cmp($.hp_reset_dice, 90) > 0))) {
          $.hp = R.copy($.mhp);
          R.modify(R.slot($,"log"),".",event("fragmentReset",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>'})+"<br>");
        } else if (R.bool((R.cmp($.hp_reset_dice, 75) > 0))) {
          R.modify(R.slot($, "hp"), "-", c.f.round(R.arithmetic($.hp_difference, "/", 2)));
          R.modify(R.slot($,"log"),".",event("fragmentDrain",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>'})+"<br>");
        } else if (R.bool((R.cmp($.hp_reset_dice, 50) > 0))) {
          R.modify(R.slot($, "hp"), "-", c.f.round(R.arithmetic($.hp_difference, "/", 3)));
          R.modify(R.slot($,"log"),".",event("fragmentDrain",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>'})+"<br>");
        } else {
          R.modify(R.slot($, "hp"), "-", c.f.round(R.arithmetic($.hp_difference, "/", 4)));
          R.modify(R.slot($,"log"),".",event("fragmentDrain",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>'})+"<br>");
        }
      }
      if (R.bool((R.cmp(R.add($.sp, $.hp), $.sp_cost) <= 0))) {
        $.sacrifice_dice = R.copy(c.f.rand(0, 99));
        $.death_obbs = R.copy(c.f.get_skillvars("c21_sacrifice", "death_obbs"));
        if (R.bool((R.cmp($.sacrifice_dice, $.death_obbs) < 0))) {
          R.modify(R.slot($,"log"),".",event("fragmentBurn",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>'})+"<br>⟪019262⟫"+"<br>");
          $.death_flag = (-R.num(1));
          return $.death_flag;
        } else {
          $.hp_cost = (R.num($.hp) - R.num(1));
          R.modify(R.slot($, "hp"), "-", $.hp_cost);
          $.sp_cost = R.copy($.sp);
          R.modify(R.slot($,"log"),".",event("fragmentLimit",{storm:'<span class="glitchb">'+R.str("⟪002135⟫")+'</span>',points:$.hp_cost})+"<br>");
        }
      } else {
        $.hp_cost = (R.num($.sp_cost) - R.num($.sp));
        R.modify(R.slot($, "hp"), "-", $.hp_cost);
        $.sp_cost = R.copy($.sp);
        R.modify(R.slot($,"log"),".",event("fragmentBlood",{points:$.hp_cost})+"<br>");
      }
      return $.sp_cost;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
