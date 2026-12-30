// BUFFALO · include/game/item.club_card.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_club_card", function rule_item_club_card(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "sparkle"), R.slot(c.globals, "sparkle"));
      R.alias(R.slot($, "event_bgm"), R.slot(c.globals, "event_bgm"));
      R.alias(R.slot($, "c24_confirm"), R.slot(c.globals, "c24_confirm"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itmk, "ZB"))) {
        if (R.bool(R.eq($.itme, 25))) {
          R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
          if (R.bool((R.bool((R.bool((R.bool((R.bool($.club) || R.bool((R.cmp($.hp, 0) <= 0)))) || R.bool($.type))) || R.bool(!R.bool($.itms)))) || R.bool(!R.bool(R.lookup($.club_skillslist, 25)))))) {
            R.modify(R.slot($, "log"), ".", "⟪021483⟫<br>");
            return null;
          }
          c.f.changeclub(25, R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪021484⟫</span><br>⟪021485⟫<br>⟪021486⟫<br>⟪021487⟫<br>⟪021488⟫<span class=\"yellow\">⟪003273⟫</span>⟪021489⟫<br><span class=\"red\">⟪021490⟫30%⟪021491⟫</span><br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($[R.str((R.str("itmpara") + R.str($.itmn)))] = ""))))));
          $.itme = R.copy(($.itms = 0));
          return null;
        }
        if (R.bool(R.eq($.itme, 24))) {
          R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
          if (R.bool((R.bool((R.bool((R.bool((R.bool($.club) || R.bool((R.cmp($.hp, 0) <= 0)))) || R.bool($.type))) || R.bool(!R.bool($.itms)))) || R.bool(!R.bool(R.lookup($.club_skillslist, 24)))))) {
            R.modify(R.slot($, "log"), ".", "⟪021492⟫<br>");
            return null;
          }
          if (R.bool((R.bool(!R.bool(($.c24_confirm != null))) || R.bool(!R.eq($.c24_confirm, "1", true))))) {
            R.modify(R.slot($, "log"), ".", "⟪021493⟫<br>");
            return null;
          }
          c.f.changeclub(24, R.slot($, "data"));
          R.child(R.slot($, "clbpara"), "BGMBrand").value = "rixolamal";
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "rixolamaltracks"));
          R.child(R.slot($, "clbpara"), "traitorRoll").value = 0;
          c.f.getclubskill("c24_coin", R.slot($, "clbpara"));
          c.f.getclubskill("c24_dice", R.slot($, "clbpara"));
          R.modify(R.slot($, "log"), ".", "⟪021499⟫<br><span class=\"orange\">⟪021494⟫<br>⟪021495⟫<br>⟪021496⟫<br>⟪021497⟫</span><br>⟪021498⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($[R.str((R.str("itmpara") + R.str($.itmn)))] = ""))))));
          $.itme = R.copy(($.itms = 0));
          return null;
        }
        if (R.bool(R.eq($.itme, 23))) {
          R.alias(R.slot($, "club_skillslist"), R.slot(c.globals, "club_skillslist"));
          if (R.bool((R.bool((R.bool((R.bool($.club) || R.bool((R.cmp($.hp, 0) <= 0)))) || R.bool($.type))) || R.bool(!R.bool(R.lookup($.club_skillslist, 23)))))) {
            R.modify(R.slot($, "log"), ".", "⟪021500⟫<br>");
            return null;
          }
          c.f.changeclub(23, R.slot($, "data"));
          R.child(R.slot($, "clbpara"), "dialogue").value = "club23entry";
          R.modify(R.slot($, "log"), ".", "<span class=\"purple\">⟪021501⟫</span><br>⟪021488⟫<span class=\"yellow\">⟪003272⟫</span>⟪025703⟫<br>⟪021502⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
          $[R.str((R.str("itmpara") + R.str($.itmn)))] = "";
          return null;
        }
        if (R.bool($.club)) {
          R.modify(R.slot($, "log"), ".", "⟪021503⟫<br>");
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "shopitem (kind,num,price,area,item,itmk,itme,itms,itmsk) VALUES ('18','1','20','0','" + R.str($.itm) + "','" + R.str($.itmk) + "','" + R.str($.itme) + "','" + R.str($.itms) + "','" + R.str($.itmsk) + "')"));
          R.modify(R.slot($, "log"), ".", ("<span class='yellow'>" + R.str($.itm) + "</span>⟪021504⟫"));
        } else if (R.bool(R.eq($.itme, 15))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021505⟫</span><br>");
          $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 8010))))))))));
          $.att = R.copy(($.def = 13337));
          c.f.changeclub(15, R.slot($, "data"));
          c.f.addnews($.now, "suisidefail", $.name, $.nick);
        } else if (R.bool((R.bool(R.eq($.itme, 17)) || R.bool((R.cmp($.itme, 22) > 0))))) {
          R.modify(R.slot($, "log"), ".", "⟪021506⟫");
        } else if (R.bool(R.eq($.itme, 20))) {
          R.modify(R.slot($, "log"), ".", ("⟪021507⟫<span class='yellow'>" + R.str($.itm) + "</span>⟪021508⟫<br>\n            ⟪021509⟫<br>\n            ⟪021510⟫<br>\n            ⟪021511⟫·⟪021512⟫<br>\n            <br>\n            ⟪021513⟫<br>\n            ⟪021514⟫<br>\n            ⟪021515⟫<br>\n            ⟪021516⟫<br>\n            ⟪021517⟫<br>\n            ⟪021518⟫<br>\n            ⟪021519⟫<br>\n            ⟪021520⟫<br>"));
          R.modify(R.slot($, "log"), ".", ("⟪021521⟫<span class='sparkle'>" + R.str($.sparkle) + "⟪011938⟫" + R.str($.sparkle) + "</span>⟪025704⟫<br>"));
          R.modify(R.slot($, "log"), ".", "⟪021522⟫<br>\n            ⟪021523⟫D.T.S.⟪021524⟫<br>\n            ⟪021525⟫<br>\n            ⟪021526⟫<br>\n            ⟪021527⟫");
          c.f.changeclub(20, R.slot($, "data"));
          $.dice = R.copy(c.f.rand(0, 5));
          $.dice2 = R.copy(c.f.rand(0, 1));
          $.dice3 = R.copy(c.f.rand(0, 3));
          R.modify(R.slot($, R.str((R.str("element") + R.str($.dice)))), "+", R.add(500, $.dice));
          R.child(R.slot($, "clbpara"), "elements").value = R.record();
          R.child(R.child(R.slot($, "clbpara"), "elements"), "tags").value = R.dict([$.dice, R.dict(["dom", R.dict([0, 1]), "sub", R.dict([0, 1])])]);
          R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "d"), "d1").value = 1;
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/elementmix.func.php")), $, true, false);
          c.f.emix_spawn_info();
          if (R.bool((R.bool((R.bool((R.bool(R.eq($.club, 20)) && R.bool(!R.bool($.clbstatusa)))) && R.bool(!R.bool(R.lookup($.clbpara, "tr_74"))))) && R.bool(c.f.title_reward_has($.data, 74))))) {
            R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
            R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
            c.include(c.f.config("elementmix", $.gamecfg), $, false, false);
            _loop1: for (($.i = 0); R.bool(((R.cmp($.i, 6) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              R.modify(R.child(R.slot($, "data"), (R.str("element") + R.str($.i))), "+", 100);
            }
            $.offset = R.copy(c.f.count($.submix_list));
            const _loop2Source = c.f.array_rand(R.at($.gamevars, "rand_emixsubres"), 2);
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.key = R.copy(_loop2Source[_loop2Key]);
              R.child(R.child(R.child(R.child(R.slot($, "clbpara"), "elements"), "info"), "sd"), (R.str("sd") + R.str(R.add($.offset, $.key)))).value = 1;
            }
            R.child(R.slot($, "clbpara"), "tr_74").value = 1;
            R.modify(R.slot($, "log"), ".", "<br>⟪021528⟫<br>");
          }
        } else if (R.bool(R.eq($.itme, 21))) {
          R.child(R.slot($, "clbpara"), "dialogue").value = "club21entry";
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','','「Ρжжηψψρип ρип, ρжжηψψρжжρип ρип」')"));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','','「ρψψρип ρип, ρип ρип ρжжηψψρжж ρδ」')"));
          c.f.changeclub(21, R.slot($, "data"));
          $.hp = R.arithmetic($.hp, "/", 3);
          $.sp = 1;
        } else if (R.bool(R.eq($.itme, 22))) {
          R.child(R.slot($, "clbpara"), "dialogue").value = "club22entry";
          c.f.changeclub(22, R.slot($, "data"));
        } else {
          c.f.changeclub($.itme, R.slot($, "data"));
          R.modify(R.slot($, "log"), ".", "⟪021529⟫");
        }
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  return 1;
}
