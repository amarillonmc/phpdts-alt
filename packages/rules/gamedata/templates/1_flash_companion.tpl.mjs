// BUFFALO · gamedata/templates/1_flash_companion.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(c.f.function_exists("flash_companion")) && R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "flash"))))))) {
    c.emit("<link rel=\"stylesheet\" href=\"gamedata/ruleset/FLASH/flash.css\">\n<div id=\"flash-companion\">\n");
    c.emit(c.f.flash_companion($.pdata));
    c.emit("</div>\n<div id=\"flash-native-dialogs\">");
    c.emit($.flash_native_dialogs);
    c.emit("</div>\n<script src=\"gamedata/ruleset/FLASH/flash.js\" defer></script>\n");
  } else if (R.bool((R.bool(c.f.function_exists("flash_jojo_skill_active")) && R.bool(c.f.flash_jojo_skill_active($.pdata))))) {
    c.emit("<link rel=\"stylesheet\" href=\"gamedata/ruleset/FLASH/flash.css\">\n<div id=\"flash-companion\">\n");
    c.emit(c.f.flash_bigroom_companion($.pdata));
    c.emit("</div>\n<script src=\"gamedata/ruleset/FLASH/flash_bigroom.js\" defer></script>\n");
  } else if (R.bool((R.bool(c.f.function_exists("build_companion_skill_active")) && R.bool(c.f.build_companion_skill_active($.pdata))))) {
    c.emit("<link rel=\"stylesheet\" href=\"gamedata/ruleset/FLASH/flash.css\">\n<div id=\"flash-companion\">\n");
    c.emit(c.f.build_bigroom_companion($.pdata));
    c.emit("</div>\n<script src=\"gamedata/ruleset/FLASH/flash_bigroom.js\" defer></script>\n");
  }
  return 1;
}
