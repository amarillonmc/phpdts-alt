// BUFFALO · include/fcg/presentation.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("fcg_field_rules", function rule_fcg_field_rules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["op"]);
    $.rules = c.table("BUFFALO/fcg/presentation","rules");
    return R.at($.rules, $.op);
    return null;
  });
  c.declare("fcg_card_rules", function rule_fcg_card_rules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card"]);
    $.colors = R.dict(["W", "白", "R", "红", "Y", "黄", "G", "绿", "B", "蓝", "ALL", "五色"]);
    $.labels = R.dict(["atk", "攻击", "def", "防御", "gen_max", "最高颜色产能"]);
    $.out = R.record();
    const _loop1Source = c.f.fcg_tokens(R.at($.card, "ops"));
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.op = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(c.f.preg_match("/^relay\\((ALL|[WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/s", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.trim(R.at($.p, 3)));
        $.cond = R.copy((R.bool(R.eq(R.at($.p, 1), "ALL", true)) ? (R.str((R.str((R.str((R.str("五色能量均至少 ") + R.str(R.at($.p, 2)))) + R.str("，自动先各扣除 "))) + R.str(R.at($.p, 2)))) + R.str(" 点五色能量")) : (R.str((R.str((R.str((R.str((R.str((R.str((R.str(R.at($.colors, R.at($.p, 1))) + R.str("能量至少 "))) + R.str(R.at($.p, 2)))) + R.str("，自动先扣除 "))) + R.str(R.at($.p, 2)))) + R.str(" 点"))) + R.str(R.at($.colors, R.at($.p, 1))))) + R.str("能量"))));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.str("转接：打出时若") + R.str($.cond))) + R.str("并追加（破甲、加攻防、符盾与强化优先于同卡进击／盾击结算）："))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))));
        continue _loop1;
      }
      if (R.bool(c.f.preg_match("/^countdown\\((\\d+),\\s*(.*)\\)$/s", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.trim(R.at($.p, 2)));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("倒数 ") + R.str(R.at($.p, 1)))) + R.str("：每回合末减 1，归零退场并执行（"))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))))) + R.str("）；占用己方唯一场地区，覆盖旧卡使其入堆"));
        continue _loop1;
      }
      if (R.bool(c.f.preg_match("/^(gamble|refactor)\\((.*)\\)$/", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 2));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.bool(R.eq(R.at($.p, 1), "gamble", true)) ? "孤注：弃掉其他手牌中实际费用最低的一张（并列取最右，空手也满足），不扣回血，可触发重构；随后" : "重构：主动弃掉或被孤注弃掉时，免除弃牌扣回血并免费")) + R.str("："))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))));
        continue _loop1;
      }
      if (R.bool(c.f.preg_match("/^mastery\\(([WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 3));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str(R.at($.colors, R.at($.p, 1))) + R.str("产能至少 "))) + R.str(R.at($.p, 2)))) + R.str(" 时："))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))));
        continue _loop1;
      }
      if (R.bool(c.f.preg_match("/^(combo|resonance)\\(([^,]+),\\s*(.*)\\)$/", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(R.at($.p, 3));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.bool(R.eq(R.at($.p, 1), "combo", true)) ? (R.str((R.str("本回合第 ") + R.str(R.at($.p, 2)))) + R.str(" 张及以后出牌时")) : (R.str((R.str("上一张牌为") + R.str((R.lookup($.colors, R.at($.p, 2), true) ?? "任意")))) + R.str("色时")))) + R.str("："))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))));
        continue _loop1;
      }
      if (R.bool(c.f.preg_match("/^combo_(\\d+)_(.*)$/", $.op, R.slot($, "p")))) {
        $.sub = R.copy($.card);
        R.child(R.slot($, "sub"), "ops").value = R.copy(c.f.preg_replace("/^pierce\\(/", "pierce_enemy(", R.at($.p, 2)));
        R.child(R.slot($, "out")).value = (R.str((R.str((R.str("本回合第 ") + R.str(R.at($.p, 1)))) + R.str(" 张及以后出牌时："))) + R.str(c.f.preg_replace("/。$/u", "", c.f.fcg_card_rules($.sub))));
        continue _loop1;
      }
      if (R.bool(R.eq(c.f.strpos($.op, "scale_by("), 0, true))) {
        $.up = R.copy(R.at($.card, "upgraded"));
        $.scale = R.dict([
          27, (R.str((R.str((R.str((R.str((R.str("按仍有能量的颜色数 N，攻击、防御各增加 ") + R.str((R.bool($.up) ? "3" : "2")))) + R.str("N，生命恢复 "))) + R.str((R.bool($.up) ? "6" : "5")))) + R.str("N"))) + R.str((R.bool($.up) ? "，抽 2 张牌" : ""))),
          46, "额外造成等于敌方攻击力的伤害",
          107, "额外造成等于敌方攻击力的伤害",
          50, "自身攻击与防御各增加敌方攻、防中的较大值",
          70, (R.str((R.str("造成敌方总能量的 ") + R.str((R.bool($.up) ? "2/3（最高 24）" : "1/2（最高 18）")))) + R.str(" 点穿透伤害")),
          75, (R.str((R.str("造成双方总产能") + R.str((R.bool($.up) ? "再加 8" : "")))) + R.str("点伤害"))
        ]);
        R.child(R.slot($, "out")).value = R.copy(R.at($.scale, R.at($.card, "pair")));
        continue _loop1;
      }
      c.f.preg_match("/^(\\w+)(?:\\((.*)\\))?$/", $.op, R.slot($, "match"));
      $.k = R.copy(R.at($.match, 1));
      $.v = R.copy((R.bool((R.lookup($.match, 2) != null)) ? c.f.array_map("trim", c.f.explode(",", R.at($.match, 2))) : R.record()));
      $.n = R.copy((R.lookup($.v, 0, true) ?? ""));
      $.n2 = R.copy((R.lookup($.v, 1, true) ?? ""));
      $.n3 = R.copy((R.lookup($.v, 2, true) ?? ""));
      const _loop2Test = $.k;
      _loop2: switch (true) {
        case R.eq(_loop2Test, "field_domain"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("场地：") + R.str(c.f.fcg_field_rules($.n)))) + R.str("；占用己方唯一场地区，覆盖旧卡使其入堆"));
          break _loop2;
        }
        case R.eq(_loop2Test, "field_countdown"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("倒数 ") + R.str($.n))) + R.str("：每回合末减 1；"))) + R.str(c.f.fcg_field_rules($.n2)))) + R.str("；占用己方唯一场地区，覆盖旧卡使其入堆"));
          break _loop2;
        }
        case R.eq(_loop2Test, "trap_set"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("伏击：暗牌盖放在己方唯一场地区，覆盖旧卡使其入堆；") + R.str(c.f.fcg_field_rules($.n2)))) + R.str("，触发后退场"));
          break _loop2;
        }
        case R.eq(_loop2Test, "clear_enemy_field"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("拆除敌方场地区且不触发伏击；成功拆除时黄能量 +") + R.str($.n))) + R.str("、防御 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "surge_hand"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("在手牌期间，每打出一张") + R.str((R.bool(R.eq(R.at($.card, "pair"), 134, true)) ? "法术" : "其他牌")))) + R.str("，本卡费用 −1（最低 0）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "surge_match"): {
          R.child(R.slot($, "out")).value = "本局每已打出或弃掉一张牌，本卡费用 −1（最低 0）";
          break _loop2;
        }
        case R.eq(_loop2Test, "surge_boost_hand"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("当前全部手牌费用 −") + R.str($.n))) + R.str("（最低 0）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "summon_self_or_heal"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("无帮手时免费召唤本卡；已有帮手时恢复牌手 ") + R.str($.n))) + R.str(" 生命、防御 +4"));
          break _loop2;
        }
        case R.eq(_loop2Test, "upload_on_death"): {
          R.child(R.slot($, "out")).value = (R.str("阵亡且未重生时上传为数字生命场地：") + R.str(c.f.fcg_field_rules((R.str("digital_life_") + R.str($.n)))));
          break _loop2;
        }
        case R.eq(_loop2Test, "armor_press"): {
          R.child(R.slot($, "out")).value = "未冻结时，每回合末额外造成等于帮手当前防御的直伤";
          break _loop2;
        }
        case R.eq(_loop2Test, "mastery_mon"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str(R.at($.colors, $.n)) + R.str("产能至少 "))) + R.str($.n2))) + R.str(" 时，登场帮手额外 +"))) + R.str($.n3))) + R.str(" 攻／+"))) + R.str(R.at($.v, 3)))) + R.str(" 防／+"))) + R.str(R.at($.v, 4)))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "desperate_burst"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("自身生命不高于 ") + R.str($.n))) + R.str(" 时，额外造成 "))) + R.str($.n2))) + R.str(" 点穿透直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "steal_valkyrie_soul"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("夺取敌方帮手一半攻防（向下取整）给牌手，己方帮手复制其除协战、瞬身外的词条；敌方无帮手时改为夺能 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 6 : 4)))) + R.str(" 并造成 "))) + R.str((R.bool(R.eq($.n, "2", true)) ? 14 : 10)))) + R.str(" 点穿透直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_monster_stats"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str("帮手 +") + R.str($.n))) + R.str(" 攻／+"))) + R.str($.n2))) + R.str(" 防／+"))) + R.str($.n3))) + R.str(" 生命；无帮手时由牌手获得"));
          break _loop2;
        }
        case R.eq(_loop2Test, "mastery_deathnote"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("登场时蓝产能至少 ") + R.str($.n))) + R.str("，无视潜伏击破敌方帮手，并对牌手造成 "))) + R.str($.n2))) + R.str(" 点直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "miracle_box"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str("奇迹：五色能量 +") + R.str((R.bool(R.eq($.n, "2", true)) ? 2 : 1)))) + R.str("，恢复 "))) + R.str((R.bool(R.eq($.n, "2", true)) ? 14 : 10)))) + R.str(" 生命；大成功额外五色能量 +1、穿透直伤 "))) + R.str((R.bool(R.eq($.n, "2", true)) ? 20 : 14)))) + R.str("、抽 2 张牌；概率 50%，自身生命低于敌方或有出千光环时必定大成功"));
          break _loop2;
        }
        case R.eq(_loop2Test, "miracle_gem"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("奇迹：攻防各 +") + R.str($.n))) + R.str("；大成功改为各 +"))) + R.str($.n2))) + R.str("，并使己方帮手 +4 攻／+4 防、获得一次重生；概率 50%，自身生命低于敌方或有出千光环时必定大成功"));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_cheat_miracle"): {
          R.child(R.slot($, "out")).value = (R.str("未冻结时奇迹必定大成功，每次奇迹额外抽 1 张牌、黄能量 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_jinx"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str("登场时敌方攻击 +") + R.str($.n))) + R.str("，己方场地区置入倒数 1：归零使敌方攻击减半、受到 "))) + R.str($.n2))) + R.str(" 点直伤、回血 −"))) + R.str($.n3));
          break _loop2;
        }
        case R.eq(_loop2Test, "sql_inject"): {
          R.child(R.slot($, "out")).value = "本回合连击、余韵、极意、奇迹条件全部满足，囤积按 6 张手牌计算";
          break _loop2;
        }
        case R.eq(_loop2Test, "hoard_slides"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str("登场时每张剩余手牌提供 ") + R.str($.n))) + R.str(" 防御、"))) + R.str($.n2))) + R.str(" 生命；至少 4 张时白产能 +"))) + R.str((R.bool(R.at($.card, "upgraded")) ? 2 : 1)));
          break _loop2;
        }
        case R.eq(_loop2Test, "draw_safe"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("抽 ") + R.str($.n))) + R.str(" 张牌，满手时跳过且不扣回血（空牌库仍扣回血）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "hoard_feast"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("每张当前手牌恢复 ") + R.str($.n))) + R.str(" 生命、绿能量 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "programmer_husband"): {
          R.child(R.slot($, "out")).value = (R.str("敌方牌手攻防中较高项设为 1（同值取攻击），帮手攻击设为 1") + R.str((R.bool(R.eq($.n, "2", true)) ? "，最多颜色能量设为 1" : "")));
          break _loop2;
        }
        case R.eq(_loop2Test, "copy_enemy_last_card"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("复制敌方上一张公开打出的牌至手牌，费用 −") + R.str($.n))) + R.str("（最低 0，满手跳过）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "rewind_last_played"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("将己方上一张非本卡的公开出牌复制回手牌，费用 −") + R.str($.n))) + R.str("（最低 0，满手跳过）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_draw"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时抽 ") + R.str($.n))) + R.str(" 张牌"));
          break _loop2;
        }
        case R.eq(_loop2Test, "add_gen"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.lookup($.colors, $.n, true) ?? $.n)) + R.str("产能 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "add_energy"): {
          R.child(R.slot($, "out")).value = R.copy((R.bool(R.eq($.n, "enemy_random", true)) ? (R.str("敌方随机一种能量 +") + R.str($.n2)) : (R.str((R.str((R.lookup($.colors, $.n, true) ?? $.n)) + R.str("能量 +"))) + R.str($.n2))));
          break _loop2;
        }
        case R.eq(_loop2Test, "gen"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("每回合") + R.str((R.lookup($.colors, $.n, true) ?? $.n)))) + R.str("能量 "))) + R.str((R.bool((R.cmp(R.num($.n2), 0) >= 0)) ? "+" : "")))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_atk"): {
          R.child(R.slot($, "out")).value = (R.str("自身攻击 +") + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_def"): {
          R.child(R.slot($, "out")).value = (R.str("自身防御 +") + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_atk_def"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("自身攻击 +") + R.str($.n2))) + R.str("、防御 +"))) + R.str($.n3));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_hp"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.bool(R.eq($.n, "enemy", true)) ? "敌方" : "自身")) + R.str("恢复 "))) + R.str($.n2))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "lose_hp"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.bool(R.eq($.n, "enemy", true)) ? "敌方" : "自身")) + R.str("失去 "))) + R.str($.n2))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "add_regen"): {
          R.child(R.slot($, "out")).value = (R.str("每回合回血 +") + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "add_poison"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.bool(R.eq($.n, "self", true)) ? "自身" : "敌方")) + R.str("每回合回血 −"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "turn_bonus_dmg"): {
          R.child(R.slot($, "out")).value = (R.str("本回合自身攻击 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "draw"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("抽 ") + R.str($.n))) + R.str(" 张牌"));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_monster_def"): {
          R.child(R.slot($, "out")).value = (R.str("己方帮手防御 +") + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_monster_hp"): {
          R.child(R.slot($, "out")).value = (R.str("己方帮手生命 +") + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "lose_monster_hp"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("敌方帮手失去 ") + R.str($.n2))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "freeze_enemy_monster"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("冻结敌方帮手 ") + R.str($.n))) + R.str(" 回合，期间不能攻击、成长、产能或发动光环"));
          break _loop2;
        }
        case R.eq(_loop2Test, "sunder_enemy"): {
          R.child(R.slot($, "out")).value = (R.str("敌方及其帮手防御 −") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "pierce_enemy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("穿透伤害 ") + R.str($.n))) + R.str("（无视防御）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "weaken_enemy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("敌方攻击 −") + R.str($.n))) + R.str("、防御 −"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "steal_energy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("夺取敌方能量最多的颜色 ") + R.str($.n))) + R.str(" 点"));
          break _loop2;
        }
        case R.eq(_loop2Test, "steal_stat"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("夺取敌方") + R.str((R.lookup($.labels, $.n, true) ?? $.n)))) + R.str(" "))) + R.str($.n2))) + R.str(" 点"));
          break _loop2;
        }
        case R.eq(_loop2Test, "lure"): {
          R.child(R.slot($, "out")).value = "护卫：替牌手承受攻击，溢出伤害仍伤及牌手";
          break _loop2;
        }
        case R.eq(_loop2Test, "kill_monsters"): {
          R.child(R.slot($, "out")).value = "优先攻击敌方帮手，溢出伤害践踏牌手";
          break _loop2;
        }
        case R.eq(_loop2Test, "growth"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str("未冻结的回合末成长 ") + R.str($.n))) + R.str(" 攻／"))) + R.str($.n2))) + R.str(" 防／"))) + R.str($.n3))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "pierce"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("攻击忽略 ") + R.str($.n))) + R.str(" 点防御"));
          break _loop2;
        }
        case R.eq(_loop2Test, "sunder"): {
          R.child(R.slot($, "out")).value = (R.str("攻击前使敌方及其帮手防御 −") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "poison_enemy"): {
          R.child(R.slot($, "out")).value = (R.str("每回合使敌方回血 −") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "rebirth_once"): {
          R.child(R.slot($, "out")).value = "被击破后满生命重生一次";
          break _loop2;
        }
        case R.eq(_loop2Test, "rebirth_dmg_enemy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("被击破时对敌方造成 ") + R.str($.n))) + R.str(" 伤害"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_gain_hp"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时恢复牌手 ") + R.str($.n))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_dmg_enemy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时造成 ") + R.str($.n))) + R.str(" 伤害"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_steal_stat"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("登场时夺取敌方") + R.str((R.lookup($.labels, $.n, true) ?? $.n)))) + R.str(" "))) + R.str($.n2))) + R.str(" 点"));
          break _loop2;
        }
        case R.eq(_loop2Test, "set_thorns"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("本回合反噬所受伤害 ×") + R.str(c.f.substr($.n2, 6)))) + R.str("（每击上限 "))) + R.str(c.f.substr($.n3, 4)))) + R.str("）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "set_evade"): {
          R.child(R.slot($, "out")).value = (R.str("本回合下一次直接攻击伤害降为 1") + R.str((R.bool(R.eq($.n2, "2", true)) ? "，并将原伤害反打给攻击者" : "")));
          break _loop2;
        }
        case R.eq(_loop2Test, "cleanse_flip_self"): {
          R.child(R.slot($, "out")).value = "负回血转为正回血，清除破绽并解除己方帮手冻结";
          break _loop2;
        }
        case R.eq(_loop2Test, "clean_self_poison"): {
          R.child(R.slot($, "out")).value = "清除自身负回血";
          break _loop2;
        }
        case R.eq(_loop2Test, "clean_self_poison_to_enemy"): {
          R.child(R.slot($, "out")).value = "将自身负回血转移给敌方";
          break _loop2;
        }
        case R.eq(_loop2Test, "invert_enemy_regen"): {
          R.child(R.slot($, "out")).value = "敌方回血正负反转";
          break _loop2;
        }
        case R.eq(_loop2Test, "invert_or_burst_poison"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("敌方仍为正回血时反转，否则追加 ") + R.str($.n2))) + R.str(" 伤害"));
          break _loop2;
        }
        case R.eq(_loop2Test, "mirror_balance_stats"): {
          R.child(R.slot($, "out")).value = "双方攻击、防御分别同步至双方较高值";
          break _loop2;
        }
        case R.eq(_loop2Test, "mirror_last_spell"): {
          R.child(R.slot($, "out")).value = "以己方视角重现上一张非镜像法术";
          break _loop2;
        }
        case R.eq(_loop2Test, "mystery_upgraded_zero_cost"): {
          R.child(R.slot($, "out")).value = "随机获得一张本局零费升级手牌（不加入收藏）";
          break _loop2;
        }
        case R.eq(_loop2Test, "code_fu_search"): {
          R.child(R.slot($, "out")).value = "检索牌库中费用最高的单位，加入手牌并变为零费";
          break _loop2;
        }
        case R.eq(_loop2Test, "kill_enemy_monster"): {
          R.child(R.slot($, "out")).value = "击破敌方帮手";
          break _loop2;
        }
        case R.eq(_loop2Test, "kill_monster_absorb_hp"): {
          R.child(R.slot($, "out")).value = "击破敌方帮手，吸收其剩余生命";
          break _loop2;
        }
        case R.eq(_loop2Test, "steal_monster_atk_to_self"): {
          R.child(R.slot($, "out")).value = "将刚击破帮手的攻击力加入自身攻击";
          break _loop2;
        }
        case R.eq(_loop2Test, "buff_or_summon_guardian"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("己方帮手增加 ") + R.str(c.f.substr($.n, 4)))) + R.str(" 攻／"))) + R.str(c.f.substr($.n2, 4)))) + R.str(" 防／"))) + R.str(c.f.substr($.n3, 3)))) + R.str(" 生命，每回合攻防成长 "))) + R.str(c.f.substr(R.at($.v, 3), 7)))) + R.str("；没有帮手则召唤护卫"));
          break _loop2;
        }
        case R.eq(_loop2Test, "escort"): {
          R.child(R.slot($, "out")).value = "已有帮手时，将本卡攻防血与词条并入原帮手，仍触发本卡登场效果";
          break _loop2;
        }
        case R.eq(_loop2Test, "ephemeral"): {
          R.child(R.slot($, "out")).value = "受到正数攻击伤害或回合结束时自动退场，并触发亡语";
          break _loop2;
        }
        case R.eq(_loop2Test, "stealth"): {
          R.child(R.slot($, "out")).value = "首次攻击前免疫法术击杀、法术扣血和敌方帮手索敌；首次攻击翻倍后现形";
          break _loop2;
        }
        case R.eq(_loop2Test, "disarm_enemy"): {
          R.child(R.slot($, "out")).value = (R.str("清空敌方本回合临时攻击加成，本回合牌手攻击降低 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "disarm_attack"): {
          R.child(R.slot($, "out")).value = (R.str("未冻结时，每回合攻击前清空敌方临时攻击加成，牌手攻击降低 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "vuln_enemy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("敌方牌手下次承受攻击包时额外受伤 ") + R.str($.n))) + R.str("；空过不出牌的回合末清除"));
          break _loop2;
        }
        case R.eq(_loop2Test, "mark_vuln_on_hit"): {
          R.child(R.slot($, "out")).value = (R.str("帮手造成正数攻击伤害后，使敌方牌手下次受击额外受伤 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "gain_barrier"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("获得 ") + R.str($.n2))) + R.str(" 符盾，抵消后续伤害；符盾存在时己方攻击无视敌方护卫"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_barrier"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时获得 ") + R.str($.n))) + R.str(" 符盾，抵消后续伤害；符盾存在时己方攻击无视护卫"));
          break _loop2;
        }
        case R.eq(_loop2Test, "endure_lethal"): {
          R.child(R.slot($, "out")).value = "本回合受到致命伤害时至少保留 1 生命";
          break _loop2;
        }
        case R.eq(_loop2Test, "desperate_draw"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("自身生命不高于 ") + R.str($.n))) + R.str(" 时抽 "))) + R.str($.n2))) + R.str(" 张牌"));
          break _loop2;
        }
        case R.eq(_loop2Test, "combo_attack_bonus"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("本回合出牌不少于 ") + R.str($.n))) + R.str(" 张时，帮手本次攻击 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "headshot"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("敌方牌手生命不高于 ") + R.str($.n))) + R.str(" 时，帮手攻击 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "promote"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("未冻结在场满 2 回合或牌手生命不高于 45 时，永久增加 ") + R.str($.n))) + R.str(" 攻／"))) + R.str($.n2))) + R.str(" 防／"))) + R.str($.n3))) + R.str(" 生命（仅一次）；进化后未冻结的回合末造成 "))) + R.str(R.at($.v, 3)))) + R.str(" 点直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "enrage_atk"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("帮手受到正数攻击伤害且存活时，永久增加 ") + R.str($.n))) + R.str(" 攻击"));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_spell_zap"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("在场且未冻结时，己方每出一张法术，对敌方牌手造成 ") + R.str($.n))) + R.str(" 点直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_bug_draw"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结时，敌方每出一张非能量卡，己方") + R.str((R.bool(R.eq($.n, "0", true)) ? "抽 1 张牌" : (R.str((R.str("获得 ") + R.str($.n))) + R.str(" 黄能量")))));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_artillery"): {
          R.child(R.slot($, "out")).value = "在场且未冻结时，己方牌手与帮手攻击越过敌方护卫直接命中牌手";
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_venom"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结时，己方牌手造成正数攻击伤害后，使敌方回血降低 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_burn_monster_heal"): {
          R.child(R.slot($, "out")).value = "在场且未冻结时，打出的非协战帮手化为薪柴：牌手恢复该卡生命值，驻场帮手增加该卡攻击与 2 生命上限";
          break _loop2;
        }
        case R.eq(_loop2Test, "burst_poison"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("造成敌方负回血绝对值 ×") + R.str($.n))) + R.str(" 点直伤，不清除毒"));
          break _loop2;
        }
        case R.eq(_loop2Test, "clean_self_poison_on_death"): {
          R.child(R.slot($, "out")).value = "亡语：清除己方负回血";
          break _loop2;
        }
        case R.eq(_loop2Test, "weak_to_red"): {
          R.child(R.slot($, "out")).value = "本帮手受到红色来源的伤害翻倍（攻击在扣除防御后翻倍；牌手攻击颜色取其上一张牌）";
          break _loop2;
        }
        case R.eq(_loop2Test, "shuffle_stats"): {
          R.child(R.slot($, "out")).value = "将双方牌手的四个攻防数值随机重排，生命不变";
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_gain_def"): {
          R.child(R.slot($, "out")).value = (R.str("登场时牌手防御 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_eat_poison"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时清除己方负回血，恢复被清除数值 ×") + R.str($.n))) + R.str(" 的生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_chaos_blessing"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("登场时双方牌手各获得 ") + R.str($.n))) + R.str(" 攻击，回血各降低 "))) + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_flatten_def"): {
          R.child(R.slot($, "out")).value = (R.str("登场时将敌方牌手与驻场帮手防御设为 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "clone_monster_stats"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("协战时额外复制原帮手 ") + R.str((R.num(R.num($.n)) * R.num(100))))) + R.str("% 攻防血与生命上限，各项向下取整"));
          break _loop2;
        }
        case R.eq(_loop2Test, "strike"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("立即以牌手当前攻击的 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%（受锁臂减扣与进击强化加成，向下取整）发起一次常规物理攻击"));
          break _loop2;
        }
        case R.eq(_loop2Test, "strike_artillery"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("立即以牌手当前攻击的 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%（受锁臂减扣与进击强化加成，向下取整）发起一次越过护卫直击牌手的物理攻击"));
          break _loop2;
        }
        case R.eq(_loop2Test, "followup"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("己方存在未冻结帮手时，使其立即以自身攻击的 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("% 发起一次追击（潜伏翻倍并现形）；无帮手或被冻结时跳过"));
          break _loop2;
        }
        case R.eq(_loop2Test, "shield_slam"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("本回合自身攻击额外增加自身当前防御的 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%（向下取整）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "bonus_amp"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("本回合末自身临时攻击增幅额外 +") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%（多张加算）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "strike_boost"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("本回合己方【进击】基础倍率额外 +") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
          break _loop2;
        }
        case R.eq(_loop2Test, "search_kw"): {
          $.kw_names = R.dict(["strike", "进击", "trap", "伏击", "shield_slam", "盾击"]);
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("从牌库检索至多 ") + R.str($.n2))) + R.str(" 张含【"))) + R.str((R.lookup($.kw_names, $.n, true) ?? $.n)))) + R.str("】的牌入手并洗切牌库（满手扣回血）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "steal_enemy_field_trap"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("拆除敌方场地区且不触发伏击，成功拆除时黄能量 +") + R.str($.n))) + R.str("；若拆到伏击卡则收归己方手牌（满手入堆）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "miracle_kiko"): {
          $.up = (R.cmp($.n, 2) >= 0);
          $.d = R.copy((R.bool($.up) ? 3 : 2));
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("奇迹：恢复 ") + R.str((R.bool($.up) ? 8 : 6)))) + R.str(" 生命、五色能量 +1；大成功额外自身攻防各 +"))) + R.str($.d))) + R.str(" 并无害拆除敌方场地区（入堆）；概率 50%，自身生命低于敌方或有出千光环时必定大成功"));
          break _loop2;
        }
        case R.eq(_loop2Test, "set_funnel_trap_if_empty"): {
          R.child(R.slot($, "out")).value = (R.str("若己方场地区为空，则暗牌盖放浮游炮伏击：") + R.str(c.f.fcg_field_rules((R.str("funnel_trap_") + R.str(R.int($.n))))));
          break _loop2;
        }
        case R.eq(_loop2Test, "lock_miracle"): {
          R.child(R.slot($, "out")).value = "锁定本卡的【奇迹】效果必然达成大成功";
          break _loop2;
        }
        case R.eq(_loop2Test, "tick_countdown"): {
          R.child(R.slot($, "out")).value = (R.str("若己方场地区正在【倒数】，立即将其推进 1 回合（归零则立刻引爆）；否则改为抽 1 张牌、红能量 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "set_wotosi_trap_if_empty"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("若己方场地区为空，则暗牌盖放「我头四」伏击：") + R.str(c.f.fcg_field_rules((R.str("wotosi_trap_") + R.str(R.int($.n))))))) + R.str("；已有场地时改为穿透直伤 "))) + R.str((R.bool((R.cmp(R.int($.n), 2) >= 0)) ? 3 : 2)));
          break _loop2;
        }
        case R.eq(_loop2Test, "death_booby_trap"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("亡语：若己方场地区为空则盖放诡雷伏击：") + R.str(c.f.fcg_field_rules((R.bool(R.eq($.n, "2", true)) ? "booby_16_5" : "booby_12_3"))))) + R.str("；已有场地时改为造成 "))) + R.str((R.bool(R.eq($.n, "2", true)) ? 7 : 5)))) + R.str(" 点直伤"));
          break _loop2;
        }
        case R.eq(_loop2Test, "miracle_ga01"): {
          $.up = (R.cmp($.n, 2) >= 0);
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("奇迹：自身失去 3 生命，对敌方造成 ") + R.str((R.bool($.up) ? 8 : 6)))) + R.str(" 点穿透直伤；大成功额外自身攻击 +2 并使敌方碎甲 "))) + R.str((R.bool($.up) ? 3 : 2)))) + R.str("；概率 50%，自身生命低于敌方、出千光环或锁定大成功时必定达成"));
          break _loop2;
        }
        case R.eq(_loop2Test, "miracle_elevator"): {
          $.up = (R.cmp($.n, 2) >= 0);
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("奇迹：为当前存量最少颜色补充 ") + R.str((R.bool($.up) ? 3 : 2)))) + R.str(" 点能量并获得 "))) + R.str((R.bool($.up) ? 5 : 4)))) + R.str(" 符盾；大成功额外抽 1 张牌并使当前手牌费用 −1；概率 50%，自身生命低于敌方、出千光环或锁定大成功时必定达成"));
          break _loop2;
        }
        case R.eq(_loop2Test, "hoard_extract"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("囤积：每张当前手牌提供 ") + R.str($.n))) + R.str(" 符盾、"))) + R.str($.n2))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "conscience_burst"): {
          $.up = (R.cmp($.n, 2) >= 0);
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("造成等于敌方当前攻击与敌负回血绝对值 ") + R.str((R.bool($.up) ? "3 倍" : "2 倍")))) + R.str(" 之和的直伤（最高 "))) + R.str((R.bool($.up) ? 22 : 16)))) + R.str(" 点）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_build_mend"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("在场且未冻结时，每当己方触发【重构】或异色【转接】，获得 ") + R.str($.n))) + R.str(" 符盾并恢复 "))) + R.str($.n))) + R.str(" 生命"));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_jojo_grow"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("在场且未冻结时，每当己方打出本回合第 2 张及以后非能量牌或触发异色【转接】，本帮手攻击 +") + R.str($.n))) + R.str((R.bool((R.cmp(R.int($.n), 2) >= 0)) ? "、生命与上限 +1" : "")));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_nine_lives"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("在场且未冻结时，当己方帮手触发重生或阵亡退场时，恢复牌手 ") + R.str((R.bool((R.cmp(R.int($.n), 2) >= 0)) ? 6 : 4)))) + R.str(" 生命，白与绿能量各 +"))) + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_barrier_battery"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("在场且未冻结且回合末仍持有符盾时，补充 ") + R.str((R.bool((R.cmp(R.int($.n), 2) >= 0)) ? 3 : 2)))) + R.str(" 符盾，蓝能量 +2、白能量 +"))) + R.str((R.bool((R.cmp(R.int($.n), 2) >= 0)) ? 2 : 1)));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_disarm"): {
          R.child(R.slot($, "out")).value = (R.str("登场时清空敌方本回合临时攻击加成，本回合牌手攻击降低 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_evade"): {
          R.child(R.slot($, "out")).value = "登场时获得本回合下一次直接攻击伤害降为 1";
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_vuln"): {
          R.child(R.slot($, "out")).value = (R.str("登场时使敌方牌手下次承受攻击包时额外受伤 ") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "freeze_on_summon"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("登场时冻结敌方帮手 ") + R.str($.n))) + R.str(" 回合"));
          break _loop2;
        }
        case R.eq(_loop2Test, "wish_summon"): {
          R.child(R.slot($, "out")).value = "许愿召唤：解放己方当前帮手（不触发亡语与重生），从牌库召唤费用不超过原帮手且最高的 1 张帮手并使其回合末退场；无法满足时改为直接执行本卡重构效果";
          break _loop2;
        }
        case R.eq(_loop2Test, "hone_skip_attack"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结时，跳过本回合己方牌手期末自动攻击，改为使自身永久攻击 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_strike_card_grow"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结时，己方每打出一张含【进击】的牌，牌手永久攻击 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_strike_hit_grow"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结时，己方每次结算一段【进击】，牌手永久攻击 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_deadheal"): {
          R.child(R.slot($, "out")).value = "在场且未冻结时，己方回合末负回血结算改为恢复等量生命";
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_poison_on_strike"): {
          R.child(R.slot($, "out")).value = (R.str("在场且未冻结且己方回血为负时，每次打出含【进击】的牌使敌方回血 −") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "aura_refund_direct_spell"): {
          R.child(R.slot($, "out")).value = (R.str((R.str("在场且未冻结时，己方每打出一张直接伤害法术，返还至多 ") + R.str($.n))) + R.str(" 点蓝能量（不超过该牌实付主副总费用）"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_search"): {
          $.kw_names = R.dict(["strike", "进击", "trap", "伏击", "shield_slam", "盾击"]);
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str((R.str("登场时从牌库检索至多 ") + R.str($.n2))) + R.str(" 张含【"))) + R.str((R.lookup($.kw_names, $.n, true) ?? $.n)))) + R.str("】的牌入手并洗切牌库"));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_energy"): {
          R.child(R.slot($, "out")).value = (R.str((R.str((R.str("登场时") + R.str((R.lookup($.colors, $.n, true) ?? $.n)))) + R.str("能量 +"))) + R.str($.n2));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_gain_atk"): {
          R.child(R.slot($, "out")).value = (R.str("登场时牌手永久攻击 +") + R.str($.n));
          break _loop2;
        }
        case R.eq(_loop2Test, "on_summon_poison_both"): {
          R.child(R.slot($, "out")).value = (R.str("登场时双方每回合回血各 −") + R.str($.n));
          break _loop2;
        }
        default: {
          throw c.create("LogicException", [(R.str("Missing FCG rule description: ") + R.str($.k))]);
        }
      }
    }
    return (R.str(c.f.implode("；", $.out)) + R.str("。"));
    return null;
  });
  c.declare("fcg_short_token", function rule_fcg_short_token(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["op","card"]);
    $.colors = R.dict(["W", "⚪", "R", "🔴", "Y", "🟡", "G", "🟢", "B", "🔵", "ALL", "五色", "ANY", "任意"]);
    if (R.bool(c.f.preg_match("/^relay\\((ALL|[WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/s", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.str((R.str("🔌转接 ") + R.str(R.at($.colors, R.at($.p, 1))))) + R.str(R.at($.p, 2)))) + R.str("："))) + R.str(c.f.implode(" · ", c.f.array_map((() => {
        const _captured = R.scope();
        _captured.card = R.copy($.card);
        return function rule_closure_include_fcg_presentation_php_258(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sub"]);
          return c.f.fcg_short_token($.sub, $.card);
          return null;
        };
      })(), c.f.fcg_tokens(R.at($.p, 3))))));
    }
    if (R.bool(c.f.preg_match("/^countdown\\((\\d+),\\s*(.*)\\)$/s", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.str("🚨倒数 ") + R.str(R.at($.p, 1)))) + R.str("："))) + R.str(c.f.implode(" · ", c.f.array_map((() => {
        const _captured = R.scope();
        _captured.card = R.copy($.card);
        return function rule_closure_include_fcg_presentation_php_259(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sub"]);
          return c.f.fcg_short_token($.sub, $.card);
          return null;
        };
      })(), c.f.fcg_tokens(R.at($.p, 2))))));
    }
    if (R.bool(c.f.preg_match("/^(gamble|refactor)\\((.*)\\)$/", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.bool(R.eq(R.at($.p, 1), "gamble", true)) ? "🔥孤注" : "♻️重构")) + R.str("："))) + R.str(c.f.implode(" · ", c.f.array_map((() => {
        const _captured = R.scope();
        _captured.card = R.copy($.card);
        return function rule_closure_include_fcg_presentation_php_260(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sub"]);
          return c.f.fcg_short_token($.sub, $.card);
          return null;
        };
      })(), c.f.fcg_tokens(R.at($.p, 2))))));
    }
    if (R.bool(c.f.preg_match("/^mastery\\(([WRYGB]),\\s*(\\d+),\\s*(.*)\\)$/", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.str((R.str((R.str("🌟") + R.str(R.at($.colors, R.at($.p, 1))))) + R.str("极意 "))) + R.str(R.at($.p, 2)))) + R.str("："))) + R.str(c.f.implode(" · ", c.f.array_map((() => {
        const _captured = R.scope();
        _captured.card = R.copy($.card);
        return function rule_closure_include_fcg_presentation_php_261(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sub"]);
          return c.f.fcg_short_token($.sub, $.card);
          return null;
        };
      })(), c.f.fcg_tokens(R.at($.p, 3))))));
    }
    if (R.bool(c.f.preg_match("/^(combo|resonance)\\(([^,]+),\\s*(.*)\\)$/", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.bool(R.eq(R.at($.p, 1), "combo", true)) ? (R.str("🔗连击 ") + R.str(R.at($.p, 2))) : (R.str("🎨余韵 ") + R.str((R.lookup($.colors, R.at($.p, 2), true) ?? R.at($.p, 2)))))) + R.str("："))) + R.str(c.f.implode(" · ", c.f.array_map((() => {
        const _captured = R.scope();
        _captured.card = R.copy($.card);
        return function rule_closure_include_fcg_presentation_php_262(..._args) {
          const $ = R.bindArgs(_captured, _args, ["sub"]);
          return c.f.fcg_short_token($.sub, $.card);
          return null;
        };
      })(), c.f.fcg_tokens(R.at($.p, 3))))));
    }
    if (R.bool(c.f.preg_match("/^combo_(\\d+)_(.*)$/", $.op, R.slot($, "p")))) {
      return (R.str((R.str((R.str("🔗连击 ") + R.str(R.at($.p, 1)))) + R.str("："))) + R.str(c.f.fcg_short_token(c.f.preg_replace("/^pierce\\(/", "pierce_enemy(", R.at($.p, 2)), $.card)));
    }
    if (R.bool(R.eq(c.f.strpos($.op, "scale_by("), 0, true))) {
      return "📐增幅";
    }
    c.f.preg_match("/^(\\w+)(?:\\((.*)\\))?$/", $.op, R.slot($, "p"));
    $.key = R.copy(R.at($.p, 1));
    $.v = R.copy((R.bool((R.lookup($.p, 2) != null)) ? c.f.array_map("trim", c.f.explode(",", R.at($.p, 2))) : R.record()));
    $.n = R.copy((R.lookup($.v, 0, true) ?? ""));
    $.n2 = R.copy((R.lookup($.v, 1, true) ?? ""));
    $.n3 = R.copy((R.lookup($.v, 2, true) ?? ""));
    $.labels = c.table("BUFFALO/fcg/presentation","labels");
    if (R.bool((R.lookup($.labels, $.key) != null))) {
      return R.at($.labels, $.key);
    }
    if (R.bool(R.eq($.key, "tick_countdown", true))) {
      return (R.str("⏩催熟倒数 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "set_wotosi_trap_if_empty", true))) {
      return (R.str("🪤伏击：头四 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 16 : 12)));
    }
    if (R.bool(R.eq($.key, "death_booby_trap", true))) {
      return (R.str("💀亡语：诡雷 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 16 : 12)));
    }
    if (R.bool(R.eq($.key, "miracle_ga01", true))) {
      return (R.str("🎲奇迹：爆弹 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 8 : 6)));
    }
    if (R.bool(R.eq($.key, "miracle_elevator", true))) {
      return (R.str("🎲奇迹：电梯 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 3 : 2)));
    }
    if (R.bool(R.eq($.key, "hoard_extract", true))) {
      return (R.str((R.str((R.str("🐹囤积：盾") + R.str($.n))) + R.str("／血"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "conscience_burst", true))) {
      return (R.str("⚖️良心拷问 ×") + R.str((R.bool(R.eq($.n, "2", true)) ? 3 : 2)));
    }
    if (R.bool(R.eq($.key, "aura_build_mend", true))) {
      return (R.str("⛩️光环：筑城 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "aura_jojo_grow", true))) {
      return (R.str("⛩️光环：探险 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "aura_nine_lives", true))) {
      return (R.str("⛩️光环：九命 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "aura_barrier_battery", true))) {
      return (R.str("⛩️光环：蓄盾 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "on_summon_disarm", true))) {
      return (R.str("📣登场：锁臂 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "on_summon_evade", true))) {
      return "📣登场：偏斜";
    }
    if (R.bool(R.eq($.key, "on_summon_vuln", true))) {
      return (R.str("📣登场：破绽 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "freeze_on_summon", true))) {
      return (R.str("📣登场：冻结 ") + R.str($.n));
    }
    if (R.bool((R.bool(R.eq($.key, "search_kw", true)) || R.bool(R.eq($.key, "on_summon_search", true))))) {
      $.kw_short = R.copy((R.lookup(R.dict(["strike", "进击", "trap", "伏击", "shield_slam", "盾击"]), $.n, true) ?? $.n));
      return (R.str((R.str((R.str((R.bool(R.eq($.key, "on_summon_search", true)) ? "📣检索" : "🔍检索：")) + R.str($.kw_short))) + R.str(" "))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "steal_enemy_field_trap", true))) {
      return (R.str("🌪️拆场收雷 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "miracle_kiko", true))) {
      return (R.str("🎲奇迹：强运 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "set_funnel_trap_if_empty", true))) {
      return (R.str("🪤潜地伏击 ") + R.str((R.bool(R.eq($.n, "2", true)) ? 14 : 10)));
    }
    if (R.bool(R.eq($.key, "on_summon_energy", true))) {
      return (R.str((R.str((R.str("📣登场：能量 ") + R.str((R.lookup($.colors, $.n, true) ?? $.n)))) + R.str(" "))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "on_summon_gain_atk", true))) {
      return (R.str("📣登场：加攻 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "on_summon_poison_both", true))) {
      return (R.str("📣登场：剧毒 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "hone_skip_attack", true))) {
      return (R.str("⛩️养刀 ") + R.str($.n));
    }
    if (R.bool((R.bool(R.eq($.key, "aura_strike_card_grow", true)) || R.bool(R.eq($.key, "aura_strike_hit_grow", true))))) {
      return (R.str("⛩️光环：百出 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "aura_poison_on_strike", true))) {
      return (R.str("⛩️光环：渗透 ") + R.str($.n));
    }
    if (R.bool(R.eq($.key, "aura_refund_direct_spell", true))) {
      return (R.str("⛩️光环：灵力 ") + R.str($.n));
    }
    if (R.bool((R.bool(R.eq($.key, "strike", true)) || R.bool(R.eq($.key, "strike_artillery", true))))) {
      return (R.str((R.str((R.bool(R.eq($.key, "strike_artillery", true)) ? "🎯越线进击 " : "⚔️进击 ")) + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "followup", true))) {
      return (R.str((R.str("🤝追击 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "shield_slam", true))) {
      return (R.str((R.str("🛡️盾击 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "bonus_amp", true))) {
      return (R.str((R.str("📈临时增幅 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "strike_boost", true))) {
      return (R.str((R.str("🔧进击强化 ") + R.str((R.num(R.int($.n)) * R.num(10))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "field_domain", true))) {
      return (R.str("🏛️场地：") + R.str(R.at(R.dict([
        "heal_both_4_clean_freeze", "圣所",
        "heal_both_6_def_1_clean_freeze", "圣所",
        "valhalla_2", "英灵",
        "valhalla_3", "英灵",
        "peep_room_1", "蹲站",
        "peep_room_2", "蹲站",
        "viridian_1", "常磐",
        "viridian_2", "常磐",
        "digital_life_1", "数字生命",
        "digital_life_2", "数字生命",
        "baycity_park_1", "湾城",
        "baycity_park_2", "湾城"
      ]), $.n)));
    }
    if (R.bool(R.eq($.key, "field_countdown", true))) {
      return (R.str((R.str((R.str("🚨倒数 ") + R.str($.n))) + R.str("："))) + R.str((R.bool(R.eq(c.f.strpos($.n2, "nuke_"), 0, true)) ? "核爆" : "八禁")));
    }
    if (R.bool(R.eq($.key, "trap_set", true))) {
      return (R.str("🪤伏击：") + R.str(R.at(R.dict(["on_enemy_summon", "阔剑", "on_enemy_combo2", "诡雷", "on_enemy_big_card", "脉冲", "on_enemy_heal_or_energy", "毒饵", "on_enemy_heavy_hit", "反噬"]), $.n)));
    }
    if (R.bool(R.eq($.key, "mastery_mon", true))) {
      return (R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str((R.str("🌟") + R.str(R.at($.colors, $.n)))) + R.str("极意 "))) + R.str($.n2))) + R.str("：+"))) + R.str($.n3))) + R.str("/+"))) + R.str(R.at($.v, 3)))) + R.str("/+"))) + R.str(R.at($.v, 4)));
    }
    if (R.bool(R.eq($.key, "mastery_deathnote", true))) {
      return (R.str((R.str((R.str("🌟🔵极意 ") + R.str($.n))) + R.str("：抹杀·伤"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "on_summon_jinx", true))) {
      return (R.str("📣倒数 1：毒奶") + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "hoard_slides", true))) {
      return (R.str((R.str((R.str("🐹囤积：防") + R.str($.n))) + R.str("／血"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "hoard_feast", true))) {
      return (R.str((R.str((R.str("🐹囤积：血") + R.str($.n))) + R.str("／绿能"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "gain_monster_stats", true))) {
      return (R.str((R.str((R.str((R.str((R.str("💪帮手强化 +") + R.str($.n))) + R.str("/+"))) + R.str($.n2))) + R.str("/+"))) + R.str($.n3));
    }
    if (R.bool(R.eq($.key, "desperate_burst", true))) {
      return (R.str((R.str((R.str("🔥绝境 ≤") + R.str($.n))) + R.str("：穿伤"))) + R.str($.n2));
    }
    $.vol3 = R.dict([
      "surge_boost_hand", "⚡全手减费",
      "summon_self_or_heal", "♻️跃出／恢复",
      "upload_on_death", "💀上传",
      "steal_valkyrie_soul", "🧲偷魂",
      "draw_safe", "🃏安全抽牌",
      "copy_enemy_last_card", "🤖复刻减费",
      "rewind_last_played", "⏪回收减费",
      "on_summon_draw", "📣登场：抽牌"
    ]);
    if (R.bool((R.lookup($.vol3, $.key) != null))) {
      return (R.str((R.str(R.at($.vol3, $.key)) + R.str(" "))) + R.str($.n));
    }
    if (R.bool(R.eq($.key, "growth", true))) {
      return (R.str((R.str((R.str((R.str((R.str("🌱成长 +") + R.str($.n))) + R.str("/+"))) + R.str($.n2))) + R.str("/+"))) + R.str($.n3));
    }
    if (R.bool((R.bool((R.bool(R.eq($.key, "gen", true)) || R.bool(R.eq($.key, "add_gen", true)))) || R.bool(R.eq($.key, "add_energy", true))))) {
      return (R.str((R.str((R.str((R.bool(R.eq($.key, "add_energy", true)) ? "⚡能量 " : "⚡产能 ")) + R.str((R.lookup($.colors, $.n, true) ?? "敌方随机")))) + R.str(" "))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "gain_atk_def", true))) {
      return (R.str((R.str((R.str("⚔攻防 +") + R.str($.n2))) + R.str("/+"))) + R.str($.n3));
    }
    if (R.bool(R.eq($.key, "set_thorns", true))) {
      return (R.str((R.str((R.str("🌵反噬 ") + R.str((R.num(R.num(c.f.substr($.n2, 6))) * R.num(100))))) + R.str("% · 上限"))) + R.str(c.f.substr($.n3, 4)));
    }
    if (R.bool(R.eq($.key, "set_evade", true))) {
      return (R.bool(R.eq($.n2, "2", true)) ? "⚡偏斜反击" : "💨偏斜");
    }
    if (R.bool((R.bool(R.eq($.key, "steal_stat", true)) || R.bool(R.eq($.key, "on_summon_steal_stat", true))))) {
      return (R.str((R.str((R.str((R.bool(R.eq($.key, "steal_stat", true)) ? "🧲夺取 " : "📣登场：夺取 ")) + R.str((R.lookup(R.dict(["atk", "攻", "def", "防", "energy", "能量", "gen_max", "产能"]), $.n, true) ?? "")))) + R.str(" "))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "promote", true))) {
      return (R.str((R.str((R.str((R.str((R.str((R.str((R.str("👑过河 +") + R.str($.n))) + R.str("/+"))) + R.str($.n2))) + R.str("/+"))) + R.str($.n3))) + R.str(" · 轰炸"))) + R.str(R.at($.v, 3)));
    }
    if (R.bool(R.eq($.key, "headshot", true))) {
      return (R.str((R.str((R.str("🎯穿杨 ≤") + R.str($.n))) + R.str("：+"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "desperate_draw", true))) {
      return (R.str((R.str((R.str("🔥绝境 ≤") + R.str($.n))) + R.str("：抽"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "combo_attack_bonus", true))) {
      return (R.str((R.str((R.str("🔗连击 ") + R.str($.n))) + R.str("：攻+"))) + R.str($.n2));
    }
    if (R.bool(R.eq($.key, "aura_bug_draw", true))) {
      return (R.str("⛩️增殖：") + R.str((R.bool(R.eq($.n, "0", true)) ? "抽1" : (R.str("黄+") + R.str($.n)))));
    }
    if (R.bool(R.eq($.key, "clone_monster_stats", true))) {
      return (R.str((R.str("🧬复制 ") + R.str((R.num(R.num($.n)) * R.num(100))))) + R.str("%"));
    }
    if (R.bool(R.eq($.key, "buff_or_summon_guardian", true))) {
      return (R.str((R.str((R.str((R.str((R.str("🛡️召唤／强化 ") + R.str(c.f.substr($.n, 4)))) + R.str("/"))) + R.str(c.f.substr($.n2, 4)))) + R.str("/"))) + R.str(c.f.substr($.n3, 3)));
    }
    $.targeted = R.dict([
      "gain_atk", "⚔加攻",
      "gain_def", "▣加防",
      "gain_hp", "♥恢复",
      "lose_hp", "💥直伤",
      "add_regen", "💚回血",
      "add_poison", "☠️剧毒",
      "gain_monster_def", "▣帮手加防",
      "gain_monster_hp", "♥帮手回血",
      "lose_monster_hp", "💥伤帮手",
      "gain_barrier", "🧿符盾",
      "invert_or_burst_poison", "☠️反转／毒爆"
    ]);
    if (R.bool((R.lookup($.targeted, $.key) != null))) {
      return (R.str((R.str((R.str(R.at($.targeted, $.key)) + R.str((R.bool((R.bool(R.eq($.key, "gain_hp", true)) && R.bool(R.eq($.n, "enemy", true)))) ? "敌方" : "")))) + R.str(" "))) + R.str($.n2));
    }
    $.numbered = c.table("BUFFALO/fcg/presentation","numbered");
    if (R.bool((R.lookup($.numbered, $.key) != null))) {
      return (R.str((R.str((R.str(R.at($.numbered, $.key)) + R.str(" "))) + R.str($.n))) + R.str((R.bool(R.eq($.key, "weaken_enemy", true)) ? (R.str("/") + R.str($.n2)) : "")));
    }
    throw c.create("LogicException", [(R.str("Missing short rule: ") + R.str($.key))]);
    return null;
  });
  c.declare("fcg_card_short_rules", function rule_fcg_card_short_rules(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card"]);
    $.out = R.record();
    const _loop3Source = c.f.fcg_tokens(R.at($.card, "ops"));
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.op = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "out")).value = (R.str((R.str("【") + R.str(c.f.fcg_short_token($.op, $.card)))) + R.str("】"));
    }
    return c.f.preg_replace("/(\\d+(?:\\.\\d+)?)/", "<strong class=\"fcg-num\">$1</strong>", c.f.fcg_html(c.f.implode(" ", $.out)));
    return null;
  });
  c.declare("fcg_token_keywords", function rule_fcg_token_keywords(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["op","card"]);
    $.short = R.copy(c.f.fcg_short_token($.op, $.card));
    c.f.preg_match("/[\\p{Han}／]+/u", $.short, R.slot($, "label"));
    $.out = R.list([R.copy(R.at($.label, 0))]);
    if (R.bool(R.eq(R.at($.out, 0), "恢复敌方", true))) {
      R.child(R.slot($, "out"), 0).value = "恢复";
    }
    if (R.bool(R.eq(R.at($.out, 0), "越线进击", true))) {
      R.child(R.slot($, "out")).value = "进击";
    }
    if (R.bool(R.eq(c.f.strpos($.op, "aura_"), 0, true))) {
      R.child(R.slot($, "out")).value = "光环";
    }
    if (R.bool((R.bool(R.eq(c.f.strpos($.op, "on_summon_"), 0, true)) || R.bool(R.eq(c.f.strpos($.op, "freeze_on_summon("), 0, true))))) {
      R.child(R.slot($, "out")).value = "登场";
    }
    if (R.bool(c.f.preg_match("/光环：([\\p{Han}]+)/u", $.short, R.slot($, "aura")))) {
      R.child(R.slot($, "out")).value = R.copy(R.at($.aura, 1));
    }
    if (R.bool((R.bool(c.f.preg_match("/^relay\\((?:ALL|[WRYGB]),\\s*\\d+,\\s*(.*)\\)$/s", $.op, R.slot($, "p"))) || R.bool(c.f.preg_match("/^countdown\\(\\d+,\\s*(.*)\\)$/s", $.op, R.slot($, "p")))))) {
      const _loop4Source = c.f.fcg_tokens(R.at($.p, 1));
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.sub = R.copy(_loop4Source[_loop4Key]);
        $.out = R.copy(c.f.array_merge($.out, c.f.fcg_token_keywords($.sub, $.card)));
      }
    }
    if (R.bool((R.bool(c.f.preg_match("/^(gamble|refactor)\\((.*)\\)$/", $.op, R.slot($, "p"))) || R.bool(c.f.preg_match("/^(mastery)\\([WRYGB],\\s*\\d+,\\s*(.*)\\)$/", $.op, R.slot($, "p")))))) {
      const _loop5Source = c.f.fcg_tokens(R.at($.p, 2));
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.sub = R.copy(_loop5Source[_loop5Key]);
        $.out = R.copy(c.f.array_merge($.out, c.f.fcg_token_keywords($.sub, $.card)));
      }
    }
    if (R.bool(c.f.preg_match("/^(combo|resonance)\\(([^,]+),\\s*(.*)\\)$/", $.op, R.slot($, "condition")))) {
      const _loop6Source = c.f.fcg_tokens(R.at($.condition, 3));
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.sub = R.copy(_loop6Source[_loop6Key]);
        $.out = R.copy(c.f.array_merge($.out, c.f.fcg_token_keywords($.sub, $.card)));
      }
    } else if (R.bool(c.f.preg_match("/^combo_(\\d+)_(.*)$/", $.op, R.slot($, "condition")))) {
      $.out = R.copy(c.f.array_merge($.out, c.f.fcg_token_keywords(c.f.preg_replace("/^pierce\\(/", "pierce_enemy(", R.at($.condition, 2)), $.card)));
    }
    return c.f.array_values(c.f.array_unique($.out));
    return null;
  });
  c.declare("fcg_card_glossary", function rule_fcg_card_glossary(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["card"]);
    $.out = R.record();
    const _loop7Source = c.f.fcg_tokens(R.at($.card, "ops"));
    _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
      c.tick();
      $.op = R.copy(_loop7Source[_loop7Key]);
      $.sub = R.copy($.card);
      R.child(R.slot($, "sub"), "ops").value = R.copy($.op);
      R.child(R.slot($, "out")).value = R.dict(["label", R.copy(c.f.fcg_short_token($.op, $.card)), "text", R.copy(c.f.fcg_card_rules($.sub)), "keywords", R.copy(c.f.fcg_token_keywords($.op, $.card))]);
    }
    return $.out;
    return null;
  });
  c.declare("fcg_load_bgm_config", function rule_fcg_load_bgm_config(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    c.include((R.str(c.constant("GAME_ROOT")) + R.str("gamedata/ruleset/FCG/cache/audio_1.php")), $, false, true);
    return R.dict(["tracks", R.copy(c.f.array_values($.bgm_Query)), "force_loop", R.copy($.Force_Loop), "events", R.copy($.event_bgm_list)]);
    return null;
  });
  c.declare("fcg_bootstrap", function rule_fcg_bootstrap(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","csrf","shop"]);
    try {
      R.alias(R.slot($, "titles_list"), R.slot(c.globals, "titles_list"));
      $.cards = R.copy(c.f.fcg_cards());
      const _loop8Source = $.cards;
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        R.alias(R.slot($, "card"), R.slot(_loop8Source, _loop8Key));
        R.child(R.slot($, "card"), "rules").value = R.copy(c.f.fcg_card_rules($.card));
        R.child(R.slot($, "card"), "short_rules").value = R.copy(c.f.fcg_card_short_rules($.card));
        R.child(R.slot($, "card"), "glossary").value = R.copy(c.f.fcg_card_glossary($.card));
        $.combo_min = null;
        $.res_colors = R.record();
        const _loop9Source = c.f.fcg_tokens(R.at($.card, "ops"));
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.op = R.copy(_loop9Source[_loop9Key]);
          if (R.bool((R.bool(c.f.preg_match("/^combo\\((\\d+),/", $.op, R.slot($, "p"))) || R.bool(c.f.preg_match("/^combo_(\\d+)_/", $.op, R.slot($, "p")))))) {
            $.n = R.int(R.at($.p, 1));
            $.combo_min = R.copy((R.bool(R.eq($.combo_min, null, true)) ? $.n : c.f.min($.combo_min, $.n)));
          } else if (R.bool(c.f.preg_match("/^resonance\\(([^,]+),/", $.op, R.slot($, "p")))) {
            R.child(R.slot($, "res_colors")).value = R.copy(R.at($.p, 1));
          }
        }
        R.child(R.slot($, "card"), "combo_min").value = R.copy($.combo_min);
        R.child(R.slot($, "card"), "res_colors").value = R.copy(c.f.array_values(c.f.array_unique($.res_colors)));
        R.child(R.slot($, "card"), "escort").value = R.copy(c.f.in_array("escort", c.f.fcg_tokens(R.at($.card, "ops")), true));
        R.child(R.slot($, "card"), "refactor").value = !R.eq(c.f.strpos(R.at($.card, "ops"), "refactor("), false, true);
        $.relay = R.copy(c.f.fcg_find_relay(R.at($.card, "ops")));
        R.child(R.slot($, "card"), "relay").value = R.copy((R.bool($.relay) ? R.dict(["color", R.copy(R.at($.relay, "color")), "cost", R.copy(R.at($.relay, "cost"))]) : null));
        R.remove($.card, "ops");
      }
      R.remove($, "card");
      $.opponents = R.copy(c.f.fcg_opponents());
      const _loop10Source = $.opponents;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        R.alias(R.slot($, "o"), R.slot(_loop10Source, _loop10Key));
        R.remove($.o, "deck");
      }
      R.remove($, "o");
      $.emotes = R.record();
      const _loop11Source = c.f.glob((R.str(c.constant("GAME_ROOT")) + R.str("img/emoticons/*.png")));
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.file = R.copy(_loop11Source[_loop11Key]);
        R.child(R.slot($, "emotes")).value = R.copy(c.f.basename($.file, ".png"));
      }
      return c.f.json_encode(R.dict([
        "state", R.copy($.state),
        "csrf", R.copy($.csrf),
        "shop", R.copy($.shop),
        "cards", R.copy($.cards),
        "opponents", R.copy(c.f.array_values($.opponents)),
        "quiz_defs", R.copy(c.f.fcg_quiz_definitions()),
        "starter_decks_meta", R.copy(c.f.fcg_color_starter_decks()),
        "bgm", R.copy(c.f.fcg_load_bgm_config()),
        "emotes", R.copy($.emotes),
        "catalog", R.copy(c.f.array_values(c.f.fcg_catalog())),
        "draft_tiers", R.copy(c.f.fcg_draft_tiers()),
        "titles", c.asObject($.titles_list),
        "stickers", c.asObject(c.f.fcg_stickers())
      ]), R.arithmetic(R.arithmetic(R.arithmetic(R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_HEX_TAG")), "|", c.constant("JSON_HEX_AMP")), "|", c.constant("JSON_HEX_APOS")), "|", c.constant("JSON_HEX_QUOT")), "|", c.constant("JSON_THROW_ON_ERROR")));
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
