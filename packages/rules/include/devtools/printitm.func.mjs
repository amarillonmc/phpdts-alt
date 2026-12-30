// BUFFALO · include/devtools/printitm.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("print_itm_namelist", function rule_print_itm_namelist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      R.alias(R.slot($, "exit"), R.slot(c.globals, "exit"));
      $.in_file = R.copy(c.f.config("itmlist", $.gamecfg));
      if (R.bool(!R.bool(c.f.file_exists($.in_file)))) {
        $.iarr = R.record();
        $.file = R.copy(c.f.config("mapitem", $.gamecfg));
        $.itemlist = R.copy(c.f.openfile($.file));
        $.in = R.copy(c.f.sizeof($.itemlist));
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, $.in) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.itemlist, $.i)))) && R.bool(!R.eq(c.f.strpos(R.at($.itemlist, $.i), ","), false, true))))) {
            ((_items2) => {
              $.iarea = R.copy(R.at(_items2, 0));
              $.imap = R.copy(R.at(_items2, 1));
              $.inum = R.copy(R.at(_items2, 2));
              $.iname = R.copy(R.at(_items2, 3));
              return _items2;
            })(R.copy(c.f.explode(",", R.at($.itemlist, $.i))));
            if (R.bool(!R.bool(c.f.in_array($.iname, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.iname);
            }
          }
        }
        $.file = R.copy(c.f.config("shopitem", $.gamecfg));
        $.shoplist = R.copy(c.f.openfile($.file));
        const _loop3Source = $.shoplist;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.lst = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items4) => {
              $.kind = R.copy(R.at(_items4, 0));
              $.num = R.copy(R.at(_items4, 1));
              $.price = R.copy(R.at(_items4, 2));
              $.area = R.copy(R.at(_items4, 3));
              $.item = R.copy(R.at(_items4, 4));
              return _items4;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        c.include(c.f.config("mixitem", $.gamecfg), $, true, false);
        const _loop5Source = $.mixinfo;
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.lst = R.copy(_loop5Source[_loop5Key]);
          if (R.bool(!R.bool(c.f.in_array(R.at(R.at($.lst, "result"), 0), $.iarr)))) {
            R.child(R.slot($, "iarr")).value = R.copy(R.at(R.at($.lst, "result"), 0));
          }
        }
        $.file = R.copy(c.f.config("synitem", $.gamecfg));
        $.synlist = R.copy(c.f.openfile($.file));
        const _loop6Source = $.synlist;
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.lst = R.copy(_loop6Source[_loop6Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items7) => {
              $.item = R.copy(R.at(_items7, 0));
              return _items7;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("overlay", $.gamecfg));
        $.ovllist = R.copy(c.f.openfile($.file));
        const _loop8Source = $.ovllist;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.lst = R.copy(_loop8Source[_loop8Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items9) => {
              $.item = R.copy(R.at(_items9, 0));
              return _items9;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("present", $.gamecfg));
        $.prslist = R.copy(c.f.openfile($.file));
        const _loop10Source = $.prslist;
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.lst = R.copy(_loop10Source[_loop10Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items11) => {
              $.item = R.copy(R.at(_items11, 0));
              return _items11;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("box", $.gamecfg));
        $.boxlist = R.copy(c.f.openfile($.file));
        const _loop12Source = $.boxlist;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.lst = R.copy(_loop12Source[_loop12Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items13) => {
              $.item = R.copy(R.at(_items13, 0));
              return _items13;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("fy", $.gamecfg));
        $.list = R.copy(c.f.openfile($.file));
        const _loop14Source = $.list;
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.lst = R.copy(_loop14Source[_loop14Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items15) => {
              $.item = R.copy(R.at(_items15, 0));
              return _items15;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("stitem", $.gamecfg));
        $.list = R.copy(c.f.openfile($.file));
        const _loop16Source = $.list;
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.lst = R.copy(_loop16Source[_loop16Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items17) => {
              $.item = R.copy(R.at(_items17, 0));
              return _items17;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("stwep", $.gamecfg));
        $.blist = R.copy(c.f.openfile($.file));
        const _loop18Source = $.list;
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.lst = R.copy(_loop18Source[_loop18Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items19) => {
              $.item = R.copy(R.at(_items19, 0));
              return _items19;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool(!R.bool(c.f.in_array($.item, $.iarr)))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
          }
        }
        $.file = R.copy(c.f.config("wepchange", $.gamecfg));
        $.boxlist = R.copy(c.f.openfile($.file));
        const _loop20Source = $.boxlist;
        _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
          c.tick();
          $.lst = R.copy(_loop20Source[_loop20Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($.lst))) && R.bool(!R.eq(c.f.strpos($.lst, ","), false, true))))) {
            ((_items21) => {
              $.item = R.copy(R.at(_items21, 0));
              $.item2 = R.copy(R.at(_items21, 1));
              return _items21;
            })(R.copy(c.f.explode(",", $.lst)));
            if (R.bool((R.bool(!R.bool(c.f.in_array($.item, $.iarr))) && R.bool(($.item != null))))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item);
            }
            if (R.bool((R.bool(!R.bool(c.f.in_array($.item2, $.iarr))) && R.bool(($.item2 != null))))) {
              R.child(R.slot($, "iarr")).value = R.copy($.item2);
            }
          }
        }
        const _loop22Source = R.list(["00", "O1", "WC", "WD", "WF", "WG", "WK", "WP", ""]);
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.rnm = R.copy(_loop22Source[_loop22Key]);
          if (R.bool(c.f.file_exists(c.f.config((R.str("random") + R.str($.rnm)), $.gamecfg)))) {
            c.include(c.f.config((R.str("random") + R.str($.rnm)), $.gamecfg), $, true, false);
            const _loop23Source = R.list(["itmlow", "itmmedium", "itmhigh", "antimeta"]);
            _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
              c.tick();
              $.rlvl = R.copy(_loop23Source[_loop23Key]);
              $.item = R.copy(c.f.explode("\r\n", $[R.str($.rlvl)]));
              const _loop24Source = $.item;
              _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
                c.tick();
                $.oi = R.copy(_loop24Source[_loop24Key]);
                ((_items25) => {
                  $.in = R.copy(R.at(_items25, 0));
                  return _items25;
                })(R.copy(c.f.explode(",", $.oi)));
                if (R.bool(!R.bool(c.f.in_array($.in, $.iarr)))) {
                  R.child(R.slot($, "iarr")).value = R.copy($.in);
                }
              }
            }
          }
        }
        c.include(c.f.config("npc", $.gamecfg), $, true, false);
        c.include(c.f.config("addnpc", $.gamecfg), $, true, false);
        c.include(c.f.config("evonpc", $.gamecfg), $, true, false);
        $.nownpclist = R.copy($.npcinfo);
        const _loop26Source = $.enpcinfo;
        _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
          c.tick();
          $.ekey = _loop26Key;
          $.enpcs = R.copy(_loop26Source[_loop26Key]);
          const _loop27Source = $.enpcs;
          _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
            c.tick();
            $.sname = _loop27Key;
            $.enpc = R.copy(_loop27Source[_loop27Key]);
            R.child(R.child(R.child(R.slot($, "nownpclist"), $.ekey), "sub"), $.sname).value = R.copy($.enpc);
          }
        }
        const _loop28Source = $.anpcinfo;
        _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
          c.tick();
          $.akey = _loop28Key;
          $.anpcs = R.copy(_loop28Source[_loop28Key]);
          const _loop29Source = R.at($.anpcs, "sub");
          _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
            c.tick();
            $.aid = _loop29Key;
            $.anpc = R.copy(_loop29Source[_loop29Key]);
            R.child(R.child(R.child(R.slot($, "nownpclist"), $.akey), "sub"), (R.str("a") + R.str($.aid))).value = R.copy($.anpc);
          }
        }
        const _loop30Source = $.nownpclist;
        _loop30: for (const _loop30Key of R.keys(_loop30Source)) {
          c.tick();
          $.npcs = R.copy(_loop30Source[_loop30Key]);
          const _loop31Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
          _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
            c.tick();
            $.nipval = R.copy(_loop31Source[_loop31Key]);
            if (R.bool((R.bool((R.lookup($.npcs, $.nipval) != null)) && R.bool(!R.bool(c.f.in_array(R.at($.npcs, $.nipval), $.iarr)))))) {
              R.child(R.slot($, "iarr")).value = R.copy(R.at($.npcs, $.nipval));
            }
            if (R.bool(!R.bool(!R.bool(R.lookup($.npcs, "sub"))))) {
              const _loop32Source = R.at($.npcs, "sub");
              _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
                c.tick();
                $.npc = R.copy(_loop32Source[_loop32Key]);
                if (R.bool((R.bool((R.lookup($.npc, $.nipval) != null)) && R.bool(!R.bool(c.f.in_array(R.at($.npc, $.nipval), $.iarr)))))) {
                  R.child(R.slot($, "iarr")).value = R.copy(R.at($.npc, $.nipval));
                }
              }
            }
          }
        }
        R.alias(R.slot($, "title_valid"), R.slot(c.globals, "title_valid"));
        const _loop33Source = $.title_valid;
        _loop33: for (const _loop33Key of R.keys(_loop33Source)) {
          c.tick();
          $.tv = _loop33Key;
          $.tvarr = R.copy(_loop33Source[_loop33Key]);
          const _loop34Source = $.tvarr;
          _loop34: for (const _loop34Key of R.keys(_loop34Source)) {
            c.tick();
            $.tvkey = _loop34Key;
            $.tvitm = R.copy(_loop34Source[_loop34Key]);
            if (R.bool((R.bool(c.f.in_array($.tvkey, R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]))) && R.bool(!R.bool(c.f.in_array($.tvitm, $.iarr)))))) {
              R.child(R.slot($, "iarr")).value = R.copy($.tvitm);
            }
          }
        }
        $.sp_arr = R.list(["⟦i02678⟧", "⟦i00947⟧", "⟦i01930⟧", "⟦i02921⟧"]);
        const _loop35Source = $.sp_arr;
        _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
          c.tick();
          $.spi = R.copy(_loop35Source[_loop35Key]);
          if (R.bool(!R.bool(c.f.in_array($.spi, $.iarr)))) {
            R.child(R.slot($, "iarr")).value = R.copy($.spi);
          }
        }
        $.cont = "";
        $.cont = R.copy(c.f.str_replace("?>", "", c.f.str_replace("<?", "<?php", $.checkstr)));
        R.modify(R.slot($, "cont"), ".", (R.str((R.str("$item_namelist = ") + R.str(c.f.var_export($.iarr, 1)))) + R.str(";\r\n?>")));
        c.f.writeover($.in_file, $.cont);
        c.f.chmod($.in_file, 511);
        c.emit((R.str("⟪018593⟫<br>") + R.str($.exit)));
      } else {
        c.emit((R.str(("⟪018594⟫" + R.str($.in_file) + "⟪018595⟫<br>")) + R.str($.exit)));
      }
      return null;
    } finally { R.release($); }
  });

  return 1;
}
