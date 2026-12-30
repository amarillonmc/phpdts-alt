// BUFFALO · include/game/item.test.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_test", function rule_item_test(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "pid"), R.slot(c.globals, "pid"));
      R.alias(R.slot($, "event_bgm"), R.slot(c.globals, "event_bgm"));
      R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itm, "⟦i02967⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
        $.pa = R.copy(c.f.fetch_playerdata_by_pid(1));
        $.pd = R.copy(c.f.fetch_playerdata_by_pid(2));
        c.f["revcombat\\rev_combat_prepare"](R.slot($, "pa"), R.slot($, "pd"), 1);
      } else if (R.bool(R.eq($.itm, "⟦i01327⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/quest.func.php")), $, true, false);
        if (R.bool(!R.bool(c.f.quest_debug_offer(R.slot($, "data"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022037⟫</span><br>");
          $.mode = "command";
        }
      } else if (R.bool(R.eq($.itm, "⟦i02968⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
        $.pa = R.copy(c.f.fetch_playerdata_by_pid($.pid));
        $.pd = R.copy(c.f.fetch_playerdata_by_pid($.itme));
        c.f["revcombat\\rev_combat_prepare"](R.slot($, "pa"), R.slot($, "pd"), 1);
      } else if (R.bool(R.eq($.itm, "⟦i02969⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
        $.pa = R.copy(c.f.fetch_playerdata_by_pid($.itme));
        $.pd = R.copy(c.f.fetch_playerdata_by_pid($.pid));
        c.f["revcombat\\rev_combat_prepare"](R.slot($, "pa"), R.slot($, "pd"), 1);
      } else if (R.bool(R.eq($.itm, "⟦i02970⟧"))) {
        R.child(R.slot($, "clbpara"), "dialogue").value = "testingDialog";
        R.child(R.slot($, "clbpara"), "noskip_dialogue").value = 0;
      } else if (R.bool(R.eq($.itm, "⟦i02971⟧"))) {
        R.modify(R.slot($, "log"), ".", ("【DEBUG⟪022038⟫" + R.str(R.at(R.at($.event_bgm, "test"), 0)) + "⟪025704⟫<br>⟪022039⟫<br>"));
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "test"));
      } else if (R.bool(R.eq($.itm, "⟦i02972⟧"))) {
        R.modify(R.slot($, "log"), ".", "【DEBUG⟪022040⟫<br>");
        R.remove($.clbpara, "event_bgmbook");
      } else if (R.bool(R.eq($.itm, "⟦i02973⟧"))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/achievement.func.php")), $, true, false);
        c.f.reset_achievement_rev($.itmsk, $.name);
      } else if (R.bool(R.eq($.itm, "⟦i02974⟧"))) {
        R.modify(R.slot($, "log"), ".", "【DEBUG⟪022041⟫<br>");
        const _loop1Source = $.elements_info;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.e_key = _loop1Key;
          $.e_info = R.copy(_loop1Source[_loop1Key]);
          R.modify(R.slot($, R.str((R.str("element") + R.str($.e_key)))), "+", 100000);
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪022042⟫") + R.str(R.at($.elements_info, $.e_key)))) + R.str("⟪025704⟫<br>")));
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
        c.f.emix_spawn_info();
      } else if (R.bool(R.eq($.itm, "⟦i02975⟧"))) {
        if (R.bool($.club)) {
          R.modify(R.slot($, "log"), ".", "⟪022043⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", ("⟪021507⟫<span class='yellow'>" + R.str($.itm) + "</span>⟪021508⟫<br>\n            ⟪022044⟫<br>\n            ⟪022045⟫<br>\n            ⟪022046⟫<br>\n            ⟪022047⟫<br>\n            ⟪022048⟫<br>\n            <br>\n            ⟪022049⟫<br>\n            <br>\n            ⟪022050⟫<br>\n            ⟪022051⟫\n            ⟪022052⟫<br>\n            ⟪022053⟫<br>\n            ⟪022054⟫<br>\n            <br>\n            ⟪022055⟫<br>\n            ⟪022056⟫<br>\n            ⟪022057⟫<br>"));
          R.modify(R.slot($, "log"), ".", ("<br>⟪007645⟫<span class='sparkle'>" + R.str($.sparkle) + "⟪011938⟫" + R.str($.sparkle) + "</span>⟪025704⟫<br>"));
          R.modify(R.slot($, "log"), ".", "⟪022058⟫<br><br>");
          c.f.changeclub(20, R.slot($, "data"));
          $.dice = R.copy(c.f.rand(0, 5));
          R.modify(R.slot($, R.str((R.str("element") + R.str($.dice)))), "+", R.add(200, $.dice));
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
          c.f.emix_spawn_info();
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i02976⟧"))) {
        if (R.bool($.club)) {
          R.modify(R.slot($, "log"), ".", "⟪022043⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", ("<br>⟪022059⟫<span class='sparkle'>" + R.str($.sparkle) + "⟪003271⟫" + R.str($.sparkle) + "</span>⟪025704⟫<br>"));
          c.f.changeclub(22, R.slot($, "data"));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      } else if (R.bool(R.eq($.itm, "⟦i01210⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022061⟫\"<br>\"⟪022062⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01211⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022063⟫\"<br>\"⟪022064⟫<br>⟪022065⟫\"<br>\"⟪022066⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01212⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022067⟫\"<br>\"⟪022068⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01213⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022069⟫\"<br>\"⟪022070⟫\"<br>\"⟪022071⟫\"<br>\"⟪022072⟫\"");
      } else if (R.bool(R.eq($.itm, "⟦i01214⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022073⟫\"<br>\"⟪022074⟫\"<br>\"⟪022075⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01215⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022076⟫\"<br>\"⟪022077⟫\"<br>\"⟪022078⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01216⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022079⟫\"<br>\"⟪022080⟫\"<br>\"⟪022081⟫ ⟪022082⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01217⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022084⟫SCP⟪022085⟫\"<br>\"⟪022086⟫\"<br>⟪022083⟫<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01218⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022087⟫\"<br>\"⟪022088⟫\"<br>\"⟪022089⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01219⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022090⟫\"<br>\"⟪022091⟫\"<br>\"⟪022092⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01220⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022093⟫\"<br>\"⟪022094⟫\"<br>\"⟪022095⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01221⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022096⟫\"<br>\"⟪022097⟫\"<br>\"⟪022095⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01222⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022098⟫\"<br>\"⟪022099⟫\"<br>\"⟪022095⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01223⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022100⟫\"<br>\"⟪022101⟫\"<br>\"⟪022095⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01224⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022102⟫O⟪025708⟫\"<br>\"⟪022103⟫O⟪022104⟫0⟪025708⟫\"<br>\"⟪022105⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01225⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022106⟫\"<br>\"⟪022107⟫21⟪022108⟫\"<br>\"⟪022078⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01226⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022109⟫\"<br>\"⟪022110⟫\"<br>\"⟪022111⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01227⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022112⟫\"<br>\"⟪026202⟫\"<br>\"⟪026203⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01228⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022117⟫\"<br>\"⟪022118⟫\"<br>\"⟪022078⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01229⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022119⟫\"<br>\"⟪022120⟫\"<br>\"⟪022078⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i01230⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022060⟫<br>\"⟪022121⟫\"<br>\"⟪022122⟫\"<br>\"⟪022078⟫\"<br>");
      } else if (R.bool(R.eq($.itm, "⟦i02977⟧"))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪022060⟫<br>\"⟪001792⟫RP⟪022123⟫") + R.str($.rp))) + R.str("⟪025703⟫\"<br>\"⟪022078⟫\"<br>")));
      } else if (R.bool(R.eq($.itm, "⟦i00403⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪022124⟫<br>");
        if (R.bool((R.cmp($.rp, 40) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022125⟫<br>");
        } else if (R.bool((R.cmp($.rp, 200) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022126⟫<br>");
        } else if (R.bool((R.cmp($.rp, 550) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022127⟫<br>");
        } else if (R.bool((R.cmp($.rp, 1200) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022128⟫<br>");
        } else if (R.bool((R.cmp($.rp, 5499) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022129⟫<br>");
        } else if (R.bool((R.cmp($.rp, 5500) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022131⟫<br>⟪022130⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022132⟫<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i01540⟧"))) {
        $.slv_dice = R.copy(c.f.rand(1, 20));
        if (R.bool((R.cmp($.slv_dice, 8) < 0))) {
          R.modify(R.slot($, "log"), ".", ("⟪022133⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪021570⟫"));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else if (R.bool((R.cmp($.slv_dice, 16) < 0))) {
          $.rp = (R.num($.rp) - R.num((R.num(10) * R.num($.slv_dice))));
          R.modify(R.slot($, "log"), ".", "⟪022134⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else if (R.bool((R.cmp($.slv_dice, 20) < 0))) {
          $.rp = 0;
          R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>⟪022136⟫<br>");
          $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 100))))))))));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022137⟫<br>⟪022135⟫<br>");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
          R.modify(R.slot($, "log"), ".", "⟪022138⟫<br>");
          c.f.death("salv", "", 0, $.itm);
        }
      } else if (R.bool(!R.eq(c.objects.position($.itm, "rpRestorer"), false, true))) {
        $.rp = 0;
        R.modify(R.slot($, "log"), ".", ("⟪021727⟫<span class=\"yellow\">" + R.str($.itm) + "</span>⟪022140⟫<br>"));
      } else if (R.bool(R.eq($.itm, "⟦i02978⟧"))) {
        if (R.bool((R.bool((R.lookup($.clbpara, "SetItmparaDebug") != null)) && R.bool(R.eq(R.at($.clbpara, "SetItmparaDebug"), true, true))))) {
          R.child(R.slot($, "clbpara"), "SetItmparaDebug").value = false;
          R.modify(R.slot($, "log"), ".", "⟪022142⟫ itmpara ⟪022143⟫<br>⟪022141⟫<br>");
        } else {
          R.child(R.slot($, "clbpara"), "SetItmparaDebug").value = true;
          R.modify(R.slot($, "log"), ".", "⟪022145⟫ itmpara ⟪022143⟫<br>⟪022144⟫<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i02979⟧"))) {
        R.child(R.slot($, "clbpara"), "dialogue").value = "choiceTestingDialog";
        R.child(R.slot($, "clbpara"), "noskip_dialogue").value = 1;
      } else if (R.bool(R.eq($.itm, "⟦i01539⟧"))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "apis"))))) {
          R.modify(R.slot($, "log"), ".", "⟪022146⟫<br>");
          if (R.bool((R.cmp(R.at($.gamevars, "api"), R.at($.gamevars, "apis")) < 0))) {
            R.increment(R.child(R.slot($, "gamevars"), "api"), 1, true);
            c.f.save_gameinfo();
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022147⟫</span><br>");
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022148⟫</span><br>");
          }
          R.increment(R.slot($, "itms"), -1, true);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022149⟫<br>");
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
