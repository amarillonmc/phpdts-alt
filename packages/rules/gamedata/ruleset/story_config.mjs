// BUFFALO · gamedata/ruleset/story_config.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("load_ruleset_local_story", function rule_load_ruleset_local_story(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id"]);
    try {
      R.alias(R.slot($, "ruleset_stories"), R.slot(c.globals, "ruleset_stories"));
      R.alias(R.slot($, "ruleset_story_pages"), R.slot(c.globals, "ruleset_story_pages"));
      if (R.bool((R.bool(!R.bool($.ruleset_id)) || R.bool(!R.bool(c.f.preg_match("/^[A-Za-z0-9_]+$/", $.ruleset_id)))))) {
        return null;
      }
      $.story_file = (R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/"))) + R.str($.ruleset_id))) + R.str("/story_1.php"));
      if (R.bool(c.f.file_exists($.story_file))) {
        c.include($.story_file, $, true, false);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("get_ruleset_story", function rule_get_ruleset_story(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","story_type"]);
    if (_args.length <= 1) $.story_type = "opening";
    try {
      R.alias(R.slot($, "ruleset_stories"), R.slot(c.globals, "ruleset_stories"));
      if (R.bool(!R.bool((R.lookup($.ruleset_stories, $.ruleset_id) != null)))) {
        c.f.load_ruleset_local_story($.ruleset_id);
      }
      if (R.bool((R.bool((R.lookup($.ruleset_stories, $.ruleset_id) != null)) && R.bool((R.lookup(R.lookup($.ruleset_stories, $.ruleset_id, true), $.story_type) != null))))) {
        return R.at(R.at($.ruleset_stories, $.ruleset_id), $.story_type);
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("has_ruleset_story", function rule_has_ruleset_story(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id"]);
    try {
      R.alias(R.slot($, "ruleset_stories"), R.slot(c.globals, "ruleset_stories"));
      if (R.bool(!R.bool((R.lookup($.ruleset_stories, $.ruleset_id) != null)))) {
        c.f.load_ruleset_local_story($.ruleset_id);
      }
      return (R.lookup($.ruleset_stories, $.ruleset_id) != null);
      return null;
    } finally { R.release($); }
  });
  c.declare("get_ruleset_story_pages", function rule_get_ruleset_story_pages(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","story_type","hp","state","winmode"]);
    if (_args.length <= 1) $.story_type = "opening";
    if (_args.length <= 2) $.hp = 0;
    if (_args.length <= 3) $.state = 0;
    if (_args.length <= 4) $.winmode = 0;
    try {
      R.alias(R.slot($, "ruleset_story_pages"), R.slot(c.globals, "ruleset_story_pages"));
      if (R.bool(!R.bool((R.lookup($.ruleset_story_pages, $.ruleset_id) != null)))) {
        c.f.load_ruleset_local_story($.ruleset_id);
      }
      if (R.bool(!R.bool((R.lookup($.ruleset_story_pages, $.ruleset_id) != null)))) {
        return R.list(["⟪026064⟫"]);
      }
      if (R.bool(R.eq($.story_type, "opening"))) {
        return (R.bool((R.lookup(R.lookup($.ruleset_story_pages, $.ruleset_id, true), "opening") != null)) ? R.at(R.at($.ruleset_story_pages, $.ruleset_id), "opening") : R.list(["⟪026065⟫"]));
      }
      $.ending_key = R.copy(c.f.get_ruleset_ending_story_key($.hp, $.state, $.winmode));
      if (R.bool((R.lookup(R.lookup($.ruleset_story_pages, $.ruleset_id, true), $.ending_key) != null))) {
        return R.at(R.at($.ruleset_story_pages, $.ruleset_id), $.ending_key);
      }
      if (R.bool((R.lookup(R.lookup($.ruleset_story_pages, $.ruleset_id, true), (R.str("end") + R.str(c.f.intval($.winmode)))) != null))) {
        return R.at(R.at($.ruleset_story_pages, $.ruleset_id), (R.str("end") + R.str(c.f.intval($.winmode))));
      }
      return R.list(["⟪026066⟫"]);
      return null;
    } finally { R.release($); }
  });
  c.declare("get_ruleset_ending_story_key", function rule_get_ruleset_ending_story_key(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["hp","state","winmode"]);
    if (_args.length <= 0) $.hp = 0;
    if (_args.length <= 1) $.state = 0;
    if (_args.length <= 2) $.winmode = 0;
    $.winmode = R.copy(c.f.intval($.winmode));
    $.state = R.copy(c.f.intval($.state));
    if (R.bool((R.cmp($.hp, 0) <= 0))) {
      if (R.bool(R.eq($.state, 63))) {
        if (R.bool((R.cmp($.winmode, 0) <= 0))) {
          return "extract";
        }
      } else {
        return "death";
      }
    }
    $.winner_state = (R.bool((R.cmp($.hp, 0) > 0)) && R.bool((R.bool(R.eq($.state, 5)) || R.bool(R.eq($.state, 6)))));
    if (R.bool(c.f.in_array($.winmode, R.list([2, 3, 5, 7, 8])))) {
      return (R.str((R.str("end") + R.str($.winmode))) + R.str((R.bool($.winner_state) ? "_winner" : "_other")));
    }
    return (R.str("end") + R.str($.winmode));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.ruleset_stories = R.dict([
    "ACBRA_2009", R.dict([
      "opening", R.dict([
        "title", "⟪010965⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪010966⟫</h3>\n                    <p>⟪010967⟫</p>\n                    <p>⟪010968⟫</p>\n                    <ul>\n                        <li>⟪010969⟫</li>\n                        <li>⟪010970⟫</li>\n                        <li>⟪010971⟫</li>\n                        <li>⟪010972⟫</li>\n                    </ul>\n                    <p>⟪010973⟫</p>\n                    <p class=\"story-note\">⟪010974⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪010975⟫", "action", "close"])])
      ]),
      "ending", R.dict([
        "title", "⟪010976⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪010977⟫</h3>\n                    <p>⟪010978⟫</p>\n                    <p>⟪010979⟫</p>\n                    <p>⟪010980⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪010105⟫", "action", "redirect", "url", "index.php"])])
      ])
    ]),
    "ACDTS_2011", R.dict([
      "opening", R.dict([
        "title", "⟪010981⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪010982⟫</h3>\n                    <p>⟪010983⟫</p>\n                    <p>⟪010984⟫</p>\n                    <ul>\n                        <li>⟪010985⟫</li>\n                        <li>⟪010986⟫</li>\n                        <li>⟪010987⟫</li>\n                        <li>⟪010988⟫</li>\n                    </ul>\n                    <p>⟪010989⟫</p>\n                    <p class=\"story-note\">⟪010990⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪010991⟫", "action", "close"])])
      ]),
      "ending", R.dict([
        "title", "⟪010992⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪010993⟫</h3>\n                    <p>⟪010994⟫</p>\n                    <p>⟪010995⟫</p>\n                    <p>⟪010996⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪010997⟫", "action", "redirect", "url", "index.php"])])
      ])
    ]),
    "ACDTS_298SP4", R.dict([
      "opening", R.dict([
        "title", "⟪010998⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪010999⟫</h3>\n                    <p>⟪011000⟫</p>\n                    <p>⟪011001⟫</p>\n                    <ul>\n                        <li>⟪011002⟫</li>\n                        <li>⟪011003⟫</li>\n                        <li>⟪011004⟫</li>\n                        <li>⟪011005⟫</li>\n                    </ul>\n                    <p>⟪011006⟫</p>\n                    <p class=\"story-note\">⟪011007⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪011008⟫", "action", "close"])])
      ]),
      "ending", R.dict([
        "title", "⟪011009⟫",
        "content", "\n                <div class=\"story-content\">\n                    <h3>⟪011010⟫</h3>\n                    <p>⟪011011⟫</p>\n                    <p>⟪011012⟫</p>\n                    <p>⟪011013⟫</p>\n                    <p>⟪011014⟫</p>\n                </div>\n            ",
        "buttons", R.list([R.dict(["text", "⟪011015⟫", "action", "redirect", "url", "index.php"])])
      ])
    ])
  ]);
  $.ruleset_story_pages = R.dict([
    "ACBRA_2009", R.dict([
      "opening", R.list([
        "<span class=\"evergreen b\">⟪011016⟫</span><br><br>⟪011017⟫",
        "⟪011018⟫<br><br>⟪011019⟫2009⟪011020⟫ACBRA⟪011021⟫",
        "<span class=\"yellow b\">■ ⟪026061⟫ - ACBRA 2009 ■</span><br><br>⟪011022⟫"
      ]),
      "death", R.list(["⟪011023⟫<br><br>⟪011024⟫"]),
      "end1", R.list(["⟪011025⟫<br><br>2009⟪011026⟫"]),
      "end2_winner", R.list(["⟪011027⟫<br><br><span class=\"evergreen b\">■ ⟪026062⟫ - ACBRA 2009 ■</span>"]),
      "end2_other", R.list(["⟪011028⟫<br><br>⟪011029⟫"]),
      "end3_winner", R.list(["⟪011030⟫<br><br><span class=\"evergreen b\">■ ⟪000468⟫ - ACBRA 2009 ■</span>"]),
      "end3_other", R.list(["⟪011031⟫<br><br>⟪011032⟫"]),
      "end5_winner", R.list(["⟪011034⟫<br><br>⟪011033⟫<br><br><span class=\"evergreen b\">■ ⟪000463⟫ - ACBRA 2009 ■</span>"]),
      "end5_other", R.list(["⟪011035⟫<br><br>⟪011036⟫"]),
      "end7_winner", R.list(["⟪011038⟫<br><br>⟪011037⟫<br><br><span class=\"evergreen b\">■ ⟪000476⟫ - ACBRA 2009 ■</span>"]),
      "end7_other", R.list(["⟪011039⟫<br><br>⟪011040⟫"])
    ]),
    "ACDTS_2011", R.dict([
      "opening", R.list(["<span class=\"evergreen b\">⟪011041⟫</span><br><br>⟪011042⟫", "NPC⟪011043⟫<br><br>⟪011044⟫", "<span class=\"yellow b\">■ ⟪026061⟫ - ACDTS 2011 ■</span><br><br>⟪011045⟫"]),
      "death", R.list(["2011⟪011046⟫<br><br>⟪011047⟫"]),
      "end1", R.list(["⟪011048⟫<br><br>⟪011049⟫"]),
      "end2_winner", R.list(["⟪011051⟫<br><br>⟪011050⟫<br><br><span class=\"evergreen b\">■ ⟪026062⟫ - ACDTS 2011 ■</span>"]),
      "end2_other", R.list(["⟪011052⟫<br><br>⟪011053⟫2011⟪011054⟫"]),
      "end3_winner", R.list(["⟪011056⟫<br><br>⟪011055⟫<br><br><span class=\"evergreen b\">■ ⟪000468⟫ - ACDTS 2011 ■</span>"]),
      "end3_other", R.list(["⟪011057⟫<br><br>⟪011058⟫2011⟪011059⟫"]),
      "end5_winner", R.list(["⟪011061⟫<br><br>⟪011060⟫<br><br><span class=\"evergreen b\">■ ⟪000463⟫ - ACDTS 2011 ■</span>"]),
      "end5_other", R.list(["⟪011062⟫<br><br>⟪011063⟫2011⟪011064⟫"]),
      "end7_winner", R.list(["⟪011066⟫<br><br>⟪011065⟫<br><br><span class=\"evergreen b\">■ ⟪000476⟫ - ACDTS 2011 ■</span>"]),
      "end7_other", R.list(["⟪011067⟫<br><br>⟪011068⟫"])
    ]),
    "ACDTS_298SP4", R.dict([
      "opening", R.list([
        "<span class=\"evergreen b\">⟪011069⟫</span><br><br>298SP4⟪011070⟫NPC⟪011071⟫",
        "⟪011072⟫<br><br>⟪011073⟫",
        "<span class=\"yellow b\">■ ⟪026061⟫ - ACDTS 298SP4 ■</span><br><br>⟪011074⟫"
      ]),
      "death", R.list(["⟪011075⟫298SP4⟪011076⟫<br><br>⟪011077⟫"]),
      "end1", R.list(["⟪011078⟫<br><br>⟪011079⟫"]),
      "end2_winner", R.list(["⟪011081⟫<br><br>⟪011080⟫<br><br><span class=\"evergreen b\">■ ⟪026062⟫ - ACDTS 298SP4 ■</span>"]),
      "end2_other", R.list(["⟪011082⟫<br><br>⟪011083⟫"]),
      "end3_winner", R.list(["⟪011085⟫<br><br>⟪011084⟫<br><br><span class=\"evergreen b\">■ ⟪000468⟫ - ACDTS 298SP4 ■</span>"]),
      "end3_other", R.list(["⟪011086⟫<br><br>⟪011087⟫298SP4⟪011088⟫"]),
      "end5_winner", R.list(["⟪011090⟫<br><br>⟪011089⟫<br><br><span class=\"evergreen b\">■ ⟪000463⟫ - ACDTS 298SP4 ■</span>"]),
      "end5_other", R.list(["⟪011091⟫298SP4⟪011092⟫<br><br>⟪011093⟫"]),
      "end7_winner", R.list(["⟪011095⟫<br><br>⟪011094⟫<br><br><span class=\"evergreen b\">■ ⟪000476⟫ - ACDTS 298SP4 ■</span>"]),
      "end7_other", R.list(["⟪011096⟫<br><br>⟪011097⟫"])
    ]),
    "ACDTS_298SP4_AR", R.dict([
      "opening", R.list([
        "<span class=\"yellow b\">⟪011098⟫</span><br><br>⟪011099⟫NPC⟪011100⟫",
        "⟪011101⟫298SP4⟪011102⟫<br><br>⟪011103⟫",
        "<span class=\"red b\">■ ACDTS298 ALL RANDOM ■</span><br><br>⟪011104⟫"
      ]),
      "death", R.list(["⟪011105⟫<br><br>⟪011106⟫"]),
      "end1", R.list(["⟪011107⟫<br><br>⟪011108⟫"]),
      "end2_winner", R.list(["⟪011110⟫<br><br>⟪011109⟫<br><br><span class=\"evergreen b\">■ ⟪026063⟫ - ⟪000449⟫ ■</span>"]),
      "end2_other", R.list(["⟪011111⟫<br><br>⟪011112⟫"]),
      "end3_winner", R.list(["⟪011114⟫<br><br>⟪011113⟫<br><br><span class=\"evergreen b\">■ ⟪026063⟫ - ⟪000468⟫ ■</span>"]),
      "end3_other", R.list(["⟪011057⟫<br><br>⟪011115⟫"]),
      "end5_winner", R.list(["⟪011117⟫<br><br>⟪011116⟫<br><br><span class=\"evergreen b\">■ ⟪026063⟫ - ⟪000463⟫ ■</span>"]),
      "end5_other", R.list(["⟪011118⟫<br><br>⟪011119⟫"]),
      "end7_winner", R.list(["⟪011121⟫<br><br>⟪011120⟫<br><br><span class=\"evergreen b\">■ ⟪026063⟫ - ⟪000476⟫ ■</span>"]),
      "end7_other", R.list(["⟪011095⟫<br><br>⟪011122⟫"])
    ])
  ]);
  return 1;
}
