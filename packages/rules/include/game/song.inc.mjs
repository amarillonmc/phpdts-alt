import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/song.inc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("song_costs", function rule_song_costs(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "songcost"), c.localStatic("song_costs", "songcost", () => R.dict([
        "⟦s00001⟧", 30,
        "⟦s00002⟧", 90,
        "⟦s00003⟧", 98,
        "⟦s00004⟧", 30,
        "⟦s00005⟧", 88,
        "⟦s00006⟧", 77,
        "⟦s00007⟧", 39,
        "⟦s00008⟧", 60,
        "⟦s00009⟧", 99,
        "⟦s00010⟧", 48,
        "⟦s00011⟧", 49,
        "⟦s00012⟧", 69,
        "⟦s00013⟧", 68,
        "⟦s00014⟧", 70,
        "⟦s00015⟧", 50,
        "⟦s00016⟧", 100,
        "⟦s00017⟧", 117,
        "⟦s00018⟧", 200,
        "⟦s00019⟧", 1,
        "⟦s00020⟧", 60,
        "⟦s00021⟧", 80,
        "⟦s00022⟧", 233,
        "⟦s00023⟧", 233,
        "⟦s00024⟧", 233,
        "⟦s00025⟧", 233
      ])));
      return $.songcost;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_showcase_songs", function rule_song_showcase_songs(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list(["⟦s00022⟧", "⟦s00023⟧", "⟦s00024⟧", "⟦s00025⟧"]);
    return null;
  });
  c.declare("song_list", function rule_song_list(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.para = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
    $.list = R.record();
    $.showcase = R.copy(c.f.song_showcase_songs());
    const _loop1Source = c.f.song_costs();
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.song = _loop1Key;
      $.cost = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(c.f.in_array($.song, $.showcase))) {
        if (R.bool(!R.bool(!R.bool(R.lookup($.para, "showcase"))))) {
          R.child(R.slot($, "list"), $.song).value = R.copy($.cost);
        }
      } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.para, "songbook", true), $.song)))) || R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "arts")))) && R.bool(R.eq(c.f.strpos(R.at($.data, "artk"), "ss"), 0, true)))) && R.bool(R.eq(R.at($.data, "art"), (R.str((R.str("【") + R.str($.song))) + R.str("】")), true))))))) {
        R.child(R.slot($, "list"), $.song).value = R.copy($.cost);
      }
    }
    return $.list;
    return null;
  });
  c.declare("song_echo_cleanup", function rule_song_echo_cleanup(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "songecho"))))) {
        const _loop2Source = R.at($.gamevars, "songecho");
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.place = _loop2Key;
          $.echo = R.copy(_loop2Source[_loop2Key]);
          if (R.bool((R.cmp(R.at($.echo, "expire"), $.now) <= 0))) {
            R.remove(R.at($.gamevars, "songecho"), $.place);
          }
        }
      }
      if (R.bool((R.bool((R.lookup($.gamevars, "worldecho") != null)) && R.bool((R.cmp(R.at(R.at($.gamevars, "worldecho"), "expire"), $.now) <= 0))))) {
        R.remove($.gamevars, "worldecho");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("song_echo_place", function rule_song_echo_place(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sn","power","pls","world","save"]);
    if (_args.length <= 3) $.world = false;
    if (_args.length <= 4) $.save = true;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      c.f.song_echo_cleanup();
      $.serial = R.add(c.f.intval((R.lookup($.gamevars, "echo_serial", true) ?? 0)), 1);
      R.child(R.slot($, "gamevars"), "echo_serial").value = R.copy($.serial);
      $.resonance = 0;
      if (R.bool((R.bool((R.bool(!R.bool($.world)) && R.bool((R.lookup(R.lookup($.gamevars, "songecho", true), $.pls) != null)))) && R.bool(R.eq(R.at(R.at(R.at($.gamevars, "songecho"), $.pls), "song"), $.sn, true))))) {
        $.resonance = R.copy(c.f.min(2, R.add(c.f.intval((R.lookup(R.lookup(R.lookup($.gamevars, "songecho", true), $.pls, true), "resonance", true) ?? 0)), 1)));
      }
      $.echo = R.dict([
        "song", R.copy($.sn),
        "power", R.int(c.f.floor((R.num($.power) * R.num(c.f.pow(1.5, $.resonance))))),
        "serial", R.copy($.serial),
        "expire", R.add(R.add($.now, 300), (R.num(150) * R.num($.resonance))),
        "resonance", R.copy($.resonance)
      ]);
      if (R.bool($.world)) {
        if (R.bool(R.eq($.sn, "⟦s00022⟧", true))) {
          R.child(R.slot($, "echo"), "double").value = 1;
        }
        R.child(R.slot($, "gamevars"), "worldecho").value = R.copy($.echo);
      } else {
        R.child(R.child(R.slot($, "gamevars"), "songecho"), $.pls).value = R.copy($.echo);
      }
      if (R.bool($.save)) {
        c.f.save_gameinfo();
      }
      return $.echo;
      return null;
    } finally { R.release($); }
  });
  c.declare("set_season_lines", function rule_set_season_lines(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([20, "⟪023580⟫", 12, "⟪023581⟫", 18, "⟪023582⟫", 3, "⟪023583⟫"]);
    return null;
  });
  c.declare("set_season_perform", function rule_set_season_perform(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool((R.bool(R.at($.data, "type")) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(!R.bool(c.f.set_skill_equipped($.data, "set_season")))))) {
        R.modify(R.slot($, "log"), ".", "⟪023584⟫<br>");
        return false;
      }
      c.f.destory_single_equip(R.slot($, "data"), "wep");
      c.f.reload_set_items(R.slot($, "data"));
      R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023585⟫</span><br>");
      $.power = R.copy(R.at(c.f.song_costs(), "⟦s00003⟧"));
      const _loop3Source = c.f.set_season_lines();
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.place = _loop3Key;
        $.line = R.copy(_loop3Source[_loop3Key]);
        c.f.song_echo_place("⟦s00003⟧", $.power, $.place, false, false);
        R.child(R.child(R.child(R.slot($, "gamevars"), "songecho"), $.place), "season").value = 1;
        R.modify(R.slot($, "log"), ".", (R.str($.line) + R.str("<br>")));
      }
      c.f.save_gameinfo();
      R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023586⟫</span><br>");
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "achvars"), "ach506").value = 1;
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_echo_claim", function rule_song_echo_claim(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","pls"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      c.f.song_echo_cleanup();
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool((R.bool(R.at($.data, "type")) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0)))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_ss"))))))) {
        return null;
      }
      R.alias(R.slot($, "para"), R.child(R.slot($, "data"), "clbpara"));
      $.echoes = R.record();
      if (R.bool((R.lookup(R.lookup($.gamevars, "songecho", true), $.pls) != null))) {
        R.child(R.slot($, "echoes"), $.pls).value = R.copy(R.at(R.at($.gamevars, "songecho"), $.pls));
      }
      if (R.bool((R.lookup($.gamevars, "worldecho") != null))) {
        R.child(R.slot($, "echoes"), "world").value = R.copy(R.at($.gamevars, "worldecho"));
      }
      const _loop4Source = $.echoes;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = _loop4Key;
        $.echo = R.copy(_loop4Source[_loop4Key]);
        if (R.bool((R.bool((R.lookup(R.lookup($.para, "echo_claimed", true), $.key) != null)) && R.bool(R.eq(R.at(R.at($.para, "echo_claimed"), $.key), R.at($.echo, "serial")))))) {
          continue _loop4;
        }
        $.gain = R.copy(c.f.max(3, c.f.min(15, R.int(c.f.round((R.num(R.at($.echo, "power")) * R.num(0.1)))))));
        if (R.bool(!R.bool(!R.bool(R.lookup($.echo, "double"))))) {
          R.modify(R.slot($, "gain"), "*", 2);
        }
        R.child(R.child(R.slot($, "para"), "echo_claimed"), $.key).value = R.copy(R.at($.echo, "serial"));
        R.modify(R.child(R.slot($, "data"), "ss"), "+", $.gain);
        R.child(R.slot($, "data"), "mss").value = R.copy(c.f.max(R.at($.data, "mss"), R.at($.data, "ss")));
        $.song = R.copy(c.f.htmlspecialchars(R.at($.echo, "song"), c.constant("ENT_QUOTES"), "UTF-8"));
        if (R.bool(!R.bool(!R.bool(R.lookup($.echo, "season"))))) {
          R.modify(R.slot($, "log"), ".", (R.str(R.at(c.f.set_season_lines(), $.pls)) + R.str("<br>")));
        }
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songEcho",{song:$.song,gain:$.gain}))+'</span>'+"<br>");
        break _loop4;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("song_dance_drift", function rule_song_dance_drift(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["destination","data"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      $.hidden = (R.bool(!R.bool((R.lookup($.plsinfo, R.at($.data, "pls")) != null))) && R.bool((R.lookup($.hplsinfo, R.at($.data, "pgroup")) != null)));
      $.places = R.copy((R.bool($.hidden) ? c.f.array_keys(R.at($.hplsinfo, R.at($.data, "pgroup"))) : c.f.array_keys($.plsinfo)));
      $.allowed = R.record();
      const _loop5Source = $.places;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.place = R.copy(_loop5Source[_loop5Key]);
        if (R.bool((R.bool(R.eq($.place, R.at($.data, "pls"))) && R.bool(!R.eq($.place, $.destination))))) {
          continue _loop5;
        }
        if (R.bool((R.bool(!R.bool($.hidden)) && R.bool((R.bool((R.bool((R.cmp($.place, 0) < 0)) || R.bool((R.cmp($.place, c.f.count($.plsinfo)) >= 0)))) || R.bool((R.bool(!R.bool($.hack)) && R.bool((R.cmp(c.f.array_search($.place, $.arealist), $.areanum) <= 0))))))))) {
          continue _loop5;
        }
        if (R.bool((R.bool(c.f.function_exists("ruleset_move_allowed_hook")) && R.bool(!R.bool(c.f.ruleset_move_allowed_hook(R.slot($, "data"), $.place)))))) {
          continue _loop5;
        }
        R.child(R.slot($, "allowed")).value = R.copy($.place);
      }
      $.index = R.copy(c.f.array_search($.destination, $.allowed));
      if (R.bool((R.bool(R.eq($.index, false, true)) || R.bool((R.cmp(c.f.count($.allowed), 2) < 0))))) {
        return $.destination;
      }
      $.offset = R.copy((R.bool(c.f.rand(0, 1)) ? 1 : (-R.num(1))));
      return R.at($.allowed, R.arithmetic(R.add(R.add($.index, $.offset), c.f.count($.allowed)), "%", c.f.count($.allowed)));
      return null;
    } finally { R.release($); }
  });
  c.declare("song_shadow_single_shot", function rule_song_shadow_single_shot(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["singer","target"], [1]);
    try {
      R.alias(R.slot($, "skill_dmg"), R.slot(c.globals, "skill_dmg"));
      R.alias(R.slot($, "dmg_fluc"), R.slot(c.globals, "dmg_fluc"));
      $.defence = R.copy(c.f.max(1, R.add(R.add(R.add(R.add(R.at($.target, "def"), R.at($.target, "arbe")), R.at($.target, "arhe")), R.at($.target, "arae")), R.at($.target, "arfe"))));
      $.damage = (R.num((R.num(R.arithmetic(c.f.max(0, R.at($.singer, "att")), "/", $.defence)) * R.num(c.f.max(0, R.at($.singer, "wg"))))) * R.num(R.at($.skill_dmg, "G")));
      $.damage = R.copy(c.f.max(1, R.int(c.f.round(R.arithmetic((R.num(R.arithmetic((R.num($.damage) * R.num(R.add(100, c.f.rand((-R.num(R.at($.dmg_fluc, "G"))), R.at($.dmg_fluc, "G"))))), "/", 100)) * R.num(c.f.rand(4, 10))), "/", 10)))));
      if (R.bool(c.f.function_exists("ruleset_damage_immunity_hook"))) {
        $.immune = R.copy(c.f.ruleset_damage_immunity_hook(R.slot($, "target"), "songshot", $.damage));
        if (R.bool(!R.eq($.immune, null, true))) {
          $.damage = R.copy(c.f.max(0, c.f.intval($.immune)));
        }
      }
      R.modify(R.child(R.slot($, "target"), "hp"), "-", $.damage);
      return $.damage;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_shadow_volley", function rule_song_shadow_volley(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["singer","shots"]);
    if (_args.length <= 1) $.shots = 6;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.place = R.copy(c.f.intval(R.at($.singer, "pls")));
      $.id = R.copy(c.f.intval(R.at($.singer, "pid")));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE hp>0 AND pls<>" + R.str($.place) + " AND pid<>" + R.str($.id))));
      $.pool = R.record();
      _loop6: while (R.bool(($.row = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "pool")).value = R.copy($.row);
      }
      if (R.bool(!R.bool($.pool))) {
        return "⟪023589⟫";
      }
      $.target = R.copy(R.at($.pool, c.f.array_rand($.pool)));
      R.child(R.slot($, "target"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.target, "clbpara")));
      R.child(R.slot($, "target"), "nm").value = "⟦v00003⟧";
      $.hits = R.record();
      $.singer_log = R.copy($.log);
      $.log = "";
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
      _loop7: for (($.i = 0); R.bool(((R.bool((R.cmp($.i, $.shots) < 0)) && R.bool((R.cmp(R.at($.target, "hp"), 0) > 0))))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.child(R.slot($, "hits")).value = R.copy(c.f.song_shadow_single_shot($.singer, R.slot($, "target")));
        if (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))) {
          c.f.death("event", R.at($.singer, "name"), R.at($.singer, "type"), "【⟦s00025⟧】", R.slot($, "target"));
          if (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0))) {
            R.child(R.slot($, "target"), "bid").value = R.copy(R.at($.singer, "pid"));
            R.child(R.slot($, "target"), "endtime").value = R.copy($.now);
          }
        }
      }
      $.damage = R.copy(c.f.array_sum($.hits));
      $.source = R.copy(c.f.htmlspecialchars(R.at($.singer, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
      $.victim = R.copy(c.f.htmlspecialchars(R.at($.target, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
      c.f.logsave(R.at($.target,"pid"),$.now,'<span class="red">'+R.str(event("moonHurt",{who:$.source,song:"⟦s00025⟧",damage:$.damage}))+'</span>'+"<br>"+R.str($.log));
      $.log = R.copy($.singer_log);
      c.f.player_save($.target);
      c.f.addnews($.now, "songshot", $.source, $.victim, $.damage, (R.bool((R.cmp(R.at($.target, "hp"), 0) <= 0)) ? "⟪023592⟫" : "⟪023593⟫"));
      return event("moonHits",{who:$.victim,hits:c.f.implode(event("list"),$.hits)});
      return null;
    } finally { R.release($); }
  });
  c.declare("song_showcase_reward", function rule_song_showcase_reward(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "showcase_done"))))) {
        return null;
      }
      const _loop8Source = c.f.song_showcase_songs();
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.song = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "showcase_sung", true), $.song)))) {
          return null;
        }
      }
      $.item = R.dict(["itm", "⟦i02690⟧", "itmk", "Z", "itme", 1, "itms", 1, "itmsk", "", "itmpara", ""]);
      $.slot = (-R.num(1));
      _loop9: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.data, (R.str("itms") + R.str($.i)))))) {
          $.slot = R.copy($.i);
          break _loop9;
        }
      }
      if (R.bool((R.cmp($.slot, 0) >= 0))) {
        const _loop10Source = $.item;
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.key = _loop10Key;
          $.value = R.copy(_loop10Source[_loop10Key]);
          R.child(R.slot($, "data"), (R.str($.key) + R.str($.slot))).value = R.copy($.value);
        }
      } else {
        R.child(R.slot($, "item"), "pls").value = R.copy(c.f.intval(R.at($.data, "pls")));
        $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.item);
      }
      R.child(R.child(R.slot($, "data"), "clbpara"), "showcase_done").value = 1;
      $.where = R.copy((R.bool(R.eq($.slot, 0, true)) ? "⟪023594⟫" : (R.bool((R.cmp($.slot, 0) > 0)) ? "⟪023595⟫" : "⟪023596⟫")));
      R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("showReward",{item:'<span class="yellow">'+R.str("⟦i02690⟧")+'</span>',where:$.where}))+'</span>'+"<br>");
      return null;
    } finally { R.release($); }
  });
  c.declare("song_sis_main_lyrics", function rule_song_sis_main_lyrics(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([
      "A simple band of gold / Wrapped around my soul / Hard forgiving, hard forget",
      "Faith is in our hands / Castles made of sand / No more guessing, no regrets",
      "Then you came my way on a winter's day / Shouted loudly, \"Come out and play\" / Can't you tell I got news for you? / Sun is shining and so are you",
      "And we're gonna be alright / Dry your tears and hold tight / Can't you tell I got news for you? / Sun is shining and so are you",
      "Diamonds to behold / Waiting to unfold / Bite the bullet, bite your tongue",
      "Love beyond belief / Raid the seven seas / Come uneven, come undone",
      "Then you came my way on a winter's day / Shouted loudly, \"Come out and play\" / Can't you tell I got news for you? / Sun is shining and so are you",
      "And we're gonna be alright / Dry your tears and hold tight / Can't you tell I got news for you? / Sun is shining and so are you"
    ]);
    return null;
  });
  c.declare("song_sis_outro_lyric", function rule_song_sis_outro_lyric(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return "Sun is shining and so are you";
    return null;
  });
  c.declare("song_sis_segment_text", function rule_song_sis_segment_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["seg_id"]);
    if (R.bool((R.bool(c.f.is_int($.seg_id)) || R.bool((R.bool(c.f.is_string($.seg_id)) && R.bool(c.f.ctype_digit($.seg_id))))))) {
      $.idx = R.copy(c.f.intval($.seg_id));
      $.main = R.copy(c.f.song_sis_main_lyrics());
      if (R.bool((R.lookup($.main, $.idx) != null))) {
        return R.at($.main, $.idx);
      }
      if (R.bool((R.bool((R.cmp($.idx, 8) >= 0)) && R.bool((R.cmp($.idx, 14) < 0))))) {
        return c.f.song_sis_outro_lyric();
      }
    }
    return (R.bool(c.f.is_string($.seg_id)) ? $.seg_id : "");
    return null;
  });
  c.declare("song_sis_card_equipped", function rule_song_sis_card_equipped(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "arts")))) && R.bool(R.eq(c.f.strpos(R.str((R.lookup($.data, "artk", true) ?? "")), "ss"), 0, true)))) && R.bool(R.eq((R.lookup($.data, "art", true) ?? ""), "【⟦s00021⟧】", true)));
    return null;
  });
  c.declare("song_sis_panel_visible", function rule_song_sis_panel_visible(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (R.bool(!R.bool(c.f.song_sis_card_equipped($.data)))) {
      return false;
    }
    $.para = R.copy(c.f.get_clbpara((R.lookup($.data, "clbpara", true) ?? R.record())));
    return !R.bool(!R.bool(R.lookup(R.lookup($.para, "sis", true), "active")));
    return null;
  });
  c.declare("song_sis_can_use_slip", function rule_song_sis_can_use_slip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","para"]);
    if (R.bool(!R.eq(c.objects.position(R.str($.itm), "hintSlip"), 0, true))) {
      return false;
    }
    $.sis = R.copy((R.lookup($.para, "sis", true) ?? R.record()));
    if (R.bool(!R.bool(R.lookup($.sis, "active")))) {
      return false;
    }
    $.segments = R.copy((R.bool((R.bool((R.lookup($.sis, "segments") != null)) && R.bool(c.f.is_array(R.at($.sis, "segments"))))) ? R.at($.sis, "segments") : R.record()));
    if (R.bool((R.cmp(c.f.count($.segments), 14) >= 0))) {
      return false;
    }
    if (R.bool(c.objects.slip(R.str($.itm),R.slot($, "m")))) {
      $.used_shop = R.copy((R.bool((R.bool((R.lookup($.sis, "used_shop") != null)) && R.bool(c.f.is_array(R.at($.sis, "used_shop"))))) ? R.at($.sis, "used_shop") : R.record()));
      if (R.bool(c.f.in_array(R.at($.m, 1), $.used_shop, true))) {
        return false;
      }
    }
    return true;
    return null;
  });
  c.declare("song_sis_consume_slip", function rule_song_sis_consume_slip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","data"], [1]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool((R.bool(!R.bool(c.f.song_sis_panel_visible($.data))) || R.bool(!R.eq(c.objects.position(R.str($.itm), "hintSlip"), 0, true))))) {
        return false;
      }
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      R.alias(R.slot($, "sis"), R.child(R.child(R.slot($, "data"), "clbpara"), "sis"));
      if (R.bool((R.bool(!R.bool((R.lookup($.sis, "segments") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.sis, "segments"))))))) {
        R.child(R.slot($, "sis"), "segments").value = R.record();
      }
      if (R.bool((R.bool(!R.bool((R.lookup($.sis, "used_shop") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.sis, "used_shop"))))))) {
        R.child(R.slot($, "sis"), "used_shop").value = R.record();
      }
      if (R.bool((R.cmp(c.f.count(R.at($.sis, "segments")), 14) >= 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023599⟫</span><br>");
        return false;
      }
      if (R.bool(c.objects.slip(R.str($.itm),R.slot($, "m")))) {
        $.letter = R.copy(R.at($.m, 1));
        if (R.bool(c.f.in_array($.letter, R.at($.sis, "used_shop"), true))) {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("singDuplicate",{note:$.itm}))+'</span>'+"<br>");
          return false;
        }
        R.child(R.child(R.slot($, "sis"), "used_shop")).value = R.copy($.letter);
      }
      if (R.bool((R.cmp(c.f.count(R.at($.sis, "segments")), 8) < 0))) {
        if (R.bool((R.bool(!R.bool(R.lookup($.sis, "pool"))) || R.bool(!R.bool(c.f.is_array(R.at($.sis, "pool"))))))) {
          R.child(R.slot($, "sis"), "pool").value = R.copy(c.f.array_values(c.f.array_diff(c.f.range(0, 7), c.f.array_map("intval", R.at($.sis, "segments")))));
        }
        $.seg_id = R.copy(c.f.intval(c.f.array_shift(R.child(R.slot($, "sis"), "pool"))));
        R.child(R.child(R.slot($, "sis"), "segments")).value = R.copy($.seg_id);
        $.unlocked_main = R.copy(c.f.min(8, c.f.count(R.at($.sis, "segments"))));
        $.lyric_text = R.copy(c.f.htmlspecialchars(c.f.song_sis_segment_text($.seg_id), c.constant("ENT_QUOTES"), "UTF-8"));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023602⟫<span class=\"yellow\">" + R.str($.unlocked_main) + "/8</span>⟪026051⟫⟪025705⟫</span><br><span class=\"clan\">♪ " + R.str($.lyric_text) + " ♪</span><br>"));
        if (R.bool((R.cmp($.unlocked_main, 8) >= 0))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023603⟫</span><br>");
        }
      } else {
        $.seg_id = R.copy(c.f.count(R.at($.sis, "segments")));
        R.child(R.child(R.slot($, "sis"), "segments")).value = R.copy($.seg_id);
        $.extra_cnt = (R.num(c.f.count(R.at($.sis, "segments"))) - R.num(8));
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023604⟫<span class=\"yellow\">Sun is shining and so are you</span>⟪023605⟫<span class=\"yellow\">" + R.str($.extra_cnt) + "/6</span>⟪023606⟫</span><br>"));
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_sis_use_slip_item", function rule_song_sis_use_slip_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmn","data","already_consumed"], [1]);
    if (_args.length <= 2) $.already_consumed = false;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.alias(R.slot($, "itm"), R.child(R.slot($, "data"), (R.str("itm") + R.str($.itmn))));
      R.alias(R.slot($, "itmk"), R.child(R.slot($, "data"), (R.str("itmk") + R.str($.itmn))));
      R.alias(R.slot($, "itme"), R.child(R.slot($, "data"), (R.str("itme") + R.str($.itmn))));
      R.alias(R.slot($, "itms"), R.child(R.slot($, "data"), (R.str("itms") + R.str($.itmn))));
      R.alias(R.slot($, "itmsk"), R.child(R.slot($, "data"), (R.str("itmsk") + R.str($.itmn))));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.already_consumed)) && R.bool(!R.bool($.itms)))) || R.bool(!R.eq(c.f.strpos(R.str($.itmk), "Y"), 0, true)))) || R.bool(!R.eq(c.objects.position(R.str($.itm), "hintSlip"), 0, true))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool(c.f.song_sis_panel_visible($.data))) || R.bool(!R.bool(c.f.song_sis_consume_slip($.itm, R.slot($, "data"))))))) {
        return false;
      }
      if (R.bool((R.bool(!R.bool($.already_consumed)) && R.bool(!R.eq($.itms, $.nosta))))) {
        R.increment(R.slot($, "itms"), -1, true);
        if (R.bool((R.bool((R.cmp($.itms, 0) <= 0)) && R.bool($.itm)))) {
          R.modify(R.slot($,"log"),".",event("itemSpent",{item:'<span class="red">'+R.str($.itm)+'</span>'})+"<br>");
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = ""))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_sis_apply_order", function rule_song_sis_apply_order(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","submitted_order"], [0]);
    try {
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool((R.bool((R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "sis", true), "active"))) || R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "sis", true), "segments"))))) || R.bool(!R.bool(c.f.is_array(R.at(R.at(R.at($.data, "clbpara"), "sis"), "segments"))))))) {
        return false;
      }
      $.current = R.copy(c.f.array_values(c.f.array_map("intval", R.at(R.at(R.at($.data, "clbpara"), "sis"), "segments"))));
      if (R.bool(c.f.is_string($.submitted_order))) {
        $.submitted_order = R.copy((R.bool(R.eq(c.f.trim($.submitted_order), "", true)) ? R.record() : c.f.explode(",", $.submitted_order)));
      }
      if (R.bool((R.bool(!R.bool(c.f.is_array($.submitted_order))) || R.bool(!R.eq(c.f.count($.submitted_order), c.f.count($.current), true))))) {
        return false;
      }
      $.parsed = R.record();
      const _loop11Source = $.submitted_order;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.v = R.copy(_loop11Source[_loop11Key]);
        if (R.bool((R.bool(!R.bool(c.f.is_int($.v))) && R.bool(!R.bool((R.bool(c.f.is_string($.v)) && R.bool(c.f.preg_match("/^\\d+$/", $.v)))))))) {
          return false;
        }
        R.child(R.slot($, "parsed")).value = R.copy(c.f.intval($.v));
      }
      $.sorted_cur = R.copy($.current);
      $.sorted_new = R.copy($.parsed);
      c.f.sort(R.slot($, "sorted_cur"));
      c.f.sort(R.slot($, "sorted_new"));
      if (R.bool(!R.eq($.sorted_cur, $.sorted_new, true))) {
        return false;
      }
      R.child(R.child(R.child(R.slot($, "data"), "clbpara"), "sis"), "segments").value = R.copy($.parsed);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_sis_check_order", function rule_song_sis_check_order(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["segments"]);
    return c.objects.songOrder($.segments);
    return null;
  });
  c.declare("song_sis_non_sanctuary_places", function rule_song_sis_non_sanctuary_places(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["exclude_pls"]);
    if (_args.length <= 0) $.exclude_pls = (-R.num(1));
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.sanctuaries = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "sunisshining")))) && R.bool(c.f.is_array(R.at($.gamevars, "sunisshining"))))) ? c.f.array_map("intval", c.f.array_keys(R.at($.gamevars, "sunisshining"))) : R.record()));
      $.exclude = R.copy(c.f.array_unique(c.f.array_merge($.sanctuaries, R.list([R.copy(c.f.intval($.exclude_pls)), 0, 34]))));
      $.safe = R.copy((R.bool(c.f.is_array($.arealist)) ? (R.bool($.hack) ? $.arealist : c.f.array_slice($.arealist, R.add($.areanum, 1))) : c.f.array_keys($.plsinfo)));
      $.candidates = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", $.safe), $.exclude)));
      if (R.bool((R.bool(!R.bool($.candidates)) && R.bool(c.f.is_array($.plsinfo))))) {
        $.candidates = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", c.f.array_keys($.plsinfo)), R.list([R.copy(c.f.intval($.exclude_pls)), 0, 34]))));
      }
      if (R.bool((R.bool(!R.bool($.candidates)) && R.bool(c.f.is_array($.plsinfo))))) {
        $.candidates = R.copy(c.f.array_values(c.f.array_diff(c.f.array_map("intval", c.f.array_keys($.plsinfo)), R.list([R.copy(c.f.intval($.exclude_pls))]))));
      }
      return $.candidates;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_sis_final_sing", function rule_song_sis_final_sing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data","submitted_order"], [0]);
    if (_args.length <= 1) $.submitted_order = null;
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      if (R.bool(!R.bool(c.f.song_sis_panel_visible($.data)))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪023607⟫</span><br>");
        return false;
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.data, "type")))) || R.bool((R.cmp(R.at($.data, "hp"), 0) <= 0))))) {
        return false;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_ss"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪023608⟫</span><br>");
        return false;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "setsuna_mute"))))) {
        R.modify(R.slot($,"log"),".",'<span class="cyan">'+R.str(event("singMute",{count:'<span class="yellow">'+R.str(R.at(R.at($.data,"clbpara"),"setsuna_mute"))+'</span>'}))+'</span>'+"<br>");
        return false;
      }
      if (R.bool((R.bool(!R.eq($.submitted_order, null, true)) && R.bool(!R.eq($.submitted_order, "", true))))) {
        c.f.song_sis_apply_order(R.slot($, "data"), $.submitted_order);
      }
      $.segments = R.copy((R.bool((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "sis", true), "segments") != null)) && R.bool(c.f.is_array(R.at(R.at(R.at($.data, "clbpara"), "sis"), "segments"))))) ? c.f.array_values(R.at(R.at(R.at($.data, "clbpara"), "sis"), "segments")) : R.record()));
      if (R.bool((R.cmp(c.f.count($.segments), 8) < 0))) {
        R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("singIncomplete",{count:c.f.count($.segments)}))+'</span>'+"<br>");
        return false;
      }
      if (R.bool(!R.bool(c.f.song_sis_check_order($.segments)))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023613⟫</span><br>");
        return false;
      }
      $.extra = R.copy(c.f.max(0, c.f.min(6, (R.num(c.f.count($.segments)) - R.num(8)))));
      $.pls = R.copy(c.f.intval(R.at($.data, "pls")));
      $.pid = R.copy(c.f.intval(R.at($.data, "pid")));
      $.plsname = R.copy((R.bool((R.lookup($.plsinfo, $.pls) != null)) ? R.at($.plsinfo, $.pls) : ("⟪010771⟫#" + R.str($.pls))));
      R.modify(R.slot($, "log"), ".", "♪Then you came my way on a winter's day♪<br>\n\t\t\t♪Shouted loudly, \"Come out and play\"♪<br>\n\t\t\t♪Can't you tell I got news for you?♪<br>\n\t\t\t♪Sun is shining and so are you♪<br>\n\t\t\t♪And we're gonna be alright♪<br>\n\t\t\t♪Dry your tears and hold tight♪<br>\n\t\t\t♪Can't you tell I got news for you?♪<br>\n\t\t\t♪Sun is shining and so are you♪<br>");
      _loop12: for (($.i = 0); R.bool(((R.cmp($.i, $.extra) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.modify(R.slot($, "log"), ".", "♪Sun is shining and so are you♪<br>");
      }
      R.alias(R.slot($, "database"), R.slot(c.globals, "database"));
      $.chat = R.dict([
        "type", 0,
        "time", R.copy($.now),
        "send", R.copy(c.f.htmlspecialchars(R.at($.data, "name"), c.constant("ENT_QUOTES"), "UTF-8")),
        "recv", "",
        "msg", "♪Can't you tell I got news for you? Sun is shining and so are you!♪"
      ]);
      if (R.bool(R.eq($.database, "mysql", true))) {
        R.child(R.slot($, "chat"), "send").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "send")));
        R.child(R.slot($, "chat"), "msg").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "msg")));
      }
      $.db.array_insert((R.str($.tablepre) + R.str("chat")), $.chat);
      if (R.bool((R.bool(!R.bool(R.lookup($.gamevars, "sunisshining"))) || R.bool(!R.bool(c.f.is_array(R.at($.gamevars, "sunisshining"))))))) {
        R.child(R.slot($, "gamevars"), "sunisshining").value = R.record();
      }
      $.is_first_sanctuary = !R.bool(R.lookup(R.lookup($.gamevars, "sunisshining", true), $.pls));
      $.prev_extra = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.gamevars, "sunisshining", true), $.pls, true), "extra") != null)) ? c.f.intval(R.at(R.at(R.at($.gamevars, "sunisshining"), $.pls), "extra")) : 0));
      R.child(R.child(R.slot($, "gamevars"), "sunisshining"), $.pls).value = R.dict(["extra", R.copy(c.f.max($.prev_extra, $.extra)), "singer", R.copy(R.at($.data, "name")), "time", R.copy($.now)]);
      $.dest_places = R.copy(c.f.song_sis_non_sanctuary_places($.pls));
      $.dispersed_cnt = 0;
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND hp>0 AND pid!='" + R.str($.pid) + "'")));
      _loop13: while (R.bool(($.odata = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "odata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.odata, "clbpara")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.odata, "type"))))) {
          if (R.bool((R.bool(c.f.function_exists("raid_is_container")) && R.bool(c.f.raid_is_container($.odata))))) {
            continue _loop13;
          }
          if (R.bool($.dest_places)) {
            R.child(R.slot($, "odata"), "pls").value = R.copy(R.at($.dest_places, c.f.array_rand($.dest_places)));
          }
          R.child(R.slot($, "odata"), "bid").value = 0;
          R.child(R.slot($, "odata"), "action").value = "";
          R.put($.odata,"clbpara",c.f.get_clbpara(R.at($.odata,"clbpara"))); R.put(R.at($.odata,"clbpara"),"smeo",R.record());
          c.f.player_save($.odata);
          if (R.bool((R.bool((R.bool(c.f.function_exists("raid_handle_boss_dispersed")) && R.bool(c.f.function_exists("raid_is_boss")))) && R.bool(c.f.raid_is_boss($.odata))))) {
            c.f.raid_handle_boss_dispersed(R.slot($, "odata"), $.pls);
          }
          R.increment(R.slot($, "dispersed_cnt"), 1, true);
        } else {
          if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.odata, "bid")))) || R.bool(!R.bool(!R.bool(R.lookup($.odata, "action")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.at($.odata,"clbpara"),"smeo"))))))) {
            R.child(R.slot($, "odata"), "bid").value = 0;
            R.child(R.slot($, "odata"), "action").value = "";
            R.put($.odata,"clbpara",c.f.get_clbpara(R.at($.odata,"clbpara"))); R.put(R.at($.odata,"clbpara"),"smeo",R.record());
            c.f.player_save($.odata);
          }
        }
      }
      if (R.bool(c.f.in_array((R.lookup($.data, "action", true) ?? ""), R.list(["enemy", "chase", "pchase", "dfight"]), true))) {
        R.child(R.slot($, "data"), "bid").value = 0;
        R.child(R.slot($, "data"), "action").value = "";
      }
      $.bonus_msgs = R.record();
      if (R.bool((R.bool((R.bool((R.cmp($.extra, 1) >= 0)) && R.bool((R.cmp($.weather, 1) > 0)))) && R.bool((R.cmp($.weather, 17) < 0))))) {
        $.weather = 1;
        R.child(R.slot($, "bonus_msgs")).value = "⟪023614⟫";
      }
      if (R.bool((R.cmp($.extra, 2) >= 0))) {
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE pls='" + R.str($.pls) + "'"));
        R.child(R.slot($, "bonus_msgs")).value = "⟪023615⟫";
      }
      if (R.bool((R.bool((R.cmp($.extra, 4) >= 0)) && R.bool(c.f.is_array($.arealist))))) {
        $.pos = R.copy(c.f.array_search($.pls, $.arealist));
        if (R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, $.areanum) > 0))))) {
          R.remove($.arealist, $.pos);
          R.child(R.slot($, "arealist")).value = R.copy($.pls);
          $.arealist = R.copy(c.f.array_values($.arealist));
          if (R.bool(c.f.function_exists("movehtm"))) {
            c.f.movehtm();
          }
        }
        R.child(R.slot($, "bonus_msgs")).value = (R.str($.plsname) + "⟪023616⟫RP");
      }
      if (R.bool((R.cmp($.extra, 6) >= 0))) {
        R.modify(R.child(R.slot($, "data"), "mhp"), "+", 60);
        R.modify(R.child(R.slot($, "data"), "msp"), "+", 60);
        if (R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "kimi_no_hp")))) {
          R.child(R.slot($, "data"), "hp").value = R.copy(c.f.max(R.at($.data, "hp"), R.at($.data, "mhp")));
        }
        R.child(R.slot($, "data"), "sp").value = R.copy(c.f.max(R.at($.data, "sp"), R.at($.data, "msp")));
        const _loop14Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.sk_field = R.copy(_loop14Source[_loop14Key]);
          R.modify(R.child(R.slot($, "data"), $.sk_field), "+", 30);
        }
        R.child(R.slot($, "bonus_msgs")).value = "⟪023617⟫";
      }
      c.f.save_gameinfo();
      c.f.song_echo_place("⟦s00021⟧", R.add(80, (R.num(10) * R.num($.extra))), $.pls);
      R.child(R.slot($, "data"), "art").value = R.copy((R.child(R.slot($, "data"), "artk").value = R.copy((R.child(R.slot($, "data"), "artsk").value = ""))));
      R.child(R.slot($, "data"), "arte").value = R.copy((R.child(R.slot($, "data"), "arts").value = 0));
      R.child(R.slot($, "data"), "artpara").value = "";
      R.remove(R.at($.data, "clbpara"), "sis");
      $.heal_pct = R.add(15, (R.num(5) * R.num($.extra)));
      $.bonus_str = R.copy((R.bool($.bonus_msgs) ? (R.str("；") + R.str(c.f.implode("；", $.bonus_msgs))) : ""));
      R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023618⟫<span class=\"yellow\">" + R.str($.plsname) + "</span>⟪023619⟫<span class=\"yellow\">" + R.str($.dispersed_cnt) + "</span>⟪023620⟫<span class=\"yellow\">" + R.str($.heal_pct) + "%</span>⟪023621⟫" + R.str($.bonus_str) + "⟪025704⟫</span><br>"));
      R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023622⟫</span><br>");
      c.f.addnoise("⟦s00021⟧", "__", $.now, $.pls, 0, 0, "⟦s00021⟧");
      if (R.bool($.is_first_sanctuary)) {
        c.f.addnews($.now, "sunisshining", R.at($.data, "name"), (R.lookup($.plsinfo, $.pls, true) ?? $.plsname));
      }
      c.f.addnews($.now, "song", R.at($.data, "name"), $.plsname, "⟦s00021⟧", R.at($.data, "nick"));
      c.f.song_daily_progress(R.slot($, "data"));
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("song_daily_progress", function rule_song_daily_progress(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(c.f.function_exists("daily_bingo_event")))) {
        return null;
      }
      $.town = (R.bool(!R.bool(R.lookup($.data, "pgroup"))) && R.bool((R.lookup(c.f.set_season_lines(), R.at($.data, "pls")) != null)));
      if (R.bool($.town)) {
        c.f.daily_bingo_event(R.slot($, "data"), R.list([610, 717]), R.int(R.at($.data, "pls")));
      } else {
        c.f.daily_bingo_event(R.slot($, "data"), 610);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("sing", function rule_sing(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sn"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "msg"), R.slot(c.globals, "msg"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "hplsinfo"), R.slot(c.globals, "hplsinfo"));
      R.alias(R.slot($, "ss"), R.slot(c.globals, "ss"));
      R.alias(R.slot($, "mss"), R.slot(c.globals, "mss"));
      R.alias(R.slot($, "noiseinfo"), R.slot(c.globals, "noiseinfo"));
      R.alias(R.slot($, "arte"), R.slot(c.globals, "arte"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepes"), R.slot(c.globals, "wepes"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "areatime"), R.slot(c.globals, "areatime"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "deathnum"), R.slot(c.globals, "deathnum"));
      R.alias(R.slot($, "nosta"), R.slot(c.globals, "nosta"));
      R.child(R.slot($, "pdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.pdata, "clbpara")));
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      $.songlist = R.copy(c.f.song_list($.pdata));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.sn))) || R.bool(!R.bool((R.lookup($.songlist, $.sn) != null))))) || R.bool($.type))) || R.bool((R.cmp($.hp, 0) <= 0))))) {
        R.modify(R.slot($, "log"), ".", "⟪023623⟫<br>");
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_ss"))))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪023608⟫</span><br>");
        return null;
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "setsuna_mute"))))) {
        R.modify(R.slot($,"log"),".",'<span class="cyan">'+R.str(event("singMute",{count:'<span class="yellow">'+R.str(R.at($.clbpara,"setsuna_mute"))+'</span>'}))+'</span>'+"<br>");
        return null;
      }
      $.r = R.copy(R.at($.songlist, $.sn));
      if (R.bool(R.eq($.sn, "⟦s00018⟧", true))) {
        $.r = R.copy(c.f.max(200, $.r));
      }
      $.song_title = R.copy((R.bool((R.lookup($.noiseinfo, $.sn) != null)) ? R.at($.noiseinfo, $.sn) : $.sn));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revcombat.func.php")), $, true, false);
      if (R.bool((R.bool(R.eq($.sn, "⟦s00021⟧", true)) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "sis", true), "active"))))))) {
        $.sis_segs = R.copy((R.bool((R.bool((R.lookup(R.lookup($.clbpara, "sis", true), "segments") != null)) && R.bool(c.f.is_array(R.at(R.at($.clbpara, "sis"), "segments"))))) ? R.at(R.at($.clbpara, "sis"), "segments") : R.record()));
        if (R.bool((R.cmp(c.f.count($.sis_segs), 8) >= 0))) {
          c.f.song_sis_final_sing(R.slot($, "pdata"));
        } else {
          R.modify(R.slot($,"log"),".",'<span class="yellow">'+R.str(event("singCollect",{count:c.f.count($.sis_segs)}))+'</span>'+"<br>");
        }
        return null;
      }
      if (R.bool((R.cmp($.ss, $.r) >= 0))) {
        R.modify(R.slot($, "ss"), "-", $.r);
        R.modify(R.slot($,"log"),".",event("songCost",{cost:'<span class="yellow">'+R.str($.r)+'</span>',title:'<span class="yellow">'+R.str($.song_title)+'</span>'})+"<br>");
      } else {
        R.modify(R.slot($,"log"),".",event("songNeed",{cost:'<span class="yellow">'+R.str($.r)+'</span>'})+"<br>");
        return null;
      }
      R.child(R.child(R.child(R.slot($, "pdata"), "clbpara"), "achvars"), "sing").value = 1;
      c.f.song_daily_progress(R.slot($, "pdata"));
      if (R.bool((R.bool((R.bool((R.bool(!R.bool($.pgroup)) && R.bool(!R.bool(R.lookup($.clbpara, "tr_125"))))) && R.bool(c.f.title_reward_has($.pdata, 125)))) && R.bool((R.lookup(c.f.set_season_lines(), $.pls) != null))))) {
        R.modify(R.slot($, "ss"), "+", $.r);
        R.child(R.slot($, "clbpara"), "tr_125").value = 1;
        $.chorus = R.record();
        const _loop15Source = c.f.set_season_lines();
        _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
          c.tick();
          $.town = _loop15Key;
          $.line = R.copy(_loop15Source[_loop15Key]);
          if (R.bool(!R.eq($.town, $.pls))) {
            R.child(R.slot($, "chorus")).value = R.copy(R.at($.plsinfo, $.town));
          }
        }
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songRefund",{towns:c.f.implode(event("list"),$.chorus),gain:$.r}))+'</span>'+"<br>");
      }
      if (R.bool((R.bool(!R.eq($.sn, "⟦s00021⟧", true)) && R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "songbook", true), $.sn)))))) {
        R.child(R.child(R.slot($, "clbpara"), "songbook"), $.sn).value = 1;
        R.modify(R.slot($, "log"), ".", "⟪023632⟫<br>");
      }
      $.showcase_songs = R.copy(c.f.song_showcase_songs());
      $.learned = R.copy(c.f.array_diff(c.f.array_keys((R.lookup($.clbpara, "songbook", true) ?? R.record())), $.showcase_songs));
      if (R.bool((R.bool((R.cmp(c.f.count($.learned), 10) >= 0)) && R.bool(!R.bool(R.lookup($.clbpara, "showcase")))))) {
        R.child(R.slot($, "clbpara"), "showcase").value = 1;
        R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023633⟫</span><br>");
      }
      if (R.bool(!R.bool(c.f.in_array($.sn, $.showcase_songs)))) {
        $.echo = R.copy(c.f.song_echo_place($.sn, $.r, $.pls));
        if (R.bool(R.at($.echo, "resonance"))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023634⟫</span><br>");
        }
      } else {
        R.alias(R.slot($, "corpseprotect"), R.slot(c.globals, "corpseprotect"));
        R.alias(R.slot($, "database"), R.slot(c.globals, "database"));
        $.lines = R.dict(["⟦s00022⟧", "⟪023635⟫", "⟦s00023⟧", "⟪023636⟫", "⟦s00024⟧", "⟪023637⟫", "⟦s00025⟧", "⟪023638⟫"]);
        R.modify(R.slot($, "log"), ".", (R.str((R.str("<span class=\"clan\">") + R.str(R.at($.lines, $.sn)))) + R.str("</span><br>")));
        $.chat = R.dict(["type", 0, "time", R.copy($.now), "send", R.copy(c.f.htmlspecialchars($.name, c.constant("ENT_QUOTES"), "UTF-8")), "recv", "", "msg", R.copy(R.at($.lines, $.sn))]);
        if (R.bool(R.eq($.database, "mysql", true))) {
          R.child(R.slot($, "chat"), "send").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "send")));
          R.child(R.slot($, "chat"), "msg").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "msg")));
        }
        $.db.array_insert((R.str($.tablepre) + R.str("chat")), $.chat);
        $.first = !R.bool(R.lookup(R.lookup($.clbpara, "showcase_sung", true), $.sn));
        if (R.bool($.first)) {
          R.child(R.child(R.slot($, "clbpara"), "showcase_sung"), $.sn).value = 1;
          if (R.bool(R.eq($.sn, "⟦s00022⟧", true))) {
            $.weather = 7;
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023639⟫</span><br>");
          } else if (R.bool(R.eq($.sn, "⟦s00023⟧", true))) {
            $.tm = R.copy(c.f.intval((R.num($.now) - R.num($.corpseprotect))));
            $.place = R.copy(c.f.intval($.pls));
            $.db.query(("UPDATE " + R.str($.tablepre) + "players SET pls='" + R.str($.place) + "' WHERE hp<=0 AND endtime<=" + R.str($.tm)));
            $.count = R.copy($.db.affected_rows());
            c.f.addnews($.now, "corpsegather", $.name, $.count, $.nick);
            R.modify(R.slot($,"log"),".",event("songGather",{count:$.count})+"<br>");
          } else if (R.bool(R.eq($.sn, "⟦s00024⟧", true))) {
            R.child(R.slot($, "clbpara"), "dance_step").value = 10;
            R.modify(R.slot($, "log"), ".", "⟪023642⟫<br>");
          } else {
            $.hit = R.copy(c.f.song_shadow_volley($.pdata));
            R.modify(R.slot($,"log"),".",'<span class="red">'+R.str(event("moonFinale",{result:$.hit}))+'</span>'+"<br>");
          }
        }
        c.f.song_echo_place($.sn, $.r, $.pls, $.first);
        if (R.bool($.first)) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023644⟫</span><br>");
        }
        c.f.song_showcase_reward(R.slot($, "pdata"));
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, (R.lookup($.plsinfo, $.pls, true) ?? R.at(R.at($.hplsinfo, $.pgroup), $.pls)), $.song_title, $.nick);
        return null;
      }
      if (R.bool(R.eq($.sn, "⟦s00001⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪023645⟫♪<br>\n\t\t\t\t\t♪⟪026204⟫♪<br>\n\t\t\t\t\t♪⟪026205⟫♪<br>\n\t\t\t\t\t♪⟪026206⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪023645⟫♪')"));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET def=def+30 WHERE `pls` =" + R.str($.pls) + " AND hp>0 AND type=0 "));
        R.modify(R.slot($, "def"), "+", 30);
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00002⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪023653⟫♪<br>\n\t\t\t\t\t♪⟪023654⟫♪<br>\n\t\t\t\t\t♪⟪023655⟫♪<br>\n\t\t\t\t\t♪⟪023656⟫♪<br>\n\t\t\t\t\t♪⟪023657⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪023653⟫♪')"));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET att=att+30 WHERE `pls`=" + R.str($.pls) + " AND hp>0 AND type=0"));
        R.modify(R.slot($, "att"), "+", 30);
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00003⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪la la la la♪<br>\n\t\t\t\t\t♪la la la la♪<br>\n\t\t\t\t\t♪la la la♪<br>\n\t\t\t\t\t♪la la la la la♪<br>\n\t\t\t\t\t♪la la la ... ...♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪♪la la la la♪♪...')"));
        R.modify(R.slot($, "ss"), "+", 20);
        R.modify(R.slot($, "mss"), "+", 20);
        R.modify(R.slot($, "rp"), "-", 50);
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00004⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026207⟫♪<br>\n\t\t\t\t\t♪⟪026208⟫♪<br>\n\t\t\t\t\t♪⟪026209⟫♪<br>\n\t\t\t\t\t♪⟪026210⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪♪la la la la♪♪...')"));
        $.db.query("UPDATE "+R.str($.tablepre)+"players SET wep=\'⟦i02595⟧\', wepk=\'WC\', wepe=55, weps=\'55\', wepsk=\'z\', weppara=\'\' WHERE pls="+R.int($.pls)+" AND hp>0 AND type=0");
        Object.assign($.pdata,{wep:"⟦i02595⟧",wepk:"WC",wepe:55,weps:55,wepsk:"z",weppara:""});
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00018⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪023668⟫♪<br>\n\t\t\t\t♪⟪023669⟫♪<br>\n\t\t\t\t♪⟪023670⟫♪<br>\n\t\t\t\t♪⟪023671⟫♪<br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023672⟫</span><br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪023673⟫♪')"));
        $.rp_drop = R.copy(c.f.max(0, c.f.intval($.mhp)));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET rp = rp - " + R.str($.rp_drop) + " WHERE type = 0"));
        R.modify(R.slot($, "rp"), "-", $.rp_drop);
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/state.func.php")), $, true, false);
        R.child(R.slot($, "clbpara"), "kimi_overloaded").value = 1;
        c.f.death("event", "", 0, "【⟦s00018⟧】", R.slot($, "pdata"));
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00019⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026211⟫♪<br>\n\t\t\t\t♪⟪026212⟫♪<br>\n\t\t\t\t♪⟪026213⟫♪<br>\n\t\t\t\t♪⟪026214⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026212⟫♪')"));
        $.recorded_mss = R.copy(c.f.max(1, c.f.intval($.mss)));
        R.child(R.slot($, "clbpara"), "kimi_recorded_mss").value = R.copy($.recorded_mss);
        R.child(R.slot($, "clbpara"), "kimi_no_ss").value = 1;
        R.child(R.slot($, "clbpara"), "kimi_charge").value = 0;
        R.remove($.clbpara, "kimi_overloaded");
        $.ss = 0;
        $.mss = 0;
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songRemember",{limit:'<span class="yellow">'+R.str($.recorded_mss)+'</span>'}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00005⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026215⟫♪<br>\n\t\t\t\t♪⟪026216⟫♪<br>\n\t\t\t\t♪⟪026217⟫♪<br>\n\t\t\t\t♪⟪026218⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026217⟫♪')"));
        if (R.bool((R.bool((R.cmp($.weather, 1) > 0)) && R.bool((R.cmp($.weather, 17) < 0))))) {
          $.weather = 0;
          c.f.save_gameinfo();
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023688⟫</span><br>");
        }
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND hp<=0 AND type NOT IN (88,92)")));
        $.corpse_cnt = 0;
        $.best_item = null;
        $.total_money = 0;
        _loop16: while (R.bool(($.cdata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.increment(R.slot($, "corpse_cnt"), 1, true);
          R.modify(R.slot($, "total_money"), "+", c.f.intval(R.at($.cdata, "money")));
          if (R.bool(R.eq($.best_item, null, true))) {
            $.slots = R.list([
              R.dict([
                "n", R.copy(R.at($.cdata, "wep")),
                "k", R.copy(R.at($.cdata, "wepk")),
                "e", R.copy(R.at($.cdata, "wepe")),
                "s", R.copy(R.at($.cdata, "weps")),
                "sk", R.copy(R.at($.cdata, "wepsk")),
                "p", R.copy((R.bool((R.lookup($.cdata, "weppara") != null)) ? R.at($.cdata, "weppara") : ""))
              ]),
              R.dict([
                "n", R.copy(R.at($.cdata, "arb")),
                "k", R.copy(R.at($.cdata, "arbk")),
                "e", R.copy(R.at($.cdata, "arbe")),
                "s", R.copy(R.at($.cdata, "arbs")),
                "sk", R.copy(R.at($.cdata, "arbsk")),
                "p", R.copy((R.bool((R.lookup($.cdata, "arbpara") != null)) ? R.at($.cdata, "arbpara") : ""))
              ]),
              R.dict([
                "n", R.copy(R.at($.cdata, "arh")),
                "k", R.copy(R.at($.cdata, "arhk")),
                "e", R.copy(R.at($.cdata, "arhe")),
                "s", R.copy(R.at($.cdata, "arhs")),
                "sk", R.copy(R.at($.cdata, "arhsk")),
                "p", R.copy((R.bool((R.lookup($.cdata, "arhpara") != null)) ? R.at($.cdata, "arhpara") : ""))
              ]),
              R.dict([
                "n", R.copy(R.at($.cdata, "ara")),
                "k", R.copy(R.at($.cdata, "arak")),
                "e", R.copy(R.at($.cdata, "arae")),
                "s", R.copy(R.at($.cdata, "aras")),
                "sk", R.copy(R.at($.cdata, "arask")),
                "p", R.copy((R.bool((R.lookup($.cdata, "arapara") != null)) ? R.at($.cdata, "arapara") : ""))
              ]),
              R.dict([
                "n", R.copy(R.at($.cdata, "arf")),
                "k", R.copy(R.at($.cdata, "arfk")),
                "e", R.copy(R.at($.cdata, "arfe")),
                "s", R.copy(R.at($.cdata, "arfs")),
                "sk", R.copy(R.at($.cdata, "arfsk")),
                "p", R.copy((R.bool((R.lookup($.cdata, "arfpara") != null)) ? R.at($.cdata, "arfpara") : ""))
              ]),
              R.dict([
                "n", R.copy(R.at($.cdata, "art")),
                "k", R.copy(R.at($.cdata, "artk")),
                "e", R.copy(R.at($.cdata, "arte")),
                "s", R.copy(R.at($.cdata, "arts")),
                "sk", R.copy(R.at($.cdata, "artsk")),
                "p", R.copy((R.bool((R.lookup($.cdata, "artpara") != null)) ? R.at($.cdata, "artpara") : ""))
              ])
            ]);
            _loop17: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
              c.tick();
              R.child(R.slot($, "slots")).value = R.dict([
                "n", R.copy(R.at($.cdata, (R.str("itm") + R.str($.i)))),
                "k", R.copy(R.at($.cdata, (R.str("itmk") + R.str($.i)))),
                "e", R.copy(R.at($.cdata, (R.str("itme") + R.str($.i)))),
                "s", R.copy(R.at($.cdata, (R.str("itms") + R.str($.i)))),
                "sk", R.copy(R.at($.cdata, (R.str("itmsk") + R.str($.i)))),
                "p", R.copy((R.bool((R.lookup($.cdata, (R.str("itmpara") + R.str($.i))) != null)) ? R.at($.cdata, (R.str("itmpara") + R.str($.i))) : ""))
              ]);
            }
            const _loop18Source = $.slots;
            _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
              c.tick();
              $.sl = R.copy(_loop18Source[_loop18Key]);
              if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.sl, "s")))) && R.bool(!R.bool(!R.bool(R.lookup($.sl, "n")))))) && R.bool(!R.eq(R.at($.sl, "n"), "⟦i00428⟧")))) && R.bool(!R.eq(R.at($.sl, "n"), "⟦i02635⟧"))))) {
                if (R.bool((R.bool(R.eq($.best_item, null, true)) || R.bool((R.cmp(c.f.intval(R.at($.sl, "e")), c.f.intval(R.at($.best_item, "e"))) > 0))))) {
                  $.best_item = R.copy($.sl);
                }
              }
            }
          }
          R.child(R.slot($, "cdata"), "wep").value = "";
          R.child(R.slot($, "cdata"), "wepk").value = "";
          R.child(R.slot($, "cdata"), "wepe").value = 0;
          R.child(R.slot($, "cdata"), "weps").value = 0;
          R.child(R.slot($, "cdata"), "wepsk").value = "";
          R.child(R.slot($, "cdata"), "arb").value = "";
          R.child(R.slot($, "cdata"), "arbk").value = "";
          R.child(R.slot($, "cdata"), "arbe").value = 0;
          R.child(R.slot($, "cdata"), "arbs").value = 0;
          R.child(R.slot($, "cdata"), "arbsk").value = "";
          R.child(R.slot($, "cdata"), "arh").value = "";
          R.child(R.slot($, "cdata"), "arhk").value = "";
          R.child(R.slot($, "cdata"), "arhe").value = 0;
          R.child(R.slot($, "cdata"), "arhs").value = 0;
          R.child(R.slot($, "cdata"), "arhsk").value = "";
          R.child(R.slot($, "cdata"), "ara").value = "";
          R.child(R.slot($, "cdata"), "arak").value = "";
          R.child(R.slot($, "cdata"), "arae").value = 0;
          R.child(R.slot($, "cdata"), "aras").value = 0;
          R.child(R.slot($, "cdata"), "arask").value = "";
          R.child(R.slot($, "cdata"), "arf").value = "";
          R.child(R.slot($, "cdata"), "arfk").value = "";
          R.child(R.slot($, "cdata"), "arfe").value = 0;
          R.child(R.slot($, "cdata"), "arfs").value = 0;
          R.child(R.slot($, "cdata"), "arfsk").value = "";
          R.child(R.slot($, "cdata"), "art").value = "";
          R.child(R.slot($, "cdata"), "artk").value = "";
          R.child(R.slot($, "cdata"), "arte").value = 0;
          R.child(R.slot($, "cdata"), "arts").value = 0;
          R.child(R.slot($, "cdata"), "artsk").value = "";
          _loop19: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            R.child(R.slot($, "cdata"), (R.str("itm") + R.str($.i))).value = "";
            R.child(R.slot($, "cdata"), (R.str("itmk") + R.str($.i))).value = "";
            R.child(R.slot($, "cdata"), (R.str("itme") + R.str($.i))).value = 0;
            R.child(R.slot($, "cdata"), (R.str("itms") + R.str($.i))).value = 0;
            R.child(R.slot($, "cdata"), (R.str("itmsk") + R.str($.i))).value = "";
            R.child(R.slot($, "cdata"), (R.str("itmpara") + R.str($.i))).value = "";
          }
          R.child(R.slot($, "cdata"), "money").value = 0;
          R.child(R.slot($, "cdata"), "pls").value = 254;
          c.f.player_save($.cdata);
        }
        if (R.bool(c.f.function_exists("lost_searchmemory"))) {
          c.f.lost_searchmemory("all", R.slot($, "pdata"));
        }
        if (R.bool((R.cmp($.corpse_cnt, 0) > 0))) {
          $.hp_gain = (R.num(c.f.round((R.num($.mhp) * R.num(0.25)))) * R.num($.corpse_cnt));
          $.sp_gain = (R.num(c.f.round((R.num($.msp) * R.num(0.25)))) * R.num($.corpse_cnt));
          if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
            R.modify(R.slot($, "mhp"), "+", (R.num(15) * R.num($.corpse_cnt)));
            $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.hp_gain)));
          }
          R.modify(R.slot($, "mss"), "+", (R.num(10) * R.num($.corpse_cnt)));
          R.modify(R.slot($, "ss"), "+", (R.num(10) * R.num($.corpse_cnt)));
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.sp_gain)));
          R.modify(R.slot($, "rp"), "-", (R.num(60) * R.num($.corpse_cnt)));
          $.sk_up = (R.num(10) * R.num($.corpse_cnt));
          R.modify(R.slot($, "wp"), "+", $.sk_up);
          R.modify(R.slot($, "wk"), "+", $.sk_up);
          R.modify(R.slot($, "wg"), "+", $.sk_up);
          R.modify(R.slot($, "wc"), "+", $.sk_up);
          R.modify(R.slot($, "wd"), "+", $.sk_up);
          R.modify(R.slot($, "wf"), "+", $.sk_up);
          R.modify(R.slot($, "money"), "+", $.total_money);
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songFarewell",{count:'<span class="yellow">'+R.str($.corpse_cnt)+'</span>',gain:'<span class="yellow">'+R.str($.sk_up)+'</span>'}))+'</span>'+"<br>");
          if (R.bool((R.bool(!R.eq($.best_item, null, true)) && R.bool(!R.bool($.itms0))))) {
            $.itm0 = R.copy(R.at($.best_item, "n"));
            $.itmk0 = R.copy(R.at($.best_item, "k"));
            $.itme0 = R.copy(R.at($.best_item, "e"));
            $.itms0 = R.copy(R.at($.best_item, "s"));
            $.itmsk0 = R.copy(R.at($.best_item, "sk"));
            $.itmpara0 = R.copy(R.at($.best_item, "p"));
            R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songToken",{item:'<span class="yellow">'+R.str($.itm0)+'</span>'}))+'</span>'+"<br>");
          }
        } else {
          $.d_heal = R.copy(c.f.min($.mhp, c.f.max(20, (R.num(c.f.intval($.deathnum)) * R.num(10)))));
          if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
            $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.d_heal)));
          }
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.d_heal)));
          R.modify(R.slot($, "rp"), "-", c.f.min(100, c.f.max(10, (R.num(c.f.intval($.deathnum)) * R.num(5)))));
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songMemorial",{heal:'<span class="yellow">'+R.str($.d_heal)+'</span>'}))+'</span>'+"<br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00006⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026219⟫♪<br>\n\t\t\t\t♪⟪026220⟫♪<br>\n\t\t\t\t♪⟪026221⟫♪<br>\n\t\t\t\t♪⟪026222⟫♪<br>");
        R.alias(R.slot($, "database"), R.slot(c.globals, "database"));
        $.chat = R.dict(["type", 0, "time", R.copy($.now), "send", R.copy(c.f.htmlspecialchars($.name, c.constant("ENT_QUOTES"), "UTF-8")), "recv", "", "msg", "♪Any time , stay beside me...♪"]);
        if (R.bool(R.eq($.database, "mysql", true))) {
          R.child(R.slot($, "chat"), "send").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "send")));
        }
        $.db.array_insert((R.str($.tablepre) + R.str("chat")), $.chat);
        R.child(R.slot($, "clbpara"), "setsuna_mute").value = 3;
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills.func.php")), $, true, false);
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND hp>0 AND type=0 AND pid!='" + R.str($.pid) + "'")));
        $.frozen_cnt = 0;
        _loop20: while (R.bool(($.tdata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "tdata"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.tdata, "clbpara")));
          if (R.bool(R.eq(c.f.strpos(R.at($.tdata, "inf"), "i"), false, true))) {
            R.modify(R.child(R.slot($, "tdata"), "inf"), ".", "i");
          }
          c.f.getclubskill("inf_dizzy", R.child(R.slot($, "tdata"), "clbpara"));
          c.f.set_starttimes("inf_dizzy", R.child(R.slot($, "tdata"), "clbpara"));
          c.f.set_lasttimes("inf_dizzy", 5, R.child(R.slot($, "tdata"), "clbpara"));
          c.f.player_save($.tdata);
          R.increment(R.slot($, "frozen_cnt"), 1, true);
        }
        R.modify(R.slot($,"log"),".",'<span class="cyan">'+R.str(event("songFreeze",{count:'<span class="yellow">'+R.str($.frozen_cnt)+'</span>'}))+'</span>'+"<br>");
        if (R.bool((R.bool((R.bool(c.f.in_array($.pls, R.list([3, 12, 18, 20]))) && R.bool($.weps))) && R.bool(!R.eq($.wep, "⟦i00428⟧"))))) {
          $.rv3 = R.copy((R.bool((R.lookup($.clbpara, "randver3") != null)) ? c.f.intval(R.at($.clbpara, "randver3")) : 0));
          $.target_sk = R.copy((R.bool((R.bool((R.cmp($.rv3, 500) >= 0)) && R.bool(R.eq(c.f.strpos($.wepsk, "x"), false, true)))) ? "x" : "k"));
          if (R.bool(R.eq(c.f.strpos($.wepsk, $.target_sk), false, true))) {
            R.modify(R.slot($, "wepsk"), ".", $.target_sk);
            $.sk_name = R.copy((R.bool(R.eq($.target_sk, "x")) ? "⟪002209⟫" : "⟪001389⟫"));
            R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songCrystal",{weapon:'<span class="yellow">'+R.str($.wep)+'</span>',trait:'<span class="yellow">'+R.str($.sk_name)+'</span>'}))+'</span>'+"<br>");
          } else {
            R.modify(R.slot($, "wepe"), "+", 30);
            if (R.bool((R.bool(c.f.is_numeric($.weps)) && R.bool(!R.eq($.weps, $.nosta))))) {
              R.modify(R.slot($, "weps"), "+", 10);
            }
            R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songMemory",{weapon:'<span class="yellow">'+R.str($.wep)+'</span>'}))+'</span>'+"<br>");
          }
        }
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00007⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026223⟫♪<br>\n\t\t\t\t♪⟪026224⟫♪<br>\n\t\t\t\t♪⟪026225⟫♪<br>\n\t\t\t\t♪⟪026226⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026226⟫♪')"));
        $.inf = "";
        $.rage = R.copy(c.f.max($.rage, 100));
        R.child(R.slot($, "clbpara"), "song_rolling").value = R.add((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "song_rolling")))) ? c.f.intval(R.at($.clbpara, "song_rolling")) : 0), 1);
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songRolling",{state:'<span class="yellow">'+R.str(event("songStacks",{count:R.at($.clbpara,"song_rolling")}))+'</span>'}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00008⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026227⟫♪<br>\n\t\t\t\t♪⟪026228⟫♪<br>\n\t\t\t\t♪⟪026229⟫♪<br>\n\t\t\t\t♪⟪026230⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026227⟫♪')"));
        R.child(R.slot($, "clbpara"), "song_torinouta").value = R.add((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "song_torinouta")))) ? c.f.intval(R.at($.clbpara, "song_torinouta")) : 0), 1);
        $.stage = R.copy(R.at($.clbpara, "song_torinouta"));
        if (R.bool(R.eq($.stage, 1))) {
          $.inf = R.copy(c.f.str_replace(R.list(["f", "a"]), "", $.inf));
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, 100)));
          if (R.bool((R.cmp($.weather, 17) < 0))) {
            $.weather = 1;
            c.f.save_gameinfo();
          }
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023749⟫</span><br>");
        } else if (R.bool(R.eq($.stage, 2))) {
          R.modify(R.slot($, "msp"), "+", 60);
          $.sp = R.copy($.msp);
          R.modify(R.slot($, "wp"), "+", 15);
          R.modify(R.slot($, "wk"), "+", 15);
          R.modify(R.slot($, "wg"), "+", 15);
          R.modify(R.slot($, "wc"), "+", 15);
          R.modify(R.slot($, "wd"), "+", 15);
          R.modify(R.slot($, "wf"), "+", 15);
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023750⟫</span><br>");
          if (R.bool((R.bool(R.eq($.pls, 12)) || R.bool(R.eq($.pls, 8))))) {
            if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
              R.modify(R.slot($, "mhp"), "+", 60);
              $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 60)));
            }
            R.modify(R.slot($, "rp"), "-", 80);
            R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023751⟫</span><br>");
          }
        } else if (R.bool(R.eq($.stage, 3))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills.func.php")), $, true, false);
          c.f.getclubskill("npc_flying", R.slot($, "clbpara"));
          if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "skill"))) || R.bool(!R.bool(c.f.in_array("npc_flying", R.at($.clbpara, "skill"))))))) {
            R.child(R.child(R.slot($, "clbpara"), "skill")).value = "npc_flying";
          }
          $.sp = R.copy($.msp);
          R.modify(R.slot($, "wp"), "+", 15);
          R.modify(R.slot($, "wk"), "+", 15);
          R.modify(R.slot($, "wg"), "+", 15);
          R.modify(R.slot($, "wc"), "+", 15);
          R.modify(R.slot($, "wd"), "+", 15);
          R.modify(R.slot($, "wf"), "+", 15);
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023752⟫<span class=\"yellow\">⟪023753⟫</span>⟪023754⟫</span><br>");
        } else {
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, 100)));
          R.modify(R.slot($, "wp"), "+", 10);
          R.modify(R.slot($, "wk"), "+", 10);
          R.modify(R.slot($, "wg"), "+", 10);
          R.modify(R.slot($, "wc"), "+", 10);
          R.modify(R.slot($, "wd"), "+", 10);
          R.modify(R.slot($, "wf"), "+", 10);
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023755⟫</span><br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00009⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026231⟫♪<br>\n\t\t\t\t♪⟪026232⟫♪<br>\n\t\t\t\t♪⟪026233⟫♪<br>\n\t\t\t\t♪⟪026234⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026231⟫♪')"));
        $.philo_cnt = R.add((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "song_philosophyz")))) ? c.f.intval(R.at($.clbpara, "song_philosophyz")) : 0), 1);
        R.child(R.slot($, "clbpara"), "song_philosophyz").value = R.copy($.philo_cnt);
        $.inf_cnt = R.copy(c.f.strlen($.inf));
        $.lost_hp = R.copy(c.f.max(0, (R.num($.mhp) - R.num($.hp))));
        $.inf = "";
        $.att_gain = R.copy((R.bool((R.cmp($.philo_cnt, 5) <= 0)) ? c.f.intval(c.f.ceil(R.arithmetic((R.num($.inf_cnt) * R.num(25)), "/", $.philo_cnt))) : 0));
        $.def_gain = R.copy((R.bool((R.cmp($.philo_cnt, 5) <= 0)) ? c.f.intval(c.f.ceil(R.arithmetic((R.num($.inf_cnt) * R.num(25)), "/", $.philo_cnt))) : 0));
        $.mhp_gain = R.copy((R.bool((R.cmp($.philo_cnt, 5) <= 0)) ? c.f.min(c.f.intval(c.f.round(R.arithmetic(1500, "/", $.philo_cnt))), c.f.intval(c.f.round(R.arithmetic((R.num($.lost_hp) * R.num(0.2)), "/", $.philo_cnt)))) : 0));
        R.modify(R.slot($, "att"), "+", $.att_gain);
        R.modify(R.slot($, "def"), "+", $.def_gain);
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          R.modify(R.slot($, "mhp"), "+", $.mhp_gain);
          $.hp = R.copy($.mhp);
        }
        if (R.bool((R.cmp($.philo_cnt, 5) <= 0))) {
          $.equip_cap = R.copy(c.f.intval(c.f.ceil(R.arithmetic(500, "/", $.philo_cnt))));
          if (R.bool((R.cmp($.wepe, 0) > 0))) {
            R.modify(R.slot($, "wepe"), "+", c.f.min($.equip_cap, c.f.intval(c.f.ceil(R.arithmetic((R.num($.wepe) * R.num(0.15)), "/", $.philo_cnt)))));
          }
          if (R.bool((R.bool((R.bool(c.f.is_numeric($.weps)) && R.bool((R.cmp($.weps, 0) > 0)))) && R.bool(!R.eq($.weps, $.nosta))))) {
            R.modify(R.slot($, "weps"), "+", c.f.min($.equip_cap, c.f.intval(c.f.ceil(R.arithmetic((R.num($.weps) * R.num(0.15)), "/", $.philo_cnt)))));
          }
          if (R.bool((R.cmp($.arbe, 0) > 0))) {
            R.modify(R.slot($, "arbe"), "+", c.f.min($.equip_cap, c.f.intval(c.f.ceil(R.arithmetic((R.num($.arbe) * R.num(0.15)), "/", $.philo_cnt)))));
          }
          if (R.bool((R.bool((R.bool(c.f.is_numeric($.arbs)) && R.bool((R.cmp($.arbs, 0) > 0)))) && R.bool(!R.eq($.arbs, $.nosta))))) {
            R.modify(R.slot($, "arbs"), "+", c.f.min($.equip_cap, c.f.intval(c.f.ceil(R.arithmetic((R.num($.arbs) * R.num(0.15)), "/", $.philo_cnt)))));
          }
        }
        $.mss = R.copy(c.f.max(0, (R.num($.mss) - R.num(20))));
        if (R.bool((R.cmp($.ss, $.mss) > 0))) {
          $.ss = R.copy($.mss);
        }
        if (R.bool((R.cmp($.rp, 0) > 0))) {
          $.rp = R.copy(c.f.floor((R.num($.rp) * R.num(0.7))));
        }
        R.child(R.slot($, "clbpara"), "rewrite_kagari_shield").value = 1;
        if (R.bool((R.cmp($.philo_cnt, 5) <= 0))) {
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songRewrite",{hp:'<span class="yellow">'+R.str($.mhp_gain)+'</span>',power:'<span class="yellow">'+R.str($.att_gain)+'</span>'}))+'</span>'+"<br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">【Rewrite⟪023771⟫/⟪023770⟫</span><br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00010⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026235⟫♪<br>\n\t\t\t\t♪⟪026236⟫♪<br>\n\t\t\t\t♪⟪026237⟫♪<br>\n\t\t\t\t♪⟪026238⟫♪<br>\n\t\t\t\t♪⟪026239⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026235⟫♪')"));
        R.modify(R.slot($, "rp"), "-", 50);
        $.rv1 = R.copy((R.bool((R.lookup($.clbpara, "randver1") != null)) ? c.f.max(10, c.f.intval(R.at($.clbpara, "randver1"))) : 30));
        $.moon_dango_e = R.copy(c.f.rand(10, $.rv1));
        $.dangos = R.list([
          R.dict(["n", "⟦i03285⟧", "k", "HB", "e", 120, "s", 2, "sk", "u"]),
          R.dict(["n", "⟦i03286⟧", "k", "HH", "e", 250, "s", 2, "sk", "z"]),
          R.dict(["n", "⟦i03287⟧", "k", "HM", "e", R.copy($.moon_dango_e), "s", 1, "sk", ""]),
          R.dict(["n", "⟦i03288⟧", "k", "MD", "e", 15, "s", 2, "sk", ""]),
          R.dict(["n", "⟦i03289⟧", "k", "HB", "e", 80, "s", 4, "sk", ""])
        ]);
        $.picked = R.copy(R.at($.dangos, c.f.array_rand($.dangos)));
        $.placed = false;
        if (R.bool(!R.bool($.itms0))) {
          $.itm0 = R.copy(R.at($.picked, "n"));
          $.itmk0 = R.copy(R.at($.picked, "k"));
          $.itme0 = R.copy(R.at($.picked, "e"));
          $.itms0 = R.copy(R.at($.picked, "s"));
          $.itmsk0 = R.copy(R.at($.picked, "sk"));
          $.itmpara0 = "";
          $.placed = true;
        } else {
          _loop21: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) {
              $[R.str((R.str("itm") + R.str($.i)))] = R.copy(R.at($.picked, "n"));
              $[R.str((R.str("itmk") + R.str($.i)))] = R.copy(R.at($.picked, "k"));
              $[R.str((R.str("itme") + R.str($.i)))] = R.copy(R.at($.picked, "e"));
              $[R.str((R.str("itms") + R.str($.i)))] = R.copy(R.at($.picked, "s"));
              $[R.str((R.str("itmsk") + R.str($.i)))] = R.copy(R.at($.picked, "sk"));
              $[R.str((R.str("itmpara") + R.str($.i)))] = "";
              $.placed = true;
              break _loop21;
            }
          }
        }
        if (R.bool($.placed)) {
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songTreat",{item:'<span class="yellow">'+R.str(R.at($.picked,"n"))+'</span>'}))+'</span>'+"<br>");
        } else {
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('" + R.str(R.at($.picked, "n")) + "', '" + R.str(R.at($.picked, "k")) + "', '" + R.str(R.at($.picked, "e")) + "', '" + R.str(R.at($.picked, "s")) + "', '" + R.str(R.at($.picked, "sk")) + "', '" + R.str($.pls) + "')"));
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songTreatDrop",{item:'<span class="yellow">'+R.str(R.at($.picked,"n"))+'</span>'}))+'</span>'+"<br>");
        }
        if (R.bool(R.eq($.weather, 18))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "wth18etime"))))) {
            R.modify(R.child(R.slot($, "gamevars"), "wth18etime"), "+", 120);
            c.f.save_gameinfo();
          }
          if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
            R.modify(R.slot($, "hp"), "+", 50);
          }
          R.modify(R.slot($, "sp"), "+", 50);
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023785⟫</span><br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00011⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026240⟫♪<br>\n\t\t\t\t♪⟪026241⟫♪<br>\n\t\t\t\t♪⟪026242⟫♪<br>\n\t\t\t\t♪⟪026243⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026244⟫♪')"));
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap WHERE pls='" + R.str($.pls) + "'"));
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "skill")))) && R.bool(c.f.in_array("inf_cursed", R.at($.clbpara, "skill")))))) {
          R.child(R.slot($, "clbpara"), "skill").value = R.copy(c.f.array_values(c.f.array_diff(R.at($.clbpara, "skill"), R.list(["inf_cursed"]))));
        }
        const _loop22Source = R.list(["wepsk", "arbsk", "arhsk", "arask", "arfsk", "artsk"]);
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.eq_sk = R.copy(_loop22Source[_loop22Key]);
          if (R.bool((R.bool(!R.bool(!R.bool($[R.str($.eq_sk)]))) && R.bool(!R.eq(c.f.strpos($[R.str($.eq_sk)], "V"), false, true))))) {
            $[R.str($.eq_sk)] = R.copy(c.f.str_replace("V", "", $[R.str($.eq_sk)]));
          }
        }
        if (R.bool((R.cmp($.rage, 0) > 0))) {
          $.sp = R.copy(c.f.min($.msp, R.add($.sp, (R.num($.rage) * R.num(2)))));
          R.modify(R.slot($, "exp"), "+", $.rage);
          $.rage = 0;
        }
        $.bid = 0;
        $.action = "";
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND hp>0 AND type=0 AND pid!='" + R.str($.pid) + "'")));
        _loop23: while (R.bool(($.fdata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          if (R.bool((R.cmp(R.at($.fdata, "rage"), 0) > 0))) {
            R.child(R.slot($, "fdata"), "sp").value = R.copy(c.f.min(R.at($.fdata, "msp"), R.add(R.at($.fdata, "sp"), (R.num(R.at($.fdata, "rage")) * R.num(2)))));
            R.modify(R.child(R.slot($, "fdata"), "exp"), "+", R.at($.fdata, "rage"));
            R.child(R.slot($, "fdata"), "rage").value = 0;
          }
          R.child(R.slot($, "fdata"), "bid").value = 0;
          R.child(R.slot($, "fdata"), "action").value = "";
          c.f.player_save($.fdata);
        }
        if (R.bool(!R.bool($.itms0))) {
          $.itm0 = "⟦i02691⟧";
          $.itmk0 = "HB";
          $.itme0 = 150;
          $.itms0 = 2;
          $.itmsk0 = "z";
          $.itmpara0 = "";
        } else {
          $.db.query(("INSERT INTO " + R.str($.tablepre) + "mapitem (itm, itmk, itme, itms, itmsk, pls) VALUES ('⟪023792⟫', 'HB', '150', '2', 'z', '" + R.str($.pls) + "')"));
        }
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023793⟫<span class=\"yellow\">⟪023792⟫</span>⟪025704⟫</span><br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00012⟧"))) {
        $.song_pls = R.copy($.pls);
        R.modify(R.slot($, "log"), ".", "♪⟪026245⟫♪<br>\n\t\t\t\t♪⟪026246⟫♪<br>\n\t\t\t\t♪⟪026247⟫♪<br>\n\t\t\t\t♪⟪026248⟫♪<br>\n\t\t\t\t♪⟪026249⟫♪<br>\n\t\t\t\t♪⟪026250⟫♪<br>\n\t\t\t\t♪⟪026251⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026251⟫♪')"));
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          R.modify(R.slot($, "hp"), "+", c.f.ceil((R.num(c.f.max(0, (R.num($.mhp) - R.num($.hp)))) * R.num(0.5))));
        }
        R.modify(R.slot($, "sp"), "+", c.f.ceil((R.num(c.f.max(0, (R.num($.msp) - R.num($.sp)))) * R.num(0.5))));
        if (R.bool(!R.bool(!R.bool($.inf)))) {
          $.cut_len = R.copy(c.f.floor(R.arithmetic(c.f.strlen($.inf), "/", 2)));
          $.inf = R.copy((R.bool((R.cmp($.cut_len, 0) > 0)) ? c.f.substr($.inf, 0, $.cut_len) : ""));
        }
        $.weather = 17;
        c.f.save_gameinfo();
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/item2.func.php")), $, true, false);
        c.f.newradar(2);
        if (R.bool((R.bool(!R.bool((R.lookup($.clbpara, "star_mark_pls") != null))) || R.bool(R.eq(R.at($.clbpara, "star_mark_pls"), "", true))))) {
          R.child(R.slot($, "clbpara"), "star_mark_pls").value = R.copy(c.f.intval($.pls));
          if (R.bool(c.f.is_array($.arealist))) {
            $.pos = R.copy(c.f.array_search($.pls, $.arealist));
            if (R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, $.areanum) > 0))))) {
              R.remove($.arealist, $.pos);
              R.child(R.slot($, "arealist")).value = R.copy($.pls);
              $.arealist = R.copy(c.f.array_values($.arealist));
              c.f.save_gameinfo();
            }
          }
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songMark",{place:'<span class="yellow">'+R.str(R.at($.plsinfo,$.pls))+'</span>'}))+'</span>'+"<br>");
        } else {
          $.target_pls = R.copy(c.f.intval(R.at($.clbpara, "star_mark_pls")));
          R.remove($.clbpara, "star_mark_pls");
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/search.func.php")), $, true, false);
          $.safepls = R.copy(c.f.get_safe_plslist(0));
          if (R.bool((R.bool(!R.bool(c.f.in_array($.target_pls, $.safepls))) && R.bool(!R.bool(!R.bool($.safepls)))))) {
            $.target_pls = R.copy(R.at($.safepls, c.f.array_rand($.safepls)));
          }
          $.pls = R.copy($.target_pls);
          if (R.bool((R.bool(!R.eq($.pls, $.song_pls)) && R.bool(c.f.function_exists("daily_bingo_visit"))))) {
            c.f.daily_bingo_visit(R.slot($, "pdata"));
          }
          $.bid = 0;
          $.action = "";
          if (R.bool(c.f.function_exists("lost_searchmemory"))) {
            c.f.lost_searchmemory("all", R.slot($, "pdata"));
          }
          R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songReturn",{place:'<span class="yellow">'+R.str(R.at($.plsinfo,$.pls))+'</span>'}))+'</span>'+"<br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.song_pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.song_pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00013⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026252⟫♪<br>\n\t\t\t\t♪⟪026253⟫♪<br>\n\t\t\t\t♪⟪026254⟫♪<br>\n\t\t\t\t♪⟪026255⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026256⟫♪')"));
        $.pose = 6;
        R.child(R.slot($, "clbpara"), "japari_line").value = 5;
        $.sk_map = R.dict(["wp", R.copy($.wp), "wk", R.copy($.wk), "wg", R.copy($.wg), "wc", R.copy($.wc), "wd", R.copy($.wd), "wf", R.copy($.wf)]);
        c.f.arsort(R.slot($, "sk_map"));
        $.top_sk = R.copy(c.f.key($.sk_map));
        R.modify(R.slot($, R.str($.top_sk)), "+", 40);
        $.boosted_food = 0;
        _loop24: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.k = R.copy($[R.str((R.str("itmk") + R.str($.i)))]);
          if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) && R.bool(c.f.is_numeric($[R.str((R.str("itms") + R.str($.i)))])))) && R.bool(!R.eq($[R.str((R.str("itms") + R.str($.i)))], $.nosta)))) && R.bool((R.bool((R.bool(R.eq(c.f.strpos($.k, "HH"), 0, true)) || R.bool(R.eq(c.f.strpos($.k, "HS"), 0, true)))) || R.bool(R.eq(c.f.strpos($.k, "HB"), 0, true))))))) {
            R.modify(R.slot($, R.str((R.str("itms") + R.str($.i)))), "+", 1);
            R.increment(R.slot($, "boosted_food"), 1, true);
          }
        }
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songTrain",{stance:'<span class="yellow">'+R.str("⟪003320⟫")+'</span>',count:'<span class="yellow">'+R.str($.boosted_food)+'</span>'}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00014⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026257⟫♪<br>\n\t\t\t\t♪⟪026258⟫♪<br>\n\t\t\t\t♪⟪026259⟫♪<br>\n\t\t\t\t♪⟪026260⟫♪<br>\n\t\t\t\t♪⟪026261⟫♪<br>\n\t\t\t\t♪⟪026262⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026263⟫♪')"));
        $.inf = R.copy(c.f.str_replace("i", "", $.inf));
        if (R.bool((R.bool((R.cmp($.arbs, 0) > 0)) && R.bool(R.eq(c.f.strpos($.arbsk, "I"), false, true))))) {
          R.modify(R.slot($, "arbsk"), ".", "I");
        }
        if (R.bool(c.f.in_array($.weather, R.list([3, 4, 5, 6, 7, 12, 13])))) {
          $.ss_refund = R.copy(c.f.max(15, c.f.floor(R.arithmetic($.r, "/", 2))));
          $.ss = R.copy(c.f.min($.mss, R.add($.ss, $.ss_refund)));
          R.modify(R.slot($, "wp"), "+", 25);
          R.modify(R.slot($, "wk"), "+", 25);
          R.modify(R.slot($, "wg"), "+", 25);
          R.modify(R.slot($, "wc"), "+", 25);
          R.modify(R.slot($, "wd"), "+", 25);
          R.modify(R.slot($, "wf"), "+", 25);
          R.modify(R.slot($,"log"),".",'<span class="cyan">'+R.str(event("songStorm",{gain:'<span class="yellow">'+R.str($.ss_refund)+'</span>'}))+'</span>'+"<br>");
        }
        $.old_rv1 = R.copy((R.bool((R.lookup($.clbpara, "randver1") != null)) ? c.f.intval(R.at($.clbpara, "randver1")) : 64));
        R.child(R.slot($, "clbpara"), "randver1").value = R.copy(c.f.max(1, c.f.min(160, R.add($.old_rv1, c.f.rand((-R.num(32)), 48)))));
        R.child(R.slot($, "clbpara"), "charge1").value = 101;
        $.over_heal = R.copy(c.f.rand(120, c.f.max(120, (R.num(R.at($.clbpara, "randver1")) * R.num(3)))));
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          R.modify(R.slot($, "hp"), "+", $.over_heal);
        }
        R.modify(R.slot($, "sp"), "+", $.over_heal);
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songSky",{heal:'<span class="yellow">'+R.str($.over_heal)+'</span>'}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00020⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026264⟫♪<br>\n\t\t\t\t♪⟪026265⟫♪<br>\n\t\t\t\t♪⟪026266⟫♪<br>\n\t\t\t\t♪⟪026267⟫♪<br>\n\t\t\t\t♪⟪026268⟫♪<br>");
        R.alias(R.slot($, "database"), R.slot(c.globals, "database"));
        $.chat = R.dict(["type", 0, "time", R.copy($.now), "send", R.copy(c.f.htmlspecialchars($.name, c.constant("ENT_QUOTES"), "UTF-8")), "recv", "", "msg", "♪⟪026264⟫♪"]);
        if (R.bool(R.eq($.database, "mysql", true))) {
          R.child(R.slot($, "chat"), "send").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "send")));
          R.child(R.slot($, "chat"), "msg").value = R.copy(c.f.mysql_real_escape_string(R.at($.chat, "msg")));
        }
        $.db.array_insert((R.str($.tablepre) + R.str("chat")), $.chat);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills.func.php")), $, true, false);
        if (R.bool(c.f.getclubskill("gravity", R.slot($, "clbpara")))) {
          R.modify(R.slot($, "log"), ".", "<span class=\"clan\">⟪023832⟫<span class=\"yellow\">⟪023833⟫</span>⟪025704⟫</span><br>");
        } else {
          R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023834⟫</span><br>");
        }
        $.place = R.copy(c.f.intval($.pls));
        $.singer_id = R.copy(c.f.intval($.pid));
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.place) + "' AND type=0 AND hp>0 AND pid!='" + R.str($.singer_id) + "'")));
        _loop25: while (R.bool(($.target = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.child(R.slot($, "target"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.target, "clbpara")));
          R.modify(R.child(R.slot($, "target"), "mhp"), "+", 10);
          R.child(R.slot($, "target"), "hp").value = R.copy(c.f.min(R.at($.target, "mhp"), R.add(R.at($.target, "hp"), 10)));
          c.f.player_save($.target);
          $.target_name = R.copy(c.f.htmlspecialchars(R.at($.target, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
          R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songGravity",{who:$.target_name,song:"⟦s00020⟧"}))+'</span>'+"<br>");
        }
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, (R.lookup($.plsinfo, $.pls, true) ?? R.at(R.at($.hplsinfo, $.pgroup), $.pls)), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00015⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪023837⟫♪<br>\n\t\t\t\t♪⟪026269⟫♪<br>\n\t\t\t\t♪⟪023837⟫♪<br>\n\t\t\t\t♪⟪026270⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026271⟫♪')"));
        $.inf_cnt = R.copy(c.f.strlen($.inf));
        $.inf = "";
        $.mult = R.copy((R.bool((R.bool((R.cmp($.weather, 3) >= 0)) && R.bool((R.cmp($.weather, 16) <= 0)))) ? 2 : 1));
        $.def_gain = (R.num((R.num($.inf_cnt) * R.num(20))) * R.num($.mult));
        $.mhp_gain = (R.num((R.num($.inf_cnt) * R.num(30))) * R.num($.mult));
        R.modify(R.slot($, "def"), "+", $.def_gain);
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          R.modify(R.slot($, "mhp"), "+", $.mhp_gain);
        }
        $.rv1 = R.copy((R.bool((R.lookup($.clbpara, "randver1") != null)) ? c.f.intval(R.at($.clbpara, "randver1")) : 64));
        $.rv2 = R.copy((R.bool((R.lookup($.clbpara, "randver2") != null)) ? c.f.intval(R.at($.clbpara, "randver2")) : 128));
        $.rv3 = R.copy((R.bool((R.lookup($.clbpara, "randver3") != null)) ? c.f.intval(R.at($.clbpara, "randver3")) : 256));
        R.child(R.slot($, "clbpara"), "randver1").value = R.copy(c.f.max(1, c.f.min(128, R.add($.rv1, c.f.rand((-R.num(24)), 32)))));
        R.child(R.slot($, "clbpara"), "randver2").value = R.copy(c.f.max(1, c.f.min(256, R.add($.rv2, c.f.rand((-R.num(48)), 64)))));
        R.child(R.slot($, "clbpara"), "randver3").value = R.copy(c.f.max(1, c.f.min(1024, R.add($.rv3, c.f.rand((-R.num(160)), 200)))));
        $.dream_sum = R.add(R.add(c.f.intval(R.at($.clbpara, "randver1")), c.f.intval(R.at($.clbpara, "randver2"))), c.f.intval(R.at($.clbpara, "randver3")));
        $.dream_heal = R.copy(c.f.rand(c.f.max(1, c.f.intval(c.f.round((R.num($.dream_sum) * R.num(0.5))))), c.f.max(1, $.dream_sum)));
        if (R.bool(!R.bool(R.lookup($.clbpara, "kimi_no_hp")))) {
          $.hp = R.copy(c.f.min($.mhp, R.add($.hp, $.dream_heal)));
        }
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, $.dream_heal)));
        $.shield_val = R.copy(c.f.rand(c.f.max(1, c.f.intval(c.f.round((R.num($.dream_sum) * R.num(0.25))))), c.f.max(1, c.f.intval(c.f.round((R.num($.dream_sum) * R.num(0.5)))))));
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revclubskills.func.php")), $, true, false);
        c.f.getclubskill("buff_shield", R.slot($, "clbpara"));
        if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "skill"))) || R.bool(!R.bool(c.f.in_array("buff_shield", R.at($.clbpara, "skill"))))))) {
          R.child(R.child(R.slot($, "clbpara"), "skill")).value = "buff_shield";
        }
        c.f.set_skillpara("buff_shield", "svar", $.shield_val, R.slot($, "clbpara"));
        R.modify(R.slot($,"log"),".",'<span class="lime">'+R.str(event("songDream",{defense:'<span class="yellow">'+R.str($.def_gain)+'</span>',hp:'<span class="yellow">'+R.str($.mhp_gain)+'</span>',heal:'<span class="yellow">'+R.str($.dream_heal)+'</span>',shield:'<span class="yellow">'+R.str($.shield_val)+'</span>'}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00016⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026272⟫♪<br>\n\t\t\t\t♪⟪026273⟫♪<br>\n\t\t\t\t♪⟪026274⟫♪<br>\n\t\t\t\t♪⟪026275⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026275⟫♪')"));
        if (R.bool((R.bool((R.cmp($.weather, 8) >= 0)) && R.bool((R.cmp($.weather, 16) <= 0))))) {
          $.weather = 0;
          c.f.save_gameinfo();
        }
        $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pls='" + R.str($.pls) + "' AND hp>0 AND pid!='" + R.str($.pid) + "'")));
        $.candidates = R.record();
        _loop26: while (R.bool(($.odata = R.copy($.db.fetch_array($.result))))) {
          c.tick();
          R.put($.odata,"clbpara",c.f.get_clbpara(R.at($.odata,"clbpara"))); R.put(R.at($.odata,"clbpara"),"smeo",R.record());
          R.child(R.slot($, "odata"), "bid").value = 0;
          R.child(R.slot($, "odata"), "action").value = "";
          c.f.player_save($.odata);
          if (R.bool((R.bool(R.eq(R.at($.odata, "type"), 0)) || R.bool(R.eq(R.at($.odata, "type"), 90))))) {
            R.child(R.slot($, "candidates")).value = R.copy($.odata);
          }
        }
        if (R.bool(c.f.in_array($.pls, R.list([7, 16, 29])))) {
          $.sp = R.copy($.msp);
          $.pose = 4;
        }
        if (R.bool((R.bool($.weps) && R.bool(!R.eq($.wep, "⟦i00428⟧"))))) {
          $.added_sk = false;
          if (R.bool(R.eq(c.f.strpos($.wepsk, "l"), false, true))) {
            R.modify(R.slot($, "wepsk"), ".", "l");
            $.added_sk = true;
          }
          if (R.bool(R.eq(c.f.strpos($.wepsk, "*"), false, true))) {
            R.modify(R.slot($, "wepsk"), ".", "*");
            $.added_sk = true;
          }
          if (R.bool(!R.bool($.added_sk))) {
            R.modify(R.slot($, "wepe"), "+", 100);
          }
        }
        $.stole_msg = "";
        if (R.bool((R.bool(!R.bool($.itms0)) && R.bool(!R.bool(!R.bool($.candidates)))))) {
          $.target = R.copy(R.at($.candidates, c.f.array_rand($.candidates)));
          $.bag_slots = R.record();
          _loop27: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.target, (R.str("itms") + R.str($.i)))))) && R.bool(!R.bool(!R.bool(R.lookup($.target, (R.str("itm") + R.str($.i))))))))) {
              R.child(R.slot($, "bag_slots")).value = R.copy($.i);
            }
          }
          if (R.bool(!R.bool(!R.bool($.bag_slots)))) {
            $.si = R.copy(R.at($.bag_slots, c.f.array_rand($.bag_slots)));
            $.itm0 = R.copy(R.at($.target, (R.str("itm") + R.str($.si))));
            $.itmk0 = R.copy(R.at($.target, (R.str("itmk") + R.str($.si))));
            $.itme0 = R.copy(R.at($.target, (R.str("itme") + R.str($.si))));
            $.itms0 = R.copy(R.at($.target, (R.str("itms") + R.str($.si))));
            $.itmsk0 = R.copy(R.at($.target, (R.str("itmsk") + R.str($.si))));
            $.itmpara0 = R.copy((R.bool((R.lookup($.target, (R.str("itmpara") + R.str($.si))) != null)) ? R.at($.target, (R.str("itmpara") + R.str($.si))) : ""));
            R.child(R.slot($, "target"), (R.str("itm") + R.str($.si))).value = "";
            R.child(R.slot($, "target"), (R.str("itmk") + R.str($.si))).value = "";
            R.child(R.slot($, "target"), (R.str("itme") + R.str($.si))).value = 0;
            R.child(R.slot($, "target"), (R.str("itms") + R.str($.si))).value = 0;
            R.child(R.slot($, "target"), (R.str("itmsk") + R.str($.si))).value = "";
            R.child(R.slot($, "target"), (R.str("itmpara") + R.str($.si))).value = "";
            c.f.player_save($.target);
            $.stole_msg = event("songSteal",{who:'<span class="yellow">'+R.str(R.at($.target,"name"))+'</span>',item:'<span class="yellow">'+R.str($.itm0)+'</span>'});
          }
        }
        R.modify(R.slot($,"log"),".",'<span class="clan">'+R.str(event("songForest",{theft:$.stole_msg}))+'</span>'+"<br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00017⟧"))) {
        R.modify(R.slot($, "log"), ".", "♪⟪026276⟫♪<br>\n\t\t\t\t♪⟪026277⟫♪<br>\n\t\t\t\t♪⟪026278⟫♪<br>\n\t\t\t\t♪⟪026279⟫♪<br>\n\t\t\t\t♪⟪026280⟫♪<br>\n\t\t\t\t♪⟪026281⟫♪<br>\n\t\t\t\t♪⟪026282⟫♪<br>");
        $.db.query(("INSERT INTO " + R.str($.tablepre) + "chat (type,`time`,send,recv,msg) VALUES ('0','" + R.str($.now) + "','" + R.str($.name) + "','" + R.str($.plsinfo) + "','♪⟪026283⟫♪')"));
        $.db.query(("UPDATE " + R.str($.tablepre) + "players SET wepk='WP', wepsk=REPLACE(wepsk,'n','') WHERE pls='" + R.str($.pls) + "' AND hp>0 AND type=0 AND pid!='" + R.str($.pid) + "' AND wepk LIKE 'WK%'"));
        R.modify(R.slot($, "areatime"), "+", 300);
        if (R.bool(c.f.is_array($.arealist))) {
          const _loop28Source = R.list([3, 12, 18, 20]);
          _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
            c.tick();
            $.st_pls = R.copy(_loop28Source[_loop28Key]);
            $.pos = R.copy(c.f.array_search($.st_pls, $.arealist));
            if (R.bool((R.bool(!R.eq($.pos, false, true)) && R.bool((R.cmp($.pos, $.areanum) > 0))))) {
              R.remove($.arealist, $.pos);
              R.child(R.slot($, "arealist")).value = R.copy($.st_pls);
            }
          }
          $.arealist = R.copy(c.f.array_values($.arealist));
        }
        c.f.save_gameinfo();
        if (R.bool((R.bool($.weps) && R.bool(!R.eq($.wep, "⟦i00428⟧"))))) {
          if (R.bool(R.eq(c.f.strpos($.wepsk, "v"), false, true))) {
            R.modify(R.slot($, "wepsk"), ".", "v");
          }
          $.wepe = R.copy(c.f.ceil((R.num($.wepe) * R.num(1.25))));
        }
        if (R.bool((R.bool($.arbs) && R.bool(!R.eq($.arb, "⟦i02635⟧"))))) {
          if (R.bool(R.eq(c.f.strpos($.arbsk, "v"), false, true))) {
            R.modify(R.slot($, "arbsk"), ".", "v");
          }
          $.arbe = R.copy(c.f.ceil((R.num($.arbe) * R.num(1.25))));
        }
        $.has_wine = false;
        _loop29: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool(!R.bool(!R.bool($[R.str((R.str("itms") + R.str($.i)))]))) && R.bool((R.bool(!R.eq(c.objects.position($[R.str((R.str("itm") + R.str($.i)))], "alcohol"), false, true)) || R.bool(!R.eq(c.objects.position($[R.str((R.str("itm") + R.str($.i)))], "vodka"), false, true))))))) {
            $.has_wine = true;
            break _loop29;
          }
        }
        $.wine_msg = "";
        if (R.bool($.has_wine)) {
          $.rage = 255;
          R.modify(R.slot($, "att"), "+", 100);
          R.modify(R.slot($, "wp"), "+", 50);
          R.modify(R.slot($, "wk"), "+", 50);
          R.modify(R.slot($, "wg"), "+", 50);
          R.modify(R.slot($, "wc"), "+", 50);
          R.modify(R.slot($, "wd"), "+", 50);
          R.modify(R.slot($, "wf"), "+", 50);
          $.wine_msg = "⟪023875⟫";
        }
        R.modify(R.slot($, "log"), ".", ("<span class=\"lime\">⟪023876⟫5⟪023877⟫25%⟪025704⟫" + R.str($.wine_msg) + "</span><br>"));
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      } else if (R.bool(R.eq($.sn, "⟦s00021⟧"))) {
        R.alias(R.slot($, "event_bgm"), R.slot(c.globals, "event_bgm"));
        R.child(R.slot($, "clbpara"), "BGMBrand").value = "sunisshining";
        R.child(R.slot($, "clbpara"), "event_bgmbook").value = R.copy((R.bool((R.lookup($.event_bgm, "sunisshiningtracks") != null)) ? R.at($.event_bgm, "sunisshiningtracks") : R.list(["sunisshiningtracks"])));
        $.pool = R.copy(c.f.range(0, 7));
        c.f.shuffle(R.slot($, "pool"));
        if (R.bool(R.eq($.pool, c.f.range(0, 7), true))) {
          $.tmp = R.copy(R.at($.pool, 0));
          R.child(R.slot($, "pool"), 0).value = R.copy(R.at($.pool, 1));
          R.child(R.slot($, "pool"), 1).value = R.copy($.tmp);
        }
        R.child(R.slot($, "clbpara"), "sis").value = R.dict(["active", 1, "pool", R.copy($.pool), "segments", R.record(), "used_shop", R.record()]);
        R.modify(R.slot($, "log"), ".", "♪A simple band of gold / Wrapped around my soul……♪<br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"yellow\">⟪023878⟫</span><br>");
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪023879⟫<span class=\"yellow\">⟪003184⟫</span>⟪023880⟫</span><br>");
        c.f.addnoise($.sn, "__", $.now, $.pls, 0, 0, $.sn);
        c.f.addnews($.now, "song", $.name, R.at($.plsinfo, $.pls), $.song_title, $.nick);
        return null;
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/title_rewards.func.php")), $, true, true);
  return 1;
}
