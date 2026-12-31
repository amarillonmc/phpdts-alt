import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.weapon_mod.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_weapon_mod", function rule_item_weapon_mod(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "noarb"), R.slot(c.globals, "noarb"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(!R.eq(c.objects.position($.itm, "whetstone"), false, true))) {
        if (R.bool((R.bool(R.eq(c.f.strpos($.wepk, "K"), 1)) && R.bool(R.eq(c.f.strpos($.wepsk, "Z"), false, true))))) {
          if (R.bool(!R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
            R.modify(R.slot($, "log"), ".", "⟪022182⟫<br>");
            return null;
          }
          $.dice = R.copy(c.f.rand(0, 100));
          if (R.bool((R.cmp($.dice, 15) >= 0))) {
            $.before = R.copy($.wepe);
            if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "crimson"))) {
              $.check = R.copy(c.f.diceroll(20));
              if (R.bool((R.cmp($.check, 17) > 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"ltcrimson\">⟪022183⟫<br>⟪022184⟫<br></span>");
                R.modify(R.slot($, "wepe"), "+", $.check);
              }
            }
            R.modify(R.slot($, "wepe"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.itme))) : $.itme));
            if (R.bool((R.bool((R.cmp($.wepe, $.before) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
              c.f.daily_bingo_event(R.slot($, "data"), 705);
            }
            R.modify(R.slot($,"log"),".",event("improveWeapon",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',weapon:'<span class="yellow">'+R.str($.wep)+'</span>',power:'<span class="yellow">'+R.str($.wepe)+'</span>'})+"<br>");
            if (R.bool(R.eq(c.objects.position($.wep, "sharpened"), false, true))) {
              $.wep = (R.str("⟦m00002⟧") + R.str($.wep));
            }
          } else {
            R.modify(R.slot($, "wepe"), "-", c.f.ceil(R.arithmetic($.itme, "/", 2)));
            if (R.bool((R.cmp($.wepe, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("improveBreak",{tool:'<span class="red">'+R.str($.itm)+'</span>',weapon:'<span class="red">'+R.str($.wep)+'</span>'})+"<br>");
              $.wep = R.copy(($.wepk = R.copy(($.wepsk = ""))));
              $.wepe = R.copy(($.weps = 0));
            } else {
              R.modify(R.slot($,"log"),".",event("improveFail",{tool:'<span class="red">'+R.str($.itm)+'</span>',weapon:'<span class="red">'+R.str($.wep)+'</span>',power:'<span class="red">'+R.str($.wepe)+'</span>'})+"<br>");
            }
          }
          R.increment(R.slot($, "itms"), -1, true);
        } else if (R.bool(!R.eq(c.f.strpos($.wepsk, "Z"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪022188⟫<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022189⟫<br>");
        }
      } else if (R.bool((R.bool(c.objects.has($.itm, "nailConsumable")) || R.bool(c.objects.has($.itm, "nailEnhanced"))))) {
        if (R.bool(R.eq($.club, 21))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n            ⟪022191⟫<br>\n            ⟪022192⟫<br>\n            ⟪022193⟫<br>\n            ⟪022194⟫<br></span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022195⟫</span><br>");
          return null;
        } else if (R.bool((R.bool(!R.eq(c.objects.position($.wep, "club"), false, true)) && R.bool(R.eq($.wepk, "WP"))))) {
          if (R.bool(!R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
            R.modify(R.slot($, "log"), ".", "⟪022182⟫<br>");
            return null;
          }
          $.dice = R.copy(c.f.rand(0, 100));
          if (R.bool((R.cmp($.dice, 10) >= 0))) {
            $.before = R.copy($.wepe);
            if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "crimson"))) {
              $.check = R.copy(c.f.diceroll(20));
              if (R.bool((R.cmp($.check, 17) > 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"ltcrimson\">⟪022196⟫<br>⟪022197⟫<br><span>");
                R.modify(R.slot($, "wepe"), "+", $.check);
              }
            }
            R.modify(R.slot($, "wepe"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.itme))) : $.itme));
            if (R.bool((R.bool((R.cmp($.wepe, $.before) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
              c.f.daily_bingo_event(R.slot($, "data"), 705);
            }
            R.modify(R.slot($,"log"),".",event("improveWeapon",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',weapon:'<span class="yellow">'+R.str($.wep)+'</span>',power:'<span class="yellow">'+R.str($.wepe)+'</span>'})+"<br>");
            if (R.bool(R.eq(c.objects.position($.wep, "nail"), false, true))) {
              $.wep = R.copy(c.objects.spike($.wep));
            }
          } else {
            R.modify(R.slot($, "wepe"), "-", c.f.ceil(R.arithmetic($.itme, "/", 2)));
            if (R.bool((R.cmp($.wepe, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("improveBreak",{tool:'<span class="red">'+R.str($.itm)+'</span>',weapon:'<span class="red">'+R.str($.wep)+'</span>'})+"<br>");
              $.wep = R.copy(($.wepk = R.copy(($.wepsk = ""))));
              $.wepe = R.copy(($.weps = 0));
            } else {
              R.modify(R.slot($,"log"),".",event("improveFail",{tool:'<span class="red">'+R.str($.itm)+'</span>',weapon:'<span class="red">'+R.str($.wep)+'</span>',power:'<span class="red">'+R.str($.wepe)+'</span>'})+"<br>");
            }
          }
          R.increment(R.slot($, "itms"), -1, true);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022198⟫<br>");
        }
      } else if (R.bool(R.eq($.itm, "⟦i00581⟧"))) {
        if (R.bool(R.eq($.club, 21))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n            ⟪022199⟫<br>\n            ⟪022200⟫<br>\n            ⟪022201⟫<br>\n            ⟪022202⟫<br></span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022203⟫</span><br>");
          return null;
        } else if (R.bool((R.bool(R.eq($.arb, $.noarb)) || R.bool(!R.bool($.arb))))) {
          R.modify(R.slot($, "log"), ".", "⟪022204⟫<br>");
        } else if (R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022205⟫<br>");
        } else if (R.bool(!R.eq(c.f.strpos($.arbsk, "Z"), false, true))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022206⟫</span><br>⟪022207⟫<span class=\"yellow\">233</span>⟪001062⟫<br>");
        } else {
          $.before = R.copy($.arbe);
          if (R.bool(R.eq(R.at($.clbpara, "BGMBrand"), "rimefire"))) {
            $.check = R.copy(c.f.diceroll(20));
            if (R.bool((R.cmp($.check, 17) > 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"orange\">⟪022208⟫<br>⟪022209⟫<br></span>");
              R.modify(R.slot($, "arbe"), "+", $.check);
            }
          }
          $.gain = R.add(c.f.rand(0, 2), $.itme);
          R.modify(R.slot($, "arbe"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.gain))) : $.gain));
          if (R.bool((R.bool((R.cmp($.arbe, $.before) > 0)) && R.bool(c.f.function_exists("daily_bingo_event"))))) {
            c.f.daily_bingo_event(R.slot($, "data"), 705);
          }
          R.modify(R.slot($,"log"),".",event("patchBody",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',armor:'<span class="yellow">'+R.str($.arb)+'</span>',value:'<span class="yellow">'+R.str($.arbe)+'</span>'})+"<br>");
          R.increment(R.slot($, "itms"), -1, true);
        }
      } else if (R.bool(R.eq($.itm, "⟦i02743⟧"))) {
        if (R.bool(R.eq($.club, 21))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n            ⟪022212⟫<br>\n            ⟪022213⟫<br>\n            ⟪022214⟫<br>\n            ⟪022215⟫<br>”</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022216⟫</span><br>");
          return null;
        }
        if (R.bool((R.bool(!R.bool($.weps)) || R.bool(!R.bool($.wepe))))) {
          R.modify(R.slot($, "log"), ".", "⟪020062⟫<br>");
          return null;
        }
        if (R.bool(!R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪022182⟫<br>");
          return null;
        }
        if (R.bool(!R.eq(c.f.strpos($.wepsk, "O"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪022217⟫<br>");
          return null;
        }
        R.modify(R.slot($, "log"), ".", "⟪021941⟫<span class='yellow'>⟪009468⟫</span>⟪025703⟫<br>");
        R.modify(R.slot($, "log"), ".", "⟪022220⟫<span class='lime'>⟪022218⟫</span>⟪022219⟫<br>");
        c.f.addnews($.now, "newwep", $.name, $.itm, $.wep, $.nick);
        $.dice = R.copy(c.f.rand(0, 99));
        if (R.bool((R.cmp($.dice, 70) < 0))) {
          R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022218⟫</span>⟪022221⟫<br>");
          R.modify(R.slot($, "log"), ".", "⟪022222⟫<br>");
          R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022223⟫<br>");
          $.wep = "⟦i02671⟧";
          $.wepk = "WP";
          $.wepe = 1;
          $.weps = 1;
          $.wepsk = "";
          R.modify(R.slot($, "log"), ".", "⟪022224⟫ ⟪022225⟫<br></span>");
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
          $.dice2 = R.copy(c.f.rand(0, 99));
          $.itm0 = "⟦i02672⟧";
          $.itmk0 = "Y";
          $.itme0 = 1;
          $.itms0 = 1;
          $.itmsk0 = "z";
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.itemget(R.slot($, "data"));
        } else if (R.bool((R.cmp($.dice, 90) < 0))) {
          R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022218⟫</span>⟪022226⟫<br>");
          R.modify(R.slot($, "log"), ".", "⟪022227⟫<br>");
          if (R.bool(R.eq(c.objects.position($.wep, "modified"), false, true))) {
            $.wep = (R.str($.wep) + R.str("⟦m00005⟧"));
          }
          $.gain = R.copy(c.f.ceil(R.arithmetic($.wepe, "/", 200)));
          if (R.bool((R.bool(!R.eq($.club, 24)) || R.bool(!R.eq($.weps, $.nosta, true))))) {
            R.modify(R.slot($, "weps"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.gain))) : $.gain));
          }
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        } else {
          R.modify(R.slot($, "log"), ".", "<span class='lime'>⟪022218⟫</span>⟪022226⟫<br>");
          R.modify(R.slot($, "log"), ".", "⟪022228⟫<br>");
          if (R.bool(R.eq(c.objects.position($.wep, "modified"), false, true))) {
            $.wep = (R.str($.wep) + R.str("⟦m00005⟧"));
          }
          $.gain = R.copy(c.f.ceil(R.arithmetic($.wepe, "/", 200)));
          R.modify(R.slot($, "wepe"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.gain))) : $.gain));
          $.itm = "";
          $.itmk = "";
          $.itme = 0;
          $.itms = 0;
          $.itmsk = "";
        }
      } else if (R.bool(R.eq($.itm, "⟦i00401⟧"))) {
        if (R.bool(R.eq($.club, 21))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n            ⟪022229⟫<br>\n            ⟪022230⟫<br>\n            ⟪022231⟫<br>\n            ⟪022232⟫<br></span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022233⟫</span><br>");
          return null;
        } else if (R.bool((R.bool(!R.bool($.weps)) || R.bool(!R.bool($.wepe))))) {
          R.modify(R.slot($, "log"), ".", "⟪020062⟫<br>");
          return null;
        }
        if (R.bool(!R.eq(c.f.strpos($.wepsk, "j"), false, true))) {
          R.modify(R.slot($, "log"), ".", "⟪022182⟫<br>");
          return null;
        }
        $.dice = R.copy(c.f.rand(0, 99));
        $.dice2 = R.copy(c.f.rand(0, 99));
        $.skill = R.dict(["WP", R.copy($.wp), "WK", R.copy($.wk), "WG", R.copy($.wg), "WC", R.copy($.wc), "WD", R.copy($.wd), "WF", R.copy($.wf)]);
        $.skill_advanced = R.dict(["WJ", R.copy($.wg), "WB", R.copy($.wc)]);
        c.f.arsort(R.slot($, "skill"));
        $.skill_keys = R.copy(c.f.array_keys($.skill));
        $.skill_advanced_keys = R.copy(c.f.array_keys($.skill_advanced));
        $.nowsk = R.copy(c.f.substr($.wepk, 0, 2));
        if (R.bool((R.cmp(c.f.strlen($.wepk), 2) > 0))) {
          $.subsk = (R.str("W") + R.str(R.at($.wepk, 2)));
        }
        $.maxsk = R.copy(R.at($.skill_keys, 0));
        if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.in_array($.nowsk, $.skill_advanced_keys))) && R.bool(!R.eq(R.at($.skill, $.nowsk), R.at($.skill, $.maxsk))))) && R.bool((R.bool(!R.bool($.subsk)) || R.bool((R.bool((R.bool(!R.bool(!R.bool($.subsk))) && R.bool(!R.bool(c.f.in_array($.subsk, $.skill_advanced_keys))))) && R.bool(!R.eq(R.at($.skill, $.subsk), R.at($.skill, $.maxsk))))))))) || R.bool((R.bool(c.f.in_array($.nowsk, $.skill_advanced_keys)) && R.bool((R.cmp(R.at($.skill_advanced, $.nowsk), 1200) < 0)))))) && R.bool((R.cmp($.dice, 30) < 0))))) {
          $.wepk = R.copy(c.f.substr_replace($.wepk, $.maxsk, 0, 2));
          $.kind=event("modType",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',weapon:$.wep,stat:'<span class="yellow">'+R.str("⟪016418⟫")+'</span>'});
        } else if (R.bool((R.bool(!R.eq($.weps, $.nosta)) && R.bool((R.cmp($.dice2, 70) < 0))))) {
          $.gain = R.copy(c.f.ceil(R.arithmetic($.wepe, "/", 2)));
          R.modify(R.slot($, "weps"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.gain))) : $.gain));
          $.kind=event("modDurable",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',weapon:$.wep,stat:'<span class="yellow">'+R.str("⟪007659⟫")+'</span>'});
        } else {
          $.gain = R.copy(c.f.ceil(R.arithmetic($.wepe, "/", 2)));
          R.modify(R.slot($, "wepe"), "+", (R.bool(R.eq($.club, 24)) ? c.f.diceroll(c.f.max(0, R.int($.gain))) : $.gain));
          $.kind=event("modAttack",{tool:'<span class="yellow">'+R.str($.itm)+'</span>',weapon:$.wep,stat:'<span class="yellow">'+R.str("⟪002956⟫")+'</span>'});
        }
        R.modify(R.slot($,"log"),".",$.kind+"<br>");
        c.f.addnews($.now, "newwep", $.name, $.itm, $.wep, $.nick);
        if (R.bool(R.eq(c.objects.position($.wep, "modified"), false, true))) {
          $.wep = (R.str($.wep) + R.str("⟦m00005⟧"));
        }
        R.increment(R.slot($, "itms"), -1, true);
      } else if (R.bool((R.bool(R.eq($.itm, "⟦i02021⟧")) || R.bool(R.eq($.itm, "⟦i02020⟧"))))) {
        R.alias(R.slot($, "cmd"), R.slot(c.globals, "cmd"));
        R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
        if (R.bool(R.eq($.club, 21))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022190⟫</span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"glitchb\">\n            ⟪022236⟫<br>\n            ⟪022237⟫<br>\n            ⟪022238⟫<br>\n            ⟪022239⟫<br></span><br>");
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪022240⟫</span><br>");
          return null;
        }
        $.cmd = (R.str((R.str("<input type=\"hidden\" name=\"mode\" value=\"item\"><input type=\"hidden\" name=\"usemode\" value=\"qianghua\"><input type=\"hidden\" name=\"itmp\" value=\"") + R.str($.itmn))) + R.str("\">⟪022241⟫<br><input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl(\"menu\"); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br><br>"));
        _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.i)))], "Z"), false, true)) && R.bool(R.eq(c.objects.position($[R.str((R.str("itm") + R.str($.i)))], "jewel"), false, true))))) {
            R.modify(R.slot($, "cmd"), ".", (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("<input type=\"radio\" name=\"command\" id=\"itm") + R.str($.i))) + R.str("\" value=\"itm"))) + R.str($.i))) + R.str("\"><a onclick=sl(\"itm"))) + R.str($.i))) + R.str("\"); href=\"javascript:void(0);\" >"))) + R.str((R.str($[R.str((R.str("itm") + R.str($.i)))]) + "/" + R.str($[R.str((R.str("itme") + R.str($.i)))]) + "/" + R.str($[R.str((R.str("itms") + R.str($.i)))]))))) + R.str("</a><br>")));
            $.flag = true;
          }
        }
        R.modify(R.slot($, "cmd"), ".", "<br><br><input type=\"button\" onclick=\"postCmd('gamecmd','command.php');\" value=\"⟪011508⟫\">");
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪022243⟫DA☆ZE<br><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "⟪022244⟫<span class=\"yellow\">\"⟪022245⟫\"</span>.");
        }
        return null;
      } else if (R.bool(R.eq($.itm, "⟦i00588⟧"))) {
        $.flag = false;
        _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.i)))], "🍎"), false, true))) {
            if (R.bool((R.cmp($.wk, 120) >= 0))) {
              R.modify(R.slot($,"log"),".","⟪022246⟫<br>"+event("peelExpert",{fruit:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>',result:'<span class="yellow">'+R.str("⟪022248⟫")+'</span>'})+"<br>⟪022249⟫"+"<br>");
              $[R.str((R.str("itm") + R.str($.i)))] = "⟪022248⟫";
              R.modify(R.slot($, R.str((R.str("itme") + R.str($.i)))), "*", c.f.rand(2, 4));
              R.modify(R.slot($, R.str((R.str("itms") + R.str($.i)))), "*", c.f.rand(3, 5));
              $[R.str((R.str("itmsk") + R.str($.i)))] = "";
              $.flag = true;
              R.increment(R.slot($, "wk"), 1, true);
            } else {
              R.modify(R.slot($,"log"),".",event("peelWaste",{fruit:'<span class="yellow">'+R.str($["itm"+R.str($.i)])+'</span>'})+"<br>⟪022252⟫"+"<br>");
              $.brackets_arr = R.list(["☆☆", "★★", "〖〗", "【】", "『』", "「」", "✦✦", "☾☽", "☼☼", "■■"]);
              $.if_brackets = 0;
              const _loop3Source = $.brackets_arr;
              _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                c.tick();
                $.brackets = R.copy(_loop3Source[_loop3Key]);
                if (R.bool(R.eq((R.str(c.f.mb_substr($[R.str((R.str("itm") + R.str($.i)))], 0, 1)) + R.str(c.f.mb_substr($[R.str((R.str("itm") + R.str($.i)))], (-R.num(1))))), $.brackets, true))) {
                  $.if_brackets = 1;
                  $[R.str((R.str("itm") + R.str($.i)))] = (R.str((R.str(c.f.mb_substr($[R.str((R.str("itm") + R.str($.i)))], 0, (-R.num(1)))) + R.str("⟪022253⟫"))) + R.str(c.f.mb_substr($[R.str((R.str("itm") + R.str($.i)))], (-R.num(1)))));
                  break _loop3;
                }
              }
              if (R.bool(R.eq($.if_brackets, 0))) {
                $[R.str((R.str("itm") + R.str($.i)))] = (R.str($[R.str((R.str("itm") + R.str($.i)))]) + R.str("⟪022253⟫"));
              }
              $[R.str((R.str("itmk") + R.str($.i)))] = "TN";
              R.modify(R.slot($, R.str((R.str("itms") + R.str($.i)))), "*", c.f.rand(2, 4));
              $[R.str((R.str("itmsk") + R.str($.i)))] = "";
              $.flag = true;
              R.increment(R.slot($, "wk"), 1, true);
            }
            break _loop2;
          }
          if (R.bool(R.eq($.flag, true))) {
            break _loop2;
          }
        }
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", "⟪022254⟫<br>");
        } else {
          $.dice = R.copy(c.f.rand(1, 5));
          if (R.bool(R.eq($.dice, 1))) {
            R.modify(R.slot($,"log"),".",event("bladeDull",{tool:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0));
          }
        }
      } else {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item.xharmer_mod.php")), $, true, false);
        c.f.item_xharmer_mod($.itmn, R.slot($, "data"));
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
