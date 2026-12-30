// BUFFALO · bot/revbotservice.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("revbot_acquire_action_lock", function rule_revbot_acquire_action_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "revbot_action_lock_handle"), R.slot(c.globals, "revbot_action_lock_handle"));
      if (R.bool(c.f.is_resource($.revbot_action_lock_handle))) {
        return true;
      }
      $.handle = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/revbot_action.lock")), "ab"));
      if (R.bool((R.bool(!R.bool($.handle)) || R.bool(!R.bool(c.f.flock($.handle, R.arithmetic(c.constant("LOCK_EX"), "|", c.constant("LOCK_NB")))))))) {
        if (R.bool($.handle)) {
          c.f.fclose($.handle);
        }
        return false;
      }
      $.revbot_action_lock_handle = R.copy($.handle);
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("revbot_release_action_lock", function rule_revbot_release_action_lock(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "revbot_action_lock_handle"), R.slot(c.globals, "revbot_action_lock_handle"));
      if (R.bool(!R.bool(c.f.is_resource($.revbot_action_lock_handle)))) {
        return null;
      }
      c.f.flock($.revbot_action_lock_handle, c.constant("LOCK_UN"));
      c.f.fclose($.revbot_action_lock_handle);
      $.revbot_action_lock_handle = null;
      return null;
    } finally { R.release($); }
  });
  c.declare("revbot_ruleset_action_begin", function rule_revbot_ruleset_action_begin(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      if (R.bool(!R.bool(c.f.revbot_acquire_action_lock()))) {
        return false;
      }
      if (R.bool(c.f.function_exists("ruleset_command_request_begin_hook"))) {
        if (R.bool(R.eq(c.f.ruleset_command_request_begin_hook(), false, true))) {
          c.f.revbot_release_action_lock();
          return false;
        }
      } else {
        R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
        $.plock = R.copy(c.f.fopen((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/process.lock")), "ab"));
        if (R.bool((R.bool(!R.bool($.plock)) || R.bool(!R.bool(c.f.flock($.plock, R.arithmetic(c.constant("LOCK_EX"), "|", c.constant("LOCK_NB")))))))) {
          if (R.bool($.plock)) {
            c.f.fclose($.plock);
          }
          c.f.revbot_release_action_lock();
          return false;
        }
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  c.declare("revbot_ruleset_action_end", function rule_revbot_ruleset_action_end(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "plock"), R.slot(c.globals, "plock"));
      if (R.bool(c.f.function_exists("ruleset_command_request_end_hook"))) {
        c.f.ruleset_command_request_end_hook();
      }
      if (R.bool(c.f.is_resource($.plock))) {
        c.f.fclose($.plock);
      }
      c.f.revbot_release_action_lock();
      return null;
    } finally { R.release($); }
  });
  let _jump = null;
  _flow: while (true) {
    c.tick();
    if (!_jump) {
      c.f.define("CURSCRIPT", "revbotservice");
      $.gameRoot = (R.str(c.f.dirname("/bot")) + R.str(c.constant("DIRECTORY_SEPARATOR")));
      if (R.bool(c.f.is_dir($.gameRoot))) {
        c.f.chdir($.gameRoot);
      }
      c.include((R.str($.gameRoot) + R.str("include/common.inc.php")), $, true, true);
      if (R.bool((R.bool(c.f.function_exists("ruleset_legacy_bot_allowed_hook")) && R.bool(R.eq(c.f.ruleset_legacy_bot_allowed_hook(), false, true))))) {
        c.emit("ruleset_unsupported=1\n");
        c.exit(null);
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game.func.php")), $, true, true);
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./bot/revbot.func.php")), $, true, true);
      $.bot_respawn_chance = R.copy((R.bool((R.lookup(c.globals._GET, "respawn_chance") != null)) ? R.int(R.at(c.globals._GET, "respawn_chance")) : 35));
      if (R.bool((R.cmp($.bot_respawn_chance, 0) < 0))) {
        $.bot_respawn_chance = 0;
      }
      if (R.bool((R.cmp($.bot_respawn_chance, 100) > 0))) {
        $.bot_respawn_chance = 100;
      }
      $.oneshot = R.copy((R.bool((R.lookup(c.globals._GET, "oneshot") != null)) ? R.int(R.at(c.globals._GET, "oneshot")) : 0));
      $.oneshot = R.copy((R.bool($.oneshot) ? 1 : 0));
      if (R.bool($.oneshot)) {
        if (R.bool(!R.bool(c.f.revbot_ruleset_action_begin()))) {
          c.emit("ruleset_busy=1\n");
          c.exit(null);
        }
        c.f.load_gameinfo();
        c.emit("oneshot=1\n");
        c.emit(("⟪000062⟫:" + R.str($.gamestate) + "\n"));
        if (R.bool((R.cmp($.gamestate, 10) <= 0))) {
          c.emit("⟪000063⟫\n");
          c.f.revbot_ruleset_action_end();
          c.exit(null);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "botplayer"))))) {
          $.ids = R.copy(c.f.bot_player_valid(1));
          $.id = R.copy(R.at($.ids, 0));
          R.child(R.child(R.slot($, "gamevars"), "botid")).value = R.copy($.id);
          R.increment(R.child(R.slot($, "gamevars"), "botplayer"), -1, true);
          c.f.save_gameinfo();
          c.emit((R.str((R.str("⟪000064⟫") + R.str($.id))) + R.str(("\n⟪000065⟫bot⟪000066⟫" + R.str(R.at($.gamevars, "botplayer")) + "\n"))));
          c.f.revbot_ruleset_action_end();
          c.exit(null);
        }
        if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "botid"))))) {
          $.id = R.copy(R.at(R.at($.gamevars, "botid"), c.f.array_rand(R.at($.gamevars, "botid"))));
          $.flag = R.copy(c.f.bot_acts($.id));
          if (R.bool(R.eq($.flag, 0))) {
            $.index = R.copy(c.f.array_search($.id, R.at($.gamevars, "botid")));
            if (R.bool(!R.eq($.index, false, true))) {
              R.remove(R.at($.gamevars, "botid"), $.index);
            }
            $.roll = R.copy(c.f.mt_rand(1, 100));
            if (R.bool((R.bool((R.cmp($.bot_respawn_chance, 0) > 0)) && R.bool((R.cmp($.roll, $.bot_respawn_chance) <= 0))))) {
              R.child(R.slot($, "gamevars"), "botplayer").value = R.copy((R.bool((R.lookup($.gamevars, "botplayer") != null)) ? R.add(R.int(R.at($.gamevars, "botplayer")), 1) : 1));
              c.emit(("BOT：" + R.str($.id) + " ⟪000067⟫roll=" + R.str($.roll) + ", chance=" + R.str($.bot_respawn_chance) + "\n"));
            } else {
              c.emit(("BOT：" + R.str($.id) + " ⟪000068⟫roll=" + R.str($.roll) + ", chance=" + R.str($.bot_respawn_chance) + "\n"));
            }
            c.f.save_gameinfo();
            c.f.save_combatinfo();
            c.f.revbot_ruleset_action_end();
            c.exit(null);
          }
          c.emit(("BOT：" + R.str($.id) + " ⟪000069⟫\n"));
          c.f.revbot_ruleset_action_end();
          c.exit(null);
        }
        c.emit("⟪000070⟫\n");
        c.f.revbot_ruleset_action_end();
        c.exit(null);
      }
    }
    if (_jump === "bot_prepare_flag") _jump = null;
    if (!_jump) {
      $.id = 0;
      $.dir = (R.str(c.constant("GAME_ROOT")) + R.str("./bot/lock/"));
      if (R.bool(!R.bool(c.f.is_dir($.dir)))) {
        c.f.mkdir($.dir, 511, true);
      }
      $.scdir = R.copy(c.f.scandir($.dir));
      $.process_id = R.copy((R.bool($.scdir) ? R.add(c.f.count($.scdir), 1) : 1));
      c.f.touch((R.str((R.str($.dir) + R.str($.process_id))) + R.str(".lock")));
      _loop1: while (R.bool(true)) {
        c.tick();
        c.f.load_gameinfo();
        c.emit(("⟪000071⟫id【" + R.str($.process_id) + "⟪000072⟫:" + R.str($.gamestate) + "\n"));
        c.f.ob_end_flush();
        c.f.sleep(1);
        if (R.bool((R.bool((R.cmp($.gamestate, 10) > 0)) && R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "botplayer"))))))) {
          $.scdir = R.copy(c.f.scandir($.dir));
          $.scnums = R.copy(c.f.count($.scdir));
          c.emit((R.str((R.str("⟪000073⟫:") + R.str($.scnums))) + R.str("\n")));
          c.f.ob_end_flush();
          if (R.bool(R.eq($.process_id, $.scnums))) {
            if (R.bool(!R.bool(c.f.revbot_ruleset_action_begin()))) {
              c.emit("⟪000074⟫\n");
              c.f.sleep(1);
              continue _loop1;
            }
            c.f.load_gameinfo();
            if (R.bool((R.bool((R.cmp($.gamestate, 10) <= 0)) || R.bool(!R.bool(R.lookup($.gamevars, "botplayer")))))) {
              c.f.revbot_ruleset_action_end();
              continue _loop1;
            }
            $.ids = R.copy(c.f.bot_player_valid(1));
            $.id = R.copy(R.at($.ids, 0));
            R.child(R.child(R.slot($, "gamevars"), "botid")).value = R.copy($.id);
            R.increment(R.child(R.slot($, "gamevars"), "botplayer"), -1, true);
            c.f.save_gameinfo();
            c.f.revbot_ruleset_action_end();
            c.f.sleep(1);
            c.f.unlink((R.str((R.str($.dir) + R.str($.process_id))) + R.str(".lock")));
            c.emit((R.str((R.str("⟪000064⟫") + R.str($.id))) + R.str(("\n⟪000065⟫bot⟪000066⟫" + R.str(R.at($.gamevars, "botplayer"))))));
            c.f.ob_end_flush();
            _jump = "bot_act_flag"; continue _flow;
          } else {
            c.emit("⟪000075⟫\n");
            c.f.ob_end_flush();
            c.f.sleep(1);
          }
        }
      }
    }
    if (_jump === "bot_act_flag") _jump = null;
    if (!_jump) {
      _loop2: while (R.bool($.id)) {
        c.tick();
        if (R.bool(!R.bool(c.f.revbot_ruleset_action_begin()))) {
          c.emit("⟪000076⟫\n");
          c.f.sleep(1);
          continue _loop2;
        }
        c.f.load_gameinfo();
        if (R.bool((R.cmp($.gamestate, 10) > 0))) {
          if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "botid"))))) {
            $.flag = R.copy(c.f.bot_acts($.id));
            if (R.bool(R.eq($.flag, 0))) {
              $.index = R.copy(c.f.array_search($.id, R.at($.gamevars, "botid")));
              if (R.bool(!R.eq($.index, false, true))) {
                R.remove(R.at($.gamevars, "botid"), $.index);
              }
              $.roll = R.copy(c.f.mt_rand(1, 100));
              if (R.bool((R.bool((R.bool((R.cmp($.gamestate, 10) > 0)) && R.bool((R.cmp($.bot_respawn_chance, 0) > 0)))) && R.bool((R.cmp($.roll, $.bot_respawn_chance) <= 0))))) {
                R.child(R.slot($, "gamevars"), "botplayer").value = R.copy((R.bool((R.lookup($.gamevars, "botplayer") != null)) ? R.add(R.int(R.at($.gamevars, "botplayer")), 1) : 1));
                c.emit(("BOT：" + R.str($.id) + " ⟪000067⟫roll=" + R.str($.roll) + ", chance=" + R.str($.bot_respawn_chance) + "\n"));
              } else {
                c.emit(("BOT：" + R.str($.id) + " ⟪000068⟫roll=" + R.str($.roll) + ", chance=" + R.str($.bot_respawn_chance) + "\n"));
              }
              c.f.save_gameinfo();
              c.f.save_combatinfo();
              c.f.revbot_ruleset_action_end();
              c.f.ob_end_flush();
              break _loop2;
            }
            c.f.revbot_ruleset_action_end();
            c.emit(("\nBOT：" + R.str($.id) + " ⟪000069⟫\n"));
            c.f.ob_end_flush();
          } else {
            c.f.revbot_ruleset_action_end();
            c.emit(("BOT：" + R.str($.id) + " ⟪000077⟫\n"));
            c.f.ob_end_flush();
            break _loop2;
          }
          c.f.sleep(1);
        } else {
          c.f.revbot_ruleset_action_end();
          _jump = "bot_prepare_flag"; continue _flow;
        }
      }
    }
    if (_jump) throw Error("Missing target "+_jump);
    break;
  }
  return 1;
}
