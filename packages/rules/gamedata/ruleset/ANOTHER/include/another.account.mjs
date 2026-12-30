// BUFFALO · gamedata/ruleset/ANOTHER/include/another.account.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_legacy_bot_allowed_hook", function rule_ruleset_legacy_bot_allowed_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return false;
    return null;
  });
  c.declare("ruleset_end_achievement_hook", function rule_ruleset_end_achievement_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["owner","winmode","player"]);
    c.f.check_end_achievement_rev($.owner, $.winmode);
    return true;
    return null;
  });
  c.declare("ruleset_format_news_hook", function rule_ruleset_format_news_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["news","time","a","b","c","d","e"]);
    $.name = R.copy(c.f.htmlspecialchars(R.str($.a), c.constant("ENT_QUOTES"), "UTF-8"));
    if (R.bool(R.eq($.news, "end1", true))) {
      $.text = "AN:OTHER ⟪007129⟫";
    } else if (R.bool(R.eq($.news, "end2", true))) {
      $.text = (R.str($.name) + R.str("⟪007130⟫"));
    } else if (R.bool(R.eq($.news, "end3", true))) {
      $.text = (R.str($.name) + R.str("⟪007131⟫"));
    } else if (R.bool((R.bool(R.eq($.news, "newgame", true)) || R.bool(R.eq($.news, "newroomgame", true))))) {
      $.text = (R.str((R.str("⟪007132⟫") + R.str(R.int($.a)))) + R.str("⟪007133⟫ AN:OTHER ⟪007134⟫"));
    } else if (R.bool((R.bool(R.eq($.news, "gameover", true)) || R.bool(R.eq($.news, "roomgameover", true))))) {
      $.text = (R.str((R.str("⟪007132⟫") + R.str(R.int($.a)))) + R.str("⟪007133⟫ AN:OTHER ⟪007135⟫"));
    } else {
      return null;
    }
    return (R.str((R.str((R.str((R.str((R.str("<li>") + R.str(c.f.date("⟪007136⟫", R.int($.time))))) + R.str("，<span class=\"yellow\">"))) + R.str($.text))) + R.str("</span><br>"))) + R.str("\n"));
    return null;
  });
  c.declare("ruleset_set_credits_hook", function rule_ruleset_set_credits_hook(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "winner"), R.slot(c.globals, "winner"));
      R.alias(R.slot($, "winmode"), R.slot(c.globals, "winmode"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "another", true), "accounts_settled"))))) {
        return true;
      }
      $.players = R.copy(c.f.another_read_players());
      $.accounts = R.record();
      $.victors = R.record();
      const _loop1Source = (R.lookup(R.lookup(R.lookup($.gamevars, "another", true), "result", true), "winners", true) ?? R.record());
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.pid = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup($.players, $.pid) != null))) {
          R.child(R.slot($, "victors"), c.f.another_owner(R.at($.players, $.pid))).value = true;
        }
      }
      const _loop2Source = $.players;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.p = R.copy(_loop2Source[_loop2Key]);
        $.owner = R.copy(c.f.another_owner($.p));
        if (R.bool((R.bool(!R.eq(R.int(R.at($.p, "type")), 0, true)) || R.bool(R.eq($.owner, "", true))))) {
          continue _loop2;
        }
        if (R.bool(!R.bool((R.lookup($.accounts, $.owner) != null)))) {
          R.child(R.slot($, "accounts"), $.owner).value = R.copy($.p);
          R.child(R.child(R.slot($, "accounts"), $.owner), "name").value = R.copy($.owner);
          continue _loop2;
        }
        const _loop3Source = R.list(["killnum", "money"]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.key = R.copy(_loop3Source[_loop3Key]);
          R.modify(R.child(R.child(R.slot($, "accounts"), $.owner), $.key), "+", R.at($.p, $.key));
        }
        const _loop4Source = R.list(["hp", "lvl", "wp", "wk", "wc", "wg", "wd", "wf"]);
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.key = R.copy(_loop4Source[_loop4Key]);
          R.child(R.child(R.slot($, "accounts"), $.owner), $.key).value = R.copy(c.f.max(R.at(R.at($.accounts, $.owner), $.key), R.at($.p, $.key)));
        }
      }
      $.updates = R.record();
      const _loop5Source = $.accounts;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.owner = _loop5Key;
        $.p = R.copy(_loop5Source[_loop5Key]);
        $.won = (R.lookup($.victors, $.owner) != null);
        if (R.bool((R.bool($.won) && R.bool(!R.eq($.owner, $.winner, true))))) {
          c.f.check_end_achievement_rev($.owner, $.winmode);
        }
        $.result = R.copy($.db.query((R.str((R.str((R.str("SELECT * FROM ") + R.str($.gtablepre))) + R.str("users WHERE username="))) + R.str(c.f.another_sql_text($.owner)))));
        $.user = R.copy($.db.fetch_array($.result));
        if (R.bool(!R.bool($.user))) {
          continue _loop5;
        }
        R.child(R.slot($, "updates"), $.owner).value = R.dict([
          "username", R.copy($.owner),
          "credits", R.add(R.int(R.at($.user, "credits")), c.f.get_credit_up($.p, (R.bool($.won) ? $.owner : ""), $.winmode)),
          "credits2", R.add(R.int(R.at($.user, "credits2")), 10),
          "validgames", R.add(R.int(R.at($.user, "validgames")), 1),
          "wingames", R.add(R.int(R.at($.user, "wingames")), (R.bool($.won) ? 1 : 0))
        ]);
      }
      if (R.bool($.updates)) {
        $.db.multi_update((R.str($.gtablepre) + R.str("users")), $.updates, "username");
      }
      R.child(R.child(R.slot($, "gamevars"), "another"), "accounts_settled").value = true;
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
