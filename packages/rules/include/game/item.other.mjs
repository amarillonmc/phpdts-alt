import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/item.other.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("item_fireworks", function rule_item_fireworks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      $.rank = 0;
      if (R.bool(R.eq(c.objects.position($.itm, "seed1"), 0, true))) {
        $.rank = 1;
      } else if (R.bool(R.eq(c.objects.position($.itm, "seed2"), 0, true))) {
        $.rank = 2;
      } else if (R.bool(R.eq(c.objects.position($.itm, "seed3"), 0, true))) {
        $.rank = 3;
      } else if (R.bool(R.eq(c.objects.position($.itm, "seed4"), 0, true))) {
        $.rank = 4;
      } else if (R.bool(R.eq(c.objects.position($.itm, "seed5"), 0, true))) {
        $.rank = 5;
      } else {
        $.rank = 0;
      }
      if (R.bool(R.eq($.rank, 0))) {
        R.modify(R.slot($,"log"),".",event("codeRenew",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        $.hp = R.copy($.mhp);
        $.sp = R.copy($.msp);
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
          if (R.bool((R.cmp($.itms, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
            $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
            $.itme = R.copy(($.itms = 0));
          }
        }
      } else if (R.bool(R.eq($.itmk, "🎆H"))) {
        if (R.bool(R.eq($.rank, 1))) {
          $.gainmax = R.copy(c.f.round((R.num($.mhp) * R.num(0.51))));
        } else if (R.bool(R.eq($.rank, 2))) {
          $.gainmax = R.copy(c.f.round((R.num($.mhp) * R.num(1.08))));
        } else if (R.bool(R.eq($.rank, 3))) {
          $.gainmax = R.copy(c.f.round((R.num($.mhp) * R.num(2.33))));
        } else if (R.bool(R.eq($.rank, 4))) {
          $.gainmax = R.copy(c.f.round((R.num($.mhp) * R.num(5.73))));
        } else {
          $.gainmax = "∞";
        }
        R.child(R.slot($, "clbpara"), "fireseedMaxHPRecover").value = R.copy($.gainmax);
        if (R.bool(!R.eq($.gainmax, "∞", true))) {
          $.addsp = R.copy((R.bool((R.cmp((R.num($.msp) - R.num($.sp)), $.itme) < 0)) ? (R.num($.msp) - R.num($.sp)) : $.itme));
          if (R.bool((R.cmp($.addsp, 0) > 0))) {
            R.modify(R.slot($, "sp"), "+", $.addsp);
          } else {
            $.addsp = 0;
          }
          $.addhp = R.copy((R.bool((R.cmp((R.num(R.add($.mhp, $.gainmax)) - R.num($.hp)), $.itme) < 0)) ? (R.num(R.add($.mhp, $.gainmax)) - R.num($.hp)) : $.itme));
          if (R.bool((R.cmp($.addhp, 0) > 0))) {
            R.modify(R.slot($, "hp"), "+", $.addhp);
          } else {
            $.addhp = 0;
          }
          if (R.bool((R.cmp($.addhp, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+"⟪021839⟫"+($.addsp>0?"<br>"+event("codeOnlyStamina",{sp:'<span class="yellow">'+R.str($.addsp)+'</span>'}):"")+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeTooWeak"))+'</span>'+"<br>");
          } else {
            $.gainless = (R.num(R.add($.mhp, $.gainmax)) - R.num($.hp));
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeRestore",{hp:'<span class="yellow">'+R.str($.addhp)+'</span>',sp:'<span class="yellow">'+R.str($.addsp)+'</span>'})+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeCharge",{amount:$.gainless})+"<br>"+event("codeChargeWarning"))+'</span>'+"<br>");
            if (R.bool((R.cmp($.gainless, $.itme) < 0))) {
              R.modify(R.slot($, "log"), ".", "<br><span class=\"redseed\">⟪021846⟫<br>\n\t\t\t\t⟪021847⟫<br>\n\t\t\t\t⟪021848⟫<br></span>");
            }
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
              if (R.bool((R.cmp($.itms, 0) <= 0))) {
                R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
                $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
                $.itme = R.copy(($.itms = 0));
              }
            }
          }
        } else {
          $.addsp = R.copy((R.bool((R.cmp((R.num($.msp) - R.num($.sp)), $.itme) < 0)) ? (R.num($.msp) - R.num($.sp)) : $.itme));
          if (R.bool((R.cmp($.addsp, 0) > 0))) {
            R.modify(R.slot($, "sp"), "+", $.addsp);
          } else {
            $.addsp = 0;
          }
          $.addhp = R.copy($.itme);
          R.modify(R.slot($, "hp"), "+", $.addhp);
          R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeRestore",{hp:'<span class="yellow">'+R.str($.addhp)+'</span>',sp:'<span class="yellow">'+R.str($.addsp)+'</span>'})+"<br>");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
            if (R.bool((R.cmp($.itms, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
              $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
              $.itme = R.copy(($.itms = 0));
            }
          }
        }
      } else if (R.bool(R.eq($.itmk, "🎆V"))) {
        if (R.bool(R.eq($.rank, 1))) {
          $.gainmax = 201;
        } else if (R.bool(R.eq($.rank, 2))) {
          $.gainmax = 502;
        } else if (R.bool(R.eq($.rank, 3))) {
          $.gainmax = 2003;
        } else if (R.bool(R.eq($.rank, 4))) {
          $.gainmax = 8011;
        } else {
          $.gainmax = "∞";
        }
        R.child(R.slot($, "clbpara"), "fireseedmaxProfGain").value = R.copy($.gainmax);
        if (R.bool(!R.eq($.gainmax, "∞", true))) {
          $.addw = R.copy($.itme);
          R.modify(R.child(R.slot($, "clbpara"), "fireseedmaxProfAdd"), "+", $.addw);
          if (R.bool((R.cmp((R.num(R.at($.clbpara, "fireseedmaxProfGain")) - R.num(R.at($.clbpara, "fireseedmaxProfAdd"))), 0) > 0))) {
            R.modify(R.slot($, "wp"), "+", $.addw);
            R.modify(R.slot($, "wk"), "+", $.addw);
            R.modify(R.slot($, "wg"), "+", $.addw);
            R.modify(R.slot($, "wc"), "+", $.addw);
            R.modify(R.slot($, "wd"), "+", $.addw);
            R.modify(R.slot($, "wf"), "+", $.addw);
          } else {
            $.addw = 0;
          }
          if (R.bool((R.cmp($.addw, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+"⟪021849⟫"+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeTooWeak"))+'</span>'+"<br>");
          } else {
            $.gainless = (R.num(R.at($.clbpara, "fireseedmaxProfGain")) - R.num(R.at($.clbpara, "fireseedmaxProfAdd")));
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeSkill",{amount:'<span class="yellow">'+R.str($.addw)+'</span>'})+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeSkillCap",{amount:$.gainless}))+'</span>'+"<br>");
            if (R.bool((R.cmp($.gainless, $.itme) < 0))) {
              R.modify(R.slot($, "log"), ".", "<br><span class=\"redseed\">⟪021846⟫<br>\n\t\t\t\t⟪021847⟫<br>\n\t\t\t\t⟪021848⟫<br></span>");
            }
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
              if (R.bool((R.cmp($.itms, 0) <= 0))) {
                R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
                $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
                $.itme = R.copy(($.itms = 0));
              }
            }
          }
        } else {
          $.addw = R.copy($.itme);
          R.modify(R.slot($, "wp"), "+", $.addw);
          R.modify(R.slot($, "wk"), "+", $.addw);
          R.modify(R.slot($, "wg"), "+", $.addw);
          R.modify(R.slot($, "wc"), "+", $.addw);
          R.modify(R.slot($, "wd"), "+", $.addw);
          R.modify(R.slot($, "wf"), "+", $.addw);
          R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeSkill",{amount:'<span class="yellow">'+R.str($.addw)+'</span>'})+"<br>");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
            if (R.bool((R.cmp($.itms, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
              $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
              $.itme = R.copy(($.itms = 0));
            }
          }
        }
      } else if (R.bool(R.eq($.itmk, "🎆O"))) {
        if (R.bool(R.eq($.rank, 1))) {
          $.gainmax = 1001;
        } else if (R.bool(R.eq($.rank, 2))) {
          $.gainmax = 3002;
        } else if (R.bool(R.eq($.rank, 3))) {
          $.gainmax = 5003;
        } else if (R.bool(R.eq($.rank, 4))) {
          $.gainmax = 8008;
        } else {
          $.gainmax = "∞";
        }
        R.child(R.slot($, "clbpara"), "fireseedmaxHPGain").value = R.copy($.gainmax);
        if (R.bool(!R.eq($.gainmax, "∞", true))) {
          $.addmhp = R.copy($.itme);
          R.modify(R.child(R.slot($, "clbpara"), "fireseedmaxHPAdd"), "+", $.addmhp);
          if (R.bool((R.cmp((R.num(R.at($.clbpara, "fireseedmaxHPGain")) - R.num(R.at($.clbpara, "fireseedmaxHPAdd"))), 0) > 0))) {
            R.modify(R.slot($, "mhp"), "+", $.addmhp);
          } else {
            $.addmhp = 0;
          }
          if (R.bool((R.cmp($.addmhp, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+"⟪021849⟫"+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeTooWeak"))+'</span>'+"<br>");
          } else {
            $.gainless = (R.num(R.at($.clbpara, "fireseedmaxHPGain")) - R.num(R.at($.clbpara, "fireseedmaxHPAdd")));
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeMax",{amount:'<span class="yellow">'+R.str($.addmhp)+'</span>'})+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeMaxCap",{amount:$.gainless}))+'</span>'+"<br>");
            if (R.bool((R.cmp($.gainless, $.itme) < 0))) {
              R.modify(R.slot($, "log"), ".", "<br><span class=\"redseed\">⟪021846⟫<br>\n\t\t\t\t⟪021847⟫<br>\n\t\t\t\t⟪021848⟫<br></span>");
            }
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
              if (R.bool((R.cmp($.itms, 0) <= 0))) {
                R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
                $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
                $.itme = R.copy(($.itms = 0));
              }
            }
          }
        } else {
          $.addmhp = R.copy($.itme);
          R.modify(R.slot($, "mhp"), "+", $.addmhp);
          R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeMax",{amount:'<span class="yellow">'+R.str($.addmhp)+'</span>'})+"<br>");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
            if (R.bool((R.cmp($.itms, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
              $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
              $.itme = R.copy(($.itms = 0));
            }
          }
        }
      } else if (R.bool(R.eq($.itmk, "🎆D"))) {
        if (R.bool(R.eq($.rank, 1))) {
          $.gainmax = 1001;
        } else if (R.bool(R.eq($.rank, 2))) {
          $.gainmax = 3002;
        } else if (R.bool(R.eq($.rank, 3))) {
          $.gainmax = 5003;
        } else if (R.bool(R.eq($.rank, 4))) {
          $.gainmax = 8008;
        } else {
          $.gainmax = "∞";
        }
        R.child(R.slot($, "clbpara"), "fireseedmaxDefGain").value = R.copy($.gainmax);
        if (R.bool(!R.eq($.gainmax, "∞", true))) {
          $.adddef = R.copy($.itme);
          R.modify(R.child(R.slot($, "clbpara"), "fireseedmaxDefAdd"), "+", $.adddef);
          if (R.bool((R.cmp((R.num(R.at($.clbpara, "fireseedmaxDefGain")) - R.num(R.at($.clbpara, "fireseedmaxDefAdd"))), 0) > 0))) {
            R.modify(R.slot($, "def"), "+", $.adddef);
          } else {
            $.adddef = 0;
          }
          if (R.bool((R.cmp($.adddef, 0) <= 0))) {
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+"⟪021849⟫"+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeTooWeak"))+'</span>'+"<br>");
          } else {
            $.gainless = (R.num(R.at($.clbpara, "fireseedmaxDefGain")) - R.num(R.at($.clbpara, "fireseedmaxDefAdd")));
            R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeDef",{amount:'<span class="yellow">'+R.str($.adddef)+'</span>'})+"<br><br>"+'<span class="blueseed">'+R.str("⟪021838⟫<br>"+event("codeDefCap",{amount:$.gainless}))+'</span>'+"<br>");
            if (R.bool((R.cmp($.gainless, $.itme) < 0))) {
              R.modify(R.slot($, "log"), ".", "<br><span class=\"redseed\">⟪021846⟫<br>\n\t\t\t\t⟪021847⟫<br>\n\t\t\t\t⟪021848⟫<br></span>");
            }
            if (R.bool(!R.eq($.itms, $.nosta))) {
              R.increment(R.slot($, "itms"), -1, true);
              if (R.bool((R.cmp($.itms, 0) <= 0))) {
                R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
                $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
                $.itme = R.copy(($.itms = 0));
              }
            }
          }
        } else {
          $.adddef = R.copy($.itme);
          R.modify(R.slot($, "def"), "+", $.adddef);
          R.modify(R.slot($,"log"),".",event("codeSwallow",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>"+event("codeDef",{amount:'<span class="yellow">'+R.str($.adddef)+'</span>'})+"<br>");
          if (R.bool(!R.eq($.itms, $.nosta))) {
            R.increment(R.slot($, "itms"), -1, true);
            if (R.bool((R.cmp($.itms, 0) <= 0))) {
              R.modify(R.slot($,"log"),".",event("codeEmbers",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
              $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
              $.itme = R.copy(($.itms = 0));
            }
          }
        }
      } else if (R.bool(R.eq($.itmk, "🎆B"))) {
        R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        $.oitm = R.copy($.itm);
        $.oitmk = R.copy($.itmk);
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        c.include(c.f.config("randomFS", $.gamecfg), $, true, false);
        $.dice = R.copy(c.f.diceroll(1000));
        if (R.bool((R.cmp($.dice, 420) <= 0))) {
          $.itemflag = R.copy($.lesserdata);
        } else if (R.bool((R.cmp($.dice, 740) <= 0))) {
          $.itemflag = R.copy($.item);
        } else if (R.bool((R.cmp($.dice, 927) <= 0))) {
          $.itemflag = R.copy($.constructs);
        } else if (R.bool((R.cmp($.dice, 998) <= 0))) {
          $.itemflag = R.copy($.material);
        } else {
          $.itemflag = R.copy($.sundata);
          R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "gacha_ssr"), "+", 1);
        }
        if (R.bool($.itemflag)) {
          $.itemflag = R.copy($.itemflag);
          $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.itemflag)) - R.num(1))));
          ((_items1) => {
            $.in = R.copy(R.at(_items1, 0));
            $.ik = R.copy(R.at(_items1, 1));
            $.ie = R.copy(R.at(_items1, 2));
            $.is = R.copy(R.at(_items1, 3));
            $.isk = R.copy(R.at(_items1, 4));
            return _items1;
          })(R.copy(R.at($.itemflag, $.rand)));
        }
        if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
        }
        $.itm0 = R.copy($.in);
        $.itmk0 = R.copy($.ik);
        $.itme0 = R.copy($.ie);
        $.itms0 = R.copy($.is);
        $.itmsk0 = R.copy($.isk);
        if (R.bool(($.itemflag = R.copy($.sundata)))) {
          c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget(R.slot($, "data"));
      } else if (R.bool(R.eq($.itmk, "🎆C"))) {
        R.modify(R.slot($,"log"),".",event("giftOpen",{box:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
        $.oitm = R.copy($.itm);
        $.oitmk = R.copy($.itmk);
        if (R.bool(!R.eq($.itms, $.nosta))) {
          R.increment(R.slot($, "itms"), -1, true);
        }
        c.include(c.f.config("randomFSW", $.gamecfg), $, true, false);
        $.dice = R.copy(c.f.diceroll(1000));
        if (R.bool((R.cmp($.dice, 660) <= 0))) {
          $.itemflag = R.copy($.selfjoke);
        } else if (R.bool((R.cmp($.dice, 996) <= 0))) {
          $.itemflag = R.copy($.jokeonothers);
        } else {
          $.itemflag = R.copy($.superjoke);
          R.modify(R.child(R.child(R.slot($, "clbpara"), "achvars"), "gacha_ssr"), "+", 1);
        }
        if (R.bool($.itemflag)) {
          $.itemflag = R.copy($.itemflag);
          $.rand = R.copy(c.f.rand(0, (R.num(c.f.count($.itemflag)) - R.num(1))));
          ((_items2) => {
            $.in = R.copy(R.at(_items2, 0));
            $.ik = R.copy(R.at(_items2, 1));
            $.ie = R.copy(R.at(_items2, 2));
            $.is = R.copy(R.at(_items2, 3));
            $.isk = R.copy(R.at(_items2, 4));
            return _items2;
          })(R.copy(R.at($.itemflag, $.rand)));
        }
        if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool(!R.eq($.itms, $.nosta))))) {
          c.f.destory_single_item(R.slot($, "data"), $.itmn, 1);
        }
        $.itm0 = R.copy($.in);
        $.itmk0 = R.copy($.ik);
        $.itme0 = R.copy($.ie);
        $.itms0 = R.copy($.is);
        $.itmsk0 = R.copy($.isk);
        if (R.bool(($.itemflag = R.copy($.sundata)))) {
          c.f.addnews($.now, "present", $.name, $.oitm, $.in, $.nick);
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
        c.f.itemget(R.slot($, "data"));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪021860⟫<br>");
      }
      R.modify(R.child(R.slot($, "clbpara"), "fireseedAshUsage"), "+", $.rank);
      return null;
    } finally { R.release($); }
  });
  c.declare("item_other", function rule_item_other(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.extract($, $.data, c.constant("EXTR_REFS"));
      R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.itmn)))));
      R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.itmn)))));
      R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.itmn)))));
      R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.itmn)))));
      R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.itmn)))));
      if (R.bool(R.eq(c.f.strpos($.itmk, "🥚"), 0, true))) {
        $.code = R.copy(c.f.substr($.itmsk, 0, 1));
        if (R.bool(c.f.in_array($.code, R.list(["J", "s", "X", "x"]), true))) {
          if (R.bool((R.bool(!R.eq($.itmn, 0)) && R.bool(!R.bool(!R.bool($.itms0)))))) {
            R.modify(R.slot($, "log"), ".", "⟪021861⟫<br>");
            return null;
          }
          if (R.bool((R.bool(R.eq($.code, "J")) || R.bool(R.eq($.code, "s"))))) {
            R.modify(R.slot($, "log"), ".", "⟪021863⟫<br>⟪021862⟫<br>");
            $.result = R.list(["⟦i00046⟧", "ygo", 1, 1, ""]);
          } else if (R.bool(R.eq($.code, "X"))) {
            R.modify(R.slot($, "log"), ".", "⟪021863⟫<br>⟪021864⟫<br>⟪021865⟫<br>");
            $.result = R.list(["⟦i00091⟧", "Y", 1, 1, ""]);
          } else {
            R.modify(R.slot($, "log"), ".", "⟪021863⟫<br>⟪021866⟫<br>");
            $.result = R.list(["⟦i02668⟧", "HB", 65535, 1, "z"]);
          }
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
          ((_items3) => {
            R.child(R.slot($, "data"), "itm0").value = R.copy(R.at(_items3, 0));
            R.child(R.slot($, "data"), "itmk0").value = R.copy(R.at(_items3, 1));
            R.child(R.slot($, "data"), "itme0").value = R.copy(R.at(_items3, 2));
            R.child(R.slot($, "data"), "itms0").value = R.copy(R.at(_items3, 3));
            R.child(R.slot($, "data"), "itmsk0").value = R.copy(R.at(_items3, 4));
            return _items3;
          })(R.copy($.result));
          R.child(R.slot($, "data"), "itmpara0").value = "";
        } else if (R.bool((R.bool(R.eq($.code, "v")) || R.bool(R.eq($.code, "V"))))) {
          R.modify(R.slot($, "log"), ".", "⟪021868⟫<br>⟪021867⟫<br>");
          R.modify(R.slot($, "log"), ".", (R.bool(R.eq($.code, "v")) ? "⟪021869⟫<br>" : "⟪021870⟫<br>"));
          R.modify(R.slot($, "wepsk"), ".", $.code);
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
          c.f.destory_single_item(R.slot($, "data"), $.itmn);
        } else {
          R.modify(R.slot($, "log"), ".", "⟪021872⟫<br><br>⟪021871⟫<br>");
        }
        return null;
      }
      R.modify(R.slot($,"log"),".",event("toolEmpty",{item:'<span class="yellow">'+R.str($.itm)+'</span>'})+"<br>");
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
