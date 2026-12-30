// BUFFALO · gamedata/ruleset/FLASH/include/flash.world.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("flash_lock", function rule_flash_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
      R.alias(R.slot($, "flash_lock_handle"), R.slot(c.globals, "flash_lock_handle"));
      if (R.bool((R.bool(c.f.is_resource($.plock)) || R.bool(c.f.is_resource($.flash_lock_handle))))) {
        return true;
      }
      $.flash_lock_handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/process.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.flash_lock_handle)) || R.bool(!R.bool(c.f.flock($.flash_lock_handle, c.constant("LOCK_EX"))))))) {
        return false;
      }
      c.f.load_gameinfo();
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_room", function rule_flash_room(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["at"]);
    $.order = R.copy(c.f.array_values(c.f.array_filter(c.f.array_keys(R.at(c.globals, "xyinfo")), function rule_closure_gamedata_ruleset_FLASH_include_flash_world_php_14(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["id"]);
      return (R.bool((R.bool(c.f.is_int($.id)) && R.bool((R.cmp($.id, 0) > 0)))) && R.bool((R.cmp($.id, 34) <= 0)));
      return null;
    })));
    c.f.shuffle(R.slot($, "order"));
    return R.dict([
      "start", R.copy($.at),
      "round_id", R.copy(c.f.bin2hex(c.f.random_bytes(12))),
      "order", R.copy($.order),
      "route", "",
      "stage_floor", 0,
      "npcs", R.record(),
      "owner", 0,
      "account_settled", 0
    ]);
    return null;
  });
  c.declare("flash_sync_arealist", function rule_flash_sync_arealist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      if (R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "flash", true), "order")))) {
        return null;
      }
      $.arealist = R.copy(c.f.array_merge(R.list([(-R.num(1))]), R.at(R.at($.gamevars, "flash"), "order"), R.list([0])));
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_closed", function rule_flash_closed(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return c.f.array_slice((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "order", true) ?? R.record()), 0, c.f.max(0, R.int(R.at(c.globals, "areanum"))));
    return null;
  });
  c.declare("flash_safe", function rule_flash_safe(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.order = R.copy((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "order", true) ?? R.record()));
    return c.f.array_merge(R.list([0]), c.f.array_values(c.f.array_diff($.order, c.f.flash_closed())));
    return null;
  });
  c.declare("flash_tier", function rule_flash_tier(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (_args.length <= 0) $.p = null;
    $.deaths = R.copy((R.bool($.p) ? R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "deaths", true) ?? 0)) : 0));
    $.p_stage = R.copy((R.bool($.p) ? R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "seal_stage", true) ?? 0)) : 0));
    $.stage = R.copy(c.f.max(R.int((R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "stage_floor", true) ?? 0)), $.p_stage));
    $.step = R.copy(c.f.max(1, R.int(c.f.flash_cfg("deaths_per_tier"))));
    return c.f.min(4, c.f.max(R.int(c.f.floor(R.arithmetic($.deaths, "/", $.step))), $.stage));
    return null;
  });
  c.declare("flash_npcs", function rule_flash_npcs(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.all = R.record();
      $.q = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE type>0")));
      _loop1: while (R.bool(($.row = R.copy($.db.fetch_array($.q))))) {
        c.tick();
        R.child(R.slot($, "row"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.row, "clbpara")));
        R.child(R.slot($, "all"), R.int(R.at($.row, "pid"))).value = R.copy($.row);
      }
      return $.all;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_npc", function rule_flash_npc(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key"]);
    $.id = R.copy((R.lookup(R.lookup(R.lookup(R.lookup(c.globals, "gamevars", true), "flash", true), "npcs", true), $.key, true) ?? 0));
    return (R.bool($.id) ? c.f.fetch_playerdata_by_pid(R.int($.id)) : null);
    return null;
  });
  c.declare("flash_first_encounter_active", function rule_flash_first_encounter_active(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p"]);
    if (_args.length <= 0) $.p = null;
    return (R.bool(!R.bool($.p)) || R.bool((R.bool(R.eq(R.int((R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "deaths", true) ?? 0)), 0, true)) && R.bool(!R.bool(R.lookup(R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "flash", true), "events", true), "first_step"))))));
    return null;
  });
  c.declare("flash_ensure_jojo_claws", function rule_flash_ensure_jojo_claws(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["j"], [0]);
    try {
      if (R.bool(!R.bool($.j))) {
        return null;
      }
      R.child(R.slot($, "j"), "wep").value = "⟦i02607⟧";
      R.child(R.slot($, "j"), "wepk").value = "WK";
      R.child(R.slot($, "j"), "wepe").value = R.copy(c.f.max(25, R.int((R.lookup($.j, "wepe", true) ?? 25))));
      R.child(R.slot($, "j"), "weps").value = 99999;
      $.sk = R.str((R.lookup($.j, "wepsk", true) ?? ""));
      if (R.bool(R.eq(c.f.strpos($.sk, "r"), false, true))) {
        R.modify(R.slot($, "sk"), ".", "r");
      }
      R.child(R.slot($, "j"), "wepsk").value = R.copy($.sk);
      if (R.bool((R.bool(!R.bool(R.lookup($.j, "arbs"))) || R.bool(!R.eq(R.at($.j, "arbk"), "DB", true))))) {
        R.child(R.slot($, "j"), "arb").value = "⟦i02608⟧";
        R.child(R.slot($, "j"), "arbk").value = "DB";
        R.child(R.slot($, "j"), "arbe").value = R.copy(c.f.max(180, R.int((R.lookup($.j, "arbe", true) ?? 180))));
        R.child(R.slot($, "j"), "arbs").value = 99999;
        R.child(R.slot($, "j"), "arbsk").value = "EH";
      } else if (R.bool((R.bool(R.eq(R.at($.j, "arbs"), "∞", true)) || R.bool((R.cmp(R.int(R.at($.j, "arbs")), 1000) < 0))))) {
        R.child(R.slot($, "j"), "arbs").value = 99999;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_source", function rule_flash_source(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pool","type","sub"]);
    try {
      R.alias(R.slot($, "pools"), c.localStatic("flash_source", "pools", () => null));
      if (R.bool(!R.bool($.pools))) {
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/npc_1.php")), $, false, true);
        R.child(R.slot($, "pools"), "npc").value = R.copy($.npcinfo);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/addnpc_1.php")), $, false, true);
        R.child(R.slot($, "pools"), "add").value = R.copy($.anpcinfo);
        c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/ruleset/ACDTS_298SP4/cache/npc_1.php")), $, false, true);
        R.child(R.slot($, "pools"), "old").value = R.copy($.npcinfo);
      }
      $.base = R.copy(R.at(R.at($.pools, $.pool), $.type));
      $.npc = R.copy(c.f.array_merge($.base, R.at(R.at($.base, "sub"), $.sub)));
      R.remove($.npc, "sub");
      R.child(R.slot($, "npc"), "type").value = R.int($.type);
      return $.npc;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_spawn", function rule_flash_spawn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["spec","key","role","place","persist"]);
    if (_args.length <= 4) $.persist = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      $.n = R.copy(c.f.array_merge(c.f.create_dummy_playerdata(), $.spec));
      if (R.bool(R.eq($.role, "jojo", true))) {
        R.child(R.slot($, "n"), "type").value = 97;
      } else if (R.bool(R.eq($.role, "final", true))) {
        R.child(R.slot($, "n"), "type").value = 96;
      } else if (R.bool((R.bool(R.eq($.role, "friend", true)) && R.bool(!R.bool(R.lookup($.n, "type")))))) {
        R.child(R.slot($, "n"), "type").value = 98;
      } else if (R.bool(!R.bool(R.lookup($.n, "type")))) {
        R.child(R.slot($, "n"), "type").value = 90;
      }
      R.child(R.slot($, "n"), "pls").value = R.int($.place);
      R.child(R.slot($, "n"), "pgroup").value = 0;
      R.child(R.slot($, "n"), "horizon").value = R.int((R.lookup($.spec, "horizon", true) ?? 0));
      R.child(R.slot($, "n"), "endtime").value = R.copy($.now);
      R.child(R.slot($, "n"), "validtime").value = R.copy($.now);
      R.child(R.slot($, "n"), "hp").value = R.copy(R.at($.n, "mhp"));
      R.child(R.slot($, "n"), "sp").value = R.copy(R.at($.n, "msp"));
      R.child(R.slot($, "n"), "exp").value = R.copy(c.f.max(R.int((R.lookup($.n, "exp", true) ?? 0)), (R.num(R.add((R.num(R.int(R.at($.n, "lvl"))) * R.num(2)), 1)) * R.num(c.f.max(9, R.int($.baseexp))))));
      if (R.bool((R.bool(R.eq((R.lookup($.n, "gd", true) ?? ""), "r", true)) || R.bool(!R.bool(c.f.in_array((R.lookup($.n, "gd", true) ?? ""), R.list(["m", "f"]), true)))))) {
        R.child(R.slot($, "n"), "gd").value = R.copy((R.bool(c.f.mt_rand(0, 1)) ? "m" : "f"));
      }
      R.child(R.slot($, "n"), "clbpara").value = R.copy((R.bool(c.f.is_array((R.lookup($.n, "clbpara", true) ?? null))) ? R.at($.n, "clbpara") : R.record()));
      R.modify(R.child(R.slot($, "n"), "clbpara"), "+", R.dict(["skill", R.record(), "skillpara", R.record(), "charge1", 0, "charge2", 0, "charge3", 0, "charge4", 0]));
      R.child(R.slot($, "n"), "teamID").value = R.copy((R.child(R.slot($, "n"), "teamPass").value = ""));
      R.child(R.slot($, "n"), "action").value = "";
      R.child(R.slot($, "n"), "bid").value = 0;
      R.child(R.slot($, "n"), "state").value = 0;
      const _loop2Source = R.list(["wp", "wk", "wg", "wc", "wd", "wf"]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.field = R.copy(_loop2Source[_loop2Key]);
        if (R.bool((R.bool(!R.bool((R.lookup($.spec, $.field) != null))) && R.bool(!R.bool(R.lookup($.n, $.field)))))) {
          R.child(R.slot($, "n"), $.field).value = R.copy((R.lookup($.n, "skill", true) ?? 50));
        }
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("include/game/clubslct.func.php")), $, true, true);
      $.club_id = R.int((R.lookup($.n, "club", true) ?? 0));
      if (R.bool((R.bool((R.cmp($.club_id, 0) > 0)) && R.bool((R.cmp($.club_id, 90) < 0))))) {
        $.old_gclub = R.copy((R.lookup(c.globals, "club", true) ?? 0));
        R.child(R.temp(c.globals), "club").value = 0;
        R.child(R.slot($, "n"), "club").value = 0;
        c.f.changeclub($.club_id, R.slot($, "n"));
        R.child(R.temp(c.globals), "club").value = R.copy($.old_gclub);
      }
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.n, "clubskill")))) || R.bool(!R.bool(!R.bool(R.lookup($.n, "clubskillpara"))))))) {
        c.f.customtclubskill(R.slot($, "n"));
      }
      if (R.bool(R.eq($.role, "jojo", true))) {
        c.f.flash_ensure_jojo_claws(R.slot($, "n"));
      }
      R.child(R.child(R.slot($, "n"), "clbpara"), "flash_npc").value = R.dict(["key", R.copy($.key), "role", R.copy($.role), "persist", R.copy($.persist)]);
      $.row = R.copy(c.f.player_format_with_db_structure($.n));
      R.remove($.row, "pid");
      $.db.array_insert((R.str($.tablepre) + R.str("players")), $.row);
      R.child(R.slot($, "n"), "pid").value = R.int($.db.insert_id());
      if (R.bool(!R.eq($.key, "", true))) {
        R.child(R.child(R.child(R.slot($, "gamevars"), "flash"), "npcs"), $.key).value = R.copy(R.at($.n, "pid"));
      }
      return $.n;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_summon_enforcers", function rule_flash_summon_enforcers(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","route"], [0]);
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.gamevars, "flash", true), "route"))))) {
        throw c.create("RuntimeException", ["⟪010193⟫"]);
      }
      R.child(R.child(R.slot($, "gamevars"), "flash"), "route").value = R.copy($.route);
      R.child(R.child(R.slot($, "gamevars"), "flash"), "stage_floor").value = R.copy(c.f.max(R.int((R.lookup(R.lookup($.gamevars, "flash", true), "stage_floor", true) ?? 0)), (R.bool(R.eq($.route, "hard", true)) ? 2 : 1)));
      R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "events"), "first_step").value = true;
      $.safe = R.copy(c.f.array_values(c.f.array_diff(c.f.flash_safe(), R.list([0, 34]))));
      if (R.bool(!R.bool($.safe))) {
        $.safe = R.list([0]);
      }
      c.f.shuffle(R.slot($, "safe"));
      _loop3: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.sub = R.copy((R.bool(R.eq($.route, "hard", true)) ? R.add($.i, 3) : $.i));
        $.spec = R.copy(c.f.flash_source("add", 7, $.sub));
        if (R.bool(R.eq($.route, "normal", true))) {
          R.child(R.slot($, "spec"), "mhp").value = 3800;
          R.child(R.slot($, "spec"), "att").value = 340;
          R.child(R.slot($, "spec"), "def").value = 300;
          R.child(R.slot($, "spec"), "skill").value = 200;
          R.child(R.slot($, "spec"), "wepe").value = R.copy(c.f.min(320, R.int(R.at($.spec, "wepe"))));
          R.child(R.slot($, "spec"), "itmsk1").value = "v";
        } else {
          _loop4: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
            c.tick();
            if (R.bool(R.eq((R.lookup($.spec, (R.str("itm") + R.str($.slot)), true) ?? ""), "⟦i00099⟧", true))) {
              R.child(R.slot($, "spec"), (R.str("itmsk") + R.str($.slot))).value = "Z";
            }
          }
        }
        $.place = R.copy(R.at($.safe, R.arithmetic($.i, "%", c.f.count($.safe))));
        $.enforcer = R.copy(c.f.flash_spawn($.spec, (R.str("enforcer") + R.str($.i)), "enforcer", $.place, true));
        R.child(R.child(R.child(R.slot($, "enforcer"), "clbpara"), "flash_npc"), "route").value = R.copy($.route);
        c.f.player_save($.enforcer);
      }
      $.other = R.copy((R.bool(R.eq($.route, "hard", true)) ? "⟦i01733⟧" : "⟦i02602⟧"));
      _loop5: for (($.slot = 1); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
        c.tick();
        if (R.bool(R.eq((R.lookup($.p, (R.str("itm") + R.str($.slot)), true) ?? ""), $.other, true))) {
          c.f.flash_set_item(R.slot($, "p"), $.slot);
        }
      }
      const _loop6Source = (R.lookup(R.lookup(R.lookup($.p, "clbpara", true), "quest", true), "active", true) ?? R.record());
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.qid = _loop6Key;
        R.alias(R.slot($, "q"), R.slot(_loop6Source, _loop6Key));
        if (R.bool((R.bool(!R.eq(c.f.strpos($.qid, "FL_recover_"), 0, true)) || R.bool(!R.bool(R.lookup(R.lookup($.q, "loss", true), "bag")))))) {
          continue _loop6;
        }
        R.child(R.child(R.slot($, "q"), "loss"), "bag").value = R.copy(c.f.array_values(c.f.array_filter(R.at(R.at($.q, "loss"), "bag"), (() => {
          const _captured = R.scope();
          _captured.other = R.copy($.other);
          return function rule_closure_gamedata_ruleset_FLASH_include_flash_world_php_200(..._args) {
            const $ = R.bindArgs(_captured, _args, ["it"]);
            return !R.eq((R.lookup($.it, "itm", true) ?? ""), $.other, true);
            return null;
          };
        })())));
      }
      R.remove($, "q");
      c.f.flash_mapitems_populate(c.f.array_values(c.f.array_diff(c.f.flash_safe(), R.list([0]))), c.f.flash_tier($.p), false);
      c.f.addnews($.now, "secphase", R.at($.p, "name"), (R.lookup($.p, "nick", true) ?? ""));
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_awaken_final", function rule_flash_awaken_final(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["route"]);
    $.final = R.copy(c.f.flash_npc("final"));
    if (R.bool(!R.bool($.final))) {
      return null;
    }
    if (R.bool(R.eq($.route, "hard", true))) {
      R.child(R.slot($, "final"), "mhp").value = 24000;
      R.child(R.slot($, "final"), "hp").value = 24000;
      R.child(R.slot($, "final"), "att").value = 980;
      R.child(R.slot($, "final"), "def").value = 920;
      R.child(R.slot($, "final"), "skill").value = 780;
      R.child(R.slot($, "final"), "wp").value = R.copy((R.child(R.slot($, "final"), "wk").value = R.copy((R.child(R.slot($, "final"), "wg").value = R.copy((R.child(R.slot($, "final"), "wc").value = R.copy((R.child(R.slot($, "final"), "wd").value = R.copy((R.child(R.slot($, "final"), "wf").value = 780))))))))));
      R.child(R.slot($, "final"), "wep").value = "⟦i02609⟧";
      R.child(R.slot($, "final"), "wepk").value = "WK";
      R.child(R.slot($, "final"), "wepe").value = 820;
      R.child(R.slot($, "final"), "weps").value = 99999;
      R.child(R.slot($, "final"), "wepsk").value = "re";
      R.child(R.slot($, "final"), "arbe").value = 780;
    } else {
      R.child(R.slot($, "final"), "mhp").value = 5600;
      R.child(R.slot($, "final"), "hp").value = 5600;
      R.child(R.slot($, "final"), "att").value = 360;
      R.child(R.slot($, "final"), "def").value = 320;
      R.child(R.slot($, "final"), "skill").value = 220;
      R.child(R.slot($, "final"), "wp").value = R.copy((R.child(R.slot($, "final"), "wk").value = R.copy((R.child(R.slot($, "final"), "wg").value = R.copy((R.child(R.slot($, "final"), "wc").value = R.copy((R.child(R.slot($, "final"), "wd").value = R.copy((R.child(R.slot($, "final"), "wf").value = 220))))))))));
      R.child(R.slot($, "final"), "wep").value = "⟦i02609⟧";
      R.child(R.slot($, "final"), "wepk").value = "WK";
      R.child(R.slot($, "final"), "wepe").value = 300;
      R.child(R.slot($, "final"), "weps").value = 99999;
      R.child(R.slot($, "final"), "wepsk").value = "r";
      R.child(R.slot($, "final"), "arbe").value = 240;
    }
    R.child(R.slot($, "final"), "pls").value = 0;
    R.child(R.slot($, "final"), "inf").value = "";
    R.child(R.child(R.child(R.slot($, "final"), "clbpara"), "flash_npc"), "route").value = R.copy($.route);
    R.child(R.child(R.child(R.slot($, "final"), "clbpara"), "flash_npc"), "rewinds").value = 0;
    R.child(R.child(R.child(R.slot($, "final"), "clbpara"), "flash_npc"), "turns").value = 0;
    R.remove(R.at(R.at($.final, "clbpara"), "flash_npc"), "rewarded");
    c.f.player_save($.final);
    return $.final;
    return null;
  });
  c.declare("flash_world_reset", function rule_flash_world_reset(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","initial"], [0]);
    if (_args.length <= 0) $.p = null;
    if (_args.length <= 1) $.initial = false;
    try {
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      c.f.flash_sync_arealist();
      $.safe = R.copy(c.f.array_values(c.f.array_diff(c.f.flash_safe(), R.list([0, 34]))));
      if (R.bool(!R.bool($.safe))) {
        $.safe = R.list([0]);
      }
      const _loop7Source = c.f.flash_npcs();
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.n = R.copy(_loop7Source[_loop7Key]);
        $.meta = R.copy((R.lookup(R.lookup($.n, "clbpara", true), "flash_npc", true) ?? R.record()));
        if (R.bool(!R.bool(R.lookup($.meta, "persist")))) {
          $.db.query((R.str(("DELETE FROM " + R.str($.tablepre) + "players WHERE pid=")) + R.str(R.int(R.at($.n, "pid")))));
          continue _loop7;
        }
        if (R.bool(R.eq((R.lookup($.meta, "role", true) ?? ""), "final", true))) {
          R.child(R.slot($, "n"), "hp").value = R.copy(R.at($.n, "mhp"));
          R.child(R.slot($, "n"), "sp").value = R.copy(R.at($.n, "msp"));
          R.child(R.slot($, "n"), "pls").value = 0;
          R.child(R.slot($, "n"), "inf").value = "";
          R.child(R.child(R.child(R.slot($, "n"), "clbpara"), "flash_npc"), "rewinds").value = 0;
          R.child(R.child(R.child(R.slot($, "n"), "clbpara"), "flash_npc"), "turns").value = 0;
          R.remove(R.at(R.at($.n, "clbpara"), "flash_npc"), "rewarded");
        } else if (R.bool(R.eq((R.lookup($.meta, "role", true) ?? ""), "jojo", true))) {
          R.child(R.slot($, "n"), "pls").value = 0;
          c.f.flash_ensure_jojo_claws(R.slot($, "n"));
          if (R.bool((R.cmp(R.at($.n, "hp"), 0) > 0))) {
            R.child(R.slot($, "n"), "hp").value = R.copy(R.at($.n, "mhp"));
            R.child(R.slot($, "n"), "sp").value = R.copy(R.at($.n, "msp"));
            R.child(R.slot($, "n"), "inf").value = "";
          }
        } else if (R.bool((R.bool((R.bool((R.cmp(R.at($.n, "hp"), 0) > 0)) && R.bool(!R.eq(R.int(R.at($.n, "pls")), 0, true)))) && R.bool(c.f.in_array(R.int(R.at($.n, "pls")), c.f.flash_closed(), true))))) {
          R.child(R.slot($, "n"), "pls").value = R.copy(R.at($.safe, c.f.array_rand($.safe)));
        }
        R.child(R.slot($, "n"), "action").value = "";
        R.child(R.slot($, "n"), "bid").value = 0;
        c.f.player_save($.n);
      }
      if (R.bool($.initial)) {
        c.f.flash_spawn(R.dict([
          "name", "⟦n00194⟧",
          "gd", "f",
          "icon", 0,
          "club", 0,
          "mhp", 3200,
          "msp", 400,
          "att", 360,
          "def", 280,
          "lvl", 30,
          "skill", 900,
          "wk", 120,
          "wep", "⟦i02607⟧",
          "wepk", "WK",
          "wepe", 25,
          "weps", 99999,
          "wepsk", "r",
          "arb", "⟦i02608⟧",
          "arbk", "DB",
          "arbe", 180,
          "arbs", 99999,
          "arbsk", "EH"
        ]), "jojo", "jojo", 0, true);
        $.crimson = R.copy(c.f.flash_source("npc", 1, 0));
        R.child(R.slot($, "crimson"), "mhp").value = 5200;
        R.child(R.slot($, "crimson"), "att").value = 360;
        R.child(R.slot($, "crimson"), "def").value = 320;
        R.child(R.slot($, "crimson"), "skill").value = 200;
        R.child(R.slot($, "crimson"), "wepe").value = 320;
        R.child(R.slot($, "crimson"), "weps").value = 9999;
        R.child(R.slot($, "crimson"), "rage").value = 0;
        c.f.flash_set_item(R.slot($, "crimson"), 1, c.f.flash_item("⟦i01733⟧", "Y", 1, 1));
        c.f.flash_set_item(R.slot($, "crimson"), 2, c.f.flash_item("⟦i02602⟧", "Y", 1, 1));
        c.f.flash_set_item(R.slot($, "crimson"), 3, c.f.flash_item("⟦i01734⟧", "Y", 1, 1));
        _loop8: for (($.slot = 4); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
          c.tick();
          c.f.flash_set_item(R.slot($, "crimson"), $.slot);
        }
        c.f.flash_spawn($.crimson, "crimson", "crimson", 0, true);
        $.final = R.copy(c.f.flash_source("npc", 1, 0));
        $.final = R.copy(c.f.array_merge($.final, R.dict([
          "name", "⟦n00195⟧",
          "gd", "f",
          "icon", 0,
          "club", 0,
          "clubskill", R.record(),
          "clubskillpara", R.record(),
          "mhp", 5600,
          "att", 360,
          "def", 320,
          "skill", 220,
          "wep", "⟦i02609⟧",
          "wepk", "WK",
          "wepe", 300,
          "weps", 99999,
          "wepsk", "r",
          "arbe", 240,
          "arhe", 160,
          "arae", 160,
          "arfe", 160,
          "arte", 1,
          "artsk", "H"
        ])));
        _loop9: for (($.slot = 0); R.bool(((R.cmp($.slot, 6) <= 0))); R.increment(R.slot($, "slot"), 1, true)) {
          c.tick();
          c.f.flash_set_item(R.slot($, "final"), $.slot);
        }
        c.f.flash_spawn($.final, "final", "final", 0, true);
        const _loop10Source = c.f.flash_friends();
        _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
          c.tick();
          $.key = _loop10Key;
          $.source = R.copy(_loop10Source[_loop10Key]);
          c.f.flash_spawn(c.f.flash_source("add", R.at($.source, 0), R.at($.source, 1)), (R.str("friend_") + R.str($.key)), "friend", 0, true);
        }
      }
      const _loop11Source = $.safe;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.place = R.copy(_loop11Source[_loop11Key]);
        _loop12: for (($.i = 0); R.bool(((R.cmp($.i, 2) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          c.f.flash_spawn(c.f.flash_source("npc", 90, c.f.mt_rand(0, 3)), "", "minion", $.place);
        }
      }
      _loop13: for (($.i = 0); R.bool(((R.cmp($.i, 8) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.flash_spawn(c.f.flash_source("add", 2, R.arithmetic($.i, "%", 8)), "", "holo", R.at($.safe, c.f.array_rand($.safe)));
      }
      _loop14: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.flash_spawn(c.f.flash_source("npc", 14, R.arithmetic($.i, "%", 3)), "", "fragment", R.at($.safe, c.f.array_rand($.safe)));
      }
      _loop15: for (($.i = 0); R.bool(((R.cmp($.i, 2) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.flash_spawn(c.f.flash_source("add", 11, R.arithmetic($.i, "%", 3)), "", "elite", R.at($.safe, c.f.array_rand($.safe)));
      }
      c.f.flash_spawn(c.f.flash_source("add", 5, 0), "", "elite", R.at($.safe, c.f.array_rand($.safe)));
      c.f.flash_spawn(c.f.flash_source("add", 12, 0), "", "elite", R.at($.safe, c.f.array_rand($.safe)));
      _loop16: for (($.i = 0); R.bool(((R.cmp($.i, 5) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        $.seed = R.copy(c.f.flash_source("npc", 92, R.arithmetic($.i, "%", 5)));
        R.child(R.slot($, "seed"), "horizon").value = 1;
        c.f.flash_spawn($.seed, "", "fireseed", R.at($.safe, c.f.array_rand($.safe)));
      }
      _loop17: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        c.f.flash_spawn(c.f.flash_source("npc", 21, $.i), "", "valkyrie", 34);
      }
      if (R.bool(c.f.flash_first_encounter_active($.p))) {
        const _loop18Source = R.list([R.list(["old", 5, 0]), R.list(["old", 5, 1]), R.list(["old", 6, 0])]);
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.i = _loop18Key;
          $.source = R.copy(_loop18Source[_loop18Key]);
          c.f.flash_spawn(c.f.call_user_func_array("flash_source", $.source), (R.str("hazard") + R.str($.i)), "hazard", R.at($.safe, c.f.array_rand($.safe)));
        }
      } else {
        _loop19: for (($.i = 0); R.bool(((R.cmp($.i, 3) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.remove(R.at(R.at($.gamevars, "flash"), "npcs"), (R.str("hazard") + R.str($.i)));
        }
      }
      c.f.flash_mapitems_reset($.safe, $.p, $.initial);
      if (R.bool(!R.bool($.initial))) {
        c.f.flash_shop_reset();
      }
      if (R.bool($.p)) {
        R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "p"), "clbpara"), "flash"));
        $.first_done = !R.bool(c.f.flash_first_encounter_active($.p));
        $.first_move = !R.bool(!R.bool(R.lookup(R.lookup($.s, "events", true), "first_move")));
        $.gate_opened = !R.bool(!R.bool(R.lookup($.s, "gate_opened")));
        R.child(R.slot($, "s"), "events").value = R.copy((R.bool($.first_done) ? R.dict(["first_step", true]) : R.dict(["first_move", R.copy($.first_move)])));
        R.child(R.slot($, "s"), "gate_opened").value = R.copy($.gate_opened);
        R.child(R.slot($, "s"), "scouted").value = R.record();
        R.child(R.slot($, "s"), "target").value = 0;
        R.child(R.slot($, "s"), "snare").value = 0;
        R.child(R.child(R.slot($, "p"), "clbpara"), "smeo").value = R.record();
        R.remove($.s, "reset_world");
      }
      c.f.save_gameinfo();
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_shop_reset", function rule_flash_shop_reset(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamecfg"), R.slot(c.globals, "gamecfg"));
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "shopitem"));
      $.file = R.copy(c.f.config("shopitem", $.gamecfg));
      const _loop20Source = c.f.openfile($.file);
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.line = R.copy(_loop20Source[_loop20Key]);
        if (R.bool(!R.bool($.line))) {
          continue _loop20;
        }
        $.json_start = R.copy(c.f.strpos($.line, "{"));
        $.json_end = R.copy(c.f.strrpos($.line, "}"));
        $.json_content = "";
        if (R.bool((R.bool((R.bool(!R.eq($.json_start, false, true)) && R.bool(!R.eq($.json_end, false, true)))) && R.bool((R.cmp($.json_end, $.json_start) > 0))))) {
          $.json_content = R.copy(c.f.substr($.line, $.json_start, R.add((R.num($.json_end) - R.num($.json_start)), 1)));
          $.line = (R.str(c.f.substr($.line, 0, $.json_start)) + R.str("JSON_PLACEHOLDER"));
        }
        $.parts = R.copy(c.f.array_pad(c.f.explode(",", $.line), 10, ""));
        $.itmpara = R.copy((R.bool(R.eq(R.at($.parts, 9), "JSON_PLACEHOLDER", true)) ? $.json_content : c.f.trim(R.at($.parts, 9))));
        ((_items21) => {
          $.kind = R.copy(R.at(_items21, 0));
          $.num = R.copy(R.at(_items21, 1));
          $.price = R.copy(R.at(_items21, 2));
          $.area = R.copy(R.at(_items21, 3));
          $.item = R.copy(R.at(_items21, 4));
          $.itmk = R.copy(R.at(_items21, 5));
          $.itme = R.copy(R.at(_items21, 6));
          $.itms = R.copy(R.at(_items21, 7));
          $.itmsk = R.copy(R.at(_items21, 8));
          return _items21;
        })(R.copy($.parts));
        $.kind = R.int($.kind);
        if (R.bool((R.bool((R.cmp($.kind, 0) <= 0)) || R.bool(c.f.in_array($.kind, R.list([19, 30]), true))))) {
          continue _loop20;
        }
        $.db.array_insert((R.str($.tablepre) + R.str("shopitem")), R.dict([
          "kind", R.copy($.kind),
          "num", R.int($.num),
          "price", R.int($.price),
          "area", R.int($.area),
          "item", R.copy($.item),
          "itmk", R.copy($.itmk),
          "itme", R.int($.itme),
          "itms", R.copy($.itms),
          "itmsk", R.copy($.itmsk),
          "itmpara", R.copy($.itmpara)
        ]));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_mapitems_populate", function rule_flash_mapitems_populate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["safe","max_tier","include_base"]);
    if (_args.length <= 2) $.include_base = true;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.bool($.safe))) {
        $.safe = R.list([0]);
      }
      const _loop22Source = c.f.openfile((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/cache/mapitem_1.php")));
      _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
        c.tick();
        $.idx = _loop22Key;
        $.line = R.copy(_loop22Source[_loop22Key]);
        if (R.bool((R.bool(R.eq($.idx, 0, true)) || R.bool(!R.bool(c.f.trim($.line)))))) {
          continue _loop22;
        }
        $.json_start = R.copy(c.f.strpos($.line, "{"));
        $.json_end = R.copy(c.f.strrpos($.line, "}"));
        $.json_content = "";
        if (R.bool((R.bool((R.bool(!R.eq($.json_start, false, true)) && R.bool(!R.eq($.json_end, false, true)))) && R.bool((R.cmp($.json_end, $.json_start) > 0))))) {
          $.json_content = R.copy(c.f.substr($.line, $.json_start, R.add((R.num($.json_end) - R.num($.json_start)), 1)));
          $.line = (R.str(c.f.substr($.line, 0, $.json_start)) + R.str("JSON_PLACEHOLDER"));
        }
        $.parts = R.copy(c.f.array_pad(c.f.explode(",", $.line), 9, ""));
        $.itmpara = R.copy(c.f.trim((R.bool(R.eq(R.at($.parts, 8), "JSON_PLACEHOLDER", true)) ? $.json_content : R.at($.parts, 8))));
        ((_items23) => {
          $.ban = R.copy(R.at(_items23, 0));
          $.place = R.copy(R.at(_items23, 1));
          $.count = R.copy(R.at(_items23, 2));
          $.name = R.copy(R.at(_items23, 3));
          $.kind = R.copy(R.at(_items23, 4));
          $.effect = R.copy(R.at(_items23, 5));
          $.durability = R.copy(R.at(_items23, 6));
          $.keys = R.copy(R.at(_items23, 7));
          return _items23;
        })(R.copy(c.f.array_slice($.parts, 0, 8)));
        if (R.bool((R.bool((R.bool(R.eq($.name, "", true)) || R.bool(R.eq($.name, "⟦i01329⟧", true)))) || R.bool(R.eq(c.f.strpos($.kind, "TO"), 0, true))))) {
          continue _loop22;
        }
        $.ban = R.int($.ban);
        if (R.bool($.include_base)) {
          if (R.bool((R.bool(!R.eq($.ban, 99, true)) && R.bool((R.cmp($.ban, $.max_tier) > 0))))) {
            continue _loop22;
          }
        } else {
          if (R.bool((R.bool(R.eq($.ban, 99, true)) || R.bool(!R.eq($.ban, $.max_tier, true))))) {
            continue _loop22;
          }
        }
        $.place = R.int($.place);
        _loop24: for (($.i = 0); R.bool(((R.cmp($.i, R.int($.count)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool(R.eq($.place, 99, true))) {
            $.dest = R.copy(R.at($.safe, c.f.array_rand($.safe)));
          } else if (R.bool((R.bool(R.eq($.place, 0, true)) || R.bool(R.eq($.place, 34, true))))) {
            $.dest = R.copy($.place);
          } else {
            $.dest = R.copy((R.bool(c.f.in_array($.place, $.safe, true)) ? $.place : R.at($.safe, c.f.array_rand($.safe))));
          }
          $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict(["itm", R.copy($.name), "itmk", R.copy($.kind), "itme", R.copy($.effect), "itms", R.copy($.durability), "itmsk", R.copy($.keys), "pls", R.copy($.dest), "itmpara", R.copy($.itmpara)]));
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_mapitems_reset", function rule_flash_mapitems_reset(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["safe","p","initial"]);
    if (_args.length <= 1) $.p = null;
    if (_args.length <= 2) $.initial = false;
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "gamevars"), R.slot(c.globals, "gamevars"));
      $.db.query(("DELETE FROM " + R.str($.tablepre) + "mapitem"));
      if (R.bool($.initial)) {
        $.db.query(("DELETE FROM " + R.str($.tablepre) + "maptrap"));
        const _loop25Source = c.f.flash_cfg("mine_places");
        _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
          c.tick();
          $.place = R.copy(_loop25Source[_loop25Key]);
          $.db.array_insert((R.str($.tablepre) + R.str("maptrap")), R.dict(["itm", "⟦i02610⟧", "itmk", "TO", "itme", 1200, "itms", 1, "itmsk", "", "pls", R.copy($.place), "itmpara", ""]));
        }
        R.child(R.child(R.slot($, "gamevars"), "flash"), "mines_total").value = R.copy(c.f.count(c.f.flash_cfg("mine_places")));
      }
      c.f.flash_mapitems_populate($.safe, c.f.flash_tier($.p), true);
      const _loop26Source = c.f.array_slice($.safe, 0, 8);
      _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
        c.tick();
        $.place = R.copy(_loop26Source[_loop26Key]);
        const _loop27Source = R.list([R.copy(c.f.flash_item("⟦i00306⟧", "HB", 100, 4)), R.copy(c.f.flash_item("⟦i02611⟧", "Y", 1, 1))]);
        _loop27: for (const _loop27Key of R.keys(_loop27Source)) {
          c.tick();
          $.item = R.copy(_loop27Source[_loop27Key]);
          R.child(R.slot($, "item"), "pls").value = R.copy($.place);
          R.child(R.slot($, "item"), "itmpara").value = "";
          $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.item);
        }
      }
      $.pc = R.copy(c.f.flash_item("⟦i01152⟧", "EE", 5, 1));
      R.child(R.slot($, "pc"), "pls").value = 0;
      R.child(R.slot($, "pc"), "itmpara").value = "";
      $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), $.pc);
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_neighbours", function rule_flash_neighbours(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["place"]);
    try {
      R.alias(R.slot($, "xyinfo"), R.slot(c.globals, "xyinfo"));
      if (R.bool(!R.bool((R.lookup($.xyinfo, $.place) != null)))) {
        return R.list([0]);
      }
      $.origin = R.copy(c.f.explode("-", R.at($.xyinfo, $.place)));
      $.dist = R.record();
      const _loop28Source = $.xyinfo;
      _loop28: for (const _loop28Key of R.keys(_loop28Source)) {
        c.tick();
        $.id = _loop28Key;
        $.coords = R.copy(_loop28Source[_loop28Key]);
        if (R.bool((R.bool((R.bool(c.f.is_int($.id)) && R.bool(!R.eq($.id, $.place, true)))) && R.bool((R.cmp($.id, 34) < 0))))) {
          $.xy = R.copy(c.f.explode("-", $.coords));
          R.child(R.slot($, "dist"), $.id).value = R.add(c.f.abs((R.num(c.f.ord(R.at($.xy, 0))) - R.num(c.f.ord(R.at($.origin, 0))))), c.f.abs((R.num(R.int(R.at($.xy, 1))) - R.num(R.int(R.at($.origin, 1))))));
        }
      }
      c.f.asort(R.slot($, "dist"));
      return c.f.array_slice(c.f.array_keys($.dist), 0, 6);
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_item", function rule_flash_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["name","kind","effect","amount","keys","para"]);
    if (_args.length <= 4) $.keys = "";
    if (_args.length <= 5) $.para = R.record();
    return R.dict(["itm", R.copy($.name), "itmk", R.copy($.kind), "itme", R.copy($.effect), "itms", R.copy($.amount), "itmsk", R.copy($.keys), "itmpara", R.copy($.para)]);
    return null;
  });
  c.declare("flash_item_at", function rule_flash_item_at(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"]);
    $.out = R.record();
    const _loop29Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
    _loop29: for (const _loop29Key of R.keys(_loop29Source)) {
      c.tick();
      $.f = R.copy(_loop29Source[_loop29Key]);
      R.child(R.slot($, "out"), $.f).value = R.copy((R.lookup($.p, (R.str($.f) + R.str($.slot)), true) ?? ""));
    }
    R.child(R.slot($, "out"), "itmpara").value = R.copy(c.f.get_itmpara(R.at($.out, "itmpara")));
    return $.out;
    return null;
  });
  c.declare("flash_set_item", function rule_flash_set_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    if (_args.length <= 2) $.item = R.record();
    try {
      const _loop30Source = R.list(["itm", "itmk", "itme", "itms", "itmsk", "itmpara"]);
      _loop30: for (const _loop30Key of R.keys(_loop30Source)) {
        c.tick();
        $.f = R.copy(_loop30Source[_loop30Key]);
        R.child(R.slot($, "p"), (R.str($.f) + R.str($.slot))).value = R.copy((R.lookup($.item, $.f, true) ?? (R.bool(c.f.in_array($.f, R.list(["itme", "itms"]), true)) ? 0 : "")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_equipment", function rule_flash_equipment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot"]);
    $.out = R.record();
    const _loop31Source = R.dict(["", "itm", "k", "itmk", "e", "itme", "s", "itms", "sk", "itmsk", "para", "itmpara"]);
    _loop31: for (const _loop31Key of R.keys(_loop31Source)) {
      c.tick();
      $.suffix = _loop31Key;
      $.f = R.copy(_loop31Source[_loop31Key]);
      R.child(R.slot($, "out"), $.f).value = R.copy((R.lookup($.p, (R.str($.slot) + R.str($.suffix)), true) ?? ""));
    }
    R.child(R.slot($, "out"), "itmpara").value = R.copy(c.f.get_itmpara(R.at($.out, "itmpara")));
    return $.out;
    return null;
  });
  c.declare("flash_set_equipment", function rule_flash_set_equipment(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","slot","item"], [0]);
    try {
      const _loop32Source = R.dict(["", "itm", "k", "itmk", "e", "itme", "s", "itms", "sk", "itmsk", "para", "itmpara"]);
      _loop32: for (const _loop32Key of R.keys(_loop32Source)) {
        c.tick();
        $.suffix = _loop32Key;
        $.f = R.copy(_loop32Source[_loop32Key]);
        R.child(R.slot($, "p"), (R.str($.slot) + R.str($.suffix))).value = R.copy((R.lookup($.item, $.f, true) ?? (R.bool(c.f.in_array($.suffix, R.list(["e", "s"]), true)) ? 0 : "")));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_take", function rule_flash_take(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","item"], [0]);
    try {
      if (R.bool((R.bool(c.f.preg_match("/^(H|C|GB|WC|WD|WF)/", R.at($.item, "itmk"))) && R.bool(!R.eq(R.at($.item, "itms"), "∞", true))))) {
        _loop33: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          $.old = R.copy(c.f.flash_item_at($.p, $.i));
          if (R.bool((R.bool(!R.bool(R.at($.old, "itms"))) || R.bool(R.eq(R.at($.old, "itms"), "∞", true))))) {
            continue _loop33;
          }
          $.a = R.copy($.old);
          $.b = R.copy($.item);
          R.remove($.a, "itms");
          R.remove($.b, "itms");
          if (R.bool(R.eq($.a, $.b))) {
            R.modify(R.child(R.slot($, "p"), (R.str("itms") + R.str($.i))), "+", R.int(R.at($.item, "itms")));
            return true;
          }
        }
      }
      _loop34: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool(!R.bool(R.lookup($.p, (R.str("itms") + R.str($.i)))))) {
          c.f.flash_set_item(R.slot($, "p"), $.i, $.item);
          return true;
        }
      }
      return false;
      return null;
    } finally { R.release($); }
  });
  c.declare("flash_parcel_add", function rule_flash_parcel_add(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["p","items"], [0]);
    try {
      const _loop35Source = $.items;
      _loop35: for (const _loop35Key of R.keys(_loop35Source)) {
        c.tick();
        $.item = R.copy(_loop35Source[_loop35Key]);
        if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.item, "itms")))) && R.bool(!R.bool(c.f.flash_take(R.slot($, "p"), $.item)))))) {
          R.child(R.child(R.child(R.child(R.slot($, "p"), "clbpara"), "flash"), "parcel")).value = R.copy($.item);
        }
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
