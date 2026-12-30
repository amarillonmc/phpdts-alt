// BUFFALO · gamedata/cache/itmpara_tooltip.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmpara_tooltip = R.dict([
    "AddDamageRaw", R.dict([
      "title", "⟪002648⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_37(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddDamagePercentage", R.dict([
      "title", "⟪002648⟫",
      "format", "{value}",
      "suffix", "%",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_46(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "DecreaseDamageRaw", R.dict([
      "title", "⟪002649⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_55(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "DecreaseDamagePercentage", R.dict([
      "title", "⟪002649⟫",
      "format", "{value}",
      "suffix", "%",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_64(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMhpInCombat", R.dict([
      "title", "⟪002650⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_75(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMspInCombat", R.dict([
      "title", "⟪002651⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_84(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMssInCombat", R.dict([
      "title", "⟪002652⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_93(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerAttInCombat", R.dict([
      "title", "⟪002653⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_102(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerDefInCombat", R.dict([
      "title", "⟪002654⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_111(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWpInCombat", R.dict([
      "title", "⟪002655⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_120(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWkInCombat", R.dict([
      "title", "⟪002656⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_129(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWgInCombat", R.dict([
      "title", "⟪002657⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_138(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWcInCombat", R.dict([
      "title", "⟪002658⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_147(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWdInCombat", R.dict([
      "title", "⟪002659⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_156(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWfInCombat", R.dict([
      "title", "⟪002660⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_165(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMoneyInCombat", R.dict([
      "title", "⟪002661⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_174(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerRageInCombat", R.dict([
      "title", "⟪002662⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_183(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMhpInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002664⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_194(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMspInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002665⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_203(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMssInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002666⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_212(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerAttInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002667⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_221(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerDefInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002668⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_230(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWpInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002669⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_239(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWkInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002670⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_248(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWgInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002671⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_257(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWcInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002672⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_266(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWdInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002673⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_275(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerWfInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002674⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_284(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerMoneyInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002675⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_293(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "AddPlayerRageInSearchMove", R.dict([
      "title", "⟪002663⟫/⟪002676⟫",
      "format", "{value}",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_302(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "IsPlatformItem", R.dict([
      "title", "⟪002677⟫",
      "format", "⟪002678⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_313(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "PlatformIsTimed", R.dict([
      "title", "⟪002679⟫",
      "format", "⟪002680⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_322(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "PlatformChargeBaseValue", R.dict([
      "title", "⟪002681⟫",
      "format", "{value}",
      "suffix", "⟪002682⟫",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_331(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ]),
    "IsQuestItem", R.dict([
      "title", "⟪002683⟫",
      "format", "⟪002684⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_342(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "isNuclearWeapon", R.dict([
      "title", "⟪002685⟫",
      "format", "⟪002686⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_352(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "IgnoreUpperBreak", R.dict([
      "title", "⟪002687⟫",
      "format", "⟪002688⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_362(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "IgnoreLowerBreak", R.dict([
      "title", "⟪002687⟫",
      "format", "⟪002689⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_370(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return R.eq($.value, 1);
        return null;
      }
    ]),
    "x_rivets", R.dict([
      "title", "⟪002690⟫",
      "format", "⟪002691⟫ {value} ⟪002692⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_378(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return (R.cmp(R.int($.value), 0) > 0);
        return null;
      }
    ]),
    "sponsor", R.dict([
      "title", "⟪002693⟫",
      "format", "⟪002694⟫{value}⟪002695⟫",
      "suffix", "",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_386(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return !R.bool(!R.bool($.value));
        return null;
      }
    ]),
    "lore", R.dict([
      "title", "",
      "format", "{value}",
      "suffix", "",
      "color", "lore",
      "condition", function rule_closure_gamedata_cache_itmpara_tooltip_php_397(..._args) {
        const $ = R.bindArgs(R.scope(), _args, ["item_type","value"]);
        return true;
        return null;
      }
    ])
  ]);
  return 1;
}
