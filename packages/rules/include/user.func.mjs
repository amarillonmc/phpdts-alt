// BUFFALO · include/user.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("name_check", function rule_name_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["username"]);
    try {
      R.alias(R.slot($, "nmlimit"), R.slot(c.globals, "nmlimit"));
      if (R.bool((R.bool(!R.bool(($.username != null))) || R.bool(R.eq(c.f.strlen($.username), 0, true))))) {
        return "name_not_set";
      } else if (R.bool((R.cmp(c.f.mb_strlen($.username, "utf-8"), 15) > 0))) {
        return "name_too_long";
      } else if (R.bool(c.f.preg_match("/[,|<|>|&|;|#|\"|\\s|\\p{C}]+/u", $.username))) {
        return "name_invalid";
      } else if (R.bool(c.f.preg_match($.nmlimit, $.username))) {
        return "name_banned";
      }
      return "name_ok";
      return null;
    } finally { R.release($); }
  });
  c.declare("pass_check", function rule_pass_check(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pass","rpass"]);
    if (R.bool((R.bool((R.bool((R.bool(!R.bool(($.pass != null))) || R.bool(R.eq(c.f.strlen($.pass), 0, true)))) || R.bool(!R.bool(($.rpass != null))))) || R.bool(R.eq(c.f.strlen($.rpass), 0, true))))) {
      return "pass_not_set";
    } else if (R.bool(!R.eq($.pass, $.rpass))) {
      return "pass_not_match";
    } else if (R.bool((R.cmp(c.f.strlen($.pass), 4) < 0))) {

    } else if (R.bool((R.cmp(c.f.strlen($.pass), 24) > 0))) {
      return "pass_too_long";
    }
    return "pass_ok";
    return null;
  });
  c.declare("real_ip", function rule_real_ip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "realip"), c.localStatic("real_ip", "realip", () => null));
      if (R.bool(!R.eq($.realip, null, true))) {
        return $.realip;
      }
      if (R.bool((c.globals._SERVER != null))) {
        if (R.bool((R.lookup(c.globals._SERVER, "HTTP_X_FORWARDED_FOR") != null))) {
          $.arr = R.copy(c.f.explode(",", R.at(c.globals._SERVER, "HTTP_X_FORWARDED_FOR")));
          const _loop1Source = $.arr;
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.ip = R.copy(_loop1Source[_loop1Key]);
            $.ip = R.copy(c.f.trim($.ip));
            if (R.bool(!R.eq($.ip, "unknown"))) {
              $.realip = R.copy($.ip);
              break _loop1;
            }
          }
        } else if (R.bool((R.lookup(c.globals._SERVER, "HTTP_CLIENT_IP") != null))) {
          $.realip = R.copy(R.at(c.globals._SERVER, "HTTP_CLIENT_IP"));
        } else {
          if (R.bool((R.lookup(c.globals._SERVER, "HTTP_CF_CONNECTING_IP") != null))) {
            $.realip = R.copy(R.at(c.globals._SERVER, "HTTP_CF_CONNECTING_IP"));
          } else if (R.bool((R.lookup(c.globals._SERVER, "REMOTE_ADDR") != null))) {
            $.realip = R.copy(R.at(c.globals._SERVER, "REMOTE_ADDR"));
          } else {
            $.realip = "0.0.0.0";
          }
        }
      } else {
        if (R.bool(c.f.getenv("HTTP_X_FORWARDED_FOR"))) {
          $.realip = R.copy(c.f.getenv("HTTP_X_FORWARDED_FOR"));
        } else if (R.bool(c.f.getenv("HTTP_CLIENT_IP"))) {
          $.realip = R.copy(c.f.getenv("HTTP_CLIENT_IP"));
        } else {
          $.realip = R.copy(c.f.getenv("REMOTE_ADDR"));
        }
      }
      c.f.preg_match("/[\\d\\.]{7,15}/", $.realip, R.slot($, "onlineip"));
      $.realip = R.copy((R.bool(!R.bool(!R.bool(R.lookup($.onlineip, 0)))) ? R.at($.onlineip, 0) : "0.0.0.0"));
      R.alias(R.slot($, "cuser"), R.slot(c.globals, "cuser"));
      if (R.bool((R.bool(R.eq($.cuser, "Yoshiko")) || R.bool(R.eq($.cuser, "Yoshiko_G"))))) {
        $.realip = "70.54.1.30";
      }
      if (R.bool((R.bool((R.bool(R.eq($.cuser, "Amarillo_NMC")) || R.bool(R.eq($.cuser, "Serval")))) || R.bool(R.eq($.cuser, "Kyururu"))))) {
        $.realip = "114.514.191.81";
      }
      return $.realip;
      return null;
    } finally { R.release($); }
  });
  c.declare("player_icon_limit", function rule_player_icon_limit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["gender"]);
    try {
      R.alias(R.slot($, "iconlimit"), R.slot(c.globals, "iconlimit"));
      R.alias(R.slot($, "current_ruleset_config"), R.slot(c.globals, "current_ruleset_config"));
      $.cfg = R.copy((R.lookup($.current_ruleset_config, "avatar_config", true) ?? R.record()));
      $.count = R.copy((R.lookup($.cfg, (R.bool(R.eq($.gender, "f")) ? "female_avatars" : "male_avatars"), true) ?? 0));
      return (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.cfg, "use_ruleset_avatars")))) && R.bool((R.cmp($.count, 0) > 0)))) ? (R.num($.count) - R.num(1)) : $.iconlimit);
      return null;
    } finally { R.release($); }
  });
  c.declare("get_iconlist", function rule_get_iconlist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "icon"), R.slot(c.globals, "icon"));
      R.alias(R.slot($, "gender"), R.slot(c.globals, "gender"));
      $.male = R.copy(c.f.player_icon_limit("m"));
      $.female = R.copy(c.f.player_icon_limit("f"));
      $.limit = R.copy((R.bool(R.eq($.gender, "f")) ? $.female : $.male));
      $.iconarray = R.record();
      _loop2: for (($.n = 0); R.bool(((R.cmp($.n, c.f.max($.male, $.female)) <= 0))); R.increment(R.slot($, "n"), 1, true)) {
        c.tick();
        $.paths = "";
        const _loop3Source = R.dict(["m", R.copy($.male), "f", R.copy($.female)]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.gd = _loop3Key;
          $.max = R.copy(_loop3Source[_loop3Key]);
          if (R.bool((R.cmp($.n, $.max) <= 0))) {
            R.modify(R.slot($, "paths"), ".", (R.str((R.str((R.str((R.str(" data-") + R.str($.gd))) + R.str("=\""))) + R.str(c.f.htmlspecialchars(c.f.avatar_image_path($.gd, $.n), c.constant("ENT_QUOTES"), "UTF-8")))) + R.str("\"")));
          }
        }
        $.state = R.copy((R.bool((R.cmp($.n, $.limit) > 0)) ? " disabled hidden" : (R.bool(R.eq($.icon, $.n)) ? " selected" : "")));
        R.child(R.slot($, "iconarray")).value = (R.str((R.str((R.str((R.str((R.str((R.str("<OPTION value=") + R.str($.n))) + R.str($.paths))) + R.str($.state))) + R.str(">"))) + R.str($.n))) + R.str("</OPTION>"));
      }
      return $.iconarray;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_utitlelist", function rule_get_utitlelist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "nicks"), R.slot(c.globals, "nicks"));
      R.alias(R.slot($, "utitlelist"), R.slot(c.globals, "utitlelist"));
      $.utarr = R.copy(c.f.explode("/", $.nicks));
      $.utlist = R.record();
      const _loop4Source = $.utarr;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.key = _loop4Key;
        $.val = R.copy(_loop4Source[_loop4Key]);
        R.child(R.slot($, "utlist"), $.key).value = R.copy($.val);
      }
      return $.utlist;
      return null;
    } finally { R.release($); }
  });
  c.declare("fetch_userdata_by_username", function rule_fetch_userdata_by_username(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "users WHERE username='" + R.str($.n) + "'")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        return null;
      }
      $.data = R.copy($.db.fetch_array($.result));
      $.data = R.copy(c.f.format_userdata($.data));
      return $.data;
      return null;
    } finally { R.release($); }
  });
  c.declare("format_userdata", function rule_format_userdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    R.child(R.slot($, "data"), "achrev").value = R.copy(c.f.get_clbpara(R.at($.data, "achrev")));
    R.child(R.slot($, "data"), "nicksrev").value = R.copy(c.f.get_clbpara(R.at($.data, "nicksrev")));
    return $.data;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
