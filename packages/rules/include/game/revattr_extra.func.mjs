import {asActor,duelOpening,target,defeated,duelDamage,possessive} from "../../../engine/combat-text.mjs"
import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/revattr_extra.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  {
    c.declare("revattr\\attr_extra_19_crimson", function rule_revattr_attr_extra_19_crimson(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool((R.bool((R.bool(R.eq(R.at($.pd, "type"), 19)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00032⟧")))) && R.bool(!R.eq(R.at($.pa, "wep_kind"), R.at($.pd, "wep_kind"))))) && R.bool(R.eq($.phase, "defend"))))) {
          R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("battleCrimson",{name:"⟦n00032⟧",whose:possessive(R.at($.pa,"nm"))}))+'</span>'+"<br>");
          return 0;
        }
        if (R.bool((R.bool((R.bool(R.eq(R.at($.pa, "type"), 19)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00032⟧")))) && R.bool(R.eq($.phase, "attack"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019553⟫~”<br></span>");
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00194⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 6));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019555⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "w");
              c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "u");
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019556⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019557⟫</span><br>");
            }
          }
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00195⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 8));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019558⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              $.damage = R.copy(c.f.min((R.num(R.at($.pd, "hp")) - R.num(1)), c.f.round((R.num(R.at($.pd, "mhp")) * R.num(0.5)))));
              $.damage = R.copy(c.f.binglai_absorb(R.slot($, "pd"), $.damage));
              R.modify(R.child(R.slot($, "pd"), "hp"), "-", $.damage);
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019559⟫</span><br>");
              R.modify(R.slot($,"log"),".",event("crimsonHeart",{damage:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019562⟫</span><br>");
            }
          }
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00196⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 4));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019563⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              $.wdamage = R.copy(c.f.rand(5, 40));
              c.f.weapon_loss(R.slot($, "pd"), $.wdamage, 1, 1);
              c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "a");
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019564⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019568⟫</span><br>");
            }
          }
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00197⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 4));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019569⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              R.child(R.slot($, "pd"), "sp").value = R.copy(c.f.max(0, (R.num(R.at($.pd, "sp")) - R.num(250))));
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019570⟫</span><br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019571⟫</span><br>");
            }
          }
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00198⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 6));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019572⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              $.damage = R.copy(c.f.binglai_absorb(R.slot($, "pd"), 1107));
              R.modify(R.child(R.slot($, "pd"), "hp"), "-", $.damage);
              R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("bossStrike",{strike:"⟪019573⟫",damage:'<span class="red">'+R.str($.damage)+'</span>'}))+'</span>'+"<br>");
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019574⟫</span><br>");
            }
          }
          if (R.bool(!R.eq(R.at($.pa, "wep"), "⟦i00199⟧"))) {
            $.event_dice = R.copy(c.f.rand(1, 6));
            R.modify(R.slot($, "log"), ".", "<span class=\"neonred\">⟪019575⟫</span><br>");
            if (R.bool(R.eq($.event_dice, 1))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019576⟫</span><br>");
              $.adamage = R.copy(c.f.rand(5, 40));
              const _loop1Source = R.list(["arb", "arh", "ara", "arf"]);
              _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
                c.tick();
                $.ar = R.copy(_loop1Source[_loop1Key]);
                if (R.bool(!R.bool(!R.bool($[R.str((R.str($.ar) + R.str("s")))])))) {
                  c.f.armor_hurt(R.slot($, "pd"), $.ar, $.adamage, 1);
                }
              }
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪019577⟫</span><br>");
            }
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_19_azure", function rule_revattr_attr_extra_19_azure(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
        R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 19)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00033⟧"))))) {
          $.id = R.copy(R.at($.pd, "pid"));
          $.dice = R.copy(c.f.diceroll(100));
          $.ttr = "⟦i00202⟧";
          $.ttr2 = "⟦i00203⟧";
          $.ttr3 = "⟦i00204⟧";
          $.rpls = R.copy(R.at($.pa, "pls"));
          if (R.bool((R.cmp($.dice, 5) < 0))) {
            $.rpls = R.copy(c.f.rand(1, 33));
          }
          $.le = (R.num(R.add(c.f.diceroll(200), R.at($.pa, "mhp"))) - R.num(100));
          if (R.bool((R.cmp($.le, 1001) > 0))) {
            $.le = 1001;
          }
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.id) + "', '" + R.str($.rpls) + "')"));
          $.le = (R.num(R.add(c.f.rand(1, 200), R.at($.pa, "final_damage"))) - R.num(100));
          if (R.bool((R.cmp($.le, 2000) > 0))) {
            $.le = 2000;
          }
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr2) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.id) + "', '" + R.str($.rpls) + "')"));
          $.le = R.copy(c.f.rand(1, R.at($.pa, "hp")));
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "maptrap (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str($.ttr3) + "', 'TO', '" + R.str($.le) + "', '1', '" + R.str($.id) + "', '" + R.str($.rpls) + "')"));
          R.modify(R.slot($, "log"), ".", "⟪019547⟫<br>");
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_efox", function rule_revattr_attr_extra_89_efox(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00034⟧"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019578⟫</span><br>\n\t\t\t<span class=\"neonblue\">⟪019579⟫~”</span><br>");
          $.dice = R.copy(c.f.diceroll(1024));
          if (R.bool((R.cmp($.dice, 126) <= 0))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str("⟪023174⟫")+'</span>'+"<br>"+'<span class="neonblue">'+R.str(event("minaTake",{item:'<span class="red">'+R.str(R.at($.pd,"wep"))+'</span>'}))+'</span>'+"<br>");
            R.child(R.slot($, "pa"), "wep").value = R.copy(R.at($.pd, "wep"));
            R.child(R.slot($, "pa"), "wepk").value = R.copy(R.at($.pd, "wepk"));
            R.child(R.slot($, "pa"), "wepsk").value = R.copy(R.at($.pd, "wepsk"));
            R.child(R.slot($, "pa"), "wepe").value = R.copy(R.at($.pd, "wepe"));
            R.child(R.slot($, "pa"), "weps").value = R.copy(R.at($.pd, "weps"));
            R.put($.pa,"weppara",R.copy(R.at($.pd,"weppara")??""));
            c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
          } else if (R.bool((R.cmp($.dice, 635) <= 0))) {
            $.dice2 = R.copy(c.f.rand(1, 5));
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str("⟪023175⟫")+'</span>'+"<br>"+'<span class="neonblue">'+R.str(event("minaFile",{item:'<span class="red">'+R.str(R.at($.pd,"wep"))+'</span>',slot:'<span class="red">'+R.str($.dice2)+'</span>'})+"<br>⟪019586⟫~”")+'</span>'+"<br>");
            R.child(R.slot($, "pa"), (R.str("itm") + R.str($.dice2))).value = R.copy(R.at($.pd, "wep"));
            R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.dice2))).value = R.copy(R.at($.pd, "wepk"));
            R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.dice2))).value = R.copy(R.at($.pd, "wepsk"));
            R.child(R.slot($, "pa"), (R.str("itme") + R.str($.dice2))).value = R.copy(R.at($.pd, "wepe"));
            R.child(R.slot($, "pa"), (R.str("itms") + R.str($.dice2))).value = R.copy(R.at($.pd, "weps"));
            R.put($.pa,"itmpara"+$.dice2,R.copy(R.at($.pd,"weppara")??""));
          } else if (R.bool((R.cmp($.dice, 1024) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019587⟫</span><br>\n\t\t\t\t<span class=\"neonblue\">⟪019588⟫~”<br>\n\t\t\t\t⟪019586⟫~”</span><br>");
            _loop2: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              if (R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str("itms") + R.str($.i))))))) {
                R.child(R.slot($, "pa"), (R.str("itm") + R.str($.i))).value = R.copy(R.at($.pd, (R.str("itm") + R.str($.i))));
                R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.i))).value = R.copy(R.at($.pd, (R.str("itmk") + R.str($.i))));
                R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.i))).value = R.copy(R.at($.pd, (R.str("itmsk") + R.str($.i))));
                R.child(R.slot($, "pa"), (R.str("itme") + R.str($.i))).value = R.copy(R.at($.pd, (R.str("itme") + R.str($.i))));
                R.child(R.slot($, "pa"), (R.str("itms") + R.str($.i))).value = R.copy(R.at($.pd, (R.str("itms") + R.str($.i))));
                R.put($.pa,"itmpara"+$.i,R.copy(R.at($.pd,"itmpara"+$.i)??"")); R.put($.pd,"itmpara"+$.i,"");
                R.child(R.slot($, "pd"), (R.str("itm") + R.str($.i))).value = R.copy((R.child(R.slot($, "pd"), (R.str("itmk") + R.str($.i))).value = R.copy((R.child(R.slot($, "pd"), (R.str("itmsk") + R.str($.i))).value = ""))));
                R.child(R.slot($, "pd"), (R.str("itme") + R.str($.i))).value = R.copy((R.child(R.slot($, "pd"), (R.str("itms") + R.str($.i))).value = 0));
              }
            }
          } else {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019589⟫</span><br>\n\t\t\t\t<span class=\"neonblue\">⟪019590⟫</span><br>");
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_bookworm", function rule_revattr_attr_extra_89_bookworm(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool(R.eq(R.at($.pd, "type"), 89))) {
          $.rp_up = 0;
          $.dmg_p = (-R.num(1));
          if (R.bool(R.eq(R.at($.pd, "name"), "⟦n00038⟧"))) {
            if (R.bool(R.eq($.phase, "rp"))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019528⟫</span><br>");
              if (R.bool((R.cmp(R.at($.pa, "rp"), 0) < 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"glitch1\">⟪023178⟫</span><br>");
                R.child(R.slot($, "pa"), "rp").value = 1;
              }
              $.dice = R.copy(c.f.diceroll(444));
              if (R.bool((R.cmp($.dice, 200) <= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
              }
              $.rp_up = R.copy($.dice);
            } else if (R.bool(R.eq($.phase, "defend"))) {
              if (R.bool((R.cmp(R.at($.pa, "original_dmg"), 400) > 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019531⟫<br>⟪019532⟫</span><br>");
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019533⟫</span><br>");
                $.dmg_p = 0.005;
              }
            }
          }
          if (R.bool(R.eq(R.at($.pd, "name"), "⟦n00099⟧"))) {
            if (R.bool(R.eq($.phase, "rp"))) {
              $.dice = R.copy(c.f.diceroll(1777));
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019534⟫</span><br>");
              if (R.bool((R.cmp(R.at($.pa, "rp"), 0) < 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"glitch1\">⟪023178⟫</span><br>");
                R.child(R.slot($, "pa"), "rp").value = 1;
              }
              if (R.bool((R.cmp($.dice, 200) <= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019529⟫</span><br>");
              } else if (R.bool((R.cmp($.dice, 400) <= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019530⟫</span><br>");
              } else {
                R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019535⟫</span><br>");
              }
              $.rp_up = R.copy($.dice);
            } else if (R.bool(R.eq($.phase, "defend"))) {
              if (R.bool((R.cmp(R.at($.pa, "original_dmg"), 400) > 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019536⟫<br>⟪019532⟫</span><br>");
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019533⟫</span><br>");
                $.dmg_p = 0.005;
              }
            }
          }
          if (R.bool(R.eq(R.at($.pd, "name"), "⟦n00100⟧"))) {
            if (R.bool(R.eq($.phase, "rp"))) {
              $.dice = R.copy(c.f.rand(1777, 4888));
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019537⟫</span><br>");
              if (R.bool((R.cmp(R.at($.pa, "rp"), 0) < 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"glitch1\">⟪023178⟫</span><br>");
                R.child(R.slot($, "pa"), "rp").value = 1;
              }
              R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019538⟫</span><br>");
              $.rp_up = R.add(R.at($.pa, "rp"), $.dice);
            }
          }
          if (R.bool((R.bool(R.eq($.phase, "rp")) && R.bool((R.cmp($.rp_up, 0) > 0))))) {
            c.f.rpup_rev(R.slot($, "pa"), $.rp_up);
          }
          if (R.bool((R.bool(R.eq($.phase, "defend")) && R.bool((R.cmp($.dmg_p, 0) > 0))))) {
            return $.dmg_p;
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_100lifecat", function rule_revattr_attr_extra_89_100lifecat(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00035⟧"))))) {
          if (R.bool((R.cmp(R.at($.pa, "lvl"), 255) < 0))) {
            R.increment(R.child(R.slot($, "pa"), "lvl"), 1, true);
          }
          if (R.bool((R.cmp(R.at($.pa, "rage"), 255) < 0))) {
            R.increment(R.child(R.slot($, "pa"), "rage"), 1, true);
          }
        } else if (R.bool((R.bool(R.eq(R.at($.pd, "type"), 89)) && R.bool(R.eq(R.at($.pd, "name"), "⟦n00035⟧"))))) {
          if (R.bool((R.cmp(R.at($.pd, "lvl"), 255) < 0))) {
            R.increment(R.child(R.slot($, "pd"), "lvl"), 1, true);
          }
          if (R.bool((R.cmp(R.at($.pd, "rage"), 255) < 0))) {
            R.increment(R.child(R.slot($, "pd"), "rage"), 1, true);
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_cagedbird", function rule_revattr_attr_extra_89_cagedbird(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00036⟧"))))) {
          if (R.bool((R.cmp(R.at($.pa, "statusa"), 3) < 0))) {
            $.continue_flag = 0;
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019591⟫</span><br>");
            $.dice = R.copy(c.f.diceroll(20));
            if (R.bool((R.cmp($.dice, 14) >= 0))) {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019592⟫</span><br>");
              $.dice2 = R.copy(c.f.rand(1, 20));
              if (R.bool((R.cmp($.dice2, 10) <= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019593⟫</span><br>");
                $.gain = (R.num(R.at($.pd, "hp")) * R.num(0.3));
              } else if (R.bool((R.cmp($.dice2, 19) <= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪019594⟫</span><br>");
                $.gain = (R.num(R.at($.pd, "hp")) * R.num(0.65));
              } else if (R.bool((R.cmp($.dice2, 20) >= 0))) {
                R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪019595⟫</span><br>");
                $.gain = (R.num(R.at($.pd, "hp")) - R.num(1));
                R.child(R.slot($, "pd"), "def").value = R.add(R.at($.pd, "def"), (R.num($.gain) * R.num(0.25)));
              }
              R.child(R.slot($, "pa"), "hp").value = R.add(R.at($.pa, "hp"), (R.num($.gain) * R.num(30)));
              R.child(R.slot($, "pa"), "mhp").value = R.add(R.at($.pa, "mhp"), (R.num($.gain) * R.num(30)));
              R.child(R.slot($, "pa"), "msp").value = R.add(R.at($.pa, "msp"), (R.num($.gain) * R.num(30)));
              R.child(R.slot($, "pd"), "hp").value = R.copy(c.f.round((R.num(R.at($.pd, "hp")) - R.num($.gain))));
              R.child(R.slot($, "pd"), "rp").value = R.copy(c.f.round((R.num(R.at($.pd, "rp")) - R.num($.gain))));
              $.continue_flag = 1;
            } else {
              R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023179⟫</span><br>");
            }
          }
          if (R.bool((R.bool((R.cmp(R.at($.pa, "msp"), 5003) > 0)) && R.bool(R.eq(R.at($.pa, "statusa"), 0))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023180⟫</span><br>");
            R.child(R.slot($, "pa"), "statusa").value = 1;
            R.child(R.slot($, "pa"), "mhp").value = (R.num(R.at($.pa, "mhp")) * R.num(5));
            R.child(R.slot($, "pa"), "hp").value = (R.num(R.at($.pa, "hp")) * R.num(5));
            R.child(R.slot($, "pa"), "wf").value = (R.num(R.at($.pa, "wf")) * R.num(5));
            R.child(R.slot($, "pa"), "att").value = (R.num(R.at($.pa, "att")) * R.num(5));
            R.child(R.slot($, "pa"), "def").value = (R.num(R.at($.pa, "def")) * R.num(5));
          } else if (R.bool((R.bool((R.cmp(R.at($.pa, "msp"), 13377) > 0)) && R.bool(R.eq(R.at($.pa, "statusa"), 1))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023181⟫</span><br>");
            R.child(R.slot($, "pa"), "statusa").value = 2;
            R.child(R.slot($, "pa"), "mhp").value = (R.num(R.at($.pa, "mhp")) * R.num(10));
            R.child(R.slot($, "pa"), "hp").value = (R.num(R.at($.pa, "hp")) * R.num(10));
            R.child(R.slot($, "pa"), "wf").value = (R.num(R.at($.pa, "wf")) * R.num(10));
            R.child(R.slot($, "pa"), "att").value = (R.num(R.at($.pa, "att")) * R.num(10));
            R.child(R.slot($, "pa"), "def").value = (R.num(R.at($.pa, "def")) * R.num(10));
          } else if (R.bool((R.bool((R.cmp(R.at($.pa, "msp"), 33777) > 0)) && R.bool(R.eq(R.at($.pa, "statusa"), 2))))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023182⟫</span><br>");
            R.child(R.slot($, "pa"), "statusa").value = 3;
            R.child(R.slot($, "pa"), "mhp").value = (R.num(R.at($.pa, "mhp")) * R.num(30));
            R.child(R.slot($, "pa"), "hp").value = (R.num(R.at($.pa, "hp")) * R.num(30));
            R.child(R.slot($, "pa"), "wf").value = (R.num(R.at($.pa, "wf")) * R.num(30));
            R.child(R.slot($, "pa"), "att").value = (R.num(R.at($.pa, "att")) * R.num(30));
            R.child(R.slot($, "pa"), "def").value = (R.num(R.at($.pa, "def")) * R.num(30));
            R.child(R.slot($, "pa"), "name").value = R.copy((R.child(R.slot($, "pa"), "nm").value = "⟦n00243⟧"));
          }
          if (R.bool($.continue_flag)) {
            return (-R.num(1));
          }
        }
        return 0;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_walksheep", function rule_revattr_attr_extra_89_walksheep(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00037⟧"))))) {
          $.event_dice = R.copy(c.f.diceroll(99));
          if (R.bool((R.cmp($.event_dice, 30) >= 0))) {
            R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019600⟫</span><br>");
            $.damage = R.copy(c.f.rand(5, 40));
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pd, "wepe")))) && R.bool(!R.eq(R.at($.pd, "wepk"), "WN"))))) {
              R.modify(R.slot($,"log"),".",event("ramWeapon",{item:'<span class="red">'+R.str(R.at($.pd,"wep"))+'</span>',amount:'<span class="red">'+R.str($.damage)+'</span>'})+"<br>");
              $.loss_flag = R.copy(c.f.weapon_loss(R.slot($, "pd"), $.damage, 1, 1));
              if (R.bool((R.cmp($.loss_flag, 0) < 0))) {
                R.child(R.slot($, "pa"), "money").value = R.add(R.at($.pa, "money"), (R.num($.damage) * R.num(120)));
              }
            }
            const _loop3Source = R.list(["arb", "arh", "ara", "arf"]);
            _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
              c.tick();
              $.ar = R.copy(_loop3Source[_loop3Key]);
              if (R.bool(!R.bool(!R.bool(R.lookup($.pd, (R.str($.ar) + R.str("s"))))))) {
                $.loss_flag = R.copy(c.f.armor_hurt(R.slot($, "pd"), $.ar, $.damage, 1));
                if (R.bool((R.cmp($.loss_flag, 0) < 0))) {
                  R.child(R.slot($, "pa"), "money").value = R.add(R.at($.pa, "money"), (R.num($.damage) * R.num(60)));
                }
              }
            }
            $.w_money = R.add($.w_money, (R.num($.damage) * R.num(30)));
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "a");
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "f");
            R.modify(R.slot($,"log"),".",event("ramHit",{wrist:'<span class="red">'+R.str(event("ramWrist",{}))+'</span>',feet:'<span class="red">'+R.str(event("ramFeet",{}))+'</span>'})+"<br>");
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_extra_89_minibee", function rule_revattr_attr_extra_89_minibee(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active","phase"], [0,1]);
      if (_args.length <= 3) $.phase = 0;
      try {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        if (R.bool((R.bool(R.eq(R.at($.pa, "type"), 89)) && R.bool(R.eq(R.at($.pa, "name"), "⟦n00039⟧"))))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"neonblue\">⟪019605⟫</span><br>");
          $.dice = R.copy(c.f.diceroll(4));
          if (R.bool(R.eq($.dice, 0))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("beeStatus",{strike:"⟪019606⟫",damage:'<span class="red">'+R.str(250)+'</span>',status:'<span class="red">'+R.str("⟪001581⟫")+'</span>'}))+'</span>'+"<br>");
            $.dmg = 250;
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "e");
          } else if (R.bool(R.eq($.dice, 1))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("beeStatus",{strike:"⟪019608⟫",damage:'<span class="red">'+R.str(250)+'</span>',status:'<span class="red">'+R.str("⟪003507⟫")+'</span>'}))+'</span>'+"<br>");
            $.dmg = 250;
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "w");
          } else if (R.bool(R.eq($.dice, 2))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("beeStatus",{strike:"⟪019609⟫",damage:'<span class="red">'+R.str(250)+'</span>',status:'<span class="red">'+R.str(event("beeFire",{}))+'</span>'}))+'</span>'+"<br>");
            $.dmg = 250;
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "u");
          } else if (R.bool(R.eq($.dice, 3))) {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("beeStatus",{strike:"⟪019611⟫",damage:'<span class="red">'+R.str(250)+'</span>',status:'<span class="red">'+R.str("⟪001616⟫")+'</span>'}))+'</span>'+"<br>");
            $.dmg = 250;
            c.f["revattr\\get_inf_rev"](R.slot($, "pd"), "p");
          } else {
            R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("bossStrike",{strike:"⟪019612⟫",damage:'<span class="red">'+R.str(550)+'</span>'}))+'</span>'+"<br>");
            $.dmg = 550;
          }
          return $.dmg;
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    c.declare("revattr\\attr_ach53_check", function rule_revattr_attr_ach53_check(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["pa","pd","active"], [0,1]);
      try {
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, "arbs")))) && R.bool(R.eq(R.at($.pa, "arb"), "⟦i00730⟧"))))) {
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.pa, "clbpara", true), "achvars", true), "ach503")))) && R.bool(R.eq(R.at(R.at(R.at(R.at($.pa, "clbpara"), "achvars"), "ach503"), "a"), R.at($.pd, "pid")))))) {
            R.modify(R.child(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach503"), "t"), "+", 1);
          } else {
            R.child(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach503"), "a").value = R.copy(R.at($.pd, "pid"));
            R.child(R.child(R.child(R.child(R.slot($, "pa"), "clbpara"), "achvars"), "ach503"), "t").value = 1;
          }
        }
        return null;
        return null;
      } finally { R.release($); }
    });
    if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
      c.exit("Access Denied");
    }
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
  }
  return 1;
}
