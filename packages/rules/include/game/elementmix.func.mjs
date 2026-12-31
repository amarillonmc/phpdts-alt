import {event} from "../../../engine/events.mjs"
import {validBatches} from "../../../engine/elements.mjs"
// BUFFALO · include/game/elementmix.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("emix_init_elements_tags", function rule_emix_init_elements_tags(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["eid","etype","ekey","data"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      R.extract($, $.data, c.constant("EXTR_REFS"));

      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "tags", true), $.eid, true), $.etype, true), $.ekey))))) {
        $.tagid = R.copy(R.at(R.at(R.at($.temp_etags, $.eid), $.etype), $.ekey));
        $.tagcolor = R.copy((R.bool(R.eq($.etype, "dom")) ? "" : ""));
        $.tagtype = R.copy((R.bool(R.eq($.etype, "dom")) ? "iteminfo" : "itemspkinfo"));
        $.tagskdesc = R.copy(R.at($[R.str($.tagtype)], $.tagid));
        if (R.bool(R.eq($.tagskdesc, "⟦k00001⟧"))) {
          $.tagskdesc = "⟪017118⟫";
        }
        if (R.bool(R.eq($.tagskdesc, "⟦k00002⟧"))) {
          $.tagskdesc = "⟪014089⟫";
        }
        if (R.bool(R.eq($.tagskdesc, "⟦k00003⟧"))) {
          $.tagskdesc = "⟪007007⟫";
        }
        $.tag=event($.etype==="dom"?"elementPrimary":"elementSecondary",{trait:R.str($.tagskdesc)});
      } else {
        $.tag = "<span class=\"grey\">？</span>";
      }
      return $.tag;
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_init_elements_info", function rule_emix_init_elements_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "r_elements_info"), R.slot(c.globals, "r_elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "d"))))) {
        $.smhint = "<span class=\"blueseed b\">⟪019827⟫</span><br><ul>";
        const _loop1Source = $.emix_fixlist;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.key = _loop1Key;
          $.list = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "d", true), (R.str("d") + R.str($.key))))))) {
            R.modify(R.slot($, "smhint"), ".", "<li style=\"margin-left:-20px\"><span>");
            const _loop2Source = R.at($.list, "stuff");
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.skey = _loop2Key;
              $.slist = R.copy(_loop2Source[_loop2Key]);
              if (R.bool(!R.eq($.skey, 0))) {
                R.modify(R.slot($, "smhint"), ".", " + ");
              }
              R.modify(R.slot($,"smhint"),".",event("elementBatch",{amount:R.at($.slist,1),element:R.str(R.at($.r_elements_info,R.at($.slist,0)))}));
            }
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str(" →  <span class=''>") + R.str(c.f.parse_itemmix_resultshow(R.at($.list, "result"))))) + R.str("</span>")));
            R.modify(R.slot($, "smhint"), ".", "</span></li>");
          }
        }
        R.modify(R.slot($, "smhint"), ".", "</ul>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd"))))) {
        R.modify(R.slot($, "smhint"), ".", "<br><span class=\"blueseed b\">⟪019828⟫</span><br><ul>");
        const _loop3Source = R.at($.gamevars, "rand_emixfixres");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.key = _loop3Key;
          $.list = R.copy(_loop3Source[_loop3Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd", true), (R.str("h") + R.str($.key))))))) {
            R.modify(R.slot($, "smhint"), ".", "<li style=\"margin-left:-20px\"><span>");
            const _loop4Source = R.at($.list, "stuff");
            _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
              c.tick();
              $.skey = _loop4Key;
              $.slist = R.copy(_loop4Source[_loop4Key]);
              if (R.bool(!R.eq($.skey, 0))) {
                R.modify(R.slot($, "smhint"), ".", " + ");
              }
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd", true), (R.str("h") + R.str($.key)), true), (R.str("s") + R.str($.skey))))))) {
                R.modify(R.slot($,"smhint"),".",event("elementBatch",{amount:R.at($.slist,1),element:R.str(R.at($.r_elements_info,R.at($.slist,0)))}));
              } else {
                R.modify(R.slot($, "smhint"), ".", "<span class='grey'>？？</span>");
              }
            }
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str(" →  <span class=''>") + R.str(c.f.parse_itemmix_resultshow(R.at(R.at($.rand_emix_fixlist, $.key), "result"))))) + R.str("</span>")));
            R.modify(R.slot($, "smhint"), ".", "</span></li>");
          }
        }
        R.modify(R.slot($, "smhint"), ".", "</ul>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "dd"))))) {
        R.modify(R.slot($, "smhint"), ".", "<br><span class=\"blueseed b\">⟪019829⟫</span><br><ul>");
        const _loop5Source = $.dommix_list;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.key = _loop5Key;
          $.list = R.copy(_loop5Source[_loop5Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "dd", true), (R.str("dd") + R.str($.key))))))) {
            R.modify(R.slot($, "smhint"), ".", "<li style=\"margin-left:-20px\"><span>");
            const _loop6Source = R.at($.list, "stuff");
            _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
              c.tick();
              $.skey = _loop6Key;
              $.slist = R.copy(_loop6Source[_loop6Key]);
              if (R.bool(!R.eq($.skey, 0))) {
                R.modify(R.slot($, "smhint"), ".", " + ");
              }
              R.modify(R.slot($,"smhint"),".",event("elementPrimary",{trait:R.str(c.f.parse_kinfo_desc($.slist))}));
            }
            $.smobbs = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.list, "obbs")))) ? (R.str((R.str("(") + R.str(R.at($.list, "obbs")))) + R.str("%)")) : ""));
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str((" →  <span class='grey'>" + R.str($.smobbs) + "</span>")) + R.str(c.f.parse_kinfo_desc(R.at($.list, "result"))))) + R.str("")));
            R.modify(R.slot($, "smhint"), ".", "</span></li>");
          }
        }
        R.modify(R.slot($, "smhint"), ".", "</ul>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "sd"))))) {
        R.modify(R.slot($, "smhint"), ".", "<br><span class=\"blueseed b\">⟪019830⟫</span><br><ul>");
        $.submix_list = R.copy(c.f.array_merge_recursive($.submix_list, R.at($.gamevars, "rand_emixsubres")));
        const _loop7Source = $.submix_list;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.key = _loop7Key;
          $.list = R.copy(_loop7Source[_loop7Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "sd", true), (R.str("sd") + R.str($.key))))))) {
            R.modify(R.slot($, "smhint"), ".", "<li style=\"margin-left:-20px\"><span>");
            const _loop8Source = R.at($.list, "stuff");
            _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
              c.tick();
              $.skey = _loop8Key;
              $.slist = R.copy(_loop8Source[_loop8Key]);
              if (R.bool(!R.eq($.skey, 0))) {
                R.modify(R.slot($, "smhint"), ".", " + ");
              }
              R.modify(R.slot($,"smhint"),".",event("elementSecondary",{trait:R.str(c.f.parse_skinfo_desc($.slist))}));
            }
            $.smobbs = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.list, "obbs")))) ? (R.str((R.str("(") + R.str(R.at($.list, "obbs")))) + R.str("%)")) : ""));
            R.modify(R.slot($, "smhint"), ".", (R.str((R.str((" →  <span class='grey'>" + R.str($.smobbs) + "</span>")) + R.str(c.f.parse_skinfo_desc(R.at($.list, "result"))))) + R.str("")));
            R.modify(R.slot($, "smhint"), ".", "</span></li>");
          }
        }
        R.modify(R.slot($, "smhint"), ".", "</ul>");
      }
      return $.smhint;
      return null;
    } finally { R.release($); }
  });
  c.declare("quick_add_mix_elements", function rule_quick_add_mix_elements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    try {
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "r_elements_info"), R.slot(c.globals, "r_elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      R.extract($, $.data, c.constant("EXTR_REFS"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemplace.func.php")), $, true, false);
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "d"))))) {
        const _loop9Source = $.emix_fixlist;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.key = _loop9Key;
          $.list = R.copy(_loop9Source[_loop9Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "d", true), (R.str("d") + R.str($.key))))))) {
            $.emix_arr = R.copy(c.f.json_encode(R.at($.list, "stuff")));
            R.modify(R.slot($, "quickmix"), ".", (R.str((R.str("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddMixElements(") + R.str($.emix_arr))) + R.str(");\"> ")));
            R.modify(R.slot($, "quickmix"), ".", (R.str((R.str("<span class=''>") + R.str(c.f.parse_itemmix_resultshow(R.at($.list, "result"))))) + R.str("</span><br>")));
          }
        }
        R.modify(R.slot($, "quickmix"), ".", "</ul>");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd"))))) {
        const _loop10Source = R.at($.gamevars, "rand_emixfixres");
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.key = _loop10Key;
          $.list = R.copy(_loop10Source[_loop10Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd", true), (R.str("h") + R.str($.key))))))) {
            $.flag_complete = 1;
            const _loop11Source = R.at($.list, "stuff");
            _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
              c.tick();
              $.skey = _loop11Key;
              $.slist = R.copy(_loop11Source[_loop11Key]);
              if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup(R.lookup($.clbpara, "elements", true), "info", true), "hd", true), (R.str("h") + R.str($.key)), true), (R.str("s") + R.str($.skey)))))) {
                $.flag_complete = 0;
                break _loop11;
              }
            }
            if (R.bool(R.eq($.flag_complete, 0))) {
              continue _loop10;
            }
            $.emix_arr = R.copy(c.f.json_encode(R.at($.list, "stuff")));
            R.modify(R.slot($, "quickmix"), ".", (R.str((R.str("<input type=\"button\" value=\"⟪012037⟫\" onclick=\"AddMixElements(") + R.str($.emix_arr))) + R.str(");\"> ")));
            R.modify(R.slot($, "quickmix"), ".", (R.str((R.str("<span class=''>") + R.str(c.f.parse_itemmix_resultshow(R.at(R.at($.rand_emix_fixlist, $.key), "result"))))) + R.str("</span><br>")));
          }
        }
        R.modify(R.slot($, "quickmix"), ".", "</ul>");
      }
      return $.quickmix;
      return null;
    } finally { R.release($); }
  });
  c.declare("split_corpse_to_elements", function rule_split_corpse_to_elements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata","emode"], [0]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.child(R.slot($, "edata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.edata, "clbpara")));
      if (R.bool((R.bool(!R.eq($.club, 20)) || R.bool((R.bool(R.eq($.emode, "c20_zombie")) && R.bool(c.f.check_skill_unlock("c20_zombie", $.data))))))) {
        R.modify(R.slot($, "log"), ".", "⟪019831⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.emode, "element_split")) && R.bool(c.f.in_array(R.at($.edata, "type"), $.no_type_to_e_list)))) || R.bool((R.bool(R.eq($.emode, "c20_zombie")) && R.bool(c.f.in_array(R.at($.edata, "type"), c.f.get_skillvars($.emode, "notype")))))))) {
        $.desc = R.copy((R.bool(R.eq($.emode, "element_split")) ? "⟪019832⟫" : "⟪019833⟫"));
        R.modify(R.slot($,"log"),".",event("elementDenied",{name:R.str(R.at($.edata,"name")),action:$.desc})+"<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(R.eq($.emode, "c20_zombie")) && R.bool(!R.bool(c.f.check_skill_unlock("inf_zombie", $.edata)))))) {
        R.modify(R.slot($, "log"), ".", "⟪019836⟫<br>");
        $.mode = "command";
        return null;
      }
      $.ev_arr = R.record();
      if (R.bool(R.eq($.emode, "element_split"))) {
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementBreak",{source:R.str(R.at($.edata,"name"))}))+'</span>'+"<br>");
      } else {
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementSmoke",{name:R.str(R.at($.edata,"name"))}))+'</span>'+"<br>");
      }
      if (R.bool((R.bool(R.eq($.emode, "element_split")) && R.bool(!R.bool(!R.bool(R.lookup($.split_spcorpse_fix, R.at($.edata, "type")))))))) {
        c.f.esplit_vip_things($.ev_arr, $.edata, R.slot($, "data"));
      }
      $.ev_lvl = R.copy(c.f.ceil((R.num(R.at($.edata, "lvl")) * R.num($.split_corpse_lvl_r))));
      $.corpse_itm_arr = R.copy(c.f.pack_corpse(R.slot($, "edata")));
      $.ev_arr = R.copy(c.f.esplit_get_values_by_iarr($.corpse_itm_arr, $.ev_arr, R.slot($, "data")));
      $.total_addev = 0;
      const _loop12Source = $.elements_info;
      _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
        c.tick();
        $.e_key = _loop12Key;
        $.e_info = R.copy(_loop12Source[_loop12Key]);
        $.add_ev = R.copy(c.f.ceil(R.add(R.at($.ev_arr, $.e_key), $.ev_lvl)));
        if (R.bool(R.at($.edata, (R.str("element") + R.str($.e_key))))) {
          R.modify(R.slot($, "add_ev"), "+", R.at($.edata, (R.str("element") + R.str($.e_key))));
          R.child(R.slot($, "edata"), (R.str("element") + R.str($.e_key))).value = 0;
        }
        if (R.bool(R.eq($.emode, "element_split"))) {
          $.add_ev = R.copy(c.f.get_clbskill_emgain_r($.add_ev, R.slot($, "data")));
          R.modify(R.slot($, R.str((R.str("element") + R.str($.e_key)))), "+", $.add_ev);
          R.modify(R.slot($, "total_addev"), "+", $.add_ev);
          R.modify(R.slot($,"log"),".",event("elementGain",{amount:$.add_ev,element:$.e_info})+"<br>");
        } else {
          $.add_ev = R.copy(c.f.ceil((R.num($.add_ev) * R.num(c.f.sqrt(R.at($.edata, "lvl"))))));
          if (R.bool((R.cmp($[R.str((R.str("element") + R.str($.e_key)))], $.add_ev) < 0))) {
            R.modify(R.slot($, "log"), ".", "⟪019839⟫<br>");
            $.mode = "command";
            return null;
          }
          R.modify(R.slot($, R.str((R.str("element") + R.str($.e_key)))), "-", $.add_ev);
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementSpent",{amount:$.add_ev,element:$.e_info}))+'</span>'+"<br>");
        }
      }
      if (R.bool(R.eq($.emode, "c20_zombie"))) {
        $.gdata = R.copy($.edata);
        R.remove($.gdata, "pid");
        R.modify(R.child(R.slot($, "gdata"), "name"), ".", "⟪019840⟫");
        R.child(R.slot($, "gdata"), "hp").value = R.copy(R.at($.gdata, "mhp"));
        R.child(R.slot($, "gdata"), "action").value = "";
        R.child(R.slot($, "gdata"), "state").value = R.copy((R.child(R.slot($, "gdata"), "endtime").value = R.copy((R.child(R.slot($, "gdata"), "deathtime").value = R.copy((R.child(R.slot($, "gdata"), "bid").value = 0))))));
        R.child(R.child(R.child(R.slot($, "gdata"), "clbpara"), "mate")).value = R.copy($.pid);
        R.child(R.child(R.slot($, "gdata"), "clbpara"), "zombieoid").value = R.copy($.pid);
        c.f.getclubskill("inf_zombie", R.child(R.slot($, "gdata"), "clbpara"));
        if (R.bool(R.eq(R.at($.gdata, "type"), 0))) {
          R.child(R.slot($, "gdata"), "type").value = 19;
        }
        $.gdata = R.copy(c.f.player_format_with_db_structure($.gdata));
        if (R.bool(!R.bool(!R.bool($.gdata)))) {
          $.db.array_insert((R.str($.tablepre) + "players"), $.gdata);
          $.gid = R.copy($.db.insert_id());
          R.child(R.child(R.slot($, "clbpara"), "mate")).value = R.copy($.gid);
          R.child(R.child(R.slot($, "clbpara"), "zombieid")).value = R.copy($.gid);
          c.f.addnews($.now, "ctozombie", $.name, R.at($.edata, "name"));
        }
        R.remove($, "gdata");
      }
      if (R.bool(R.eq($.emode, "element_split"))) {
        c.f.addnews($.now, "cesplit", $.name, R.at($.edata, "name"));
      }
      if (R.bool((R.bool((R.bool(R.eq($.emode, "element_split")) && R.bool(!R.bool(!R.bool(R.lookup($.ev_arr, "spitm")))))) && R.bool((R.cmp(c.f.count(R.at($.ev_arr, "spitm")), 3) > 0))))) {
        R.modify(R.slot($,"log"),".",event("elementSurprise",{item:'<span class="yellow">'+R.str(R.at(R.at($.ev_arr,"result"),0))+'</span>'})+"<br>");R.modify(R.slot($,"log"),".","⟪019842⟫"+"<br>");
        $.itm0 = R.copy(R.at(R.at($.ev_arr, "result"), 0));
        $.itmk0 = R.copy(R.at(R.at($.ev_arr, "result"), 1));
        $.itmsk0 = R.copy(R.at(R.at($.ev_arr, "result"), 4));
        $.itme0 = R.copy(R.at(R.at($.ev_arr, "result"), 2));
        $.itms0 = R.copy(R.at(R.at($.ev_arr, "result"), 3));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget();
      }
      c.f.destory_corpse(R.slot($, "edata"));
      $.ep_dice = R.copy(c.f.rand(0, $.total_addev));
      if (R.bool((R.cmp($.ep_dice, 70) > 0))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.rpup_rev(R.slot($, "data"), $.ep_dice);
        R.modify(R.slot($, "log"), ".", "⟪019843⟫<br>");
      }
      R.modify(R.slot($, "log"), ".", "<br>");
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("split_item_to_elements", function rule_split_item_to_elements(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["iid"]);
    if (_args.length <= 0) $.iid = null;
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
      if (R.bool((R.bool(($.iid != null)) && R.bool(c.f.fcg_phantom((R.lookup($.data, (R.str("itmpara") + R.str($.iid)), true) ?? "")))))) {
        R.modify(R.slot($, "log"), ".", "⟪019844⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(!R.eq($.club, 20))) {
        R.modify(R.slot($, "log"), ".", "⟪000105⟫<br><span class='yellow'>⟪000103⟫</span><br>⟪000104⟫<br><br>");
        $.mode = "command";
        return null;
      }
      $.i_arr = R.record();
      if (R.bool(($.iid != null))) {
        if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.iid)))]))) {
          R.modify(R.slot($, "log"), ".", "⟪019845⟫<br>");
          $.mode = "command";
          return null;
        }
        $.ev_arr = R.record();
        R.child(R.child(R.slot($, "i_arr"), (R.str("itm") + R.str($.iid))), "itme").value = R.copy($[R.str((R.str("itme") + R.str($.iid)))]);
        R.child(R.child(R.slot($, "i_arr"), (R.str("itm") + R.str($.iid))), "itms").value = R.copy($[R.str((R.str("itms") + R.str($.iid)))]);
        R.child(R.child(R.slot($, "i_arr"), (R.str("itm") + R.str($.iid))), "itm").value = R.copy($[R.str((R.str("itm") + R.str($.iid)))]);
        R.child(R.child(R.slot($, "i_arr"), (R.str("itm") + R.str($.iid))), "itmk").value = R.copy($[R.str((R.str("itmk") + R.str($.iid)))]);
        R.child(R.child(R.slot($, "i_arr"), (R.str("itm") + R.str($.iid))), "itmsk").value = R.copy($[R.str((R.str("itmsk") + R.str($.iid)))]);
        $.filter_flag = R.copy(c.f.split_to_elements_filter(R.at($.i_arr, (R.str("itm") + R.str($.iid)))));
        if (R.bool($.filter_flag)) {
          R.modify(R.slot($, "log"), ".", "⟪019846⟫<br><br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.itemfind();
          return null;
        }
        R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementBreak",{source:R.str($["itm"+$.iid])}))+'</span>'+"<br>");
        $.ev_arr = R.copy(c.f.esplit_get_values_by_iarr($.i_arr, $.ev_arr, R.slot($, "data")));
        $[R.str((R.str("itm") + R.str($.iid)))] = R.copy(($[R.str((R.str("itmk") + R.str($.iid)))] = R.copy(($[R.str((R.str("itmsk") + R.str($.iid)))] = ""))));
        $[R.str((R.str("itme") + R.str($.iid)))] = R.copy(($[R.str((R.str("itms") + R.str($.iid)))] = 0));
        $.total_addev = 0;
        const _loop13Source = $.ev_arr;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.e_key = _loop13Key;
          $.ev = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(!R.bool(!R.bool($.ev)))) {
            if (R.bool((R.bool(c.f.is_array($.ev)) && R.bool((R.cmp(c.f.count($.ev), 3) > 0))))) {
              R.modify(R.slot($,"log"),".",event("elementSurprise",{item:'<span class="yellow">'+R.str(R.at($.ev,0))+'</span>'})+"<br>");R.modify(R.slot($,"log"),".","⟪019847⟫"+"<br>");
              $.itm0 = R.copy(R.at($.ev, 0));
              $.itmk0 = R.copy(R.at($.ev, 1));
              $.itmsk0 = R.copy(R.at($.ev, 4));
              $.itme0 = R.copy(R.at($.ev, 2));
              $.itms0 = R.copy(R.at($.ev, 3));
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
              c.f.itemget();
            } else {
              $.ev = R.copy(c.f.get_clbskill_emgain_r($.ev, R.slot($, "data")));
              $.ev = R.copy(c.f.ceil($.ev));
              R.modify(R.slot($, R.str((R.str("element") + R.str($.e_key)))), "+", $.ev);
              R.modify(R.slot($, "total_addev"), "+", $.ev);
              R.modify(R.slot($,"log"),".",event("elementGain",{amount:$.ev,element:R.str(R.at($.elements_info,$.e_key))})+"<br>");
            }
          }
        }
        $.ep_dice = R.copy(c.f.rand(0, $.total_addev));
        if (R.bool((R.cmp($.ep_dice, 0) > 0))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.rpup_rev(R.slot($, "data"), (-R.num($.ep_dice)));
        }
        R.modify(R.slot($, "log"), ".", "<br>");
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("elements_mix_prepare", function rule_elements_mix_prepare(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["list","nums","itmemax","itmer"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.eq($.club, 20))) {
        R.modify(R.slot($, "log"), ".", "⟪019848⟫<br>");
        return null;
      }
      if (R.bool($.clbstatusa)) {
        R.modify(R.slot($, "log"), ".", "⟪000106⟫<br>");
        return null;
      }
      $.list = R.copy(c.f.explode("+", $.list));
      $.nums = R.copy(c.f.explode("+", $.nums));
      if (R.bool((R.bool((R.cmp(c.f.count($.list), 6) > 0)) || R.bool((R.cmp(c.f.count($.nums), 6) > 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪019849⟫<br>\n\t\t\t⟪019850⟫<br>");
        $.hp = 1;
        return null;
      }
      if (R.bool((R.bool((R.cmp($.itmemax, 100) > 0)) || R.bool((R.cmp($.itmemax, 1) < 0))))) {
        $.itmemax = 100;
      }
      if (R.bool((R.bool((R.cmp($.itmer, 98) > 0)) || R.bool((R.cmp($.itmer, 1) < 0))))) {
        $.itmer = 55;
      }
      if(!validBatches($.list,$.nums)) { R.modify(R.slot($,"log"),".",event("elementInvalid")+"<br>"); return null; }
      $.emixarr = R.record();
      $.emixnums = R.record();
      $.farr = R.record();
      c.f.arsort(R.slot($, "nums"));
      $.domid = R.copy(c.f.array_key_first($.nums));
      $.domkey = R.list([R.copy($.domid)]);
      $.domnum = R.copy(R.at($.nums, $.domid));
      _loop14: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count($.list)) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.lookup($.list, $.i) != null)) && R.bool(!R.bool(!R.bool(R.lookup($.nums, $.i))))))) {
          R.child(R.slot($, "emixarr"), $.i).value = R.copy(R.at($.list, $.i));
          R.child(R.slot($, "emixnums"), $.i).value = R.copy(R.at($.nums, $.i));
          if (R.bool(!R.bool(R.lookup($.farr, R.at($.emixarr, $.i))))) {
            R.child(R.slot($, "farr"), R.at($.emixarr, $.i)).value = 0;
          }
          R.modify(R.child(R.slot($, "farr"), R.at($.emixarr, $.i)), "+", R.at($.emixnums, $.i));
          if (R.bool((R.cmp(R.at($.farr, R.at($.emixarr, $.i)), $[R.str((R.str("element") + R.str(R.at($.emixarr, $.i))))]) > 0))) {
            R.modify(R.slot($,"log"),".",event("elementLow",{element:R.str(R.at($.elements_info,R.at($.emixarr,$.i)))})+"<br>");
            return null;
          }
          if (R.bool((R.bool(!R.bool(c.f.in_array($.i, $.domkey))) && R.bool((R.cmp(R.at($.emixnums, $.i), (R.num($.domnum) - R.num(10))) >= 0))))) {
            R.child(R.slot($, "domkey")).value = R.copy($.i);
          }
        }
      }
      if (R.bool((R.bool(!R.bool(!R.bool($.emixarr))) && R.bool(!R.bool(!R.bool($.emixnums)))))) {
        c.f.element_mix($.emixarr, $.emixnums, $.domkey, $.itmemax, $.itmer);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("element_mix", function rule_element_mix(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["emlist","emnums","domkey","eitmemax","eitmesr"]);
    if (_args.length <= 3) $.eitmemax = 100;
    if (_args.length <= 4) $.eitmesr = 55;
    try {
      let _jump = null;
      _flow: while (true) {
        c.tick();
        if (!_jump) {
          R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
          R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
          R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
          R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
          R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
          R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
          c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
          if (R.bool(!R.bool(($.data != null)))) {
            R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
            R.alias(R.slot($, "data"), R.slot($, "pdata"));
          }
          R.extract($, $.data, c.constant("EXTR_REFS"));
          if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
            if (R.bool(c.f.is_string($.clbpara))) {
              $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
            }
            if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
              $.clbpara = R.record();
            }
          }
          if (R.bool(!R.bool((R.lookup($.clbpara, "achvars") != null)))) {
            R.child(R.slot($, "clbpara"), "achvars").value = R.record();
          }
          if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "achvars", true), "immix")))) {
            R.child(R.child(R.slot($, "clbpara"), "achvars"), "immix").value = 1;
          }

          $.dom_log = R.record();
          $.total_enum = 0;
          const _loop15Source = $.emlist;
          _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
            c.tick();
            $.ekey = _loop15Key;
            $.eid = R.copy(_loop15Source[_loop15Key]);
            $.enum = R.copy(R.at($.emnums, $.ekey));
            R.child(R.slot($,"dom_log")).value=event("elementBatch",{amount:$.enum,element:R.str(R.at($.elements_info,$.eid))});
            R.modify(R.slot($, "total_enum"), "+", $.enum);
            R.modify(R.slot($, R.str((R.str("element") + R.str($.eid)))), "-", $.enum);
          }
          if (R.bool(!R.bool(!R.bool($.dom_log)))) {
            R.modify(R.slot($,"log"),".",event("elementTaken",{batches:c.f.implode(event("list"),$.dom_log)})+"<br>");
          }
          R.modify(R.slot($, "log"), ".", "⟪019853⟫<br>⟪019854⟫<br>");
          $.flag = R.copy(c.f.emix_check_fix_result($.emlist, $.emnums, R.slot($, "data")));
          if (R.bool($.flag)) {
            if (R.bool(c.f.function_exists("daily_bingo_event"))) {
              c.f.daily_bingo_event(R.slot($, "data"), 704);
            }
            return null;
          }
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementFirst",{ingredient:R.str(R.at($.emix_tips_arr,c.f.array_rand($.emix_tips_arr)))}))+'</span>'+"<br>");
          $.emix_flag = R.copy(c.f.emix_check_mix_luck());
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementFortune",{outlook:R.str(R.at($.emix_luck_info,$.emix_flag))}))+'</span>'+"<br>");
          $.emix_itmk = "";
          $.emix_itmk_tags = R.copy(c.f.emix_get_domtags($.emlist, $.emnums, $.domkey, R.slot($, "data")));
          $.emix_itmk = R.copy(c.f.emix_spawn_itmk($.emix_itmk_tags, $.emix_flag));
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("elementShape",{kind:'<span class="yellow">'+R.str(R.at($.iteminfo,$.emix_itmk))+'</span>'}))+'</span>'+"<br>");
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementMore",{ingredient:R.str(R.at($.emix_tips_arr,c.f.array_rand($.emix_tips_arr)))}))+'</span>'+"<br>");
          $.esarr = R.copy(c.f.emix_spawn_itmes(R.slot($, "emlist"), R.slot($, "emnums"), $.domkey, $.eitmemax, $.eitmesr, R.slot($, "total_enum"), $.emix_itmk, R.slot($, "data"), $.emix_flag));
          if (R.bool(!R.bool($.esarr))) {
            _jump = "emix_failed_flag"; continue _flow;
          }
          $.emix_itme = R.copy(R.at($.esarr, 0));
          $.emix_itms = R.copy(R.at($.esarr, 1));
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("elementWhisper",{amount:'<span class="yellow">'+R.str(R.add($.emix_itme,$.emix_itms))+'</span>',element:R.str(R.at($.elements_info,R.at($.emlist,R.at($.domkey,0))))}))+'</span>'+"<br>");
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementOops",{ingredient:R.str(R.at($.emix_tips_arr,c.f.array_rand($.emix_tips_arr)))}))+'</span>'+"<br>");
          $.emix_itmsk = R.record();
          if (R.bool((R.bool($.no_emix_circulation) || R.bool(R.eq($.emix_flag, (-R.num(2))))))) {
            R.child(R.slot($, "emix_itmsk")).value = "v";
          }
          if (R.bool(R.eq($.emix_flag, 4))) {
            R.child(R.slot($, "emix_itmsk")).value = "Z";
          }
          if (R.bool((R.cmp($.total_enum, 0) > 0))) {
            $.subtags = R.copy(c.f.emix_get_subtags($.emlist, $.emnums, $.emix_itme, $.emix_itmk, R.slot($, "data"), $.emix_flag));
            if (R.bool(!R.bool(!R.bool($.subtags)))) {
              $.tmp_emix_itmsk = R.copy(c.f.emix_spawn_itmsk($.subtags, $.emix_itmk, R.slot($, "data"), $.emix_flag));
              $.emix_itmsk = R.copy(c.f.array_merge($.emix_itmsk, $.tmp_emix_itmsk));
              R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("elementSmell",{element:R.str(R.at($.elements_info,R.at($.emlist,c.f.array_rand($.emlist)))),amount:'<span class="yellow">'+R.str(c.f.count($.subtags))+'</span>'}))+'</span>'+"<br>");
            }
          }
          $.emix_itmsk = R.copy(c.f.get_itmsk_strlen($.emix_itmsk));
          R.modify(R.slot($,"log"),".",'<span class="grey">'+R.str(event("elementFinal",{ingredient:R.str(R.at($.emix_tips_arr,c.f.array_rand($.emix_tips_arr)))}))+'</span>'+"<br>");R.modify(R.slot($,"log"),".","<br>");
          R.modify(R.slot($, "log"), ".", "⟪019866⟫<br><br>");
          $.emix_itm = R.copy(c.f.emix_spawn_itmname($.emlist, $.emnums, $.domkey, $.emix_itmk, $.emix_itme, $.emix_itms, $.emix_itmsk, R.slot($, "data"), $.emix_flag));
        }
        if ((!_jump && R.bool((R.bool((R.bool((R.bool($.emix_itm) && R.bool($.emix_itmk))) && R.bool($.emix_itme))) && R.bool($.emix_itms))))) {
          $.itm0 = R.copy($.emix_itm);
          $.itmk0 = R.copy($.emix_itmk);
          $.itmsk0 = R.copy($.emix_itmsk);
          $.itme0 = R.copy($.emix_itme);
          $.itms0 = R.copy($.emix_itms);
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.itemget();
          c.f.addnews($.now, "emix_success", $.name, $.emix_itm);
          if (R.bool(c.f.function_exists("daily_bingo_event"))) {
            c.f.daily_bingo_event(R.slot($, "data"), 704);
          }
        } else {
          if (_jump === "emix_failed_flag") _jump = null;
          if (!_jump) {
            R.modify(R.slot($, "log"), ".", "<span class='red'>⟪019867⟫<br>⟪019868⟫<br>⟪019869⟫</span><br>");
            c.f.addnews($.now, "emix_failed", $.name);
          }
        }
        if (!_jump) {
          if (R.bool((R.cmp($.emix_flag, 0) > 0))) {
            R.modify(R.slot($, "exp"), "+", c.f.rand(1, $.emix_flag));
          }
          return null;
        }
        if (_jump) throw Error("Missing target "+_jump);
        break;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("emix_spawn_info", function rule_emix_spawn_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      if (R.bool(!R.bool(R.lookup($.gamevars, "rand_emixfixres")))) {
        c.f.esp_spawn_rand_emixfixres();
      }
      if (R.bool(!R.bool(R.lookup($.gamevars, "rand_emixsubres")))) {
        c.f.esp_spawn_rand_emixsubres();
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flip_temp_etags", function rule_flip_temp_etags(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tags_arr"]);
    $.cache_arr = R.record();
    const _loop16Source = $.tags_arr;
    _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
      c.tick();
      $.eid = _loop16Key;
      $.earr = R.copy(_loop16Source[_loop16Key]);
      const _loop17Source = R.at($.earr, "dom");
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.dom_tag = R.copy(_loop17Source[_loop17Key]);
        R.child(R.child(R.slot($, "cache_arr"), "flip_d_tag"), $.dom_tag).value = R.copy($.eid);
      }
      const _loop18Source = R.at($.earr, "sub");
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.sub_tag = R.copy(_loop18Source[_loop18Key]);
        R.child(R.child(R.slot($, "cache_arr"), "flip_s_tag"), $.sub_tag).value = R.copy($.eid);
      }
    }
    return $.cache_arr;
    return null;
  });
  c.declare("pack_corpse", function rule_pack_corpse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata"], [0]);
    try {
      if (R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))))) {
        $.tmp_arr = R.record();
        const _loop19Source = R.list(["wep", "arb", "arh", "ara", "arf", "ara"]);
        _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
          c.tick();
          $.i = R.copy(_loop19Source[_loop19Key]);
          if (R.bool(R.at($.edata, (R.str($.i) + R.str("s"))))) {
            R.child(R.child(R.slot($, "tmp_arr"), $.i), "itm").value = R.copy(R.at($.edata, $.i));
            R.child(R.child(R.slot($, "tmp_arr"), $.i), "itmk").value = R.copy(R.at($.edata, (R.str($.i) + R.str("k"))));
            R.child(R.child(R.slot($, "tmp_arr"), $.i), "itmsk").value = R.copy(R.at($.edata, (R.str($.i) + R.str("sk"))));
            R.child(R.child(R.slot($, "tmp_arr"), $.i), "itme").value = R.copy(R.at($.edata, (R.str($.i) + R.str("e"))));
            R.child(R.child(R.slot($, "tmp_arr"), $.i), "itms").value = R.copy(R.at($.edata, (R.str($.i) + R.str("s"))));
          }
        }
        _loop20: for (($.iid = 1); R.bool(((R.cmp($.iid, 6) <= 0))); R.increment(R.slot($, "iid"), 1, true)) {
          c.tick();
          $.inm = (R.str("itm") + R.str($.iid));
          if (R.bool(R.at($.edata, (R.str("itms") + R.str($.iid))))) {
            R.child(R.child(R.slot($, "tmp_arr"), $.inm), "itm").value = R.copy(R.at($.edata, (R.str("itm") + R.str($.iid))));
            R.child(R.child(R.slot($, "tmp_arr"), $.inm), "itmk").value = R.copy(R.at($.edata, (R.str("itmk") + R.str($.iid))));
            R.child(R.child(R.slot($, "tmp_arr"), $.inm), "itmsk").value = R.copy(R.at($.edata, (R.str("itmsk") + R.str($.iid))));
            R.child(R.child(R.slot($, "tmp_arr"), $.inm), "itme").value = R.copy(R.at($.edata, (R.str("itme") + R.str($.iid))));
            R.child(R.child(R.slot($, "tmp_arr"), $.inm), "itms").value = R.copy(R.at($.edata, (R.str("itms") + R.str($.iid))));
          }
        }
      }
      return $.tmp_arr;
      return null;
    } finally { R.release($); }
  });
  c.declare("filter_itemkind", function rule_filter_itemkind(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["kind","check_dualwep"]);
    if (_args.length <= 1) $.check_dualwep = 0;
    try {
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      if (R.bool((R.bool($.check_dualwep) && R.bool(R.eq(c.f.strlen($.kind), 3))))) {
        $.w1 = (R.str("W") + R.str(c.f.substr($.kind, 1, 1)));
        $.w2 = (R.str("W") + R.str(c.f.substr($.kind, 2, 1)));
        $.kind = R.list([R.copy($.w1), R.copy($.w2)]);
        return $.kind;
      }
      const _loop21Source = $.iteminfo;
      _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
        c.tick();
        $.info_key = _loop21Key;
        $.info_value = R.copy(_loop21Source[_loop21Key]);
        if (R.bool(R.eq(c.f.strpos($.kind, $.info_key), 0, true))) {
          $.kind = R.copy($.info_key);
          break _loop21;
        }
      }
      return $.kind;
      return null;
    } finally { R.release($); }
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
        c.exit("Access Denied");
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.calc.php")), $, true, false);
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
