// BUFFALO · itemhelp.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "help");
  c.include("./include/common.inc.php", $, false, true);
  $.help_ruleset_id = R.copy((R.bool(c.f.function_exists("get_current_ruleset_id")) ? c.f.get_current_ruleset_id() : ""));
  $.help_ending_v2 = (R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled()));
  $.help_ruleset_cfg = R.copy((R.bool((R.bool(!R.bool(!R.bool($.help_ruleset_id))) && R.bool(c.f.function_exists("get_ruleset_config")))) ? c.f.get_ruleset_config($.help_ruleset_id) : false));
  $.help_ruleset_name = R.copy((R.bool((R.bool($.help_ruleset_cfg) && R.bool(!R.bool(!R.bool(R.lookup($.help_ruleset_cfg, "name")))))) ? R.at($.help_ruleset_cfg, "name") : $.help_ruleset_id));
  $.mapitemfile = R.copy(c.f.config("mapitem", $.gamecfg));
  $.resourcesfile = R.copy(c.f.config("resources", $.gamecfg));
  $.item_cache_key = R.copy((R.bool(!R.bool(!R.bool($.help_ruleset_id))) ? c.f.preg_replace("/[^A-Za-z0-9_]/", "", $.help_ruleset_id) : (R.bool($.help_ending_v2) ? "default" : "legacy")));
  $.help_cache_dir = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/templates"));
  if (R.bool(!R.bool(c.f.is_dir($.help_cache_dir)))) {
    c.f.mkdir($.help_cache_dir, 511, true);
  }
  $.writefile = (R.str((R.str((R.str($.help_cache_dir) + R.str("/itemhelp_"))) + R.str($.item_cache_key))) + R.str(".htm"));
  if (R.bool((R.bool((R.bool(!R.bool(c.f.file_exists($.writefile))) || R.bool((R.bool(c.f.file_exists($.mapitemfile)) && R.bool((R.cmp(c.f.filemtime($.mapitemfile), c.f.filemtime($.writefile)) > 0)))))) || R.bool((R.bool(c.f.file_exists($.resourcesfile)) && R.bool((R.cmp(c.f.filemtime($.resourcesfile), c.f.filemtime($.writefile)) > 0))))))) {
    $.itemhelpinfo = "<div align=\"middle\"><table>\n\t\t<tr>\n\t\t\t<td class=\"b1\" height=20px><span>⟪014533⟫</span></td>\n\t\t\t<td class=\"b1\"><span>⟪014534⟫</span></td>\n\t\t\t<td class=\"b1\"><span>⟪014535⟫</span></td>\n\t\t\t<td class=\"b1\"><span>⟪005841⟫/⟪013076⟫</span></td>\n\t\t\t<td class=\"b1\"><span>⟪011751⟫</span></td>\n\t\t\t<td class=\"b1\"><span>⟪014536⟫</span></td>\n\t\t</tr>\n\t\t";
    $.itemlist = R.copy((R.bool(c.f.file_exists($.mapitemfile)) ? c.f.openfile($.mapitemfile) : R.record()));
    $.in = R.copy(c.f.sizeof($.itemlist));
    if (R.bool((R.bool(!R.bool(!R.bool($.hplsinfo))) && R.bool(c.f.is_array($.hplsinfo))))) {
      const _loop1Source = $.hplsinfo;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.hgroup = _loop1Key;
        $.hpls = R.copy(_loop1Source[_loop1Key]);
        R.modify(R.slot($, "plsinfo"), "+", $.hpls);
      }
    }
    _loop2: for (($.i = 1); R.bool(((R.cmp($.i, $.in) < 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.itemlist, $.i)))) && R.bool(!R.eq(c.f.strpos(R.at($.itemlist, $.i), ","), false, true))))) {
        ((_items3) => {
          $.iarea = R.copy(R.at(_items3, 0));
          $.imap = R.copy(R.at(_items3, 1));
          $.inum = R.copy(R.at(_items3, 2));
          $.iname = R.copy(R.at(_items3, 3));
          $.ikind = R.copy(R.at(_items3, 4));
          $.ieff = R.copy(R.at(_items3, 5));
          $.ista = R.copy(R.at(_items3, 6));
          $.iskind = R.copy(R.at(_items3, 7));
          return _items3;
        })(R.copy(c.f.array_pad(c.f.explode(",", R.at($.itemlist, $.i)), 8, "")));
        $.iskind = R.copy(c.f.trim($.iskind));
        $.pls_label = R.copy((R.bool(R.eq($.imap, 99)) ? "⟪014713⟫" : (R.bool((R.lookup($.plsinfo, $.imap) != null)) ? R.at($.plsinfo, $.imap) : ("⟪010771⟫#" + R.str($.imap)))));
        R.modify(R.slot($, "itemhelpinfo"), ".", ("<tr><td class=\"b3\" height=20px><span>" + R.str($.pls_label) + "</span></td>\n"));
        R.modify(R.slot($, "itemhelpinfo"), ".", ("<td class=\"b3\"><span>" + R.str($.iname) + "</span></td>\n"));
        R.modify(R.slot($, "itemhelpinfo"), ".", "<td class=\"b3\"><span>");
        if (R.bool(R.eq(c.f.substr($.ikind, 0, 2), "GB"))) {
          if (R.bool(R.eq($.ikind, "GBr"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪004325⟫");
          } else if (R.bool(R.eq($.ikind, "GBi"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪004326⟫");
          } else if (R.bool(R.eq($.ikind, "GBh"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪004327⟫");
          } else if (R.bool(R.eq($.ikind, "GBe"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪004328⟫");
          } else {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪004329⟫");
          }
        } else if (R.bool(R.eq($.ikind, "GA"))) {
          R.modify(R.slot($, "itemhelpinfo"), ".", "⟪024777⟫");
        } else {
          $.matched_ikind = false;
          _loop4: for (($.k = R.copy(c.f.strlen($.ikind))); R.bool(((R.cmp($.k, 1) >= 0))); R.increment(R.slot($, "k"), -1, true)) {
            c.tick();
            if (R.bool((R.lookup($.iteminfo, c.f.substr($.ikind, 0, $.k)) != null))) {
              R.modify(R.slot($, "itemhelpinfo"), ".", R.at($.iteminfo, c.f.substr($.ikind, 0, $.k)));
              $.matched_ikind = true;
              break _loop4;
            }
          }
          if (R.bool(!R.bool($.matched_ikind))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", $.ikind);
          }
          if (R.bool(R.eq(c.f.substr($.ikind, 0, 2), "TO"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪024778⟫");
          } else if (R.bool(R.eq(c.f.substr($.ikind, 0, 2), "TN"))) {
            R.modify(R.slot($, "itemhelpinfo"), ".", "⟪024779⟫");
          } else if (R.bool((R.bool((R.lookup($.ikind, 0) != null)) && R.bool(R.eq(R.at($.ikind, 0), "P"))))) {
            if (R.bool(R.eq(R.at($.ikind, (R.num(c.f.strlen($.ikind)) - R.num(1))), "2"))) {
              R.modify(R.slot($, "itemhelpinfo"), ".", "⟪024780⟫");
            } else {
              R.modify(R.slot($, "itemhelpinfo"), ".", "⟪024781⟫");
            }
          }
        }
        R.modify(R.slot($, "itemhelpinfo"), ".", "</span></td>\n");
        R.modify(R.slot($, "itemhelpinfo"), ".", ("<td class=\"b3\"><span>" + R.str($.ieff) + "/" + R.str($.ista) + "</span></td>\n"));
        R.modify(R.slot($, "itemhelpinfo"), ".", "<td class=\"b3\"><span>");
        $.sk_parts = R.record();
        if (R.bool(!R.eq($.iskind, "", true))) {
          $.sk_chars = R.copy(c.f.preg_split("//u", $.iskind, (-R.num(1)), c.constant("PREG_SPLIT_NO_EMPTY")));
          const _loop5Source = $.sk_chars;
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.skc = R.copy(_loop5Source[_loop5Key]);
            if (R.bool((R.lookup($.itemspkinfo, $.skc) != null))) {
              R.child(R.slot($, "sk_parts")).value = R.copy(R.at($.itemspkinfo, $.skc));
            }
          }
        }
        R.modify(R.slot($, "itemhelpinfo"), ".", c.f.implode("+", $.sk_parts));
        R.modify(R.slot($, "itemhelpinfo"), ".", "</span></td>\n");
        R.modify(R.slot($, "itemhelpinfo"), ".", "<td class=\"b3\"><span>");
        if (R.bool(R.eq($.iarea, 99))) {
          R.modify(R.slot($, "itemhelpinfo"), ".", "⟪022781⟫");
        } else {
          R.modify(R.slot($, "itemhelpinfo"), ".", (R.str($.iarea) + "⟪010133⟫"));
        }
        R.modify(R.slot($, "itemhelpinfo"), ".", ("⟪011871⟫" + R.str($.inum) + "⟪007061⟫</span></td></tr>\n"));
      }
    }
    R.modify(R.slot($, "itemhelpinfo"), ".", "</table></div><br>\n");
    c.f.writeover($.writefile, $.itemhelpinfo);
  } else {
    $.itemhelpinfo = R.copy(c.f.file_get_contents($.writefile));
  }
  c.include(c.f.template("itemhelpmain"), $, false, false);
  return 1;
}
