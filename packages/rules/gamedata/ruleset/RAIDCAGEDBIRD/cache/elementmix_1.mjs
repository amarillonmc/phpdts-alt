// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/elementmix_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.no_type_to_e_list = R.record();
  $.no_itm_to_e_list = c.table("RAIDCAGEDBIRD/elementmix_1","no_itm_to_e_list");
  $.no_itmk_to_e_list = c.table("RAIDCAGEDBIRD/elementmix_1","no_itmk_to_e_list");
  $.no_itmsk_to_e_list = c.table("RAIDCAGEDBIRD/elementmix_1","no_itmsk_to_e_list");
  $.no_emix_circulation = 0;
  $.split_itm_fix = c.table("RAIDCAGEDBIRD/elementmix_1","split_itm_fix");
  $.split_spitm_fix = c.table("RAIDCAGEDBIRD/elementmix_1","split_spitm_fix");
  $.split_spcorpse_fix = c.table("RAIDCAGEDBIRD/elementmix_1","split_spcorpse_fix");
  $.split_corpse_lvl_r = 1;
  $.split_default_itmk_r = 0.8;
  $.split_itmk_r = c.table("RAIDCAGEDBIRD/elementmix_1","split_itmk_r");
  $.split_default_itmsk_fix = 50;
  $.split_itmsk_fix = c.table("RAIDCAGEDBIRD/elementmix_1","split_itmsk_fix");
  $.temp_etags = c.table("RAIDCAGEDBIRD/elementmix_1","temp_etags");
  $.flip_d_tag = c.table("RAIDCAGEDBIRD/elementmix_1","flip_d_tag");
  $.flip_s_tag = c.table("RAIDCAGEDBIRD/elementmix_1","flip_s_tag");
  $.max_emix_itme_start = 45;
  $.max_emix_itme_up = 29;
  $.emix_fixlist = c.table("RAIDCAGEDBIRD/elementmix_1","emix_fixlist");
  $.rand_emix_fixlist = c.table("RAIDCAGEDBIRD/elementmix_1","rand_emix_fixlist");
  $.dommix_list = c.table("RAIDCAGEDBIRD/elementmix_1","dommix_list");
  $.submix_list = c.table("RAIDCAGEDBIRD/elementmix_1","submix_list");
  $.random_submix_list = c.table("RAIDCAGEDBIRD/elementmix_1","random_submix_list");
  $.repeat_subtags = c.table("RAIDCAGEDBIRD/elementmix_1","repeat_subtags");
  $.emix_luck_info = c.table("RAIDCAGEDBIRD/elementmix_1","emix_luck_info");
  $.emix_tips_arr = c.table("RAIDCAGEDBIRD/elementmix_1","emix_tips_arr");
  $.emix_name_brackets_arr = c.table("RAIDCAGEDBIRD/elementmix_1","emix_name_brackets_arr");
  $.emix_name_prefix_arr = c.table("RAIDCAGEDBIRD/elementmix_1","emix_name_prefix_arr");
  $.emix_name_meta_arr = c.table("RAIDCAGEDBIRD/elementmix_1","emix_name_meta_arr");
  $.emix_name_tail_arr = c.table("RAIDCAGEDBIRD/elementmix_1","emix_name_tail_arr");
  $.itmk_to_itmsk_tags = c.table("RAIDCAGEDBIRD/elementmix_1","itmk_to_itmsk_tags");
  $.emix_slip = c.table("RAIDCAGEDBIRD/elementmix_1","emix_slip");
  return 1;
}
