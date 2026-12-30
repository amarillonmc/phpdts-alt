// BUFFALO · include/game/titles.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("get_title", function rule_get_title(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["t","n"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool(c.f.in_array($.t, $.titles_list))) {
        $.udata = R.copy(c.f.fetch_userdata_by_username($.n));
        $.tkey = R.copy(c.f.array_search($.t, $.titles_list));
        c.f.titles_get_new(R.slot($, "udata"), $.tkey);
        $.db.query((R.str((R.str(("UPDATE " + R.str($.gtablepre) + "users SET nicksrev='" + R.str(R.at($.udata, "nicksrev")) + "' WHERE username='")) + R.str($.n))) + R.str("'")));
      } else {
        R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
        R.modify(R.slot($, "log"), ".", ("⟪023998⟫" + R.str($.t) + "⟪023999⟫$titles_list⟪024000⟫<br>"));
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("titles_get_new", function rule_titles_get_new(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata","tkey","mode"], [0]);
    if (_args.length <= 2) $.mode = 0;
    try {
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      $.flag = 0;
      $.tkey = R.int($.tkey);
      if (R.bool(!R.bool(R.lookup($.udata, "nicksrev")))) {
        R.child(R.slot($, "udata"), "nicksrev").value = R.dict(["nicks", R.list([0])]);
      }
      R.alias(R.slot($, "nicksrev"), R.child(R.slot($, "udata"), "nicksrev"));
      $.nicksrev = R.copy((R.bool(c.f.is_array($.nicksrev)) ? $.nicksrev : c.f.json_decode($.nicksrev, true)));
      if (R.bool((R.bool((R.lookup($.titles_list, $.tkey) != null)) && R.bool(!R.bool(c.f.in_array($.tkey, R.at($.nicksrev, "nicks"))))))) {
        R.child(R.child(R.slot($, "nicksrev"), "nicks")).value = R.copy($.tkey);
        $.flag = 1;
      }
      $.nicksrev = R.copy(c.f.json_encode($.nicksrev));
      return $.flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("titles_delete", function rule_titles_delete(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["udata","tkey","mode"], [0]);
    if (_args.length <= 2) $.mode = 0;
    try {
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      $.flag = 0;
      $.tkey = R.int($.tkey);
      R.alias(R.slot($, "nicksrev"), R.child(R.slot($, "udata"), "nicksrev"));
      $.nicksrev = R.copy((R.bool(c.f.is_array($.nicksrev)) ? $.nicksrev : c.f.json_decode($.nicksrev, true)));
      if (R.bool((R.bool((R.lookup($.titles_list, $.tkey) != null)) && R.bool(c.f.in_array($.tkey, R.at($.nicksrev, "nicks")))))) {
        R.remove(R.at($.nicksrev, "nicks"), c.f.array_search($.tkey, R.at($.nicksrev, "nicks")));
        $.flag = 1;
      }
      $.nicksrev = R.copy(c.f.json_encode($.nicksrev));
      return $.flag;
      return null;
    } finally { R.release($); }
  });
  c.declare("titles_get_desc", function rule_titles_get_desc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tkey","mode"]);
    if (_args.length <= 1) $.mode = 0;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      c.include(c.f.config("titles", $.gamecfg), $, false, false);
      if (R.bool(!R.bool((R.lookup($.titles_list, 9101) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/fcg_titles.php")), $, false, false);
      }
      if (R.bool(!R.bool((R.lookup($.titles_list, 9302) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/mianhuping.php")), $, false, false);
      }
      if (R.bool(!R.bool((R.lookup($.titles_list, 9341) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/flash_titles.php")), $, false, false);
      }
      if (R.bool(!R.bool((R.lookup($.titles_list, 9361) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/build_titles.php")), $, false, false);
      }
      if (R.bool(!R.bool((R.lookup($.titles_list, 9381) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/laika_titles.php")), $, false, false);
      }
      if (R.bool(!R.bool((R.lookup($.titles_list, 9401) != null)))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/raid_titles.php")), $, false, false);
      }
      if (R.bool((R.bool($.mode) && R.bool(!R.bool(c.f.is_numeric($.tkey)))))) {
        $.tkey = R.copy(c.f.array_search($.tkey, $.titles_list));
      }
      $.tkey = R.int($.tkey);
      $.n = R.copy(((_v) => R.bool(_v) ? _v : $.tkey)(R.at($.titles_list, $.tkey)));
      if (R.bool((R.lookup($.title_desc, $.tkey) != null))) {
        if (R.bool((R.lookup(R.lookup($.title_desc, $.tkey, true), "img") != null))) {
          $.n_desc = (R.str((R.str("<img src=\" ") + R.str(R.at(R.at($.title_desc, $.tkey), "img")))) + R.str("\">"));
          return $.n_desc;
        } else {
          $.n_desc = "<span ";
        }
        if (R.bool((R.bool(!R.bool($.mode)) && R.bool((R.lookup(R.lookup($.title_desc, $.tkey, true), "class") != null))))) {
          $.n_class = ("class=\"" + R.str(R.at(R.at($.title_desc, $.tkey), "class")) + "\" ");
          R.modify(R.slot($, "n_desc"), ".", $.n_class);
        }
        if (R.bool((R.lookup(R.lookup($.title_desc, $.tkey, true), "title") != null))) {
          $.n_title = ("tooltip=\"" + R.str(R.at(R.at($.title_desc, $.tkey), "title")) + "\" ");
          R.modify(R.slot($, "n_desc"), ".", $.n_title);
        }
        R.modify(R.slot($, "n_desc"), ".", (R.str((R.str(">") + R.str($.n))) + R.str("</span>")));
        return $.n_desc;
      }
      return $.n;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_titles_desc", function rule_get_titles_desc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    try {
      R.alias(R.slot($, "title_desc"), R.slot(c.globals, "title_desc"));
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      if (R.bool((R.lookup($.title_desc, $.n) != null))) {
        if (R.bool((R.lookup(R.lookup($.title_desc, $.n, true), "img") != null))) {
          $.n_desc = (R.str((R.str("<img src=\" ") + R.str(R.at(R.at($.title_desc, $.n), "img")))) + R.str("\">"));
          return $.n_desc;
        } else {
          $.n_desc = "<span ";
        }
        if (R.bool((R.lookup(R.lookup($.title_desc, $.n, true), "class") != null))) {
          $.n_class = ("class=\"" + R.str(R.at(R.at($.title_desc, $.n), "class")) + "\" ");
          R.modify(R.slot($, "n_desc"), ".", $.n_class);
        }
        if (R.bool((R.lookup(R.lookup($.title_desc, $.n, true), "title") != null))) {
          $.n_title = ("tooltip=\"" + R.str(R.at(R.at($.title_desc, $.n), "title")) + "\" ");
          R.modify(R.slot($, "n_desc"), ".", $.n_title);
        }
        R.modify(R.slot($, "n_desc"), ".", (R.str((R.str(">") + R.str($.n))) + R.str("</span>")));
        return $.n_desc;
      }
      return $.n;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_title_valid", function rule_get_title_valid(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    try {
      R.alias(R.slot($, "title_valid"), R.slot(c.globals, "title_valid"));
      if (R.bool((R.bool((R.bool((R.lookup($.title_valid, $.n) != null)) && R.bool(c.f.defined("TITLE_RANDOM_ENTRIES")))) && R.bool(c.f.in_array(R.int($.n), c.constant("TITLE_RANDOM_ENTRIES"), true))))) {
        return R.add(R.at($.title_valid, $.n), c.f.title_reward_entry(R.int($.n)));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup($.title_valid, $.n))))) {
        return R.at($.title_valid, $.n);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("parse_title_valid_operators", function rule_parse_title_valid_operators(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["value","change"]);
    if (R.bool((R.bool(R.eq(c.f.strpos($.change, "[:"), false, true)) || R.bool(R.eq(c.f.strpos($.change, ":]"), false, true))))) {
      return $.change;
    }
    if (R.bool(!R.eq(c.f.strpos($.change, "[:+=:]"), false, true))) {
      R.modify(R.slot($, "value"), "+", c.f.str_replace("[:+=:]", "", $.change));
    } else if (R.bool(!R.eq(c.f.strpos($.change, "[:-=:]"), false, true))) {
      R.modify(R.slot($, "value"), "-", c.f.str_replace("[:-=:]", "", $.change));
    } else if (R.bool(!R.eq(c.f.strpos($.change, "[:*=:]"), false, true))) {
      R.modify(R.slot($, "value"), "*", c.f.str_replace("[:*=:]", "", $.change));
    } else if (R.bool(!R.eq(c.f.strpos($.change, "[:/=:]"), false, true))) {
      R.modify(R.slot($, "value"), "/", c.f.str_replace("[:/=:]", "", $.change));
    }
    return c.f.round($.value);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
