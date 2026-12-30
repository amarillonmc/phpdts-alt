// BUFFALO · gamedata/templates/1_headlink.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div class=\"headerlink\" >\n<a href=\"index.php\">>>⟪013167⟫</a>\n<a href=\"game.php\">>>⟪010991⟫</a>\n<a href=\"map.php\">>>⟪013171⟫</a>\n<a href=\"news.php\">>>⟪011873⟫</a>\n<a href=\"alive.php\">>>⟪013172⟫</a>\n<a href=\"winner.php\">>>⟪013173⟫</a>\n<a href=\"help.php\">>>⟪013175⟫</a>\n<a href=\"admin.php\">>>⟪011475⟫</a>\n<a href=\"https://bbs.brdts.online/\">>>⟪013180⟫</a>\n<a href=\"");
  c.emit($.homepage);
  c.emit("\" target=\"_blank\">>>⟪013183⟫</a>\n</div>\n");
  return 1;
}
