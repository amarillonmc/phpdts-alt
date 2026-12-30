// BUFFALO · gamedata/templates/1_club25_panel.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(R.eq($.club, 25)) && R.bool(!R.bool(!R.bool($.pdata)))))) {
    if (R.bool(!R.bool(($.c25_rows != null)))) {
      $.c25_rows = R.copy(c.f.club25_board($.pdata));
    }
    $.c25cfg = R.copy(c.f.club25_config());
    c.emit("<div class=\"section-container\">\n    <h4 class=\"section-title\">⟪011879⟫</h4>\n    <div class=\"section-content\">\n        <p class=\"purple\">⟪011880⟫</p>\n        <label>⟪011881⟫\n            <select id=\"c25-target\">\n                \n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.pdata, "weps"))))) {
      c.emit("                <option value=\"wep\">⟪011882⟫\n");
      c.emit(c.f.htmlspecialchars(R.at($.pdata, "wep"), c.constant("ENT_QUOTES"), "UTF-8"));
      c.emit("</option>\n                \n");
    }
    c.emit("                \n");
    if (R.bool(c.f.is_array(R.list([0, 1, 2, 3, 4, 5, 6])))) {
      const _loop1Source = R.list([0, 1, 2, 3, 4, 5, 6]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.c25slot = R.copy(_loop1Source[_loop1Key]);
        c.emit("                \n");
        if (R.bool(!R.bool(!R.bool(R.lookup($.pdata, (R.str("itms") + R.str($.c25slot))))))) {
          c.emit("                <option value=\"");
          c.emit($.c25slot);
          c.emit("\">\n");
          if (R.bool(!R.bool($.c25slot))) {
            c.emit("⟪011883⟫\n");
          } else {
            c.emit("⟪004398⟫");
            c.emit($.c25slot);
          }
          c.emit("⟪025705⟫\n");
          c.emit(c.f.htmlspecialchars(R.at($.pdata, (R.str("itm") + R.str($.c25slot))), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("</option>\n                \n");
        }
        c.emit("                \n");
      }
    }
    c.emit("            </select>\n        </label><br>\n        <label>⟪008511⟫ <select id=\"c25-count\"><option value=\"1\">1</option><option value=\"2\">2</option><option value=\"3\">3</option></select></label>\n        <label>⟪001156⟫ <select id=\"c25-kind\"><option value=\"damage\">⟪011884⟫</option><option value=\"poison\">⟪011885⟫</option></select></label><br>\n        <input type=\"button\" value=\"⟪011886⟫\" onclick=\"club25Cmd('modify');\">\n        <input type=\"button\" value=\"⟪001140⟫\" onclick=\"club25Cmd('hide');\">\n        <input type=\"button\" value=\"⟪011887⟫\" onclick=\"club25Cmd('trip');\"><br>\n        <input type=\"button\" value=\"⟪001151⟫\" onclick=\"club25Cmd('deploy');\">\n        <input type=\"button\" value=\"⟪011888⟫\" onclick=\"club25Cmd('hide_deploy');\">\n        <input type=\"button\" value=\"⟪011889⟫\" onclick=\"club25Cmd('trip_deploy');\">\n        <input type=\"button\" value=\"⟪011890⟫");
    c.emit(R.at($.c25cfg, "feed_rage"));
    c.emit("⟪011892⟫\" onclick=\"club25Cmd('feed');\">\n        <p class=\"grey\">⟪011891⟫</p>\n        <p>\n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "c25_catstep"))))) {
      c.emit("<span class=\"lime\">⟪011893⟫</span>\n");
    }
    c.emit("</p>\n    </div>\n</div>\n<div class=\"section-container\">\n    <h4 class=\"section-title\">⟪011894⟫ <input type=\"button\" value=\"⟪011871⟫\" onclick=\"club25Cmd('board');\"></h4>\n    <div class=\"section-content\">\n        <p class=\"grey\">⟪011895⟫</p>\n        \n");
    if (R.bool(!R.bool($.c25_rows))) {
      c.emit("        <p>⟪011896⟫</p>\n        \n");
    } else {
      c.emit("        <table style=\"width:100%;table-layout:fixed;word-break:break-all;\">\n            <tr><th>⟪011897⟫</th><th>⟪011736⟫</th><th>⟪011898⟫</th><th>⟪011537⟫</th></tr>\n            \n");
      if (R.bool(c.f.is_array($.c25_rows))) {
        const _loop2Source = $.c25_rows;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.c25row = R.copy(_loop2Source[_loop2Key]);
          c.emit("            \n");
          $.c25key = R.copy(c.f.htmlspecialchars(R.at($.c25row, "key"), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("            <tr>\n                <td>\n");
          c.emit(c.f.htmlspecialchars(R.at($.c25row, "place"), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("<br>\n");
          if (R.bool(R.at($.c25row, "owned"))) {
            c.emit("⟪011899⟫\n");
          } else {
            c.emit("⟪011900⟫\n");
          }
          c.emit("</td>\n                <td>\n");
          c.emit(c.f.htmlspecialchars(R.at($.c25row, "name"), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("<br><span class=\"grey\">\n");
          c.emit(c.f.htmlspecialchars(R.at($.c25row, "kind"), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("</span></td>\n                <td>\n");
          c.emit(R.int(R.at($.c25row, "effect")));
          c.emit("／\n");
          c.emit(c.f.htmlspecialchars(R.str(R.at($.c25row, "count")), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("</td>\n                <td>\n                    \n");
          if (R.bool((R.bool(R.at($.c25row, "local")) && R.bool(R.at($.c25row, "owned"))))) {
            c.emit("                    <input type=\"button\" value=\"⟪011901⟫\" data-c25-key=\"");
            c.emit($.c25key);
            c.emit("\" onclick=\"club25Cmd('withdraw',this.getAttribute('data-c25-key'));\">\n                    \n");
          }
          c.emit("                    \n");
          if (R.bool((R.bool((R.bool(R.at($.c25row, "can_net")) && R.bool(!R.bool(!R.bool($.bid))))) && R.bool(c.f.in_array($.action, R.list(["enemy", "chase", "pchase", "dfight"])))))) {
            c.emit("                    <input type=\"button\" value=\"⟪001167⟫\" data-c25-key=\"");
            c.emit($.c25key);
            c.emit("\" onclick=\"club25Net(this.getAttribute('data-c25-key'));\">\n                    \n");
          }
          c.emit("                </td>\n            </tr>\n            \n");
        }
      }
      c.emit("        </table>\n        \n");
    }
    c.emit("        <p class=\"grey\">⟪011902⟫</p>\n    </div>\n</div>\n");
  }
  return 1;
}
