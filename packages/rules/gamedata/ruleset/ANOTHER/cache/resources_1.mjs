// BUFFALO · gamedata/ruleset/ANOTHER/cache/resources_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/cache/resources_1.php")), $, false, true);
  c.include((R.str(c.f.dirname("/gamedata/ruleset/ANOTHER/cache")) + R.str("/include/another.config.php")), $, true, true);
  $.another_resource_config = R.copy(c.f.another_config());
  $.plsinfo = c.table("ANOTHER/resources_1","plsinfo");
  $.areainfo = c.table("ANOTHER/resources_1","areainfo");
  $.xyinfo = c.table("ANOTHER/resources_1","xyinfo");
  const _loop1Source = R.at($.another_resource_config, "maps");
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.another_map_id = _loop1Key;
    $.another_map = R.copy(_loop1Source[_loop1Key]);
    R.child(R.slot($, "plsinfo"), $.another_map_id).value = R.copy(R.at($.another_map, "name"));
    R.child(R.slot($, "areainfo"), $.another_map_id).value = R.copy(R.at($.another_map, "description"));
    R.child(R.slot($, "xyinfo"), $.another_map_id).value = R.copy(c.f.str_pad(R.str($.another_map_id), 2, "0", c.constant("STR_PAD_LEFT")));
  }
  $.gstate = c.table("ANOTHER/resources_1","gstate");
  $.gwin = c.table("ANOTHER/resources_1","gwin");
  $.clubinfo = c.table("ANOTHER/resources_1","clubinfo");
  $.typeinfo = c.table("ANOTHER/resources_1","typeinfo");
  $.npcchat = R.copy(($.killmsginfo = R.copy(($.lwinfo = R.record()))));
  const _loop2Source = R.at($.another_resource_config, "npc_templates");
  _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
    c.tick();
    $.another_role = _loop2Key;
    $.another_npc = R.copy(_loop2Source[_loop2Key]);
    R.child(R.slot($, "typeinfo"), R.at($.another_npc, "type")).value = R.copy(R.at($.another_npc, "name"));
    R.child(R.slot($, "killmsginfo"), R.at($.another_npc, "type")).value = "⟪007126⟫";
    R.child(R.slot($, "lwinfo"), R.at($.another_npc, "type")).value = "⟪007127⟫";
  }
  $.hidding_typelist = R.copy(($.sentinel_typelist = R.copy(($.deepzones = R.copy(($.depots = R.copy(($.hplsinfo = R.record()))))))));
  $.shops = c.table("ANOTHER/resources_1","shops");
  $.hospitals = c.table("ANOTHER/resources_1","hospitals");
  $.rswtharr = c.table("ANOTHER/resources_1","rswtharr");
  R.child(R.slot($, "stateinfo"), 5).value = "⟪007121⟫";
  R.child(R.slot($, "stateinfo"), 6).value = "⟪007122⟫";
  R.child(R.slot($, "stateinfo"), 42).value = "⟪007122⟫";
  $.apose = R.copy(($.atac = R.record()));
  R.remove($, "another_resource_config");
  R.remove($, "another_map_id");
  R.remove($, "another_map");
  R.remove($, "another_role");
  R.remove($, "another_npc");
  return 1;
}
