// BUFFALO · gamedata/ruleset/ruleset_config.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("ruleset_config_entry_is_valid", function rule_ruleset_config_entry_is_valid(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["config"]);
    return (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(c.f.is_array($.config)) && R.bool((R.lookup($.config, "name") != null)))) && R.bool(c.f.is_string(R.at($.config, "name"))))) && R.bool((R.lookup($.config, "description") != null)))) && R.bool(c.f.is_string(R.at($.config, "description"))))) && R.bool((R.lookup($.config, "credits_cost") != null)))) && R.bool(c.f.is_numeric(R.at($.config, "credits_cost"))))) && R.bool(c.f.array_key_exists("admin_free", $.config)));
    return null;
  });
  c.declare("get_ruleset_config", function rule_get_ruleset_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id"]);
    if (_args.length <= 0) $.ruleset_id = null;
    try {
      R.alias(R.slot($, "ruleset_enabled"), R.slot(c.globals, "ruleset_enabled"));
      R.alias(R.slot($, "ruleset_definitions"), R.slot(c.globals, "ruleset_definitions"));
      $.local_ruleset_enabled = !R.bool(!R.bool($.ruleset_enabled));
      if (R.bool((R.bool(($.ruleset_definitions != null)) && R.bool(c.f.is_array($.ruleset_definitions))))) {
        $.local_ruleset_config = R.copy($.ruleset_definitions);
      } else {
        $.local_ruleset_config = R.dict([
          "ACBRA_2009", R.dict([
            "name", "⟪010949⟫",
            "description", "⟪010950⟫",
            "credits_cost", 100,
            "admin_free", true,
            "avatar_config", R.dict([
              "use_ruleset_avatars", true,
              "avatar_path", "./gamedata/ruleset/ACBRA_2009/img/",
              "male_avatars", 43,
              "female_avatars", 43,
              "npc_avatars", R.dict([
                1, "n_1.gif",
                11, "n_11.gif",
                12, "n_12.gif",
                13, "n_13.gif",
                14, "n_14.gif",
                15, "n_15.gif",
                16, "n_16.gif",
                17, "n_17.gif",
                18, "n_18.gif",
                81, "n_81.gif",
                82, "n_82.gif",
                83, "n_83.gif",
                84, "n_84.gif",
                85, "n_85.gif",
                86, "n_86.gif",
                87, "n_87.gif",
                90, "n_90.gif"
              ])
            ])
          ]),
          "ACDTS_2011", R.dict([
            "name", "⟪010953⟫",
            "description", "⟪010954⟫",
            "credits_cost", 150,
            "admin_free", true,
            "avatar_config", R.dict([
              "use_ruleset_avatars", true,
              "avatar_path", "./gamedata/ruleset/ACDTS_2011/img/",
              "male_avatars", 21,
              "female_avatars", 21,
              "npc_avatars", R.dict([
                1, "n_1.gif",
                2, "n_2.gif",
                3, "n_3.gif",
                4, "n_4.gif",
                5, "n_5.gif",
                6, "n_6.gif",
                11, "n_11.gif",
                12, "n_12.gif",
                13, "n_13.gif",
                14, "n_14.gif",
                21, "n_21.gif",
                22, "n_22.gif",
                23, "n_23.gif",
                24, "n_24.gif",
                31, "n_31.gif",
                32, "n_32.gif",
                33, "n_33.gif",
                41, "n_41.gif",
                42, "n_42.gif",
                43, "n_43.gif",
                51, "n_51.gif",
                91, "n_91.gif",
                92, "n_92.gif",
                93, "n_93.gif",
                94, "n_94.gif"
              ])
            ])
          ]),
          "ACDTS_298SP4", R.dict([
            "name", "⟪010957⟫",
            "description", "⟪010958⟫",
            "credits_cost", 200,
            "admin_free", true,
            "avatar_config", R.dict([
              "use_ruleset_avatars", true,
              "avatar_path", "./gamedata/ruleset/ACDTS_298SP4/img/",
              "male_avatars", 22,
              "female_avatars", 21,
              "npc_avatars", R.dict([
                1, "n_1.gif",
                2, "n_2.gif",
                3, "n_3.gif",
                4, "n_4.gif",
                5, "n_5.gif",
                6, "n_6.gif",
                7, "n_7.gif",
                9, "n_9.gif",
                11, "n_11.gif",
                12, "n_12.gif",
                13, "n_13.gif",
                14, "n_14.gif",
                21, "n_21.gif",
                22, "n_22.gif",
                23, "n_23.gif",
                24, "n_24.gif",
                31, "n_31.gif",
                32, "n_32.gif",
                33, "n_33.gif",
                41, "n_41.gif",
                42, "n_42.gif",
                43, "n_43.gif",
                51, "n_51.gif",
                52, "n_52.gif",
                61, "n_61.gif",
                62, "n_62.gif",
                63, "n_63.gif",
                64, "n_64.gif",
                65, "n_65.gif",
                66, "n_66.gif",
                81, "n_81.gif",
                82, "n_82.gif",
                83, "n_83.gif",
                91, "n_91.gif",
                92, "n_92.gif",
                93, "n_93.gif",
                94, "n_94.gif",
                95, "n_95.gif",
                96, "n_96.gif",
                98, "n_98.gif"
              ])
            ])
          ]),
          "ACDTS_298SP4_AR", R.dict([
            "name", "ACDTS298 ALL RANDOM",
            "description", "⟪010964⟫",
            "credits_cost", 300,
            "admin_free", true,
            "avatar_config", R.dict([
              "use_ruleset_avatars", true,
              "avatar_path", "./gamedata/ruleset/ACDTS_298SP4_AR/img/",
              "male_avatars", 22,
              "female_avatars", 21,
              "npc_avatars", R.dict([
                1, "n_1.gif",
                2, "n_2.gif",
                3, "n_3.gif",
                4, "n_4.gif",
                5, "n_5.gif",
                6, "n_6.gif",
                7, "n_7.gif",
                9, "n_9.gif",
                11, "n_11.gif",
                12, "n_12.gif",
                13, "n_13.gif",
                14, "n_14.gif",
                21, "n_21.gif",
                22, "n_22.gif",
                23, "n_23.gif",
                24, "n_24.gif",
                31, "n_31.gif",
                32, "n_32.gif",
                33, "n_33.gif",
                41, "n_41.gif",
                42, "n_42.gif",
                43, "n_43.gif",
                51, "n_51.gif",
                52, "n_52.gif",
                61, "n_61.gif",
                62, "n_62.gif",
                63, "n_63.gif",
                64, "n_64.gif",
                65, "n_65.gif",
                66, "n_66.gif",
                81, "n_81.gif",
                82, "n_82.gif",
                83, "n_83.gif",
                91, "n_91.gif",
                92, "n_92.gif",
                93, "n_93.gif",
                94, "n_94.gif",
                95, "n_95.gif",
                96, "n_96.gif",
                98, "n_98.gif"
              ])
            ])
          ])
        ]);
      }
      if (R.bool(!R.bool($.local_ruleset_enabled))) {
        return false;
      }
      const _loop1Source = $.local_ruleset_config;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.local_ruleset_id = _loop1Key;
        $.local_config = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(c.f.ruleset_config_entry_is_valid($.local_config)))) {
          R.remove($.local_ruleset_config, $.local_ruleset_id);
        }
      }
      if (R.bool(R.eq($.ruleset_id, null, true))) {
        return $.local_ruleset_config;
      }
      if (R.bool((R.bool(!R.bool(c.f.is_string($.ruleset_id))) && R.bool(!R.bool(c.f.is_int($.ruleset_id)))))) {
        return false;
      }
      return (R.bool((R.lookup($.local_ruleset_config, $.ruleset_id) != null)) ? R.at($.local_ruleset_config, $.ruleset_id) : false);
      return null;
    } finally { R.release($); }
  });
  c.declare("can_create_ruleset_room", function rule_can_create_ruleset_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","user_data"]);
    $.config = R.copy(c.f.get_ruleset_config($.ruleset_id));
    if (R.bool((R.bool(!R.bool(c.f.is_array($.user_data))) || R.bool(!R.bool(c.f.ruleset_config_entry_is_valid($.config)))))) {
      return false;
    }
    $.groupid = R.copy((R.bool((R.bool((R.lookup($.user_data, "groupid") != null)) && R.bool(c.f.is_scalar(R.at($.user_data, "groupid"))))) ? c.f.intval(R.at($.user_data, "groupid")) : 0));
    $.credits2 = R.copy((R.bool((R.bool((R.lookup($.user_data, "credits2") != null)) && R.bool(c.f.is_scalar(R.at($.user_data, "credits2"))))) ? c.f.intval(R.at($.user_data, "credits2")) : 0));
    $.credits_cost = R.copy(c.f.max(0, c.f.intval(R.at($.config, "credits_cost"))));
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.config, "admin_free")))) && R.bool((R.cmp($.groupid, 2) >= 0))))) {
      return true;
    }
    return (R.cmp($.credits2, $.credits_cost) >= 0);
    return null;
  });
  c.declare("get_ruleset_resource_path", function rule_get_ruleset_resource_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","resource_type"]);
    if (R.bool(!R.bool($.ruleset_id))) {
      return false;
    }
    $.base_path = (R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/"))) + R.str($.ruleset_id))) + R.str("/"));
    const _loop2Test = $.resource_type;
    _loop2: switch (true) {
      case R.eq(_loop2Test, "cache"): {
        return (R.str($.base_path) + R.str("cache/"));
      }
      case R.eq(_loop2Test, "img"): {
        return (R.str($.base_path) + R.str("img/"));
      }
      case R.eq(_loop2Test, "include"): {
        return (R.str($.base_path) + R.str("include/"));
      }
      default: {
        return $.base_path;
      }
    }
    return null;
  });
  c.declare("ruleset_resource_exists", function rule_ruleset_resource_exists(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","filename","resource_type"]);
    if (_args.length <= 2) $.resource_type = "cache";
    $.path = R.copy(c.f.get_ruleset_resource_path($.ruleset_id, $.resource_type));
    if (R.bool(!R.bool($.path))) {
      return false;
    }
    return c.f.file_exists((R.str($.path) + R.str($.filename)));
    return null;
  });
  c.declare("get_ruleset_avatar_path", function rule_get_ruleset_avatar_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id","avatar_type","avatar_id"]);
    if (_args.length <= 2) $.avatar_id = null;
    return c.f.get_configured_avatar_path(c.f.get_ruleset_config($.ruleset_id), $.avatar_type, $.avatar_id);
    return null;
  });
  c.declare("get_configured_avatar_path", function rule_get_configured_avatar_path(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["config","avatar_type","avatar_id"]);
    if (_args.length <= 2) $.avatar_id = null;
    if (R.bool(!R.bool(R.lookup(R.lookup($.config, "avatar_config", true), "use_ruleset_avatars")))) {
      return false;
    }
    $.avatar_config = R.copy(R.at($.config, "avatar_config"));
    $.base_path = R.copy(R.at($.avatar_config, "avatar_path"));
    const _loop3Test = $.avatar_type;
    _loop3: switch (true) {
      case R.eq(_loop3Test, "male"): {
        if (R.bool((R.bool((R.bool(!R.eq($.avatar_id, null, true)) && R.bool((R.cmp($.avatar_id, 0) >= 0)))) && R.bool((R.cmp($.avatar_id, R.at($.avatar_config, "male_avatars")) < 0))))) {
          return (R.str($.base_path) + R.str(("m_" + R.str($.avatar_id) + ".gif")));
        }
        break _loop3;
      }
      case R.eq(_loop3Test, "female"): {
        if (R.bool((R.bool((R.bool(!R.eq($.avatar_id, null, true)) && R.bool((R.cmp($.avatar_id, 0) >= 0)))) && R.bool((R.cmp($.avatar_id, R.at($.avatar_config, "female_avatars")) < 0))))) {
          return (R.str($.base_path) + R.str(("f_" + R.str($.avatar_id) + ".gif")));
        }
        break _loop3;
      }
      case R.eq(_loop3Test, "npc"): {
        if (R.bool((R.bool(!R.eq($.avatar_id, null, true)) && R.bool((R.lookup(R.lookup($.avatar_config, "npc_avatars", true), $.avatar_id) != null))))) {
          return (R.str($.base_path) + R.str(R.at(R.at($.avatar_config, "npc_avatars"), $.avatar_id)));
        }
        break _loop3;
      }
      case R.eq(_loop3Test, "special"): {
        if (R.bool((R.bool(!R.eq($.avatar_id, null, true)) && R.bool((R.lookup(R.lookup($.avatar_config, "special_avatars", true), $.avatar_id) != null))))) {
          return (R.str($.base_path) + R.str(R.at(R.at($.avatar_config, "special_avatars"), $.avatar_id)));
        }
        break _loop3;
      }
    }
    return false;
    return null;
  });
  c.declare("ruleset_uses_custom_avatars", function rule_ruleset_uses_custom_avatars(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id"]);
    $.config = R.copy(c.f.get_ruleset_config($.ruleset_id));
    return (R.bool((R.bool($.config) && R.bool((R.lookup($.config, "avatar_config") != null)))) && R.bool(R.at(R.at($.config, "avatar_config"), "use_ruleset_avatars")));
    return null;
  });
  c.declare("get_ruleset_avatar_limits", function rule_get_ruleset_avatar_limits(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ruleset_id"]);
    $.config = R.copy(c.f.get_ruleset_config($.ruleset_id));
    if (R.bool((R.bool((R.bool(!R.bool($.config)) || R.bool(!R.bool(R.lookup(R.lookup($.config, "avatar_config", true), "use_ruleset_avatars"))))) || R.bool((R.bool(!R.bool(R.lookup(R.lookup($.config, "avatar_config", true), "male_avatars"))) && R.bool(!R.bool(R.lookup(R.lookup($.config, "avatar_config", true), "female_avatars")))))))) {
      return false;
    }
    return R.dict(["male", R.copy(R.at(R.at($.config, "avatar_config"), "male_avatars")), "female", R.copy(R.at(R.at($.config, "avatar_config"), "female_avatars"))]);
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  R.alias(R.slot($, "ruleset_enabled"), R.slot(c.globals, "ruleset_enabled"));
  R.alias(R.slot($, "ruleset_config"), R.slot(c.globals, "ruleset_config"));
  R.alias(R.slot($, "ruleset_definitions"), R.slot(c.globals, "ruleset_definitions"));
  $.ruleset_enabled = true;
  $.ruleset_config = R.dict([
    "FLASH", R.dict([
      "name", "⟪010935⟫",
      "description", "⟪010936⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.record(),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 2,
      "avatar_config", R.dict(["use_ruleset_avatars", false]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "ELEVATOR", R.dict([
      "name", "⟪010937⟫",
      "description", "⟪010938⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict(["hp_limit", 400, "sp_limit", 400, "money", 300]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 2,
      "avatar_config", R.dict(["use_ruleset_avatars", false]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "FCG", R.dict([
      "name", "⟪010939⟫",
      "description", "⟪010940⟫",
      "credits_cost", 0,
      "admin_free", true,
      "initial_setup", R.record(),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict(["use_ruleset_avatars", false]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "BUILD", R.dict([
      "name", "⟪010941⟫",
      "description", "⟪010942⟫",
      "credits_cost", 0,
      "admin_free", true,
      "initial_setup", R.record(),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict(["use_ruleset_avatars", false]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "ANOTHER", R.dict([
      "name", "AN:OTHER",
      "description", "⟪010943⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict(["hp_limit", 400, "sp_limit", 400, "base_exp", 9, "money", 300]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict(["use_ruleset_avatars", false, "avatar_path", "./img/", "male_avatars", 0, "female_avatars", 0, "npc_avatars", R.record(), "special_avatars", R.record()]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "YELLOWKNIFE", R.dict([
      "name", "YELLOWKNIFE",
      "description", "⟪010944⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 20,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "YELLOWKNIFE", "ruleset_name", "YELLOWKNIFE"])
      ]),
      "override_modules", R.record(),
      "title_system", 2,
      "club_skills", 2,
      "avatar_config", R.dict(["use_ruleset_avatars", false, "avatar_path", "./img/", "male_avatars", 0, "female_avatars", 0, "npc_avatars", R.record(), "special_avatars", R.record()]),
      "story_config", R.dict(["opening_story", "⟪010945⟫", "ending_story", "⟪010946⟫"])
    ]),
    "LAIKAADVENT", R.dict([
      "name", "⟪010605⟫ / Laika Advent",
      "description", "⟪010947⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 20,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "LAIKAADVENT", "ruleset_name", "⟪010605⟫", "dialogue", "laika_intro"])
      ]),
      "override_modules", R.list(["laika_advent"]),
      "title_system", 2,
      "club_skills", 2,
      "avatar_config", R.dict(["use_ruleset_avatars", false, "avatar_path", "./img/", "male_avatars", 0, "female_avatars", 0, "npc_avatars", R.record(), "special_avatars", R.record()]),
      "story_config", R.dict(["opening_story", "", "ending_story", ""])
    ]),
    "RAIDCAGEDBIRD", R.dict([
      "name", "⟪010840⟫",
      "description", "⟪010948⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 20,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "RAIDCAGEDBIRD", "ruleset_name", "⟪010840⟫", "raid_mode", true])
      ]),
      "override_modules", R.list(["raid_caged_bird"]),
      "title_system", 2,
      "club_skills", 2,
      "avatar_config", R.dict([
        "use_ruleset_avatars", true,
        "avatar_path", "gamedata/ruleset/RAIDCAGEDBIRD/img/",
        "male_avatars", 0,
        "female_avatars", 0,
        "npc_avatars", R.dict([201, "n_201.png", 202, "n_202.png", 203, "n_203.png"]),
        "special_avatars", R.dict(["raid_boss", "n_201.png", "raid_boss_charging", "n_203.png", "raid_container", "n_202.png", "raid_container_open", "n_202.png"])
      ]),
      "story_config", R.dict(["opening_story", "RAIDCAGEDBIRD", "ending_story", "RAIDCAGEDBIRD"])
    ]),
    "ACBRA_2009", R.dict([
      "name", "⟪010949⟫",
      "description", "⟪010950⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 500,
        "sp_limit", 800,
        "base_exp", 9,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "ACBRA_2009", "ruleset_name", "⟪010949⟫"])
      ]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict([
        "use_ruleset_avatars", true,
        "avatar_path", "./gamedata/ruleset/ACBRA_2009/img/",
        "male_avatars", 43,
        "female_avatars", 43,
        "npc_avatars", R.dict([
          1, "n_1.gif",
          11, "n_11.gif",
          12, "n_12.gif",
          13, "n_13.gif",
          14, "n_14.gif",
          15, "n_15.gif",
          16, "n_16.gif",
          17, "n_17.gif",
          18, "n_18.gif",
          81, "n_81.gif",
          82, "n_82.gif",
          83, "n_83.gif",
          84, "n_84.gif",
          85, "n_85.gif",
          86, "n_86.gif",
          87, "n_87.gif",
          90, "n_90.gif"
        ]),
        "special_avatars", R.dict(["boss", "boss.gif", "army", "army1.gif", "question", "question.gif"])
      ]),
      "story_config", R.dict(["opening_story", "⟪010951⟫", "ending_story", "⟪010952⟫"])
    ]),
    "ACDTS_2011", R.dict([
      "name", "⟪010953⟫",
      "description", "⟪010954⟫",
      "credits_cost", 1,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 9,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "ACDTS_2011", "ruleset_name", "⟪010953⟫"])
      ]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict([
        "use_ruleset_avatars", true,
        "avatar_path", "./gamedata/ruleset/ACDTS_2011/img/",
        "male_avatars", 21,
        "female_avatars", 21,
        "npc_avatars", R.dict([
          1, "n_1.gif",
          2, "n_2.gif",
          3, "n_3.gif",
          4, "n_4.gif",
          5, "n_5.gif",
          6, "n_6.gif",
          11, "n_11.gif",
          12, "n_12.gif",
          13, "n_13.gif",
          14, "n_14.gif",
          21, "n_21.gif",
          22, "n_22.gif",
          23, "n_23.gif",
          24, "n_24.gif",
          31, "n_31.gif",
          32, "n_32.gif",
          33, "n_33.gif",
          41, "n_41.gif",
          42, "n_42.gif",
          43, "n_43.gif",
          51, "n_51.gif",
          91, "n_91.gif",
          92, "n_92.gif",
          93, "n_93.gif",
          94, "n_94.gif"
        ]),
        "special_avatars", R.dict(["star", "STAR.gif", "question", "question.gif"])
      ]),
      "story_config", R.dict(["opening_story", "⟪010955⟫", "ending_story", "⟪010956⟫"])
    ]),
    "ACDTS_298SP4", R.dict([
      "name", "⟪010957⟫",
      "description", "⟪010958⟫",
      "credits_cost", 5,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 9,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "ACDTS_298SP4", "ruleset_name", "⟪010957⟫"])
      ]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict([
        "use_ruleset_avatars", true,
        "avatar_path", "./gamedata/ruleset/ACDTS_298SP4/img/",
        "male_avatars", 22,
        "female_avatars", 21,
        "npc_avatars", R.dict([
          1, "n_1.gif",
          2, "n_2.gif",
          3, "n_3.gif",
          4, "n_4.gif",
          5, "n_5.gif",
          6, "n_6.gif",
          7, "n_7.gif",
          9, "n_9.gif",
          11, "n_11.gif",
          12, "n_12.gif",
          13, "n_13.gif",
          14, "n_14.gif",
          21, "n_21.gif",
          22, "n_22.gif",
          23, "n_23.gif",
          24, "n_24.gif",
          31, "n_31.gif",
          32, "n_32.gif",
          33, "n_33.gif",
          41, "n_41.gif",
          42, "n_42.gif",
          43, "n_43.gif",
          51, "n_51.gif",
          52, "n_52.gif",
          61, "n_61.gif",
          62, "n_62.gif",
          63, "n_63.gif",
          64, "n_64.gif",
          65, "n_65.gif",
          66, "n_66.gif",
          81, "n_81.gif",
          82, "n_82.gif",
          83, "n_83.gif",
          91, "n_91.gif",
          92, "n_92.gif",
          93, "n_93.gif",
          94, "n_94.gif",
          95, "n_95.gif",
          96, "n_96.gif",
          98, "n_98.gif"
        ]),
        "special_avatars", R.dict(["pb", "PB.gif", "p", "p.gif", "p2", "p2.gif", "question", "question.gif"])
      ]),
      "story_config", R.dict(["opening_story", "⟪010959⟫", "ending_story", "⟪010960⟫"])
    ]),
    "ACDTS_298SP4_AR", R.dict([
      "name", "ACDTS298 ALL RANDOM",
      "description", "⟪010961⟫",
      "credits_cost", 5,
      "admin_free", true,
      "initial_setup", R.dict([
        "hp_limit", 400,
        "sp_limit", 400,
        "base_exp", 9,
        "money", 20,
        "initial_items", R.record(),
        "initial_equipment", R.record(),
        "clbpara_flags", R.dict(["ruleset_version", "ACDTS_298SP4_AR", "ruleset_name", "ACDTS298 ALL RANDOM", "all_random_mode", true])
      ]),
      "override_modules", R.record(),
      "title_system", 0,
      "club_skills", 0,
      "avatar_config", R.dict([
        "use_ruleset_avatars", true,
        "avatar_path", "./gamedata/ruleset/ACDTS_298SP4_AR/img/",
        "male_avatars", 22,
        "female_avatars", 21,
        "npc_avatars", R.dict([
          1, "n_1.gif",
          2, "n_2.gif",
          3, "n_3.gif",
          4, "n_4.gif",
          5, "n_5.gif",
          6, "n_6.gif",
          7, "n_7.gif",
          9, "n_9.gif",
          11, "n_11.gif",
          12, "n_12.gif",
          13, "n_13.gif",
          14, "n_14.gif",
          21, "n_21.gif",
          22, "n_22.gif",
          23, "n_23.gif",
          24, "n_24.gif",
          31, "n_31.gif",
          32, "n_32.gif",
          33, "n_33.gif",
          41, "n_41.gif",
          42, "n_42.gif",
          43, "n_43.gif",
          51, "n_51.gif",
          52, "n_52.gif",
          61, "n_61.gif",
          62, "n_62.gif",
          63, "n_63.gif",
          64, "n_64.gif",
          65, "n_65.gif",
          66, "n_66.gif",
          81, "n_81.gif",
          82, "n_82.gif",
          83, "n_83.gif",
          91, "n_91.gif",
          92, "n_92.gif",
          93, "n_93.gif",
          94, "n_94.gif",
          95, "n_95.gif",
          96, "n_96.gif",
          98, "n_98.gif"
        ]),
        "special_avatars", R.dict(["pb", "PB.gif", "p", "p.gif", "p2", "p2.gif", "question", "question.gif"])
      ]),
      "story_config", R.dict(["opening_story", "⟪010962⟫", "ending_story", "⟪010963⟫"])
    ])
  ]);
  const _loop4Source = $.ruleset_config;
  _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
    c.tick();
    R.alias(R.slot($, "ending_ruleset_entry"), R.slot(_loop4Source, _loop4Key));
    R.child(R.slot($, "ending_ruleset_entry"), "ending_routes_v2").value = 0;
  }
  R.remove($, "ending_ruleset_entry");
  $.ruleset_definitions = R.copy($.ruleset_config);
  return 1;
}
