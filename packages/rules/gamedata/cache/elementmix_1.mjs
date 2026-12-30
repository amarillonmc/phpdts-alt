// BUFFALO · gamedata/cache/elementmix_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.no_type_to_e_list = R.record();
  $.no_itm_to_e_list = c.table("BUFFALO/elementmix_1","no_itm_to_e_list");
  $.no_itmk_to_e_list = c.table("BUFFALO/elementmix_1","no_itmk_to_e_list");
  $.no_itmsk_to_e_list = c.table("BUFFALO/elementmix_1","no_itmsk_to_e_list");
  $.no_emix_circulation = 0;
  $.split_itm_fix = c.table("BUFFALO/elementmix_1","split_itm_fix");
  $.split_spitm_fix = c.table("BUFFALO/elementmix_1","split_spitm_fix");
  $.split_spcorpse_fix = c.table("BUFFALO/elementmix_1","split_spcorpse_fix");
  $.split_corpse_lvl_r = 1;
  $.split_default_itmk_r = 0.8;
  $.split_itmk_r = c.table("BUFFALO/elementmix_1","split_itmk_r");
  $.split_default_itmsk_fix = 50;
  $.split_itmsk_fix = c.table("BUFFALO/elementmix_1","split_itmsk_fix");
  $.temp_etags = c.table("BUFFALO/elementmix_1","temp_etags");
  $.flip_d_tag = c.table("BUFFALO/elementmix_1","flip_d_tag");
  $.flip_s_tag = c.table("BUFFALO/elementmix_1","flip_s_tag");
  $.max_emix_itme_start = 45;
  $.max_emix_itme_up = 29;
  $.emix_fixlist = c.table("BUFFALO/elementmix_1","emix_fixlist");
  $.rand_emix_fixlist = c.table("BUFFALO/elementmix_1","rand_emix_fixlist");
  $.dommix_list = c.table("BUFFALO/elementmix_1","dommix_list");
  $.submix_list = c.table("BUFFALO/elementmix_1","submix_list");
  $.random_submix_list = c.table("BUFFALO/elementmix_1","random_submix_list");
  $.repeat_subtags = c.table("BUFFALO/elementmix_1","repeat_subtags");
  $.emix_luck_info = c.table("BUFFALO/elementmix_1","emix_luck_info");
  $.emix_tips_arr = c.table("BUFFALO/elementmix_1","emix_tips_arr");
  $.emix_name_brackets_arr = c.table("BUFFALO/elementmix_1","emix_name_brackets_arr");
  $.emix_name_prefix_arr = c.table("BUFFALO/elementmix_1","emix_name_prefix_arr");
  $.emix_name_meta_arr = c.table("BUFFALO/elementmix_1","emix_name_meta_arr");
  $.emix_name_tail_arr = c.table("BUFFALO/elementmix_1","emix_name_tail_arr");
  $.itmk_to_itmsk_tags = c.table("BUFFALO/elementmix_1","itmk_to_itmsk_tags");
  $.emix_slip = c.table("BUFFALO/elementmix_1","emix_slip");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    const _loop1Source = $.emix_fixlist;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.recipe = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(R.eq((R.lookup(R.lookup($.recipe, "result", true), 0, true) ?? ""), "⟦i00402⟧", true))) {
        R.remove($.emix_fixlist, $.key);
      }
    }
    $.emix_fixlist = R.copy(c.f.array_values($.emix_fixlist));
    R.child(R.slot($, "split_spcorpse_fix"), 7).value = R.dict(["⟦n00015⟧", "r_1-0", "⟦n00016⟧", "r_1-1", "⟦n00017⟧", "r_1-2"]);
  }
  return 1;
}
