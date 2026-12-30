// BUFFALO · gamedata/templates/1_slidingpanel.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.panel_clbpara = R.copy($.clbpara);
  if (R.bool((R.bool(R.eq($.club, 22)) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))))) {
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
    R.child(R.slot($, "panel_clbpara"), "fireseed_enhance_items").value = R.copy(c.f.club22_enhance_items($.pdata));
  }
  if (R.bool(c.f.function_exists("sendo_tracking"))) {
    R.child(R.slot($, "panel_clbpara"), "sendo_tasks").value = R.copy(c.f.sendo_tracking($.pdata));
  }
  if (R.bool(c.f.function_exists("ending_routes_jiaotou_tracking"))) {
    R.child(R.slot($, "panel_clbpara"), "jiaotou_targets").value = R.copy(c.f.ending_routes_jiaotou_tracking());
  }
  c.emit((R.str((R.str("<script>var clbpara_data = ") + R.str(c.f.json_encode($.panel_clbpara)))) + R.str(";</script>")));
  c.emit((R.str((R.str("<script>var iteminfo = ") + R.str(c.f.json_encode($.iteminfo)))) + R.str(";</script>")));
  c.emit((R.str((R.str("<script>var itemspkinfo = ") + R.str(c.f.json_encode($.itemspkinfo)))) + R.str(";</script>")));
  c.emit("<!-- ⟪016731⟫ -->\n<button id=\"side-panel-button\" class=\"side-panel-button\" onclick=\"togglePanel()\">\n    <span onclick=\"togglePanel(); event.stopPropagation();\">⟪016730⟫</span>\n</button>\n\n<!-- ⟪016732⟫ -->\n<div id=\"sliding-panel\" class=\"sliding-panel\">\n    <div class=\"panel-header\">\n        <div class=\"tab-container\">\n            <button class=\"tab-button active\" onclick=\"showTab('misc-tab', event)\">⟪013507⟫</button>\n            <button class=\"tab-button\" onclick=\"showTab('misc-tab2', event)\">⟪013509⟫</button>\n            <button id=\"c25-tab-button\" class=\"tab-button\" style=\"display:\n");
  if (R.bool(!R.eq($.club, 25))) {
    c.emit("none\n");
  } else {
    c.emit("inline-block\n");
  }
  c.emit("\" onclick=\"showTab('c25-tab', event);club25Cmd('board');\">⟪003273⟫</button>\n            \n");
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/song.inc.php")), $, true, false);
  $.sis_tab_show = R.copy(c.f.song_sis_panel_visible($.pdata));
  c.emit("            <button id=\"sis-tab-button\" class=\"tab-button\" style=\"display:\n");
  if (R.bool(!R.bool($.sis_tab_show))) {
    c.emit("none\n");
  } else {
    c.emit("inline-block\n");
  }
  c.emit("\" onclick=\"showTab('sis-tab', event);updateSisPanel();\">Sun Is Shining</button>\n            \n");
  if (R.bool(R.eq($.club, 22))) {
    c.emit("            <button class=\"tab-button\" onclick=\"showTab('fireseed-tab', event)\">⟪011967⟫</button>\n            \n");
  }
  c.emit("            <!-- ⟪016739⟫ -->\n            <div class=\"tab-spacer\"></div>\n        </div>\n        <button class=\"close-button\" onclick=\"closePanel()\">&times;</button>\n    </div>\n\n    <div class=\"panel-content\">\n        <!-- ⟪016740⟫ -->\n        <div id=\"misc-tab\" class=\"tab-pane active\">\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016733⟫</h4>\n                <div id=\"quest-list\" class=\"section-content\">\n                    <div class=\"quest-item\">⟪016734⟫</div>\n                </div>\n            </div>\n        </div>\n\n        <!-- ⟪016741⟫ -->\n        <div id=\"misc-tab2\" class=\"tab-pane\">\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016735⟫</h4>\n                <div class=\"section-content\">\n                    <!-- Charge1 ⟪016742⟫ -->\n                    <div class=\"progress-item\">\n                        <div class=\"progress-label\">\n                            <span>Charge1</span>\n                            <span class=\"progress-value\" id=\"charge1-value\">0/101</span>\n                        </div>\n                        <div class=\"progress-bar-container\">\n                            <div class=\"progress-bar charge1-color\" id=\"charge1-bar\"></div>\n                        </div>\n                    </div>\n\n                    <!-- Charge2 ⟪016742⟫ -->\n                    <div class=\"progress-item\">\n                        <div class=\"progress-label\">\n                            <span>Charge2</span>\n                            <span class=\"progress-value\" id=\"charge2-value\">0</span>\n                        </div>\n                        <div class=\"progress-bar-container\">\n                            <div class=\"progress-bar charge2-color\" id=\"charge2-bar\"></div>\n                        </div>\n                    </div>\n\n                    <!-- Charge3 ⟪016742⟫ -->\n                    <div class=\"progress-item\">\n                        <div class=\"progress-label\">\n                            <span>Charge3</span>\n                            <span class=\"progress-value\" id=\"charge3-value\">0</span>\n                        </div>\n                        <div class=\"progress-bar-container dual\">\n                            <div class=\"progress-bar-negative\" id=\"charge3-bar-negative\"></div>\n                            <div class=\"progress-bar-positive\" id=\"charge3-bar-positive\"></div>\n                        </div>\n                        <div class=\"range-labels\">\n                            <span>-128</span>\n                            <span>0</span>\n                            <span>128</span>\n                        </div>\n                    </div>\n\n                    <!-- Charge4 ⟪016742⟫ -->\n                    <div class=\"progress-item\">\n                        <div class=\"progress-label\">\n                            <span>Charge4</span>\n                            <span class=\"progress-value\" id=\"charge4-value\">0</span>\n                        </div>\n                        <div class=\"progress-bar-container dual\">\n                            <div class=\"progress-bar-negative charge4-negative\" id=\"charge4-bar-negative\"></div>\n                            <div class=\"progress-bar-positive charge4-positive\" id=\"charge4-bar-positive\"></div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016736⟫</h4>\n                <div class=\"section-content\">\n                    <ul id=\"misc-list\" class=\"misc-list\">\n                        <li>⟪016737⟫</li>\n                        <li>⟪016738⟫</li>\n                    </ul>\n                </div>\n            </div>\n        </div>\n\n        <div id=\"c25-tab\" class=\"tab-pane\"><div id=\"c25-board\">\n");
  c.include(c.f.template("club25_panel"), $, false, false);
  c.emit("</div></div>\n\n        <!-- Sun Is Shining ⟪016745⟫ -->\n        <div id=\"sis-tab\" class=\"tab-pane\">\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016743⟫</h4>\n                <div id=\"sis-board\" class=\"section-content\">\n                    <div class=\"quest-item\">⟪016744⟫</div>\n                </div>\n            </div>\n        </div>\n\n        <!-- ⟪016746⟫ -->\n        \n");
  if (R.bool(R.eq($.club, 22))) {
    c.emit("        <div id=\"fireseed-tab\" class=\"tab-pane\">\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016747⟫</h4>\n                <div class=\"section-content\">\n                    <table class=\"fireseed-table\">\n                        <tr>\n                            <th>⟪011680⟫</th>\n                            <th>⟪007681⟫</th>\n                            <th>⟪001369⟫</th>\n                            <th>⟪011585⟫</th>\n                            <th>⟪001280⟫</th>\n                            <th>⟪001913⟫</th>\n                            <th>⟪001978⟫</th>\n                            <th>⟪007754⟫</th>\n                            <th>ID</th>\n                        </tr>\n                        <tr><td colspan=\"9\">⟪016748⟫</td></tr>\n                    </table>\n                </div>\n            </div>\n\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016749⟫</h4>\n                <div class=\"section-content\">\n                    <div class=\"form-group\">\n                        <label for=\"fireseed_id_panel\">⟪016750⟫</label>\n                        <select id=\"fireseed_id_panel\" onchange=\"saveFireseedSelectToServer('deploy', this.value);\">\n                            \n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))) {
      c.emit("                            \n");
      if (R.bool(c.f.is_array(R.at($.clbpara, "fireseed")))) {
        const _loop1Source = R.at($.clbpara, "fireseed");
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.fs_id = _loop1Key;
          $.fs_data = R.copy(_loop1Source[_loop1Key]);
          c.emit("                            <option value=\"");
          c.emit($.fs_id);
          c.emit("\">⟪000120⟫");
          c.emit($.fs_id);
          c.emit(" (⟪007681⟫: ");
          c.emit(R.at($.fs_data, "level"));
          c.emit(", ID: ");
          c.emit($.fs_id);
          c.emit(")</option>\n                            \n");
        }
      }
      c.emit("                            \n");
    } else {
      c.emit("                            <option value=\"\">⟪016751⟫</option>\n                            \n");
    }
    c.emit("                        </select>\n                    </div>\n\n                    <div class=\"form-group\">\n                        <label for=\"deploy_mode_panel\">⟪016752⟫</label>\n                        <select id=\"deploy_mode_panel\">\n                            <option value=\"0\">⟪001015⟫</option>\n                            <option value=\"1\">⟪001016⟫</option>\n                            <option value=\"2\">⟪001017⟫</option>\n                            <option value=\"3\">⟪001018⟫</option>\n                        </select>\n                    </div>\n\n                    <div class=\"form-group\" id=\"deploy-location-group\">\n                        <label for=\"deploy_pls_panel\">⟪016753⟫</label>\n                        <select id=\"deploy_pls_panel\">\n                            \n");
    if (R.bool(c.f.is_array($.plsinfo))) {
      const _loop2Source = $.plsinfo;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.pls_id = _loop2Key;
        $.pls_name = R.copy(_loop2Source[_loop2Key]);
        c.emit("                            \n");
        if (R.bool((R.bool((R.bool((R.cmp($.pls_id, 0) > 0)) && R.bool(!R.bool(c.f.in_array($.pls_id, $.deepzones))))) && R.bool((R.cmp($.pls_id, 100) < 0))))) {
          c.emit("                            <option value=\"");
          c.emit($.pls_id);
          c.emit("\" \n");
          if (R.bool(R.eq($.pls_id, $.pls))) {
            c.emit("selected\n");
          }
          c.emit(">");
          c.emit($.pls_name);
          c.emit("</option>\n                            \n");
        }
        c.emit("                            \n");
      }
    }
    c.emit("                        </select>\n                    </div>\n\n                    <div class=\"form-group\">\n                        <button type=\"button\" class=\"cmdbutton\" onclick=\"deployFireseed()\">⟪016754⟫</button>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016755⟫</h4>\n                <div class=\"section-content\">\n                    <div class=\"form-group\">\n                        <label for=\"fireseed_item_id_panel\">⟪016750⟫</label>\n                        <select id=\"fireseed_item_id_panel\" onchange=\"updateFireseedItems(this.value); saveFireseedSelectToServer('items', this.value);\">\n                            \n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))) {
      c.emit("                            \n");
      if (R.bool(c.f.is_array(R.at($.clbpara, "fireseed")))) {
        const _loop3Source = R.at($.clbpara, "fireseed");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.fs_id = _loop3Key;
          $.fs_data = R.copy(_loop3Source[_loop3Key]);
          c.emit("                            <option value=\"");
          c.emit($.fs_id);
          c.emit("\">⟪000120⟫");
          c.emit($.fs_id);
          c.emit(" (⟪007681⟫: ");
          c.emit(R.at($.fs_data, "level"));
          c.emit(", ID: ");
          c.emit($.fs_id);
          c.emit(")</option>\n                            \n");
        }
      }
      c.emit("                            \n");
    } else {
      c.emit("                            <option value=\"\">⟪016751⟫</option>\n                            \n");
    }
    c.emit("                        </select>\n                    </div>\n\n                    <div id=\"fireseed-items-list\">\n                        \n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))) {
      c.emit("                        \n");
      if (R.bool(c.f.is_array(R.at($.clbpara, "fireseed")))) {
        const _loop4Source = R.at($.clbpara, "fireseed");
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.fs_id = _loop4Key;
          $.fs_data = R.copy(_loop4Source[_loop4Key]);
          c.emit("                        <div class=\"fireseed-items\" id=\"fireseed-items-");
          c.emit($.fs_id);
          c.emit("\" style=\"display: none;\">\n                            \n");
          if (R.bool(!R.bool(!R.bool(R.lookup($.fs_data, "items"))))) {
            c.emit("                            <table class=\"fireseed-table\">\n                                <tr>\n                                    <th>⟪014534⟫</th>\n                                    <th>⟪011578⟫</th>\n                                    <th>⟪007408⟫</th>\n                                    <th>⟪008511⟫</th>\n                                    <th>⟪004357⟫</th>\n                                    <th>⟪011537⟫</th>\n                                </tr>\n                                \n");
            if (R.bool(c.f.is_array(R.at($.fs_data, "items")))) {
              const _loop5Source = R.at($.fs_data, "items");
              _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
                c.tick();
                $.item_id = _loop5Key;
                $.item = R.copy(_loop5Source[_loop5Key]);
                c.emit("                                <tr>\n                                    <td>");
                c.emit(R.at($.item, "itm"));
                c.emit("</td>\n                                    <td>");
                c.emit(R.at($.item, "itmk"));
                c.emit("</td>\n                                    <td>");
                c.emit(R.at($.item, "itme"));
                c.emit("</td>\n                                    <td>");
                c.emit(R.at($.item, "itms"));
                c.emit("</td>\n                                    <td>");
                c.emit(R.at($.item, "itmsk"));
                c.emit("</td>\n                                    <td>\n                                        <input type=\"radio\" name=\"item_id_panel\" value=\"");
                c.emit($.item_id);
                c.emit("\" data-fs-id=\"");
                c.emit($.fs_id);
                c.emit("\">\n                                    </td>\n                                </tr>\n                                \n");
              }
            }
            c.emit("                            </table>\n                            <button type=\"button\" class=\"cmdbutton\" onclick=\"getFireseedItem('");
            c.emit($.fs_id);
            c.emit("')\">⟪016756⟫</button>\n                            \n");
          } else {
            c.emit("                            <p>⟪016757⟫</p>\n                            \n");
          }
          c.emit("                        </div>\n                        \n");
        }
      }
      c.emit("                        \n");
    }
    c.emit("                    </div>\n                </div>\n            </div>\n\n            <div class=\"section-container\">\n                <h4 class=\"section-title\">⟪016758⟫</h4>\n                <div class=\"section-content\">\n                    <div class=\"form-group\">\n                        <label for=\"enhance_fireseed_id_panel\">⟪016750⟫</label>\n                        <select id=\"enhance_fireseed_id_panel\" onchange=\"updateFireseedEnhanceItems(); saveFireseedSelectToServer('enhance', this.value);\">\n                            \n");
    if (R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "fireseed"))))) {
      c.emit("                            \n");
      if (R.bool(c.f.is_array(R.at($.clbpara, "fireseed")))) {
        const _loop6Source = R.at($.clbpara, "fireseed");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.fs_id = _loop6Key;
          $.fs_data = R.copy(_loop6Source[_loop6Key]);
          c.emit("                            <option value=\"");
          c.emit($.fs_id);
          c.emit("\">⟪000120⟫");
          c.emit($.fs_id);
          c.emit(" (⟪016759⟫: ");
          c.emit(R.at($.fs_data, "level"));
          c.emit(")</option>\n                            \n");
        }
      }
      c.emit("                            \n");
    } else {
      c.emit("                            <option value=\"\">⟪016751⟫</option>\n                            \n");
    }
    c.emit("                        </select>\n                    </div>\n\n                    <div class=\"form-group\">\n                        <label for=\"enhance_item_panel\">⟪016760⟫</label>\n                        <select id=\"enhance_item_panel\"></select>\n                        <small>⟪016761⟫</small>\n                    </div>\n\n                    <div class=\"form-group\">\n                        <button type=\"button\" class=\"cmdbutton\" id=\"enhance_fireseed_button\" onclick=\"enhanceFireseed()\">⟪016762⟫</button>\n                    </div>\n                </div>\n            </div>\n        </div>\n        \n");
  }
  c.emit("        <!-- ⟪016777⟫ -->\n        <div class=\"update-button-container\">\n            <button id=\"update-button\" class=\"update-button\" onclick=\"manualUpdate()\">⟪016763⟫</button>\n        </div>\n    </div>\n</div>\n\n<link rel=\"stylesheet\" href=\"/shell/panel.css\"><script defer src=\"/shell/panel.js\"></script>\n");
  return 1;
}
