// BUFFALO · gamedata/templates/1_vn_creation.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div id=\"notice\"></div>\n<div class=\"subtitle\">");
  c.emit($.vtitle);
  c.emit("</div>\n<center>\n");
  if (R.bool(!R.bool($.vpostmode))) {
    c.emit("<div class=\"ach_box\" style=\"min-height: min-content; width: max-content; max-width: 560px;\">\n<table>\n<tr>\n<td>\n<IMG width=140px src=\"");
    c.emit(R.at($.vcfg, "img"));
    c.emit("\" valign=\"middle\"/>\n</td>\n<td class=\"ach-cont\">\n<span class=\"evergreen\">");
    c.emit($.vnotice);
    c.emit("</span>\n</td>\n</tr>\n</table>\n</div>\n<div id=\"vnlogs\">\n<div id=\"vlog\">\n");
    if (R.bool(!R.eq($.vmessage, "", true))) {
      if (R.bool($.verror)) {
        c.emit("<span class=\"red\">⟪017409⟫\n");
        c.emit(c.f.vncreation_html($.vmessage));
        c.emit("</span><br>\n");
      } else {
        c.emit("<span class=\"yellow\">\n");
        c.emit(c.f.vncreation_html($.vmessage));
        c.emit("</span><br>\n");
      }
    }
    if (R.bool(!R.bool(R.at($.vcfg, "enabled")))) {
      c.emit("<span class=\"yellow\">⟪017410⟫</span><br>\n");
    }
    c.emit("</div>\n");
    if (R.bool(R.eq($.vkind, "npc", true))) {
      c.emit("⟪017411⟫ ");
      c.emit(R.at($.vcfg, "npc_count"));
      c.emit(" ⟪017413⟫<br>\n<span class=\"grey\">⟪017412⟫</span><br>\n");
      if (R.bool(R.at($.vcfg, "enabled"))) {
        c.emit("<a href=\"vn_create.php?kind=npc&amp;mode=post\"><input type=\"button\" value=\"⟪017414⟫\"></a>\n");
      }
    } else {
      c.emit("⟪017416⟫<br>\n<span class=\"grey\">⟪017415⟫</span><br>\n");
      if (R.bool(R.at($.vcfg, "enabled"))) {
        c.emit("<a href=\"vn_create.php?kind=item&amp;mode=post\"><input type=\"button\" value=\"⟪017417⟫\"></a>\n");
      }
    }
    c.emit("<br><br>\n");
    if (R.bool(!R.bool(!R.bool($.vlist)))) {
      c.emit("<table cellSpacing=3 cellPadding=2>\n");
      if (R.bool(R.eq($.vkind, "npc", true))) {
        c.emit("<tr>\n<td class=\"b1\" height=20px width=\"100px\">⟪011743⟫</td>\n<td class=\"b1\">⟪011744⟫</td>\n<td class=\"b1\" style=\"padding-left: 6px; padding-right: 6px;\">⟪017418⟫</td>\n<td class=\"b1\" width=\"90px\">⟪017419⟫</td>\n<td class=\"b1\" style=\"padding-left: 6px; padding-right: 6px;\">⟪017420⟫</td>\n<td class=\"b1\" style=\"padding-left: 6px; padding-right: 6px;\">⟪017421⟫</td>\n<td class=\"b1\" width=\"75px\">⟪017422⟫</td>\n<td class=\"b1\" width=\"55px\">⟪011561⟫</td>\n</tr>\n");
        if (R.bool(c.f.is_array($.vlist))) {
          const _loop1Source = $.vlist;
          _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
            c.tick();
            $.vrecord = R.copy(_loop1Source[_loop1Key]);
            $.vbtn_label = R.copy((R.bool(R.eq(R.at($.vrecord, "uid"), R.at($.udata, "uid"))) ? "⟪011561⟫" : "⟪011616⟫"));
            c.emit("<tr>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "creator_html"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "status_html"));
            c.emit("</td>\n<td class=\"b3\"><span class=\"b\">");
            c.emit(R.at($.vrecord, "npc_name_html"));
            c.emit("</span></td>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "level_desc"));
            c.emit("</td>\n<td class=\"b3\" style=\"max-width:280px\">");
            c.emit(R.at($.vrecord, "equip_desc"));
            c.emit("</td>\n<td class=\"b3\" style=\"max-width:240px\">");
            c.emit(R.at($.vrecord, "bag_desc"));
            c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
            c.emit(R.at($.vrecord, "spent"));
            c.emit("</span></td>\n<td class=\"b3\">\n<a href=\"vn_create.php?kind=npc&amp;id=");
            c.emit(R.at($.vrecord, "id"));
            c.emit("\"><input type=\"button\" value=\"");
            c.emit($.vbtn_label);
            c.emit("\"></a>\n</td>\n</tr>\n");
          }
        }
      } else {
        c.emit("<tr>\n<td class=\"b1\" height=20px width=\"100px\">⟪011743⟫</td>\n<td class=\"b1\">⟪011744⟫</td>\n<td class=\"b1\" style=\"padding-left: 6px; padding-right: 6px;\">⟪017423⟫</td>\n<td class=\"b1\" style=\"padding-left: 6px; padding-right: 6px;\">⟪011751⟫</td>\n<td class=\"b1\" width=\"70px\">⟪017424⟫</td>\n<td class=\"b1\" width=\"100px\">⟪017425⟫</td>\n<td class=\"b1\" width=\"75px\">⟪017422⟫</td>\n<td class=\"b1\" width=\"55px\">⟪011561⟫</td>\n</tr>\n");
        if (R.bool(c.f.is_array($.vlist))) {
          const _loop2Source = $.vlist;
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.vrecord = R.copy(_loop2Source[_loop2Key]);
            $.vbtn_label = R.copy((R.bool(R.eq(R.at($.vrecord, "uid"), R.at($.udata, "uid"))) ? "⟪011561⟫" : "⟪011616⟫"));
            c.emit("<tr>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "creator_html"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "status_html"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "itm_desc"));
            c.emit("</td>\n<td class=\"b3\" style=\"max-width:260px\">");
            c.emit(R.at($.vrecord, "result_desc"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at(R.at($.vrecord, "data"), "count"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vrecord, "place_desc"));
            c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
            c.emit(R.at($.vrecord, "spent"));
            c.emit("</span></td>\n<td class=\"b3\">\n<a href=\"vn_create.php?kind=item&amp;id=");
            c.emit(R.at($.vrecord, "id"));
            c.emit("\"><input type=\"button\" value=\"");
            c.emit($.vbtn_label);
            c.emit("\"></a>\n</td>\n</tr>\n");
          }
        }
      }
      c.emit("</table>\n");
      if (R.bool((R.bool((R.cmp($.vpage, 0) > 0)) || R.bool($.vnext)))) {
        c.emit("<br>\n");
        if (R.bool((R.cmp($.vpage, 0) > 0))) {
          c.emit("<a href=\"vn_create.php?kind=");
          c.emit($.vkind);
          c.emit("&amp;page=");
          c.emit($.vprevpage);
          c.emit("\"><input type=\"button\" value=\"⟪011612⟫\"></a>\n");
        }
        if (R.bool($.vnext)) {
          c.emit("<a href=\"vn_create.php?kind=");
          c.emit($.vkind);
          c.emit("&amp;page=");
          c.emit($.vnextpage);
          c.emit("\"><input type=\"button\" value=\"⟪011615⟫\"></a>\n");
        }
      }
    } else {
      c.emit("<br>⟪017426⟫\n");
      if (R.bool(R.eq($.vkind, "npc", true))) {
        c.emit("⟪003336⟫\n");
      } else {
        c.emit("⟪013177⟫\n");
      }
      c.emit("⟪025704⟫<br>\n");
    }
    c.emit("</div>\n");
  } else {
    c.emit("<span class=\"grey\"><div id=\"vmixtips\">");
    c.emit($.vtop_tips);
    c.emit("</div></span>\n<span class=\"yellow\"><div id=\"vmixc2\">⟪017427⟫");
    c.emit(R.at($.udata, "credits2"));
    if (R.bool($.vcanedit)) {
      c.emit("　|　⟪017428⟫<span id=\"vquote_live\">");
      c.emit($.vinitial_quote);
      c.emit("</span> ⟪008732⟫\n");
    }
    if (R.bool($.vrow)) {
      c.emit("　|　⟪017429⟫");
      c.emit(R.at($.vrow, "spent"));
      c.emit(" ⟪008732⟫\n");
    }
    c.emit("</div></span>\n");
    if (R.bool(!R.bool(R.at($.vcfg, "enabled")))) {
      c.emit("<span class=\"yellow\">⟪017410⟫</span><br>\n");
    }
    c.emit("<details style=\"margin: 4px 0 8px;\">\n<summary style=\"cursor:pointer;\" class=\"evergreen\">⟪017430⟫\n");
    if (R.bool(R.eq($.vkind, "npc", true))) {
      c.emit("⟪017431⟫\n");
    }
    c.emit("</summary>\n<span class=\"grey\">\n⟪017432⟫ ");
    c.emit(R.at($.vcfg, "item_base"));
    c.emit(" ⟪017433⟫ ");
    c.emit(R.at($.vcfg, "bag_base"));
    c.emit(" ⟪017434⟫ 1 ⟪017435⟫ ");
    c.emit(R.at($.vcfg, "effect_cost"));
    c.emit(" ⟪017436⟫ 1 ⟪017435⟫ ");
    c.emit(R.at($.vcfg, "durability_cost"));
    c.emit(" ⟪017437⟫ ");
    c.emit(R.at($.vcfg, "attribute_cost"));
    c.emit(" ⟪017438⟫<br>\n⟪017439⟫ 0 ⟪017440⟫∞⟪017441⟫ 65535 ⟪017442⟫ ");
    c.emit(R.at($.vcfg, "infinite_cost"));
    c.emit(" ⟪017443⟫<br>\n");
    if (R.bool(R.eq($.vkind, "npc", true))) {
      c.emit("⟪017444⟫ × ");
      c.emit(R.at($.vcfg, "reroll_cost"));
      c.emit("⟪017445⟫\n");
    }
    c.emit("⟪017446⟫\n</span>\n");
    if (R.bool(R.eq($.vkind, "npc", true))) {
      c.emit("<table cellSpacing=3 cellPadding=2 style=\"margin-top:4px;\">\n<tr>\n<td class=\"b1\">⟪017419⟫</td>\n<td class=\"b1\">⟪017447⟫</td>\n<td class=\"b1\">⟪007681⟫</td>\n<td class=\"b1\">⟪001280⟫ / ⟪001913⟫</td>\n<td class=\"b1\">⟪001285⟫ / ⟪011614⟫</td>\n<td class=\"b1\">⟪017448⟫</td>\n</tr>\n");
      if (R.bool(c.f.is_array(R.at($.vcfg, "npc_levels")))) {
        const _loop3Source = R.at($.vcfg, "npc_levels");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.vl = _loop3Key;
          $.vs = R.copy(_loop3Source[_loop3Key]);
          c.emit("<tr>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "name"));
          c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
          c.emit(R.at($.vs, "cost"));
          c.emit("</span></td>\n<td class=\"b3\">Lv.");
          c.emit(R.at($.vs, "lvl"));
          c.emit("</td>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "mhp"));
          c.emit(" / ");
          c.emit(R.at($.vs, "msp"));
          c.emit("</td>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "att"));
          c.emit(" / ");
          c.emit(R.at($.vs, "skill"));
          c.emit("</td>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "money"));
          c.emit("</td>\n</tr>\n");
        }
      }
      c.emit("</table>\n<table cellSpacing=3 cellPadding=2 style=\"margin-top:4px;\">\n<tr>\n<td class=\"b1\">⟪017449⟫</td>\n<td class=\"b1\">⟪017450⟫</td>\n<td class=\"b1\">⟪017451⟫ / ⟪007659⟫</td>\n<td class=\"b1\">⟪017452⟫ / ⟪017453⟫</td>\n<td class=\"b1\">⟪017454⟫</td>\n</tr>\n");
      if (R.bool(c.f.is_array(R.at($.vcfg, "equip_levels")))) {
        const _loop4Source = R.at($.vcfg, "equip_levels");
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.vl = _loop4Key;
          $.vs = R.copy(_loop4Source[_loop4Key]);
          $.vrcost = R.copy((R.bool((R.cmp($.vl, 1) > 0)) ? (R.str((R.num($.vl) * R.num(R.at($.vcfg, "reroll_cost")))) + R.str(" ⟪008732⟫")) : "-"));
          c.emit("<tr>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "name"));
          c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
          c.emit(R.at($.vs, "cost"));
          c.emit("</span></td>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "e"));
          c.emit(" / ");
          c.emit(R.at($.vs, "s"));
          c.emit("</td>\n<td class=\"b3\">");
          c.emit(R.at($.vs, "basic"));
          c.emit(" / ");
          c.emit(R.at($.vs, "rare"));
          c.emit("</td>\n<td class=\"b3\">");
          c.emit($.vrcost);
          c.emit("</td>\n</tr>\n");
        }
      }
      c.emit("</table>\n");
    }
    c.emit("</details>\n<div id=\"vmixlog\">\n");
    if (R.bool(!R.eq($.vmessage, "", true))) {
      if (R.bool($.verror)) {
        c.emit("<span class=\"red\">⟪017409⟫\n");
        c.emit(c.f.vncreation_html($.vmessage));
        c.emit("</span><br>\n");
      } else {
        c.emit("<span class=\"yellow\">\n");
        c.emit(c.f.vncreation_html($.vmessage));
        c.emit("</span><br>\n");
      }
    }
    if (R.bool(!R.eq($.vquote, null, true))) {
      c.emit("<span class=\"yellow\">⟪017455⟫ ");
      c.emit($.vquote);
      c.emit(" ⟪017386⟫\n");
      if (R.bool(R.eq($.vkind, "npc", true))) {
        c.emit("⟪017456⟫\n");
      }
      c.emit("</span><br>\n");
    }
    c.emit("</div>\n");
    if (R.bool($.vrow)) {
      c.emit("<table cellSpacing=3 cellPadding=2 style=\"margin-top:4px;\">\n");
      if (R.bool(R.eq($.vkind, "npc", true))) {
        c.emit("<tr>\n<td class=\"b1\" width=\"90px\">⟪011743⟫</td>\n<td class=\"b1\" width=\"80px\">⟪011744⟫</td>\n<td class=\"b1\">⟪017418⟫</td>\n<td class=\"b1\">⟪017419⟫</td>\n<td class=\"b1\">⟪017457⟫</td>\n<td class=\"b1\" width=\"80px\">⟪017422⟫</td>\n<td class=\"b1\">⟪017458⟫</td>\n</tr>\n<tr>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "creator_html"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "status_html"));
        c.emit("</td>\n<td class=\"b3\"><span class=\"b\">");
        c.emit(R.at($.vrow, "npc_name_html"));
        c.emit("</span></td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "level_desc"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "level_detail"));
        c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
        c.emit(R.at($.vrow, "spent"));
        c.emit("</span></td>\n<td class=\"b3\">\n");
        if (R.bool(!R.eq(R.at($.vrow, "note_html"), "", true))) {
          c.emit("<span class=\"yellow\">");
          c.emit(R.at($.vrow, "note_html"));
          c.emit("</span>\n");
        } else {
          c.emit("<span class=\"grey\">-</span>\n");
        }
        c.emit("</td>\n</tr>\n");
      } else {
        c.emit("<tr>\n<td class=\"b1\" width=\"90px\">⟪011743⟫</td>\n<td class=\"b1\" width=\"80px\">⟪011744⟫</td>\n<td class=\"b1\">⟪017423⟫</td>\n<td class=\"b1\">⟪011751⟫</td>\n<td class=\"b1\" width=\"70px\">⟪017424⟫</td>\n<td class=\"b1\" width=\"100px\">⟪017425⟫</td>\n<td class=\"b1\" width=\"80px\">⟪017422⟫</td>\n<td class=\"b1\">⟪017458⟫</td>\n</tr>\n<tr>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "creator_html"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "status_html"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "itm_desc"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "result_desc"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at(R.at($.vrow, "data"), "count"));
        c.emit("</td>\n<td class=\"b3\">");
        c.emit(R.at($.vrow, "place_desc"));
        c.emit("</td>\n<td class=\"b3\"><span class=\"yellow\">");
        c.emit(R.at($.vrow, "spent"));
        c.emit("</span></td>\n<td class=\"b3\">\n");
        if (R.bool(!R.eq(R.at($.vrow, "note_html"), "", true))) {
          c.emit("<span class=\"yellow\">");
          c.emit(R.at($.vrow, "note_html"));
          c.emit("</span>\n");
        } else {
          c.emit("<span class=\"grey\">-</span>\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      c.emit("</table>\n");
      if (R.bool((R.bool(R.eq($.vkind, "npc", true)) && R.bool((R.bool(!R.bool(!R.bool(R.lookup($.vrow, "equip_rows")))) || R.bool(!R.bool(!R.bool(R.lookup($.vrow, "bag_rows"))))))))) {
        c.emit("<table cellSpacing=3 cellPadding=2 style=\"margin-top:4px;\">\n<tr>\n<td class=\"b1\" width=\"110px\">⟪017459⟫ / ⟪017460⟫</td>\n<td class=\"b1\" style=\"min-width:130px\">⟪011680⟫</td>\n<td class=\"b1\" style=\"min-width:240px\">⟪017461⟫ / ⟪007408⟫ / ⟪007659⟫ / ⟪017462⟫</td>\n");
        if (R.bool((R.bool($.vcanedit) && R.bool(!R.bool(!R.bool($.vrerolls)))))) {
          c.emit("<td class=\"b1\" width=\"160px\">⟪017463⟫</td>\n");
        }
        c.emit("</tr>\n");
        if (R.bool(c.f.is_array(R.at($.vrow, "equip_rows")))) {
          const _loop5Source = R.at($.vrow, "equip_rows");
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.vslot = _loop5Key;
            $.veq = R.copy(_loop5Source[_loop5Key]);
            c.emit("<tr>\n<td class=\"b3\">");
            c.emit(R.at($.veq, "slot_label"));
            c.emit("（<span class=\"");
            c.emit(R.at($.veq, "tier_cls"));
            c.emit("\">");
            c.emit(R.at($.veq, "tier_name"));
            c.emit("</span>）</td>\n<td class=\"b3\">");
            c.emit(R.at($.veq, "name_desc"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.veq, "result_desc"));
            c.emit("</td>\n");
            if (R.bool((R.bool($.vcanedit) && R.bool(!R.bool(!R.bool($.vrerolls)))))) {
              c.emit("<td class=\"b3\">\n");
              if (R.bool((R.lookup($.vrerolls, $.vslot) != null))) {
                c.emit("<form method=\"post\" action=\"vn_create.php?kind=npc&amp;id=");
                c.emit($.vid);
                c.emit("\" style=\"margin:0\">\n<input type=\"hidden\" name=\"action\" value=\"reroll\">\n<input type=\"hidden\" name=\"slot\" value=\"");
                c.emit($.vslot);
                c.emit("\">\n<input type=\"hidden\" name=\"token\" value=\"");
                c.emit(R.at(R.at($.vrerolls, $.vslot), "token"));
                c.emit("\">\n<button type=\"submit\">⟪017464⟫");
                c.emit(R.at(R.at($.vrerolls, $.vslot), "label"));
                c.emit("（");
                c.emit(R.at(R.at($.vrerolls, $.vslot), "cost"));
                c.emit("⟪017372⟫</button>\n</form>\n");
              } else {
                c.emit("<span class=\"grey\">⟪017465⟫</span>\n");
              }
              c.emit("</td>\n");
            }
            c.emit("</tr>\n");
          }
        }
        if (R.bool(c.f.is_array(R.at($.vrow, "bag_rows")))) {
          const _loop6Source = R.at($.vrow, "bag_rows");
          _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
            c.tick();
            $.vslot = _loop6Key;
            $.vbag = R.copy(_loop6Source[_loop6Key]);
            c.emit("<tr>\n<td class=\"b3\">⟪004398⟫ ");
            c.emit($.vslot);
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vbag, "name_desc"));
            c.emit("</td>\n<td class=\"b3\">");
            c.emit(R.at($.vbag, "result_desc"));
            c.emit("</td>\n");
            if (R.bool((R.bool($.vcanedit) && R.bool(!R.bool(!R.bool($.vrerolls)))))) {
              c.emit("<td class=\"b3\"><span class=\"grey\">-</span></td>\n");
            }
            c.emit("</tr>\n");
          }
        }
        c.emit("</table>\n");
      }
      c.emit("<br>\n");
    }
    if (R.bool($.vcanedit)) {
      c.emit("<form method=\"post\" name=\"vn_creation_form\" action=\"vn_create.php?kind=");
      c.emit($.vkind);
      c.emit("&amp;id=");
      c.emit($.vid);
      c.emit("\">\n<input type=\"hidden\" name=\"token\" value=\"");
      c.emit($.vformtoken);
      c.emit("\">\n");
      if (R.bool(R.eq($.vkind, "npc", true))) {
        $.vnpcname = R.copy(c.f.vncreation_html(R.at($.vform, "name")));
        $.vcur_lvl = R.copy((R.lookup(R.lookup($.vcfg, "npc_levels", true), R.at($.vform, "level"), true) ?? c.f.reset(R.at($.vcfg, "npc_levels"))));
        c.emit("<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px><span>⟪017418⟫</span></td>\n<td class=\"b1\"><span>⟪017419⟫</span></td>\n<td class=\"b1\" width=\"60px\"><span>⟪007681⟫</span></td>\n<td class=\"b1\" width=\"110px\"><span>⟪001280⟫ / ⟪001913⟫</span></td>\n<td class=\"b1\" width=\"110px\"><span>⟪001285⟫ / ⟪011614⟫</span></td>\n<td class=\"b1\" width=\"80px\"><span>⟪017448⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\">\n<input type=\"text\" name=\"data[name]\" maxlength=\"40\" required placeholder=\"⟪017466⟫\" value=\"");
        c.emit($.vnpcname);
        c.emit("\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</td>\n<td class=\"b3\">\n<select name=\"data[level]\" id=\"vn_npc_level\" onchange=\"vnUpdateNpcLevel();vnUpdateQuote();\">\n");
        if (R.bool(c.f.is_array(R.at($.vcfg, "npc_levels")))) {
          const _loop7Source = R.at($.vcfg, "npc_levels");
          _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
            c.tick();
            $.vl = _loop7Key;
            $.vs = R.copy(_loop7Source[_loop7Key]);
            c.emit("<option value=\"");
            c.emit($.vl);
            c.emit("\" \n");
            if (R.bool(R.eq(R.at($.vform, "level"), $.vl))) {
              c.emit("selected\n");
            }
            c.emit(">");
            c.emit(R.at($.vs, "name"));
            c.emit("（");
            c.emit(R.at($.vs, "cost"));
            c.emit(" ⟪017372⟫</option>\n");
          }
        }
        c.emit("</select>\n</td>\n<td class=\"b3\"><span id=\"vn_lvl_lv\">Lv.");
        c.emit(R.at($.vcur_lvl, "lvl"));
        c.emit("</span></td>\n<td class=\"b3\"><span id=\"vn_lvl_hp\">");
        c.emit(R.at($.vcur_lvl, "mhp"));
        c.emit(" / ");
        c.emit(R.at($.vcur_lvl, "msp"));
        c.emit("</span></td>\n<td class=\"b3\"><span id=\"vn_lvl_att\">");
        c.emit(R.at($.vcur_lvl, "att"));
        c.emit(" / ");
        c.emit(R.at($.vcur_lvl, "skill"));
        c.emit("</span></td>\n<td class=\"b3\"><span id=\"vn_lvl_money\">");
        c.emit(R.at($.vcur_lvl, "money"));
        c.emit("</span></td>\n</tr>\n</table>\n<br>\n<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px width=\"75px\"><span>⟪017467⟫</span></td>\n<td class=\"b1\"><span>⟪017449⟫</span></td>\n<td class=\"b1\"><span>⟪016554⟫</span></td>\n<td class=\"b1\"><span>⟪017468⟫</span></td>\n<td class=\"b1\" style=\"min-width:200px\"><span>⟪017469⟫ / ⟪007659⟫ / ⟪017470⟫</span></td>\n</tr>\n");
        if (R.bool(c.f.is_array(R.at($.vcfg, "equip_slots")))) {
          const _loop8Source = R.at($.vcfg, "equip_slots");
          _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
            c.tick();
            $.vslot = _loop8Key;
            $.vlabel = R.copy(_loop8Source[_loop8Key]);
            $.vpart = R.copy(R.at(R.at($.vform, "equip"), $.vslot));
            $.vpart_name = R.copy(c.f.vncreation_html(R.at($.vpart, "name")));
            $.veq_tier = R.int(R.at($.vpart, "tier"));
            $.veq_lv = R.copy((R.bool($.veq_tier) ? (R.lookup(R.lookup($.vcfg, "equip_levels", true), $.veq_tier, true) ?? null) : null));
            c.emit("<tr>\n<td class=\"b3\">");
            c.emit($.vlabel);
            c.emit("</td>\n<td class=\"b3\">\n<select name=\"data[equip][");
            c.emit($.vslot);
            c.emit("][tier]\" id=\"vn_eq_tier_");
            c.emit($.vslot);
            c.emit("\" aria-label=\"");
            c.emit($.vlabel);
            c.emit("⟪007681⟫\" onchange=\"vnUpdateEquipRow('");
            c.emit($.vslot);
            c.emit("');vnUpdateQuote();\">\n<option value=\"0\">⟪017471⟫</option>\n");
            if (R.bool(c.f.is_array(R.at($.vcfg, "equip_levels")))) {
              const _loop9Source = R.at($.vcfg, "equip_levels");
              _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
                c.tick();
                $.vl = _loop9Key;
                $.vs = R.copy(_loop9Source[_loop9Key]);
                c.emit("<option value=\"");
                c.emit($.vl);
                c.emit("\" \n");
                if (R.bool(R.eq(R.at($.vpart, "tier"), $.vl))) {
                  c.emit("selected\n");
                }
                c.emit(">");
                c.emit(R.at($.vs, "name"));
                c.emit("（");
                c.emit(R.at($.vs, "cost"));
                c.emit(" ⟪017372⟫</option>\n");
              }
            }
            c.emit("</select>\n</td>\n<td class=\"b3\">\n<select name=\"data[equip][");
            c.emit($.vslot);
            c.emit("][k]\" id=\"vn_eq_k_");
            c.emit($.vslot);
            c.emit("\" aria-label=\"");
            c.emit($.vlabel);
            c.emit("⟪013938⟫\" onchange=\"vnUpdateQuote();\">\n");
            if (R.bool(c.f.is_array(R.at(R.at($.vcfg, "equip_kinds"), $.vslot)))) {
              const _loop10Source = R.at(R.at($.vcfg, "equip_kinds"), $.vslot);
              _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
                c.tick();
                $.vk = R.copy(_loop10Source[_loop10Key]);
                c.emit("<option value=\"");
                c.emit($.vk);
                c.emit("\" \n");
                if (R.bool(R.eq(R.at($.vpart, "k"), $.vk, true))) {
                  c.emit("selected\n");
                }
                c.emit(">");
                c.emit(R.at(R.at($.vcfg, "kinds"), $.vk));
                c.emit("</option>\n");
              }
            }
            c.emit("</select>\n</td>\n<td class=\"b3\">\n<input type=\"text\" name=\"data[equip][");
            c.emit($.vslot);
            c.emit("][name]\" id=\"vn_eq_name_");
            c.emit($.vslot);
            c.emit("\" list=\"vsnamelist\" maxlength=\"30\" value=\"");
            c.emit($.vpart_name);
            c.emit("\" \n");
            if (R.bool((R.cmp($.veq_tier, 0) > 0))) {
              c.emit("required placeholder=\"⟪017472⟫");
              c.emit($.vlabel);
              c.emit("⟪011680⟫\"\n");
            } else {
              c.emit("placeholder=\"⟪017473⟫\"\n");
            }
            c.emit(" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</td>\n<td class=\"b3\" id=\"vn_eq_info_");
            c.emit($.vslot);
            c.emit("\">\n");
            if (R.bool($.veq_lv)) {
              c.emit("⟪007408⟫ ");
              c.emit(R.at($.veq_lv, "e"));
              c.emit(" / ⟪007659⟫ ");
              c.emit(R.at($.veq_lv, "s"));
              c.emit(" / ⟪017474⟫ ");
              c.emit(R.at($.veq_lv, "basic"));
              c.emit(" + ⟪017475⟫ ");
              c.emit(R.at($.veq_lv, "rare"));
            } else {
              c.emit("<span class=\"grey\">⟪017476⟫</span>\n");
            }
            c.emit("</td>\n</tr>\n");
          }
        }
        c.emit("</table>\n<br>\n<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px width=\"75px\"><span>⟪017477⟫</span></td>\n<td class=\"b1\"><span>⟪017478⟫</span></td>\n<td class=\"b1\"><span>⟪014118⟫</span></td>\n<td class=\"b1\"><span>⟪017479⟫</span></td>\n<td class=\"b1\"><span>⟪017480⟫</span></td>\n<td class=\"b1\"><span>⟪017481⟫ ");
        c.emit(R.at($.vcfg, "max_sk"));
        c.emit(" ⟪011845⟫</span></td>\n<td class=\"b1\"><span>⟪017482⟫</span></td>\n</tr>\n");
        if (R.bool(c.f.is_array(R.at($.vform, "bag")))) {
          const _loop11Source = R.at($.vform, "bag");
          _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
            c.tick();
            $.vslot = _loop11Key;
            $.vitem = R.copy(_loop11Source[_loop11Key]);
            c.emit("<tr>\n<td class=\"b3\">⟪004398⟫ ");
            c.emit($.vslot);
            c.emit("</td>\n");
            $.vprefix = (R.str((R.str("data[bag][") + R.str($.vslot))) + R.str("]"));
            $.vsk_id = (R.str("bag_") + R.str($.vslot));
            $.vitem_req = 0;
            c.include(c.f.template("vn_creation_item"), $, false, false);
            c.emit("</tr>\n");
          }
        }
        c.emit("</table>\n");
      } else {
        $.vitem = R.copy($.vform);
        $.vprefix = "data";
        $.vsk_id = "main";
        $.vitem_req = 1;
        $.vcount = R.copy(c.f.vncreation_html(R.at($.vform, "count")));
        c.emit("<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px><span>⟪017483⟫</span></td>\n<td class=\"b1\"><span>⟪014118⟫</span></td>\n<td class=\"b1\"><span>⟪017479⟫</span></td>\n<td class=\"b1\"><span>⟪017480⟫</span></td>\n<td class=\"b1\"><span>⟪017481⟫ ");
        c.emit(R.at($.vcfg, "max_sk"));
        c.emit(" ⟪011845⟫</span></td>\n<td class=\"b1\"><span>⟪017482⟫</span></td>\n</tr>\n<tr>\n");
        c.include(c.f.template("vn_creation_item"), $, false, false);
        c.emit("</tr>\n</table>\n<br>\n<table cellSpacing=3 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px width=\"25px\"></td>\n<td class=\"b1\"><span>⟪017484⟫1～");
        c.emit(R.at($.vcfg, "max_count"));
        c.emit("）</span></td>\n<td class=\"b1\"><span>⟪017425⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\">↪</td>\n<td class=\"b3\">\n<input type=\"number\" name=\"data[count]\" id=\"vn_item_count\" style=\"width:70px\" min=\"1\" max=\"");
        c.emit(R.at($.vcfg, "max_count"));
        c.emit("\" required value=\"");
        c.emit($.vcount);
        c.emit("\" oninput=\"if(value>");
        c.emit(R.at($.vcfg, "max_count"));
        c.emit(")value=");
        c.emit(R.at($.vcfg, "max_count"));
        c.emit(";if(value<1&&value!=='')value=1;vnUpdateQuote();\" onkeydown=\"if(event.keyCode==13){event.preventDefault();}\">\n</td>\n<td class=\"b3\">\n<select name=\"data[place]\">\n<option value=\"-1\">⟪014713⟫</option>\n");
        if (R.bool(c.f.is_array(R.at($.vcfg, "places")))) {
          const _loop12Source = R.at($.vcfg, "places");
          _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
            c.tick();
            $.vp = _loop12Key;
            $.vlabel = R.copy(_loop12Source[_loop12Key]);
            c.emit("<option value=\"");
            c.emit($.vp);
            c.emit("\" \n");
            if (R.bool(R.eq(R.at($.vform, "place"), $.vp))) {
              c.emit("selected\n");
            }
            c.emit(">");
            c.emit($.vlabel);
            c.emit("</option>\n");
          }
        }
        c.emit("</select>\n</td>\n</tr>\n</table>\n");
      }
      if (R.bool(!R.bool(!R.bool($.temp_item_namelist)))) {
        c.emit("<datalist id=\"vsnamelist\">\n");
        if (R.bool(c.f.is_array($.temp_item_namelist))) {
          const _loop13Source = $.temp_item_namelist;
          _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
            c.tick();
            $.vin = R.copy(_loop13Source[_loop13Key]);
            c.emit("<option value=\"");
            c.emit($.vin);
            c.emit("\">\n");
          }
        }
        c.emit("</datalist>\n");
      }
      c.emit("<br>\n<button type=\"submit\" name=\"action\" value=\"quote\">⟪017485⟫</button>\n<button type=\"submit\" name=\"action\" value=\"save\">⟪017486⟫</button>\n<a href=\"vn_create.php?kind=");
      c.emit($.vkind);
      c.emit("\"><input type=\"button\" value=\"⟪000046⟫\"></a>\n<br>\n</form>\n<script>\nvar vnCfg = ");
      c.emit($.vjs_cfg);
      c.emit(";\nfunction vnGetSkCount(skId) {\nvar box = document.getElementById('vrsk_inputs_' + skId);\nreturn box ? box.querySelectorAll('input[type=\"hidden\"]').length : 0;\n}\nfunction vnChangeSk(skId, prefix, dir) {\nvar box = document.getElementById('vrsk_inputs_' + skId);\nvar disp = document.getElementById('tmpsk_' + skId);\nvar sel = document.getElementById('evrsk_' + skId);\nif (!box || !disp || !sel) return;\nvar inputs = box.querySelectorAll('input[type=\"hidden\"]');\nif (dir > 0) {\nif (inputs.length >= vnCfg.max_sk) {\nwindow.alert('⟪017487⟫' + vnCfg.max_sk + '⟪017488⟫');\nreturn;\n}\nvar opt = sel.options[sel.selectedIndex];\nif (!opt) return;\nfor (var i = 0; i < inputs.length; i++) {\nif (inputs[i].value === opt.value) {\nwindow.alert('⟪017489⟫');\nreturn;\n}\n}\nvar inp = document.createElement('input');\ninp.type = 'hidden';\ninp.name = prefix + '[sk][]';\ninp.value = opt.value;\ninp.setAttribute('data-label', opt.text);\nbox.appendChild(inp);\n} else if (inputs.length > 0) {\nbox.removeChild(inputs[inputs.length - 1]);\n}\nvar updated = box.querySelectorAll('input[type=\"hidden\"]');\nif (updated.length === 0) {\ndisp.innerHTML = '<span class=\"grey\">-</span>';\n} else {\nvar labels = [];\nfor (var j = 0; j < updated.length; j++) {\nlabels.push(updated[j].getAttribute('data-label') || updated[j].value);\n}\ndisp.textContent = labels.join('+');\n}\nvnUpdateQuote();\n}\nfunction vnUpdateNpcLevel() {\nvar sel = document.getElementById('vn_npc_level');\nif (!sel || !vnCfg.npc_levels) return;\nvar lv = vnCfg.npc_levels[sel.value];\nif (!lv) return;\ndocument.getElementById('vn_lvl_lv').textContent = 'Lv.' + lv.lvl;\ndocument.getElementById('vn_lvl_hp').textContent = lv.mhp + ' / ' + lv.msp;\ndocument.getElementById('vn_lvl_att').textContent = lv.att + ' / ' + lv.skill;\ndocument.getElementById('vn_lvl_money').textContent = lv.money;\n}\nfunction vnUpdateEquipRow(slot) {\nvar tierSel = document.getElementById('vn_eq_tier_' + slot);\nvar nameInp = document.getElementById('vn_eq_name_' + slot);\nvar infoTd = document.getElementById('vn_eq_info_' + slot);\nif (!tierSel || !infoTd) return;\nvar tier = parseInt(tierSel.value, 10) || 0;\nif (tier > 0 && vnCfg.equip_levels && vnCfg.equip_levels[tier]) {\nvar elv = vnCfg.equip_levels[tier];\ninfoTd.textContent = '⟪007408⟫ ' + elv.e + ' / ⟪007659⟫ ' + elv.s + ' / ⟪017474⟫ ' + elv.basic + ' + ⟪017475⟫ ' + elv.rare;\nif (nameInp) {\nnameInp.required = true;\nnameInp.placeholder = '⟪017490⟫';\n}\n} else {\ninfoTd.innerHTML = '<span class=\"grey\">⟪017476⟫</span>';\nif (nameInp) {\nnameInp.required = false;\nnameInp.placeholder = '⟪017473⟫';\n}\n}\n}\nfunction vnDurCost(s) {\nreturn s > 0 ? (s - 1) * vnCfg.durability_cost : 65535 * vnCfg.durability_cost + vnCfg.infinite_cost;\n}\nfunction vnItemCost(e, s, skCount, base) {\nreturn base + Math.max(0, e - 1) * vnCfg.effect_cost + vnDurCost(s) + skCount * vnCfg.attribute_cost;\n}\nfunction vnItemUpgradeCost(e, s, skCount, oldItem) {\nvar oldSk = (oldItem && oldItem.sk) ? oldItem.sk.length : 0;\nvar oldE = oldItem ? parseInt(oldItem.e, 10) : 1;\nvar oldS = oldItem ? parseInt(oldItem.s, 10) : 1;\nreturn Math.max(0, e - oldE) * vnCfg.effect_cost + Math.max(0, vnDurCost(s) - vnDurCost(oldS)) + Math.max(0, skCount - oldSk) * vnCfg.attribute_cost;\n}\nfunction vnUpdateQuote() {\nvar out = document.getElementById('vquote_live');\nif (!out) return;\nvar old = vnCfg.old;\nvar cost = 0;\nif (vnCfg.kind === 'item') {\nvar e = Math.max(1, parseInt((document.getElementById('vn_e_main') || { value: 1 }).value, 10) || 1);\nvar sRaw = (document.getElementById('vn_s_main') || { value: 1 }).value;\nvar s = sRaw === '0' ? 0 : Math.max(0, parseInt(sRaw, 10) || 0);\nvar cnt = Math.max(1, parseInt((document.getElementById('vn_item_count') || { value: 1 }).value, 10) || 1);\nvar skCnt = vnGetSkCount('main');\nvar unit = vnItemCost(e, s, skCnt, vnCfg.item_base);\nif (!old) {\ncost = unit * cnt;\n} else {\nvar oldCnt = parseInt(old.count, 10) || 1;\ncost = Math.max(0, cnt - oldCnt) * unit + Math.min(cnt, oldCnt) * vnItemUpgradeCost(e, s, skCnt, old);\n}\n} else {\nvar lvSel = document.getElementById('vn_npc_level');\nvar lvKey = lvSel ? parseInt(lvSel.value, 10) : 1;\nvar curLvCost = (vnCfg.npc_levels[lvKey] || { cost: 0 }).cost;\nvar oldLvCost = (old && vnCfg.npc_levels[old.level]) ? vnCfg.npc_levels[old.level].cost : 0;\ncost += old ? Math.max(0, curLvCost - oldLvCost) : curLvCost;\nfor (var i = 0; i < vnCfg.equip_slots.length; i++) {\nvar slot = vnCfg.equip_slots[i];\nvar tSel = document.getElementById('vn_eq_tier_' + slot);\nvar kSel = document.getElementById('vn_eq_k_' + slot);\nvar tier = tSel ? (parseInt(tSel.value, 10) || 0) : 0;\nif (!tier) continue;\nvar tierCost = (vnCfg.equip_levels[tier] || { cost: 0 }).cost;\nvar prev = (old && old.equip && old.equip[slot]) ? old.equip[slot] : null;\nvar prevCost = (prev && vnCfg.equip_levels[prev.tier]) ? vnCfg.equip_levels[prev.tier].cost : 0;\ncost += old ? Math.max(0, tierCost - prevCost) : tierCost;\nif (prev && (parseInt(prev.tier, 10) !== tier || prev.k !== (kSel ? kSel.value : ''))) {\ncost += tier * vnCfg.reroll_cost;\n}\n}\nfor (var b = 1; b <= 6; b++) {\nvar bName = document.getElementById('vn_name_bag_' + b);\nif (!bName || bName.value.replace(/^\\s+|\\s+$/g, '') === '') continue;\nvar bE = Math.max(1, parseInt((document.getElementById('vn_e_bag_' + b) || { value: 1 }).value, 10) || 1);\nvar bSRaw = (document.getElementById('vn_s_bag_' + b) || { value: 1 }).value;\nvar bS = bSRaw === '0' ? 0 : Math.max(0, parseInt(bSRaw, 10) || 0);\nvar bSk = vnGetSkCount('bag_' + b);\nvar prevBag = (old && old.bag && old.bag[b]) ? old.bag[b] : null;\ncost += prevBag ? vnItemUpgradeCost(bE, bS, bSk, prevBag) : vnItemCost(bE, bS, bSk, vnCfg.bag_base);\n}\n}\nout.textContent = cost;\n}\nvnUpdateQuote();\n</script>\n");
    } else {
      c.emit("<br>\n<a href=\"vn_create.php?kind=");
      c.emit($.vkind);
      c.emit("\"><input type=\"button\" value=\"⟪000046⟫\"></a>\n<br>\n");
    }
  }
  c.emit("</center>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
