import {unbindHint} from './messages.mjs'

// The BUFFALO branches still handle deaths, old title formats, and room
// overrides. Only substitute their final messages. The source line beside
// each expression pairs it with the original fixture in tests/reference.
const rows=[
  [57,`"<span class=\\"evergreen\\"><B>"+event("newsDay",{month:R.str($.month),day:R.str($.day),weekday:R.str(R.at($.week,$.wday))})+"</B></span><br>"`],
  [90,null],
  [92,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsStart",{round:R.str($.a)})+"</span><br>\\n"`],
  [94,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsRoomStart",{room:R.str($.b),round:R.str($.a)})+"</span><br>\\n"`],
  [96,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsEnd",{round:R.str($.a)})+"</span><br>\\n"`],
  [98,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsRoomEnd",{room:R.str($.b),round:R.str($.a)})+"</span><br>\\n"`],
  [100,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsArrival",{player:R.str($.a),badge:R.str($.b)})+"</span><br>\\n"`],
  [102,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsStaffArrival",{player:R.str($.a),badge:R.str($.b)})+"</span><br>\\n"`],
  [104,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsCreate",{player:R.str($.b),team:R.str($.a)})+"</span><br>\\n"`],
  [106,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsJoin",{player:R.str($.b),team:R.str($.a)})+"</span><br>\\n"`],
  [108,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsLeave",{player:R.str($.b),team:R.str($.a)})+"</span><br>\\n"`],
  [110,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsGive",{player:R.str($.a),item:paint("yellow",R.str($.c)),other:R.str($.b)})+"</span><br>\\n"`],
  [112,`'<li>'+clock($)+event("newsZones")`],
  [115,null],
  [117,`"<span class=\\"yellow\\">"+event("newsWeather",{weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\\n"`],
  [119,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsHack",{player:R.str($.a)})+"</span><br>\\n"`],
  [121,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsAid",{player:R.str($.a)})+"</span><br>\\n"`],
  [123,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsBrawl")+"</span><br>\\n"`],
  [125,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsThreshold",{target:R.str($.a),deaths:R.str($.b)})+"</span><br>\\n"`],
  [127,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsDuel")+"</span><br>\\n"`],
  [129,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsError")+"</span><br>\\n"`],
  [131,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsWipe")+"</span><br>\\n"`],
  [133,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsWinner",{player:R.str($.a)})+"</span><br>\\n"`],
  [135,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsRelease",{player:R.str($.a)})+"</span><br>\\n"`],
  [137,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsEmpty")+"</span><br>\\n"`],
  [139,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsNuke",{player:R.str($.a)})+"</span><br>\\n"`],
  [141,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsStopped")+"</span><br>\\n"`],
  [143,`'<li>'+clock($)+"<span class=\\"minirainbow\\">"+event("newsDecouple",{player:R.str($.a)})+"</span><br>\\n"`],
  [145,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsRebirth",{player:R.str($.a)})+"</span><br>\\n"`],
  [147,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsAurora",{player:R.str($.a)})+"</span><br>\\n"`],
  [149,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsOrbs",{player:R.str($.a)})+"</span><br>\\n"`],
  [165,`'<li>'+clock($)+event("newsForbidden",{victim:paint("yellow",R.str($.a)),place:R.str(R.at($.plsinfo,$.c)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [167,`'<li>'+clock($)+event("newsPoisoned",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [169,`'<li>'+clock($)+event("newsAccident",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [171,`'<li>'+clock($)+event("newsHackDeath",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [173,`'<li>'+clock($)+event("newsErased",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [175,`'<li>'+clock($)+event("newsSSS",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [177,`'<li>'+clock($)+event("newsHail",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [179,`'<li>'+clock($)+event("newsBurn",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [181,`'<li>'+clock($)+event("newsFist",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),attack:paint("red",R.str($.nowep))})`],
  [183,`'<li>'+clock($)+event("newsBlunt",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [185,`'<li>'+clock($)+event("newsBlade",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [187,`'<li>'+clock($)+event("newsShot",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [189,`'<li>'+clock($)+event("newsThrow",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [191,`'<li>'+clock($)+event("newsMine",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [193,`'<li>'+clock($)+event("newsSpirit",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),weapon:paint("red",R.str($.d))})`],
  [195,`'<li>'+clock($)+event("newsBacklash",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [198,`'<li>'+clock($)+event("newsPoisonMeal",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),food:paint("red",R.str($.d))})`],
  [200,`'<li>'+clock($)+event("newsBadMeal",{victim:paint("yellow",R.str($.a)),food:paint("red",R.str($.d))})`],
  [204,`'<li>'+clock($)+event("newsTrapDeath",{victim:paint("yellow",R.str($.a)),attacker:paint("yellow",R.str($.c)),trap:paint("red",R.str($.d))})`],
  [206,`'<li>'+clock($)+event("newsStrayTrap",{victim:paint("yellow",R.str($.a)),trap:paint("red",R.str($.d))})`],
  [209,`'<li>'+clock($)+event("newsMishap",{victim:paint("yellow",R.str($.a)),cause:paint("yellow",R.str($.d))})`],
  [211,`'<li>'+clock($)+event("newsSwitch",{victim:paint("yellow",R.str($.a))})`],
  [213,`'<li>'+clock($)+event("newsL5",{victim:paint("yellow",R.str($.a))})`],
  [215,`'<li>'+clock($)+event("newsAfk",{place:paint("red",R.str(R.at($.plsinfo,$.c))),victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [217,`'<li>'+clock($)+event("newsDrill",{victim:paint("yellow",R.str($.a))})`],
  [219,`'<li>'+clock($)+event("newsMutation",{victim:paint("yellow",R.str($.a))})`],
  [221,`'<li>'+clock($)+event("newsRelief",{victim:paint("yellow",R.str($.a))})`],
  [223,`'<li>'+clock($)+event("newsCut",{victim:paint("yellow",R.str($.a))})`],
  [225,`'<li>'+clock($)+event("newsHead",{victim:paint("yellow",R.str($.a))})`],
  [227,`'<li>'+clock($)+event("newsRescue",{victim:paint("yellow",R.str($.a))})`],
  [229,`'<li>'+clock($)+event("newsPillar",{victim:paint("yellow",R.str($.a))})`],
  [231,`'<li>'+clock($)+event("newsEscape",{victim:paint("yellow",R.str($.a))})`],
  [233,`'<li>'+clock($)+event("newsPower",{victim:paint("yellow",R.str($.a))})`],
  [235,`'<li>'+clock($)+event("newsFragment",{victim:paint("yellow",R.str($.a))})`],
  [237,`"<li><span class=\\"rainbow\\">"+clock($)+event("newsSacrifice",{victim:paint("yellow",R.str($.a))})+"</span>"`],
  [239,`'<li>'+clock($)+event("newsSkull",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [241,`'<li>'+clock($)+event("newsAnchor",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"purple\\">",close:"</span>"})`],
  [243,`'<li>'+clock($)+event("newsSnack",{victim:paint("yellow",R.str($.a)),food:paint("yellow",R.str($.d)),attacker:paint("purple",R.str($.c))})`],
  [245,`'<li>'+clock($)+event("newsUnknown",{victim:paint("yellow",R.str($.a)),highlight:"<span class=\\"red\\">",close:"</span>"})`],
  [260,`"<span class=\\"yellow\\">"+event("newsSilent",{name:R.str($.dname)})+"</span><br>\\n"`],
  [262,`"<span class=\\"yellow\\">"+event("newsWords",{name:R.str($.dname),words:R.str($.e)})+"</span><br>\\n"`],
  [270,`'<li>'+clock($)+"<span class=\\"purple\\">"+event("newsBite",{player:R.str($.a),item:R.str($.c),other:R.str($.b),damage:R.str($.d)})+"</span><br>\\n"`],
  [272,`'<li>'+clock($)+"<span class=\\"purple\\">"+event("newsWire",{player:R.str($.a),item:R.str($.c),other:R.str($.b)})+"</span><br>\\n"`],
  [275,`'<li>'+clock($)+"<span class=\\"purple\\">"+event("newsPoisonFood",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\\n"`],
  [277,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsTrap",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\\n"`],
  [279,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsAvoid",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\\n"`],
  [281,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsBlock",{player:R.str($.a),other:R.str($.b),item:R.str($.c)})+"</span><br>\\n"`],
  [283,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsDuelKey",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [285,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsClear",{player:R.str($.a),count:R.str($.b)})+"</span><br>\\n"`],
  [287,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsGather",{player:R.str($.a),count:R.str($.b)})+"</span><br>\\n"`],
  [289,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsChange",{player:R.str($.a),item:R.str($.c),weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\\n"`],
  [291,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsNoChange",{player:R.str($.a),item:R.str($.c)})+"</span><br>\\n"`],
  [293,`'<li>'+clock($)+"<span class=\\"grey\\">"+event("newsOrbsEnd")+"</span><br>\\n"`],
  [295,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsMiracleWeather",{weather:R.str(R.at($.wthinfo,$.a))})+"</span><br>\\n"`],
  [297,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsMiracleZone")+"</span><br>\\n"`],
  [301,`'<li>'+clock($)+"<span class=\\""+$.class+"\\">"+event("newsMiracleLift",{result:R.str($.hackword)})+"</span><br>\\n"`],
  [319,`'<li>'+clock($)+"<span class=\\""+$.class+"\\">"+event("newsMiraclePhase",{phase:R.str($.chgword)})+"</span><br>\\n"`],
  [321,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsModify",{player:R.str($.a),tool:R.str($.b),item:paint("yellow",R.str($.c))})+"</span><br>\\n"`],
  [323,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsEnhance",{player:R.str($.a),tool:R.str($.b),item:paint("yellow",R.str($.c))})+"</span><br>\\n"`],
  [325,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsCraft",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [327,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSynchro",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [329,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsXyz",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [331,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsCardFail",{player:R.str($.a)})+"</span><br>\\n"`],
  [333,`'<li>'+clock($)+event("newsMove",{player:R.str($.a),other:paint("yellow",R.str($.b))})+"<br>\\n"`],
  [335,`'<li>'+clock($)+event("newsSong",{player:paint("yellow",R.str($.a)),place:paint("yellow",R.str($.b)),song:paint("red",R.str($.c))})+"<br>\\n"`],
  [337,`'<li>'+clock($)+event("newsSongShot",{player:R.str($.a),other:R.str($.b),damage:R.str($.c),result:R.str($.d)})+"<br>\\n"`],
  [339,`'<li>'+clock($)+"<span class=\\"gold\\">"+event("newsSun",{player:R.str($.a),place:R.str($.b)})+"</span><br>\\n"`],
  [342,null],
  [344,`'<li>'+clock($)+'<span class="clan">'+R.str($.a)+'</span><br>\\n'`],
  [346,`'<li>'+clock($)+event("newsWish",{player:paint("yellow",R.str($.a)),highlight:"<span class=\\"yellow\\">",close:"</span>"})+"<br>\\n"`],
  [348,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsClearBody",{player:R.str($.a)})+"</span><br>\\n"`],
  [350,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsClub",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [352,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsRecruit",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [354,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsRemodel",{player:R.str($.a)})+"</span><br>\\n"`],
  [356,`"<li><font style=\\"background:url(img/backround4.gif) repeat-x\\"><span class=\\"red\\">"+clock($)+event("newsH173",{player:R.str($.a)})+"</span></font><br>\\n"`],
  [358,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsInflict",{player:R.str($.a),other:R.str($.b),effect:R.str(R.at($.exdmginf,$.c))})+"</span><br>\\n"`],
  [360,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsInvasion",{player:R.str($.a)})+"</span><br>\\n"`],
  [362,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsReinforcements",{count:R.str($.b),player:R.str($.a)})+"</span><br>\\n"`],
  [366,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsPhosphor",{place:R.str($.bomb_pls)})+"</span><br>\\n"`],
  [369,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsFirework",{player:R.str($.bomb_actor)})+"</span><br>\\n"`],
  [373,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsRetreat",{place:R.str($.retreat_pls)})+"</span><br>\\n"`],
  [377,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsEnter",{player:R.str($.enter_who),city:R.str($.enter_mode)})+"</span><br>\\n"`],
  [379,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsStrip",{player:R.str($.a),other:R.str($.b),skill:R.str($.c)})+"</span><br>\\n"`],
  [381,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsWander",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [383,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsFortune",{player:R.str($.a)})+"</span><br>\\n"`],
  [386,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsEcho",{player:R.str($.a),echo:R.str($.b),time:R.str($.extra_txt),place:R.str($.c)})+"</span><br>\\n"`],
  [389,`'<li>'+clock($)+'<span class="yellow">'+R.str(R.at($.ending_news,$.news))+'</span><br>\\n'`],
  [392,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsIbis",{player:R.str($.a)})+"</span><br>\\n"`],
  [394,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsPhantoms",{player:R.str($.a)})+"</span><br>\\n"`],
  [397,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsReliefPhase",{player:R.str($.a)})+"</span><br>\\n"`],
  [399,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsDarkPhase",{player:R.str($.a)})+"</span><br>\\n"`],
  [401,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSeal",{player:R.str($.a)})+"</span><br>\\n"`],
  [403,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSmall",{player:R.str($.a)})+"</span><br>\\n"`],
  [405,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsFirst",{player:R.str($.a)})+"</span><br>\\n"`],
  [407,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSecond",{player:R.str($.a)})+"</span><br>\\n"`],
  [409,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSeeds",{player:R.str($.a)})+"</span><br>\\n"`],
  [411,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSeedsMove",{player:R.str($.a),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\\n"`],
  [413,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsChallenge",{player:R.str($.a),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\\n"`],
  [422,`'<li>'+clock($)+R.str($.nword)+'<br>\\n'`],
  [424,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsRegret",{player:R.str($.a)})+"</span><br>\\n"`],
  [426,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsIdentity",{player:R.str($.a)})+"</span><br>\\n"`],
  [428,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsPresent",{player:R.str($.a),gift:R.str($.b),item:R.str($.c)})+"</span><br>\\n"`],
  [430,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsCombine",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [432,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsFail",{player:R.str($.a)})+"</span><br>\\n"`],
  [434,`'<li>'+clock($)+"<span class=\\"sienna\\">"+event("newsSponsor",{player:R.str($.a),recipient:R.str($.c),count:R.str($.e),item:R.str($.b),place:R.str(R.at($.plsinfo,$.d))})+"</span><br>\\n"`],
  [436,`'<li>'+clock($)+"<span class=\\"sienna\\">"+event("newsDelivered",{player:R.str($.a),recipient:R.str($.c),item:R.str($.b)})+"</span><br>\\n"`],
  [438,`'<li>'+clock($)+"<span class=\\"sienna\\">"+event("newsStolen",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [440,`'<li>'+clock($)+"<span class=\\"grey\\">"+event("newsStore",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [442,`'<li>'+clock($)+"<span class=\\"grey\\">"+event("newsTake",{player:R.str($.a),item:R.str($.b)})+"</span><br>\\n"`],
  [444,`'<li>'+clock($)+"<span class=\\"grey\\">"+event("newsLoot",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [446,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsDispose",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [448,`'<li>'+clock($)+"<span class=\\"red\\">"+event("newsRefine",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [450,`'<li>'+clock($)+"<span class=\\"mtgblack\\">"+event("newsGolem",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [452,`'<li>'+clock($)+"<span class=\\"orange\\">"+event("newsConsoleWeather",{player:R.str($.a),weather:R.str(R.at($.wthinfo,$.b))})+"</span><br>\\n"`],
  [454,`'<li>'+clock($)+"<span class=\\"orange\\">"+event("newsConsoleHack",{player:R.str($.a)})+"</span><br>\\n"`],
  [456,`'<li>'+clock($)+"<span class=\\"orange\\">"+event("newsConsoleZone",{player:R.str($.a)})+"</span><br>\\n"`],
  [458,`'<li>'+clock($)+"<span class=\\"clan\\">"+event("newsHangar",{player:R.str($.a)})+"</span><br>\\n"`],
  [462,`'<li>'+clock($)+"<span class=\\"lime\\">"+event("newsSkill",{player:R.str($.a),skill:paint("yellow",R.str($.aname))})+"</span><br>\\n"`],
  [466,`'<li>'+clock($)+"<span class=\\"clan\\">"+event("newsBattle",{player:R.str($.a),other:R.str($.b),skill:paint("yellow",R.str($.bname))})+"</span><br>\\n"`],
  [470,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsBook",{player:R.str($.a),item:R.str($.b),skill:paint("lime",R.str($.bname))})+"</span><br>\\n"`],
  [475,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsStudyFail",{player:R.str($.a),skill:R.str($.skname)})+"</span><br>\\n"`],
  [478,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsStudy",{player:R.str($.a),skill:R.str($.skname),learned:paint("lime",R.str($.bname))})+"</span><br>\\n"`],
  [481,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsMerc",{player:R.str($.a),other:R.str($.b),place:R.str(R.at($.plsinfo,$.c))})+"</span><br>\\n"`],
  [483,`'<li>'+clock($)+"<span class=\\"yellow\\">"+event("newsDismiss",{player:R.str($.a),other:R.str($.b)})+"</span><br>\\n"`],
  [485,`'<li>'+clock($)+"<span class=\\"mtgred\\">"+event("newsSpark",{player:R.str($.a),other:R.str($.b),place:R.str($.c)})+"</span><br>\\n"`],
  [487,`'<li>'+clock($)+"<span class=\\"mtggreen\\">"+event("newsSave",{player:R.str($.a),place:R.str($.c)})+"</span><br>\\n"`],
  [489,`'<li>'+clock($)+"<span class=\\"clan\\">"+event("newsGlitch",{player:R.str($.a)})+"</span><br>\\n"`],
  [491,null],
  [495,null]
]
export function bulletinText(file,code){
  if(file==='valid.php'){
    let badges=0
    code=code.replace(/c\.f\.addnews\(\$\.now, "new(?:gm|pc)", [^\n]+/g,line=>{
      const original='(R.str(R.at($.sexinfo, $.gd)) + R.str($.sNo) + "⟪000055⟫")'
      if(!line.includes(original))throw Error('Missing news badge')
      badges++
      unbindHint(original)
      return line.replace(original,'event("newsBadge",{gender:R.str(R.at($.sexinfo,$.gd)),number:R.str($.sNo)})')
    })
    if(badges!==2)throw Error('Missing news titles')
    return 'import {event} from "../engine/events.mjs"\n'+code
  }
  if(file!=='include/news.func.php')return code
  let row=0,form=0,clocks=0
  const prefix='R.modify(R.slot($, "newsinfo"), ".", '
  const out=code.split('\n').map(line=>{
    const lead=line.match(/^\s*/)[0]
    const replace=value=>{unbindHint(line);return lead+value}
    if(line.trimStart().startsWith(prefix)){
      const [id,body]=rows[row++]
      if(!body)return line
      if(body.includes('clock($)')){
        if(!line.includes('R.str($.hour)'))throw Error('Missing time at news line '+id)
        clocks++
      }
      return replace(prefix+body+');')
    }
    if(line.trimStart().startsWith('$.extra_txt = '))
      return replace('$.extra_txt = R.int($.d) ? event(R.int($.d)>0?"newsTimeGained":"newsTimeLost",{seconds:Math.abs(R.int($.d))}):"";')
    if(line.trimStart().startsWith('$.nword = ')){
      const key=['newsDarkForm','newsLaikaForm','newsSecondForm'][form++]
      return replace('$.nword = paint("lime",event("'+key+'",{player:R.str($.c),first:R.str($.a),next:R.str($.b)}));')
    }
    return line
  }).join('\n')
  if(row!==rows.length||form!==3||clocks!==151)throw Error('News bindings changed '+row+' '+form+' '+clocks)
  return 'import {event} from "../../engine/events.mjs"\n'+
    'const paint=(color,text)=>\'<span class="\'+color+\'">\'+text+\'</span>\'\n'+
    'const clock=($)=>event("newsClock",{hour:$.hour,minute:$.min,second:$.sec})\n'+out
}
