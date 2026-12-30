// BUFFALO · winner.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "winner");
  c.include("./include/common.inc.php", $, false, true);
  if (R.bool(!R.bool(($.command != null)))) {
    $.command = "ref";
  }
  $.gnum = R.copy((R.bool(($.gnum != null)) ? R.int($.gnum) : 0));
  if (R.bool(R.eq($.command, "info"))) {
    $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.gtablepre) + "winners WHERE gid='" + R.str($.gnum) + "' LIMIT 1")));
    $.pdata = R.copy($.db.fetch_array($.result));
    R.child(R.slot($, "pdata"), "gdate").value = (R.str((R.str((R.str((R.str(c.f.floor(R.arithmetic(R.at($.pdata, "gtime"), "/", 3600))) + R.str(":"))) + R.str(c.f.floor(R.arithmetic(R.arithmetic(R.at($.pdata, "gtime"), "%", 3600), "/", 60))))) + R.str(":"))) + R.str(R.arithmetic(R.at($.pdata, "gtime"), "%", 60)));
    R.child(R.slot($, "pdata"), "gsdate").value = R.copy(c.f.date("m/d/Y H:i:s", R.at($.pdata, "gstime")));
    R.child(R.slot($, "pdata"), "gedate").value = R.copy(c.f.date("m/d/Y H:i:s", R.at($.pdata, "getime")));
    $.endingMetadata=$.pdata?.clbpara;
    R.extract($, $.pdata);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, false, false);
    c.f.init_playerdata();
    c.f.init_profile();
  } else if (R.bool(R.eq($.command, "news"))) {
    $.hnewsfile = (R.str(c.constant("GAME_ROOT")) + R.str(("./gamedata/bak/" + R.str($.gnum) + "_newsinfo.html")));
    if (R.bool(c.f.file_exists($.hnewsfile))) {
      $.hnewsinfo = R.copy(c.f.readover($.hnewsfile));
    }
  } else {
    $.max_gamenum = 0;
    $.result = R.copy($.db.query(("SELECT gid FROM " + R.str($.gtablepre) + "winners ORDER BY gid DESC LIMIT 1")));
    if (R.bool($.db.num_rows($.result))) {
      $.tmp_rst = R.copy($.db.fetch_array($.result));
      $.max_gamenum = R.copy(R.at($.tmp_rst, "gid"));
    }
    if (R.bool((R.bool(!R.bool(($.start != null))) || R.bool(!R.bool($.start))))) {
      $.start = 0;
    } else {
      $.start = R.int($.start);
      if (R.bool((R.cmp($.start, $.max_gamenum) > 0))) {
        $.start = R.copy($.max_gamenum);
      } else if (R.bool((R.cmp($.start, $.winlimit) < 0))) {
        $.start = R.copy($.winlimit);
      }
    }
    $.query_gid = R.copy((R.bool((R.cmp($.start, 0) > 0)) ? ("gid<='" + R.str($.start) + "'") : ""));
    $.query_gtype = "";
    $.query_wmode = "";
    $.show_wmode_arr = R.record();
    _loop1: for (($.i = 1); R.bool(((R.cmp($.i, 7) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
      c.tick();
      if (R.bool(!R.bool(!R.bool($[R.str((R.str("winner_show_wmode_") + R.str($.i)))])))) {
        R.child(R.slot($, "show_wmode_arr")).value = R.copy($.i);
      }
    }
    c.f.sort(R.slot($, "show_wmode_arr"));
    if (R.bool(!R.bool(!R.bool($.show_wmode_arr)))) {
      $.query_wmode = (R.str((R.str("wmode IN ('") + R.str(c.f.implode("','", $.show_wmode_arr)))) + R.str("')"));
    }
    $.query_winner = "";
    if (R.bool(!R.bool(!R.bool($.winner_show_winner)))) {
      $.query_winner = ("name='" + R.str($.winner_show_winner) + "'");
    }
    $.query_where = "";
    if (R.bool((R.bool((R.bool(!R.bool(!R.bool($.query_wmode))) || R.bool(!R.bool(!R.bool($.query_gtype))))) || R.bool(!R.bool(!R.bool($.query_winner)))))) {
      R.modify(R.slot($, "query_where"), ".", $.query_wmode);
      R.modify(R.slot($, "query_where"), ".", (R.str((R.bool((R.bool(!R.bool(!R.bool($.query_where))) && R.bool(!R.bool(!R.bool($.query_gtype))))) ? " AND " : "")) + R.str($.query_gtype)));
      R.modify(R.slot($, "query_where"), ".", (R.str((R.bool((R.bool(!R.bool(!R.bool($.query_where))) && R.bool(!R.bool(!R.bool($.query_winner))))) ? " AND " : "")) + R.str($.query_winner)));
      $.query_where = (R.str("WHERE ") + R.str($.query_where));
    }
    $.query_count = ("SELECT gid FROM " + R.str($.gtablepre) + "winners " + R.str($.query_where) + " ORDER BY gid DESC");
    $.result = R.copy($.db.query($.query_count));
    $.result_num = R.copy($.db.num_rows($.result));
    $.max_result_gamenum = R.copy(($.min_result_gamenum = 0));
    $.winfo = R.record();
    $.largest_mark = R.copy(($.larger_mark = R.copy(($.smaller_mark = R.copy(($.smallest_mark = 0))))));
    if (R.bool($.result_num)) {
      $.wgidarr = R.record();
      _loop2: while (R.bool(($.wgid = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "wgidarr")).value = R.copy(R.at($.wgid, "gid"));
      }
      c.f.rsort(R.slot($, "wgidarr"));
      $.max_result_gamenum = R.copy(R.at($.wgidarr, 0));
      $.min_result_gamenum = R.copy(R.at($.wgidarr, (R.num($.result_num) - R.num(1))));
      $.query_where = "";
      if (R.bool((R.bool((R.bool((R.bool(!R.bool(!R.bool($.query_gid))) || R.bool(!R.bool(!R.bool($.query_wmode))))) || R.bool(!R.bool(!R.bool($.query_gtype))))) || R.bool(!R.bool(!R.bool($.query_winner)))))) {
        R.modify(R.slot($, "query_where"), ".", $.query_gid);
        R.modify(R.slot($, "query_where"), ".", (R.str((R.bool((R.bool(!R.bool(!R.bool($.query_where))) && R.bool(!R.bool(!R.bool($.query_wmode))))) ? " AND " : "")) + R.str($.query_wmode)));
        R.modify(R.slot($, "query_where"), ".", (R.str((R.bool((R.bool(!R.bool(!R.bool($.query_where))) && R.bool(!R.bool(!R.bool($.query_gtype))))) ? " AND " : "")) + R.str($.query_gtype)));
        R.modify(R.slot($, "query_where"), ".", (R.str((R.bool((R.bool(!R.bool(!R.bool($.query_where))) && R.bool(!R.bool(!R.bool($.query_winner))))) ? " AND " : "")) + R.str($.query_winner)));
        $.query_where = (R.str("WHERE ") + R.str($.query_where));
      }
      $.query_limit = ("SELECT gid,name,nick,icon,gd,wep,wmode,teamID,teamMate,teamIcon,getime,motto,hdp,hdmg,hkp,hkill,clbpara FROM " + R.str($.gtablepre) + "winners " + R.str($.query_where) + " ORDER BY gid DESC LIMIT " + R.str($.winlimit));
      $.result = R.copy($.db.query($.query_limit));
      $.download_button = R.record();
      _loop3: while (R.bool(($.wdata = R.copy($.db.fetch_array($.result))))) {
        c.tick();
        R.child(R.slot($, "wdata"), "date").value = R.copy(c.f.date("Y-m-d", R.at($.wdata, "getime")));
        R.child(R.slot($, "wdata"), "time").value = R.copy(c.f.date("H:i:s", R.at($.wdata, "getime")));
        if (R.bool(!R.bool(!R.bool(R.lookup($.wdata, "teamMate"))))) {
          R.child(R.slot($, "wdata"), "teamID").value = (R.str((R.str("<span class=\"gold\">⟪024843⟫ - ") + R.str(R.at($.wdata, "teamID")))) + R.str("】</span>"));
          R.child(R.slot($, "wdata"), "iconImg").value = (R.str((R.str("t_") + R.str(R.at($.wdata, "teamIcon")))) + R.str(".gif"));
          R.child(R.slot($, "wdata"), "nickinfo").value = "<span class=\"gold\">⟪024844⟫</span>";
          R.child(R.slot($, "wdata"), "name").value = R.copy(c.f.explode("+", R.at($.wdata, "teamMate")));
        } else {
          R.child(R.slot($, "wdata"), "iconImg").value = R.copy((R.bool(R.eq(R.at($.wdata, "gd"), "f")) ? (R.str((R.str("f_") + R.str(R.at($.wdata, "icon")))) + R.str(".gif")) : (R.str((R.str("m_") + R.str(R.at($.wdata, "icon")))) + R.str(".gif"))));
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.wdata, "nick")))) && R.bool(!R.bool(c.f.is_numeric(R.at($.wdata, "nick"))))))) {
            R.child(R.slot($, "wdata"), "nickinfo").value = R.copy(c.f.titles_get_desc(R.at($.wdata, "nick"), 1));
          } else {
            R.child(R.slot($, "wdata"), "nickinfo").value = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.wdata, "nick")))) || R.bool(R.eq(R.at($.wdata, "nick"), "0", true)))) ? c.f.titles_get_desc(R.at($.wdata, "nick")) : ""));
          }
        }
        R.child(R.slot($, "winfo"), R.at($.wdata, "gid")).value = R.copy($.wdata);
        $.gid_num = R.int(R.at($.wdata, "gid"));
        $.filelist = R.copy(c.f.glob(("./records/" + R.str($.gid_num) + "/*/*.gz")));
        if (R.bool(c.f.is_array($.filelist))) {
          const _loop4Source = $.filelist;
          _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
            c.tick();
            $.file = R.copy(_loop4Source[_loop4Key]);
            if (R.bool(!R.bool(c.f.is_file($.file)))) {
              continue _loop4;
            }
            $.dirname = R.copy(c.f.basename(c.f.dirname($.file)));
            $.filename = R.copy(c.f.basename($.file));
            $.href = (R.str((R.str((R.str(("./records/" + R.str($.gid_num) + "/")) + R.str(c.f.rawurlencode($.dirname)))) + R.str("/"))) + R.str(c.f.rawurlencode($.filename)));
            $.href_html = R.copy(c.f.htmlspecialchars($.href, R.arithmetic(c.constant("ENT_QUOTES"), "|", c.constant("ENT_SUBSTITUTE")), "UTF-8"));
            $.dirname_html = R.copy(c.f.htmlspecialchars($.dirname, R.arithmetic(c.constant("ENT_QUOTES"), "|", c.constant("ENT_SUBSTITUTE")), "UTF-8"));
            if (R.bool(!R.bool(R.lookup($.download_buttons, R.at($.wdata, "gid"))))) {
              R.child(R.slot($, "download_buttons"), R.at($.wdata, "gid")).value = "";
            }
            R.modify(R.child(R.slot($, "download_buttons"), R.at($.wdata, "gid")), ".", ("<br><a href=\"" + R.str($.href_html) + "\" download=\"" + R.str($.dirname_html) + "\">⟪024845⟫ " + R.str($.dirname_html) + "</a>"));
          }
        }
      }
      $.winfo_keys = R.copy(c.f.array_keys($.winfo));
      c.f.rsort(R.slot($, "winfo_keys"));
      $.max_wdata_num = R.copy(R.at($.winfo_keys, 0));
      $.min_wdata_num = R.copy(R.at($.winfo_keys, (R.num(c.f.sizeof($.winfo_keys)) - R.num(1))));
      if (R.bool((R.cmp($.result_num, $.winlimit) > 0))) {
        if (R.bool((R.bool(!R.bool(($.start != null))) || R.bool(!R.bool($.start))))) {
          $.start = R.copy($.max_result_gamenum);
        }
        $.largest_mark = R.copy($.max_result_gamenum);
        $.smallest_mark = R.copy(c.f.max($.min_result_gamenum, $.winlimit));
        if (R.bool(c.f.in_array($.start, $.wgidarr))) {
          $.start_n = R.copy(c.f.array_search($.start, $.wgidarr));
        } else {
          $.tmp_wgidarr = R.copy($.wgidarr);
          R.child(R.slot($, "tmp_wgidarr")).value = R.copy($.start);
          c.f.rsort(R.slot($, "tmp_wgidarr"));
          $.start_n = R.copy(c.f.array_search($.start, $.tmp_wgidarr));
        }
        if (R.bool((R.cmp($.start, $.largest_mark) < 0))) {
          $.larger_n = R.copy(c.f.max(0, (R.num($.start_n) - R.num($.winlimit))));
          $.larger_mark = R.copy(R.at($.wgidarr, $.larger_n));
        }
        if (R.bool((R.cmp($.start, $.smallest_mark) > 0))) {
          $.smaller_n = R.copy(c.f.min((R.num($.result_num) - R.num(1)), R.add($.start_n, $.winlimit)));
          $.smaller_mark = R.copy(R.at($.wgidarr, $.smaller_n));
        }
      }
    }
  }
  c.include(c.f.template("winner"), $, false, false);
  return 1;
}
