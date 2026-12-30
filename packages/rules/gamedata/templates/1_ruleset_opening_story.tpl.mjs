// BUFFALO · gamedata/templates/1_ruleset_opening_story.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/ruleset/story_config.php")), $, true, false);
  $.ruleset_story_pages = R.copy(c.f.get_ruleset_story_pages($.ruleset_story_id, "opening", $.hp, $.state, $.winmode));
  $.ruleset_story_endpage = (R.num(c.f.count($.ruleset_story_pages)) - R.num(1));
  c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">");
  c.emit($.ruleset_story_endpage);
  c.emit("</div>\n");
  if (R.bool(c.f.is_array($.ruleset_story_pages))) {
    const _loop1Source = $.ruleset_story_pages;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.story_page_id = _loop1Key;
      $.story_page = R.copy(_loop1Source[_loop1Key]);
      c.emit("<div id=\"op_sht_");
      c.emit($.story_page_id);
      c.emit("\" class=\"shootings\">\n");
      c.emit($.story_page);
      c.emit("</div>\n");
    }
  }
  return 1;
}
