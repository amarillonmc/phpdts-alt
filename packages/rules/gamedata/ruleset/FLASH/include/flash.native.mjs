// BUFFALO · gamedata/ruleset/FLASH/include/flash.native.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_native_int", function rule_flash_native_int(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["post","key","min","max","default"]);
    if (_args.length <= 4) $.default = null;
    $.value = R.copy((R.lookup($.post, $.key, true) ?? $.default));
    if (R.bool(c.f.is_int($.value))) {
      $.value = R.str($.value);
    }
    if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.value))) || R.bool(!R.bool(c.f.ctype_digit($.value))))) || R.bool((R.cmp(c.f.strlen($.value), 10) > 0)))) || R.bool((R.cmp(R.int($.value), $.min) < 0)))) || R.bool((R.cmp(R.int($.value), $.max) > 0))))) {
      throw c.create("RuntimeException", ["⟪010052⟫"]);
    }
    return R.int($.value);
    return null;
  });
  c.declare("flash_stamp_route_keys", function rule_flash_stamp_route_keys(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"], [0]);
    try {
      if (R.bool(!R.eq((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "route", true) ?? ""), "hard", true))) {
        return null;
      }
      _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) && R.bool(R.eq((R.lookup($.p, (R.str("itm") + R.str($.i)), true) ?? ""), "⟦i00405⟧", true)))) && R.bool(R.eq(c.f.strpos(R.str(R.at($.p, (R.str("itmsk") + R.str($.i)))), "Z"), false, true))))) {
          R.child(R.slot($, "p"), (R.str("itmsk") + R.str($.i))).value = "Zv";
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_native_command", function rule_flash_native_command(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","post"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "main"), R.slot(c.globals, "main"));
      R.alias(R.slot($, "flash_cmd_template"), R.slot(c.globals, "flash_cmd_template"));
      R.alias(R.slot($, "flash_cmd_vars"), R.slot(c.globals, "flash_cmd_vars"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      if (R.bool(!R.bool(c.f.is_array($.post)))) {
        throw c.create("RuntimeException", ["⟪010053⟫"]);
      }
      $.command = R.str((R.lookup($.post, "command", true) ?? ""));
      $.request_mode = R.str((R.lookup($.post, "mode", true) ?? "command"));
      R.alias(R.child(R.temp(c.globals), "pdata"), R.slot($, "p"));
      const _loop2Source = $.p;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = _loop2Key;
        R.alias(R.slot($, "value"), R.slot(_loop2Source, _loop2Key));
        R.alias(R.child(R.temp(c.globals), $.key), R.slot($, "value"));
      }
      R.remove($, "value");
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmain.func.php")), $, true, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/special.func.php")), $, true, true);
      $.mode = "command";
      $.cmd = "";
      if (R.bool((R.bool((R.bool(R.eq($.request_mode, "itemmain", true)) || R.bool(c.f.in_array($.command, R.list(["itemget", "itemadd", "itemmerge", "itemmove", "itemmix", "elementmix"]), true)))) || R.bool(c.f.preg_match("/^(drop|swap|split_itm)/", $.command))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        if (R.bool(R.eq($.command, "itemget", true))) {
          c.f.itemget(R.slot($, "p"));
          return null;
        }
        if (R.bool(R.eq($.command, "itemadd", true))) {
          c.f.itemadd(R.slot($, "p"));
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "drop"), 0, true))) {
          c.f.itemdrop(c.f.substr($.command, 4), R.slot($, "p"));
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "swap"), 0, true))) {
          c.f.itemdrop(c.f.substr($.command, 4), R.slot($, "p"));
          c.f.itemadd(R.slot($, "p"));
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "split_itm"), 0, true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/elementmix.func.php")), $, true, true);
          c.f.split_item_to_elements(c.f.substr($.command, 9));
          return null;
        }
        if (R.bool(R.eq($.command, "itemmerge", true))) {
          $.m2 = R.copy((R.lookup($.post, "merge2", true) ?? ""));
          if (R.bool(R.eq($.m2, "n", true))) {
            c.f.itemadd(R.slot($, "p"));
            return null;
          }
          $.from = R.copy(c.f.flash_native_int($.post, "merge1", 0, 6));
          $.to = R.copy(c.f.flash_native_int($.post, "merge2", 1, 6));
          if (R.bool(!R.eq(c.f.get_itmpara(R.at($.p, (R.str("itmpara") + R.str($.from)))), c.f.get_itmpara(R.at($.p, (R.str("itmpara") + R.str($.to))))))) {
            throw c.create("RuntimeException", ["⟪010054⟫"]);
          }
          c.f.itemmerge($.from, $.to);
          if (R.bool((R.cmp($.from, 0) > 0))) {
            $.flash_cmd_template = "itemmerge";
          }
          return null;
        }
        if (R.bool(R.eq($.command, "itemmove", true))) {
          $.from = R.copy(c.f.flash_native_int($.post, "from", 1, 6));
          $.to = R.copy(c.f.flash_native_int($.post, "to", 1, 6));
          c.f.itemmove($.from, $.to);
          $.flash_cmd_template = "itemmerge";
          return null;
        }
        if (R.bool(R.eq($.command, "itemmix", true))) {
          c.f.flash_require_free_hands($.p);
          $.select = R.copy((R.bool((R.lookup($.post, "itemselect") != null)) ? c.f.flash_native_int($.post, "itemselect", 0, 999) : (-R.num(1))));
          if (R.bool(R.eq($.select, 999, true))) {
            return null;
          }
          $.list = R.record();
          if (R.bool((R.lookup($.post, "mixmask") != null))) {
            $.mask = R.copy(c.f.flash_native_int($.post, "mixmask", 0, 63));
            _loop3: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              if (R.bool(R.arithmetic($.mask, "&", R.arithmetic(1, "<<", (R.num($.i) - R.num(1)))))) {
                R.child(R.slot($, "list")).value = R.copy($.i);
              }
            }
          } else {
            _loop4: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              if (R.bool((R.bool((R.lookup($.post, (R.str("mitm") + R.str($.i))) != null)) && R.bool(R.eq(c.f.flash_native_int($.post, (R.str("mitm") + R.str($.i)), 0, 6), $.i, true))))) {
                R.child(R.slot($, "list")).value = R.copy($.i);
              }
            }
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itemmix.func.php")), $, true, true);
          if (R.bool((R.cmp($.select, 0) >= 0))) {
            $.results = R.copy(c.f.itemmix_get_result($.list, R.slot($, "p")));
            if (R.bool(!R.bool((R.lookup($.results, $.select) != null)))) {
              throw c.create("RuntimeException", ["⟪010055⟫"]);
            }
          }
          c.f.itemmix_rev($.list, (R.bool((R.cmp($.select, 0) >= 0)) ? $.select : null), R.slot($, "p"));
          c.f.flash_stamp_route_keys(R.slot($, "p"));
          if (R.bool((R.bool(!R.bool(R.lookup($.p, "itms0"))) && R.bool(!R.bool($.cmd))))) {
            $.flash_cmd_template = "itemmix";
          }
          return null;
        }
        if (R.bool(R.eq($.command, "elementmix", true))) {
          c.f.flash_require_free_hands($.p);
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/elementmix.func.php")), $, true, true);
          $.emax = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.post, "change_emax")))) ? c.f.flash_native_int($.post, "emixitmemax", 1, 100, "100") : 100));
          $.emr = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.post, "change_emr")))) ? c.f.flash_native_int($.post, "emixitmer", 1, 100, "55") : 55));
          c.f.elements_mix_prepare((R.lookup($.post, "emixlist", true) ?? R.record()), (R.lookup($.post, "emixnums", true) ?? R.record()), $.emax, $.emr);
          c.f.flash_stamp_route_keys(R.slot($, "p"));
          return null;
        }
        if (R.bool(R.eq($.command, "itemencase", true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itembag.func.php")), $, true, true);
          $.ilist = R.record();
          _loop5: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool(!R.bool(R.lookup($.post, (R.str("mitm") + R.str($.i))))))) {
              R.child(R.slot($, "ilist")).value = R.copy($.i);
            }
          }
          c.f.item_encase($.ilist);
          return null;
        }
        if (R.bool(R.eq($.command, "iteminfo", true))) {
          if (R.bool((R.bool((R.bool(R.eq(c.f.strpos(R.str(R.at($.p, "arbsk")), "^"), false, true)) || R.bool(!R.bool(R.at($.p, "arbs"))))) || R.bool(!R.bool(R.at($.p, "arbe")))))) {
            throw c.create("RuntimeException", ["⟪010056⟫"]);
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itembag.func.php")), $, true, true);
          c.f.item_info();
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "usebagitm"), 0, true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/itembag.func.php")), $, true, true);
          c.f.item_out(R.int(c.f.substr($.command, 10)));
          return null;
        }
        if (R.bool(!R.eq(c.f.strpos($.command, "changewep"), false, true))) {
          c.f.change_subwep(2, R.slot($, "p"));
          return null;
        }
      }
      if (R.bool(R.eq($.request_mode, "revcombat", true))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
        $.msg = R.copy((R.bool((R.bool((R.lookup($.post, "message") != null)) && R.bool(c.f.is_string(R.at($.post, "message"))))) ? c.f.substr(R.at($.post, "message"), 0, 60) : ""));
        const _loop6Source = $.post;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.pk = _loop6Key;
          $.pv = R.copy(_loop6Source[_loop6Key]);
          if (R.bool((R.bool(R.eq(c.f.strpos($.pk, "bskill"), 0, true)) && R.bool(c.f.is_scalar($.pv))))) {
            R.child(R.temp(c.globals), $.pk).value = R.copy($.pv);
          }
        }
        if (R.bool((R.bool(!R.eq($.command, "back", true)) && R.bool(!R.eq($.command, "changewep", true))))) {
          if (R.bool((R.cmp(R.at($.p, "sp"), 15) < 0))) {
            throw c.create("RuntimeException", ["⟪010057⟫"]);
          }
        }
        c.f["revbattle\\revbattle_prepare"]($.command, $.msg, $.p);
        if (R.bool(c.f.flash_ready($.p))) {
          if (R.bool((R.bool((R.cmp(R.at(R.at(R.at($.p, "clbpara"), "flash"), "snare"), 0) > 0)) && R.bool(!R.eq($.command, "changewep", true))))) {
            R.increment(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "snare"), -1, true);
          }
          c.f.flash_after_action(R.slot($, "p"), "battle");
        }
        return null;
      }
      if (R.bool(R.eq($.request_mode, "corpse", true))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        if (R.bool((R.bool(R.eq($.command, "fireseed_recruit", true)) && R.bool(R.eq(R.int(R.at($.p, "club")), 22, true))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/club22.func.php")), $, true, true);
          $.npc = R.copy(c.f.fetch_playerdata_by_pid(R.int(R.at($.p, "bid"))));
          if (R.bool((R.bool($.npc) && R.bool((R.cmp(R.at($.npc, "hp"), 0) <= 0))))) {
            c.f.fireseedrecruit($.npc);
          }
          R.child(R.slot($, "p"), "action").value = "";
          R.child(R.slot($, "p"), "bid").value = 0;
          return null;
        }
        c.f.getcorpse($.command, R.slot($, "p"));
        c.f.flash_stamp_route_keys(R.slot($, "p"));
        return null;
      }
      if (R.bool((R.bool(R.eq($.request_mode, "item", true)) && R.bool(c.f.preg_match("/^itm([0-6])$/D", $.command, R.slot($, "m")))))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/item2.func.php")), $, true, true);
        const _loop7Source = $.post;
        _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
          c.tick();
          $.pk = _loop7Key;
          $.pv = R.copy(_loop7Source[_loop7Key]);
          if (R.bool((R.bool(c.f.is_scalar($.pv)) && R.bool(!R.bool(c.f.in_array($.pk, R.list(["flash_csrf", "flash_rev"]), true)))))) {
            R.child(R.temp(c.globals), $.pk).value = R.copy($.pv);
          }
        }
        c.f.use_func_item((R.lookup($.post, "usemode", true) ?? ""), R.at($.m, 1));
        return null;
      }
      if (R.bool(R.eq(c.f.strpos($.command, "memory"), 0, true))) {
        $.smn = R.int(c.f.substr($.command, 6));
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "smeo", true), $.smn))))) {
          $.iid = R.copy(R.at(R.at(R.at(R.at($.p, "clbpara"), "smeo"), $.smn), 0));
          $.itp = R.copy(R.at(R.at(R.at(R.at($.p, "clbpara"), "smeo"), $.smn), 1));
          $.is_remote = (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "smeo", true), $.smn, true), 3)))) && R.bool(R.eq(R.at(R.at(R.at(R.at($.p, "clbpara"), "smeo"), $.smn), 3), "remote", true)));
          c.f.lost_searchmemory($.smn, R.slot($, "p"));
          if (R.bool(R.eq($.itp, "itm", true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/search.func.php")), $, true, true);
            c.f.focus_item(R.slot($, "p"), $.iid, $.is_remote);
          } else {
            R.child(R.slot($, "p"), "action").value = "focus";
            R.child(R.slot($, "p"), "bid").value = R.int($.iid);
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revbattle.func.php")), $, true, true);
            c.f["revbattle\\revbattle_prepare"]("focus", "", $.p);
          }
        }
        return null;
      }
      if (R.bool(R.eq($.command, "itemmain", true))) {
        $.panel = R.str((R.lookup($.post, "itemcmd", true) ?? ""));
        if (R.bool(!R.bool(c.f.in_array($.panel, R.list(["itemmerge", "itemmix", "elementmix", "itemdrop", "itemencase", "itemout"]), true)))) {
          throw c.create("RuntimeException", ["⟪010058⟫"]);
        }
        if (R.bool((R.bool(R.eq($.panel, "elementmix", true)) && R.bool(!R.eq(R.int(R.at($.p, "club")), 20, true))))) {
          throw c.create("RuntimeException", ["⟪010059⟫"]);
        }
        if (R.bool((R.bool(R.eq($.panel, "itemmix", true)) && R.bool(R.eq(R.int(R.at($.p, "club")), 20, true))))) {
          $.panel = "elementmix";
        }
        if (R.bool(R.eq($.panel, "elementmix", true))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/elementmix.calc.php")), $, true, true);
          R.child(R.temp(c.globals), "emax").value = R.copy(c.f.emix_calc_maxenum());
        }
        $.flash_cmd_template = R.copy($.panel);
        if (R.bool((R.bool((R.bool((R.bool(R.eq($.panel, "itemmix", true)) && R.bool((R.lookup($.post, "itemindex") != null)))) && R.bool(c.f.is_string(R.at($.post, "itemindex"))))) && R.bool((R.cmp(c.f.strlen(R.at($.post, "itemindex")), 240) <= 0))))) {
          R.child(R.temp(c.globals), "itemindex").value = R.copy(c.f.flash_html(R.at($.post, "itemindex")));
          R.child(R.temp(c.globals), "opendialog").value = "itemmix_tips";
        }
        return null;
      }
      if (R.bool(R.eq($.command, "song", true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/song.inc.php")), $, true, true);
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        if (R.bool((R.bool((R.lookup($.post, "songkind") != null)) && R.bool(c.f.is_string(R.at($.post, "songkind")))))) {
          c.f.sing(R.at($.post, "songkind"));
        } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.p, "clbpara", true), "songbook"))))) {
          R.child(R.temp(c.globals), "songlist").value = R.copy(c.f.song_list($.p));
          $.flash_cmd_template = "songlist";
        } else {
          $.sname = R.copy(c.f.preg_replace("/^【(.*)】$/u", "$1", R.str(R.at($.p, "art"))));
          c.f.sing($.sname);
        }
        return null;
      }
      if (R.bool(R.eq($.command, "special", true))) {
        $.special = R.str((R.lookup($.post, "sp_cmd", true) ?? ""));
        if (R.bool(R.eq($.special, "sp_shop", true))) {
          $.command = "shop";
        } else if (R.bool(R.eq($.special, "sp_weapon", true))) {
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
          c.f.weaponswap();
          return null;
        } else if (R.bool(R.eq($.special, "sp_adtsk", true))) {
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
          c.f.adtsk();
          return null;
        } else if (R.bool((R.bool(R.eq($.special, "sp_depot", true)) && R.bool(c.f.in_array(R.int(R.at($.p, "pls")), R.at(c.globals, "depots")))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/depot.func.php")), $, true, true);
          R.child(R.temp(c.globals), "saveitem_list").value = R.copy(c.f.depot_getlist(R.at($.p, "name"), R.at($.p, "type")));
          $.flash_cmd_template = "sp_depot";
          return null;
        } else {
          throw c.create("RuntimeException", ["⟪010060⟫"]);
        }
      }
      if (R.bool((R.bool(R.eq($.request_mode, "depot", true)) && R.bool(c.f.in_array(R.int(R.at($.p, "pls")), R.at(c.globals, "depots")))))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/depot.func.php")), $, true, true);
        R.child(R.temp(c.globals), "saveitem_list").value = R.copy(c.f.depot_getlist(R.at($.p, "name"), R.at($.p, "type")));
        if (R.bool((R.bool(R.eq($.command, "sp_depot_save", true)) || R.bool(R.eq($.command, "sp_depot_load", true))))) {
          $.flash_cmd_template = R.copy($.command);
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "saveitem_"), 0, true))) {
          c.f.depot_save(R.int(c.f.substr($.command, 9)));
          return null;
        }
        if (R.bool(R.eq(c.f.strpos($.command, "loaditem_"), 0, true))) {
          c.f.depot_load(R.int(c.f.substr($.command, 9)));
          return null;
        }
        $.flash_cmd_template = "sp_depot";
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.command, "shop", true)) || R.bool(c.f.preg_match("/^shop([0-9]{1,2})$/D", $.command, R.slot($, "match"))))) || R.bool((R.bool(R.eq($.request_mode, "shop", true)) && R.bool(c.f.ctype_digit($.command))))))) {
        if (R.bool((R.bool(!R.bool(c.f.in_array(R.int(R.at($.p, "pls")), R.at(c.globals, "shops")))) && R.bool(c.f.check_skill_unlock("c11_ebuy", $.p))))) {
          throw c.create("RuntimeException", ["⟪010061⟫"]);
        }
        if (R.bool(R.eq($.command, "shop", true))) {
          $.flash_cmd_template = "sp_shop";
          return null;
        }
        $.old_areanum = R.copy($.areanum);
        $.areanum = (R.num(c.f.flash_tier($.p)) * R.num(c.f.max(1, R.int($.areaadd))));
        try {
          if (R.bool(!R.bool(!R.bool($.match)))) {
            $.shop = R.int(R.at($.match, 1));
            if (R.bool((R.bool((R.cmp($.shop, 1) < 0)) || R.bool((R.cmp($.shop, 20) > 0))))) {
              throw c.create("RuntimeException", ["⟪010062⟫"]);
            }
            c.f.shoplist($.shop);
            $.flash_cmd_template = "shop";
            $.flash_cmd_vars = R.dict(["shop", R.copy($.shop)]);
            return null;
          }
          c.f.flash_require_free_hands($.p);
          $.sid = R.copy(c.f.flash_native_int($.post, "command", 1, 2147483647));
          $.shop = R.copy(c.f.flash_native_int($.post, "shoptype", 1, 20));
          $.amount = R.copy(c.f.flash_native_int($.post, "buynum", 1, 1000, "1"));
          $.item = R.copy($.db.fetch_array($.db.query(("SELECT * FROM " + R.str($.tablepre) + "shopitem WHERE sid = '" + R.str($.sid) + "'"))));
          if (R.bool((R.bool((R.bool(!R.bool($.item)) || R.bool(!R.eq(R.int(R.at($.item, "kind")), $.shop, true)))) || R.bool((R.cmp(R.at($.item, "price"), 0) <= 0))))) {
            throw c.create("RuntimeException", ["⟪010063⟫"]);
          }
          if (R.bool(R.eq(R.at($.item, "item"), "⟦i02049⟧", true))) {
            throw c.create("RuntimeException", ["⟪010064⟫"]);
          }
          R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
          c.f.itembuy($.sid, $.shop, $.amount, R.slot($, "p"));
          if (R.bool(!R.bool(R.lookup($.p, "itms0")))) {
            c.f.shoplist($.shop);
            $.flash_cmd_template = "shop";
            $.flash_cmd_vars = R.dict(["shop", R.copy($.shop)]);
          }
        } finally {
          $.areanum = R.copy($.old_areanum);
        }
        return null;
      }
      if (R.bool(c.f.preg_match("/^clubsel([0-9]{1,2})$/D", $.command, R.slot($, "match")))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
        $.ret = R.copy(c.f.selectclub(R.int(R.at($.match, 1))));
        if (R.bool(R.eq($.ret, 0, true))) {
          c.f.flash_say("⟪010065⟫");
        } else if (R.bool(R.eq($.ret, 1, true))) {
          throw c.create("RuntimeException", ["⟪010066⟫"]);
        } else {
          throw c.create("RuntimeException", ["⟪010067⟫"]);
        }
        return null;
      }
      if (R.bool((R.bool(c.f.preg_match("/^pose([0-9])$/D", $.command, R.slot($, "match"))) && R.bool(c.f.in_array(R.int(R.at($.match, 1)), c.f.array_merge(R.list([0]), R.at(c.globals, "apose"))))))) {
        R.child(R.slot($, "p"), "pose").value = R.int(R.at($.match, 1));
        c.f.flash_say((R.str((R.str("⟪010068⟫") + R.str(R.at(R.at(c.globals, "poseinfo"), R.at($.p, "pose"))))) + R.str("。")));
        return null;
      }
      if (R.bool((R.bool(c.f.preg_match("/^tac([0-9])$/D", $.command, R.slot($, "match"))) && R.bool(c.f.in_array(R.int(R.at($.match, 1)), c.f.array_merge(R.list([0]), R.at(c.globals, "atac"))))))) {
        R.child(R.slot($, "p"), "tactic").value = R.int(R.at($.match, 1));
        c.f.flash_say((R.str((R.str("⟪010069⟫") + R.str(R.at(R.at(c.globals, "tacinfo"), R.at($.p, "tactic"))))) + R.str("。")));
        return null;
      }
      if (R.bool(c.f.preg_match("/^inf([hbafpuiewA])$/D", $.command, R.slot($, "match")))) {
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        c.f.chginf(R.at($.match, 1));
        return null;
      }
      if (R.bool(c.f.preg_match("/^hor([0-9])$/D", $.command, R.slot($, "match")))) {
        if (R.bool(!R.bool((R.lookup(R.lookup(c.globals, "horizoninfo", true), R.int(R.at($.match, 1))) != null)))) {
          throw c.create("RuntimeException", ["⟪010070⟫"]);
        }
        R.child(R.slot($, "p"), "horizon").value = R.int(R.at($.match, 1));
        c.f.lost_searchmemory("all", R.slot($, "p"));
        c.f.flash_say((R.str((R.str("⟪000140⟫") + R.str(R.at(R.at(c.globals, "horizoninfo"), R.at($.p, "horizon"))))) + R.str("。")));
        return null;
      }
      if (R.bool(c.f.preg_match("/^(upgskill|swtskill|actskill)_([a-z0-9_]+)$/D", $.command, R.slot($, "match")))) {
        $.skill = R.copy(R.at($.match, 2));
        $.spec = R.copy((R.lookup(R.lookup(c.globals, "cskills", true), $.skill, true) ?? null));
        if (R.bool((R.bool(!R.bool($.spec)) || R.bool(!R.bool(c.f.in_array($.skill, R.at(R.at($.p, "clbpara"), "skill"), true)))))) {
          throw c.create("RuntimeException", ["⟪010071⟫"]);
        }
        R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "idle_at").value = R.copy(R.at(c.globals, "now"));
        if (R.bool(R.eq(R.at($.match, 1), "upgskill", true))) {
          $.nums = R.copy((R.bool((R.lookup($.spec, "num_input") != null)) ? c.f.flash_native_int($.post, (R.str($.command) + R.str("_nums")), 1, 1000, "1") : 1));
          c.f.upgclbskills($.skill, $.nums);
        } else if (R.bool(R.eq(R.at($.match, 1), "swtskill", true))) {
          $.choice = R.copy((R.lookup($.post, (R.str($.skill) + R.str("upgpara")), true) ?? null));
          if (R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.choice))) || R.bool(!R.bool((R.lookup($.spec, "choice") != null))))) || R.bool(!R.bool(c.f.in_array($.choice, R.at($.spec, "choice"))))))) {
            throw c.create("RuntimeException", ["⟪010072⟫"]);
          }
          c.f.switchclbskills($.skill, $.choice, R.slot($, "p"));
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/revclubskills_extra.func.php")), $, true, true);
          if (R.bool((R.bool(R.eq($.skill, "c4_roar", true)) || R.bool(R.eq($.skill, "c4_sniper", true))))) {
            c.f.skill_c4_unlock($.skill);
          } else if (R.bool((R.bool(R.eq($.skill, "c24_reforge", true)) || R.bool(R.eq($.skill, "c24_allin", true))))) {
            c.f.club24_skill($.skill, R.slot($, "p"), (R.lookup($.post, "c24_reforge_target", true) ?? ""));
          }
        }
        R.child(R.temp(c.globals), "opendialog").value = "skillpage";
        return null;
      }
      if (R.bool(c.f.preg_match("/^rest[123]?$/D", $.command))) {
        throw c.create("RuntimeException", ["⟪010073⟫"]);
      }
      throw c.create("RuntimeException", ["⟪010074⟫"]);
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
