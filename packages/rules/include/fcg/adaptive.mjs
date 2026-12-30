// BUFFALO · include/fcg/adaptive.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_evo_initial_state", function rule_fcg_evo_initial_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.stats = R.dict(["matches", 0, "total_matches", 0, "wins", 0, "total_turns", 0, "energy_starved", 0, "hand_starved", 0, "last_change", "⟪018711⟫"]);
    return R.dict([
      "gen", R.copy(c.f.array_fill_keys(c.f.fcg_colors(), 1)),
      "decks", R.copy(R.at(c.f.fcg_npc_decks(), "adaptive")),
      "deck_stats", R.copy(c.f.array_fill_keys(c.f.fcg_colors(), $.stats)),
      "card_stats", R.record()
    ]);
    return null;
  });
  c.declare("fcg_evo_observe_hand", function rule_fcg_evo_observe_hand(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m","side"], [0]);
    try {
      if (R.bool(!R.bool((R.lookup(R.lookup($.m, "telemetry", true), $.side) != null)))) {
        return null;
      }
      R.alias(R.slot($, "t"), R.child(R.child(R.slot($, "m"), "telemetry"), $.side));
      const _loop1Source = c.f.array_unique(R.at(R.at(R.at($.m, "sides"), $.side), "hand"));
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.id = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.bool(R.lookup(R.lookup($.t, "seen_this_turn", true), $.id)))) {
          R.child(R.child(R.slot($, "t"), "seen_turns"), $.id).value = R.add((R.lookup(R.lookup($.t, "seen_turns", true), $.id, true) ?? 0), 1);
          R.child(R.child(R.slot($, "t"), "seen_this_turn"), $.id).value = true;
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_evo_end_turn", function rule_fcg_evo_end_turn(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["m"], [0]);
    try {
      if (R.bool(!R.bool((R.lookup($.m, "telemetry") != null)))) {
        return null;
      }
      $.cards = R.copy(c.f.fcg_cards());
      const _loop2Source = R.list([0, 1]);
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.side = R.copy(_loop2Source[_loop2Key]);
        c.f.fcg_evo_observe_hand(R.slot($, "m"), $.side);
        $.s = R.copy(R.at(R.at($.m, "sides"), $.side));
        R.alias(R.slot($, "t"), R.child(R.child(R.slot($, "m"), "telemetry"), $.side));
        R.increment(R.child(R.slot($, "t"), "turns"), 1, true);
        if (R.bool((R.cmp(c.f.count(R.at($.s, "hand")), 1) <= 0))) {
          R.increment(R.child(R.slot($, "t"), "hand_starved"), 1, true);
        }
        $.affordable = false;
        const _loop3Source = R.at($.s, "hand");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.slot = _loop3Key;
          $.id = R.copy(_loop3Source[_loop3Key]);
          $.c = R.copy(R.at($.cards, $.id));
          if (R.bool((R.cmp(R.at(R.at($.s, "energy"), R.at($.c, "color")), c.f.fcg_card_cost($.s, $.slot)) >= 0))) {
            $.affordable = true;
          }
        }
        const _loop4Source = c.f.array_unique(R.at($.s, "hand"));
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.id = R.copy(_loop4Source[_loop4Key]);
          R.child(R.child(R.slot($, "t"), "stalled_turns"), $.id).value = R.add((R.lookup(R.lookup($.t, "stalled_turns", true), $.id, true) ?? 0), 1);
        }
        if (R.bool((R.bool(R.at($.s, "hand")) && R.bool(!R.bool($.affordable))))) {
          R.increment(R.child(R.slot($, "t"), "energy_starved"), 1, true);
        }
        R.remove($, "t");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_evo_cross_resonance", function rule_fcg_evo_cross_resonance(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card","previous"]);
    if (R.bool((R.bool(R.eq($.previous, null, true)) || R.bool(R.eq($.previous, R.at($.card, "color"), true))))) {
      return false;
    }
    return R.eq(c.f.preg_match((R.str((R.str("/resonance\\(") + R.str(c.f.preg_quote($.previous, "/")))) + R.str("\\s*,/")), R.at($.card, "ops")), 1, true);
    return null;
  });
  c.declare("fcg_evo_tier", function rule_fcg_evo_tier(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card"]);
    return (R.bool((R.bool(R.at($.card, "unlimited")) && R.bool((R.cmp(R.at($.card, "cost"), 1) <= 0)))) ? 0 : (R.bool((R.cmp(R.at($.card, "cost"), 4) <= 0)) ? 1 : (R.bool((R.cmp(R.at($.card, "cost"), 6) <= 0)) ? 2 : 3)));
    return null;
  });
  c.declare("fcg_evo_effect_value", function rule_fcg_evo_effect_value(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ops","card"]);
    $.value = 0;
    $.weights = c.table("BUFFALO/fcg/adaptive","weights");
    const _loop5Source = c.f.fcg_tokens($.ops);
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.token = R.copy(_loop5Source[_loop5Key]);
      if (R.bool(c.f.preg_match("/^relay\\((ALL|[WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/s", $.token, R.slot($, "p")))) {
        if (R.bool(R.eq(R.at($.p, 1), R.at($.card, "color"), true))) {
          R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 3), $.card)) * R.num(0.75)));
        }
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/^countdown\\((\\d+),\\s*(.*)\\)$/s", $.token, R.slot($, "p")))) {
        R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 2), $.card)) * R.num(c.f.max(0.15, (R.num(1) - R.num((R.num(0.12) * R.num(R.int(R.at($.p, 1))))))))));
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/^(gamble|refactor)\\((.*)\\)$/", $.token, R.slot($, "p")))) {
        R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 2), $.card)) * R.num(0.75)));
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/^mastery\\(([WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/", $.token, R.slot($, "p")))) {
        R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 3), $.card)) * R.num(0.7)));
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/^(combo|resonance)\\(([^,]+),\\s*(.*)\\)$/", $.token, R.slot($, "p")))) {
        if (R.bool((R.bool(R.eq(R.at($.p, 1), "resonance", true)) && R.bool(!R.bool(c.f.in_array(c.f.trim(R.at($.p, 2)), R.list([R.copy(R.at($.card, "color")), "ANY"]), true)))))) {
          continue _loop5;
        }
        R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 3), $.card)) * R.num((R.bool(R.eq(R.at($.p, 1), "combo", true)) ? 0.6 : 0.8))));
        continue _loop5;
      }
      if (R.bool(c.f.preg_match("/^combo_(\\d+)_(.*)$/", $.token, R.slot($, "p")))) {
        R.modify(R.slot($, "value"), "+", (R.num(c.f.fcg_evo_effect_value(R.at($.p, 2), $.card)) * R.num(0.6)));
        continue _loop5;
      }
      if (R.bool(R.eq(c.f.strpos($.token, "scale_by("), 0, true))) {
        R.modify(R.slot($, "value"), "+", 12);
        continue _loop5;
      }
      if (R.bool(!R.bool(c.f.preg_match("/^(\\w+)(?:\\((.*)\\))?$/", $.token, R.slot($, "p"))))) {
        continue _loop5;
      }
      $.op = R.copy(R.at($.p, 1));
      $.v = R.copy((R.bool((R.lookup($.p, 2) != null)) ? c.f.array_map("trim", c.f.explode(",", R.at($.p, 2))) : R.record()));
      $.n = R.copy((R.bool((R.lookup($.v, 0) != null)) ? R.num(R.at($.v, 0)) : 0));
      $.b = R.copy((R.bool((R.lookup($.v, 1) != null)) ? R.num(R.at($.v, 1)) : 0));
      if (R.bool((R.lookup($.weights, $.op) != null))) {
        R.modify(R.slot($, "value"), "+", R.at($.weights, $.op));
        continue _loop5;
      }
      const _loop6Test = $.op;
      _loop6: switch (true) {
        case R.eq(_loop6Test, "field_domain"): {

        }
        case R.eq(_loop6Test, "field_countdown"): {

        }
        case R.eq(_loop6Test, "trap_set"): {
          R.modify(R.slot($, "value"), "+", 18);
          break _loop6;
        }
        case R.eq(_loop6Test, "surge_hand"): {

        }
        case R.eq(_loop6Test, "surge_match"): {
          R.modify(R.slot($, "value"), "+", 16);
          break _loop6;
        }
        case R.eq(_loop6Test, "surge_boost_hand"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(7)));
          break _loop6;
        }
        case R.eq(_loop6Test, "clear_enemy_field"): {
          R.modify(R.slot($, "value"), "+", 8);
          break _loop6;
        }
        case R.eq(_loop6Test, "upload_on_death"): {
          R.modify(R.slot($, "value"), "+", 12);
          break _loop6;
        }
        case R.eq(_loop6Test, "armor_press"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.at($.card, "def")) * R.num(1.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "mastery_mon"): {
          R.modify(R.slot($, "value"), "+", (R.num(c.f.array_sum(c.f.array_slice($.v, 2))) * R.num(0.8)));
          break _loop6;
        }
        case R.eq(_loop6Test, "mastery_deathnote"): {
          R.modify(R.slot($, "value"), "+", R.add(10, (R.num($.b) * R.num(0.7))));
          break _loop6;
        }
        case R.eq(_loop6Test, "steal_valkyrie_soul"): {

        }
        case R.eq(_loop6Test, "programmer_husband"): {
          R.modify(R.slot($, "value"), "+", 18);
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_monster_stats"): {
          R.modify(R.slot($, "value"), "+", c.f.array_sum($.v));
          break _loop6;
        }
        case R.eq(_loop6Test, "desperate_burst"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(0.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "miracle_box"): {
          R.modify(R.slot($, "value"), "+", R.add(20, (R.num($.n) * R.num(5))));
          break _loop6;
        }
        case R.eq(_loop6Test, "miracle_gem"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.n, $.b)) * R.num(1.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "aura_cheat_miracle"): {
          R.modify(R.slot($, "value"), "+", 8);
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_jinx"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.b, (R.num(R.num(R.at($.v, 2))) * R.num(2)))) - R.num($.n)));
          break _loop6;
        }
        case R.eq(_loop6Test, "sql_inject"): {
          R.modify(R.slot($, "value"), "+", 12);
          break _loop6;
        }
        case R.eq(_loop6Test, "hoard_slides"): {

        }
        case R.eq(_loop6Test, "hoard_feast"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.n, $.b)) * R.num(2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "draw_safe"): {

        }
        case R.eq(_loop6Test, "on_summon_draw"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "copy_enemy_last_card"): {

        }
        case R.eq(_loop6Test, "rewind_last_played"): {
          R.modify(R.slot($, "value"), "+", R.add(5, $.n));
          break _loop6;
        }
        case R.eq(_loop6Test, "summon_self_or_heal"): {
          R.modify(R.slot($, "value"), "+", 10);
          break _loop6;
        }
        case R.eq(_loop6Test, "add_energy"): {

        }
        case R.eq(_loop6Test, "add_gen"): {

        }
        case R.eq(_loop6Test, "gen"): {
          if (R.bool(c.f.in_array(R.at($.v, 0), R.list([R.copy(R.at($.card, "color")), "ALL"]), true))) {
            R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num((R.bool(R.eq($.op, "add_energy", true)) ? 1.2 : 3))));
          }
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_atk"): {

        }
        case R.eq(_loop6Test, "gain_def"): {
          R.modify(R.slot($, "value"), "+", (R.num((R.num((R.bool(R.eq(R.at($.v, 0), "enemy", true)) ? (-R.num(1)) : 1)) * R.num($.b))) * R.num(1.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_hp"): {
          R.modify(R.slot($, "value"), "+", (R.num((R.num((R.bool(R.eq(R.at($.v, 0), "enemy", true)) ? (-R.num(1)) : 1)) * R.num($.b))) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "lose_hp"): {
          R.modify(R.slot($, "value"), "+", (R.num((R.bool(R.eq(R.at($.v, 0), "enemy", true)) ? 1 : (-R.num(1)))) * R.num($.b)));
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_atk_def"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.b, R.num(R.at($.v, 2)))) * R.num(1.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "add_regen"): {

        }
        case R.eq(_loop6Test, "add_poison"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(3)));
          break _loop6;
        }
        case R.eq(_loop6Test, "draw"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "desperate_draw"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "growth"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add(R.add((R.num($.n) * R.num(1.8)), (R.num($.b) * R.num(1.6))), (R.num(R.num(R.at($.v, 2))) * R.num(0.7)))) * R.num(1.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "promote"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add(R.add(R.add($.n, $.b), R.num(R.at($.v, 2))), R.num(R.at($.v, 3)))) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "pierce"): {

        }
        case R.eq(_loop6Test, "poison_enemy"): {

        }
        case R.eq(_loop6Test, "aura_venom"): {

        }
        case R.eq(_loop6Test, "aura_spell_zap"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "pierce_enemy"): {

        }
        case R.eq(_loop6Test, "rebirth_dmg_enemy"): {

        }
        case R.eq(_loop6Test, "on_summon_dmg_enemy"): {
          R.modify(R.slot($, "value"), "+", $.n);
          break _loop6;
        }
        case R.eq(_loop6Test, "turn_bonus_dmg"): {

        }
        case R.eq(_loop6Test, "on_summon_barrier"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_barrier"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "gain_monster_def"): {

        }
        case R.eq(_loop6Test, "gain_monster_hp"): {

        }
        case R.eq(_loop6Test, "lose_monster_hp"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(0.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "freeze_enemy_monster"): {
          R.modify(R.slot($, "value"), "+", (R.num(c.f.min(5, $.n)) * R.num(1.4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "weaken_enemy"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.n, $.b)) * R.num(0.9)));
          break _loop6;
        }
        case R.eq(_loop6Test, "sunder_enemy"): {

        }
        case R.eq(_loop6Test, "sunder"): {

        }
        case R.eq(_loop6Test, "disarm_enemy"): {

        }
        case R.eq(_loop6Test, "disarm_attack"): {

        }
        case R.eq(_loop6Test, "vuln_enemy"): {

        }
        case R.eq(_loop6Test, "mark_vuln_on_hit"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(0.9)));
          break _loop6;
        }
        case R.eq(_loop6Test, "steal_energy"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.8)));
          break _loop6;
        }
        case R.eq(_loop6Test, "steal_stat"): {

        }
        case R.eq(_loop6Test, "on_summon_steal_stat"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num((R.bool(R.eq(R.at($.v, 0), "gen_max", true)) ? 4 : 2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "set_evade"): {
          R.modify(R.slot($, "value"), "+", (R.num(4) * R.num($.b)));
          break _loop6;
        }
        case R.eq(_loop6Test, "set_thorns"): {
          R.modify(R.slot($, "value"), "+", c.f.min(12, (R.num(R.num(c.f.substr(R.at($.v, 2), 4))) * R.num(0.5))));
          break _loop6;
        }
        case R.eq(_loop6Test, "invert_or_burst_poison"): {
          R.modify(R.slot($, "value"), "+", $.b);
          break _loop6;
        }
        case R.eq(_loop6Test, "burst_poison"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "mirror_last_spell"): {
          R.modify(R.slot($, "value"), "+", 8);
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_gain_hp"): {

        }
        case R.eq(_loop6Test, "on_summon_eat_poison"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_gain_def"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_flatten_def"): {
          R.modify(R.slot($, "value"), "+", 8);
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_chaos_blessing"): {
          R.modify(R.slot($, "value"), "+", 1);
          break _loop6;
        }
        case R.eq(_loop6Test, "enrage_atk"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "headshot"): {

        }
        case R.eq(_loop6Test, "combo_attack_bonus"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(0.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "clone_monster_stats"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(12)));
          break _loop6;
        }
        case R.eq(_loop6Test, "aura_bug_draw"): {
          R.modify(R.slot($, "value"), "+", 5);
          break _loop6;
        }
        case R.eq(_loop6Test, "buff_or_summon_guardian"): {
          R.modify(R.slot($, "value"), "+", 35);
          break _loop6;
        }
        case R.eq(_loop6Test, "hone_skip_attack"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "aura_strike_card_grow"): {

        }
        case R.eq(_loop6Test, "aura_strike_hit_grow"): {

        }
        case R.eq(_loop6Test, "aura_poison_on_strike"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "aura_refund_direct_spell"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(3.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "strike"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "strike_artillery"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.7)));
          break _loop6;
        }
        case R.eq(_loop6Test, "followup"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "shield_slam"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "bonus_amp"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.1)));
          break _loop6;
        }
        case R.eq(_loop6Test, "strike_boost"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(2.2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "search_kw"): {

        }
        case R.eq(_loop6Test, "on_summon_search"): {
          R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(4.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "steal_enemy_field_trap"): {
          R.modify(R.slot($, "value"), "+", R.add(8, (R.num($.n) * R.num(1.2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "miracle_kiko"): {
          R.modify(R.slot($, "value"), "+", R.add(14, (R.num($.n) * R.num(4))));
          break _loop6;
        }
        case R.eq(_loop6Test, "set_funnel_trap_if_empty"): {
          R.modify(R.slot($, "value"), "+", R.add(10, (R.num($.n) * R.num(2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "wish_summon"): {
          R.modify(R.slot($, "value"), "+", 12);
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_energy"): {
          if (R.bool(c.f.in_array(R.at($.v, 0), R.list([R.copy(R.at($.card, "color")), "ALL"]), true))) {
            R.modify(R.slot($, "value"), "+", (R.num($.b) * R.num(1.2)));
          }
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_gain_atk"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(1.6)));
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_poison_both"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(0.5)));
          break _loop6;
        }
        case R.eq(_loop6Test, "tick_countdown"): {
          R.modify(R.slot($, "value"), "+", 8);
          break _loop6;
        }
        case R.eq(_loop6Test, "lock_miracle"): {
          R.modify(R.slot($, "value"), "+", 4);
          break _loop6;
        }
        case R.eq(_loop6Test, "set_wotosi_trap_if_empty"): {
          R.modify(R.slot($, "value"), "+", R.add(10, (R.num($.n) * R.num(2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "death_booby_trap"): {
          R.modify(R.slot($, "value"), "+", R.add(9, (R.num($.n) * R.num(2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "miracle_ga01"): {
          R.modify(R.slot($, "value"), "+", R.add(10, (R.num($.n) * R.num(2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "miracle_elevator"): {
          R.modify(R.slot($, "value"), "+", R.add(12, (R.num($.n) * R.num(3))));
          break _loop6;
        }
        case R.eq(_loop6Test, "hoard_extract"): {
          R.modify(R.slot($, "value"), "+", (R.num(R.add($.n, $.b)) * R.num(2)));
          break _loop6;
        }
        case R.eq(_loop6Test, "conscience_burst"): {
          R.modify(R.slot($, "value"), "+", R.add(9, (R.num($.n) * R.num(2))));
          break _loop6;
        }
        case R.eq(_loop6Test, "aura_build_mend"): {

        }
        case R.eq(_loop6Test, "aura_jojo_grow"): {

        }
        case R.eq(_loop6Test, "aura_nine_lives"): {

        }
        case R.eq(_loop6Test, "aura_barrier_battery"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(4)));
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_disarm"): {

        }
        case R.eq(_loop6Test, "on_summon_vuln"): {
          R.modify(R.slot($, "value"), "+", (R.num($.n) * R.num(0.9)));
          break _loop6;
        }
        case R.eq(_loop6Test, "on_summon_evade"): {
          R.modify(R.slot($, "value"), "+", 4);
          break _loop6;
        }
        case R.eq(_loop6Test, "freeze_on_summon"): {
          R.modify(R.slot($, "value"), "+", (R.num(c.f.min(5, $.n)) * R.num(1.4)));
          break _loop6;
        }
      }
    }
    return $.value;
    return null;
  });
  c.declare("fcg_card_prior_score", function rule_fcg_card_prior_score(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card"]);
    if (R.bool(R.at($.card, "unlimited"))) {
      return (R.bool(R.at($.card, "upgraded")) ? 75 : 62);
    }
    $.raw = R.add(R.add(R.add((R.num(R.at($.card, "atk")) * R.num(1.8)), (R.num(R.at($.card, "def")) * R.num(1.6))), (R.num(R.at($.card, "hp")) * R.num(0.7))), c.f.fcg_evo_effect_value(R.at($.card, "ops"), $.card));
    $.score = R.add(R.add(40, R.arithmetic((R.num(6) * R.num($.raw)), "/", c.f.max(1.5, R.add(R.at($.card, "cost"), 1)))), (R.bool(R.at($.card, "upgraded")) ? 6 : 0));
    if (R.bool(!R.eq(c.f.strpos(R.at($.card, "ops"), "mirror_last_spell"), false, true))) {
      R.modify(R.slot($, "score"), "-", 5);
    }
    return c.f.max(40, c.f.min(85, $.score));
    return null;
  });
  c.declare("fcg_evo_card_score", function rule_fcg_evo_card_score(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","id","draw_bonus"]);
    if (_args.length <= 2) $.draw_bonus = false;
    $.card = R.copy(R.at(c.f.fcg_cards(), $.id));
    $.s = R.copy((R.lookup(R.lookup($.state, "card_stats", true), $.id, true) ?? R.record()));
    $.d = R.copy(R.at(R.at($.state, "deck_stats"), R.at($.card, "color")));
    $.base = R.arithmetic(R.add(R.at($.d, "wins"), 1), "/", R.add(R.at($.d, "total_matches"), 2));
    $.npc = (R.num(R.arithmetic(R.add((R.lookup($.s, "npc_played_wins", true) ?? 0), (R.num(2) * R.num($.base))), "/", R.add((R.lookup($.s, "npc_played_games", true) ?? 0), 2))) * R.num(100));
    $.plr = (R.num(R.arithmetic(R.add((R.lookup($.s, "plr_played_wins", true) ?? 0), 1), "/", R.add((R.lookup($.s, "plr_played_games", true) ?? 0), 2))) * R.num(100));
    $.stall = R.arithmetic(R.add((R.lookup($.s, "npc_stalled", true) ?? 0), (R.num(0.5) * R.num((R.lookup($.s, "plr_stalled", true) ?? 0)))), "/", c.f.max(1, R.add((R.lookup($.s, "npc_seen", true) ?? 0), (R.num(0.5) * R.num((R.lookup($.s, "plr_seen", true) ?? 0))))));
    $.score = (R.num(R.add(R.add((R.num(0.60) * R.num($.npc)), (R.num(0.25) * R.num($.plr))), (R.num(0.15) * R.num(c.f.fcg_card_prior_score($.card))))) - R.num((R.num(c.f.min(1, $.stall)) * R.num(35))));
    $.ops = R.copy(R.at($.card, "ops"));
    const _loop7Source = c.f.fcg_tokens($.ops);
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.token = R.copy(_loop7Source[_loop7Key]);
      if (R.bool((R.bool((R.bool(c.f.preg_match("/^resonance\\(([WRYGB]),/", $.token, R.slot($, "p"))) || R.bool(c.f.preg_match("/^relay\\((ALL|[WRYGB]),/", $.token, R.slot($, "p"))))) && R.bool(!R.eq(R.at($.p, 1), R.at($.card, "color"), true))))) {
        $.ops = R.copy(c.f.str_replace($.token, "", $.ops));
      }
    }
    if (R.bool((R.bool($.draw_bonus) && R.bool(!R.eq(c.f.strpos($.ops, "draw("), false, true))))) {
      R.modify(R.slot($, "score"), "+", 10);
    }
    return $.score;
    return null;
  });
  c.declare("fcg_evo_candidate", function rule_fcg_evo_candidate(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","color","counts","tiers","exclude","draw_bonus","explore"]);
    $.candidates = R.record();
    $.cards = R.copy(c.f.fcg_cards());
    const _loop8Source = $.cards;
    _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
      c.tick();
      $.id = _loop8Key;
      $.c = R.copy(_loop8Source[_loop8Key]);
      if (R.bool((R.bool((R.bool(!R.eq(R.at($.c, "color"), $.color, true)) || R.bool(R.eq($.id, $.exclude, true)))) || R.bool(!R.bool(c.f.in_array(c.f.fcg_evo_tier($.c), $.tiers, true)))))) {
        continue _loop8;
      }
      if (R.bool((R.bool(!R.bool(R.at($.c, "unlimited"))) && R.bool((R.cmp((R.lookup($.counts, $.id, true) ?? 0), (R.bool(R.at($.c, "rare")) ? 2 : 4)) >= 0))))) {
        continue _loop8;
      }
      R.child(R.slot($, "candidates"), $.id).value = R.copy(c.f.fcg_evo_card_score($.state, $.id, $.draw_bonus));
    }
    if (R.bool(!R.bool($.candidates))) {
      return null;
    }
    if (R.bool((R.bool($.explore) && R.bool((R.cmp(c.f.random_int(1, 100), 15) <= 0))))) {
      $.least = c.constant("INF");
      $.pool = R.record();
      const _loop9Source = $.candidates;
      _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
        c.tick();
        $.id = _loop9Key;
        $.score = R.copy(_loop9Source[_loop9Key]);
        $.n = R.copy((R.lookup(R.lookup(R.lookup($.state, "card_stats", true), $.id, true), "npc_played_games", true) ?? 0));
        if (R.bool((R.cmp($.n, $.least) < 0))) {
          $.least = R.copy($.n);
          $.pool = R.record();
        }
        if (R.bool(R.eq($.n, $.least))) {
          R.child(R.slot($, "pool")).value = R.copy($.id);
        }
      }
      return R.at($.pool, c.f.random_int(0, (R.num(c.f.count($.pool)) - R.num(1))));
    }
    c.f.arsort(R.slot($, "candidates"), c.constant("SORT_NUMERIC"));
    $.best = R.copy(c.f.key($.candidates));
    return (R.bool((R.bool(!R.eq($.exclude, null, true)) && R.bool((R.cmp(R.at($.candidates, $.best), c.f.fcg_evo_card_score($.state, $.exclude, $.draw_bonus)) <= 0)))) ? null : $.best);
    return null;
  });
  c.declare("fcg_evolve_npc_deck", function rule_fcg_evolve_npc_deck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","color"], [0]);
    try {
      R.alias(R.slot($, "deck"), R.child(R.child(R.slot($, "state"), "decks"), $.color));
      R.alias(R.slot($, "d"), R.child(R.child(R.slot($, "state"), "deck_stats"), $.color));
      $.cards = R.copy(c.f.fcg_cards());
      $.counts = R.copy(c.f.array_count_values($.deck));
      $.tiers = R.copy(c.f.array_fill(0, 4, 0));
      $.rank = R.record();
      $.changes = R.record();
      $.curve_slot = null;
      $.starve = R.arithmetic(R.at($.d, "energy_starved"), "/", c.f.max(1, R.at($.d, "total_turns")));
      $.draw_bonus = (R.bool((R.cmp($.starve, 0.08) < 0)) && R.bool((R.cmp(R.arithmetic(R.at($.d, "hand_starved"), "/", c.f.max(1, R.at($.d, "total_turns"))), 0.30) > 0)));
      const _loop10Source = $.deck;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.slot = _loop10Key;
        $.id = R.copy(_loop10Source[_loop10Key]);
        R.increment(R.child(R.slot($, "tiers"), c.f.fcg_evo_tier(R.at($.cards, $.id))), 1, true);
        R.child(R.slot($, "rank"), $.slot).value = R.copy(c.f.fcg_evo_card_score($.state, $.id, $.draw_bonus));
      }
      c.f.asort(R.slot($, "rank"), c.constant("SORT_NUMERIC"));
      $.from = null;
      $.to = R.record();
      if (R.bool((R.bool((R.bool((R.cmp($.starve, 0.22) > 0)) && R.bool((R.cmp(R.at($.tiers, 0), 12) < 0)))) && R.bool((R.cmp(R.at($.tiers, 3), 2) > 0))))) {
        $.from = 3;
        $.to = R.list([0]);
      } else if (R.bool((R.bool($.draw_bonus) && R.bool((R.cmp(R.at($.tiers, 0), 9) > 0))))) {
        $.from = 0;
        const _loop11Source = R.dict([1, 12, 2, 8, 3, 4]);
        _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
          c.tick();
          $.tier = _loop11Key;
          $.cap = R.copy(_loop11Source[_loop11Key]);
          if (R.bool((R.cmp(R.at($.tiers, $.tier), $.cap) < 0))) {
            R.child(R.slot($, "to")).value = R.copy($.tier);
          }
        }
      }
      if (R.bool((R.bool(!R.eq($.from, null, true)) && R.bool($.to)))) {
        const _loop12Source = $.rank;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.slot = _loop12Key;
          $.score = R.copy(_loop12Source[_loop12Key]);
          if (R.bool(R.eq(c.f.fcg_evo_tier(R.at($.cards, R.at($.deck, $.slot))), $.from, true))) {
            $.in = R.copy(c.f.fcg_evo_candidate($.state, $.color, $.counts, $.to, null, $.draw_bonus, false));
            if (R.bool(!R.eq($.in, null, true))) {
              $.out = R.copy(R.at($.deck, $.slot));
              R.child(R.slot($, "deck"), $.slot).value = R.copy($.in);
              R.increment(R.child(R.slot($, "counts"), $.out), -1, true);
              R.child(R.slot($, "counts"), $.in).value = R.add((R.lookup($.counts, $.in, true) ?? 0), 1);
              R.child(R.slot($, "changes")).value = R.list([R.copy($.out), R.copy($.in)]);
              $.curve_slot = R.copy($.slot);
            }
            break _loop12;
          }
        }
      }
      $.n = 0;
      const _loop13Source = $.rank;
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.slot = _loop13Key;
        $.score = R.copy(_loop13Source[_loop13Key]);
        $.out = R.copy(R.at($.deck, $.slot));
        if (R.bool((R.bool(R.eq($.slot, $.curve_slot, true)) || R.bool(R.at(R.at($.cards, $.out), "unlimited"))))) {
          continue _loop13;
        }
        if (R.bool((R.cmp(R.increment(R.slot($, "n"), 1, true), 2) >= 0))) {
          break _loop13;
        }
        $.in = R.copy(c.f.fcg_evo_candidate($.state, $.color, $.counts, R.list([R.copy(c.f.fcg_evo_tier(R.at($.cards, $.out)))]), $.out, $.draw_bonus, true));
        if (R.bool(R.eq($.in, null, true))) {
          continue _loop13;
        }
        R.child(R.slot($, "deck"), $.slot).value = R.copy($.in);
        R.increment(R.child(R.slot($, "counts"), $.out), -1, true);
        R.child(R.slot($, "counts"), $.in).value = R.add((R.lookup($.counts, $.in, true) ?? 0), 1);
        R.child(R.slot($, "changes")).value = R.list([R.copy($.out), R.copy($.in)]);
      }
      R.increment(R.child(R.child(R.slot($, "state"), "gen"), $.color), 1, true);
      $.lines = R.record();
      const _loop14Source = $.changes;
      _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
        c.tick();
        $.pair = R.copy(_loop14Source[_loop14Key]);
        R.child(R.slot($, "lines")).value = (R.str((R.str((R.str((R.str("「") + R.str(R.at(R.at($.cards, R.at($.pair, 0)), "name")))) + R.str("⟪018712⟫"))) + R.str(R.at(R.at($.cards, R.at($.pair, 1)), "name")))) + R.str("」"));
      }
      R.child(R.slot($, "d"), "last_change").value = R.copy((R.bool($.lines) ? (R.str((R.str("⟪018713⟫") + R.str(c.f.implode("；", $.lines)))) + R.str("。")) : "⟪018714⟫"));
      R.child(R.slot($, "d"), "matches").value = R.copy((R.child(R.slot($, "d"), "total_turns").value = R.copy((R.child(R.slot($, "d"), "energy_starved").value = R.copy((R.child(R.slot($, "d"), "hand_starved").value = 0))))));
      const _loop15Source = R.at($.state, "card_stats");
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.id = _loop15Key;
        R.alias(R.slot($, "s"), R.slot(_loop15Source, _loop15Key));
        if (R.bool(R.eq(R.at(R.at($.cards, $.id), "color"), $.color, true))) {
          const _loop16Source = $.s;
          _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
            c.tick();
            R.alias(R.slot($, "value"), R.slot(_loop16Source, _loop16Key));
            R.modify(R.slot($, "value"), "*", 0.85);
          }
        }
      }
      R.remove($, "s");
      R.remove($, "value");
      return null;
    } finally { R.release($); }
  });
  c.declare("fcg_evo_record_and_optimize", function rule_fcg_evo_record_and_optimize(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","m"], [0]);
    try {
      if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq((R.lookup($.m, "opponent", true) ?? null), 21, true)) || R.bool(!R.bool(!R.bool(R.lookup($.m, "pvp")))))) || R.bool(R.eq(R.at($.m, "result"), null, true)))) || R.bool((R.cmp(R.at($.m, "turn"), 3) < 0)))) || R.bool(!R.bool((R.lookup($.m, "telemetry") != null && R.lookup($.m, "ai_color") != null)))))) {
        return false;
      }
      $.color = R.copy(R.at($.m, "ai_color"));
      R.alias(R.slot($, "d"), R.child(R.child(R.slot($, "state"), "deck_stats"), $.color));
      R.increment(R.child(R.slot($, "d"), "matches"), 1, true);
      R.increment(R.child(R.slot($, "d"), "total_matches"), 1, true);
      if (R.bool(R.eq(R.at($.m, "result"), "loss", true))) {
        R.increment(R.child(R.slot($, "d"), "wins"), 1, true);
      }
      $.t = R.copy(R.at(R.at($.m, "telemetry"), 1));
      R.modify(R.child(R.slot($, "d"), "total_turns"), "+", R.at($.t, "turns"));
      R.modify(R.child(R.slot($, "d"), "energy_starved"), "+", R.at($.t, "energy_starved"));
      R.modify(R.child(R.slot($, "d"), "hand_starved"), "+", R.at($.t, "hand_starved"));
      const _loop17Source = R.dict([0, "plr", 1, "npc"]);
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.side = _loop17Key;
        $.prefix = R.copy(_loop17Source[_loop17Key]);
        $.t = R.copy(R.at(R.at($.m, "telemetry"), $.side));
        $.won = R.eq(R.at($.m, "result"), (R.bool(R.eq($.side, 0, true)) ? "win" : "loss"), true);
        const _loop18Source = c.f.array_unique(c.f.array_merge(c.f.array_keys(R.at($.t, "seen_turns")), c.f.array_keys(R.at($.t, "played"))));
        _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
          c.tick();
          $.id = R.copy(_loop18Source[_loop18Key]);
          if (R.bool(!R.bool((R.lookup(R.lookup($.state, "card_stats", true), $.id) != null)))) {
            R.child(R.child(R.slot($, "state"), "card_stats"), $.id).value = R.record();
          }
          R.alias(R.slot($, "s"), R.child(R.child(R.slot($, "state"), "card_stats"), $.id));
          const _loop19Source = R.dict(["plays", "played", "stalled", "stalled_turns", "seen", "seen_turns"]);
          _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
            c.tick();
            $.key = _loop19Key;
            $.source = R.copy(_loop19Source[_loop19Key]);
            R.child(R.slot($, "s"), (R.str((R.str($.prefix) + R.str("_"))) + R.str($.key))).value = R.add((R.lookup($.s, (R.str((R.str($.prefix) + R.str("_"))) + R.str($.key)), true) ?? 0), (R.lookup(R.lookup($.t, $.source, true), $.id, true) ?? 0));
          }
          if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.t, (R.bool(R.eq($.side, 0, true)) ? "solo_played" : "played"), true), $.id))))) {
            R.child(R.slot($, "s"), (R.str($.prefix) + R.str("_played_games"))).value = R.add((R.lookup($.s, (R.str($.prefix) + R.str("_played_games")), true) ?? 0), 1);
            R.child(R.slot($, "s"), (R.str($.prefix) + R.str("_played_wins"))).value = R.add((R.lookup($.s, (R.str($.prefix) + R.str("_played_wins")), true) ?? 0), (R.bool($.won) ? 1 : 0));
          }
          R.remove($, "s");
        }
      }
      if (R.bool((R.cmp(R.at($.d, "matches"), 12) >= 0))) {
        c.f.fcg_evolve_npc_deck(R.slot($, "state"), $.color);
      }
      return true;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
