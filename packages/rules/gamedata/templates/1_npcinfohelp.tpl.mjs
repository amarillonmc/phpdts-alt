// BUFFALO · gamedata/templates/1_npcinfohelp.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(c.f.is_array($.kind))) {
    $.ksub = R.copy(R.at($.kind, "1"));
    $.kind = R.copy(R.at($.kind, "0"));
  } else {
    $.ksub = "sub";
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub))))) {
    if (R.bool(c.f.is_array(R.at(R.at($.npcinfo, $.kind), $.ksub)))) {
      const _loop1Source = R.at(R.at($.npcinfo, $.kind), $.ksub);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.key = _loop1Key;
        $.value = R.copy(_loop1Source[_loop1Key]);
        if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcdescription, $.kind, true), $.ksub, true), $.key, true), "description") != null))) {
          $.description = R.copy(R.at(R.at(R.at(R.at($.npcdescription, $.kind), $.ksub), $.key), "description"));
        } else if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcdescription, $.kind, true), "sub", true), $.key, true), "description") != null))) {
          $.description = R.copy(R.at(R.at(R.at(R.at($.npcdescription, $.kind), "sub"), $.key), "description"));
        } else if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "description") != null))) {
          $.description = R.copy(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "description"));
        } else {
          $.description = "⟪016416⟫";
        }
        if (R.bool((R.bool(c.f.is_numeric($.key)) || R.bool(R.eq($.ksub, "esub"))))) {
          c.emit("<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td>\n<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td>\n");
          $.npc_icon_id = R.copy(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "icon"));
          $.npc_ruleset_icon = R.copy((R.bool(c.f.function_exists("get_ruleset_avatar_path")) ? c.f.get_ruleset_avatar_path($.help_ruleset_id, "npc", $.npc_icon_id) : false));
          if (R.bool((R.bool($.npc_ruleset_icon) && R.bool(c.f.file_exists($.npc_ruleset_icon))))) {
            $.npc_icon = R.copy($.npc_ruleset_icon);
          } else {
            $.npc_icon = R.copy((R.bool(c.f.file_exists((R.str("img/") + R.str($.npc_icon_id)))) ? (R.str("img/") + R.str($.npc_icon_id)) : (R.str((R.str("img/n_") + R.str($.npc_icon_id))) + R.str(".gif"))));
          }
          $.portrait = R.copy(c.f.large_avatar_path($.npc_icon));
          $.portrait_url = R.copy(c.f.htmlspecialchars($.portrait, c.constant("ENT_QUOTES"), "UTF-8"));
          $.npc_icon_url = R.copy(c.f.htmlspecialchars($.npc_icon, c.constant("ENT_QUOTES"), "UTF-8"));
          if (R.bool($.portrait)) {
            c.emit("<a class=\"icon portrait-preview\" href=\"");
            c.emit($.portrait_url);
            c.emit("\" aria-label=\"⟪016417⟫\">\n<img loading=\"lazy\" decoding=\"async\" width=\"140\" src=\"");
            c.emit($.npc_icon_url);
            c.emit("\" alt=\"\">\n<span class=\"icona\">\n");
            $.portrait_preview = true;
            $.portrait_style = "";
            c.include(c.f.template("large_avatar"), $, false, false);
            c.emit("</span>\n</a>\n");
          } else {
            c.emit("<img loading=\"lazy\" decoding=\"async\" width=\"140\" src=\"");
            c.emit($.npc_icon_url);
            c.emit("\" alt=\"\">\n");
          }
          c.emit("</td>\n<td>\n<table border=\"1\" height=100% width=100% cellspacing=\"0\" cellpadding=\"0\">\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\nNPC⟪016418⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          if (R.bool((R.lookup($.typeinfo, $.kind) != null))) {
            c.emit(R.at($.typeinfo, $.kind));
          }
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016419⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcdescription, $.kind, true), $.ksub, true), $.key, true), "count"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcdescription, $.kind), $.ksub), $.key), "count"));
          } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcdescription, $.kind, true), "sub", true), $.key, true), "count"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcdescription, $.kind), "sub"), $.key), "count"));
          } else {
            c.emit("-\n");
          }
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016420⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "horizon")))) && R.bool(R.eq(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "horizon"), 2))))) {
            c.emit("<span class=\"ltcrimson\" tooltip=\"⟪016421⟫ＥＸ⟪013739⟫\">\n");
          } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "horizon"))))) {
            c.emit("<span class=\"darkviolet\" tooltip=\"⟪016422⟫\">\n");
          } else {
            c.emit("<span class=\"yellow\" tooltip=\"⟪016423⟫\">\n");
          }
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "pls"));
          c.emit("</span>\n</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\nNPC⟪007681⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n<span>\nLv. ");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "lvl"));
          c.emit("</span>\n</td>\n<td width=100px align=\"center\" class=\"b1\">\nNPC⟪011680⟫\n</td>\t\n<td width=100px align=\"center\" class=\"b3\">\n<span class=\"lime\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "name"));
          c.emit("</span>\n</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪011577⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "gd"));
          c.emit("</td>\n</tr>\t\t\t\t\t\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪013209⟫\n</td>\t\t\t\t\t\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "club"));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪011590⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at($.poseinfo, R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "pose")));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪011591⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at($.tacinfo, R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "tactic")));
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪005539⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "mhp"));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪013192⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "skill"));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016424⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "rage"));
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪010456⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "att"));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪010457⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "def"));
          c.emit("</td>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016425⟫\n</td>\n<td width=100px align=\"center\" class=\"b3\">\n");
          c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "money"));
          c.emit("</td>\n</tr>\n</table>\n</td>\n</tr>\n</table>\n</td>\n</tr>\n<tr>\n<td>\n<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td width=140px>\n");
          c.emit($.description);
          c.emit("</td>\n<td>\n<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\" valign=\"middle\">\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016426⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "wep"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "wep"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "wepk"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "wepe"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "weps"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "wepsk_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "wepsk_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪004313⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arb"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arb"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arbe"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arbs"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arbsk_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arbsk_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪004314⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arh"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arh"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arhe"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arhs"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arhsk_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arhsk_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪004315⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "ara"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "ara"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arae"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "aras"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arask_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arask_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪004316⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arf"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arf"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arfe"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arfs"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "arfsk_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "arfsk_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪011595⟫ \n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "art"))))) {
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "art"));
            c.emit("/");
            c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "artk"));
            if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), "artsk_words") != null))) {
              c.emit("/");
              c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), "artsk_words"));
            }
          } else {
            c.emit("-/-/-\n");
          }
          c.emit("</td>\n</tr>\n");
          if (R.bool(c.f.is_array($.itemlst))) {
            const _loop2Source = $.itemlst;
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.id = _loop2Key;
              $.vid = R.copy(_loop2Source[_loop2Key]);
              if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), (R.str("itms") + R.str($.id))))))) {
                c.emit("<tr>\n<td width=100px align=\"center\" class=\"b1\">\n⟪016427⟫\n</td>\n<td width=505px align=\"center\" class=\"b3\">\n");
                c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), (R.str("itm") + R.str($.id))));
                c.emit("/");
                c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), (R.str("itmk") + R.str($.id))));
                c.emit("/");
                c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), (R.str("itme") + R.str($.id))));
                c.emit("/");
                c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), (R.str("itms") + R.str($.id))));
                if (R.bool((R.lookup(R.lookup(R.lookup(R.lookup($.npcinfo, $.kind, true), $.ksub, true), $.key, true), (R.str((R.str("itmsk") + R.str($.id))) + R.str("_words"))) != null))) {
                  c.emit("/");
                  c.emit(R.at(R.at(R.at(R.at($.npcinfo, $.kind), $.ksub), $.key), (R.str((R.str("itmsk") + R.str($.id))) + R.str("_words"))));
                }
                c.emit("</td>\n</tr>\n");
              }
            }
          }
          c.emit("</table>\n</td>\n</tr>\n</table>\n</td>\n</tr>\n</table>\n<br>\n");
        }
      }
    }
  }
  return 1;
}
