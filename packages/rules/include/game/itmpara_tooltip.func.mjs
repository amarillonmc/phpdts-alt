// BUFFALO · include/game/itmpara_tooltip.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("parse_itmpara_tooltip", function rule_parse_itmpara_tooltip(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itmpara","item_type"]);
    if (_args.length <= 1) $.item_type = "";
    try {
      R.alias(R.slot($, "itmpara_tooltip"), R.slot(c.globals, "itmpara_tooltip"));
      if (R.bool((R.bool(!R.bool(($.itmpara_tooltip != null))) || R.bool(!R.bool($.itmpara_tooltip))))) {
        $.itmpara_tooltip = R.dict([
          "AddDamageRaw", R.dict([
            "title", "⟪002648⟫",
            "format", "{value}",
            "suffix", "",
            "color", "red",
            "condition", function rule_closure_include_game_itmpara_tooltip_func_php_24(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
              return true;
              return null;
            }
          ]),
          "AddDamagePercentage", R.dict([
            "title", "⟪002648⟫",
            "format", "{value}",
            "suffix", "%",
            "color", "red",
            "condition", function rule_closure_include_game_itmpara_tooltip_func_php_31(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
              return true;
              return null;
            }
          ]),
          "lore", R.dict([
            "title", "",
            "format", "{value}",
            "suffix", "",
            "color", "lore",
            "condition", function rule_closure_include_game_itmpara_tooltip_func_php_38(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
              return true;
              return null;
            }
          ]),
          "sponsor", R.dict([
            "title", "⟪002693⟫",
            "format", "⟪002694⟫{value}⟪002695⟫",
            "suffix", "",
            "color", "",
            "condition", function rule_closure_include_game_itmpara_tooltip_func_php_45(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
              return !R.bool(!R.bool($.value));
              return null;
            }
          ])
        ]);
        $.config_file = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/itmpara_tooltip.php"));
        if (R.bool(c.f.file_exists($.config_file))) {
          c.include($.config_file, $, false, false);
        }
      }
      $.debug_info = "\r\n---------- DEBUG INFO ----------";
      R.modify(R.slot($, "debug_info"), ".", "\r\nFunction: parse_itmpara_tooltip");
      R.modify(R.slot($, "debug_info"), ".", (R.str("\r\nInput type: ") + R.str(c.f.gettype($.itmpara))));
      if (R.bool(c.f.is_array($.itmpara))) {
        $.json_str = R.copy(c.f.json_encode($.itmpara, c.constant("JSON_UNESCAPED_UNICODE")));
        R.modify(R.slot($, "debug_info"), ".", (R.str("\r\nInput value: ") + R.str($.json_str)));
        R.modify(R.slot($, "debug_info"), ".", "\r\nDetailed key info:");
        const _loop1Source = $.itmpara;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.k = _loop1Key;
          $.v = R.copy(_loop1Source[_loop1Key]);
          R.modify(R.slot($, "debug_info"), ".", (R.str((R.str(("\r\n - Key: '" + R.str($.k) + "' (")) + R.str(c.f.gettype($.k)))) + R.str(")")));
          R.modify(R.slot($, "debug_info"), ".", (R.str((R.str((R.str((R.str("\r\n   Value: '") + R.str((R.bool(c.f.is_array($.v)) ? c.f.json_encode($.v, c.constant("JSON_UNESCAPED_UNICODE")) : $.v)))) + R.str("' ("))) + R.str(c.f.gettype($.v)))) + R.str(")")));
        }
      } else {
        R.modify(R.slot($, "debug_info"), ".", (R.str("\r\nInput value: ") + R.str($.itmpara)));
      }
      R.modify(R.slot($, "debug_info"), ".", ("\r\nItem type: " + R.str($.item_type)));
      if (R.bool(!R.bool($.itmpara))) {
        R.modify(R.slot($, "debug_info"), ".", "\r\nEmpty itmpara detected");
        return $.debug_info;
      }
      if (R.bool(!R.bool(c.f.is_array($.itmpara)))) {
        R.modify(R.slot($, "debug_info"), ".", "\r\nConverting itmpara to array using get_itmpara()");
        $.itmpara = R.copy(c.f.get_itmpara($.itmpara));
        R.modify(R.slot($, "debug_info"), ".", "\r\nAfter conversion:");
        R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Type: ") + R.str(c.f.gettype($.itmpara))));
        if (R.bool(c.f.is_array($.itmpara))) {
          $.json_str = R.copy(c.f.json_encode($.itmpara, c.constant("JSON_UNESCAPED_UNICODE")));
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Value: ") + R.str($.json_str)));
        } else {
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Value: ") + R.str($.itmpara)));
        }
        R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Empty: ") + R.str((R.bool(!R.bool($.itmpara)) ? "true" : "false"))));
        if (R.bool(!R.bool($.itmpara))) {
          R.modify(R.slot($, "debug_info"), ".", "\r\nEmpty result after conversion");
          return $.debug_info;
        }
        if (R.bool(!R.bool(c.f.is_array($.itmpara)))) {
          R.modify(R.slot($, "debug_info"), ".", "\r\nWarning: itmpara is still not an array after conversion");
          R.modify(R.slot($, "debug_info"), ".", "\r\nForcing conversion to empty array");
          $.itmpara = R.record();
        }
      }
      if (R.bool(!R.bool(!R.bool($.item_type)))) {
        $.item_type = R.copy(c.f.substr($.item_type, 0, 1));
      }
      $.tooltip = "";
      R.modify(R.slot($, "debug_info"), ".", "\r\nProcessing itmpara keys:");
      R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - itmpara type: ") + R.str(c.f.gettype($.itmpara))));
      R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - itmpara empty: ") + R.str((R.bool(!R.bool($.itmpara)) ? "true" : "false"))));
      if (R.bool((R.bool(c.f.is_array($.itmpara)) && R.bool(!R.bool(!R.bool($.itmpara)))))) {
        R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Keys: ") + R.str(c.f.implode(", ", c.f.array_keys($.itmpara)))));
        const _loop2Source = $.itmpara;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = _loop2Key;
          $.value = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(c.f.is_array($.value))) {
            $.value_str = R.copy(c.f.json_encode($.value, c.constant("JSON_UNESCAPED_UNICODE")));
          } else {
            $.value_str = R.copy($.value);
          }
          R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\nProcessing key: " + R.str($.key) + " = ")) + R.str($.value_str)));
          if (R.bool(R.eq($.key, "lore", true))) {
            R.modify(R.slot($, "debug_info"), ".", "\r\n - Skipping lore key for later processing");
            continue _loop2;
          }
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - itmpara_tooltip is ") + R.str((R.bool(($.itmpara_tooltip != null)) ? "set" : "not set"))));
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - itmpara_tooltip is ") + R.str((R.bool(!R.bool($.itmpara_tooltip)) ? "empty" : "not empty"))));
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - itmpara_tooltip type: ") + R.str(c.f.gettype($.itmpara_tooltip))));
          if (R.bool(!R.bool(c.f.is_array($.itmpara_tooltip)))) {
            $.itmpara_tooltip = R.dict([
              "AddDamageRaw", R.dict([
                "title", "⟪002648⟫",
                "format", "{value}",
                "suffix", "",
                "color", "red",
                "condition", function rule_closure_include_game_itmpara_tooltip_func_php_166(..._args) {
                  const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
                  return true;
                  return null;
                }
              ]),
              "AddDamagePercentage", R.dict([
                "title", "⟪002648⟫",
                "format", "{value}",
                "suffix", "%",
                "color", "red",
                "condition", function rule_closure_include_game_itmpara_tooltip_func_php_173(..._args) {
                  const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
                  return true;
                  return null;
                }
              ]),
              "lore", R.dict([
                "title", "",
                "format", "{value}",
                "suffix", "",
                "color", "lore",
                "condition", function rule_closure_include_game_itmpara_tooltip_func_php_180(..._args) {
                  const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
                  return true;
                  return null;
                }
              ])
            ]);
            R.modify(R.slot($, "debug_info"), ".", "\r\n - Created default itmpara_tooltip array");
          }
          R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Available tooltip config keys: ") + R.str(c.f.implode(", ", c.f.array_keys($.itmpara_tooltip)))));
          R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\n - Direct match check: isset($itmpara_tooltip['" + R.str($.key) + "']) = ")) + R.str((R.bool((R.lookup($.itmpara_tooltip, $.key) != null)) ? "true" : "false"))));
          if (R.bool((R.lookup($.itmpara_tooltip, $.key) != null))) {
            R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key: " + R.str($.key)));
            $.config = R.copy(R.at($.itmpara_tooltip, $.key));
          } else {
            $.ucfirstKey = R.copy(c.f.ucfirst($.key));
            R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\n - Ucfirst match check: isset($itmpara_tooltip['" + R.str($.ucfirstKey) + "']) = ")) + R.str((R.bool((R.lookup($.itmpara_tooltip, $.ucfirstKey) != null)) ? "true" : "false"))));
            if (R.bool((R.lookup($.itmpara_tooltip, $.ucfirstKey) != null))) {
              R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key (ucfirst): " + R.str($.key) + " -> " + R.str($.ucfirstKey)));
              $.config = R.copy(R.at($.itmpara_tooltip, $.ucfirstKey));
            } else {
              $.upperKey = R.copy(c.f.strtoupper($.key));
              R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\n - Uppercase match check: isset($itmpara_tooltip['" + R.str($.upperKey) + "']) = ")) + R.str((R.bool((R.lookup($.itmpara_tooltip, $.upperKey) != null)) ? "true" : "false"))));
              if (R.bool((R.lookup($.itmpara_tooltip, $.upperKey) != null))) {
                R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key (uppercase): " + R.str($.key) + " -> " + R.str($.upperKey)));
                $.config = R.copy(R.at($.itmpara_tooltip, $.upperKey));
              } else {
                $.lowerKey = R.copy(c.f.strtolower($.key));
                R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\n - Lowercase match check: isset($itmpara_tooltip['" + R.str($.lowerKey) + "']) = ")) + R.str((R.bool((R.lookup($.itmpara_tooltip, $.lowerKey) != null)) ? "true" : "false"))));
                if (R.bool((R.lookup($.itmpara_tooltip, $.lowerKey) != null))) {
                  R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key (lowercase): " + R.str($.key) + " -> " + R.str($.lowerKey)));
                  $.config = R.copy(R.at($.itmpara_tooltip, $.lowerKey));
                } else {
                  $.camelKey = R.copy(c.f.preg_replace_callback("/(^|_)([a-z])/", function rule_closure_include_game_itmpara_tooltip_func_php_221(..._args) {
                    const $ = R.bindArgs(R.scope(), _args, ["matches"]);
                    return c.f.strtoupper(R.at($.matches, 2));
                    return null;
                  }, $.key));
                  R.modify(R.slot($, "debug_info"), ".", (R.str(("\r\n - CamelCase match check: isset($itmpara_tooltip['" + R.str($.camelKey) + "']) = ")) + R.str((R.bool((R.lookup($.itmpara_tooltip, $.camelKey) != null)) ? "true" : "false"))));
                  if (R.bool((R.lookup($.itmpara_tooltip, $.camelKey) != null))) {
                    R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key (camelCase): " + R.str($.key) + " -> " + R.str($.camelKey)));
                    $.config = R.copy(R.at($.itmpara_tooltip, $.camelKey));
                  } else {
                    $.found = false;
                    const _loop3Source = c.f.array_keys($.itmpara_tooltip);
                    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
                      c.tick();
                      $.configKey = R.copy(_loop3Source[_loop3Key]);
                      if (R.bool(R.eq(c.f.strcasecmp($.configKey, $.key), 0, true))) {
                        R.modify(R.slot($, "debug_info"), ".", ("\r\n - Found tooltip config for key (strcasecmp): " + R.str($.key) + " -> " + R.str($.configKey)));
                        $.config = R.copy(R.at($.itmpara_tooltip, $.configKey));
                        $.found = true;
                        break _loop3;
                      }
                    }
                    if (R.bool(!R.bool($.found))) {
                      R.modify(R.slot($, "debug_info"), ".", ("\r\n - No tooltip config found for key: " + R.str($.key)));
                      continue _loop2;
                    }
                  }
                }
              }
            }
          }
          if (R.bool((R.bool((R.lookup($.config, "condition") != null)) && R.bool(c.f.is_callable(R.at($.config, "condition")))))) {
            $.condition_result = R.copy(c.f.call_user_func(R.at($.config, "condition"), $.item_type, $.value));
            R.modify(R.slot($, "debug_info"), ".", (R.str("\r\n - Condition check result: ") + R.str((R.bool($.condition_result) ? "true" : "false"))));
            if (R.bool(!R.bool($.condition_result))) {
              R.modify(R.slot($, "debug_info"), ".", "\r\n - Skipping due to condition check");
              continue _loop2;
            }
          }
          $.display = (R.str(c.f.str_replace("{value}", $.value, R.at($.config, "format"))) + R.str(R.at($.config, "suffix")));
          R.modify(R.slot($, "debug_info"), ".", ("\r\n - Formatted display: " + R.str($.display)));
          if (R.bool(!R.bool(!R.bool(R.lookup($.config, "color"))))) {
            $.display = ("<span class=\"" + R.str(R.at($.config, "color")) + "\">" + R.str($.display) + "</span>");
            R.modify(R.slot($, "debug_info"), ".", "\r\n - Added color");
          }
          if (R.bool(!R.bool(!R.bool(R.lookup($.config, "title"))))) {
            $.display = (R.str(R.at($.config, "title")) + ": " + R.str($.display));
            R.modify(R.slot($, "debug_info"), ".", "\r\n - Added title");
          }
          R.modify(R.slot($, "tooltip"), ".", (R.str($.display) + R.str("\r")));
          R.modify(R.slot($, "debug_info"), ".", "\r\n - Added to tooltip");
        }
      } else {
        R.modify(R.slot($, "debug_info"), ".", "\r\nSkipping key processing: itmpara is not a valid array or is empty");
      }
      if (R.bool((R.bool(c.f.is_array($.itmpara)) && R.bool((R.lookup($.itmpara, "lore") != null))))) {
        R.modify(R.slot($, "debug_info"), ".", "\r\nProcessing lore key:");
        R.modify(R.slot($, "debug_info"), ".", ("\r\n - Value: " + R.str(R.at($.itmpara, "lore"))));
        R.modify(R.slot($, "tooltip"), ".", (R.str(R.at($.itmpara, "lore")) + R.str("\r")));
        R.modify(R.slot($, "debug_info"), ".", "\r\n - Added lore to tooltip");
      } else {
        R.modify(R.slot($, "debug_info"), ".", "\r\nNo lore key found or itmpara is not an array");
      }
      R.modify(R.slot($, "debug_info"), ".", "\r\n---------- END DEBUG INFO ----------");
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      $.show_debug = false;
      if (R.bool((R.bool((R.bool((R.bool(($.clbpara != null)) && R.bool(c.f.is_array($.clbpara)))) && R.bool((R.lookup($.clbpara, "SetItmparaDebug") != null)))) && R.bool(R.eq(R.at($.clbpara, "SetItmparaDebug"), true, true))))) {
        $.show_debug = true;
      }
      if (R.bool(!R.bool($.tooltip))) {
        if (R.bool($.show_debug)) {
          R.modify(R.slot($, "debug_info"), ".", "\r\nNo tooltip content generated");
          return $.debug_info;
        } else {
          return "";
        }
      }
      if (R.bool($.show_debug)) {
        R.modify(R.slot($, "tooltip"), ".", $.debug_info);
      }
      return c.f.rtrim($.tooltip, "\r");
      return null;
    } finally { R.release($); }
  });
  c.declare("add_itmpara_tooltip_to_item", function rule_add_itmpara_tooltip_to_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["item_name","itmpara","item_type","existing_tooltip"]);
    if (_args.length <= 2) $.item_type = "";
    if (_args.length <= 3) $.existing_tooltip = "";
    $.itmpara_tooltip = R.copy(c.f.parse_itmpara_tooltip($.itmpara, $.item_type));
    if (R.bool(!R.bool($.itmpara_tooltip))) {
      return $.item_name;
    }
    $.tooltip = R.copy((R.bool(!R.bool($.existing_tooltip)) ? $.itmpara_tooltip : (R.str((R.str($.existing_tooltip) + R.str("\r"))) + R.str($.itmpara_tooltip))));
    return ("<span tooltip=\"" + R.str($.tooltip) + "\">" + R.str($.item_name) + "</span>");
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
