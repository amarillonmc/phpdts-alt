import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.nachster_booster.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_nachster_booster", function rule_item_nachster_booster(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "event_bgm"), R.slot(c.globals, "event_bgm"));
      R.alias(R.slot($, "elements_info"), R.slot(c.globals, "elements_info"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq($.itm, "⟦i02076⟧"))) {
        $.itm0 = "";
        $.itmk0 = "";
        $.itme0 = 0;
        $.itms0 = 0;
        $.itmsk0 = "";
        R.put($.data,"itmpara0","");
        R.modify(R.slot($,"log"),".",event("mysteryParcel",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        $.harukaBoxExplodeRate = R.copy(c.f.intval($.itmsk));
        $.harukaBoxCheck = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
        if (R.bool((R.cmp($.harukaBoxCheck, 17) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021600⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02651⟧";
          $.itmk0 = "TN";
          $.itme0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver1")));
          $.itms0 = R.copy(c.f.diceroll(5));
          $.itmsk0 = "";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else if (R.bool((R.cmp($.harukaBoxCheck, 23) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021603⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02652⟧";
          $.itmk0 = "HB";
          $.itme0 = (R.num(c.f.diceroll(R.at($.clbpara, "randver1"))) * R.num(c.f.diceroll(3)));
          $.itms0 = R.copy(c.f.diceroll(17));
          $.itmsk0 = "z";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else if (R.bool((R.cmp($.harukaBoxCheck, 42) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021604⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02653⟧";
          $.itmk0 = "TNt";
          $.itme0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver2")));
          $.itms0 = R.copy(c.f.diceroll(5));
          $.itmsk0 = "";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else if (R.bool((R.cmp($.harukaBoxCheck, 61) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021605⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02654⟧";
          $.itmk0 = "TN";
          $.itme0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver3")));
          $.itms0 = R.copy(c.f.diceroll(5));
          $.itmsk0 = "";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else if (R.bool((R.cmp($.harukaBoxCheck, 80) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021606⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02655⟧";
          $.itmk0 = "TN8";
          $.itme0 = 1;
          $.itms0 = R.copy(c.f.diceroll(2));
          $.itmsk0 = "x";
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else if (R.bool((R.cmp($.harukaBoxCheck, 109) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021602⟫<span class='yellow'>⟪021607⟫</span>⟪021601⟫<br>");
          $.itm0 = "⟦i02656⟧";
          $.itmk0 = "TNt";
          $.itme0 = R.copy(c.f.diceroll(R.at($.clbpara, "randver3")));
          $.itms0 = R.copy(c.f.diceroll(5));
          $.itmsk0 = "";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021610⟫<span class='yellow'>⟪021608⟫</span>⟪021601⟫<br>⟪021609⟫<br>");
          $.itm0 = "⟦i02657⟧";
          $.itmk0 = "TN";
          $.itme0 = R.copy(c.f.diceroll(114514));
          $.itms0 = R.copy(c.f.diceroll(69));
          $.itmsk0 = "";
          if (R.bool(R.eq($.itme0, 0))) {
            $.itme0 = 1;
          }
          if (R.bool(R.eq($.itms0, 0))) {
            $.itms0 = 1;
          }
        }
        if (R.bool(R.eq($.itms0, 0))) {
          R.modify(R.slot($,"log"),".",event("parcelGone",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'})+"<br>⟪021614⟫"+"<br>");
          $.itm0 = "";
          $.itmk0 = "";
          $.itme0 = 0;
          $.itms0 = 0;
          $.itmsk0 = "";
        }
        R.modify(R.slot($, "harukaBoxExplodeRate"), "+", $.harukaBoxCheck);
        if (R.bool((R.cmp($.harukaBoxExplodeRate, 667) < 0))) {
          R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021615⟫</span>⟪021616⟫<br>");
          $.itmsk = R.copy(c.f.strval($.harukaBoxExplodeRate));
        } else {
          R.modify(R.slot($, "log"), ".", "<span class='yellow'>⟪021615⟫</span>⟪021617⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = ""))));
          $.itme0 = R.copy(($.itms0 = 0));
          $.harukaBoxDamage = (R.num(c.f.diceroll(R.at($.clbpara, "randver2"))) * R.num(R.add(c.f.diceroll(3), 1)));
          if (R.bool((R.cmp($.hp, $.harukaBoxDamage) < 0))) {
            $.dflag = R.copy(c.f.diceroll(1024));
            if (R.bool((R.cmp($.dflag, 1020) > 0))) {
              c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
              R.modify(R.slot($, "log"), ".", "⟪021618⟫<br>");
              c.f.death("event", "", 0, $.itm);
            } else {
              R.modify(R.slot($, "log"), ".", "⟪021621⟫<span class='yellow'>⟪021619⟫</span>⟪021620⟫<br>");
              $.hp = 1;
              $.sp = 1;
            }
          } else {
            R.modify(R.slot($, "hp"), "-", $.harukaBoxDamage);
            R.modify(R.slot($, "sp"), "-", $.harukaBoxDamage);
            if (R.bool((R.cmp($.sp, 1) < 0))) {
              $.sp = 1;
            }
            R.modify(R.slot($,"log"),".",event("parcelHurt",{amount:'<span class="yellow">'+R.str($.harukaBoxDamage)+'</span>'})+"<br>");
            R.modify(R.slot($, "inf"), ".", "a");
            R.modify(R.slot($, "log"), ".", "⟪021622⟫<br>");
          }
        }
      } else if (R.bool(R.eq($.itm, "⟦i02913⟧"))) {
        R.modify(R.slot($,"log"),".",event("parcelPalm",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>⟪021625⟫<br>"+'<span class="blueseed">'+R.str("⟪021624⟫<br>⟪021626⟫")+'</span>'+"<br>"+event("parcelSky")+"<br>");
        R.modify(R.slot($, "log"), ".", "⟪021629⟫<br>");
        $.wp = R.copy(($.wk = R.copy(($.wg = R.copy(($.wc = R.copy(($.wd = R.copy(($.wf = 8010))))))))));
        $.att = R.copy(($.def = 13337));
        c.f.addnews($.now, "suisidefail", $.name, $.nick);
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02064⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"ltcrimson\">⟪021631⟫<br>\n        ⟪021634⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "crimsontracks"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "crimson";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02065⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"ltazure\">⟪021635⟫<br>\n        ⟪021636⟫<br>\n        ⟪021637⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        if (R.bool((R.cmp(R.at($.clbpara, "randver1"), 64) < 0))) {
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "altazuretracks"));
        } else {
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "azuretracks"));
        }
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "azure";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02067⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"tmagenta\">⟪021638⟫<br>\n        ⟪021640⟫<br>\n        ⟪021641⟫Enjoy~⟪021642⟫<br><br></span>\n        <span class=\"ltcrimson\">⟪021639⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "fleurtracks"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "fleur";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02945⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"clan\">⟪021643⟫<br>\n        ⟪021645⟫<br>\n        ⟪021646⟫<br><br></span>\n        <span class=\"sienna\">⟪021644⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "lilatracks"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "lila";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02066⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"orange\">⟪021647⟫<br>\n        ⟪021649⟫<br>\n        ⟪021650⟫<br><br></span>\n        <span class=\"ltcrimson\">⟪021648⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "rimefiretracks"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "rimefire";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02690⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021633⟫<br>\n        <span class=\"orange\">⟪021651⟫<br>\n        ⟪021653⟫<br>\n        ⟪021654⟫·⟪003136⟫<br><br></span>\n        <span class=\"ltcrimson\">⟪021652⟫<br><br></span>\n        <span class=\"yellow\">⟪021632⟫<br></span>");
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "rixolamaltracks"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "rixolamal";
        R.child(R.slot($, "clbpara"), "traitorRoll").value = 0;
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02946⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021630⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        if (R.bool(R.eq(R.at($.clbpara, "touchedByBunny"), 0))) {
          R.modify(R.slot($, "rp"), "-", 120);
        }
        R.modify(R.slot($, "log"), ".", "⟪021656⟫<br>\n        <span class=\"lime\">⟪021655⟫<br>\n        ⟪021657⟫<br>\n        ⟪021658⟫<br><br></span>\n        \n        <span class=\"yellow\">⟪021632⟫<br></span>");
        if (R.bool((R.cmp(R.at($.clbpara, "randver3"), 512) < 0))) {
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "christracks"));
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"tmagenta\">⟪021659⟫<br>⟪021660⟫<br></span>");
          R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy(R.at($.event_bgm, "altchristracks"));
        }
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "christine";
        R.modify(R.child(R.slot($, "clbpara"), "touchedByBunny"), "+", 1);
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02961⟧"))) {
        if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rixolamal"))) {
          R.modify(R.slot($, "log"), ".", "⟪021661⟫<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        R.modify(R.slot($, "log"), ".", "⟪021663⟫<br>\n        <span class=\"yellow\">⟪021662⟫<br></span>");
        R.remove($.clbpara, "event_bgmbook");
        R.remove($.clbpara, "BGMBrand");
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02947⟧"))) {
        if (R.bool((R.cmp($.pls, 100) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021665⟫<br>\n            <span class=\"yellow\">⟪021664⟫<br></span>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
        if (R.bool((R.cmp($.mhp, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021665⟫<br>\n            <span class=\"yellow\">⟪021666⟫<br></span>\n            <span class=\"red\">⟪021667⟫<br></span>");
          $.hp = 1;
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,""); return null;
        }
        R.modify(R.slot($, "log"), ".", "⟪021669⟫<br>\n        <span class=\"yellow\">⟪021668⟫<br></span>");
        R.child(R.slot($, "clbpara"), "randver1").value = R.copy(c.f.rand(1, 128));
        R.child(R.slot($, "clbpara"), "randver2").value = R.copy(c.f.rand(1, 256));
        R.child(R.slot($, "clbpara"), "randver3").value = R.copy(c.f.rand(1, 1024));
        R.modify(R.slot($, "mhp"), "-", 200);
        $.hp = R.copy($.mhp);
        R.modify(R.slot($, "msp"), "-", 200);
        $.sp = R.copy($.msp);
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021670⟫<br></span>");
        $.pls = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
      } else if (R.bool(R.eq($.itm, "⟦i02948⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021672⟫<br>\n            <span class=\"yellow\">⟪021671⟫<br></span>");
        if (R.bool((R.cmp($.rage, 200) <= 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021674⟫<br>\n            ⟪021675⟫<br>\n            <span class=\"yellow\">⟪021673⟫<br></span>\n            ⟪021676⟫<br>\n            <br>\n            ⟪021677⟫<br>");
          $.rage = 200;
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021679⟫<br>\n            ⟪021680⟫<br>\n            ⟪021681⟫<br>\n            <span class=\"yellow\">⟪021678⟫<br></span>\n            ⟪021682⟫<br>\n            ⟪021683⟫<br>\n            ⟪021684⟫<br>");
          $.rage = 0;
          c.f.addnews($.now, "death13", $.name, 0);
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('3','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.pls) + "','⟪003431⟫')"));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        }
      } else if (R.bool(R.eq($.itm, "⟦i01542⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪026198⟫<br>⟪021685⟫<br>⟪021686⟫<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','','⟪026199⟫')"));
        $.selfdestructdice1 = R.copy(c.f.diceroll(1));
        $.selfdestructdice2 = R.copy(c.f.diceroll(6));
        if (R.bool((R.cmp($.selfdestructdice1, 0) > 0))) {
          $.happyitemname = (R.str($.name) + R.str("⟪021692⟫"));
          $.happyitemeffect = R.copy(c.f.round(R.arithmetic($.mhp, "/", 20)));
          $.happyitemnumber = R.copy(c.f.round(R.arithmetic($.exp, "/", 20)));
          if (R.bool(R.eq($.selfdestructdice2, 1))) {
            $.happyitemkind = "HH";
          } else if (R.bool(R.eq($.selfdestructdice2, 2))) {
            $.happyitemkind = "HS";
          } else if (R.bool(R.eq($.selfdestructdice2, 3))) {
            $.happyitemkind = "PH";
          } else if (R.bool(R.eq($.selfdestructdice2, 4))) {
            $.happyitemkind = "PS";
          } else if (R.bool(R.eq($.selfdestructdice2, 5))) {
            $.happyitemkind = "HM";
          } else if (R.bool(R.eq($.selfdestructdice2, 6))) {
            $.happyitemkind = "TO";
          } else {
            $.happyitemkind = "T";
          }
          $.rndhappypls = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
          if (R.bool(R.eq($.selfdestructdice2, 6))) {
            _loop1: for (($.i = 0); R.bool(((R.cmp($.i, $.happyitemnumber) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              $.rndhappypls = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.happyitemname) + "', '" + R.str($.happyitemkind) + "', '" + R.str($.happyitemeffect) + "', '1', '" + R.str($.pid) + "', '" + R.str($.rndhappypls) + "')"));
            }
            R.modify(R.slot($, "log"), ".", "⟪021693⟫<br>\n                ⟪021694⟫<br>\n                ⟪021695⟫<br>");
          } else {
            _loop2: for (($.i = 0); R.bool(((R.cmp($.i, $.happyitemnumber) < 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              $.rndhappypls = R.copy(c.f.rand(1, (R.num(c.f.count($.plsinfo)) - R.num(2))));
              $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.happyitemname) + "', '" + R.str($.happyitemkind) + "', '" + R.str($.happyitemeffect) + "', '1', '" + R.str($.pid) + "', '" + R.str($.rndhappypls) + "')"));
            }
            R.modify(R.slot($, "log"), ".", "⟪021693⟫<br>\n                ⟪021696⟫<br>\n                ⟪021697⟫<br>");
          }
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('2','" + R.str($.now) + "','⟪021698⟫','','⟪021699⟫')"));
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021700⟫<br>\n            ⟪021701⟫<br>\n            ⟪021702⟫<br>\n            ⟪021703⟫<br>\n            ⟪021704⟫<br>");
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        c.f.death("sdestruct", "", 0, $.itm);
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET weps='0',arbs='0',arhs='0',aras='0',arfs='0',arts='0',itms0='0',itms1='0',itms2='0',itms3='0',itms4='0',itms5='0',itms6='0',money='0' WHERE pid = " + R.str($.pid) + " "));
      } else if (R.bool(R.eq($.itm, "⟦i02069⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021706⟫<br>\n            <span class=\"minirainbow\">⟪021705⟫</span><br>\n            ⟪021707⟫<br>\n            ⟪021708⟫<br>");
        $.itm1 = "⟦i02658⟧"; for(let i=1;i<=6;i++)R.put($.data,"itmpara"+i,"");
        $.itm2 = "⟦i02659⟧";
        $.itm3 = "⟦i02660⟧";
        $.itm4 = "⟦i02661⟧";
        $.itm5 = "⟦i02662⟧";
        $.itm6 = "⟦i02663⟧";
        $.itme1 = R.copy(($.itme2 = R.copy(($.itme3 = R.copy(($.itme5 = R.copy(($.itme6 = 1))))))));
        $.itme4 = 20;
        $.itmk1 = R.copy(($.itmk2 = R.copy(($.itmk3 = "WC08"))));
        $.itms1 = R.copy(($.itms2 = R.copy(($.itms3 = R.copy(($.itms4 = R.copy(($.itms5 = R.copy(($.itms6 = 1))))))))));
        $.itmk4 = "WC04";
        $.itmk5 = "WC07";
        $.itmk6 = "WC05";
        $.itmsk1 = R.copy(($.itmsk2 = R.copy(($.itmsk3 = R.copy(($.itmsk4 = R.copy(($.itmsk5 = R.copy(($.itmsk6 = ""))))))))));
        R.modify(R.child(R.slot($, "clbpara"), "iAmHandsome"), "+", 1);
      } else if (R.bool(R.eq($.itm, "⟦i02070⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪021710⟫<br>\n        ⟪021711⟫<br>\n        <span class=\"minirainbow\">⟪021709⟫</span><br>\n        ⟪021708⟫<br>");
        $.lossdice = R.copy(c.f.diceroll(92));
        $.oldhp = R.copy($.hp);
        $.oldsp = R.copy($.sp);
        $.hp = R.copy(c.f.round((R.num($.hp) * R.num(R.arithmetic($.lossdice, "/", 100)))));
        $.sp = R.copy(c.f.round((R.num($.sp) * R.num(R.arithmetic($.lossdice, "/", 100)))));
        $.diff = (R.num(R.add($.oldhp, $.oldsp)) - R.num(R.add($.hp, $.sp)));
        $.itm0 = (R.str($.name) + R.str("⟪021712⟫")); R.put($.data,"itmpara0","");
        $.itme0 = R.copy($.diff);
        $.itmk0 = "HB";
        $.itms0 = 1;
        $.itmsk0 = "";
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        R.modify(R.child(R.slot($, "clbpara"), "iAmGreat"), "+", 1);
      } else if (R.bool(R.eq($.itm, "⟦i02071⟧"))) {
        if (R.bool((R.cmp($.mhp, 100) < 0))) {
          R.modify(R.slot($, "log"), ".", "⟪021714⟫<br>⟪021713⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021717⟫<br>\n            <span class=\"minirainbow\">⟪021715⟫</span><br>\n            ⟪021718⟫<br>\n            <span class=\"minirainbow\">⟪021716⟫</span><br>\n            ⟪021708⟫<br>");
          R.modify(R.slot($, "mhp"), "-", 100);
          if (R.bool((R.cmp($.hp, $.mhp) > 0))) {
            $.hp = R.copy($.mhp);
          }
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','','⟪026200⟫')"));
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
          R.modify(R.child(R.slot($, "clbpara"), "iAmStrong"), "+", 1);
        }
      } else if (R.bool(R.eq($.itm, "⟦i02072⟧"))) {
        R.modify(R.slot($, "log"), ".", "⟪026201⟫<br>\n        <span class=\"minirainbow\">⟪021720⟫</span><br>\n        ⟪021723⟫<br>\n        ⟪021708⟫<br>");
        $.lossdice = R.copy(c.f.diceroll(98));
        $.oldmhp = R.copy($.mhp);
        $.oldmsp = R.copy($.msp);
        $.mhp = R.copy(c.f.round((R.num($.mhp) * R.num(R.arithmetic($.lossdice, "/", 100)))));
        $.msp = R.copy(c.f.round((R.num($.msp) * R.num(R.arithmetic($.lossdice, "/", 100)))));
        $.hp = R.copy($.mhp);
        $.sp = R.copy($.msp);
        $.diff = (R.num(R.add($.oldmhp, $.oldmsp)) - R.num(R.add($.mhp, $.msp)));
        R.modify(R.slot($, "money"), "+", $.diff);
        R.modify(R.slot($,"log"),".",event("parcelCash",{cash:'<span class="yellow">'+R.str($.diff)+'</span>'})+"<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','','⟪021726⟫')"));
        $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
        $.itme = R.copy(($.itms = 0)); R.put($.data,"itmpara"+$.itmn,"");
        R.modify(R.child(R.slot($, "clbpara"), "iAmRich"), "+", 1);
      } else if (R.bool(R.eq($.itm, "⟦i02068⟧"))) {
        R.modify(R.slot($,"log"),".",event("actionUse",{item:'<span class="yellow b">'+R.str($.itm)+'</span>'})+"<br>");
        $.theitem = R.dict(["itm", R.slot($, "itm"), "itmk", R.slot($, "itmk"), "itme", R.slot($, "itme"), "itms", R.slot($, "itms"), "itmsk", R.slot($, "itmsk")]);
        c.f.octitem_rotate(R.slot($, "theitem"), $.itmn, 1);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("octitem_rotate", function rule_octitem_rotate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["theitem","rotpos","showlog"], [0]);
    if (_args.length <= 2) $.showlog = 0;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "itm"), R.child(R.slot($, "theitem"), "itm"));
      R.alias(R.slot($, "itmk"), R.child(R.slot($, "theitem"), "itmk"));
      R.alias(R.slot($, "itme"), R.child(R.slot($, "theitem"), "itme"));
      R.alias(R.slot($, "itms"), R.child(R.slot($, "theitem"), "itms"));
      R.alias(R.slot($, "itmsk"), R.child(R.slot($, "theitem"), "itmsk"));
      $.oct_colors_words = R.list([
        "<span class=\"red\">⟪018196⟫</span>",
        "<span class=\"lime\">⟪018198⟫</span>",
        "<span class=\"clan\">⟪018199⟫</span>",
        "<span class=\"yellow\">⟪018197⟫</span>",
        "<span class=\"gold\">⟪015692⟫</span>",
        "<span class=\"linen\">⟪021728⟫</span>",
        "<span class=\"mtgblack\">⟪021729⟫</span>",
        "<span class=\"mtgwhite\">⟪018195⟫</span>"
      ]);
      if (R.bool(!R.eq(c.f.strlen($.itmsk), 16))) {
        $.oct_seq = R.copy(c.f.range(0, 7));
        c.f.shuffle(R.slot($, "oct_seq"));
        $.oct_colors = R.copy(c.f.range(0, 7));
        c.f.shuffle(R.slot($, "oct_colors"));
      } else {
        $.itmsk_arr = R.copy(c.f.str_split($.itmsk));
        $.oct_seq = R.copy(c.f.array_slice($.itmsk_arr, 0, 8));
        $.oct_colors = R.copy(c.f.array_slice($.itmsk_arr, 8));
      }
      R.child(R.slot($, "oct_colors"), $.rotpos).value = R.arithmetic(R.add(R.at($.oct_colors, $.rotpos), 1), "%", 8);
      $.rotpos2 = R.arithmetic(R.add($.rotpos, 1), "%", 8);
      R.child(R.slot($, "oct_colors"), $.rotpos2).value = R.arithmetic(R.add(R.at($.oct_colors, $.rotpos2), 1), "%", 8);
      $.rotpos3 = R.arithmetic(R.add($.rotpos, 2), "%", 8);
      R.child(R.slot($, "oct_colors"), $.rotpos3).value = R.arithmetic(R.add(R.at($.oct_colors, $.rotpos3), 1), "%", 8);
      $.itmsk = (R.str(c.f.implode("", $.oct_seq)) + R.str(c.f.implode("", $.oct_colors)));
      if (R.bool($.showlog)) {
        R.modify(R.slot($,"log"),".","<br>"+event("polyhedronFaces",{item:'<span class="yellow b">'+R.str($.itm)+'</span>'})+"<br>");
        const _loop3Source = $.oct_seq;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.v = R.copy(_loop3Source[_loop3Key]);
          R.modify(R.slot($, "log"), ".", (R.str(R.at($.oct_colors_words, R.at($.oct_colors, $.v))) + R.str(" ")));
        }
        R.modify(R.slot($, "log"), ".", "<br>");
      }
      $.oc_count = R.copy(c.f.count(c.f.array_unique($.oct_colors)));
      if (R.bool(R.eq($.oc_count, 1))) {
        if (R.bool($.showlog)) {
          R.modify(R.slot($,"log"),".",event("polyhedronChange",{item:'<span class="yellow b">'+R.str($.itm)+'</span>'})+"<br>");
        }
        $.itm = "⟦i02664⟧";
        $.itmk = "HM";
        $.itme = 88;
        $.itms = 8;
        $.itmsk = "x";
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
