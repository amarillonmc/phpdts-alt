// BUFFALO · include/game/fortune.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fortunecookie1", function rule_fortunecookie1(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fortune"]);
    try {
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.fnumber = R.copy($.fortune);
      if (R.bool((R.bool(R.eq($.nick, 69)) || R.bool(R.eq($.nick, 70))))) {
        R.modify(R.slot($, "log"), ".", ("⟪020235⟫<br><span class=\"red\">" + R.str($.fnumber) + "</span>⟪025704⟫<br>"));
      }
      R.modify(R.slot($, "log"), ".", "⟪020236⟫<br>");
      if (R.bool(R.eq($.fnumber, 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪020237⟫</span><br>");
      } else if (R.bool((R.cmp($.fnumber, 128) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020238⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020239⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 2))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020240⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 3))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020241⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 4))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020242⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 5))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020243⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 6))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020244⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 7))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020245⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 8))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020246⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 9))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020247⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 10))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020248⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 11))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020249⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 12))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020250⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 13))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">「FIctionous REgional SEquencial Elemential Daemon - FIRESEED」</span><br>");
      } else if (R.bool(R.eq($.fnumber, 14))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020251⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 15))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020252⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 16))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020253⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 17))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020254⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 18))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020255⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 19))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020256⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 20))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020257⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 21))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020258⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 22))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020259⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 23))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020260⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 24))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020261⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 25))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020262⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 26))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020263⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 27))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026153⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 28))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020265⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 29))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020266⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 30))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020267⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 31))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020268⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 32))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020269⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 33))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020270⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 34))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">「ｇｙｍｂａｇ」</span><br>");
      } else if (R.bool(R.eq($.fnumber, 35))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020271⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 36))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020272⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 37))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020273⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 38))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020274⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 39))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020275⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 40))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020276⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 41))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020277⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 42))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020278⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 43))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020279⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 44))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020280⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 45))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020281⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 46))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020282⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 47))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020283⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 48))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020284⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 49))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020285⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 50))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020286⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 51))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020287⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 52))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020288⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 53))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020289⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 54))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020290⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 55))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020291⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 56))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020292⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 57))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020293⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 58))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020294⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 59))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">「The galaxy is dark, and empty, and cold. It spins inevitably toward death. <br>\n        You will die too, one day. Perhaps you will have longer than we have. We hope so. <br>\n        But one day you too must vanish.<br><br>\n        Before that time comes, you must light the darkness. You must make the night less empty. <br>\n        We are all small, and the universe is vast. <br>\n        But a universe with voices saying “I am here” is far greater than a universe silent. <br>\n        One voice is small, but <span class=\"minirainbow\">the difference between zero and one is as great as one and infinity.</span><br><br>\n        ...And if this finds you too late, and your time is also passing, please send this message on, <br>\n        so the next voice can speak against the darkness.<br>」</span><br>");
      } else if (R.bool(R.eq($.fnumber, 60))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020295⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 61))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020296⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 62))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020297⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 63))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020298⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 64))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020299⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 65))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020300⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 66))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020301⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 67))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020302⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 68))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020303⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 69))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020304⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 70))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020305⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 71))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020306⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 72))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020307⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 73))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020308⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 74))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020309⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 75))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020310⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 76))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020311⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 77))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020312⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 78))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020313⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 79))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020314⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 80))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020315⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 81))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020316⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 82))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020317⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 83))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020318⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 84))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020319⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 85))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020320⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 86))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020321⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 87))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020322⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 88))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020323⟫<br>\n        ⟪020324⟫<br>\n        ⟪020325⟫<br>\n        ⟪020326⟫<br>\n        ⟪020327⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 89))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020328⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 90))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020329⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 91))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020330⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 92))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020331⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 93))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020332⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 94))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020333⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 95))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020334⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 96))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020335⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 97))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020336⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 98))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020337⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 99))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020338⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 100))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020339⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 101))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020340⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 102))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020341⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 103))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020342⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 104))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020343⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 105))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020344⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 106))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020345⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 107))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020346⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 108))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020347⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 109))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020348⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 110))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020349⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 111))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020350⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 112))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">「ONE SHOT ONE KILL」</span><br>");
      } else if (R.bool(R.eq($.fnumber, 113))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020351⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 114))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020352⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 115))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020353⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 116))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020354⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 117))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020355⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 118))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020356⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 119))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020357⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 120))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020358⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 121))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020359⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 122))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026154⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 123))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020361⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 124))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020362⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 125))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020363⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 126))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020364⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 127))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020365⟫</span><br>");
      } else {
        R.modify(R.slot($, "log"), ".", "⟪020366⟫<br>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("randomfortune", function rule_randomfortune(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["fortune"]);
    try {
      R.alias(R.slot($, "rp"), R.slot(c.globals, "rp"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "wepk"), R.slot(c.globals, "wepk"));
      R.alias(R.slot($, "wepe"), R.slot(c.globals, "wepe"));
      R.alias(R.slot($, "weps"), R.slot(c.globals, "weps"));
      R.alias(R.slot($, "wepsk"), R.slot(c.globals, "wepsk"));
      R.alias(R.slot($, "wep2"), R.slot(c.globals, "wep2"));
      R.alias(R.slot($, "wep2k"), R.slot(c.globals, "wep2k"));
      R.alias(R.slot($, "wep2s"), R.slot(c.globals, "wep2s"));
      R.alias(R.slot($, "wep2e"), R.slot(c.globals, "wep2e"));
      R.alias(R.slot($, "wep2sk"), R.slot(c.globals, "wep2sk"));
      R.alias(R.slot($, "itm"), R.slot(c.globals, "itm"));
      R.alias(R.slot($, "itmk"), R.slot(c.globals, "itmk"));
      R.alias(R.slot($, "itme"), R.slot(c.globals, "itme"));
      R.alias(R.slot($, "itms"), R.slot(c.globals, "itms"));
      R.alias(R.slot($, "itmsk"), R.slot(c.globals, "itmsk"));
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itm1"), R.slot(c.globals, "itm1"));
      R.alias(R.slot($, "itmk1"), R.slot(c.globals, "itmk1"));
      R.alias(R.slot($, "itme1"), R.slot(c.globals, "itme1"));
      R.alias(R.slot($, "itms1"), R.slot(c.globals, "itms1"));
      R.alias(R.slot($, "itmsk1"), R.slot(c.globals, "itmsk1"));
      R.alias(R.slot($, "itm2"), R.slot(c.globals, "itm2"));
      R.alias(R.slot($, "itmk2"), R.slot(c.globals, "itmk2"));
      R.alias(R.slot($, "itme2"), R.slot(c.globals, "itme2"));
      R.alias(R.slot($, "itms2"), R.slot(c.globals, "itms2"));
      R.alias(R.slot($, "itmsk2"), R.slot(c.globals, "itmsk2"));
      R.alias(R.slot($, "itm3"), R.slot(c.globals, "itm3"));
      R.alias(R.slot($, "itmk3"), R.slot(c.globals, "itmk3"));
      R.alias(R.slot($, "itme3"), R.slot(c.globals, "itme3"));
      R.alias(R.slot($, "itms3"), R.slot(c.globals, "itms3"));
      R.alias(R.slot($, "itmsk3"), R.slot(c.globals, "itmsk3"));
      R.alias(R.slot($, "itm4"), R.slot(c.globals, "itm4"));
      R.alias(R.slot($, "itmk4"), R.slot(c.globals, "itmk4"));
      R.alias(R.slot($, "itme4"), R.slot(c.globals, "itme4"));
      R.alias(R.slot($, "itms4"), R.slot(c.globals, "itms4"));
      R.alias(R.slot($, "itmsk4"), R.slot(c.globals, "itmsk4"));
      R.alias(R.slot($, "itm5"), R.slot(c.globals, "itm5"));
      R.alias(R.slot($, "itmk5"), R.slot(c.globals, "itmk5"));
      R.alias(R.slot($, "itme5"), R.slot(c.globals, "itme5"));
      R.alias(R.slot($, "itms5"), R.slot(c.globals, "itms5"));
      R.alias(R.slot($, "itmsk5"), R.slot(c.globals, "itmsk5"));
      R.alias(R.slot($, "itm6"), R.slot(c.globals, "itm6"));
      R.alias(R.slot($, "itmk6"), R.slot(c.globals, "itmk6"));
      R.alias(R.slot($, "itme6"), R.slot(c.globals, "itme6"));
      R.alias(R.slot($, "itms6"), R.slot(c.globals, "itms6"));
      R.alias(R.slot($, "itmsk6"), R.slot(c.globals, "itmsk6"));
      R.alias(R.slot($, "hp"), R.slot(c.globals, "hp"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "msp"), R.slot(c.globals, "msp"));
      R.alias(R.slot($, "mhp"), R.slot(c.globals, "mhp"));
      R.alias(R.slot($, "ss"), R.slot(c.globals, "ss"));
      R.alias(R.slot($, "mss"), R.slot(c.globals, "mss"));
      R.alias(R.slot($, "wp"), R.slot(c.globals, "wp"));
      R.alias(R.slot($, "wk"), R.slot(c.globals, "wk"));
      R.alias(R.slot($, "wc"), R.slot(c.globals, "wc"));
      R.alias(R.slot($, "wd"), R.slot(c.globals, "wd"));
      R.alias(R.slot($, "wg"), R.slot(c.globals, "wg"));
      R.alias(R.slot($, "wf"), R.slot(c.globals, "wf"));
      R.alias(R.slot($, "att"), R.slot(c.globals, "att"));
      R.alias(R.slot($, "def"), R.slot(c.globals, "def"));
      R.alias(R.slot($, "money"), R.slot(c.globals, "money"));
      R.alias(R.slot($, "rage"), R.slot(c.globals, "rage"));
      $.fnumber = R.copy($.fortune);
      if (R.bool((R.bool(R.eq($.nick, 69)) || R.bool(R.eq($.nick, 70))))) {
        R.modify(R.slot($, "log"), ".", ("⟪020235⟫<br><span class=\"red\">" + R.str($.fnumber) + "</span>⟪025704⟫<br>"));
      }
      R.modify(R.slot($, "log"), ".", "⟪020236⟫<br>");
      if (R.bool(R.eq($.fnumber, 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪020367⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020368⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 2))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020369⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 3))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020370⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 4))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020371⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 5))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020372⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 6))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020373⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 7))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020374⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 7)));
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 7)));
      } else if (R.bool(R.eq($.fnumber, 8))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020375⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 9))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020376⟫</span><br>");
        R.modify(R.slot($, "wp"), "+", 9);
      } else if (R.bool(R.eq($.fnumber, 10))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020377⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 11))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026155⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 12))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020380⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 13))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026156⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 14))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020383⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 15))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020384⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 16))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020385⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 17))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020386⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 18))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020387⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 19))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026157⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 20))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020392⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 21))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020393⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 22))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020394⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 23))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020395⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 24))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020396⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 25))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020397⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 26))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020398⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 27))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020399⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 28))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020400⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 29))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020401⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 30))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020402⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 31))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020403⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 32))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020404⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 33))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020405⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 34))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020406⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 35))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020407⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 36))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020408⟫\\' OR 1=1 --⟪020409⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 37))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020410⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 38))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020411⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 39))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020412⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 40))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020413⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 41))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020414⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 42))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020415⟫</span><br>");
        R.modify(R.slot($, "wk"), "+", 4);
        R.modify(R.slot($, "wc"), "+", 2);
      } else if (R.bool(R.eq($.fnumber, 43))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020416⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 44))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020417⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 45))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020418⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 46))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020419⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 47))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020420⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 48))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020421⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 49))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020422⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 50))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020423⟫</span><br>");
        R.modify(R.slot($, "money"), "+", 50);
      } else if (R.bool(R.eq($.fnumber, 51))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020424⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 52))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020425⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 53))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020426⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 54))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020427⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 55))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020428⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 56))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020429⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 57))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026158⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 58))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020434⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 59))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020435⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 60))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020436⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 61))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020437⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 62))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020438⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 63))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020439⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 64))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020440⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 65))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020441⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 66))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020442⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 67))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020443⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 68))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020444⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 69))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020445⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 69)));
      } else if (R.bool(R.eq($.fnumber, 70))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020446⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 71))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020447⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 72))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020448⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 73))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020449⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 74))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020450⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 75))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020451⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 76))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020452⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 77))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020453⟫</span><br>");
        R.modify(R.slot($, "money"), "+", 77);
        $.rp = R.copy(c.f.max(0, (R.num($.rp) - R.num(7))));
      } else if (R.bool(R.eq($.fnumber, 78))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020454⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 79))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026159⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 80))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020457⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 81))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020458⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 82))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020459⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 83))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020460⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 84))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020461⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 85))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020462⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 86))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020463⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 87))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020464⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 88))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020465⟫</span><br>");
        $.ss = R.copy(c.f.min($.mss, R.add($.ss, 8)));
      } else if (R.bool(R.eq($.fnumber, 89))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020466⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 90))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020467⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 91))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020468⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 92))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020469⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 93))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020470⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 94))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020471⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 95))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020472⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 96))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020473⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 97))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020474⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 98))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026160⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 99))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026161⟫</span><br>");
        $.rage = R.copy(c.f.min(100, R.add($.rage, 9)));
      } else if (R.bool(R.eq($.fnumber, 100))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020483⟫</span><br>");
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 100)));
      } else if (R.bool(R.eq($.fnumber, 101))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020484⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 102))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020485⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 103))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020486⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 104))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020487⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 105))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020488⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 106))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020489⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 107))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020490⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 108))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020491⟫</span><br>");
        R.modify(R.slot($, "wp"), "+", 1);
        R.modify(R.slot($, "wk"), "+", 1);
        R.modify(R.slot($, "wg"), "+", 1);
        R.modify(R.slot($, "wc"), "+", 1);
        R.modify(R.slot($, "wd"), "+", 1);
        R.modify(R.slot($, "wf"), "+", 1);
      } else if (R.bool(R.eq($.fnumber, 109))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020492⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 110))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020493⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 111))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020494⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 112))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020495⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 113))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026162⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 114))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020498⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 115))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020499⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 116))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020500⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 117))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020501⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 118))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020502⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 119))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020503⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 120))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020504⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 121))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020505⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 122))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020506⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 123))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020507⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 124))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020508⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 125))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020509⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 126))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020510⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 127))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020511⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 128))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020512⟫</span><br>");
        R.modify(R.slot($, "mhp"), "+", 12);
        R.modify(R.slot($, "hp"), "+", 12);
      } else if (R.bool(R.eq($.fnumber, 129))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020513⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 130))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020514⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 131))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020515⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 132))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020516⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 133))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020517⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 134))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020518⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 135))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020519⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 136))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020520⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 137))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020521⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 138))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020522⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 139))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020523⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 140))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020524⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 141))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020525⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 142))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020526⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 143))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020527⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 144))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020528⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 145))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020529⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 146))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020530⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 147))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020531⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 148))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020532⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 149))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026163⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 150))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020537⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 151))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020538⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 152))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020539⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 153))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020540⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 154))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020541⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 155))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020542⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 156))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020543⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 157))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020544⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 158))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020545⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 159))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020546⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 160))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026164⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 161))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026165⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 162))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020551⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 163))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020552⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 164))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020553⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 165))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020554⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 166))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020555⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 167))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020556⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 168))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020557⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 169))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026166⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 170))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020559⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 171))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020560⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 172))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020561⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 173))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020562⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 174))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020563⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 175))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020564⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 176))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020565⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 177))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020566⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 178))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020567⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 179))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026167⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 180))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020571⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 181))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020572⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 182))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020573⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 183))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020574⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 184))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020575⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 185))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020576⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 186))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020577⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 187))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020578⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 188))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020579⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 189))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020580⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 190))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020581⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 191))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020583⟫ elseif($fnumber > 1024) ⟪020584⟫ elseif($fnumber > ⟪020582⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 192))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020585⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 193))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020586⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 194))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020587⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 195))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020588⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 196))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020589⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 197))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020590⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 198))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020591⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 199))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020592⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 200))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020593⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 201))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020594⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 202))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020595⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 203))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020596⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 204))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020597⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 205))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020598⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 206))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020599⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 207))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020600⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 208))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020601⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 209))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020602⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 210))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020603⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 211))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020604⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 212))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020605⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 213))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020606⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 214))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020607⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 215))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020608⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 216))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020609⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 217))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020610⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 218))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020611⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 219))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020612⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 220))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020613⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 221))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020614⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 22)));
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 21)));
      } else if (R.bool(R.eq($.fnumber, 222))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020615⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 223))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020616⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 224))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020617⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 225))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020618⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 226))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026168⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 227))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020621⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 228))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020622⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 229))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020623⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 230))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020624⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 231))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020625⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 232))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020626⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 233))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020627⟫</span><br>");
        $.rp = R.copy(c.f.max(0, (R.num($.rp) - R.num(23))));
      } else if (R.bool(R.eq($.fnumber, 234))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020628⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 235))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020629⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 236))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020630⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 237))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020631⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 238))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020632⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 239))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020633⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 240))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020634⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 241))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020635⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 242))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020636⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 243))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020637⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 244))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020638⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 245))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020639⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 246))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020640⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 247))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020641⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 248))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020642⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 249))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020643⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 250))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020644⟫</span><br>");
        R.modify(R.slot($, "att"), "+", 2);
        R.modify(R.slot($, "def"), "+", 5);
      } else if (R.bool(R.eq($.fnumber, 251))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020645⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 252))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020646⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 253))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020647⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 254))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020648⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 255))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020649⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 256))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020650⟫</span><br>");
        R.modify(R.slot($, "msp"), "+", 16);
        R.modify(R.slot($, "sp"), "+", 16);
      } else if (R.bool(R.eq($.fnumber, 257))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026169⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 258))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020654⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 259))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020655⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 260))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026170⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 261))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020658⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 262))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020659⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 263))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020660⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 264))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020661⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 265))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020662⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 266))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020663⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 267))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020664⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 268))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020665⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 269))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020666⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 270))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020667⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 271))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020668⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 272))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020669⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 273))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020670⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 274))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020671⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 275))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020672⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 276))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020673⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 277))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020674⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 278))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020675⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 279))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020676⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 280))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020677⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 281))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020678⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 282))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020679⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 283))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020680⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 284))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020681⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 285))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020682⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 286))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020683⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 287))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020684⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 288))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020685⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 289))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020686⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 290))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020687⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 291))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020688⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 292))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020689⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 293))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020690⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 294))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020691⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 295))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020692⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 296))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020693⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 297))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020694⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 298))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020695⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 299))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026171⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 300))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020698⟫</span><br>");
        R.modify(R.slot($, "att"), "+", 3);
        R.modify(R.slot($, "def"), "+", 3);
      } else if (R.bool(R.eq($.fnumber, 301))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020699⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 302))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020700⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 303))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020701⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 304))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020702⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 305))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020703⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 306))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020704⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 307))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020705⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 308))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020706⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 309))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020707⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 310))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020708⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 311))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020709⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 312))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020710⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 313))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020711⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 314))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020712⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 315))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020713⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 316))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020714⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 317))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020715⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 318))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020716⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 319))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020717⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 320))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020718⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 321))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020719⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 322))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020720⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 323))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020721⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 324))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020722⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 325))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020723⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 326))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026172⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 327))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020728⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 328))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020729⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 329))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020730⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 330))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020731⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 331))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020732⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 332))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020733⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 333))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020734⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 33)));
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 33)));
      } else if (R.bool(R.eq($.fnumber, 334))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020735⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 335))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020736⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 336))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020737⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 337))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020738⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 338))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020739⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 339))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020740⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 340))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020741⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 341))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020742⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 342))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020743⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 343))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020744⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 344))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020745⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 345))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020746⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 346))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020747⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 347))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020748⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 348))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020749⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 349))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020750⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 350))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020751⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 351))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020752⟫</span><br>");
        R.modify(R.slot($, "wd"), "+", 5);
        R.modify(R.slot($, "wf"), "+", 3);
      } else if (R.bool(R.eq($.fnumber, 352))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020753⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 353))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020754⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 354))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020755⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 355))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020756⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 356))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026173⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 357))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020762⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 358))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020763⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 359))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020764⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 360))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020765⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 361))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020766⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 362))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020767⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 363))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020768⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 364))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020769⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 365))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020770⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 366))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020771⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 367))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020772⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 368))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020773⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 369))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020774⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 370))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020775⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 371))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020776⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 372))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020777⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 373))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020778⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 374))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020779⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 375))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020780⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 376))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020781⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 377))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020782⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 378))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020783⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 379))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020784⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 380))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020785⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 381))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020786⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 382))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020787⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 383))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020788⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 384))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020789⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 385))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020790⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 386))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020791⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 387))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020792⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 388))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020793⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 389))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020794⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 390))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020795⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 391))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020796⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 392))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020797⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 393))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020798⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 394))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020799⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 395))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020800⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 396))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020801⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 397))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020802⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 398))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020803⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 399))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020804⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 400))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020805⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 401))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020806⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 402))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020807⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 403))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020808⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 404))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020809⟫</span><br>");
        $.rp = R.copy(c.f.max(0, (R.num($.rp) - R.num(40))));
      } else if (R.bool(R.eq($.fnumber, 405))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020810⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 406))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020811⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 407))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020812⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 408))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020813⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 409))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020814⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 410))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020815⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 411))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020816⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 412))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020817⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 413))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020818⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 414))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020819⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 415))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020820⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 416))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020821⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 417))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020822⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 418))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020823⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 419))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020824⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 420))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020825⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 421))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020826⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 422))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020827⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 423))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020828⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 424))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020829⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 425))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020830⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 426))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020831⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 427))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020832⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 428))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020833⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 429))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020834⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 430))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020835⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 431))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020836⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 432))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020837⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 433))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020838⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 434))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020839⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 435))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020840⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 436))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020841⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 437))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020842⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 438))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020843⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 439))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020844⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 440))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020845⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 441))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020846⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 442))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020847⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 443))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020848⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 444))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020849⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 445))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020850⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 446))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020851⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 447))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020852⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 448))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026174⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 449))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020856⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 450))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020857⟫</span><br>");
        R.modify(R.slot($, "att"), "+", 4);
        $.rage = R.copy(c.f.min(100, R.add($.rage, 5)));
      } else if (R.bool(R.eq($.fnumber, 451))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020858⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 452))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020859⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 453))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026175⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 454))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020861⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 455))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020862⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 456))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020863⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 457))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020864⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 458))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020865⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 459))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020866⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 460))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020867⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 461))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020868⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 462))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020869⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 463))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020870⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 464))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020871⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 465))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020872⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 466))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020873⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 467))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020874⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 468))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020875⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 469))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020876⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 470))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020877⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 471))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020878⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 472))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020879⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 473))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020880⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 474))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020881⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 475))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020882⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 476))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020883⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 477))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020884⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 478))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020885⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 479))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020886⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 480))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020887⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 481))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020888⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 482))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020889⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 483))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020890⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 484))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020891⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 485))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020892⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 486))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020893⟫</span><br>");
        $.rage = R.copy(c.f.min(100, R.add($.rage, 8)));
      } else if (R.bool(R.eq($.fnumber, 487))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020894⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 488))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026176⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 489))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020896⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 490))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020897⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 491))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020898⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 492))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020899⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 493))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020900⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 494))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020901⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 495))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020902⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 496))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020903⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 497))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020904⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 498))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020905⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 499))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020906⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 500))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020907⟫</span><br>");
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 50)));
      } else if (R.bool(R.eq($.fnumber, 501))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020908⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 502))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020909⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 503))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020910⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 504))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020911⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 505))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020912⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 506))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020913⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 507))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020914⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 508))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020915⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 509))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020916⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 510))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020917⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 511))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020918⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 512))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020919⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 513))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020920⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 514))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020921⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 515))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020922⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 516))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026177⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 517))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020926⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 518))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020927⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 519))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026178⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 520))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020930⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 52)));
      } else if (R.bool(R.eq($.fnumber, 521))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020931⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 522))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020932⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 523))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020933⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 524))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020934⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 525))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020935⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 526))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020936⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 527))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020937⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 528))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020938⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 529))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020939⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 530))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020940⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 531))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020941⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 532))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020942⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 533))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020943⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 534))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020944⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 535))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020945⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 536))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020946⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 537))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020947⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 538))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020948⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 539))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020949⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 540))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020950⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 541))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020951⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 542))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020952⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 543))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020953⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 544))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020954⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 545))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020955⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 546))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020956⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 547))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020957⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 548))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020958⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 549))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020959⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 550))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020960⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 551))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020961⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 552))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020962⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 553))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020963⟫</span><br>");
        R.modify(R.slot($, "money"), "+", 50);
      } else if (R.bool(R.eq($.fnumber, 554))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020964⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 555))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020965⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 556))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020966⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 557))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020967⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 558))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020968⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 559))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020969⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 560))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020970⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 561))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020971⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 562))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020972⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 563))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020973⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 564))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020974⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 565))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020975⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 566))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020976⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 567))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020977⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 568))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020978⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 569))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020979⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 570))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020980⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 571))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020981⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 572))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026179⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 573))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020984⟫</span><br>");
        R.modify(R.slot($, "mhp"), "+", 30);
        R.modify(R.slot($, "hp"), "+", 30);
      } else if (R.bool(R.eq($.fnumber, 574))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020985⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 575))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020986⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 576))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020987⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 577))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020988⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 578))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020989⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 579))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020990⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 580))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020991⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 581))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020992⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 582))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026180⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 583))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020997⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 584))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020998⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 585))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪020999⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 586))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021000⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 587))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021001⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 588))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021002⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 589))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021003⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 590))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021004⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 591))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021005⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 592))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021006⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 593))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021007⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 594))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026181⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 595))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021011⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 596))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021012⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 597))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021013⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 598))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021014⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 599))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021015⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 600))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021016⟫</span><br>");
        R.modify(R.slot($, "def"), "+", 6);
      } else if (R.bool(R.eq($.fnumber, 601))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021017⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 602))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021018⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 603))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021019⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 604))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021020⟫ <code>&lt;!--{if ...}--&gt;</code> ⟪021021⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 605))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021022⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 606))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021023⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 607))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021024⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 608))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021025⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 609))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021026⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 610))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021027⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 611))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021028⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 612))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021029⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 613))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021030⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 614))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021031⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 615))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021032⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 616))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021033⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 617))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021034⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 618))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021035⟫</span><br>");
        R.modify(R.slot($, "money"), "+", 61);
      } else if (R.bool(R.eq($.fnumber, 619))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021036⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 620))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021037⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 621))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021038⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 622))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021039⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 623))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021040⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 624))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021041⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 625))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021042⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 626))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021043⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 627))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021044⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 628))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021045⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 629))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021046⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 630))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021047⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 631))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021048⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 632))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021049⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 633))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021050⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 634))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021051⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 635))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021052⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 636))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021053⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 637))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021054⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 638))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021055⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 639))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021056⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 640))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021057⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 641))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021058⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 642))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021059⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 643))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021060⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 644))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021061⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 645))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021062⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 646))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021063⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 647))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021064⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 648))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021065⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 649))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021066⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 650))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021067⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 651))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021068⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 652))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021069⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 653))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021070⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 654))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021071⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 655))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021072⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 656))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021073⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 657))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021074⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 658))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021075⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 659))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021076⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 660))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021077⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 661))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021078⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 662))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026182⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 663))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021081⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 664))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021082⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 665))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021083⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 666))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021084⟫</span><br>");
        R.modify(R.slot($, "wp"), "+", 6);
        R.modify(R.slot($, "wk"), "+", 6);
        R.modify(R.slot($, "wg"), "+", 6);
        R.modify(R.slot($, "wc"), "+", 6);
        R.modify(R.slot($, "wd"), "+", 6);
        R.modify(R.slot($, "wf"), "+", 6);
      } else if (R.bool(R.eq($.fnumber, 667))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021085⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 668))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021086⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 669))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021087⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 670))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021088⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 671))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021089⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 672))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021090⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 673))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021091⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 674))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021092⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 675))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021093⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 676))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021094⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 677))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026183⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 678))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021097⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 679))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021098⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 680))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021099⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 681))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021100⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 682))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021101⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 683))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021102⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 684))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021103⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 685))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021104⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 686))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021105⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 687))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021106⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 688))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021107⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 689))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021108⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 690))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021109⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 691))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021110⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 692))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021111⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 693))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021112⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 694))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021113⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 695))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021114⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 696))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021115⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 697))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021116⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 698))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021117⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 699))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021118⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 700))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021119⟫</span><br>");
        $.hp = R.copy(c.f.min($.mhp, R.add($.hp, 20)));
        $.sp = R.copy(c.f.min($.msp, R.add($.sp, 20)));
      } else if (R.bool(R.eq($.fnumber, 701))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021120⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 702))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021121⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 703))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021122⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 704))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021123⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 705))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021124⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 706))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021125⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 707))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021126⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 708))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021127⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 709))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026184⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 710))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021129⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 711))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021130⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 712))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021131⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 713))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021132⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 714))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021133⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 715))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021134⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 716))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021135⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 717))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021136⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 718))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021137⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 719))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021138⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 720))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021139⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 721))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021140⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 722))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021141⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 723))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021142⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 724))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021143⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 725))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021144⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 726))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021145⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 727))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021146⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 728))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021147⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 729))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021148⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 730))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021149⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 731))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021150⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 732))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026185⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 733))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021155⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 734))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021156⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 735))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021157⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 736))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021158⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 737))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021159⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 738))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021160⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 739))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021161⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 740))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021162⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 741))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021163⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 742))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021164⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 743))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021165⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 744))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021166⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 745))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021167⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 746))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021168⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 747))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021169⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 748))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021170⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 749))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021171⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 750))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021172⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 751))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021174⟫PHP⟪021175⟫ ?>⟪021173⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 752))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021176⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 753))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021177⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 754))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021178⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 755))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021179⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 756))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021180⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 757))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021181⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 758))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021182⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 759))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021183⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 760))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021184⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 761))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021185⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 762))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021186⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 763))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021187⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 764))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021188⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 765))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021189⟫</span><br>");
        R.modify(R.slot($, "mss"), "+", 10);
        R.modify(R.slot($, "ss"), "+", 10);
      } else if (R.bool(R.eq($.fnumber, 766))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021190⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 767))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021191⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 768))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021192⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 769))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021193⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 770))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021194⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 771))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021195⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 772))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021196⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 773))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021197⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 774))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021198⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 775))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021199⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 776))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021200⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 777))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021201⟫</span><br>");
        $.hp = R.copy($.mhp);
        $.sp = R.copy($.msp);
        R.modify(R.slot($, "money"), "+", 777);
      } else if (R.bool(R.eq($.fnumber, 778))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021202⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 779))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021203⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 780))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021204⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 781))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021205⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 782))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021206⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 783))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021207⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 784))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021208⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 785))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021209⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 786))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021210⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 787))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021211⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 788))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021212⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 789))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021213⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 790))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021214⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 791))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021215⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 792))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021216⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 793))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021217⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 794))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021218⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 795))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021219⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 796))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021220⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 797))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021221⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 798))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021222⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 799))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021223⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 800))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021224⟫</span><br>");
        R.modify(R.slot($, "wp"), "+", 8);
        R.modify(R.slot($, "wk"), "+", 8);
      } else if (R.bool(R.eq($.fnumber, 801))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021225⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 802))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021226⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 803))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021227⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 804))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021228⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 805))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021229⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 806))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021230⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 807))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021231⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 808))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021232⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 809))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021233⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 810))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021234⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 811))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021235⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 812))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021236⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 813))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021237⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 814))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021238⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 815))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021239⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 816))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026186⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 817))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021243⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 818))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021244⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 819))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021245⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 820))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021246⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 821))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021247⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 822))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021248⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 823))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021249⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 824))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021250⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 825))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021251⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 826))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021252⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 827))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021253⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 828))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021254⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 829))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021255⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 830))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021256⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 831))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021257⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 832))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021258⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 833))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026187⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 834))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021260⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 835))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021261⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 836))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021262⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 837))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021263⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 838))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021264⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 839))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021265⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 840))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021266⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 841))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021267⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 842))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021268⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 843))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021269⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 844))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021270⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 845))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021271⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 846))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021272⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 847))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021273⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 848))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021274⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 849))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021275⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 850))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021276⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 851))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021277⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 852))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021278⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 853))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021279⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 854))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026188⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 855))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021285⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 856))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021286⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 857))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021287⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 858))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021288⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 859))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021289⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 860))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021290⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 861))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021291⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 862))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021292⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 863))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021293⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 864))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021294⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 865))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021295⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 866))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021296⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 867))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026189⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 868))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021298⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 869))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021299⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 870))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021300⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 871))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021301⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 872))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026190⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 873))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021305⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 874))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021306⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 875))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026191⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 876))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021311⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 877))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026192⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 878))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021314⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 879))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021315⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 880))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021316⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 881))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021317⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 882))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021318⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 883))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021319⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 884))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021320⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 885))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021321⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 886))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021322⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 887))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021323⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 888))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021324⟫</span><br>");
        R.modify(R.slot($, "money"), "+", 88);
      } else if (R.bool(R.eq($.fnumber, 889))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021325⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 890))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021326⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 891))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021327⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 892))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021328⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 893))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021329⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 894))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021330⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 895))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021331⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 896))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026193⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 897))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021334⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 898))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021335⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 899))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021336⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 900))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021337⟫</span><br>");
        R.modify(R.slot($, "wd"), "+", 9);
        R.modify(R.slot($, "wf"), "+", 9);
      } else if (R.bool(R.eq($.fnumber, 901))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021338⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 902))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021339⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 903))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021340⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 904))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021341⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 905))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021342⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 906))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021343⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 907))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021344⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 908))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021345⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 909))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021346⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 910))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021347⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 911))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021348⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 912))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021349⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 913))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021350⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 914))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021351⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 915))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021352⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 916))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021353⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 917))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021354⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 918))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021355⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 919))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021356⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 920))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021357⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 921))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021358⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 922))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021359⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 923))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021360⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 924))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021361⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 925))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021362⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 926))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021363⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 927))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021364⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 928))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021365⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 929))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021366⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 930))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021367⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 931))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021368⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 932))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026194⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 933))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021372⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 934))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021373⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 935))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021374⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 936))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021375⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 937))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021376⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 938))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021377⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 939))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021378⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 940))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021379⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 941))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021380⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 942))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021381⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 943))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021382⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 944))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021383⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 945))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026195⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 946))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021385⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 947))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021386⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 948))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021387⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 949))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021388⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 950))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021389⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 951))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021390⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 952))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021391⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 953))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021392⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 954))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021393⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 955))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021394⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 956))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021395⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 957))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021396⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 958))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021397⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 959))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021398⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 960))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021399⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 961))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021400⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 962))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021401⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 963))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021402⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 964))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021403⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 965))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021404⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 966))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021405⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 967))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021406⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 968))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021407⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 969))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021408⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 970))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021409⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 971))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021410⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 972))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021411⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 973))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021412⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 974))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021413⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 975))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021414⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 976))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021415⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 977))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026196⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 978))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021419⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 979))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021420⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 980))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021421⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 981))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021422⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 982))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021423⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 983))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021424⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 984))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021425⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 985))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021426⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 986))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021427⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 987))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021428⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 988))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021429⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 989))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021430⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 990))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021431⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 991))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021432⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 992))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021433⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 993))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021434⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 994))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021435⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 995))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021436⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 996))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021437⟫</span><br>");
        $.sp = R.copy(c.f.max(1, (R.num($.sp) - R.num(9))));
        R.modify(R.slot($, "money"), "+", 96);
      } else if (R.bool(R.eq($.fnumber, 997))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021438⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 998))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021439⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 999))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021440⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1000))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021441⟫</span><br>");
        R.modify(R.slot($, "mhp"), "+", 10);
        R.modify(R.slot($, "hp"), "+", 10);
        R.modify(R.slot($, "msp"), "+", 10);
        R.modify(R.slot($, "sp"), "+", 10);
      } else if (R.bool(R.eq($.fnumber, 1001))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021442⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1002))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021443⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1003))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021444⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1004))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021445⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1005))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021446⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1006))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021447⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1007))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021448⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1008))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021449⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1009))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021450⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1010))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021451⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1011))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021452⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1012))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021453⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1013))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021454⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1014))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021455⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1015))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021456⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1016))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021457⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1017))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021458⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1018))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021459⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1019))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021460⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1020))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021461⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1021))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021462⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1022))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪026197⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1023))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021465⟫</span><br>");
      } else if (R.bool(R.eq($.fnumber, 1024))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021466⟫</span><br>");
        R.modify(R.slot($, "wp"), "+", 10);
        R.modify(R.slot($, "wk"), "+", 10);
        R.modify(R.slot($, "wg"), "+", 10);
        R.modify(R.slot($, "wc"), "+", 10);
        R.modify(R.slot($, "wd"), "+", 10);
        R.modify(R.slot($, "wf"), "+", 10);
      } else if (R.bool((R.cmp($.fnumber, 4096) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021467⟫</span><br>");
      } else if (R.bool((R.cmp($.fnumber, 3086) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021468⟫</span><br>");
      } else if (R.bool((R.cmp($.fnumber, 3072) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021469⟫</span><br>");
      } else if (R.bool((R.cmp($.fnumber, 2048) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021470⟫</span><br>");
      } else if (R.bool((R.cmp($.fnumber, 1024) > 0))) {
        R.modify(R.slot($, "log"), ".", "<span class=\"lime\">⟪021471⟫</span><br>");
      } else {
        R.modify(R.slot($, "log"), ".", "<span class=\"red\">⟪021472⟫</span><br>");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include("./include/common.inc.php", $, true, true);
  return 1;
}
