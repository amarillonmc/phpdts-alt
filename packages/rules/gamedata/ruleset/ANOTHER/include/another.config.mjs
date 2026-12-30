// BUFFALO · gamedata/ruleset/ANOTHER/include/another.config.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("another_config", function rule_another_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "config"), c.localStatic("another_config", "config", () => null));
      if (R.bool(!R.eq($.config, null, true))) {
        return $.config;
      }
      $.maps = c.table("ANOTHER/extra/another.config","maps");
      $.edges = c.table("ANOTHER/extra/another.config","edges");
      const _loop1Source = $.maps;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = _loop1Key;
        R.alias(R.slot($, "map"), R.slot(_loop1Source, _loop1Key));
        R.child(R.slot($, "map"), "neighbors").value = R.record();
        R.child(R.slot($, "map"), "drops").value = R.list([
          R.dict(["item", "heal", "stock", 2]),
          R.dict(["item", "stamina", "stock", 2]),
          R.dict(["item", "ammo", "stock", 2]),
          R.dict(["item", "slash", "stock", 1]),
          R.dict(["item", "throw", "stock", 1]),
          R.dict(["item", "armor", "stock", 1]),
          R.dict(["item", "scrap", "stock", 2])
        ]);
      }
      R.remove($, "map");
      const _loop2Source = $.edges;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.edge = R.copy(_loop2Source[_loop2Key]);
        R.child(R.child(R.child(R.slot($, "maps"), R.at($.edge, 0)), "neighbors")).value = R.copy(R.at($.edge, 1));
        R.child(R.child(R.child(R.slot($, "maps"), R.at($.edge, 1)), "neighbors")).value = R.copy(R.at($.edge, 0));
      }
      $.special = c.table("ANOTHER/extra/another.config","special");
      const _loop3Source = $.special;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.id = _loop3Key;
        $.drops = R.copy(_loop3Source[_loop3Key]);
        const _loop4Source = $.drops;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.drop = R.copy(_loop4Source[_loop4Key]);
          R.child(R.child(R.child(R.slot($, "maps"), $.id), "drops")).value = R.dict(["item", R.copy(R.at($.drop, 0)), "name", R.copy(R.at($.drop, 1)), "stock", R.copy(R.at($.drop, 2)), "variant", R.str(R.at($.drop,3))]);
        }
      }
      $.npcbase = c.table("ANOTHER/extra/another.config","npcbase");
      _loop5: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        const _loop6Source = R.dict(["itm", "", "itmk", "", "itme", 0, "itms", 0, "itmsk", "", "itmpara", R.record()]);
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.field = _loop6Key;
          $.value = R.copy(_loop6Source[_loop6Key]);
          R.child(R.slot($, "npcbase"), (R.str($.field) + R.str($.i))).value = R.copy($.value);
        }
      }
      $.roles = c.table("ANOTHER/extra/another.config","roles");
      $.npc_templates = R.record();
      const _loop7Source = $.roles;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.role = _loop7Key;
        $.spec = R.copy(_loop7Source[_loop7Key]);
        $.npc = R.copy(c.f.array_merge($.npcbase, R.dict([
          "type", R.copy(R.at($.spec, 0)),
          "name", R.copy(R.at($.spec, 1)),
          "mhp", R.copy(R.at($.spec, 2)),
          "hp", R.copy(R.at($.spec, 2)),
          "att", R.copy(R.at($.spec, 3)),
          "def", R.copy(R.at($.spec, 4)),
          "wepk", R.copy(R.at($.spec, 5)),
          "wepe", R.copy(R.at($.spec, 6)),
          "wep", R.copy(R.at($.spec, 7)),
          "weps", R.copy((R.bool(R.eq(R.at($.spec, 5), "WC", true)) ? 99 : 1))
        ])));
        R.child(R.slot($, "npc"), "weppara").value = R.dict(["another", R.dict(["id", (R.str("npc_") + R.str($.role)), "wear", 0, "ammo", 999, "tier", 1, "effects", R.record()])]);
        R.child(R.slot($, "npc"), "clbpara").value = R.dict([
          "another", R.dict([
            "npc_role", R.copy($.role),
            "display_name", R.copy(R.at($.spec, 1)),
            "description", R.copy(R.at($.spec, 8)),
            "talents", R.record(),
            "portrait", (R.str((R.str("gamedata/ruleset/ANOTHER/img/") + R.str($.role))) + R.str(".svg"))
          ])
        ]);
        R.child(R.slot($, "npc_templates"), $.role).value = R.copy($.npc);
      }
      $.npc_spawns = R.record();
      const _loop8Source = c.f.range(2, 18);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.map = R.copy(_loop8Source[_loop8Key]);
        R.child(R.slot($, "npc_spawns")).value = R.dict(["template", "grunt", "pls", R.copy($.map), "count", 2]);
      }
      const _loop9Source = R.list([3, 5, 6, 7, 9, 10, 15, 16]);
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.map = R.copy(_loop9Source[_loop9Key]);
        R.child(R.slot($, "npc_spawns")).value = R.dict(["template", "elite", "pls", R.copy($.map), "count", 1]);
      }
      R.child(R.slot($, "npc_spawns")).value = R.dict(["template", "hunter", "pls", 12, "count", 1]);
      R.child(R.slot($, "npc_spawns")).value = R.dict(["template", "poisoner", "pls", 11, "count", 1]);
      R.child(R.slot($, "npc_spawns")).value = R.dict(["template", "engineer", "pls", 8, "count", 1]);
      $.reinforcements = R.dict([900, R.record(), 1800, R.record()]);
      const _loop10Source = R.list([3, 5, 6, 7, 8, 9, 10, 11]);
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.map = R.copy(_loop10Source[_loop10Key]);
        R.child(R.child(R.slot($, "reinforcements"), 900)).value = R.dict(["template", "grunt", "pls", R.copy($.map), "count", 1]);
      }
      const _loop11Source = R.list([2, 5, 7, 8, 9, 10]);
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.map = R.copy(_loop11Source[_loop11Key]);
        R.child(R.child(R.slot($, "reinforcements"), 1800)).value = R.dict(["template", "elite", "pls", R.copy($.map), "count", 1]);
      }
      $.config = R.dict([
        "name", "AN:OTHER",
        "maps", R.copy($.maps),
        "edges", R.copy($.edges),
        "start_map", 1,
        "zones", R.dict([
          600, R.list([13, 17, 18]),
          1200, R.list([14, 15, 16]),
          1800, R.list([4, 11, 12]),
          2400, R.list([3, 6, 9]),
          3000, R.list([5, 10]),
          3300, R.list([7, 8]),
          3600, R.list([2]),
          3900, R.list([1])
        ]),
        "zone_warning", 120,
        "entry_close", 600,
        "deadline", 3900,
        "npc_templates", R.copy($.npc_templates),
        "npc_spawns", R.copy($.npc_spawns),
        "npc_reinforcements", R.copy($.reinforcements),
        "mirrors", R.dict([
          "spawn_at", 1200,
          "count", 3,
          "armor", "armor_mid",
          "loadouts", R.dict(["slash", R.dict(["item", "slash_mid", "name", "⟪007323⟫"]), "gun", R.dict(["item", "gun_mid", "name", "⟪007321⟫"]), "throw", R.dict(["item", "throw_mid", "name", "⟪007324⟫"])])
        ]),
        "wild_traps", R.list([
          R.dict(["pls", 4, "item", "trap_alarm"]),
          R.dict(["pls", 8, "item", "trap_hazard"]),
          R.dict(["pls", 11, "item", "trap_slow"]),
          R.dict(["pls", 14, "item", "trap_alarm"]),
          R.dict(["pls", 18, "item", "trap_combo"])
        ]),
        "discovery", R.dict(["player", 55, "npc", 70, "item", 70, "corpse", 65, "trap", 40, "balloon", 60, "noise_lifetime", 60, "trail_lifetime", 90]),
        "action", R.dict([
          "move_sp", 15,
          "search_sp", 10,
          "attack_sp", 5,
          "cooldown_ms", 900,
          "rest_hp_fraction_per_second", R.arithmetic(1, "/", 600),
          "rest_sp_fraction_per_second", R.arithmetic(1, "/", 300)
        ]),
        "weather_schedule", R.dict([0, 0, 600, 3, 1200, 2, 1800, 4, 2400, 0, 3000, 8, 3300, 2, 3600, 0]),
        "weather_effects", R.dict([
          0, R.dict(["name", "⟪003275⟫", "discovery", 1.0]),
          2, R.dict(["name", "⟪003277⟫", "discovery", 1.0]),
          3, R.dict(["name", "⟪003278⟫", "discovery", 0.9]),
          4, R.dict(["name", "⟪003279⟫", "discovery", 0.8]),
          8, R.dict(["name", "⟪003283⟫", "discovery", 0.75])
        ]),
        "combat", R.dict([
          "growth_per_level", 0.025,
          "shot_hit", 90,
          "slash_hit", 95,
          "slash_variance", R.list([0.95, 1.05]),
          "wear_per_hit", 2,
          "earth_actions", 3,
          "earth_cooldown", 6,
          "flurry_chance", 20,
          "poison_interval", 5,
          "poison_duration", 20,
          "poison_percent", 5,
          "talent_priority", R.dict(["sure_hit_before_evade", true, "sky_before_earth", true])
        ]),
        "economy", R.dict([
          "start_money", 300,
          "start_rep", 0,
          "fortune_money", 20,
          "rewards", R.dict([
            "grunt", R.dict(["money", 40, "rep", 5]),
            "elite", R.dict(["money", 120, "rep", 25]),
            "hunter", R.dict(["money", 200, "rep", 80]),
            "poisoner", R.dict(["money", 200, "rep", 80]),
            "engineer", R.dict(["money", 200, "rep", 80]),
            "mirror", R.dict(["money", 180, "rep", 60]),
            "player", R.dict(["money", 120, "rep", 30])
          ])
        ]),
        "story", R.dict([
          "intro", R.list(["⟪007325⟫", "⟪007326⟫", "⟪007327⟫", "⟪007328⟫"]),
          "survival", R.list(["⟪007329⟫", "⟪007330⟫", "⟪007331⟫"]),
          "escape", R.list(["⟪007332⟫", "⟪007333⟫", "⟪007334⟫"]),
          "timeout", R.list(["⟪007335⟫", "⟪007336⟫"]),
          "death", R.list(["⟪007337⟫"])
        ])
      ]);
      return $.config;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
