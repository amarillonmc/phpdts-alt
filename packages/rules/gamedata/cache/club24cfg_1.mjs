// BUFFALO · gamedata/cache/club24cfg_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return R.dict([
    "roulette_mult_low", 1,
    "roulette_mult_high", 7,
    "roulette_rage", 127,
    "roulette_unarmed_cap", 3337,
    "gamble_rage", 30,
    "gamble_rage_lv3", 20,
    "reforge_rage", 20,
    "reforge_rage_lv3", 15,
    "shop_mult_min", 0.01,
    "shop_mult_max", 2.98,
    "allin_fluc_min", 0.5,
    "allin_fluc_max", 1.5,
    "allin_neg_pct", 20,
    "item_effect_mult", 2,
    "item_durability_mult", 2,
    "weapon_attrs", "cdefikLNnoprRSuwxyVz",
    "armor_attrs", "AaBbCDEFGHhIKMPqUWVxz",
    "accessory_attrs", "AaBbCDEFGHhIKMPqUWcdefikLNnpruwxyVz",
    "exempt_items", R.list([
      "⟦i01714⟧",
      "⟦i00405⟧",
      "⟦i01152⟧",
      "⟦i00402⟧",
      "⟦i00408⟧",
      "⟦i02604⟧",
      "⟦i02605⟧",
      "⟦i02606⟧",
      "⟦i01800⟧",
      "⟦i00111⟧",
      "⟦i01809⟧",
      "⟦i01818⟧",
      "⟦i00099⟧",
      "⟦i00200⟧",
      "⟦i00205⟧",
      "⟦i02929⟧",
      "⟦i02745⟧",
      "⟦i02746⟧",
      "⟦i02935⟧",
      "⟦i01930⟧",
      "⟦i00947⟧",
      "⟦i00009⟧",
      "⟦i00007⟧"
    ])
  ]);
  return 1;
}
