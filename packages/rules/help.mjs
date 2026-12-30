// BUFFALO · help.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "help");
  c.include("./include/common.inc.php", $, false, true);
  c.include("./include/game.func.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
  $.no_skill_input = 1;
  $.help_ruleset_id = R.copy((R.bool(c.f.function_exists("get_current_ruleset_id")) ? c.f.get_current_ruleset_id() : ""));
  $.help_ending_v2 = (R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()));
  $.help_ruleset_cfg = R.copy((R.bool((R.bool(!R.bool(!R.bool($.help_ruleset_id))) && R.bool(c.f.function_exists("get_ruleset_config")))) ? c.f.get_ruleset_config($.help_ruleset_id) : false));
  $.help_ruleset_name = R.copy((R.bool((R.bool($.help_ruleset_cfg) && R.bool(!R.bool(!R.bool(R.lookup($.help_ruleset_cfg, "name")))))) ? R.at($.help_ruleset_cfg, "name") : $.help_ruleset_id));
  if (R.bool((R.bool((R.bool($.help_ruleset_cfg) && R.bool((R.lookup($.help_ruleset_cfg, "club_skills") != null)))) && R.bool(!R.bool(R.lookup($.help_ruleset_cfg, "club_skills")))))) {
    $.club_skillslist = R.record();
  } else if (R.bool((R.bool(!R.bool(!R.bool($.club_skillslist))) && R.bool(c.f.is_array($.club_skillslist))))) {
    const _loop1Source = c.f.array_keys($.club_skillslist);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.clb_k = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(!R.bool((R.lookup($.clubinfo, $.clb_k) != null)))) {
        R.remove($.club_skillslist, $.clb_k);
      }
    }
  }
  $.mixfile = R.copy(c.f.config("mixitem", $.gamecfg));
  $.shopfile = R.copy(c.f.config("shopitem", $.gamecfg));
  $.mapitemfile = R.copy(c.f.config("mapitem", $.gamecfg));
  $.synfile = R.copy(c.f.config("synitem", $.gamecfg));
  $.ovlfile = R.copy(c.f.config("overlay", $.gamecfg));
  $.presentfile = R.copy(c.f.config("present", $.gamecfg));
  $.boxfile = R.copy(c.f.config("box", $.gamecfg));
  $.vnmixfile = R.copy(c.f.config("vnmixitem", $.gamecfg));
  $.npcfile = R.copy(c.f.config("npc", $.gamecfg));
  $.addnpcfile = R.copy(c.f.config("addnpc", $.gamecfg));
  $.evonpcfile = R.copy(c.f.config("evonpc", $.gamecfg));
  $.mixinfo = R.copy(($.vn_mixinfo = R.record()));
  if (R.bool(c.f.file_exists($.mixfile))) {
    c.include($.mixfile, $, false, false);
  }
  if (R.bool(c.f.file_exists($.vnmixfile))) {
    c.include($.vnmixfile, $, false, false);
  }
  $.mix_cache_key = R.copy((R.bool(!R.bool(!R.bool($.help_ruleset_id))) ? c.f.preg_replace("/[^A-Za-z0-9_]/", "", $.help_ruleset_id) : (R.bool($.help_ending_v2) ? "default" : "legacy")));
  $.help_cache_dir = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/templates"));
  if (R.bool(!R.bool(c.f.is_dir($.help_cache_dir)))) {
    c.f.mkdir($.help_cache_dir, 511, true);
  }
  $.writefile = (R.str((R.str((R.str($.help_cache_dir) + R.str("/mixhelp_"))) + R.str($.mix_cache_key))) + R.str(".htm"));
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
  _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
    c.tick();
    R.child(R.slot($, "itemlst"), $.i).value = R.copy($.i);
  }
  const _loop3Source = $.anpcinfo;
  _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
    c.tick();
    $.akey = _loop3Key;
    $.anpcs = R.copy(_loop3Source[_loop3Key]);
    if (R.bool(!R.bool((R.lookup($.npcinfo, $.akey) != null)))) {
      R.child(R.slot($, "npcinfo"), $.akey).value = R.copy($.anpcs);
      R.remove(R.at($.npcinfo, $.akey), "sub");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup($.anpcs, "sub"))))) {
      const _loop4Source = R.at($.anpcs, "sub");
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.aid = _loop4Key;
        $.anpc = R.copy(_loop4Source[_loop4Key]);
        R.child(R.child(R.child(R.slot($, "npcinfo"), $.akey), "asub"), $.aid).value = R.copy($.anpc);
      }
    }
  }
  const _loop5Source = $.enpcinfo;
  _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
    c.tick();
    $.ekey = _loop5Key;
    $.enpcs = R.copy(_loop5Source[_loop5Key]);
    if (R.bool(!R.bool((R.lookup($.npcinfo, $.ekey) != null)))) {
      R.child(R.slot($, "npcinfo"), $.ekey).value = R.record();
    }
    const _loop6Source = $.enpcs;
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.sname = _loop6Key;
      $.enpc = R.copy(_loop6Source[_loop6Key]);
      R.child(R.child(R.child(R.slot($, "npcinfo"), $.ekey), "esub"), $.sname).value = R.copy($.enpc);
    }
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, 7, true), "asub"))))) {
    const _loop7Source = R.at(R.at($.npcinfo, 7), "asub");
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.aid = _loop7Key;
      $.anpc = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.cmp($.aid, 3) >= 0))) {
        R.child(R.child(R.child(R.slot($, "npcinfo"), 7), "asub_ibis"), $.aid).value = R.copy($.anpc);
      } else {
        R.child(R.child(R.child(R.slot($, "npcinfo"), 7), "asub_classic"), $.aid).value = R.copy($.anpc);
      }
    }
  }
  if (R.bool((R.lookup(R.lookup(R.lookup($.npcinfo, 34, true), "asub", true), 8) != null))) {
    R.remove(R.at(R.at($.npcinfo, 34), "asub"), 8);
  }
  if (R.bool(c.f.function_exists("ruleset_npc_help_filter_hook"))) {
    c.f.ruleset_npc_help_filter_hook(R.slot($, "npcinfo"), R.slot($, "npcdescription"));
  }
  if (!c.options.guide?.hasRoster($)) $.npcinfo = R.copy(c.f.get_npc_helpinfo($.npcinfo));
  $.ty1 = R.dict([1, 1, 2, 88]);
  $.ty2 = R.dict([1, R.list([5, "asub"]), 2, R.list([6, "asub"]), 3, R.list([9, "asub"])]);
  $.ty2a = R.dict([1, R.list([19, "asub"])]);
  $.ty7_ibis = R.dict([1, R.list([7, "asub_ibis"])]);
  $.ty7_classic = R.dict([1, R.list([7, "asub_classic"])]);
  $.ty34 = R.dict([1, R.list([34, "asub"])]);
  $.ty36 = R.dict([1, 36]);
  $.ty3 = R.dict([1, R.list([11, "asub"])]);
  $.ty4 = R.dict([1, 90, 2, 92]);
  $.ty5 = R.dict([1, R.list([2, "asub"])]);
  $.ty6 = R.dict([1, 14, 2, 4]);
  $.ty6e = R.dict([1, R.list([14, "esub"])]);
  $.ty7 = R.dict([1, R.list([13, "asub"])]);
  $.ty8 = R.dict([1, R.list([15, "asub"])]);
  $.ty9 = R.dict([1, 22]);
  $.ty10 = R.dict([1, 21]);
  $.ty11 = R.dict([1, R.list([89, "asub"])]);
  $.ty11e = R.dict([1, R.list([89, "esub"])]);
  $.ty12 = R.dict([1, 24]);
  $.ty13 = R.dict([1, R.list([93, "asub"])]);
  $.ty25a = R.dict([1, R.list([25, "asub"])]);
  $.mix_need_rebuild = !R.bool(c.f.file_exists($.writefile));
  if (R.bool(!R.bool($.mix_need_rebuild))) {
    $.write_mtime = R.copy(c.f.filemtime($.writefile));
    const _loop8Source = R.list([
      R.copy($.vnmixfile),
      R.copy($.mixfile),
      R.copy($.shopfile),
      R.copy($.mapitemfile),
      R.copy($.synfile),
      R.copy($.ovlfile),
      R.copy($.presentfile),
      R.copy($.boxfile),
      R.copy($.npcfile),
      R.copy($.addnpcfile),
      R.copy($.evonpcfile)
    ]);
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.srcfile = R.copy(_loop8Source[_loop8Key]);
      if (R.bool((R.bool((R.bool($.srcfile) && R.bool(c.f.file_exists($.srcfile)))) && R.bool((R.cmp(c.f.filemtime($.srcfile), $.write_mtime) > 0))))) {
        $.mix_need_rebuild = true;
        break _loop8;
      }
    }
  }
  if (R.bool($.mix_need_rebuild)) {
    $.mixitem = R.record();
    $.vmixitem = R.record();
    if (R.bool((R.bool(!R.bool(!R.bool($.mixinfo))) && R.bool(c.f.is_array($.mixinfo))))) {
      const _loop9Source = $.mixinfo;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.mix = R.copy(_loop9Source[_loop9Key]);
        $.mclass = R.copy((R.bool((R.lookup($.mix, "class") != null)) ? R.at($.mix, "class") : "item"));
        if (R.bool(!R.eq($.mclass, "hidden", true))) {
          R.child(R.child(R.slot($, "mix"), "result"), 0).value = R.copy(c.f.parse_nameinfo_desc(R.at(R.at($.mix, "result"), 0)));
          $.raw_sk = R.copy((R.bool((R.lookup(R.lookup($.mix, "result", true), 4) != null)) ? R.at(R.at($.mix, "result"), 4) : ""));
          $.mixitmsk = R.copy((R.bool(!R.bool($.raw_sk)) ? "" : c.f.parse_skinfo_desc($.raw_sk, R.at(R.at($.mix, "result"), 1))));
          $.mixitmk = R.copy(c.f.parse_kinfo_desc(R.at(R.at($.mix, "result"), 1), $.raw_sk));
          R.child(R.child(R.slot($, "mixitem"), $.mclass)).value = R.dict([
            "stuff", R.copy(R.at($.mix, "stuff")),
            "result", R.list([R.copy(R.at(R.at($.mix, "result"), 0)), R.copy($.mixitmk), R.copy(R.at(R.at($.mix, "result"), 2)), R.copy(R.at(R.at($.mix, "result"), 3)), R.copy($.mixitmsk)])
          ]);
        }
      }
    }
    $.mixclass = R.dict([
      "wp", R.list(["⟪001297⟫", "yellow"]),
      "wk", R.list(["⟪001339⟫", "yellow"]),
      "wg", R.list(["⟪001430⟫", "yellow"]),
      "wc", R.list(["⟪001375⟫", "yellow"]),
      "wd", R.list(["⟪001481⟫", "yellow"]),
      "wf", R.list(["⟪006461⟫", "yellow"]),
      "wmu", R.list(["⟪006462⟫", "yellow"]),
      "w", R.list(["⟪006463⟫", "yellow"]),
      "h", R.list(["⟪006464⟫", "lime"]),
      "pokemon", R.list(["⟪006465⟫", "yellow"]),
      "fseed", R.list(["⟪006466⟫", "lime"]),
      "ocg", R.list(["⟪006467⟫", "clan"]),
      "key", R.list(["⟪006468⟫", "lime"]),
      "cube", R.list(["⟪006469⟫", "yellow"]),
      "item", R.list(["⟪006470⟫", "yellow"]),
      "titles", R.list(["⟪006471⟫", "sienna"])
    ]);
    $.mixhelpinfo = "";
    const _loop10Source = $.mixitem;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.class = _loop10Key;
      $.list = R.copy(_loop10Source[_loop10Key]);
      $.classname = R.copy((R.bool((R.lookup(R.lookup($.mixclass, $.class, true), 0) != null)) ? R.at(R.at($.mixclass, $.class), 0) : $.class));
      $.classcolor = R.copy((R.bool((R.lookup(R.lookup($.mixclass, $.class, true), 1) != null)) ? R.at(R.at($.mixclass, $.class), 1) : "yellow"));
      R.modify(R.slot($, "mixhelpinfo"), ".", ("<p><span class=\"" + R.str($.classcolor) + "\">" + R.str($.classname) + "⟪017693⟫</span>：</p>\n"));
      R.modify(R.slot($, "mixhelpinfo"), ".", "<table>\n\t\t\t<tr>\n\t\t\t\t<td class=\"b1\" height=20px><span>⟪011745⟫</span></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011746⟫</span></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011747⟫</span></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011748⟫</span></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011749⟫</span></td>\n\t\t\t\t<td class=\"b1\"></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011750⟫</span></td>\n\t\t\t\t<td class=\"b1\"><span>⟪011751⟫</span></td>\n\t\t\t</tr>\n\t\t\t");
      const _loop11Source = $.list;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.val = R.copy(_loop11Source[_loop11Key]);
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.val, "result", true), 4))))) {
          $.itmskword = (R.str("/") + R.str(R.at(R.at($.val, "result"), 4)));
        } else {
          $.itmskword = "";
        }
        _loop12: for (($.si = 0); R.bool(((R.cmp($.si, 4) <= 0))); R.increment(R.slot($, "si"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool((R.lookup(R.lookup($.val, "stuff", true), $.si) != null)))) {
            R.child(R.child(R.slot($, "val"), "stuff"), $.si).value = "-";
          }
        }
        R.modify(R.slot($, "mixhelpinfo"), ".", "<tr>");
        _loop13: for (($.i = 0); R.bool(((R.cmp($.i, 4) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "mixhelpinfo"), ".", "<td class=\"b3\" ");
          if (R.bool(R.eq($.i, 0))) {
            R.modify(R.slot($, "mixhelpinfo"), ".", "height=20px");
          }
          if (R.bool(!R.eq(R.at(R.at($.val, "stuff"), $.i), "-"))) {
            $.tooltipinfo = R.copy(c.f.get_item_place(R.at(R.at($.val, "stuff"), $.i)));
            if (R.bool(!R.bool(!R.bool($.tooltipinfo)))) {
              R.modify(R.slot($, "mixhelpinfo"), ".", (R.str((R.str("><span tooltip=\"") + R.str($.tooltipinfo))) + R.str("\" ")));
            }
          }
          R.modify(R.slot($, "mixhelpinfo"), ".", (">" + R.str(R.at(R.at($.val, "stuff"), $.i)) + "</span></td>"));
        }
        R.modify(R.slot($, "mixhelpinfo"), ".", ("<td class=\"b3\">→</td>\n\t\t\t<td class=\"b3\"><span>" + R.str(R.at(R.at($.val, "result"), 0)) + "</span></td>\n\t\t\t<td class=\"b3\"><span>" + R.str(R.at(R.at($.val, "result"), 1)) + "/" + R.str(R.at(R.at($.val, "result"), 2)) + "/" + R.str(R.at(R.at($.val, "result"), 3)) + R.str($.itmskword) + "</span></td>\n\t\t\t\t</tr>\n\t\t\t\t"));
      }
      R.modify(R.slot($, "mixhelpinfo"), ".", "</table>\n");
    }
    if (R.bool((R.bool(!R.bool(!R.bool($.vn_mixinfo))) && R.bool(c.f.is_array($.vn_mixinfo))))) {
      const _loop14Source = $.vn_mixinfo;
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.mix = R.copy(_loop14Source[_loop14Key]);
        $.mclass = R.copy((R.bool((R.lookup($.mix, "class") != null)) ? R.at($.mix, "class") : "item"));
        if (R.bool(!R.eq($.mclass, "hidden", true))) {
          R.child(R.child(R.slot($, "mix"), "result"), 0).value = R.copy(c.f.parse_nameinfo_desc(R.at(R.at($.mix, "result"), 0)));
          $.raw_sk = R.copy((R.bool((R.lookup(R.lookup($.mix, "result", true), 4) != null)) ? R.at(R.at($.mix, "result"), 4) : ""));
          $.mixitmsk = R.copy((R.bool(!R.bool($.raw_sk)) ? "" : c.f.parse_skinfo_desc($.raw_sk, R.at(R.at($.mix, "result"), 1))));
          $.mixitmk = R.copy(c.f.parse_kinfo_desc(R.at(R.at($.mix, "result"), 1), $.raw_sk));
          R.child(R.child(R.slot($, "vmixitem"), $.mclass)).value = R.dict([
            "name", R.copy(R.at($.mix, "name")),
            "stuff", R.copy(R.at($.mix, "stuff")),
            "result", R.list([R.copy(R.at(R.at($.mix, "result"), 0)), R.copy($.mixitmk), R.copy(R.at(R.at($.mix, "result"), 2)), R.copy(R.at(R.at($.mix, "result"), 3)), R.copy($.mixitmsk)])
          ]);
        }
      }
    }
    if (R.bool(!R.bool(!R.bool($.vmixitem)))) {
      R.modify(R.slot($, "mixhelpinfo"), ".", "\r <br><span class='evergreen'>⟪017694⟫</span><br> \r");
      const _loop15Source = $.vmixitem;
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.class = _loop15Key;
        $.list = R.copy(_loop15Source[_loop15Key]);
        $.classname = R.copy((R.bool((R.lookup(R.lookup($.mixclass, $.class, true), 0) != null)) ? R.at(R.at($.mixclass, $.class), 0) : $.class));
        $.classcolor = R.copy((R.bool((R.lookup(R.lookup($.mixclass, $.class, true), 1) != null)) ? R.at(R.at($.mixclass, $.class), 1) : "yellow"));
        R.modify(R.slot($, "mixhelpinfo"), ".", ("<p><span class=\"" + R.str($.classcolor) + "\">" + R.str($.classname) + "⟪017693⟫ - ⟪017695⟫</span>：</p>\n"));
        R.modify(R.slot($, "mixhelpinfo"), ".", "<table>\n\t\t\t\t<tr>\n\t\t\t\t\t<td class=\"b1\" width=100px><span>⟪017696⟫</span></td>\n\t\t\t\t\t<td class=\"b1\" height=20px><span>⟪011745⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011746⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011747⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011748⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011749⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011750⟫</span></td>\n\t\t\t\t\t<td class=\"b1\"><span>⟪011751⟫</span></td>\n\t\t\t\t</tr>\n\t\t\t\t");
        const _loop16Source = $.list;
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.val = R.copy(_loop16Source[_loop16Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.val, "result", true), 4))))) {
            $.itmskword = (R.str("/") + R.str(R.at(R.at($.val, "result"), 4)));
          } else {
            $.itmskword = "";
          }
          _loop17: for (($.si = 0); R.bool(((R.cmp($.si, 4) <= 0))); R.increment(R.slot($, "si"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool((R.lookup(R.lookup($.val, "stuff", true), $.si) != null)))) {
              R.child(R.child(R.slot($, "val"), "stuff"), $.si).value = "-";
            }
          }
          R.modify(R.slot($, "mixhelpinfo"), ".", ("<tr><td class=\"b3\">" + R.str(R.at($.val, "name")) + "</td>"));
          _loop18: for (($.i = 0); R.bool(((R.cmp($.i, 4) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            R.modify(R.slot($, "mixhelpinfo"), ".", "<td class=\"b3\" ");
            if (R.bool(R.eq($.i, 0))) {
              R.modify(R.slot($, "mixhelpinfo"), ".", "height=20px");
            }
            if (R.bool(!R.eq(R.at(R.at($.val, "stuff"), $.i), "-"))) {
              $.tooltipinfo = R.copy(c.f.get_item_place(R.at(R.at($.val, "stuff"), $.i)));
              if (R.bool(!R.bool(!R.bool($.tooltipinfo)))) {
                R.modify(R.slot($, "mixhelpinfo"), ".", (R.str((R.str("><span tooltip=\"") + R.str($.tooltipinfo))) + R.str("\" ")));
              }
            }
            R.modify(R.slot($, "mixhelpinfo"), ".", (">" + R.str(R.at(R.at($.val, "stuff"), $.i)) + "</span></td>"));
          }
          R.modify(R.slot($, "mixhelpinfo"), ".", ("<td class=\"b3\">→</td>\n\t\t\t\t<td class=\"b3\"><span>" + R.str(R.at(R.at($.val, "result"), 0)) + "</span></td>\n\t\t\t\t<td class=\"b3\"><span>" + R.str(R.at(R.at($.val, "result"), 1)) + "/" + R.str(R.at(R.at($.val, "result"), 2)) + "/" + R.str(R.at(R.at($.val, "result"), 3)) + R.str($.itmskword) + "</span></td>\n\t\t\t\t\t</tr>\n\t\t\t\t\t"));
        }
        R.modify(R.slot($, "mixhelpinfo"), ".", "</table>\n");
      }
    }
    c.f.writeover($.writefile, $.mixhelpinfo);
  } else {
    $.mixhelpinfo = R.copy(c.f.file_get_contents($.writefile));
  }
  $.extrahead = ("<STYLE type=text/css>\nBODY:not(.nouveau-ui) {\n\tFONT-SIZE: 10pt;MARGIN: 0; color:#eee; FONT-FAMILY: \"Trebuchet MS\",\"Gill Sans\",\"Microsoft Sans Serif\",sans-serif;\n}\nBODY:not(.nouveau-ui) A {\n\tCOLOR: #eee\n}\nBODY:not(.nouveau-ui) A:visited {\n\tCOLOR: #eee\n}\nBODY:not(.nouveau-ui) A:active {\n\tcolor: #98fb98;text-decoration:underline\n}\nDIV.help-body P {\n\tline-height: 18px;\n}\n\nDIV.help {\n\tPADDING-LEFT: 1em;PADDING-right: 1em\n}\n\n.subtitle2 {\n\tfont-family: \"⟪012368⟫\"; color: #98fb98; width: 100%;font-size: 16px;font-weight:900;\n}\n\nDIV.FAQ {\n\tPADDING-LEFT: 1em; line-height:18px\n}\nDIV.FAQ DT {\n\tCOLOR: #98fb98; margin-top: 6px;\n}\nDIV.FAQ DD {\n\tmargin-bottom: 6px;\n}\n\n</STYLE>");
  c.include(c.f.template("help"), $, false, false);
  return 1;
}
