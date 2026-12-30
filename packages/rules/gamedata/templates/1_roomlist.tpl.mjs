// BUFFALO · gamedata/templates/1_roomlist.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"roomlist\" style=\"max-width: 90%;max-height: 80%; text-align: left;\">\n<span class=\"yellow b\"><div id=\"roomerror\" style=\"padding-bottom: 5px;\"></div></span>\n<form method=\"post\" name=\"roomact\" onsubmit=\"return false;\" >\n<input type=\"hidden\" name=\"roomact\" id=\"roomact\" value=\"\">\n");
  $.now_rooms = R.copy((R.bool(!R.bool(!R.bool($.roomlist))) ? c.f.count($.roomlist) : 0));
  c.emit("<span class=\"evergreen\">⟪016634⟫");
  c.emit($.now_rooms);
  c.emit("/");
  c.emit($.max_rooms);
  c.emit("）\n");
  if (R.bool((R.bool((R.bool((R.cmp($.now_rooms, $.max_rooms) < 0)) && R.bool(!R.bool($.groomid)))) && R.bool((R.bool(!R.bool(!R.bool($.cuser))) && R.bool(!R.bool(!R.bool($.cpass)))))))) {
    c.emit("<input type=\"button\" value=\"⟪016635⟫\" onclick=\"$('roomact').value='create';postCmd('roomact','index.php');\" >\n");
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
    if (R.bool(c.f.get_ruleset_config())) {
      c.emit("<input type=\"button\" value=\"⟪016636⟫\" onclick=\"showRulesetDialog('special');\" >\n<input type=\"button\" value=\"⟪016637⟫\" onclick=\"showRulesetDialog('history');\" >\n");
    }
  }
  c.emit("<br>\n<div style=\"height:5px;\">&nbsp;</div>\n<table CellSpacing=0 CellPadding=0 class=\"infotable\">\n<tr>\n<td class=\"b1\" width=\"60px\">⟪011663⟫</td>\n<td class=\"b1\" width=\"100px\">⟪016638⟫</td>\n<td class=\"b1\" width=\"60px\">⟪001369⟫</td>\n<td class=\"b1\" width=\"120px\">⟪016639⟫/⟪016640⟫</td>\n<td class=\"b1\" width=\"60px\">⟪016641⟫</td>\n<!--<td class=\"b1\" width=\"120px\">⟪016642⟫</td>-->\n<td class=\"b1\" width=\"80px\">⟪011537⟫</td>\n</tr>\n");
  if (R.bool(!R.bool(!R.bool($.now_rooms)))) {
    if (R.bool(c.f.is_array($.roomlist))) {
      const _loop1Source = $.roomlist;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.rkey = _loop1Key;
        $.rinfo = R.copy(_loop1Source[_loop1Key]);
        c.emit("<tr>\n<td class=\"b3\" width=\"60px\" height=\"30px\">\n");
        c.emit($.rkey);
        c.emit("</td>\n<td class=\"b3\" width=\"100px\">\n");
        if (R.bool(!R.bool(!R.bool(R.lookup($.rinfo, "gruleset"))))) {
          c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
          $.room_ruleset_config = R.copy(c.f.get_ruleset_config(R.at($.rinfo, "gruleset")));
          if (R.bool($.room_ruleset_config)) {
            c.emit("<span class=\"yellow\" title=\"");
            c.emit(R.at($.room_ruleset_config, "description"));
            c.emit("\">");
            c.emit(R.at($.room_ruleset_config, "name"));
            c.emit("</span>\n");
          } else {
            c.emit("<span class=\"red\">");
            c.emit(R.at($.rinfo, "gruleset"));
            c.emit("</span>\n");
          }
        } else {
          c.emit("<span class=\"evergreen\">⟪016431⟫</span>\n");
        }
        c.emit("</td>\n<td class=\"b3\" width=\"60px\">\n");
        c.emit(R.at($.gstate, R.at($.rinfo, "gamestate")));
        c.emit("</td>\n<td class=\"b3\" width=\"120px\">\n");
        c.emit(R.at($.rinfo, "groomownid"));
        c.emit("</td>\n<td class=\"b3\" width=\"60px\">\n");
        c.emit(R.at($.rinfo, "groomnums"));
        c.emit("</td>\n<!--<td class=\"b3\" width=\"120px\">⟪016642⟫</td>-->\n<td class=\"b3\" width=\"80px\">\n");
        if (R.bool((R.bool(!R.bool(!R.bool($.cuser))) && R.bool(!R.bool(!R.bool($.cpass)))))) {
          if (R.bool(!R.bool(!R.bool($.groomid)))) {
            if (R.bool(R.eq($.groomid, $.rkey))) {
              c.emit("<span tooltip2=\"⟪016643⟫\">\n<input type=\"button\" value=\"⟪016559⟫\" onclick=\"$('roomact').value='exit';postCmd('roomact','index.php');\" >\n</span>\n");
              if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rinfo, "groomownid")))) && R.bool(R.eq(R.at($.rinfo, "groomownid"), $.cuser))))) {
                c.emit("<span tooltip2=\"⟪016644⟫\">\n<input type=\"button\" value=\"⟪016645⟫\" onclick=\"$('roomact').value='close';postCmd('roomact','index.php');\" >\n</span>\n");
              }
            } else {
              c.emit("<span class=\"grey\">-</span>\n");
            }
          } else {
            c.emit("<input type=\"button\" value=\"⟪016646⟫\" onclick=\"$('roomact').value='join");
            c.emit($.rkey);
            c.emit("';postCmd('roomact','index.php');\" >\n");
          }
        } else {
          c.emit("<span class=\"grey\">-</span>\n");
        }
        c.emit("</td>\n</tr>\n");
      }
    }
  }
  c.emit("</table>\n</form>\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('roomlist'))\">\n</dialog>\n\n<!-- RuleSet⟪016649⟫ -->\n<dialog id=\"rulesetDialog\" style=\"max-width: 600px; max-height: 70%; text-align: left;\">\n<div style=\"padding: 20px;\">\n<h3 class=\"yellow\" id=\"rulesetDialogTitle\">⟪016647⟫</h3>\n<p class=\"evergreen\" id=\"rulesetDialogDescription\">⟪016648⟫</p>\n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/ruleset_config.php")), $, true, false);
  $.available_rulesets = R.copy(c.f.get_ruleset_config());
  if (R.bool($.available_rulesets)) {
    c.emit("<div style=\"margin: 15px 0;\">\n");
    if (R.bool(c.f.is_array($.available_rulesets))) {
      const _loop2Source = $.available_rulesets;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.ruleset_id = _loop2Key;
        $.config = R.copy(_loop2Source[_loop2Key]);
        $.can_create = R.copy(c.f.can_create_ruleset_room($.ruleset_id, $.udata));
        c.emit("<div data-ruleset-group=\"\n");
        if (R.bool(c.f.in_array($.ruleset_id, R.list(["FCG", "LAIKAADVENT", "RAIDCAGEDBIRD", "ANOTHER", "ELEVATOR", "FLASH"])))) {
          c.emit("special\n");
        } else {
          c.emit("history\n");
        }
        c.emit("\" style=\"border: 1px solid #666; margin: 10px 0; padding: 15px; background: rgba(0,0,0,0.3);\">\n<h4 class=\"\n");
        if (R.bool($.can_create)) {
          c.emit("lime\n");
        } else {
          c.emit("grey\n");
        }
        c.emit("\">");
        c.emit(R.at($.config, "name"));
        c.emit("</h4>\n<p class=\"evergreen2\">");
        c.emit(R.at($.config, "description"));
        c.emit("</p>\n<div style=\"margin-top: 10px;\">\n<span class=\"yellow\">⟪016650⟫</span>\n");
        if (R.bool((R.bool(R.at($.config, "admin_free")) && R.bool((R.cmp(R.at($.udata, "groupid"), 2) >= 0))))) {
          c.emit("<span class=\"lime\">⟪016651⟫</span>\n");
        } else {
          c.emit("<span class=\"\n");
          if (R.bool((R.cmp(R.at($.udata, "credits2"), R.at($.config, "credits_cost")) >= 0))) {
            c.emit("lime\n");
          } else {
            c.emit("red\n");
          }
          c.emit("\">");
          c.emit(R.at($.config, "credits_cost"));
          c.emit(" ⟪008732⟫</span>\n");
          if (R.bool((R.cmp(R.at($.udata, "credits2"), R.at($.config, "credits_cost")) < 0))) {
            c.emit("<span class=\"red\">⟪016652⟫");
            c.emit(R.at($.udata, "credits2"));
            c.emit("）</span>\n");
          }
        }
        c.emit("</div>\n<div style=\"margin-top: 10px;\">\n");
        if (R.bool($.can_create)) {
          c.emit("<input type=\"button\" value=\"⟪016653⟫ ");
          c.emit(R.at($.config, "name"));
          c.emit(" ⟪007742⟫\"\nonclick=\"createRulesetRoom('");
          c.emit($.ruleset_id);
          c.emit("');\"\nclass=\"button\">\n");
        } else {
          c.emit("<input type=\"button\" value=\"⟪016654⟫\" disabled class=\"button\">\n");
        }
        c.emit("</div>\n</div>\n");
      }
    }
    c.emit("</div>\n");
  } else {
    c.emit("<p class=\"red\">⟪016655⟫</p>\n");
  }
  c.emit("<div style=\"text-align: center; margin-top: 20px;\">\n<input type=\"button\" value=\"⟪016656⟫\" onclick=\"closeDialog($('rulesetDialog'));\" class=\"button\">\n</div>\n</div>\n</dialog>\n\n<script type=\"text/javascript\">\nfunction showRulesetDialog(group) {\ngroup = group || 'history';\n$('rulesetDialogTitle').textContent = group === 'special' ? '⟪016657⟫' : '⟪016658⟫';\n$('rulesetDialogDescription').textContent = group === 'special' ? '⟪016659⟫' : '⟪016660⟫';\ndocument.querySelectorAll('#rulesetDialog [data-ruleset-group]').forEach(function(node) { node.style.display = node.getAttribute('data-ruleset-group').trim() === group ? '' : 'none'; });\ncloseDialog($('roomlist'));\nshowModalDialog($('rulesetDialog'));\n}\n\nfunction createRulesetRoom(rulesetId) {\n$('roomact').value = 'create_ruleset';\nvar oldRulesetInput = document.forms['roomact'].querySelector('input[name=\"ruleset\"]');\nif(oldRulesetInput) oldRulesetInput.remove();\n// ⟪016661⟫input⟪016662⟫ruleset⟪016663⟫\nvar rulesetInput = document.createElement('input');\nrulesetInput.type = 'hidden';\nrulesetInput.name = 'ruleset';\nrulesetInput.value = rulesetId;\ndocument.forms['roomact'].appendChild(rulesetInput);\n\ncloseDialog($('rulesetDialog'));\npostCmd('roomact', 'index.php');\n}\n</script>\n");
  return 1;
}
