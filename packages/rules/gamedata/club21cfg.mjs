// BUFFALO · gamedata/club21cfg.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.itmsk_extract_rate = c.table("BUFFALO/base/club21cfg","itmsk_extract_rate");
  $.itms_extract_rate = c.table("BUFFALO/base/club21cfg","itms_extract_rate");
  $.itms_infinite_extract_rate = c.table("BUFFALO/base/club21cfg","itms_infinite_extract_rate");
  $.itme_extract_rate = c.table("BUFFALO/base/club21cfg","itme_extract_rate");
  $.insert_rate = c.table("BUFFALO/base/club21cfg","insert_rate");
  $.merge_rate = c.table("BUFFALO/base/club21cfg","merge_rate");
  $.item_name_fragment_list = c.table("BUFFALO/base/club21cfg","item_name_fragment_list");
  $.name_fragment_rate = c.table("BUFFALO/base/club21cfg","name_fragment_rate");
  $.name_fragment_available_num = c.table("BUFFALO/base/club21cfg","name_fragment_available_num");
  return 1;
}
