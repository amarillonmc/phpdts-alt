// BUFFALO · gamedata/templates/1_user_profile.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<link rel=\"stylesheet\" href=\"templates/default/assets/achievement-album.css?v=20261212\">\n<div class=\"ach-album\" id=\"ach-album\">\n<header class=\"ac-cover\">\n<div class=\"ac-owner\">\n<img class=\"ac-avatar\" src=\"img/");
  c.emit($.avatar);
  c.emit("\" alt=\"\">\n<div><strong>");
  c.emit($.username);
  c.emit("</strong><div class=\"ac-nick\">");
  c.emit($.nickinfo);
  c.emit("</div>\n");
  if (R.bool($.curuser)) {
    c.emit("<a href=\"user.php\">⟪017332⟫</a>\n");
  }
  c.emit("</div>\n</div>\n<div class=\"ac-brand\">\n<svg viewBox=\"0 0 94 44\" aria-hidden=\"true\"><path d=\"M47 39C35 30 25 30 14 29V9L8 7V33Q29 33 47 40Q65 33 86 33V7L80 9V29Q62 29 47 39V20M14 9Q29 9 40 17M80 9Q65 9 54 17M47 0L50 9L58 12L50 15L47 24L44 15L36 12L44 9Z\"/><path d=\"M19 15L35 19M19 21L39 26M75 15L59 19M75 21L55 26\"/></svg>\n<h1>⟪017333⟫</h1>\n<div>⟪017334⟫ <b>");
  c.emit(R.at($.album, "unlocked"));
  c.emit("</b> / ");
  c.emit(R.at($.album, "total"));
  c.emit("</div>\n</div>\n<div class=\"ac-stats\">\n<span>⟪017234⟫<b>");
  c.emit($.validgames);
  c.emit("</b></span><span>⟪017235⟫<b>");
  c.emit($.wingames);
  c.emit("</b></span><span>⟪011765⟫<b>");
  c.emit($.winning_rate);
  c.emit("</b></span>\n<div><span>⟪011294⟫ <b>");
  c.emit($.credits);
  c.emit("</b></span> <span>⟪008732⟫ <b>");
  c.emit($.credits2);
  c.emit("</b></span></div>\n</div>\n</header>\n");
  if (R.bool($.showcase_error)) {
    c.emit("<p class=\"ac-alert\" role=\"alert\">");
    c.emit($.showcase_error);
    c.emit("</p>\n");
  }
  if (R.bool($.showcase_json)) {
    c.emit("<link rel=\"stylesheet\" href=\"templates/default/assets/showcase.css?v=20261217\">\n<section id=\"showcase\" aria-label=\"⟪017335⟫\"></section>\n<script type=\"application/json\" id=\"showcase-data\">");
    c.emit($.showcase_json);
    c.emit("</script>\n<script src=\"templates/default/assets/showcase.js?v=20261217b\" defer></script>\n");
  }
  c.emit("<nav class=\"ac-tabs\" aria-label=\"⟪017336⟫\">\n<button type=\"button\" class=\"ac-tab\" data-tab=\"daily\" aria-pressed=\"true\">⟪000174⟫</button>\n");
  if (R.bool(c.f.is_array(R.at($.album, "pages")))) {
    const _loop1Source = R.at($.album, "pages");
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.kind = _loop1Key;
      $.page = R.copy(_loop1Source[_loop1Key]);
      c.emit("<button type=\"button\" class=\"ac-tab\" data-tab=\"");
      c.emit($.kind);
      c.emit("\" aria-pressed=\"false\">");
      c.emit(R.at($.page, "name"));
      c.emit("</button>\n");
    }
  }
  c.emit("</nav>\n<div class=\"ac-paper\">\n<section data-page=\"daily\">\n<div class=\"ac-heading\">\n<div><h2>⟪000174⟫\n");
  if (R.bool(!R.bool(R.at($.bingo, "legacy")))) {
    c.emit(" <em>BINGO</em>\n");
  }
  c.emit("</h2>\n");
  if (R.bool(R.at($.bingo, "cells"))) {
    c.emit("<span class=\"ac-count\">⟪017337⟫ <b>");
    c.emit($.lit);
    c.emit("</b> / \n");
    c.emit(c.f.count(R.at($.bingo, "cells")));
    c.emit("</span>\n");
  }
  if (R.bool(R.at($.bingo, "lines"))) {
    c.emit("<span class=\"ac-count\">⟪017338⟫ <b>");
    c.emit(R.at($.bingo, "line_count"));
    c.emit("</b> / 8</span>\n");
  }
  c.emit("</div>\n");
  if (R.bool($.curuser)) {
    if (R.bool($.reset_at)) {
      c.emit("<span class=\"ac-clock\">");
      c.emit($.reset_at);
      c.emit(" ⟪017339⟫</span>\n");
    } else {
      c.emit("<form class=\"ac-claim\" action=\"user_profile.php\" method=\"post\">\n<input type=\"hidden\" name=\"action\" value=\"refdaily\">\n<input type=\"hidden\" name=\"token\" value=\"");
      c.emit($.daily_token);
      c.emit("\">\n");
      if (R.bool(R.at($.bingo, "cells"))) {
        c.emit("<span>⟪017340⟫</span><button class=\"ac-action\" type=\"submit\" data-replace>⟪017341⟫</button>\n");
      } else {
        c.emit("<button class=\"ac-action\" type=\"submit\">⟪017342⟫</button>\n");
      }
      c.emit("</form>\n");
    }
  }
  c.emit("</div>\n");
  if (R.bool($.daily_error)) {
    c.emit("<p class=\"ac-alert\" role=\"alert\">⟪017343⟫</p>\n");
  }
  if (R.bool(R.at($.bingo, "legacy"))) {
    c.emit("<p class=\"ac-intro\">⟪017344⟫</p>\n");
  } else {
    c.emit("<p class=\"ac-intro\">⟪017345⟫ <b>⟪017346⟫</b>⟪017347⟫ <b>⟪017348⟫</b>⟪025703⟫</p>\n");
  }
  if (R.bool(R.at($.bingo, "cells"))) {
    c.include(c.f.template("achievement_symbols"), $, false, false);
    c.emit("<div class=\"ac-grid ac-board\">\n");
    if (R.bool(c.f.is_array(R.at($.bingo, "cells")))) {
      const _loop2Source = R.at($.bingo, "cells");
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.index = _loop2Key;
        $.cell = R.copy(_loop2Source[_loop2Key]);
        c.emit("<div class=\"ac-card ac-cell\n");
        if (R.bool(R.at($.cell, "done"))) {
          c.emit(" is-done\n");
        } else if (R.bool(R.at($.cell, "near"))) {
          c.emit(" is-near\n");
        }
        c.emit("\" data-tier=\"");
        c.emit(R.at($.cell, "tier"));
        c.emit("\"\n");
        if (R.bool(R.at($.cell, "done"))) {
          c.emit("role=\"button\" tabindex=\"0\" aria-pressed=\"false\"\n");
        }
        c.emit(">\n<div class=\"ac-turn\">\n<div class=\"ac-face ac-front\">\n<div class=\"ac-emblem\"><svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><use href=\"#daily-");
        c.emit(R.at($.cell, "id"));
        c.emit("\"></use></svg></div>\n<div class=\"ac-copy\">\n<div class=\"ac-name\"><strong>");
        c.emit(R.at($.cell, "name"));
        c.emit("</strong><span class=\"ac-tier\">");
        c.emit(R.at($.cell, "tier"));
        c.emit("</span></div>\n<div class=\"ac-desc\">");
        c.emit(R.at($.cell, "desc"));
        c.emit("</div>\n</div>\n<div class=\"ac-bottom\">\n<div class=\"ac-meter\"><i><i style=\"width:\n");
        c.emit(R.int(c.f.min(100, R.arithmetic((R.num(100) * R.num(R.at($.cell, "progress"))), "/", R.at($.cell, "target")))));
        c.emit("%\"></i></i><b>");
        c.emit(R.at($.cell, "progress"));
        c.emit(" / ");
        c.emit(R.at($.cell, "target"));
        c.emit("</b></div>\n<div class=\"ac-reward\"><span>");
        c.emit(R.at($.cell, "c1"));
        c.emit(" ⟪011294⟫</span><span>");
        c.emit(R.at($.cell, "c2"));
        c.emit(" ⟪008732⟫</span></div>\n</div>\n");
        if (R.bool(R.at($.cell, "done"))) {
          c.emit("<span class=\"ac-seal\">⟪017349⟫</span>\n");
        } else if (R.bool(R.at($.cell, "near"))) {
          c.emit("<span class=\"ac-near\">⟪017350⟫ ");
          c.emit(R.at($.cell, "near"));
          c.emit(" ⟪012418⟫</span>\n");
        }
        c.emit("</div>\n");
        if (R.bool(R.at($.cell, "done"))) {
          c.emit("<div class=\"ac-face ac-back\" aria-hidden=\"true\">\n<strong>");
          c.emit(R.at($.cell, "name"));
          c.emit("</strong>\n<div>⟪017351⟫</div>\n<q>\n");
          c.emit(R.at($.daily_flavor, R.at($.cell, "id")));
          c.emit("</q>\n</div>\n");
        }
        c.emit("</div>\n</div>\n");
      }
    }
    c.emit("</div>\n");
    if (R.bool(R.at($.bingo, "lines"))) {
      c.emit("<div class=\"ac-lines\" aria-label=\"⟪017352⟫\">\n");
      if (R.bool(c.f.is_array(R.at($.bingo, "lines")))) {
        const _loop3Source = R.at($.bingo, "lines");
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.li = _loop3Key;
          $.line = R.copy(_loop3Source[_loop3Key]);
          c.emit("<span class=\"ac-line\n");
          if (R.bool(R.at($.line, "done"))) {
            c.emit(" is-lit\n");
          }
          c.emit("\">\n<svg viewBox=\"0 0 30 30\" aria-hidden=\"true\">\n");
          if (R.bool(c.f.is_array(R.at($.bingo, "cells")))) {
            const _loop4Source = R.at($.bingo, "cells");
            _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
              c.tick();
              $.pos = _loop4Key;
              $.square = R.copy(_loop4Source[_loop4Key]);
              c.emit("<rect x=\"\n");
              c.emit(R.add((R.num(R.arithmetic($.pos, "%", 3)) * R.num(10)), 1));
              c.emit("\" y=\"\n");
              c.emit(R.add((R.num(R.int(c.f.floor(R.arithmetic($.pos, "/", 3)))) * R.num(10)), 1));
              c.emit("\" width=\"8\" height=\"8\" rx=\"1\" \n");
              if (R.bool(c.f.in_array($.pos, R.at($.line, "cells")))) {
                c.emit("class=\"ac-on\"\n");
              }
              c.emit("/>\n");
            }
          }
          c.emit("</svg>\n<span>\n");
          c.emit(R.at($.line_names, $.li));
          if (R.bool(R.at($.line, "done"))) {
            c.emit(" ✓\n");
          }
          c.emit("</span>\n</span>\n");
        }
      }
      c.emit("</div>\n");
    }
  } else {
    c.emit("<div class=\"ac-empty\">\n<svg viewBox=\"0 0 120 108\" aria-hidden=\"true\"><path d=\"M11 5h98v98H11zM44 5v98M76 5v98M11 38h98M11 70h98\"/><path d=\"M27 8l4 14 13 3-13 3-4 12-4-12-13-3 13-3zM60 38l4 12 13 4-13 4-4 12-4-12-13-4 13-4zM93 70l4 12 13 4-13 4-4 13-4-13-13-4 13-4z\"/></svg>\n");
    if (R.bool($.curuser)) {
      c.emit("<h3>⟪017353⟫</h3><p>⟪017354⟫</p>\n");
    } else {
      c.emit("<h3>⟪017355⟫</h3>\n");
    }
    c.emit("</div>\n");
  }
  c.emit("<p class=\"ac-foot\">⟪017356⟫</p>\n</section>\n");
  if (R.bool(c.f.is_array(R.at($.album, "pages")))) {
    const _loop5Source = R.at($.album, "pages");
    _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
      c.tick();
      $.kind = _loop5Key;
      $.page = R.copy(_loop5Source[_loop5Key]);
      c.emit("<section data-page=\"");
      c.emit($.kind);
      c.emit("\" hidden>\n<div class=\"ac-heading\">\n<div><h2>");
      c.emit(R.at($.page, "name"));
      c.emit("</h2><span class=\"ac-count\">⟪017357⟫ <b>");
      c.emit(R.at($.page, "done"));
      c.emit("</b> / ");
      c.emit(R.at($.page, "count"));
      c.emit("</span></div>\n<div class=\"ac-filters\" role=\"group\" aria-label=\"⟪017359⟫\">\n<button type=\"button\" class=\"ac-filter\" data-filter=\"all\" aria-pressed=\"true\">⟪017358⟫</button>\n<button type=\"button\" class=\"ac-filter\" data-filter=\"done\" aria-pressed=\"false\">⟪017357⟫</button>\n<button type=\"button\" class=\"ac-filter\" data-filter=\"locked\" aria-pressed=\"false\">⟪016679⟫</button>\n</div>\n</div>\n<p class=\"ac-intro\">");
      c.emit(R.at($.page, "desc"));
      c.emit("</p>\n<div class=\"ac-grid\">\n");
      if (R.bool(c.f.is_array(R.at($.page, "cards")))) {
        const _loop6Source = R.at($.page, "cards");
        _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
          c.tick();
          $.card = R.copy(_loop6Source[_loop6Key]);
          c.emit("<div class=\"ac-card \n");
          if (R.bool(R.at($.card, "done"))) {
            c.emit("is-done\n");
          } else {
            c.emit("is-locked\n");
          }
          c.emit("\"\n");
          if (R.bool(R.at($.card, "done"))) {
            c.emit("role=\"button\" aria-pressed=\"false\" tabindex=\"0\"\n");
          }
          c.emit(">\n<div class=\"ac-turn\">\n<div class=\"ac-face ac-front\">\n<img class=\"ac-picture\" loading=\"lazy\" src=\"img/ach/");
          c.emit(R.at($.card, "icon"));
          c.emit("\" alt=\"\">\n<div class=\"ac-copy\">\n<div class=\"ac-name\"><strong>");
          c.emit(R.at($.card, "name"));
          c.emit("</strong><span class=\"ac-stars\" data-stage=\"");
          c.emit(R.at($.card, "stage"));
          c.emit("\" aria-label=\"⟪007132⟫");
          c.emit(R.at($.card, "stage"));
          c.emit("⟪017360⟫\">");
          c.emit(R.at($.card, "stars"));
          c.emit("</span></div>\n<div class=\"ac-desc\">");
          c.emit(R.at($.card, "desc"));
          c.emit("</div>\n</div>\n<div class=\"ac-bottom\">\n<div class=\"ac-meter\"><i><i style=\"width:");
          c.emit(R.at($.card, "percent"));
          c.emit("%\"></i></i><b>");
          c.emit(R.at($.card, "progress"));
          c.emit("</b></div>\n");
          if (R.bool(R.at($.card, "detail"))) {
            c.emit("<div class=\"ac-detail\">");
            c.emit(R.at($.card, "detail"));
            c.emit("</div>\n");
          }
          c.emit("<div class=\"ac-reward\">");
          c.emit(R.at($.card, "reward"));
          c.emit("</div>\n</div>\n");
          if (R.bool(R.at($.card, "done"))) {
            c.emit("<span class=\"ac-seal\">\n");
            if (R.bool(R.at($.card, "hidden"))) {
              c.emit("⟪017361⟫\n");
            } else {
              c.emit("⟪017349⟫\n");
            }
            c.emit("</span>\n");
          } else {
            c.emit("<span class=\"ac-lock\">⟪016679⟫</span>\n");
          }
          c.emit("</div>\n");
          if (R.bool(R.at($.card, "done"))) {
            c.emit("<div class=\"ac-face ac-back\" aria-hidden=\"true\">\n");
            if (R.bool(R.at($.card, "effects"))) {
              if (R.bool(c.f.is_array(R.at($.card, "effects")))) {
                const _loop7Source = R.at($.card, "effects");
                _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
                  c.tick();
                  $.title_name = _loop7Key;
                  $.effect = R.copy(_loop7Source[_loop7Key]);
                  c.emit("<strong>⟪011670⟫ · ");
                  c.emit($.title_name);
                  c.emit("</strong><div>");
                  c.emit($.effect);
                  c.emit("</div>\n");
                }
              }
            } else {
              c.emit("<strong>");
              c.emit(R.at($.card, "name"));
              c.emit("</strong><div>⟪017362⟫</div>\n");
            }
            c.emit("<q>");
            c.emit(R.at($.card, "flavor"));
            c.emit("</q>\n</div>\n");
          }
          c.emit("</div>\n</div>\n");
        }
      }
      c.emit("</div>\n<p class=\"ac-no-match\" hidden>⟪017363⟫</p>\n<p class=\"ac-foot\">⟪017364⟫</p>\n</section>\n");
    }
  }
  c.emit("</div>\n</div>\n<script src=\"templates/default/assets/achievement-album.js?v=20261212\"></script>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
