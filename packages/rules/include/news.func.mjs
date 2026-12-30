import {event} from "../../engine/events.mjs"
const paint=(color,text)=>'<span class="'+color+'">'+text+'</span>'
const clock=($)=>event("newsClock",{hour:$.hour,minute:$.min,second:$.sec})
// BUFFALO · include/news.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("nparse_news", function rule_nparse_news(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["start","range"]);
    if (_args.length <= 0) $.start = 0;
    if (_args.length <= 1) $.range = 0;
    try {
      R.alias(R.slot($, "week"), R.slot(c.globals, "week"));
      R.alias(R.slot($, "nowep"), R.slot(c.globals, "nowep"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "lwinfo"), R.slot(c.globals, "lwinfo"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "wthinfo"), R.slot(c.globals, "wthinfo"));
      R.alias(R.slot($, "typeinfo"), R.slot(c.globals, "typeinfo"));
      R.alias(R.slot($, "exdmginf"), R.slot(c.globals, "exdmginf"));
      R.alias(R.slot($, "newslimit"), R.slot(c.globals, "newslimit"));
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.range = R.copy((R.bool(R.eq($.range, 0)) ? $.newslimit : $.range));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "newsinfo ORDER BY nid DESC LIMIT " + R.str($.start) + "," + R.str($.range))));
      $.newsinfo = "<ul>";
      $.nday = 0;
      $.old_nicknews = R.dict([
        "teammake", R.list(["b", "c"]),
        "teamjoin", R.list(["b", "c"]),
        "teamquit", R.list(["b", "c"]),
        "newgm", "d",
        "newpc", "d",
        "hack", "b",
        "hack2", "b",
        "csl_wthchange", "c",
        "csl_hack", "b",
        "csl_addarea", "b",
        "song", "d"
      ]);
      _loop1: while (R.bool(($.news0 = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        $.time = R.copy(R.at($.news0, "time"));
        $.news = R.copy(R.at($.news0, "news"));
        $.a = R.copy(R.at($.news0, "a"));
        $.b = R.copy(R.at($.news0, "b"));
        $.c = R.copy(R.at($.news0, "c"));
        $.d = R.copy(R.at($.news0, "d"));
        $.e = R.copy(R.at($.news0, "e"));
        ((_items2) => {
          $.sec = R.copy(R.at(_items2, 0));
          $.min = R.copy(R.at(_items2, 1));
          $.hour = R.copy(R.at(_items2, 2));
          $.day = R.copy(R.at(_items2, 3));
          $.month = R.copy(R.at(_items2, 4));
          $.year = R.copy(R.at(_items2, 5));
          $.wday = R.copy(R.at(_items2, 6));
          return _items2;
        })(R.copy(c.f.explode(",", c.f.date("s,i,H,j,n,Y,w", $.time))));
        if (R.bool(!R.eq($.day, $.nday))) {
          R.modify(R.slot($, "newsinfo"), ".", "<span class=\"evergreen\"><B>"+event("newsDay",{month:R.str($.month),day:R.str($.day),weekday:R.str(R.at($.week,$.wday))})+"</B></span><br>");
          $.nday = R.copy($.day);
        }
        const _loop3Source = $.hplsinfo;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.hgroup = _loop3Key;
          $.hpls = R.copy(_loop3Source[_loop3Key]);
          R.modify(R.slot($, "plsinfo"), "+", $.hpls);
        }
        if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.news, "death"), false, true)) && R.bool(!R.eq($.news, "death28", true)))) && R.bool(($.d != null))))) {
          $.d = R.copy(c.f.parse_nameinfo_desc($.d));
        }
        if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.news, "senditem"), false, true)) || R.bool(!R.eq(c.f.strpos($.news, "poison"), false, true)))) || R.bool(!R.eq(c.f.strpos($.news, "trap"), false, true)))) || R.bool(!R.eq(c.f.strpos($.news, "wth"), false, true)))) || R.bool(!R.eq(c.f.strpos($.news, "newwep"), false, true)))) || R.bool(!R.eq(c.f.strpos($.news, "song"), false, true)))) || R.bool(!R.eq(c.f.strpos($.news, "present"), false, true)))) && R.bool(($.c != null))))) {
          $.c = R.copy(c.f.parse_nameinfo_desc($.c));
        }
        if (R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.news, "mix"), false, true)) || R.bool(!R.eq(c.f.strpos($.news, "duelkey"), false, true)))) || R.bool(R.eq(c.f.strpos($.news, "depot"), 0, true)))) && R.bool(($.b != null))))) {
          $.b = R.copy(c.f.parse_nameinfo_desc($.b));
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.old_nicknews, $.news))))) {
          $.name = R.copy((R.bool(c.f.is_array(R.at($.old_nicknews, $.news))) ? R.at(R.at($.old_nicknews, $.news), 0) : "a"));
          $.nick = R.copy((R.bool(c.f.is_array(R.at($.old_nicknews, $.news))) ? R.at(R.at($.old_nicknews, $.news), 1) : R.at($.old_nicknews, $.news)));
          if (R.bool((R.bool(!R.bool(!R.bool($[R.str($.nick)]))) || R.bool(R.eq($[R.str($.nick)], 0))))) {
            $[R.str($.nick)] = R.copy(c.f.titles_get_desc($[R.str($.nick)], 1));
          }
          $[R.str($.name)] = (R.str((R.str($[R.str($.nick)]) + R.str(" "))) + R.str($[R.str($.name)]));
          R.remove($, "name");
          R.remove($, "nick");
        }
        $.ruleset_news_html = null;
        if (R.bool(c.f.function_exists("ruleset_format_news_hook"))) {
          $.ruleset_news_html = R.copy(c.f.ruleset_format_news_hook($.news, $.time, $.a, $.b, $.c, $.d, $.e));
        }
        if (R.bool(!R.eq($.ruleset_news_html, null, true))) {
          R.modify(R.slot($, "newsinfo"), ".", $.ruleset_news_html);
        } else if (R.bool(R.eq($.news, "newgame"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsStart",{round:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "newroomgame"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsRoomStart",{room:R.str($.b),round:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "gameover"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsEnd",{round:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "roomgameover"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsRoomEnd",{room:R.str($.b),round:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "newpc"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsArrival",{player:R.str($.a),badge:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "newgm"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsStaffArrival",{player:R.str($.a),badge:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "teammake"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsCreate",{player:R.str($.b),team:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "teamjoin"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsJoin",{player:R.str($.b),team:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "teamquit"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsLeave",{player:R.str($.b),team:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "senditem"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsGive",{player:R.str($.a),item:paint("yellow",R.str($.c)),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "addarea"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsZones"));
          $.alist = R.copy(c.f.explode("_", $.a));
          const _loop4Source = $.alist;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.ar = R.copy(_loop4Source[_loop4Key]);
            R.modify(R.slot($, "newsinfo"), ".", (R.str(R.at($.plsinfo, $.ar)) + " "));
          }
          R.modify(R.slot($, "newsinfo"), ".", "<span class=\"yellow\">"+event("newsWeather",{weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "hack"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsHack",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "hack2"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsAid",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "combo"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsBrawl")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "comboupdate"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsThreshold",{target:R.str($.a),deaths:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "duel"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsDuel")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end0"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsError")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end1"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsWipe")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end2"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsWinner",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end3"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsRelease",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end4"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsEmpty")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end5"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsNuke",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end6"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsStopped")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "end7"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"minirainbow\">"+event("newsDecouple",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "revival"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsRebirth",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "aurora_revival"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsAurora",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "wth18_revival"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsOrbs",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "death"), 0, true))) {
          if (R.bool((R.bool(!R.bool(!R.bool($.a))) && R.bool(!R.eq(c.f.strpos($.a, "|"), false, true))))) {
            $.arr = R.copy(c.f.explode("|", $.a));
            $.old_a = R.copy(R.at($.arr, 1));
            $.a = (R.str((R.str(c.f.titles_get_desc(R.at($.arr, 0), 1)) + R.str(" "))) + R.str(R.at($.arr, 1)));
            R.remove($, "arr");
          }
          if (R.bool((R.bool(!R.bool(!R.bool($.c))) && R.bool(!R.eq(c.f.strpos($.c, "|"), false, true))))) {
            $.arr = R.copy(c.f.explode("|", $.c));
            $.c = (R.str((R.str(c.f.titles_get_desc(R.at($.arr, 0), 1)) + R.str(" "))) + R.str(R.at($.arr, 1)));
            R.remove($, "arr");
          }
          if (R.bool(R.eq($.news, "death11"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsForbidden",{victim:paint("yellow",R.str($.a)),place:R.str(R.at($.plsinfo,$.c)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death12"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsPoisoned",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death13"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsAccident",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death14"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsHackDeath",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death15"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsErased",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death16"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSSS",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death17"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsHail",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death18"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsBurn",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death20"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsFist",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),attack:paint("red",R.str($.nowep))}));
          } else if (R.bool(R.eq($.news, "death21"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsBlunt",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death22"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsBlade",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool((R.bool(R.eq($.news, "death23")) || R.bool(R.eq($.news, "death60"))))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsShot",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death24"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsThrow",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death25"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsMine",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death29"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSpirit",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death39"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsBacklash",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death26"))) {
            if (R.bool($.c)) {
              R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsPoisonMeal",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),food:paint("red",R.str($.d))}));
            } else {
              R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsBadMeal",{victim:paint("yellow",R.str($.a)),food:paint("red",R.str($.d))}));
            }
          } else if (R.bool(R.eq($.news, "death27"))) {
            if (R.bool((R.bool($.c) && R.bool(!R.eq($.c, " "))))) {
              R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsTrapDeath",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),trap:paint("red",R.str($.d))}));
            } else {
              R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsStrayTrap",{victim:paint("yellow",R.str($.a)),trap:paint("red",R.str($.d))}));
            }
          } else if (R.bool(R.eq($.news, "death28"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsMishap",{victim:paint("yellow",R.str($.a)),cause:paint("yellow",R.str($.d))}));
          } else if (R.bool(R.eq($.news, "death30"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSwitch",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death31"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsL5",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death32"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsAfk",{place:paint("red",R.str(R.at($.plsinfo,$.c))),victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death33"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsDrill",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death34"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsMutation",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death35"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsRelief",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death36"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsCut",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death37"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsHead",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death38"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsRescue",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death40"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsPillar",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death42"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsEscape",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death44"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsPower",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death45"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsFragment",{victim:paint("yellow",R.str($.a))}));
          } else if (R.bool(R.eq($.news, "death50"))) {
            R.modify(R.slot($, "newsinfo"), ".", "<li><span class=\"rainbow\">"+clock($)+event("newsSacrifice",{victim:paint("yellow",R.str($.a))})+"</span>");
          } else if (R.bool(R.eq($.news, "death61"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSkull",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death62"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsAnchor",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"purple\">",close:"</span>"}));
          } else if (R.bool(R.eq($.news, "death51"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSnack",{victim:paint("yellow",R.str($.a)),food:paint("yellow",R.str($.d)),attacker:paint("purple",R.str($.c))}));
          } else {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsUnknown",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\"red\">",close:"</span>"}));
          }
          if (R.bool(!R.bool(($.old_a != null)))) {
            $.old_a = R.copy($.a);
          }
          if (R.bool($.b)) {
            $.dname = (R.str((R.str(R.at($.typeinfo, $.b)) + R.str(" "))) + R.str($.old_a));
          } else {
            $.dname = (R.str((R.str(R.at($.typeinfo, 0)) + R.str(" "))) + R.str($.old_a));
          }
          R.remove($, "old_a");
          if (R.bool(!R.bool($.e))) {
            R.modify(R.slot($, "newsinfo"), ".", "<span class=\"yellow\">"+event("newsSilent",{name:R.str($.dname)})+"</span><br>\n");
          } else {
            R.modify(R.slot($, "newsinfo"), ".", "<span class=\"yellow\">"+event("newsWords",{name:R.str($.dname),words:R.str($.e)})+"</span><br>\n");
          }
        } else if (R.bool((R.bool(R.eq($.news, "c25_hide")) || R.bool(R.eq($.news, "c25_trip"))))) {
          $.a = R.copy(c.f.htmlspecialchars($.a, c.constant("ENT_QUOTES"), "UTF-8"));
          $.b = R.copy(c.f.htmlspecialchars($.b, c.constant("ENT_QUOTES"), "UTF-8"));
          $.c = R.copy(c.f.htmlspecialchars($.c, c.constant("ENT_QUOTES"), "UTF-8"));
          $.d = R.int($.d);
          if (R.bool(R.eq($.news, "c25_hide"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"purple\">"+event("newsBite",{player:R.str($.a),item:R.str($.c),other:R.str($.b),damage:R.str($.d)})+"</span><br>\n");
          } else {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"purple\">"+event("newsWire",{player:R.str($.a),item:R.str($.c),other:R.str($.b)})+"</span><br>\n");
          }
        } else if (R.bool(R.eq($.news, "poison"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"purple\">"+event("newsPoisonFood",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "trap"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsTrap",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "trapmiss"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsAvoid",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "trapdef"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsBlock",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "duelkey"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsDuelKey",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "corpseclear"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsClear",{player:R.str($.a),count:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "corpsegather"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsGather",{player:R.str($.a),count:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "wthchange"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsChange",{player:R.str($.a),item:R.str($.c),weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "wthfail"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsNoChange",{player:R.str($.a),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "wth18end"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"grey\">"+event("newsOrbsEnd")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "syswthchg"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsMiracleWeather",{weather:R.str(R.at($.wthinfo,$.a))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "sysaddarea"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsMiracleZone")+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "syshackchg"))) {
          if (R.bool($.a)) {
            $.hackword = "⟪024448⟫";
            $.class = "lime";
          } else {
            $.hackword = "⟪024449⟫";
            $.class = "yellow";
          }
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\""+$.class+"\">"+event("newsMiracleLift",{result:R.str($.hackword)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "sysgschg"))) {
          if (R.bool(R.eq($.a, 20))) {
            $.chgword = "⟪024451⟫";
            $.class = "lime";
          } else if (R.bool(R.eq($.a, 30))) {
            $.chgword = "⟪024452⟫";
            $.class = "yellow";
          } else if (R.bool(R.eq($.a, 40))) {
            $.chgword = "⟪024453⟫";
            $.class = "red";
          } else if (R.bool(R.eq($.a, 50))) {
            $.chgword = "⟪024454⟫";
            $.class = "red";
          } else {
            $.chgword = "⟪024455⟫";
            $.class = "red";
          }
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\""+$.class+"\">"+event("newsMiraclePhase",{phase:R.str($.chgword)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "newwep"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsModify",{player:R.str($.a),tool:R.str($.b),item:paint("yellow",R.str($.c))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "newwep2"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsEnhance",{player:R.str($.a),tool:R.str($.b),item:paint("yellow",R.str($.c))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "itemmix"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsCraft",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "syncmix"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSynchro",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "overmix"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsXyz",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "mixfail"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsCardFail",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "npcmove"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsMove",{player:R.str($.a),other:paint("yellow",R.str($.b))})+"<br>\n");
        } else if (R.bool(R.eq($.news, "song"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSong",{player:paint("yellow",R.str($.a)),place:paint("yellow",R.str($.b)),song:paint("red",R.str($.c))})+"<br>\n");
        } else if (R.bool(R.eq($.news, "songshot"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsSongShot",{player:R.str($.a),other:R.str($.b),damage:R.str($.c),result:R.str($.d)})+"<br>\n");
        } else if (R.bool(R.eq($.news, "sunisshining"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"gold\">"+event("newsSun",{player:R.str($.a),place:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "itembuy"))) {
          R.modify(R.slot($, "newsinfo"), ".", "");
        } else if (R.bool(R.eq($.news, "damage"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+'<span class="clan">'+R.str($.a)+'</span><br>\n');
        } else if (R.bool(R.eq($.news, "alive"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+event("newsWish",{player:paint("yellow",R.str($.a)),highlight:"<span class=\"yellow\">",close:"</span>"})+"<br>\n");
        } else if (R.bool(R.eq($.news, "delcp"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsClearBody",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "cstick"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsClub",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "fireseed_recruit"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsRecruit",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "editpc"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsRemodel",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "suisidefail"))) {
          R.modify(R.slot($, "newsinfo"), ".", "<li><font style=\"background:url(img/backround4.gif) repeat-x\"><span class=\"red\">"+clock($)+event("newsH173",{player:R.str($.a)})+"</span></font><br>\n");
        } else if (R.bool(R.eq($.news, "inf"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsInflict",{player:R.str($.a),other:R.str($.b),effect:R.str(R.at($.exdmginf,$.c))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "addnpc"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsInvasion",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "addnpcs"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsReinforcements",{count:R.str($.b),player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "yinchui_bomb"))) {
          if (R.bool(R.eq($.a, "⟦n00224⟧", true))) {
            $.bomb_pls = R.copy((R.bool((R.bool((R.bool(($.b != null)) && R.bool(!R.eq($.b, "", true)))) && R.bool((R.bool((R.lookup(R.lookup($.hplsinfo, 3, true), R.int($.b)) != null)) || R.bool((R.lookup($.plsinfo, R.int($.b)) != null)))))) ? (R.str((R.str("【") + R.str((R.lookup(R.lookup($.hplsinfo, 3, true), R.int($.b), true) ?? R.at($.plsinfo, R.int($.b)))))) + R.str("】")) : "⟪007155⟫"));
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsPhosphor",{place:R.str($.bomb_pls)})+"</span><br>\n");
          } else {
            $.bomb_actor = R.copy((R.bool(!R.bool(!R.bool($.a))) ? $.a : "⟦n00216⟧"));
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsFirework",{player:R.str($.bomb_actor)})+"</span><br>\n");
          }
        } else if (R.bool(R.eq($.news, "hongmu_retreat"))) {
          $.retreat_pls = R.copy((R.bool((R.bool((R.bool(($.b != null)) && R.bool(!R.eq($.b, "", true)))) && R.bool((R.lookup($.plsinfo, R.int($.b)) != null)))) ? ("【" + R.str(R.at($.plsinfo, R.int($.b))) + "】") : "⟪024480⟫"));
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsRetreat",{place:R.str($.retreat_pls)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "dissociation_enter"))) {
          $.enter_who = R.copy((R.bool(!R.bool(!R.bool($.a))) ? $.a : "⟪024483⟫"));
          $.enter_mode = R.copy((R.bool(R.eq($.b, "true", true)) ? "<span class=\"red\">⟪024484⟫</span>" : "⟪024485⟫"));
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsEnter",{player:R.str($.enter_who),city:R.str($.enter_mode)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "animal_strip"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsStrip",{player:R.str($.a),other:R.str($.b),skill:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "kiko_wander_off"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsWander",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "erc_luck_revive"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsFortune",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "dissociation_p1"))) {
          $.extra_txt = R.int($.d) ? event(R.int($.d)>0?"newsTimeGained":"newsTimeLost",{seconds:Math.abs(R.int($.d))}):"";
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsEcho",{player:R.str($.a),echo:R.str($.b),time:R.str($.extra_txt),place:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(c.f.in_array($.news, R.list(["jiaotou_challenge", "jiaotou_final", "retro_jiaotou", "dissociation_final"]), true))) {
          $.ending_news = R.dict([
            "jiaotou_challenge", (R.str((R.bool(!R.bool(!R.bool($.a))) ? (R.str($.a) + R.str("⟪024500⟫")) : "")) + R.str("⟪024501⟫")),
            "jiaotou_final", "⟪024502⟫",
            "retro_jiaotou", "⟪024503⟫",
            "dissociation_final", "⟪024504⟫"
          ]);
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+'<span class="yellow">'+R.str(R.at($.ending_news,$.news))+'</span><br>\n');
        } else if (R.bool(R.eq($.news, "secphase"))) {
          if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsIbis",{player:R.str($.a)})+"</span><br>\n");
          } else {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsPhantoms",{player:R.str($.a)})+"</span><br>\n");
          }
        } else if (R.bool(R.eq($.news, "thiphase"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsReliefPhase",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "dfphase"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsDarkPhase",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "dfsecphase"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSeal",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "key0"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSmall",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "key1"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsFirst",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "key2"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSecond",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "key3"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSeeds",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "fsmove"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSeedsMove",{player:R.str($.a),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "keyuu"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsChallenge",{player:R.str($.a),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "evonpc"))) {
          if (R.bool(R.eq($.a, "⟦n00024⟧"))) {
            $.nword = paint("lime",event("newsDarkForm",{player:R.str($.c),first:R.str($.a),next:R.str($.b)}));
          } else if (R.bool(R.eq($.a, "⟦n00239⟧"))) {
            $.nword = paint("lime",event("newsLaikaForm",{player:R.str($.c),first:R.str($.a),next:R.str($.b)}));
          } else {
            $.nword = paint("lime",event("newsSecondForm",{player:R.str($.c),first:R.str($.a),next:R.str($.b)}));
          }
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+R.str($.nword)+'<br>\n');
        } else if (R.bool(R.eq($.news, "notworthit"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsRegret",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "npcplatformusage"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsIdentity",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "present"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsPresent",{player:R.str($.a),gift:R.str($.b),item:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "emix_success"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsCombine",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "emix_failed"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsFail",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "gpost"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"sienna\">"+event("newsSponsor",{player:R.str($.a),recipient:R.str($.c),count:R.str($.e),item:R.str($.b),place:R.str(R.at($.plsinfo,$.d))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "gpost_success"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"sienna\">"+event("newsDelivered",{player:R.str($.a),recipient:R.str($.c),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "gpost_failed"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"sienna\">"+event("newsStolen",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "depot_save"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"grey\">"+event("newsStore",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "depot_load"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"grey\">"+event("newsTake",{player:R.str($.a),item:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "loot_depot"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"grey\">"+event("newsLoot",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "cdestroy"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsDispose",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "cesplit"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"red\">"+event("newsRefine",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "ctozombie"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"mtgblack\">"+event("newsGolem",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "csl_wthchange"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"orange\">"+event("newsConsoleWeather",{player:R.str($.a),weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "csl_hack"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"orange\">"+event("newsConsoleHack",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "csl_addarea"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"orange\">"+event("newsConsoleZone",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "set_proto", true))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"clan\">"+event("newsHangar",{player:R.str($.a)})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "ask_"), 0, true))) {
          $.ask = R.copy(c.f.substr($.news, 4));
          $.aname = R.copy(R.at(R.at($.cskills, $.ask), "name"));
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"lime\">"+event("newsSkill",{player:R.str($.a),skill:paint("yellow",R.str($.aname))})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "bsk_"), 0, true))) {
          $.bsk = R.copy(c.f.substr($.news, 4));
          $.bname = R.copy(R.at(R.at($.cskills, $.bsk), "name"));
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"clan\">"+event("newsBattle",{player:R.str($.a),other:R.str($.b),skill:paint("yellow",R.str($.bname))})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "getsk_"), 0, true))) {
          $.bsk = R.copy(c.f.substr($.news, 6));
          $.bname = R.copy(R.at(R.at($.cskills, $.bsk), "name"));
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsBook",{player:R.str($.a),item:R.str($.b),skill:paint("lime",R.str($.bname))})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "inssk_"), 0, true))) {
          $.bsk = R.copy(c.f.substr($.news, 6));
          $.skname = R.copy(R.at(R.at($.cskills, $.b), "name"));
          if (R.bool(R.eq($.bsk, "failed"))) {
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsStudyFail",{player:R.str($.a),skill:R.str($.skname)})+"</span><br>\n");
          } else {
            $.bname = R.copy(R.at(R.at($.cskills, $.bsk), "name"));
            R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsStudy",{player:R.str($.a),skill:R.str($.skname),learned:paint("lime",R.str($.bname))})+"</span><br>\n");
          }
        } else if (R.bool(R.eq(c.f.strpos($.news, "mercmove"), 0, true))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsMerc",{player:R.str($.a),other:R.str($.b),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\n");
        } else if (R.bool(R.eq(c.f.strpos($.news, "mercleave"), 0, true))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"yellow\">"+event("newsDismiss",{player:R.str($.a),other:R.str($.b)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "sparklemove"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"mtgred\">"+event("newsSpark",{player:R.str($.a),other:R.str($.b),place:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "sparklerevival"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"mtggreen\">"+event("newsSave",{player:R.str($.a),place:R.str($.c)})+"</span><br>\n");
        } else if (R.bool(R.eq($.news, "flash_toy_glitch"))) {
          R.modify(R.slot($, "newsinfo"), ".", '<li>'+clock($)+"<span class=\"clan\">"+event("newsGlitch",{player:R.str($.a)})+"</span><br>\n");
        } else {
          R.modify(R.slot($, "newsinfo"), ".", ("<li>" + R.str($.time) + "," + R.str($.news) + "," + R.str($.a) + "," + R.str($.b) + "," + R.str($.c) + "," + R.str($.d) + "<br>\n"));
        }
      }
      R.modify(R.slot($, "newsinfo"), ".", "</ul>");
      return $.newsinfo;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
