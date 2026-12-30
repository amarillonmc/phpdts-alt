// BUFFALO · include/account_rewards.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("account_reward_catalog", function rule_account_reward_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "catalog"), c.localStatic("account_reward_catalog", "catalog", () => null));
      if (R.bool(R.eq($.catalog, null, true))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/titles_1.php")), $, false, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fcg_titles.php")), $, false, false);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/flash_titles.php")), $, false, false);
        if (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/build_titles.php"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/build_titles.php")), $, false, false);
        }
        if (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php")), $, false, false);
        }
        if (R.bool(c.f.is_file((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/raid_titles.php"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/raid_titles.php")), $, false, false);
        }
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/achievement_1.php")), $, false, false);
        const _loop1Source = $.ach_list;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.id = _loop1Key;
          $.achievement = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.bool(!R.bool(R.lookup($.achievement, "lvl"))) || R.bool(!R.bool(R.lookup($.achievement, "name")))))) {
            R.remove($.ach_list, $.id);
          }
        }
        $.catalog = R.dict(["titles", R.copy($.titles_list), "title_desc", R.copy($.title_desc), "achievements", R.copy($.ach_list)]);
      }
      return $.catalog;
      return null;
    } finally { R.release($); }
  });
  c.declare("account_reward_html", function rule_account_reward_html(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    return c.f.htmlspecialchars(R.str($.value), c.constant("ENT_QUOTES"), "UTF-8");
    return null;
  });
  c.declare("account_reward_sql", function rule_account_reward_sql(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value"]);
    if (R.bool(c.f.is_int($.value))) {
      return R.str($.value);
    }
    return (R.str((R.str("X'") + R.str(c.f.bin2hex(R.str($.value))))) + R.str("'"));
    return null;
  });
  c.declare("account_reward_int", function rule_account_reward_int(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value","min","max"]);
    if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_int($.value))) && R.bool(!R.bool(c.f.is_string($.value))))) || R.bool(!R.bool(c.f.preg_match("/\\A[0-9]+\\z/", R.str($.value)))))) || R.bool((R.cmp($.value, $.min) < 0)))) || R.bool((R.cmp($.value, $.max) > 0))))) {
      throw c.create("InvalidArgumentException", [(R.str((R.str((R.str((R.str("⟪017697⟫ ") + R.str($.min))) + R.str("～"))) + R.str($.max))) + R.str(" ⟪017698⟫"))]);
    }
    return R.int($.value);
    return null;
  });
  c.declare("account_reward_post_check", function rule_account_reward_post_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["scope","input"]);
    try {
      R.alias(R.slot($, "udata"), R.slot(c.globals, "udata"));
      R.alias(R.slot($, "cpass"), R.slot(c.globals, "cpass"));
      $.expected = R.copy(c.f.hash_hmac("sha256", (R.str((R.str($.scope) + R.str(":"))) + R.str(R.at($.udata, "uid"))), R.str($.cpass)));
      if (R.bool((R.bool((R.bool(!R.eq((R.lookup(c.globals._SERVER, "REQUEST_METHOD", true) ?? ""), "POST", true)) || R.bool(!R.bool(c.f.is_string((R.lookup($.input, "reward_csrf", true) ?? null)))))) || R.bool(!R.bool(c.f.hash_equals($.expected, R.at($.input, "reward_csrf"))))))) {
        throw c.create("InvalidArgumentException", ["⟪017699⟫"]);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("account_reward_mail_text", function rule_account_reward_mail_text(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["title","content"]);
    if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_string($.title))) || R.bool(!R.bool(c.f.preg_match("//u", $.title))))) || R.bool(R.eq(c.f.trim($.title), "", true)))) || R.bool((R.cmp(c.f.mb_strlen($.title, "UTF-8"), 100) > 0)))) || R.bool(!R.bool(c.f.is_string($.content))))) || R.bool(!R.bool(c.f.preg_match("//u", $.content))))) || R.bool((R.cmp(c.f.strlen($.content), 10000) > 0))))) {
      throw c.create("InvalidArgumentException", ["⟪017700⟫"]);
    }
    $.title = R.copy(c.f.account_reward_html($.title));
    if (R.bool((R.cmp(c.f.mb_strlen($.title, "UTF-8"), 255) > 0))) {
      throw c.create("InvalidArgumentException", ["⟪017701⟫"]);
    }
    $.content = R.copy(c.f.nl2br(c.f.account_reward_html($.content)));
    if (R.bool((R.cmp(c.f.strlen($.content), 65535) > 0))) {
      throw c.create("InvalidArgumentException", ["⟪017702⟫"]);
    }
    return R.list([R.copy($.title), R.copy($.content)]);
    return null;
  });
  c.declare("account_boon_stats", function rule_account_boon_stats(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "mhp", "⟪005539⟫",
      "msp", "⟪005540⟫",
      "att", "⟪001978⟫",
      "def", "⟪007754⟫",
      "wp", "⟪005541⟫",
      "wk", "⟪005542⟫",
      "wg", "⟪005543⟫",
      "wc", "⟪005544⟫",
      "wd", "⟪005545⟫",
      "wf", "⟪005546⟫",
      "money", "⟪007727⟫"
    ]);
    return null;
  });
  c.declare("account_boon_perks", function rule_account_boon_perks(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.dict([
      "mix_boost_3", "⟪025886⟫",
      "shop_discount_85", "⟪017704⟫",
      "rand_song", "⟪017705⟫",
      "free_bandage_2", "⟪017706⟫",
      "immune_inf_1", "⟪017707⟫",
      "radar_3", "⟪017708⟫",
      "skillpts_3", "⟪017709⟫",
      "escape_doll_1", "⟪017710⟫"
    ]);
    return null;
  });
  c.declare("account_boon_validate", function rule_account_boon_validate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boon"]);
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array($.boon))) || R.bool(!R.bool(c.f.is_string((R.lookup($.boon, "name", true) ?? null)))))) || R.bool(!R.bool(c.f.preg_match("//u", R.at($.boon, "name")))))) || R.bool(R.eq(c.f.trim(R.at($.boon, "name")), "", true))))) {
      throw c.create("InvalidArgumentException", ["⟪017711⟫"]);
    }
    $.name = R.copy(c.f.trim(R.at($.boon, "name")));
    $.name_len = R.copy((R.bool(c.f.function_exists("mb_strlen")) ? c.f.mb_strlen($.name, "UTF-8") : c.f.preg_match_all("/./us", $.name)));
    if (R.bool((R.cmp($.name_len, 40) > 0))) {
      throw c.create("InvalidArgumentException", ["⟪017712⟫"]);
    }
    $.stats = R.record();
    if (R.bool((R.lookup($.boon, "stats") != null))) {
      if (R.bool(!R.bool(c.f.is_array(R.at($.boon, "stats"))))) {
        throw c.create("InvalidArgumentException", ["⟪017713⟫"]);
      }
      const _loop2Source = R.at($.boon, "stats");
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.key = _loop2Key;
        $.value = R.copy(_loop2Source[_loop2Key]);
        if (R.bool(!R.bool((R.lookup(c.f.account_boon_stats(), $.key) != null)))) {
          throw c.create("InvalidArgumentException", ["⟪017714⟫"]);
        }
        R.child(R.slot($, "stats"), $.key).value = R.copy(c.f.account_reward_int($.value, 1, (R.bool(c.f.in_array($.key, R.list(["wp", "wk", "wg", "wc", "wd", "wf"]), true)) ? 65535 : 1000000000)));
      }
    }
    $.item_out = null;
    if (R.bool(!R.bool(!R.bool(R.lookup($.boon, "item"))))) {
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(c.f.is_array(R.at($.boon, "item")))) || R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "itm"))))) || R.bool(!R.bool(c.f.is_string(R.at(R.at($.boon, "item"), "itm")))))) || R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "itmk"))))) || R.bool(!R.bool(c.f.is_string(R.at(R.at($.boon, "item"), "itmk"))))))) {
        throw c.create("InvalidArgumentException", ["⟪017715⟫"]);
      }
      $.item_out = R.dict([
        "itm", R.copy(c.f.trim(R.at(R.at($.boon, "item"), "itm"))),
        "itmk", R.copy(c.f.trim(R.at(R.at($.boon, "item"), "itmk"))),
        "itme", R.copy(c.f.account_reward_int((R.lookup(R.lookup($.boon, "item", true), "itme", true) ?? 1), 1, 65535)),
        "itms", R.copy(c.f.account_reward_int((R.lookup(R.lookup($.boon, "item", true), "itms", true) ?? 1), 1, 65535)),
        "itmsk", R.copy((R.bool(c.f.is_string((R.lookup(R.lookup($.boon, "item", true), "itmsk", true) ?? ""))) ? R.at(R.at($.boon, "item"), "itmsk") : "")),
        "soulbound", !R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "soulbound")))
      ]);
    }
    $.perk_out = null;
    if (R.bool(!R.bool(!R.bool(R.lookup($.boon, "perk"))))) {
      if (R.bool((R.bool(!R.bool(c.f.is_string(R.at($.boon, "perk")))) || R.bool(!R.bool((R.lookup(c.f.account_boon_perks(), R.at($.boon, "perk")) != null)))))) {
        throw c.create("InvalidArgumentException", ["⟪017716⟫"]);
      }
      $.perk_out = R.copy(R.at($.boon, "perk"));
    }
    if (R.bool((R.bool((R.bool(!R.bool($.stats)) && R.bool(!R.bool($.item_out)))) && R.bool(!R.bool($.perk_out))))) {
      throw c.create("InvalidArgumentException", ["⟪017717⟫"]);
    }
    $.out = R.dict(["name", R.copy($.name), "stats", R.copy($.stats)]);
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.boon, "rarity")))) && R.bool(c.f.in_array(R.at($.boon, "rarity"), R.list(["N", "R", "SR", "SSR"]), true))))) {
      R.child(R.slot($, "out"), "rarity").value = R.copy(R.at($.boon, "rarity"));
    }
    if (R.bool($.item_out)) {
      R.child(R.slot($, "out"), "item").value = R.copy($.item_out);
    }
    if (R.bool($.perk_out)) {
      R.child(R.slot($, "out"), "perk").value = R.copy($.perk_out);
    }
    return $.out;
    return null;
  });
  c.declare("account_reward_validate", function rule_account_reward_validate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["reward"]);
    if (R.bool((R.bool(!R.bool(c.f.is_array($.reward))) || R.bool(c.f.array_diff(c.f.array_keys($.reward), R.list(["credits", "credits2", "titles", "achievements", "boon"])))))) {
      throw c.create("InvalidArgumentException", ["⟪017718⟫"]);
    }
    $.catalog = R.copy(c.f.account_reward_catalog());
    $.out = R.dict([
      "credits", R.copy(c.f.account_reward_int((R.lookup($.reward, "credits", true) ?? 0), 0, 2147483647)),
      "credits2", R.copy(c.f.account_reward_int((R.lookup($.reward, "credits2", true) ?? 0), 0, 8388607)),
      "titles", R.record(),
      "achievements", R.record()
    ]);
    if (R.bool((R.bool(!R.bool(c.f.is_array((R.lookup($.reward, "titles", true) ?? R.record())))) || R.bool(!R.bool(c.f.is_array((R.lookup($.reward, "achievements", true) ?? R.record()))))))) {
      throw c.create("InvalidArgumentException", ["⟪017719⟫"]);
    }
    const _loop3Source = (R.lookup($.reward, "titles", true) ?? R.record());
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.id = R.copy(_loop3Source[_loop3Key]);
      $.id = R.copy(c.f.account_reward_int($.id, 0, 2147483647));
      if (R.bool(!R.bool((R.lookup(R.lookup($.catalog, "titles", true), $.id) != null)))) {
        throw c.create("InvalidArgumentException", [(R.str((R.str("⟪011656⟫ ") + R.str($.id))) + R.str(" ⟪017720⟫"))]);
      }
      R.child(R.child(R.slot($, "out"), "titles")).value = R.copy($.id);
    }
    R.child(R.slot($, "out"), "titles").value = R.copy(c.f.array_values(c.f.array_unique(R.at($.out, "titles"))));
    const _loop4Source = (R.lookup($.reward, "achievements", true) ?? R.record());
    _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
      c.tick();
      $.id = _loop4Key;
      $.level = R.copy(_loop4Source[_loop4Key]);
      $.id = R.copy(c.f.account_reward_int($.id, 0, 2147483647));
      if (R.bool(!R.bool((R.lookup(R.lookup($.catalog, "achievements", true), $.id) != null)))) {
        throw c.create("InvalidArgumentException", [(R.str((R.str("⟪011657⟫ ") + R.str($.id))) + R.str(" ⟪017720⟫"))]);
      }
      R.child(R.child(R.slot($, "out"), "achievements"), $.id).value = R.copy(c.f.account_reward_int($.level, 1, R.at(R.at(R.at($.catalog, "achievements"), $.id), "lvl")));
    }
    if (R.bool((R.lookup($.reward, "boon") != null))) {
      R.child(R.slot($, "out"), "boon").value = R.copy(c.f.account_boon_validate(R.at($.reward, "boon")));
    }
    return $.out;
    return null;
  });
  c.declare("account_reward_decode", function rule_account_reward_decode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["enclosure"]);
    if (R.bool(!R.bool(c.f.is_string($.enclosure)))) {
      throw c.create("InvalidArgumentException", ["⟪017718⟫"]);
    }
    $.enclosure = R.copy(c.f.trim($.enclosure));
    if (R.bool(R.eq(c.f.substr($.enclosure, 0, 1), "{", true))) {
      return c.f.account_reward_validate(c.f.json_decode($.enclosure, true));
    }
    $.reward = R.dict(["titles", R.record(), "achievements", R.record()]);
    const _loop5Source = c.f.explode(";", $.enclosure);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.part = R.copy(_loop5Source[_loop5Key]);
      $.part = R.copy(c.f.trim($.part));
      if (R.bool(R.eq($.part, "", true))) {
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/\\A(getqiegao|getcredits|gettitle)_([0-9]+)\\z/", $.part, R.slot($, "m")))) {
        if (R.bool(R.eq(R.at($.m, 1), "gettitle", true))) {
          if (R.bool(R.int(R.at($.m, 2)))) {
            R.child(R.child(R.slot($, "reward"), "titles")).value = R.copy(R.at($.m, 2));
          }
        } else {
          $.key = R.copy((R.bool(R.eq(R.at($.m, 1), "getqiegao", true)) ? "credits2" : "credits"));
          R.child(R.slot($, "reward"), $.key).value = R.add((R.lookup($.reward, $.key, true) ?? 0), c.f.account_reward_int(R.at($.m, 2), 0, (R.bool(R.eq($.key, "credits2", true)) ? 8388607 : 2147483647)));
        }
      } else if (R.bool(c.f.preg_match("/\\Agetachievement_([0-9]+)_([0-9]+)\\z/", $.part, R.slot($, "m")))) {
        R.child(R.child(R.slot($, "reward"), "achievements"), R.at($.m, 1)).value = R.copy(R.at($.m, 2));
      } else {
        throw c.create("InvalidArgumentException", [(R.str("⟪017721⟫") + R.str($.part))]);
      }
    }
    return c.f.account_reward_validate($.reward);
    return null;
  });
  c.declare("account_reward_from_form", function rule_account_reward_from_form(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input"]);
    $.reward = R.copy(c.f.account_reward_decode((R.lookup($.input, "senclosure", true) ?? "")));
    const _loop6Source = R.list(["credits", "credits2"]);
    _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
      c.tick();
      $.key = R.copy(_loop6Source[_loop6Key]);
      R.modify(R.child(R.slot($, "reward"), $.key), "+", c.f.account_reward_int((R.lookup($.input, (R.str("reward_") + R.str($.key)), true) ?? 0), 0, (R.bool(R.eq($.key, "credits2", true)) ? 8388607 : 2147483647)));
    }
    const _loop7Source = R.list(["titles", "achievements"]);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.key = R.copy(_loop7Source[_loop7Key]);
      $.raw = R.copy((R.lookup($.input, (R.str("reward_") + R.str($.key)), true) ?? ""));
      if (R.bool(!R.bool(c.f.is_string($.raw)))) {
        throw c.create("InvalidArgumentException", ["⟪017722⟫"]);
      }
      const _loop8Source = c.f.preg_split("/[\\s,，]+/u", c.f.trim($.raw), (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY"));
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.part = R.copy(_loop8Source[_loop8Key]);
        if (R.bool(R.eq($.key, "titles", true))) {
          R.child(R.child(R.slot($, "reward"), "titles")).value = R.copy(c.f.account_reward_int($.part, 0, 2147483647));
        } else {
          $.pieces = R.copy(c.f.explode(":", $.part));
          $.id = R.copy(c.f.account_reward_int(R.at($.pieces, 0), 0, 2147483647));
          $.catalog = R.copy(c.f.account_reward_catalog());
          if (R.bool((R.bool((R.cmp(c.f.count($.pieces), 2) > 0)) || R.bool(!R.bool((R.lookup(R.lookup($.catalog, "achievements", true), $.id) != null)))))) {
            throw c.create("InvalidArgumentException", ["⟪017723⟫"]);
          }
          R.child(R.child(R.slot($, "reward"), "achievements"), $.id).value = R.copy((R.lookup($.pieces, 1, true) ?? R.at(R.at(R.at($.catalog, "achievements"), $.id), "lvl")));
        }
      }
    }
    $.stats = R.record();
    const _loop9Source = c.f.account_boon_stats();
    _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
      c.tick();
      $.key = _loop9Key;
      $.label = R.copy(_loop9Source[_loop9Key]);
      $.value = R.copy((R.lookup($.input, (R.str("boon_") + R.str($.key)), true) ?? "0"));
      if (R.bool(R.eq($.value, "", true))) {
        $.value = "0";
      }
      $.value = R.copy(c.f.account_reward_int($.value, 0, (R.bool(c.f.in_array($.key, R.list(["wp", "wk", "wg", "wc", "wd", "wf"]), true)) ? 65535 : 1000000000)));
      if (R.bool($.value)) {
        R.child(R.slot($, "stats"), $.key).value = R.copy($.value);
      }
    }
    if (R.bool((R.bool($.stats) || R.bool(!R.bool(!R.bool(R.lookup($.input, "boon_name"))))))) {
      R.child(R.slot($, "reward"), "boon").value = R.dict(["name", R.copy((R.lookup($.input, "boon_name", true) ?? "")), "stats", R.copy($.stats)]);
    }
    return c.f.account_reward_validate($.reward);
    return null;
  });
  c.declare("account_reward_encode", function rule_account_reward_encode(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["reward"]);
    $.reward = R.copy(c.f.account_reward_validate($.reward));
    if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.bool(R.at($.reward, "credits"))) && R.bool(!R.bool(R.at($.reward, "credits2"))))) && R.bool(!R.bool(R.at($.reward, "titles"))))) && R.bool(!R.bool(R.at($.reward, "achievements"))))) && R.bool(!R.bool(R.lookup($.reward, "boon")))))) {
      return "";
    }
    return c.f.json_encode($.reward, R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_THROW_ON_ERROR")));
    return null;
  });
  c.declare("account_reward_form_values", function rule_account_reward_form_values(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["input"]);
    $.defaults = R.dict(["stitle", "⟪017724⟫", "scontent", "⟪017725⟫", "senclosure", "", "reward_credits", 0, "reward_credits2", 0, "reward_titles", "", "reward_achievements", "", "boon_name", ""]);
    const _loop10Source = c.f.account_boon_stats();
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.key = _loop10Key;
      $.label = R.copy(_loop10Source[_loop10Key]);
      R.child(R.slot($, "defaults"), (R.str("boon_") + R.str($.key))).value = 0;
    }
    const _loop11Source = $.defaults;
    _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
      c.tick();
      $.key = _loop11Key;
      $.value = R.copy(_loop11Source[_loop11Key]);
      R.child(R.slot($, "defaults"), $.key).value = R.copy(c.f.account_reward_html((R.bool(c.f.is_scalar((R.lookup($.input, $.key, true) ?? null))) ? R.at($.input, $.key) : $.value)));
    }
    return $.defaults;
    return null;
  });
  c.declare("account_reward_describe", function rule_account_reward_describe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["reward"]);
    $.catalog = R.copy(c.f.account_reward_catalog());
    $.lines = R.record();
    if (R.bool(R.at($.reward, "credits"))) {
      R.child(R.slot($, "lines"), "credits").value = (R.str(R.at($.reward, "credits")) + R.str(" ⟪011294⟫"));
    }
    if (R.bool(R.at($.reward, "credits2"))) {
      R.child(R.slot($, "lines"), "credits2").value = (R.str(R.at($.reward, "credits2")) + R.str(" ⟪008732⟫"));
    }
    const _loop12Source = R.at($.reward, "titles");
    _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
      c.tick();
      $.id = R.copy(_loop12Source[_loop12Key]);
      R.child(R.slot($, "lines"), (R.str("title_") + R.str($.id))).value = (R.str("⟪017726⟫") + R.str(R.at(R.at($.catalog, "titles"), $.id)));
    }
    const _loop13Source = R.at($.reward, "achievements");
    _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
      c.tick();
      $.id = _loop13Key;
      $.level = R.copy(_loop13Source[_loop13Key]);
      R.child(R.slot($, "lines"), (R.str("achievement_") + R.str($.id))).value = (R.str((R.str((R.str((R.str("⟪017727⟫") + R.str((R.lookup(R.lookup(R.lookup(R.lookup($.catalog, "achievements", true), $.id, true), "name", true), $.level, true) ?? R.at(R.at(R.at(R.at($.catalog, "achievements"), $.id), "name"), (R.num($.level) - R.num(1))))))) + R.str("⟪017728⟫ "))) + R.str($.level))) + R.str("）"));
    }
    if (R.bool((R.lookup($.reward, "boon") != null))) {
      R.child(R.slot($, "lines"), "boon").value = (R.str("⟪017729⟫") + R.str(c.f.account_boon_describe(R.at($.reward, "boon"))));
    }
    return $.lines;
    return null;
  });
  c.declare("account_boon_describe", function rule_account_boon_describe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boon"]);
    $.parts = R.record();
    const _loop14Source = (R.lookup($.boon, "stats", true) ?? R.record());
    _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
      c.tick();
      $.key = _loop14Key;
      $.value = R.copy(_loop14Source[_loop14Key]);
      R.child(R.slot($, "parts")).value = (R.str((R.str(R.at(c.f.account_boon_stats(), $.key)) + R.str(" +"))) + R.str($.value));
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "itm"))))) {
      R.child(R.slot($, "parts")).value = (R.str((R.str("⟪017730⟫") + R.str(R.at(R.at($.boon, "item"), "itm")))) + R.str("」"));
    }
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.boon, "perk")))) && R.bool((R.lookup(c.f.account_boon_perks(), R.at($.boon, "perk")) != null))))) {
      R.child(R.slot($, "parts")).value = R.copy(R.at(c.f.account_boon_perks(), R.at($.boon, "perk")));
    }
    $.prefix = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.boon, "rarity")))) ? (R.str((R.str("[") + R.str(R.at($.boon, "rarity")))) + R.str("] ")) : ""));
    return (R.str((R.str((R.str((R.str($.prefix) + R.str(R.at($.boon, "name")))) + R.str("（"))) + R.str(c.f.implode("、", $.parts)))) + R.str("）"));
    return null;
  });
  c.declare("account_boons_ensure_storage", function rule_account_boons_ensure_storage(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "ready"), c.localStatic("account_boons_ensure_storage", "ready", () => false));
      if (R.bool($.ready)) {
        return null;
      }
      $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'boons'"), "SILENT"));
      if (R.bool(!R.bool($.result))) {
        throw c.create("RuntimeException", ["⟪017731⟫"]);
      }
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        $.lock = R.copy(c.f.roommng_acquire_create_lock());
        if (R.bool(R.eq($.lock, false, true))) {
          throw c.create("RuntimeException", ["⟪017732⟫"]);
        }
        try {
          $.result = R.copy($.db.query(("SHOW COLUMNS FROM " + R.str($.gtablepre) + "users LIKE 'boons'"), "SILENT"));
          if (R.bool((R.bool(!R.bool($.result)) || R.bool((R.bool(!R.bool($.db.num_rows($.result))) && R.bool(!R.bool($.db.query(("ALTER TABLE " + R.str($.gtablepre) + "users ADD boons MEDIUMTEXT NULL"), "SILENT")))))))) {
            throw c.create("RuntimeException", ["⟪017733⟫"]);
          }
        } finally {
          c.f.roommng_release_create_lock($.lock);
        }
      }
      $.ready = true;
      return null;
    } finally { R.release($); }
  });
  c.declare("account_boons_load", function rule_account_boons_load(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["raw"]);
    if (R.bool((R.bool(R.eq($.raw, null, true)) || R.bool(R.eq($.raw, "", true))))) {
      return R.record();
    }
    $.queue = R.copy(c.f.json_decode($.raw, true));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.queue))) || R.bool((R.bool($.queue) && R.bool(!R.eq(c.f.array_keys($.queue), c.f.range(0, (R.num(c.f.count($.queue)) - R.num(1))), true))))))) {
      throw c.create("RuntimeException", ["⟪017734⟫"]);
    }
    const _loop15Source = $.queue;
    _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
      c.tick();
      $.boon = R.copy(_loop15Source[_loop15Key]);
      c.f.account_boon_validate($.boon);
    }
    return $.queue;
    return null;
  });
  c.declare("account_boon_baycity_afterglow", function rule_account_boon_baycity_afterglow(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["boon"]);
    try {
      if (R.bool(!R.bool(R.lookup($.boon, "rarity")))) {
        return "";
      }
      R.alias(R.slot($, "afterglow"), c.localStatic("account_boon_baycity_afterglow", "afterglow", () => R.dict([
        "⟪017735⟫", "⟪017736⟫",
        "⟪017737⟫", "⟪017738⟫",
        "⟪017739⟫", "⟪017740⟫",
        "⟪017741⟫", "⟪017742⟫",
        "⟪017743⟫", "⟪017744⟫",
        "⟪017745⟫", "⟪017746⟫",
        "⟪017747⟫", "⟪017748⟫",
        "⟪017749⟫", "⟪017750⟫",
        "⟪017751⟫", "⟪017752⟫",
        "⟪017753⟫", "⟪017754⟫",
        "⟪017755⟫", "⟪017756⟫",
        "⟪017757⟫", "⟪017758⟫",
        "⟪017759⟫", "⟪017760⟫",
        "⟪017761⟫", "⟪017762⟫",
        "⟪017763⟫", "⟪017764⟫",
        "⟪017765⟫", "⟪017766⟫",
        "⟪017767⟫", "⟪017768⟫",
        "⟪017769⟫", "⟪017770⟫",
        "⟪017771⟫", "⟪017772⟫",
        "⟪017773⟫", "⟪017774⟫"
      ])));
      $.name = R.copy((R.lookup($.boon, "name", true) ?? ""));
      return (R.lookup($.afterglow, $.name, true) ?? "⟪017775⟫");
      return null;
    } finally { R.release($); }
  });
  c.declare("account_boon_enter", function rule_account_boon_enter(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid","player"], [1]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "groomid"), R.slot(c.globals, "groomid"));
      if (R.bool((R.bool((R.bool((R.bool(!R.eq(R.int($.groomid), 0, true)) || R.bool(c.f.function_exists("ruleset_valid_page_hook")))) || R.bool(!R.bool(!R.bool(R.lookup($.player, "type")))))) || R.bool(!R.bool(R.lookup($.player, "pid")))))) {
        return "";
      }
      c.f.account_boons_ensure_storage();
      if (R.bool(!R.bool($.db.query(("LOCK TABLES " + R.str($.gtablepre) + "users WRITE, " + R.str($.tablepre) + "players WRITE"), "SILENT")))) {
        throw c.create("RuntimeException", ["⟪017776⟫"]);
      }
      try {
        $.user = R.copy($.db.fetch_array($.db.query((R.str(("SELECT uid,username,boons FROM " + R.str($.gtablepre) + "users WHERE uid=")) + R.str(R.int($.uid))))));
        $.row = R.copy($.db.fetch_array($.db.query((R.str(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid=")) + R.str(R.int(R.at($.player, "pid")))))));
        if (R.bool((R.bool((R.bool((R.bool(!R.bool($.user)) || R.bool(!R.bool($.row)))) || R.bool(!R.eq(R.at($.row, "name"), R.at($.user, "username"), true)))) || R.bool(!R.eq(R.int(R.at($.row, "type")), 0, true))))) {
          return "";
        }
        $.para = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.para, "entry_boon"))))) {
          return "";
        }
        $.queue = R.copy(c.f.account_boons_load(R.at($.user, "boons")));
        if (R.bool(!R.bool($.queue))) {
          return "";
        }
        $.boon = R.copy(c.f.array_shift(R.slot($, "queue")));
        $.changes = R.record();
        const _loop16Source = (R.lookup($.boon, "stats", true) ?? R.record());
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.key = _loop16Key;
          $.amount = R.copy(_loop16Source[_loop16Key]);
          $.max = R.copy((R.bool(c.f.in_array($.key, R.list(["wp", "wk", "wg", "wc", "wd", "wf"]), true)) ? 65535 : 4294967295));
          if (R.bool((R.cmp(R.at($.row, $.key), (R.num($.max) - R.num($.amount))) > 0))) {
            throw c.create("RuntimeException", ["⟪017777⟫"]);
          }
          R.child(R.slot($, "changes"), $.key).value = R.add(R.int(R.at($.row, $.key)), $.amount);
          if (R.bool(R.eq($.key, "mhp", true))) {
            R.child(R.slot($, "changes"), "hp").value = R.copy(c.f.min(R.at($.changes, $.key), R.add(R.int(R.at($.row, "hp")), $.amount)));
          }
          if (R.bool(R.eq($.key, "msp", true))) {
            R.child(R.slot($, "changes"), "sp").value = R.copy(c.f.min(R.at($.changes, $.key), R.add(R.int(R.at($.row, "sp")), $.amount)));
          }
        }
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.boon, "item")))) && R.bool(c.f.array_key_exists("itms6", $.row))))) {
          _loop17: for (($.bslot = 6); R.bool(((R.cmp($.bslot, 1) >= 0))); R.increment(R.slot($, "bslot"), -1, true)) {
            c.tick();
            if (R.bool(!R.bool(R.lookup($.row, (R.str("itms") + R.str($.bslot)))))) {
              $.sk = R.str(R.at(R.at($.boon, "item"), "itmsk"));
              $.ipara = R.record();
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.boon, "item", true), "soulbound"))))) {
                if (R.bool(R.eq(c.f.strpos($.sk, "v"), false, true))) {
                  R.modify(R.slot($, "sk"), ".", "v");
                }
                R.child(R.slot($, "ipara"), "fcg_phantom").value = 1;
                if (R.bool(R.eq(R.at(R.at($.boon, "item"), "itm"), "⟦i02629⟧", true))) {
                  R.child(R.slot($, "ipara"), "build_up_kit").value = 1;
                }
              }
              R.child(R.slot($, "changes"), (R.str("itm") + R.str($.bslot))).value = R.copy(R.at(R.at($.boon, "item"), "itm"));
              R.child(R.slot($, "changes"), (R.str("itmk") + R.str($.bslot))).value = R.copy(R.at(R.at($.boon, "item"), "itmk"));
              R.child(R.slot($, "changes"), (R.str("itme") + R.str($.bslot))).value = R.int(R.at(R.at($.boon, "item"), "itme"));
              R.child(R.slot($, "changes"), (R.str("itms") + R.str($.bslot))).value = R.int(R.at(R.at($.boon, "item"), "itms"));
              R.child(R.slot($, "changes"), (R.str("itmsk") + R.str($.bslot))).value = R.copy($.sk);
              if (R.bool(c.f.array_key_exists((R.str("itmpara") + R.str($.bslot)), $.row))) {
                R.child(R.slot($, "changes"), (R.str("itmpara") + R.str($.bslot))).value = R.copy((R.bool($.ipara) ? c.f.json_encode($.ipara, c.constant("JSON_UNESCAPED_UNICODE")) : ""));
              }
              break _loop17;
            }
          }
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.boon, "perk"))))) {
          $.pk = R.copy(R.at($.boon, "perk"));
          R.child(R.slot($, "para"), "entry_boon_perk").value = R.copy($.pk);
          if (R.bool(R.eq($.pk, "mix_boost_3", true))) {
            R.child(R.slot($, "para"), "boon_mix_left").value = 3;
          } else if (R.bool(R.eq($.pk, "free_bandage_2", true))) {
            R.child(R.slot($, "para"), "boon_bandage_left").value = 2;
          } else if (R.bool(R.eq($.pk, "immune_inf_1", true))) {
            R.child(R.slot($, "para"), "boon_immune_inf").value = 1;
          } else if (R.bool(R.eq($.pk, "radar_3", true))) {
            R.child(R.slot($, "para"), "boon_radar_left").value = 3;
          } else if (R.bool(R.eq($.pk, "escape_doll_1", true))) {
            R.child(R.slot($, "para"), "boon_escape_doll").value = 1;
          } else if (R.bool((R.bool(R.eq($.pk, "skillpts_3", true)) && R.bool(c.f.array_key_exists("skillpoint", $.row))))) {
            R.child(R.slot($, "changes"), "skillpoint").value = R.add(R.int(R.at($.row, "skillpoint")), 3);
          } else if (R.bool(R.eq($.pk, "rand_song", true))) {
            c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
            $.song_pool = R.copy(c.f.array_values(c.f.array_diff(c.f.array_keys(c.f.song_costs()), c.f.array_merge(c.f.song_showcase_songs(), R.list(["⟦s00021⟧", "⟦s00019⟧"])))));
            if (R.bool($.song_pool)) {
              $.picked_song = R.copy(R.at($.song_pool, c.f.mt_rand(0, (R.num(c.f.count($.song_pool)) - R.num(1)))));
              if (R.bool((R.bool(!R.bool((R.lookup($.para, "songbook") != null))) || R.bool(!R.bool(c.f.is_array(R.at($.para, "songbook"))))))) {
                R.child(R.slot($, "para"), "songbook").value = R.record();
              }
              R.child(R.child(R.slot($, "para"), "songbook"), $.picked_song).value = 1;
              R.child(R.slot($, "para"), "entry_boon_song").value = R.copy($.picked_song);
            }
            if (R.bool(c.f.array_key_exists("mss", $.row))) {
              R.child(R.slot($, "changes"), "mss").value = R.add(R.int(R.at($.row, "mss")), 60);
              R.child(R.slot($, "changes"), "ss").value = R.add(R.int(R.at($.row, "ss")), 60);
            }
          }
        }
        R.child(R.slot($, "para"), "entry_boon").value = R.copy($.boon);
        R.child(R.slot($, "changes"), "clbpara").value = R.copy(c.f.json_encode($.para, R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_THROW_ON_ERROR"))));
        $.set = R.record();
        const _loop18Source = $.changes;
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.key = _loop18Key;
          $.value = R.copy(_loop18Source[_loop18Key]);
          R.child(R.slot($, "set")).value = (R.str((R.str($.tablepre) + "players.`" + R.str($.key) + "`=")) + R.str(c.f.account_reward_sql($.value)));
        }
        R.child(R.slot($, "set")).value = (R.str((R.str($.gtablepre) + "users.boons=")) + R.str(c.f.account_reward_sql(c.f.json_encode($.queue, R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_THROW_ON_ERROR"))))));
        $.sql = (R.str((R.str((R.str((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users, " + R.str($.tablepre) + "players SET ")) + R.str(c.f.implode(",", $.set)))) + R.str((" WHERE " + R.str($.gtablepre) + "users.uid=")))) + R.str(R.int($.uid)))) + R.str((" AND " + R.str($.tablepre) + "players.pid=")))) + R.str(R.int(R.at($.row, "pid"))));
        if (R.bool(!R.bool($.db.query($.sql, "SILENT")))) {
          throw c.create("RuntimeException", ["⟪017778⟫"]);
        }
        const _loop19Source = $.changes;
        _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
          c.tick();
          $.key = _loop19Key;
          $.value = R.copy(_loop19Source[_loop19Key]);
          R.child(R.slot($, "player"), $.key).value = R.copy((R.bool((R.bool(R.eq($.key, "clbpara", true)) && R.bool(c.f.is_array(R.at($.player, $.key))))) ? $.para : $.value));
        }
        return (R.str(c.f.account_boon_describe($.boon)) + R.str(c.f.account_boon_baycity_afterglow($.boon)));
      } finally {
        $.db.query("UNLOCK TABLES");
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
