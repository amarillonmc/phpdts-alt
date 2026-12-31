import {champion} from "../../engine/champions.mjs"
// BUFFALO · include/system.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("rs_game", function rule_rs_game(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (_args.length <= 0) $.mode = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "afktime"), R.slot(c.globals, "afktime"));
      R.alias(R.slot($, "combonum"), R.slot(c.globals, "combonum"));
      R.alias(R.slot($, "deathlimit"), R.slot(c.globals, "deathlimit"));
      $.dir = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/"));
      $.sqldir = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/sql/"));
      if (R.bool(R.arithmetic($.mode, "&", 1))) {
        $.sql = R.copy(c.f.file_get_contents((R.str($.sqldir) + "reset.sql")));
        $.sql = R.copy(c.f.str_replace("\r", "\n", c.f.str_replace(" bra_", (R.str(" ") + R.str($.tablepre)), $.sql)));
        $.db.queries($.sql);
        R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
        R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
        R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
        $.hdamage = 0;
        $.hplayer = "";
        $.noisetime = 0;
        $.noisepls = 0;
        $.noiseid = 0;
        $.noiseid2 = 0;
        $.noisemode = "";
        c.f.save_combatinfo();
        $.afktime = R.copy($.starttime);
        $.combonum = R.copy($.deathlimit);
        $.gamevars = R.record();
        c.f.save_gameinfo();
      }
      if (R.bool(R.arithmetic($.mode, "&", 2))) {
        R.alias(R.slot($, "rswtharr"), R.slot(c.globals, "rswtharr"));
        R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
        R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
        R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
        R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
        R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
        R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
        R.alias(R.slot($, "startmin"), R.slot(c.globals, "startmin"));
        R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
        R.alias(R.slot($, "areahour"), R.slot(c.globals, "areahour"));
        ((_items1) => {
          $.sec = R.copy(R.at(_items1, 0));
          $.min = R.copy(R.at(_items1, 1));
          $.hour = R.copy(R.at(_items1, 2));
          $.day = R.copy(R.at(_items1, 3));
          $.month = R.copy(R.at(_items1, 4));
          $.year = R.copy(R.at(_items1, 5));
          $.wday = R.copy(R.at(_items1, 6));
          $.yday = R.copy(R.at(_items1, 7));
          $.isdst = R.copy(R.at(_items1, 8));
          return _items1;
        })(R.copy(c.f.localtime($.starttime)));
        $.areatime = (R.num(c.f.ceil(R.arithmetic(R.add($.starttime, (R.num($.areahour) * R.num(60))), "/", 600))) * R.num(600));
        $.plsnum = R.copy(c.f.sizeof($.plsinfo));
        $.arealist = R.copy(c.f.range(1, (R.num($.plsnum) - R.num(1))));
        c.f.shuffle(R.slot($, "arealist"));
        c.f.array_unshift(R.slot($, "arealist"), 0);
        $.areanum = 0;
        $.weather = R.copy(R.at($.rswtharr, c.f.array_rand($.rswtharr)));
        $.hack = 0;
        c.f.movehtm($.areatime);
      }
      if (R.bool(R.arithmetic($.mode, "&", 4))) {
        R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
        R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
        R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
        $.sql = R.copy(c.f.file_get_contents((R.str($.sqldir) + "players.sql")));
        $.sql = R.copy(c.f.str_replace("\r", "\n", c.f.str_replace(" bra_", (R.str(" ") + R.str($.tablepre)), $.sql)));
        $.db.queries($.sql);
        $.validnum = R.copy(($.alivenum = R.copy(($.deathnum = 0))));
      }
      if (R.bool(R.arithmetic($.mode, "&", 8))) {
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "players WHERE type>0 "));
        c.include(c.f.config("npc", $.gamecfg), $, false, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
        $.plsnum = R.copy(c.f.sizeof($.plsinfo));
        $.npcqry = "";
        const _loop2Source = $.npcinfo;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.i = _loop2Key;
          $.npcs = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.bool(!R.bool($.npcs)))) {
            if (R.bool((R.cmp(c.f.sizeof(R.at($.npcs, "sub")), R.at($.npcs, "num")) > 0))) {
              c.f.shuffle(R.child(R.slot($, "npcs"), "sub"));
            }
            _loop3: for (($.j = 1); R.bool(((R.cmp($.j, R.at($.npcs, "num")) <= 0))); R.increment(R.slot($, "j"), 1, true)) {
              c.tick();
              $.npc = R.copy(c.f.array_merge($.npcinit, $.npcs));
              R.child(R.slot($, "npc"), "type").value = R.copy($.i);
              R.child(R.slot($, "npc"), "endtime").value = R.copy($.now);
              R.child(R.slot($, "npc"), "sNo").value = R.copy($.j);
              if (R.bool((R.bool((R.bool((R.lookup($.npc, "sub") != null)) && R.bool(c.f.is_array(R.at($.npc, "sub"))))) && R.bool(!R.bool(!R.bool(R.lookup($.npc, "sub"))))))) {
                $.subnum = R.copy(c.f.sizeof(R.at($.npc, "sub")));
                $.sub = R.arithmetic($.j, "%", $.subnum);
                if (R.bool((R.bool((R.lookup(R.lookup($.npc, "sub", true), $.sub) != null)) && R.bool(c.f.is_array(R.at(R.at($.npc, "sub"), $.sub)))))) {
                  $.npc = R.copy(c.f.array_merge($.npc, R.at(R.at($.npc, "sub"), $.sub)));
                } else {
                  c.f.error_log(("Warning: NPC type " + R.str($.i) + " sub[" + R.str($.sub) + "] is null or not array. Using base NPC data."));
                }
              } else {
                c.f.error_log(("Warning: NPC type " + R.str($.i) + " has no valid 'sub' array. Using base NPC data."));
              }
              R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
              R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
              R.child(R.slot($, "npc"), "exp").value = R.copy(c.f.round((R.num((R.num(2) * R.num(R.at($.npc, "lvl")))) * R.num(R.at(c.globals, "baseexp")))));
              const _loop4Source = R.list(["p", "k", "g", "c", "d", "f"]);
              _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
                c.tick();
                $.val = R.copy(_loop4Source[_loop4Key]);
                if (R.bool(!R.bool(R.at($.npc, (R.str("w") + R.str($.val)))))) {
                  R.child(R.slot($, "npc"), (R.str("w") + R.str($.val))).value = R.copy(R.at($.npc, "skill"));
                }
              }
              if (R.bool(R.eq(R.at($.npc, "gd"), "r"))) {
                R.child(R.slot($, "npc"), "gd").value = R.copy((R.bool(c.f.rand(0, 1)) ? "m" : "f"));
              }
              if (R.bool(!R.bool(!R.bool(R.lookup($.npc, "club"))))) {
                c.f.changeclub(R.at($.npc, "club"), R.slot($, "npc"));
              }
              if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskill")))) || R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskillpara"))))))) {
                c.f.customtclubskill(R.slot($, "npc"));
              }
              if (R.bool(c.f.function_exists("ruleset_randomize_npc_stats"))) {
                c.f.ruleset_randomize_npc_stats(R.slot($, "npc"));
              }
              R.alias(R.slot($, "hidding_typelist"), R.slot(c.globals, "hidding_typelist"));
              R.alias(R.slot($, "deepzones"), R.slot(c.globals, "deepzones"));
              if (R.bool((R.bool(c.f.function_exists("ruleset_should_randomize_npc")) && R.bool(c.f.ruleset_should_randomize_npc(R.at($.npc, "pls")))))) {
                if (R.bool(c.f.function_exists("ruleset_get_random_npc_location"))) {
                  R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.ruleset_get_random_npc_location($.plsnum));
                }
              } else {
                if (R.bool(c.f.is_array(R.at($.npc, "pls")))) {
                  R.child(R.slot($, "npc"), "pls").value = R.copy(R.at(R.at($.npc, "pls"), c.f.array_rand(R.at($.npc, "pls"))));
                }
                if (R.bool(c.f.in_array(R.at($.npc, "type"), $.hidding_typelist))) {
                  _loop5: do {
                    c.tick();
                    $.rpls = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
                  } while (R.bool(c.f.in_array($.rpls, $.deepzones)));
                } else {
                  _loop6: do {
                    c.tick();
                    $.rpls = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
                  } while (R.bool(R.eq($.rpls, 34)));
                }
                if (R.bool(R.eq(R.at($.npc, "pls"), 99))) {
                  R.child(R.slot($, "npc"), "pls").value = R.copy($.rpls);
                }
              }
              R.child(R.slot($, "npc"), "state").value = 0;
              if (R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int(R.at($.npc, "pls")), 34, true)))) && R.bool(!R.eq($.i, 36))))) {
                R.child(R.slot($, "npc"), "pls").value = 134;
                R.child(R.slot($, "npc"), "pgroup").value = 4;
              }
              $.npc = R.copy(c.f.player_format_with_db_structure($.npc));
              $.db.array_insert((R.str($.tablepre) + "players"), $.npc);
              R.remove($, "npc");
            }
          }
        }
        if (R.bool(R.eq(R.int($.groomid), 0, true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/vnworld/vncreation.func.php")), $, true, false);
          c.f.vncreation_spawn("npc");
        }
      }
      if (R.bool(R.arithmetic($.mode, "&", 16))) {
        $.plsnum = R.copy(c.f.sizeof($.plsinfo));
        $.iqry = R.copy(($.tqry = ""));
        $.file = R.copy(c.f.config("mapitem", $.gamecfg));
        $.itemlist = R.copy(c.f.openfile($.file));
        $.in = R.copy(c.f.sizeof($.itemlist));
        $.an = R.copy((R.bool($.areanum) ? c.f.ceil(R.arithmetic($.areanum, "/", $.areaadd)) : 0));
        _loop7: for (($.i = 1); R.bool(((R.cmp($.i, $.in) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.bool(!R.bool(R.lookup($.itemlist, $.i))))) {
            $.line = R.copy(R.at($.itemlist, $.i));
            $.json_start = R.copy(c.f.strpos($.line, "{"));
            $.json_end = R.copy(c.f.strrpos($.line, "}"));
            $.json_content = "";
            if (R.bool((R.bool((R.bool(!R.eq($.json_start, false, true)) && R.bool(!R.eq($.json_end, false, true)))) && R.bool((R.cmp($.json_end, $.json_start) > 0))))) {
              $.json_content = R.copy(c.f.substr($.line, $.json_start, R.add((R.num($.json_end) - R.num($.json_start)), 1)));
              $.line = (R.str(c.f.substr($.line, 0, $.json_start)) + R.str("JSON_PLACEHOLDER"));
            }
            $.item_parts = R.copy(c.f.explode(",", $.line));
            $.item_parts = R.copy(c.f.array_pad($.item_parts, 9, ""));
            $.itmpara = "";
            if (R.bool((R.cmp(c.f.count($.item_parts), 9) >= 0))) {
              $.itmpara = R.copy(R.at($.item_parts, 8));
              if (R.bool(R.eq($.itmpara, "JSON_PLACEHOLDER", true))) {
                $.itmpara = R.copy($.json_content);
              }
            }
            ((_items8) => {
              $.iarea = R.copy(R.at(_items8, 0));
              $.imap = R.copy(R.at(_items8, 1));
              $.inum = R.copy(R.at(_items8, 2));
              $.iname = R.copy(R.at(_items8, 3));
              $.ikind = R.copy(R.at(_items8, 4));
              $.ieff = R.copy(R.at(_items8, 5));
              $.ista = R.copy(R.at(_items8, 6));
              $.iskind = R.copy(R.at(_items8, 7));
              return _items8;
            })(R.copy(c.f.array_slice($.item_parts, 0, 8)));
            if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int($.imap), 34, true))))) {
              $.imap = 134;
            }
            if (R.bool((R.bool(R.eq($.iname, "⟦i01329⟧", true)) && R.bool(!R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))))))) {
              continue _loop7;
            }
            if (R.bool((R.bool(R.eq($.iarea, $.an)) || R.bool(R.eq($.iarea, 99))))) {
              _loop9: for (($.j = R.copy($.inum)); R.bool(((R.cmp($.j, 0) > 0))); R.increment(R.slot($, "j"), -1, true)) {
                c.tick();
                $.force_random = (R.bool(c.f.function_exists("ruleset_should_randomize_item")) && R.bool(c.f.ruleset_should_randomize_item($.imap, $.iarea, $.an)));
                if (R.bool((R.bool(R.eq($.imap, 99)) || R.bool($.force_random)))) {
                  $.rmap = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
                  _loop10: while (R.bool(R.eq($.rmap, 34))) {
                    c.tick();
                    $.rmap = R.copy(c.f.rand(1, (R.num($.plsnum) - R.num(1))));
                  }
                  if (R.bool(R.eq(c.f.strpos($.ikind, "TO"), 0, true))) {
                    R.modify(R.slot($, "tqry"), ".", ("('" + R.str($.iname) + "', '" + R.str($.ikind) + "','" + R.str($.ieff) + "','" + R.str($.ista) + "','" + R.str($.iskind) + "','" + R.str($.rmap) + "','" + R.str($.itmpara) + "'),"));
                  } else {
                    R.modify(R.slot($, "iqry"), ".", ("('" + R.str($.iname) + "', '" + R.str($.ikind) + "','" + R.str($.ieff) + "','" + R.str($.ista) + "','" + R.str($.iskind) + "','" + R.str($.rmap) + "','" + R.str($.itmpara) + "'),"));
                  }
                } else {
                  if (R.bool(R.eq(c.f.strpos($.ikind, "TO"), 0, true))) {
                    R.modify(R.slot($, "tqry"), ".", ("('" + R.str($.iname) + "', '" + R.str($.ikind) + "','" + R.str($.ieff) + "','" + R.str($.ista) + "','" + R.str($.iskind) + "','" + R.str($.imap) + "','" + R.str($.itmpara) + "'),"));
                  } else {
                    R.modify(R.slot($, "iqry"), ".", ("('" + R.str($.iname) + "', '" + R.str($.ikind) + "','" + R.str($.ieff) + "','" + R.str($.ista) + "','" + R.str($.iskind) + "','" + R.str($.imap) + "','" + R.str($.itmpara) + "'),"));
                  }
                }
              }
            }
          }
        }
        if (R.bool(!R.bool(!R.bool($.iqry)))) {
          $.iqry = (R.str(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm,itmk,itme,itms,itmsk,pls,itmpara) VALUES ")) + R.str(c.f.substr($.iqry, 0, (-R.num(1)))));
          $.db.query($.iqry);
        }
        if (R.bool(!R.bool(!R.bool($.tqry)))) {
          $.tqry = (R.str(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm,itmk,itme,itms,itmsk,pls,itmpara) VALUES ")) + R.str(c.f.substr($.tqry, 0, (-R.num(1)))));
          $.db.query($.tqry);
        }
        if (R.bool((R.bool(R.eq(R.int($.groomid), 0, true)) && R.bool(!R.bool($.areanum))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/vnworld/vncreation.func.php")), $, true, false);
          c.f.vncreation_spawn("item");
        }
        R.remove($, "itemlist");
        R.remove($, "iqry");
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/depot.func.php")), $, true, false);
        if (R.bool((R.bool(($.npc_depot != null)) && R.bool((R.cmp(c.f.count($.npc_depot), 0) > 0))))) {
          const _loop11Source = $.npc_depot;
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.nd_num = _loop11Key;
            $.nd_arr = R.copy(_loop11Source[_loop11Key]);
            const _loop12Source = R.at($.nd_arr, "itm");
            _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
              c.tick();
              $.nd_itm_arr = R.copy(_loop12Source[_loop12Key]);
              $.ditm = R.copy(R.at($.nd_itm_arr, "itm"));
              $.ditmk = R.copy(R.at($.nd_itm_arr, "itmk"));
              $.ditmsk = R.copy(R.at($.nd_itm_arr, "itmsk"));
              $.ditmpara = R.copy(R.at($.nd_itm_arr, "itmpara"));
              $.ditme = R.copy(R.at($.nd_itm_arr, "itme"));
              $.ditms = R.copy(R.at($.nd_itm_arr, "itms"));
              $.dname = R.copy(R.at($.nd_arr, "name"));
              $.dtype = R.copy(R.at($.nd_arr, "type"));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "itemdepot (itm, itmk, itme, itms, itmsk , itmpara, itmowner, itmpw) VALUES ('" + R.str($.ditm) + "', '" + R.str($.ditmk) + "', '" + R.str($.ditme) + "', '" + R.str($.ditms) + "', '" + R.str($.ditmsk) + "', '" + R.str($.ditmpara) + "', '" + R.str($.dname) + "', '" + R.str($.dtype) + "')"));
            }
          }
        }
      }
      if (R.bool(R.arithmetic($.mode, "&", 32))) {
        $.sql = R.copy(c.f.file_get_contents((R.str($.sqldir) + "shopitem.sql")));
        $.sql = R.copy(c.f.str_replace("\r", "\n", c.f.str_replace(" bra_", (R.str(" ") + R.str($.tablepre)), $.sql)));
        $.db.queries($.sql);
        $.file = R.copy(c.f.config("shopitem", $.gamecfg));
        $.shoplist = R.copy(c.f.openfile($.file));
        $.qry = "";
        const _loop13Source = $.shoplist;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.lst = R.copy(_loop13Source[_loop13Key]);
          if (R.bool(!R.bool(!R.bool($.lst)))) {
            $.line = R.copy($.lst);
            $.json_start = R.copy(c.f.strpos($.line, "{"));
            $.json_end = R.copy(c.f.strrpos($.line, "}"));
            $.json_content = "";
            if (R.bool((R.bool((R.bool(!R.eq($.json_start, false, true)) && R.bool(!R.eq($.json_end, false, true)))) && R.bool((R.cmp($.json_end, $.json_start) > 0))))) {
              $.json_content = R.copy(c.f.substr($.line, $.json_start, R.add((R.num($.json_end) - R.num($.json_start)), 1)));
              $.line = (R.str(c.f.substr($.line, 0, $.json_start)) + R.str("JSON_PLACEHOLDER"));
            }
            $.lst = R.copy(c.f.explode(",", $.line));
            $.lst = R.copy(c.f.array_pad($.lst, 10, ""));
            $.itmpara = "";
            if (R.bool((R.cmp(c.f.count($.lst), 10) >= 0))) {
              $.itmpara = R.copy(R.at($.lst, 9));
              if (R.bool(R.eq($.itmpara, "JSON_PLACEHOLDER", true))) {
                $.itmpara = R.copy($.json_content);
              }
            }
            ((_items14) => {
              $.kind = R.copy(R.at(_items14, 0));
              $.num = R.copy(R.at(_items14, 1));
              $.price = R.copy(R.at(_items14, 2));
              $.area = R.copy(R.at(_items14, 3));
              $.item = R.copy(R.at(_items14, 4));
              $.itmk = R.copy(R.at(_items14, 5));
              $.itme = R.copy(R.at(_items14, 6));
              $.itms = R.copy(R.at(_items14, 7));
              $.itmsk = R.copy(R.at(_items14, 8));
              return _items14;
            })(R.copy($.lst));
            if (R.bool((R.bool(c.f.in_array(R.int($.kind), R.list([19, 30]), true)) && R.bool(!R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))))))) {
              continue _loop13;
            }
            if (R.bool(!R.eq($.kind, 0))) {
              R.modify(R.slot($, "qry"), ".", ("('" + R.str($.kind) + "','" + R.str($.num) + "','" + R.str($.price) + "','" + R.str($.area) + "','" + R.str($.item) + "','" + R.str($.itmk) + "','" + R.str($.itme) + "','" + R.str($.itms) + "','" + R.str($.itmsk) + "','" + R.str($.itmpara) + "'),"));
            }
          }
        }
        if (R.bool(!R.bool(!R.bool($.qry)))) {
          $.qry = (R.str(("INSERT INTO " + R.str($.tablepre) + "shopitem (kind,num,price,area,item,itmk,itme,itms,itmsk,itmpara) VALUES ")) + R.str(c.f.substr($.qry, 0, (-R.num(1)))));
        }
        if (R.bool(!R.eq($.qry, "", true))) {
          $.db.query($.qry);
        }
      }
      if (R.bool(c.f.function_exists("ruleset_round_init_hook"))) {
        c.f.ruleset_round_init_hook($.mode);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("rs_sttime", function rule_rs_sttime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "startmode"), R.slot(c.globals, "startmode"));
      R.alias(R.slot($, "starthour"), R.slot(c.globals, "starthour"));
      R.alias(R.slot($, "startmin"), R.slot(c.globals, "startmin"));
      ((_items15) => {
        $.sec = R.copy(R.at(_items15, 0));
        $.min = R.copy(R.at(_items15, 1));
        $.hour = R.copy(R.at(_items15, 2));
        $.day = R.copy(R.at(_items15, 3));
        $.month = R.copy(R.at(_items15, 4));
        $.year = R.copy(R.at(_items15, 5));
        $.wday = R.copy(R.at(_items15, 6));
        $.yday = R.copy(R.at(_items15, 7));
        $.isdst = R.copy(R.at(_items15, 8));
        return _items15;
      })(R.copy(c.f.localtime($.now)));
      R.increment(R.slot($, "month"), 1, true);
      R.modify(R.slot($, "year"), "+", 1900);
      if (R.bool(R.eq($.startmode, 1))) {
        if (R.bool((R.cmp($.hour, $.starthour) >= 0))) {
          $.nextday = R.add($.day, 1);
        } else {
          $.nextday = R.copy($.day);
        }
        $.nexthour = R.copy($.starthour);
        $.starttime = R.copy(c.f.mktime($.nexthour, $.startmin, 0, $.month, $.nextday, $.year));
      } else if (R.bool(R.eq($.startmode, 2))) {
        $.starthour = R.copy((R.bool((R.cmp($.starthour, 0) > 0)) ? $.starthour : 1));
        $.startmin = R.copy((R.bool((R.cmp($.startmin, 0) > 0)) ? $.startmin : 1));
        $.nexthour = R.add($.hour, $.starthour);
        $.starttime = R.copy(c.f.mktime($.nexthour, $.startmin, 0, $.month, $.day, $.year));
      } else if (R.bool(R.eq($.startmode, 3))) {
        $.starthour = R.copy((R.bool((R.cmp($.starthour, 0) > 0)) ? $.starthour : 1));
        $.nextmin = R.add($.min, $.starthour);
        $.nexthour = R.copy($.hour);
        if (R.bool(R.eq(R.arithmetic($.nextmin, "%", 60), 0))) {
          R.modify(R.slot($, "nextmin"), "+", 1);
        }
        $.starttime = R.copy(c.f.mktime($.nexthour, $.nextmin, 0, $.month, $.day, $.year));
      } else {
        $.starttime = 0;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("add_once_area", function rule_add_once_area(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["atime"]);
    try {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "areaesc"), R.slot(c.globals, "areaesc"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "arealimit"), R.slot(c.globals, "arealimit"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "deepzones"), R.slot(c.globals, "deepzones"));
      R.alias(R.slot($, "sentinel_typelist"), R.slot(c.globals, "sentinel_typelist"));
      R.alias(R.slot($, "npc_away_from_deepzones"), R.slot(c.globals, "npc_away_from_deepzones"));
      if (R.bool((R.bool((R.cmp($.gamestate, 10) > 0)) && R.bool((R.cmp($.now, $.atime) > 0))))) {
        $.plsnum = (R.num(c.f.sizeof($.plsinfo)) - R.num(1));
        if (R.bool((R.bool((R.cmp($.areanum, (R.num($.arealimit) * R.num($.areaadd))) >= 0)) && R.bool((R.cmp($.validnum, 0) <= 0))))) {
          c.f.gameover($.atime, "end4");
          return null;
        } else if (R.bool((R.cmp(R.add($.areanum, $.areaadd), $.plsnum) >= 0))) {
          $.areaaddlist = R.copy(c.f.array_slice($.arealist, R.add($.areanum, 1)));
          $.areanum = R.copy($.plsnum);
          if (R.bool((R.cmp($.weather, 9) <= 0))) {
            $.weather = R.copy(c.f.rand(0, 9));
          }
          c.f.addnews($.atime, "addarea", $.areaaddlist, $.weather);
          c.f.storyputchat($.now, "areaadd");
          c.f.systemputchat($.atime, "areaadd", $.areaaddlist);
          $.query = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND hp>0")));
          _loop16: while (R.bool(($.sub = R.copy($.db.fetch_array($.query))))) {
            c.tick();
            if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int(R.at($.sub, "pgroup")), 3, true))))) {
              continue _loop16;
            }
            $.pid = R.copy(R.at($.sub, "pid"));
            $.hp = 0;
            $.state = 11;
            $.deathpls = R.copy(R.at($.sub, "pls"));
            $.bid = 0;
            $.endtime = R.copy($.atime);
            $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str($.hp) + "', bid='" + R.str($.bid) + "', state='" + R.str($.state) + "', endtime='" + R.str($.endtime) + "' WHERE pid=" + R.str($.pid) + " AND hp>0"));
            if (R.bool(!R.bool($.db.affected_rows()))) {
              continue _loop16;
            }
            c.f.race_ai_world_death(R.slot($, "sub"), $.state, $.endtime);
            c.f.check_club24_achievement($.sub);
            c.f.vanity_trigger_epitaph(R.slot($, "sub"), $.deathpls);
            c.f.addnews($.endtime, ("death" + R.str($.state)), R.at($.sub, "name"), R.at($.sub, "type"), $.deathpls);
          }
          $.db.free_result($.query);
          $.alivenum = R.copy((R.bool(c.f.function_exists("race_alive_accounts")) ? c.f.race_alive_accounts() : 0));
          $.dquery = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE hp<=0")));
          $.deathnum = R.copy($.db.num_rows($.dquery));
          $.db.free_result($.dquery);
          if (R.bool(!R.bool((R.bool(c.f.function_exists("dissociation_alive")) && R.bool(c.f.dissociation_alive()))))) {
            c.f.gameover($.atime, "end1");
          }
          return null;
        } else {
          if (R.bool((R.cmp($.weather, 9) <= 0))) {
            $.weather = R.copy(c.f.rand(0, 9));
          }
          if (R.bool((R.cmp($.hack, 0) > 0))) {
            R.increment(R.slot($, "hack"), -1, true);
          }
          if (R.bool((R.bool((R.bool((R.lookup($.gamevars, "apis") != null)) && R.bool((R.lookup($.gamevars, "api") != null)))) && R.bool((R.cmp(R.at($.gamevars, "api"), R.at($.gamevars, "apis")) < 0))))) {
            R.increment(R.child(R.slot($, "gamevars"), "api"), 1, true);
          }
          $.areaaddlist = R.copy(c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd));
          R.modify(R.slot($, "areanum"), "+", $.areaadd);
          c.f.movehtm();
          c.f.addnews($.atime, "addarea", $.areaaddlist, $.weather);
          c.f.storyputchat($.now, "areaadd");
          c.f.systemputchat($.atime, "areaadd", $.areaaddlist);
          $.str_arealist = R.copy(c.f.implode(",", c.f.array_slice($.arealist, 0, R.add($.areanum, 1))));
          $.query = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls IN (" + R.str($.str_arealist) + ") AND hp>0")));
          _loop17: while (R.bool(($.sub = R.copy($.db.fetch_array($.query))))) {
            c.tick();
            $.pid = R.copy(R.at($.sub, "pid"));
            if (R.bool(!R.bool(R.at($.sub, "type")))) {
              if (R.bool((R.bool((R.cmp($.gamestate, 40) >= 0)) || R.bool((R.bool(!R.bool($.areaesc)) && R.bool(!R.eq(R.at($.sub, "tactic"), 4))))))) {
                $.hp = 0;
                $.state = 11;
                $.deathpls = R.copy(R.at($.sub, "pls"));
                $.bid = 0;
                $.endtime = R.copy($.atime);
                $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='" + R.str($.hp) + "', bid='" + R.str($.bid) + "', state='" + R.str($.state) + "', endtime='" + R.str($.endtime) + "' WHERE pid=" + R.str($.pid) + " AND hp>0"));
                if (R.bool(!R.bool($.db.affected_rows()))) {
                  continue _loop17;
                }
                c.f.race_ai_world_death(R.slot($, "sub"), $.state, $.endtime);
                c.f.check_club24_achievement($.sub);
                c.f.vanity_trigger_epitaph(R.slot($, "sub"), $.deathpls);
                c.f.addnews($.endtime, ("death" + R.str($.state)), R.at($.sub, "name"), R.at($.sub, "type"), $.deathpls);
                R.increment(R.slot($, "deathnum"), 1, true);
              } else {
                _loop18: do {
                  c.tick();
                  $.pls = R.copy(R.at($.arealist, c.f.rand(R.add($.areanum, 1), $.plsnum)));
                } while (R.bool(R.eq($.pls, 34)));
                $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.pls) + "' WHERE pid=" + R.str($.pid) + " "));
              }
            } else if (R.bool((R.bool((R.bool(!R.bool(c.f.in_array(R.at($.sub, "type"), $.sentinel_typelist))) || R.bool((R.bool((R.bool((R.bool(R.eq(R.int(R.at($.sub, "type")), 19, true)) && R.bool(R.eq(R.at($.sub, "name"), "⟦n00032⟧", true)))) && R.bool(!R.eq(R.int(R.at($.sub, "pls")), 0, true)))) && R.bool(!R.bool($.hack)))))) && R.bool((R.cmp($.gamestate, 40) <= 0))))) {
              $.sis_places = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "sunisshining")))) && R.bool(c.f.is_array(R.at($.gamevars, "sunisshining"))))) ? c.f.array_map("intval", c.f.array_keys(R.at($.gamevars, "sunisshining"))) : R.record()));
              if (R.bool($.npc_away_from_deepzones)) {
                $.guard = 0;
                _loop19: do {
                  c.tick();
                  $.pls = R.copy(R.at($.arealist, c.f.rand(R.add($.areanum, 1), $.plsnum)));
                } while (R.bool((R.bool((R.bool(c.f.in_array($.pls, $.deepzones)) || R.bool(c.f.in_array(R.int($.pls), $.sis_places, true)))) && R.bool((R.cmp(R.increment(R.slot($, "guard"), 1, true), 50) < 0)))));
              } else {
                $.guard = 0;
                _loop20: do {
                  c.tick();
                  $.pls = R.copy(R.at($.arealist, c.f.rand(R.add($.areanum, 1), $.plsnum)));
                } while (R.bool((R.bool((R.bool(R.eq($.pls, 34)) || R.bool(c.f.in_array(R.int($.pls), $.sis_places, true)))) && R.bool((R.cmp(R.increment(R.slot($, "guard"), 1, true), 50) < 0)))));
              }
              $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.pls) + "' WHERE pid=" + R.str($.pid)));
              if (R.bool((R.bool(R.eq(R.int(R.at($.sub, "type")), 19, true)) && R.bool(R.eq(R.at($.sub, "name"), "⟦n00032⟧", true))))) {
                c.f.addnews($.atime, "hongmu_retreat", R.at($.sub, "name"), $.pls);
              }
            }
          }
          $.alivenum = R.copy(c.f.race_alive_accounts());
          $.should_auto_gameover = (R.cmp($.alivenum, 1) <= 0);
          if (R.bool(c.f.function_exists("ruleset_should_auto_gameover"))) {
            $.ruleset_auto_gameover = R.copy(c.f.ruleset_should_auto_gameover($.alivenum, "add_once_area"));
            if (R.bool(!R.eq($.ruleset_auto_gameover, null, true))) {
              $.should_auto_gameover = R.bool($.ruleset_auto_gameover);
            }
          }
          if (R.bool((R.cmp($.alivenum, 0) <= 0))) {
            $.should_auto_gameover = true;
          }
          if (R.bool((R.bool($.should_auto_gameover) && R.bool((R.cmp($.gamestate, 30) >= 0))))) {
            if (R.bool((R.cmp($.alivenum, 0) <= 0))) {
              c.f.gameover($.atime, "end1");
              return $.atime;
            }
            c.f.gameover($.atime);
            return null;
          } else {
            c.f.rs_game(R.add(16, 32));
            return null;
          }
        }
      } else {
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("areawarn", function rule_areawarn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "areawarn"), R.slot(c.globals, "areawarn"));
      $.areaaddlist = R.copy(c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd));
      $.areawarn = 1;
      c.f.storyputchat($.now, "areawarn");
      c.f.systemputchat($.now, "areawarn", $.areaaddlist);
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("duel", function rule_duel(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["time","keyitm"]);
    if (_args.length <= 0) $.time = 0;
    if (_args.length <= 1) $.keyitm = "";
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      if (R.bool((R.cmp($.gamestate, 30) < 0))) {
        return 30;
      } else if (R.bool((R.cmp($.gamestate, 50) >= 0))) {
        return 51;
      } else {
        $.time = R.copy((R.bool(R.eq($.time, 0)) ? $.now : $.time));
        $.gamestate = 50;
        c.f.save_gameinfo();
        c.f.addnews($.time, "duelkey", $.name, $.keyitm, $.nick);
        c.f.addnews($.time, "duel");
        c.f.systemputchat($.time, "duel");
        return 50;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("gameover", function rule_gameover(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["time","mode","winname"]);
    if (_args.length <= 0) $.time = 0;
    if (_args.length <= 1) $.mode = "";
    if (_args.length <= 2) $.winname = "";
    try {
      if (R.bool((R.bool((R.bool(!R.bool($.mode)) && R.bool(c.f.function_exists("dissociation_alive")))) && R.bool(c.f.dissociation_alive())))) {
        return null;
      }
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "winmode"), R.slot(c.globals, "winmode"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "winner"), R.slot(c.globals, "winner"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "starttime"), R.slot(c.globals, "starttime"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
      R.alias(R.slot($, "hplayer"), R.slot(c.globals, "hplayer"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      $.rec_gamenum = R.int($.gamenum);
      $.filelist = R.copy((R.bool((R.cmp($.rec_gamenum, 0) > 0)) ? c.f.glob(("./records/" + R.str($.rec_gamenum) + "/*/*.txt")) : R.record()));
      if (R.bool(c.f.is_array($.filelist))) {
        const _loop21Source = $.filelist;
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.file = R.copy(_loop21Source[_loop21Key]);
          if (R.bool(!R.bool(c.f.is_file($.file)))) {
            continue _loop21;
          }
          $.input = R.copy(c.f.fopen($.file, "rb"));
          $.output = R.copy(c.f.gzopen((R.str($.file) + R.str(".gz")), "wb"));
          if (R.bool((R.bool($.input) && R.bool($.output)))) {
            _loop22: while (R.bool(!R.bool(c.f.feof($.input)))) {
              c.tick();
              c.f.gzwrite($.output, c.f.fread($.input, 1024));
            }
            c.f.fclose($.input);
            c.f.gzclose($.output);
            c.f.unlink($.file);
          } else {
            if (R.bool($.input)) {
              c.f.fclose($.input);
            }
            if (R.bool($.output)) {
              c.f.gzclose($.output);
            }
          }
        }
      }
      if (R.bool((R.cmp($.gamestate, 10) < 0))) {
        return null;
      }
      if (R.bool((R.bool(!R.bool($.mode)) && R.bool(c.f.function_exists("ruleset_auto_gameover_mode_hook"))))) {
        $.rs_gmode = R.copy(c.f.ruleset_auto_gameover_mode_hook());
        if (R.bool((R.bool(!R.eq($.rs_gmode, null, true)) && R.bool(!R.eq($.rs_gmode, "", true))))) {
          $.mode = R.str($.rs_gmode);
        }
      }
      if (R.bool((R.bool(!R.bool($.mode)) || R.bool((R.bool(R.eq($.mode, 2)) && R.bool(!R.bool($.winname))))))) {
        if (R.bool((R.cmp($.validnum, 0) <= 0))) {
          $.alivenum = 0;
          $.winmode = 4;
          $.winner = "";
        } else {
          $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE hp>0 AND type=0")));
          $.surviving_accounts = R.record();
          _loop23: while (R.bool(($.survivor = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            $.survivor_para = R.copy(c.f.get_clbpara(R.at($.survivor, "clbpara")));
            if (R.bool(!R.bool(R.lookup($.survivor_para, "ai_master")))) {
              R.child(R.slot($, "surviving_accounts")).value = R.copy($.survivor);
            }
          }
          $.alivenum = R.copy(c.f.count($.surviving_accounts));
          if (R.bool(!R.bool($.alivenum))) {
            $.winmode = 1;
            $.winner = "";
          } else if (R.bool(R.eq($.alivenum, 1))) {
            $.winmode = 2;
            $.wdata = R.copy(R.at($.surviving_accounts, 0));
            $.winner = R.copy(R.at($.wdata, "name"));
            $.db.query(("UPDATE " + R.str($.tablepre) + "players SET state='5' where pid='" + R.str(R.at($.wdata, "pid")) + "'"));
          } else {
            c.f.save_gameinfo();
            return null;
          }
        }
      } else {
        $.winmode = R.copy(c.f.substr($.mode, 3, 1));
        $.winner = R.copy($.winname);
      }
      $.time = R.copy((R.bool($.time) ? $.time : $.now));
      $.result = R.copy($.db.query(("SELECT gid FROM " + R.str($.gtablepre) + "winners ORDER BY gid DESC LIMIT 1")));
      if (R.bool((R.bool($.db.num_rows($.result)) && R.bool((R.cmp($.gamenum, $.db.result($.result, 0)) <= 0))))) {
        $.gamenum = R.add($.db.result($.result, 0), 1);
        R.child(R.slot(c.globals, "gamevars"), "replayOrigin").value = $.rec_gamenum;
      }
      if (R.bool(R.eq($.winmode, 4))) {
        $.getime = R.copy($.time);
        $.db.query(("INSERT INTO " + R.str($.gtablepre) + "winners (gid,wmode,vnum,getime) VALUES ('" + R.str($.gamenum) + "','" + R.str($.winmode) + "','" + R.str($.validnum) + "','" + R.str($.getime) + "')"));
      } else if (R.bool((R.bool((R.bool((R.bool(R.eq($.winmode, 0)) || R.bool(R.eq($.winmode, 1)))) || R.bool(R.eq($.winmode, 6)))) || R.bool((R.bool(R.eq($.winmode, 8)) && R.bool(R.eq($.winner, "", true))))))) {
        $.gstime = R.copy($.starttime);
        $.getime = R.copy($.time);
        $.gtime = (R.num($.time) - R.num($.starttime));
        $.result = R.copy($.db.query(("SELECT name,killnum FROM " + R.str($.tablepre) + "players WHERE type=0 order by killnum desc, lvl desc limit 1")));
        $.hk = R.copy($.db.fetch_array($.result));
        $.hkill = R.copy((R.lookup($.hk, "killnum", true) ?? 0));
        $.hkp = R.copy((R.lookup($.hk, "name", true) ?? ""));
        $.db.query(("INSERT INTO " + R.str($.gtablepre) + "winners (gid,wmode,vnum,gtime,gstime,getime,hdmg,hdp,hkill,hkp) VALUES ('" + R.str($.gamenum) + "','" + R.str($.winmode) + "','" + R.str($.validnum) + "','" + R.str($.gtime) + "','" + R.str($.gstime) + "','" + R.str($.getime) + "','" + R.str($.hdamage) + "','" + R.str($.hplayer) + "','" + R.str($.hkill) + "','" + R.str($.hkp) + "')"));
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name='" + R.str($.winner) + "' AND type=0")));
        $.pdata = R.copy($.db.fetch_array($.result));
        $.ruleset_team_mates = null;
        if (R.bool(c.f.function_exists("ruleset_get_team_winners_hook"))) {
          $.ruleset_team_mates = R.copy(c.f.ruleset_get_team_winners_hook($.winmode, $.pdata));
        }
        if (R.bool(c.f.is_array($.ruleset_team_mates))) {
          $.team_mates = R.record();
          const _loop24Source = $.ruleset_team_mates;
          _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
            c.tick();
            $.ruleset_team_name = R.copy(_loop24Source[_loop24Key]);
            $.ruleset_team_name = R.str($.ruleset_team_name);
            if (R.bool((R.bool(!R.eq($.ruleset_team_name, "", true)) && R.bool(!R.bool(c.f.in_array($.ruleset_team_name, $.team_mates, true)))))) {
              R.child(R.slot($, "team_mates")).value = R.copy($.ruleset_team_name);
            }
          }
          if (R.bool(!R.bool(c.f.in_array(R.at($.pdata, "name"), $.team_mates, true)))) {
            c.f.array_unshift(R.slot($, "team_mates"), R.at($.pdata, "name"));
          }
        } else if (R.bool((R.bool(c.f.in_array($.winmode, R.list([3, 7]))) && R.bool(!R.bool(!R.bool(R.lookup($.pdata, "teamID"))))))) {
          $.team = R.copy(R.at($.pdata, "teamID"));
          $.team_mates = R.list([R.copy(R.at($.pdata, "name"))]);
          $.team_ips = R.list([R.copy(R.at($.pdata, "ip"))]);
          $.tresult = R.copy($.db.query(("SELECT name,ip FROM " + R.str($.tablepre) + "players WHERE teamID='" + R.str($.team) + "' AND type=0")));
          if (R.bool((R.cmp($.db.num_rows($.tresult), 1) > 0))) {
            _loop25: while (R.bool(($.tpdata = R.copy($.db.fetch_array($.tresult))))) {
              c.tick();
              if (R.bool((R.bool(!R.bool(c.f.in_array(R.at($.tpdata, "name"), $.team_mates))) && R.bool(!R.bool(c.f.in_array(R.at($.tpdata, "ip"), $.team_ips)))))) {
                R.child(R.slot($, "team_mates")).value = R.copy(R.at($.tpdata, "name"));
                R.child(R.slot($, "team_ips")).value = R.copy(R.at($.tpdata, "ip"));
                c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
                c.f.check_end_achievement_rev(R.at($.tpdata, "name"), $.winmode);
              }
            }
          }
        }
        $.winner_account = R.copy(c.f.race_account_name($.pdata));
        $.result2 = R.copy($.db.query((R.str((R.str(("SELECT motto FROM " + R.str($.gtablepre) + "users WHERE username=X'")) + R.str(c.f.bin2hex($.winner_account)))) + R.str("'"))));
        R.child(R.slot($, "pdata"), "motto").value = R.copy($.db.result($.result2, 0));
        $.result3 = R.copy($.db.query(("SELECT name,killnum FROM " + R.str($.tablepre) + "players WHERE type=0 order by killnum desc, lvl desc limit 1")));
        $.hk = R.copy($.db.fetch_array($.result3));
        R.child(R.slot($, "pdata"), "hkill").value = R.copy(R.at($.hk, "killnum"));
        R.child(R.slot($, "pdata"), "hkp").value = R.copy(R.at($.hk, "name"));
        R.child(R.slot($, "pdata"), "wmode").value = R.copy($.winmode);
        R.child(R.slot($, "pdata"), "vnum").value = R.copy($.validnum);
        R.child(R.slot($, "pdata"), "gtime").value = (R.num($.time) - R.num($.starttime));
        R.child(R.slot($, "pdata"), "gstime").value = R.copy($.starttime);
        R.child(R.slot($, "pdata"), "getime").value = R.copy($.time);
        R.child(R.slot($, "pdata"), "hdmg").value = R.copy($.hdamage);
        R.child(R.slot($, "pdata"), "hdp").value = R.copy($.hplayer);
        R.child(R.slot($, "pdata"), "teamMate").value = R.copy((R.bool((R.bool(!R.bool(!R.bool($.team_mates))) && R.bool((R.cmp(c.f.count($.team_mates), 1) > 0)))) ? c.f.implode("+", $.team_mates) : ""));
        if (R.bool(!R.bool((R.lookup($.pdata, "killnum2") != null)))) {
          R.child(R.slot($, "pdata"), "killnum2").value = 0;
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        if (R.bool((R.bool(!R.bool(!R.bool($.pdata))) && R.bool((R.bool(!R.bool(c.f.function_exists("ruleset_end_achievement_hook"))) || R.bool(!R.eq(c.f.ruleset_end_achievement_hook($.winner, $.winmode, $.pdata), true, true))))))) {
          c.f.check_end_achievement_rev($.winner, $.winmode, R.slot($, "pdata"));
        }
        $.db.array_insert($.gtablepre+"winners",champion($.gamenum,$.winner_account,$.pdata,c.globals.gamevars));
        if (R.bool((R.cmp($.db.affected_rows(), 0) > 0))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/showcase_award.func.php")), $, true, true);
          c.f.showcase_award_winners($.pdata, ($.team_mates ?? R.record()), $.gamenum, $.winmode, $.time);
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
      $.c24_result = R.copy($.db.query(("SELECT name,type,clbpara FROM " + R.str($.tablepre) + "players WHERE type=0")));
      _loop26: while (R.bool(($.c24_player = R.copy($.db.fetch_array($.c24_result))))) {
        c.tick();
        c.f.check_club24_achievement($.c24_player);
      }
      c.f.rs_sttime();
      $.gamestate = 0;
      c.f.save_gameinfo();
      c.f.addnews($.time, ("end" + R.str($.winmode)), $.winner);
      if (R.bool($.groomid)) {
        c.f.addnews($.time, "roomgameover", $.gamenum, $.groomid);
      } else {
        c.f.addnews($.time, "gameover", $.gamenum);
      }
      c.f.systemputchat($.time, "gameover");
      c.include("./include/news.func.php", $, true, false);
      $.newsinfo = R.copy(c.f.nparse_news(0, 65535));
      c.f.writeover((R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/bak/" + R.str($.gamenum) + "_newsinfo.html"))), $.newsinfo, "wb+");
      c.f.set_credits();
      c.f.save_gameinfo();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("movehtm", function rule_movehtm(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["atime"]);
    if (_args.length <= 0) $.atime = 0;
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "xyinfo"), R.slot(c.globals, "xyinfo"));
      R.alias(R.slot($, "areahour"), R.slot(c.globals, "areahour"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      $.areadata = "";
      if (R.bool(!R.bool($.atime))) {
        R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
        $.atime = R.copy($.areatime);
      }
      if (R.bool((R.cmp($.areanum, c.f.count($.plsinfo)) < 0))) {
        $.at = R.copy(c.f.getdate($.atime));
        $.nexthour = R.copy(R.at($.at, "hours"));
        $.nextmin = R.copy(R.at($.at, "minutes"));
        _loop27: while (R.bool((R.cmp($.nextmin, 60) >= 0))) {
          c.tick();
          R.modify(R.slot($, "nexthour"), "+", 1);
          R.modify(R.slot($, "nextmin"), "-", 60);
        }
        if (R.bool((R.cmp($.nexthour, 24) >= 0))) {
          R.modify(R.slot($, "nexthour"), "-", 24);
        }
        R.modify(R.slot($, "areadata"), ".", ("<b>" + R.str($.nexthour) + "⟪018021⟫" + R.str($.nextmin) + "⟪024698⟫</b> "));
        _loop28: for (($.i = 1); R.bool(((R.cmp($.i, $.areaadd) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "areadata"), ".", (R.str((R.str("&nbsp;") + R.str(R.at($.plsinfo, R.at($.arealist, R.add($.areanum, $.i)))))) + R.str("&nbsp;")));
        }
      }
      if (R.bool((R.cmp(R.add($.areanum, $.areaadd), c.f.count($.plsinfo)) < 0))) {
        $.at2 = R.copy(c.f.getdate(R.add($.atime, (R.num($.areahour) * R.num(60)))));
        $.nexthour2 = R.copy(R.at($.at2, "hours"));
        $.nextmin2 = R.copy(R.at($.at2, "minutes"));
        _loop29: while (R.bool((R.cmp($.nextmin2, 60) >= 0))) {
          c.tick();
          R.modify(R.slot($, "nexthour2"), "+", 1);
          R.modify(R.slot($, "nextmin2"), "-", 60);
        }
        if (R.bool((R.cmp($.nexthour2, 24) >= 0))) {
          R.modify(R.slot($, "nexthour2"), "-", 24);
        }
        R.modify(R.slot($, "areadata"), ".", ("；<b>" + R.str($.nexthour2) + "⟪018021⟫" + R.str($.nextmin2) + "⟪024698⟫</b> "));
        _loop30: for (($.i = 1); R.bool(((R.cmp($.i, $.areaadd) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "areadata"), ".", (R.str((R.str("&nbsp;") + R.str(R.at($.plsinfo, R.at($.arealist, R.add(R.add($.areanum, $.areaadd), $.i)))))) + R.str("&nbsp;")));
        }
      }
      if (R.bool((R.cmp(R.add($.areanum, (R.num($.areaadd) * R.num(2))), c.f.count($.plsinfo)) < 0))) {
        $.at3 = R.copy(c.f.getdate(R.add($.atime, (R.num($.areahour) * R.num(120)))));
        $.nexthour3 = R.copy(R.at($.at3, "hours"));
        $.nextmin3 = R.copy(R.at($.at3, "minutes"));
        _loop31: while (R.bool((R.cmp($.nextmin3, 60) >= 0))) {
          c.tick();
          R.modify(R.slot($, "nexthour3"), "+", 1);
          R.modify(R.slot($, "nextmin3"), "-", 60);
        }
        if (R.bool((R.cmp($.nexthour3, 24) >= 0))) {
          R.modify(R.slot($, "nexthour3"), "-", 24);
        }
        R.modify(R.slot($, "areadata"), ".", ("；<b>" + R.str($.nexthour3) + "⟪018021⟫" + R.str($.nextmin3) + "⟪024698⟫</b> "));
        _loop32: for (($.i = 1); R.bool(((R.cmp($.i, $.areaadd) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.modify(R.slot($, "areadata"), ".", (R.str((R.str("&nbsp;") + R.str(R.at($.plsinfo, R.at($.arealist, R.add(R.add($.areanum, (R.num($.areaadd) * R.num(2))), $.i)))))) + R.str("&nbsp;")));
        }
      }
      return $.areadata;
      return null;
    } finally { R.release($); }
  });
  c.declare("addnpc", function rule_addnpc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type","sub","num","time","anpcdata"]);
    if (_args.length <= 3) $.time = 0;
    if (_args.length <= 4) $.anpcdata = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "hidding_typelist"), R.slot(c.globals, "hidding_typelist"));
      R.alias(R.slot($, "deepzones"), R.slot(c.globals, "deepzones"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
      $.time = R.copy((R.bool(R.eq($.time, 0)) ? $.now : $.time));
      $.plsnum = R.copy(c.f.sizeof($.plsinfo));
      $.sis_places = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "sunisshining")))) && R.bool(c.f.is_array(R.at($.gamevars, "sunisshining"))))) ? c.f.array_map("intval", c.f.array_keys(R.at($.gamevars, "sunisshining"))) : R.record()));
      $.npcinit = R.copy(c.f.get_npcinit());
      $.anpcinfo = R.copy(c.f.get_addnpcinfo());
      $.ai93_pls = R.record();
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.type, 93)) && R.bool(c.f.is_int($.sub)))) && R.bool((R.cmp($.sub, 0) >= 0)))) && R.bool((R.cmp($.sub, 25) < 0))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/aievent_minion.func.php")), $, true, false);
        if (R.bool(c.f.ai93_enabled())) {
          $.ai93_pls = R.copy(c.f.ai93_safe_plslist());
        }
      }
      $.anpc_namelist = R.record();
      $.anpc = R.copy(c.f.array_merge($.npcinit, R.at($.anpcinfo, $.type)));
      $.anpc = R.copy(c.f.array_merge($.anpc, R.at(R.at($.anpc, "sub"), $.sub)));
      if (R.bool(!R.bool($.anpc))) {
        return null;
      } else {
        _loop33: for (($.i = 0); R.bool(((R.cmp($.i, $.num) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.npc = R.copy($.anpc);
          R.child(R.slot($, "npc"), "type").value = R.copy($.type);
          R.child(R.slot($, "npc"), "endtime").value = R.copy($.time);
          R.child(R.slot($, "npc"), "exp").value = R.copy(c.f.round((R.num(R.add((R.num(R.at($.npc, "lvl")) * R.num(2)), 1)) * R.num(R.at(c.globals, "baseexp")))));
          R.child(R.slot($, "npc"), "sNo").value = R.copy($.i);
          R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
          R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
          if (R.bool(!R.bool((R.lookup($.npc, "state") != null)))) {
            R.child(R.slot($, "npc"), "state").value = 0;
          }
          const _loop34Source = R.list(["p", "k", "g", "c", "d", "f"]);
          _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
            c.tick();
            $.val = R.copy(_loop34Source[_loop34Key]);
            if (R.bool((R.bool(!R.bool(R.at($.npc, (R.str("w") + R.str($.val))))) && R.bool((R.lookup($.npc, "skill") != null))))) {
              R.child(R.slot($, "npc"), (R.str("w") + R.str($.val))).value = R.copy(R.at($.npc, "skill"));
            }
          }
          if (R.bool(R.eq(R.at($.npc, "gd"), "r"))) {
            R.child(R.slot($, "npc"), "gd").value = R.copy((R.bool(c.f.rand(0, 1)) ? "m" : "f"));
          }
          if (R.bool((R.bool(c.f.function_exists("ruleset_should_randomize_npc")) && R.bool(c.f.ruleset_should_randomize_npc(R.at($.npc, "pls")))))) {
            if (R.bool(c.f.function_exists("ruleset_get_random_npc_location"))) {
              R.child(R.slot($, "npc"), "pls").value = R.copy(c.f.ruleset_get_random_npc_location($.plsnum));
            }
          } else {
            if (R.bool(c.f.is_array(R.at($.npc, "pls")))) {
              $.pls_choices = R.copy((R.bool($.sis_places) ? c.f.array_values(c.f.array_diff(c.f.array_map("intval", R.at($.npc, "pls")), $.sis_places)) : R.at($.npc, "pls")));
              R.child(R.slot($, "npc"), "pls").value = R.copy((R.bool($.pls_choices) ? R.at($.pls_choices, c.f.array_rand($.pls_choices)) : R.at(R.at($.npc, "pls"), c.f.array_rand(R.at($.npc, "pls")))));
            } else if (R.bool(R.eq(R.at($.npc, "pls"), 99))) {
              $.areaarr = R.copy(c.f.array_slice($.arealist, R.add($.areanum, 1)));
              if (R.bool($.sis_places)) {
                $.filtered_area = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", $.areaarr), $.sis_places)));
                if (R.bool($.filtered_area)) {
                  $.areaarr = R.copy($.filtered_area);
                }
              }
              if (R.bool(!R.bool($.areaarr))) {
                R.child(R.slot($, "npc"), "pls").value = 0;
              } else {
                c.f.shuffle(R.slot($, "areaarr"));
                R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.areaarr, 0));
                if (R.bool(c.f.in_array(R.at($.npc, "type"), $.hidding_typelist))) {
                  $.guard = 0;
                  _loop35: while (R.bool((R.bool(c.f.in_array(R.at($.npc, "pls"), $.deepzones)) && R.bool((R.cmp(R.increment(R.slot($, "guard"), 1, true), 50) < 0))))) {
                    c.tick();
                    c.f.shuffle(R.slot($, "areaarr"));
                    R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.areaarr, 0));
                  }
                }
              }
            }
            if (R.bool((R.bool($.sis_places) && R.bool(c.f.in_array(R.int(R.at($.npc, "pls")), $.sis_places, true))))) {
              $.fallback_arr = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", c.f.array_slice($.arealist, R.add($.areanum, 1))), c.f.array_merge($.sis_places, R.list([0, 34])))));
              if (R.bool($.fallback_arr)) {
                R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.fallback_arr, c.f.array_rand($.fallback_arr)));
              }
            }
          }
          if (R.bool($.ai93_pls)) {
            R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.ai93_pls, c.f.array_rand($.ai93_pls)));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.npc, "club"))))) {
            c.f.changeclub(R.at($.npc, "club"), R.slot($, "npc"));
          }
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskill")))) || R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskillpara"))))))) {
            c.f.customtclubskill(R.slot($, "npc"));
          }
          if (R.bool(!R.bool(!R.bool($.anpcdata)))) {
            const _loop36Source = $.anpcdata;
            _loop36: for (const _loop36Key of R.keys(_loop36Source)) {
              c.tick();
              $.adkey = _loop36Key;
              $.advalue = R.copy(_loop36Source[_loop36Key]);
              if (R.bool(c.f.is_array($.advalue))) {
                continue _loop36;
              }
              R.child(R.slot($, "npc"), $.adkey).value = R.copy($.advalue);
            }
            if (R.bool((R.lookup($.anpcdata, "clbstatus") != null))) {
              const _loop37Source = R.list(["a", "b", "c", "d", "e"]);
              _loop37: for (const _loop37Key of R.keys(_loop37Source)) {
                c.tick();
                $.cbs = R.copy(_loop37Source[_loop37Key]);
                if (R.bool((R.lookup(R.lookup($.anpcdata, "clbstatus", true), $.cbs) != null))) {
                  R.child(R.slot($, "npc"), (R.str("clbstatus") + R.str($.cbs))).value = R.copy(R.at(R.at($.anpcdata, "clbstatus"), $.cbs));
                }
              }
            }
            if (R.bool((R.lookup($.anpcdata, "clbpara") != null))) {
              R.child(R.slot($, "npc"), "clbpara").value = R.copy((R.bool(c.f.is_array(R.at($.npc, "clbpara"))) ? c.f.array_merge(R.at($.npc, "clbpara"), R.at($.anpcdata, "clbpara")) : R.at($.anpcdata, "clbpara")));
            }
          }
          if (R.bool((R.bool((R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(!R.bool(c.f.is_array(R.at($.anpc, "pls")))))) && R.bool(R.eq(R.int(R.at($.anpc, "pls")), 34, true)))) && R.bool(!R.bool(R.lookup($.anpcdata, "pls")))))) {
            R.child(R.slot($, "npc"), "pls").value = 134;
            R.child(R.slot($, "npc"), "pgroup").value = 4;
          }
          if (R.bool(c.f.function_exists("ruleset_randomize_npc_stats"))) {
            c.f.ruleset_randomize_npc_stats(R.slot($, "npc"));
          }
          $.npc = R.copy(c.f.player_format_with_db_structure($.npc));
          $.db.array_insert((R.str($.tablepre) + "players"), $.npc);
          R.child(R.slot($, "summon_ids")).value = R.copy($.db.insert_id());
          $.newsname = (R.str((R.str(R.at($.typeinfo, $.type)) + R.str(" "))) + R.str(R.at($.npc, "name")));
          if (R.bool((R.cmp($.num, 1) > 0))) {
            R.modify(R.child(R.slot($, "anpc_namelist"), $.newsname), "+", 1);
          } else {
            c.f.addnews($.now, "addnpc", $.newsname);
          }
          R.remove($, "npc");
        }
      }
      if (R.bool((R.cmp($.num, 1) > 0))) {
        const _loop38Source = $.anpc_namelist;
        _loop38: for (const _loop38Key of R.keys(_loop38Source)) {
          c.tick();
          $.aname = _loop38Key;
          $.anum = R.copy(_loop38Source[_loop38Key]);
          c.f.addnews($.now, "addnpcs", $.aname, $.anum);
        }
        R.remove($, "anpc_namelist");
      }
      return (R.bool(($.summon_ids != null)) ? $.summon_ids : R.record());
      return null;
    } finally { R.release($); }
  });
  c.declare("evonpc", function rule_evonpc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["type","name","source"]);
    if (_args.length <= 2) $.source = null;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "enpcinfo"), R.slot(c.globals, "enpcinfo"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      if (R.bool((R.bool(!R.bool($.type)) || R.bool(!R.bool($.name))))) {
        return false;
      }
      if (R.bool(!R.bool($.enpcinfo))) {
        c.include(c.f.config("evonpc", $.gamecfg), $, true, false);
      }
      if (R.bool(!R.bool((R.lookup($.enpcinfo, $.type) != null)))) {
        return false;
      }
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type = '" + R.str($.type) + "' AND name = '" + R.str($.name) + "'")));
      $.num = R.copy($.db.num_rows($.result));
      if (R.bool(!R.bool($.num))) {
        return false;
      }
      if (R.bool(!R.bool((R.lookup(R.lookup($.enpcinfo, $.type, true), $.name) != null)))) {
        return false;
      }
      $.npc = R.copy(R.at(R.at($.enpcinfo, $.type), $.name));
      R.child(R.slot($, "npc"), "hp").value = R.copy(R.at($.npc, "mhp"));
      R.child(R.slot($, "npc"), "sp").value = R.copy(R.at($.npc, "msp"));
      R.child(R.slot($, "npc"), "exp").value = R.copy(c.f.round((R.num(R.add((R.num(R.at($.npc, "lvl")) * R.num(2)), 1)) * R.num(R.at(c.globals, "baseexp")))));
      if (R.bool(!R.bool((R.lookup($.npc, "state") != null)))) {
        R.child(R.slot($, "npc"), "state").value = 0;
      }
      R.child(R.slot($, "npc"), "wp").value = R.copy((R.child(R.slot($, "npc"), "wk").value = R.copy((R.child(R.slot($, "npc"), "wg").value = R.copy((R.child(R.slot($, "npc"), "wc").value = R.copy((R.child(R.slot($, "npc"), "wd").value = R.copy((R.child(R.slot($, "npc"), "wf").value = R.copy(R.at($.npc, "skill"))))))))))));
      R.remove($.npc, "skill");
      $.qry = "";
      R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
      if (R.bool((R.lookup($.club_skillslist, R.at($.npc, "club")) != null))) {
        if (R.bool(!R.bool(R.lookup($.npc, "clbpara")))) {
          R.child(R.child(R.slot($, "npc"), "clbpara"), "skill").value = R.record();
        }
        $.npc_csk = R.copy(R.at($.club_skillslist, R.at($.npc, "club")));
        const _loop39Source = $.npc_csk;
        _loop39: for (const _loop39Key of R.keys(_loop39Source)) {
          c.tick();
          $.sk = R.copy(_loop39Source[_loop39Key]);
          c.f.getclubskill($.sk, R.child(R.slot($, "npc"), "clbpara"));
        }
      }
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskill"))))) {
        const _loop40Source = R.at($.npc, "clubskill");
        _loop40: for (const _loop40Key of R.keys(_loop40Source)) {
          c.tick();
          $.sk = R.copy(_loop40Source[_loop40Key]);
          c.f.getclubskill($.sk, R.child(R.slot($, "npc"), "clbpara"));
        }
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.npc, "clubskillpara"))))) {
        const _loop41Source = R.at($.npc, "clubskillpara");
        _loop41: for (const _loop41Key of R.keys(_loop41Source)) {
          c.tick();
          $.sk = _loop41Key;
          $.skarr = R.copy(_loop41Source[_loop41Key]);
          const _loop42Source = $.skarr;
          _loop42: for (const _loop42Key of R.keys(_loop42Source)) {
            c.tick();
            $.skpara = _loop42Key;
            $.skvalue = R.copy(_loop42Source[_loop42Key]);
            c.f.set_skillpara($.sk, $.skpara, $.skvalue, R.child(R.slot($, "npc"), "clbpara"));
          }
        }
      }
      R.remove($.npc, "clubskill");
      R.remove($.npc, "clubskillpara");
      $.city_evolution = (R.bool((R.bool((R.bool(c.f.is_array($.source)) && R.bool(c.f.function_exists("ending_routes_enabled")))) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int((R.lookup($.source, "pgroup", true) ?? 0)), 3, true)));
      if (R.bool($.city_evolution)) {
        R.child(R.slot($, "npc"), "pgroup").value = R.copy(R.at($.source, "pgroup"));
        R.child(R.slot($, "npc"), "pls").value = R.copy(R.at($.source, "pls"));
        R.child(R.slot($, "npc"), "horizon").value = R.copy(R.at($.source, "horizon"));
        R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.array_replace(c.f.get_clbpara(R.at($.source, "clbpara")), (R.bool((R.lookup($.npc, "clbpara") != null)) ? c.f.get_clbpara(R.at($.npc, "clbpara")) : R.record())));
      }
      if (R.bool(c.f.function_exists("ruleset_randomize_npc_stats"))) {
        c.f.ruleset_randomize_npc_stats(R.slot($, "npc"));
      }
      R.child(R.slot($, "npc"), "clbpara").value = R.copy(c.f.json_encode(R.at($.npc, "clbpara"), c.constant("JSON_UNESCAPED_UNICODE")));
      const _loop43Source = $.npc;
      _loop43: for (const _loop43Key of R.keys(_loop43Source)) {
        c.tick();
        $.key = _loop43Key;
        $.val = R.copy(_loop43Source[_loop43Key]);
        R.modify(R.slot($, "qry"), ".", (R.str($.key) + " = '" + R.str($.val) + "',"));
      }
      if (R.bool(!R.bool(!R.bool($.qry)))) {
        $.qry = R.copy(c.f.substr($.qry, 0, (-R.num(1))));
        $.where = R.copy((R.bool($.city_evolution) ? (R.str("pid=") + R.str(R.int(R.at($.source, "pid")))) : ("type = '" + R.str($.type) + "' AND name = '" + R.str($.name) + "'")));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET " + R.str($.qry) + " WHERE " + R.str($.where)));
      }
      return $.npc;
      return null;
    } finally { R.release($); }
  });
  c.declare("antiafk", function rule_antiafk(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["timelimit"]);
    if (_args.length <= 0) $.timelimit = 0;
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "antiAFKertime"), R.slot(c.globals, "antiAFKertime"));
      R.alias(R.slot($, "alivenum"), R.slot(c.globals, "alivenum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      if (R.bool(!R.bool($.timelimit))) {
        $.timelimit = R.copy($.antiAFKertime);
      }
      R.modify(R.slot($, "timelimit"), "*", 60);
      $.deadline = (R.num($.now) - R.num($.timelimit));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type=0 AND endtime < '" + R.str($.deadline) + "' AND hp>'0' AND state<'10'")));
      _loop44: while (R.bool(($.al = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        if (R.bool((R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()))) && R.bool(R.eq(R.int(R.at($.al, "pgroup")), 3, true))))) {
          continue _loop44;
        }
        if (R.bool(c.f.race_ai_recent_activity($.al, $.deadline))) {
          continue _loop44;
        }
        R.child(R.slot($, "afkerlist"), R.at($.al, "pid")).value = R.copy($.al);
      }
      if (R.bool(!R.bool($.afkerlist))) {
        return null;
      }
      const _loop45Source = $.afkerlist;
      _loop45: for (const _loop45Key of R.keys(_loop45Source)) {
        c.tick();
        $.kid = _loop45Key;
        $.kcontent = R.copy(_loop45Source[_loop45Key]);
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET hp='0',state='32',bid='0' WHERE pid='" + R.str($.kid) + "' AND type='0' AND hp>'0' AND state<'10'"));
        if (R.bool($.db.affected_rows())) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
          c.f.check_club24_achievement($.kcontent);
          c.f.vanity_trigger_epitaph(R.slot($, "kcontent"), R.at($.kcontent, "pls"));
          c.f.addnews($.now, "death32", R.at($.kcontent, "name"), "", R.at($.kcontent, "pls"));
          R.increment(R.slot($, "alivenum"), -1, true);
          R.increment(R.slot($, "deathnum"), 1, true);
          c.f.race_ai_world_death(R.slot($, "kcontent"), 32, $.now);
        }
      }
      c.f.save_gameinfo();
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("set_credits", function rule_set_credits(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "winmode"), R.slot(c.globals, "winmode"));
      R.alias(R.slot($, "gamenum"), R.slot(c.globals, "gamenum"));
      R.alias(R.slot($, "winner"), R.slot(c.globals, "winner"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "gamblingon"), R.slot(c.globals, "gamblingon"));
      if (R.bool((R.bool(c.f.function_exists("ruleset_set_credits_hook")) && R.bool(R.eq(c.f.ruleset_set_credits_hook(), true, true))))) {
        return null;
      }
      $.clist = R.copy(($.creditlist = R.copy(($.updatelist = R.record()))));
      $.account_winner = R.copy((R.bool(c.f.function_exists("race_account_name")) ? c.f.race_account_name($.winner) : $.winner));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users RIGHT JOIN " + R.str($.tablepre) + "players ON " + R.str($.tablepre) + "players.name=" + R.str($.gtablepre) + "users.username WHERE " + R.str($.tablepre) + "players.type='0'")));
      _loop46: while (R.bool(($.data = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.account_para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? "")));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.account_para, "ai_master")))) || R.bool(!R.bool(R.lookup($.data, "username")))))) {
          continue _loop46;
        }
        R.child(R.slot($, "clist"), R.at($.data, "name")).value = R.copy($.data);
      }
      const _loop47Source = $.clist;
      _loop47: for (const _loop47Key of R.keys(_loop47Source)) {
        c.tick();
        $.key = _loop47Key;
        $.val = R.copy(_loop47Source[_loop47Key]);
        $.credits = R.add(c.f.get_credit_up($.val, $.account_winner, $.winmode), R.at($.val, "credits"));
        $.credits2 = R.add(R.at($.val, "credits2"), c.f.wheelchair_credit_gain(10, $.key, $.val));
        $.validgames = R.add(R.at($.val, "validgames"), 1);
        $.wingames = R.copy((R.bool(R.eq($.key, $.account_winner)) ? R.add(R.at($.val, "wingames"), 1) : R.at($.val, "wingames")));
        R.child(R.slot($, "updatelist"), $.key).value = R.dict(["username", R.copy($.key), "credits", R.copy($.credits), "credits2", R.copy($.credits2), "wingames", R.copy($.wingames), "validgames", R.copy($.validgames)]);
      }
      $.db.multi_update((R.str($.gtablepre) + "users"), $.updatelist, "username");
      if (R.bool($.gamblingon)) {
        $.updatelist2 = R.copy(c.f.get_gambling_result($.clist, $.account_winner, $.winmode));
        if (R.bool($.updatelist2)) {
          $.db.multi_update((R.str($.gtablepre) + "users"), $.updatelist2, "username");
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_credit_up", function rule_get_credit_up(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","winner","winmode"]);
    if (_args.length <= 1) $.winner = "";
    if (_args.length <= 2) $.winmode = 0;
    if (R.bool(R.eq(R.at($.data, "name"), $.winner))) {
      if (R.bool(R.eq($.winmode, 2))) {
        $.up = 200;
      } else if (R.bool(R.eq($.winmode, 3))) {
        $.up = 500;
      } else if (R.bool(R.eq($.winmode, 5))) {
        $.up = 100;
      } else if (R.bool(R.eq($.winmode, 7))) {
        $.up = 10000;
      } else {
        $.up = 50;
      }
    } else if (R.bool((R.cmp(R.at($.data, "hp"), 0) > 0))) {
      $.up = 25;
    } else {
      $.up = 10;
    }
    if (R.bool(R.at($.data, "killnum"))) {
      R.modify(R.slot($, "up"), "+", (R.num(R.at($.data, "killnum")) * R.num(2)));
    }
    if (R.bool(R.at($.data, "lvl"))) {
      R.modify(R.slot($, "up"), "+", c.f.round(R.arithmetic(R.at($.data, "lvl"), "/", 2)));
    }
    $.skill = R.list([R.copy(R.at($.data, "wp")), R.copy(R.at($.data, "wk")), R.copy(R.at($.data, "wg")), R.copy(R.at($.data, "wc")), R.copy(R.at($.data, "wd")), R.copy(R.at($.data, "wf"))]);
    c.f.rsort(R.slot($, "skill"));
    $.maxskill = R.copy(R.at($.skill, 0));
    R.modify(R.slot($, "up"), "+", c.f.round(R.arithmetic($.maxskill, "/", 25)));
    R.modify(R.slot($, "up"), "+", c.f.round(R.arithmetic(R.at($.data, "money"), "/", 500)));
    return $.up;
    return null;
  });
  c.declare("get_gambling_result", function rule_get_gambling_result(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clist","winner","winmode"]);
    if (_args.length <= 1) $.winner = "";
    if (_args.length <= 2) $.winmode = "";
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "hdamage"), R.slot(c.globals, "hdamage"));
      R.alias(R.slot($, "validnum"), R.slot(c.globals, "validnum"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.gblog = "";
      $.bwlist = R.record();
      if (R.bool(!R.bool(c.f.in_array($.winmode, R.list([2, 3, 5, 7]))))) {
        R.modify(R.slot($, "gblog"), ".", "⟪024699⟫");
        $.updatelist = false;
      } else {
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "gambling WHERE 1")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "gblog"), ".", "⟪024700⟫");
          $.updatelist = false;
        } else {
          $.bwlist = R.copy(($.updatelist = R.record()));
          $.bpool = R.copy(($.bwsum = R.copy(($.bwsum2 = 0))));
          _loop48: while (R.bool(($.bdata = R.copy($.db.fetch_array($.result))))) {
            c.tick();
            if (R.bool(R.eq(R.at($.bdata, "bname"), $.winner))) {
              R.child(R.slot($, "bwlist"), R.at($.bdata, "uname")).value = R.copy($.bdata);
              R.modify(R.slot($, "bwsum"), "+", R.at($.bdata, "wager"));
              R.modify(R.slot($, "bwsum2"), "+", (R.num(R.at($.bdata, "wager")) * R.num(R.at($.bdata, "odds"))));
            }
            R.modify(R.slot($, "bpool"), "+", R.at($.bdata, "wager"));
          }
          $.creditsum = R.copy(($.apmnum = 0));
          const _loop49Source = $.clist;
          _loop49: for (const _loop49Key of R.keys(_loop49Source)) {
            c.tick();
            $.cdata = R.copy(_loop49Source[_loop49Key]);
            R.modify(R.slot($, "creditsum"), "+", R.at($.cdata, "credits"));
            $.apm = R.copy((R.bool((R.cmp(R.at($.cdata, "deathtime"), R.at($.cdata, "validtime")) > 0)) ? R.arithmetic(R.at($.cdata, "cmdnum"), "/", (R.num(R.at($.cdata, "deathtime")) - R.num(R.at($.cdata, "validtime")))) : R.arithmetic(R.at($.cdata, "cmdnum"), "/", (R.num($.now) - R.num(R.at($.cdata, "validtime"))))));
            if (R.bool((R.cmp($.apm, 1) >= 0))) {
              R.increment(R.slot($, "apmnum"), 1, true);
            }
          }
          $.avrcredit = R.arithmetic($.creditsum, "/", (R.bool((R.cmp($.validnum, 0) > 0)) ? $.validnum : 1));
          if (R.bool((R.cmp($.avrcredit, 10000) > 0))) {
            $.creditodds = 1.25;
          } else {
            $.creditodds = R.arithmetic(c.f.round((R.num(R.add(1, R.arithmetic($.avrcredit, "/", 40000))) * R.num(1000))), "/", 1000);
          }
          $.apmodds = R.arithmetic(c.f.round((R.num(c.f.pow(1.02, $.apmnum)) * R.num(1000))), "/", 1000);
          $.timeodds = (R.num(1.2) - R.num((R.num(R.arithmetic($.areanum, "/", $.areaadd)) * R.num(0.1))));
          if (R.bool((R.cmp($.timeodds, 0.8) < 0))) {
            $.timeodds = 0.8;
          }
          $.obpool = R.copy($.bpool);
          $.bpool = R.copy(c.f.round((R.num((R.num((R.num($.bpool) * R.num($.creditodds))) * R.num($.apmodds))) * R.num($.timeodds))));
          $.gblog = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("⟪024701⟫") + R.str($.obpool))) + R.str(" * "))) + R.str($.creditodds))) + R.str(" * "))) + R.str($.apmodds))) + R.str(" * "))) + R.str($.timeodds))) + R.str(" = "))) + R.str($.bpool))) + R.str("<br>"));
          if (R.bool($.bwlist)) {
            $.bnlist = R.copy(c.f.array_keys($.bwlist));
            $.bnstr = (R.str((R.str("('") + R.str(c.f.implode("','", $.bnlist)))) + R.str("')"));
            $.result2 = R.copy($.db.query(("SELECT uid,username,credits2 FROM " + R.str($.gtablepre) + "users WHERE username IN " + R.str($.bnstr))));
            _loop50: while (R.bool(($.udata = R.copy($.db.fetch_array($.result2))))) {
              c.tick();
              R.child(R.child(R.slot($, "bwlist"), R.at($.udata, "username")), "credits2").value = R.copy(R.at($.udata, "credits2"));
            }
            if (R.bool((R.cmp($.bwsum, $.bpool) >= 0))) {
              R.modify(R.slot($, "gblog"), ".", "⟪024702⟫");
              const _loop51Source = $.bwlist;
              _loop51: for (const _loop51Key of R.keys(_loop51Source)) {
                c.tick();
                $.key = _loop51Key;
                $.val = R.copy(_loop51Source[_loop51Key]);
                R.child(R.child(R.slot($, "bwlist"), R.at($.val, "uname")), "crup").value = 0;
                R.child(R.child(R.slot($, "bwlist"), R.at($.val, "uname")), "crrst").value = R.copy(R.at($.val, "wager"));
                $.credits2 = R.add(R.at($.val, "credits2"), R.at($.val, "wager"));
                R.child(R.slot($, "updatelist"), $.key).value = R.dict(["username", R.copy($.key), "credits2", R.copy($.credits2)]);
              }
            } else {
              $.ext = (R.num($.bpool) - R.num($.bwsum));
              const _loop52Source = $.bwlist;
              _loop52: for (const _loop52Key of R.keys(_loop52Source)) {
                c.tick();
                $.key = _loop52Key;
                $.val = R.copy(_loop52Source[_loop52Key]);
                $.crup = R.copy(c.f.ceil(R.arithmetic((R.num((R.num((R.num($.ext) * R.num(0.9))) * R.num(R.at($.val, "wager")))) * R.num(R.at($.val, "odds"))), "/", $.bwsum2)));
                $.crup = R.copy(c.f.wheelchair_credit_gain($.crup, $.key));
                R.child(R.child(R.slot($, "bwlist"), R.at($.val, "uname")), "crup").value = R.copy($.crup);
                R.child(R.child(R.slot($, "bwlist"), R.at($.val, "uname")), "crrst").value = R.add(R.at($.val, "wager"), $.crup);
                $.credits2 = R.add(R.add(R.at($.val, "credits2"), R.at($.val, "wager")), $.crup);
                R.child(R.slot($, "updatelist"), $.key).value = R.dict(["username", R.copy($.key), "credits2", R.copy($.credits2)]);
              }
              $.wcrup = R.copy(c.f.ceil((R.num($.ext) * R.num(0.1))));
              $.wcrup = R.copy(c.f.wheelchair_credit_gain($.wcrup, $.winner));
              R.child(R.slot($, "bwlist")).value = R.dict(["uname", "⟪024703⟫", "wager", "", "bname", "", "odds", "", "crup", R.copy($.wcrup), "crrst", R.copy($.wcrup)]);
              if (R.bool((R.bool(c.f.is_array($.updatelist)) && R.bool((R.lookup(R.lookup($.updatelist, $.winner, true), "credits2") != null))))) {
                R.modify(R.child(R.child(R.slot($, "updatelist"), $.winner), "credits2"), "+", $.wcrup);
              } else {
                $.result3 = R.copy($.db.query(("SELECT uid,username,credits2 FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.winner) + "'")));
                $.wdata = R.copy($.db.fetch_array($.result3));
                R.child(R.slot($, "updatelist"), $.winner).value = R.dict(["username", R.copy($.winner), "credits2", R.add(R.at($.wdata, "credits2"), $.wcrup)]);
              }
            }
          } else {
            R.modify(R.slot($, "gblog"), ".", "⟪024704⟫20%⟪024705⟫");
            $.wcrup = R.copy(c.f.ceil((R.num($.bpool) * R.num(0.2))));
            $.wcrup = R.copy(c.f.wheelchair_credit_gain($.wcrup, $.winner));
            R.child(R.slot($, "bwlist")).value = R.dict(["uname", "⟪024703⟫", "wager", "", "bname", "", "odds", "", "crup", R.copy($.wcrup), "crrst", R.copy($.wcrup)]);
            if (R.bool((R.bool(c.f.is_array($.updatelist)) && R.bool((R.lookup(R.lookup($.updatelist, $.winner, true), "credits2") != null))))) {
              R.modify(R.child(R.child(R.slot($, "updatelist"), $.winner), "credits2"), "+", $.wcrup);
            } else {
              $.result3 = R.copy($.db.query(("SELECT uid,username,credits2 FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.winner) + "'")));
              $.wdata = R.copy($.db.fetch_array($.result3));
              R.child(R.slot($, "updatelist"), $.winner).value = R.dict(["username", R.copy($.winner), "credits2", R.add(R.at($.wdata, "credits2"), $.wcrup)]);
            }
          }
        }
      }
      R.child(R.slot($, "gamevars"), "gblog").value = R.copy($.gblog);
      R.child(R.slot($, "gamevars"), "bwlist").value = R.copy($.bwlist);
      return $.updatelist;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/wheelchair.func.php")), $, true, false);
  return 1;
}
