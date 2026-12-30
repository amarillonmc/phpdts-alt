// BUFFALO · include/game/item.special_effect.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_special_effect", function rule_item_special_effect(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itm, "⟦i00408⟧"))) {
        $.flag = false;
        R.modify(R.slot($, "log"), ".", "⟪021987⟫<br>⟪021986⟫<br>");
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, "itm_i"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, "itmk_i"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, "itme_i"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, "itms_i"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, "itmsk_i"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool(R.eq($.itm_i, "⟦i00407⟧"))) {
            $.flag = true;
          }
          $.itm_i = "";
          $.itmk_i = "";
          $.itme_i = 0;
          $.itms_i = 0;
          $.itmsk_i = "";
        }
        $.karma = R.add((R.num((R.num($.rp) * R.num($.killnum))) - R.num($.def)), $.att);
        $.f1 = false;
        $.tflag = R.copy((R.bool((R.bool((R.cmp($.ss, 600) >= 0)) && R.bool((R.cmp($.killnum, 15) <= 0)))) ? 1 : 0));
        $.hflag = R.copy((R.bool((R.cmp($.karma, 2000) <= 0)) ? 1 : 0));
        if (R.bool(R.eq($.club, 20))) {
          R.modify(R.slot($, "log"), ".", "⟪021988⟫<br>\n            ⟪021989⟫<br><br>");
          if (R.bool($.tflag)) {
            R.modify(R.slot($, "log"), ".", "⟪021990⟫<br>");
          }
          if (R.bool($.hflag)) {
            R.modify(R.slot($, "log"), ".", "⟪021991⟫<br>");
          }
          if (R.bool($.flag)) {
            R.modify(R.slot($, "log"), ".", "⟪021992⟫<br>");
          }
          R.modify(R.slot($, "log"), ".", ("<br>⟪021993⟫<span class='sparkle'>" + R.str($.sparkle) + "⟪011938⟫" + R.str($.sparkle) + "</span>⟪021994⟫<br><br>"));
          $.clbstatusa = 1;
          if (R.bool((R.bool((R.bool($.tflag) && R.bool($.hflag))) && R.bool(R.eq($.flag, true))))) {
            $.itm0 = "⟦i01714⟧";
            $.itmk0 = "Y";
            $.itme0 = 1;
            $.itms0 = 1;
            $.itmsk0 = "zv";
            $.f1 = true;
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.itemget(R.slot($, "data"));
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021995⟫<br>");
            $.itm0 = "⟦i02669⟧";
            $.itmk0 = "Y";
            $.itme0 = 1;
            $.itms0 = 1;
            $.f1 = false;
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.itemget(R.slot($, "data"));
          }
        } else {
          if (R.bool($.tflag)) {
            $.itm0 = "⟦i02604⟧";
            $.itmk0 = "Y";
            $.itme0 = 1;
            $.itms0 = 1;
            $.itmsk0 = "z";
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.itemget(R.slot($, "data"));
            $.f1 = true;
          }
          if (R.bool($.hflag)) {
            $.itm0 = "⟦i02605⟧";
            $.itmk0 = "Y";
            $.itme0 = 1;
            $.itms0 = 1;
            $.itmsk0 = "x";
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.itemget(R.slot($, "data"));
            $.f1 = true;
          }
          if (R.bool(R.eq($.flag, true))) {
            $.itm0 = "⟦i02606⟧";
            $.itmk0 = "Y";
            $.itme0 = 1;
            $.itms0 = 1;
            $.itmsk0 = "Z";
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
            c.f.itemget(R.slot($, "data"));
            $.f1 = true;
          }
        }
        if (R.bool(R.eq($.f1, false))) {
          $.itm0 = "⟦i02669⟧";
          $.itmk0 = "Y";
          $.itme0 = 1;
          $.itms0 = 1;
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.itemget(R.slot($, "data"));
        }
      } else if (R.bool(R.eq($.itm, "⟦i00532⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021997⟫<br>⟪021996⟫<br>");
        $.deathdice = R.copy(c.f.rand(0, 4096));
        $.spdice = 1;
        if (R.bool(R.eq($.art, "⟦i02202⟧"))) {
          $.spdice = R.copy(c.f.diceroll(1365));
        }
        if (R.bool((R.bool((R.bool((R.cmp($.deathdice, 4096) >= 0)) || R.bool(R.eq($.club, 15)))) || R.bool(R.eq($.spdice, 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪021629⟫<br>");
          $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 8010))))))))));
          $.att = R.copy(($.def = 13337));
          c.f.changeclub(15, R.slot($, "data"));
          c.f.addnews($.now, "suisidefail", $.name, $.nick);
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          R.modify(R.slot($, "log"), ".", "⟪021998⟫<br>");
          c.f.death("suiside", "", 0, $.itm);
        }
      } else if (R.bool(R.eq(c.objects.position($.itm, "solution294"), 0, true))) {
        if (R.bool(R.eq($.itm, "⟦i01936⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪022001⟫<br><span class=\"yellow\">⟪022000⟫</span><br>");
          if (R.bool((R.cmp($.mhp, 573) > 0))) {
            $.up = R.copy(c.f.rand(0, R.add($.mhp, $.msp)));
          } else {
            $.up = R.copy(c.f.rand(0, 573));
          }
          if (R.bool(R.eq($.club, 17))) {
            $.hpdown = R.copy(($.spdown = R.copy(c.f.round((R.num($.up) * R.num(1.5))))));
          } else if (R.bool(R.eq($.club, 12))) {
            $.hpdown = R.add($.up, 250);
            $.spdown = R.copy($.up);
          } else {
            $.hpdown = R.copy(($.spdown = R.copy($.up)));
          }
          R.modify(R.slot($, "wp"), "+", $.up);
          R.modify(R.slot($, "wk"), "+", $.up);
          R.modify(R.slot($, "wg"), "+", $.up);
          R.modify(R.slot($, "wc"), "+", $.up);
          R.modify(R.slot($, "wd"), "+", $.up);
          R.modify(R.slot($, "wf"), "+", $.up);
          R.modify(R.slot($, "rp"), "+", 500);
          $.mhp = (R.num($.mhp) - R.num($.hpdown));
          $.msp = (R.num($.msp) - R.num($.spdown));
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str((R.str((R.str("⟪022002⟫<span class=\"yellow\">") + R.str($.hpdown))) + R.str("</span>⟪022003⟫<span class=\"yellow\">"))) + R.str($.spdown))) + R.str("</span>⟪022004⟫<span class=\"yellow\">"))) + R.str($.up))) + R.str("</span>⟪010352⟫<br>")));
        } else if (R.bool(R.eq($.itm, "⟦i01937⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪022005⟫<br><span class=\"yellow\">⟪022000⟫</span><br>");
          if (R.bool((R.cmp($.msp, 573) > 0))) {
            $.up = R.copy(c.f.rand(0, (R.num($.msp) * R.num(1.5))));
          } else {
            $.up = R.copy(c.f.rand(0, 573));
          }
          $.mhp = R.add($.mhp, $.up);
          $.def = R.add($.def, $.up);
          $.down = R.copy((R.bool(R.eq($.club, 17)) ? c.f.round((R.num($.up) * R.num(1.5))) : $.up));
          R.modify(R.slot($, "rp"), "+", 200);
          $.msp = (R.num($.msp) - R.num($.down));
          $.att = (R.num($.att) - R.num($.down));
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪022006⟫<span class=\"yellow\">") + R.str($.down))) + R.str("</span>⟪022007⟫<span class=\"yellow\">"))) + R.str($.up))) + R.str("</span>⟪010352⟫<br>")));
        } else if (R.bool(R.eq($.itm, "⟦i01938⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪022008⟫<br><span class=\"yellow\">⟪022000⟫</span><br>");
          if (R.bool((R.cmp($.mhp, 573) > 0))) {
            $.up = R.copy(c.f.rand(0, (R.num($.msp) * R.num(1.5))));
          } else {
            $.up = R.copy(c.f.rand(0, 573));
          }
          $.msp = R.add($.msp, $.up);
          $.att = R.add($.att, $.up);
          $.down = R.copy((R.bool(R.eq($.club, 17)) ? c.f.round((R.num($.up) * R.num(1.5))) : $.up));
          R.modify(R.slot($, "rp"), "+", 200);
          $.mhp = (R.num($.mhp) - R.num($.down));
          $.def = (R.num($.def) - R.num($.down));
          R.modify(R.slot($, "log"), ".", (R.str((R.str((R.str((R.str("⟪022009⟫<span class=\"yellow\">") + R.str($.down))) + R.str("</span>⟪022010⟫<span class=\"yellow\">"))) + R.str($.up))) + R.str("</span>⟪010352⟫<br>")));
        } else if (R.bool(R.eq($.itm, "⟦i01939⟧"))) {
          R.modify(R.slot($, "log"), ".", "⟪021997⟫<br>⟪022011⟫<br>⟪022012⟫<br>");
          $.lvl = R.copy(($.exp = 0));
          $.att = R.copy(c.f.round((R.num($.att) * R.num(0.8))));
          $.def = R.copy(c.f.round((R.num($.def) * R.num(0.8))));
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022013⟫</span><br>");
        }
        if (R.bool((R.cmp($.att, 0) < 0))) {
          $.att = 0;
        }
        if (R.bool((R.cmp($.def, 0) < 0))) {
          $.def = 0;
        }
        if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
          $.hp = R.copy($.mhp);
        }
        if (R.bool((R.cmp($.sp, $.msp) > 0))) {
          $.sp = R.copy($.msp);
        }
        $.deathflag = false;
        if (R.bool((R.cmp($.mhp, 0) <= 0))) {
          $.hp = R.copy(($.mhp = 0));
          $.deathflag = true;
        }
        if (R.bool((R.cmp($.msp, 0) <= 0))) {
          $.sp = R.copy(($.msp = 0));
          $.deathflag = true;
        }
        if (R.bool($.deathflag)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022014⟫<br>⟪022015⟫<br></span>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          c.f.death("SCP", "", 0, $.itm);
        } else {
          c.f.changeclub(17, R.slot($, "data"));
          c.f.addnews($.now, "notworthit", $.name, $.nick);
        }
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.cmp($.itms, 0) <= 0))) {
          if (R.bool((R.cmp($.hp, 0) > 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.itm) + "⟪022016⟫</span><br>"));
          }
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool((R.bool(R.eq($.itm, "⟦i02172⟧")) || R.bool(R.eq($.itm, "⟦i02173⟧"))))) {
        $.rp_down = R.copy(c.f.rand(120, 240));
        $.rp = R.copy(c.f.max(0, (R.num($.rp) - R.num($.rp_down))));
        R.modify(R.slot($, "log"), ".", ("⟪022017⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪022018⟫<span class=\"lime\">" + R.str($.rp_down) + "</span>⟪001771⟫<br>"));
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($, "log"), ".", ("<span class=\"yellow\">" + R.str($.itm) + "⟪022016⟫</span><br>"));
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
