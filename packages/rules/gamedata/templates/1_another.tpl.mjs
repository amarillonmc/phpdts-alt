// BUFFALO · gamedata/templates/1_another.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"color-scheme\" content=\"dark\">\n  <title>AN:OTHER · ⟪011811⟫</title>\n  <link rel=\"stylesheet\" href=\"gamedata/ruleset/ANOTHER/assets/another.css\">\n  <script src=\"gamedata/ruleset/ANOTHER/assets/another.js\" defer></script>\n</head>\n<body>\n");
  c.emit($.another_body);
  c.emit("<noscript><p class=\"an-error\">AN:OTHER ⟪011812⟫ JavaScript ⟪011813⟫</p></noscript>\n</body>\n</html>\n");
  return 1;
}
