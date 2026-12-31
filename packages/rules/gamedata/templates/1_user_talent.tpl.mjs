import {event} from "../../../engine/events.mjs"
// BUFFALO · gamedata/templates/1_user_talent.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<div id=\"talent-panel\">\n<div class=\"us-pane-head\">\n<h2>⟪013468⟫</h2>\n<span class=\"us-pane-sub\">⟪017365⟫</span>\n</div>\n<div class=\"ut-notice\" role=\"status\">");
  c.emit($.talent_notice);
  c.emit("</div>\n");
  if (R.bool($.talent_available)) {
    c.emit("<div class=\"ut-summary-bar\">\n<div class=\"ut-points\">\n");
    const bold=value=>"<b>"+R.int(value)+"</b>";
    c.emit(event("talentSummary",{
      earned:bold($.talent_data.earned_points),purchased:bold($.talent_data.bought_points),
      allocated:bold($.talent_used)+" / "+bold($.talent_limit),free:bold($.talent_free),balance:bold($.talent_user.credits2)
    }));
    c.emit("\n</div>\n<div class=\"ut-actions\">\n<form method=\"post\" action=\"user.php#talent-panel\" style=\"display:inline\">\n<input type=\"hidden\" name=\"mode\" value=\"talent\"><input type=\"hidden\" name=\"talent_csrf\" value=\"");
    c.emit($.talent_csrf);
    c.emit("\"><input type=\"hidden\" name=\"base\" value=\"");
    c.emit($.talent_base);
    c.emit("\"><input type=\"hidden\" name=\"talent_action\" value=\"buy\">\n<button type=\"submit\" class=\"ut-btn\">");
    c.emit(event("talentBuy",{price:$.talent_buy_price}));
    c.emit("</button>\n</form>\n<form method=\"post\" action=\"user.php#talent-panel\" style=\"display:inline\" onsubmit=\"return confirm('⟪017373⟫');\">\n<input type=\"hidden\" name=\"mode\" value=\"talent\"><input type=\"hidden\" name=\"talent_csrf\" value=\"");
    c.emit($.talent_csrf);
    c.emit("\"><input type=\"hidden\" name=\"base\" value=\"");
    c.emit($.talent_base);
    c.emit("\"><input type=\"hidden\" name=\"talent_action\" value=\"reset\">\n<button type=\"submit\" class=\"ut-btn\">");
    c.emit(event("talentReset",{price:$.talent_reset_price}));
    c.emit("</button>\n</form>\n</div>\n</div>\n<p class=\"ut-rules\">⟪017375⟫</p>\n<div class=\"ut-filters\" role=\"group\" aria-label=\"⟪017379⟫\">\n<button type=\"button\" class=\"ut-filter\" data-ut-filter=\"all\" aria-pressed=\"true\">⟪017358⟫</button>\n<button type=\"button\" class=\"ut-filter\" data-ut-filter=\"g0\" aria-pressed=\"false\">⟪017376⟫</button>\n<button type=\"button\" class=\"ut-filter\" data-ut-filter=\"g1\" aria-pressed=\"false\">⟪004778⟫</button>\n<button type=\"button\" class=\"ut-filter\" data-ut-filter=\"g2\" aria-pressed=\"false\">⟪017377⟫</button>\n<button type=\"button\" class=\"ut-filter\" data-ut-filter=\"lit\" aria-pressed=\"false\">⟪017378⟫</button>\n</div>\n<div class=\"ut-grid\">\n");
    if (R.bool(c.f.is_array($.talent_trees))) {
      const _loop1Source = $.talent_trees;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.treeid = _loop1Key;
        $.tree = R.copy(_loop1Source[_loop1Key]);
        $.tree_alloc = R.copy((R.bool((R.bool((R.lookup(R.lookup($.talent_data, "alloc", true), $.treeid) != null)) && R.bool(c.f.is_array(R.at(R.at($.talent_data, "alloc"), $.treeid))))) ? R.at(R.at($.talent_data, "alloc"), $.treeid) : R.record()));
        $.tree_lit_cnt = R.copy(c.f.count($.tree_alloc));
        $.tree_total_cnt = R.copy(c.f.count(R.at($.tree, "nodes")));
        c.emit("<section class=\"ut-tree\n");
        if (R.bool($.tree_lit_cnt)) {
          c.emit(" is-allocated\n");
        }
        c.emit("\" data-ut-group=\"g");
        c.emit(R.at($.tree, "group"));
        c.emit("\">\n<div class=\"ut-tree-head\">\n<img src=\"img/talent/");
        c.emit($.treeid);
        c.emit(".png\" alt=\"\" width=\"46\" height=\"46\" onerror=\"this.style.display='none'\">\n<div class=\"ut-tree-meta\">\n<h3>");
        c.emit(R.at($.tree, "name"));
        c.emit(" · ");
        c.emit(R.at($.tree, "title"));
        c.emit("</h3>\n<div class=\"ut-tree-group\">\n<span>\n");
        if (R.bool(R.eq(R.at($.tree, "group"), 0))) {
          c.emit("⟪017376⟫\n");
        } else if (R.bool(R.eq(R.at($.tree, "group"), 1))) {
          c.emit("⟪004778⟫\n");
        } else {
          c.emit("⟪017377⟫\n");
        }
        c.emit("</span>\n");
        if (R.bool($.tree_lit_cnt)) {
          c.emit("<span class=\"ut-tree-spent\">⟪017380⟫ ");
          c.emit($.tree_lit_cnt);
          c.emit(" / ");
          c.emit($.tree_total_cnt);
          c.emit("</span>\n");
        }
        c.emit("</div>\n</div>\n</div>\n");
        if (R.bool(c.f.is_array(R.at($.tree, "nodes")))) {
          const _loop2Source = R.at($.tree, "nodes");
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.nodeid = _loop2Key;
            $.node = R.copy(_loop2Source[_loop2Key]);
            $.node_lit = R.copy(c.f.in_array($.nodeid, $.tree_alloc, true));
            $.node_ready = (R.bool(R.eq($.nodeid, 0)) || R.bool(c.f.in_array((R.num($.nodeid) - R.num(1)), $.tree_alloc, true)));
            if (R.bool($.nodeid)) {
              c.emit("<div class=\"ut-link\n");
              if (R.bool($.node_lit)) {
                c.emit(" is-lit\n");
              }
              c.emit("\"></div>\n");
            }
            c.emit("<form method=\"post\" action=\"user.php#talent-panel\" class=\"ut-node\n");
            if (R.bool($.node_lit)) {
              c.emit(" is-lit\n");
            } else if (R.bool($.node_ready)) {
              c.emit(" is-ready\n");
            }
            c.emit("\">\n<input type=\"hidden\" name=\"mode\" value=\"talent\"><input type=\"hidden\" name=\"talent_csrf\" value=\"");
            c.emit($.talent_csrf);
            c.emit("\"><input type=\"hidden\" name=\"base\" value=\"");
            c.emit($.talent_base);
            c.emit("\"><input type=\"hidden\" name=\"talent_action\" value=\"learn\"><input type=\"hidden\" name=\"tree\" value=\"");
            c.emit($.treeid);
            c.emit("\"><input type=\"hidden\" name=\"node\" value=\"");
            c.emit($.nodeid);
            c.emit("\">\n<div class=\"ut-node-top\">\n<span class=\"ut-node-name\">");
            c.emit(R.at($.node, "name"));
            c.emit("</span>\n<span class=\"ut-node-cost\">");
            c.emit(event(R.int($.node.cost)===1?"talentOne":"talentMany",{count:$.node.cost}));
            c.emit("</span>\n</div>\n<div class=\"ut-node-desc\">");
            c.emit(R.at($.node, "desc"));
            c.emit("</div>\n");
            if (R.bool(R.eq(R.at($.node, "kind"), "race"))) {
              c.emit("<div class=\"ut-node-race\">");
              c.emit(event("talentRace",{race:$.raceinfo[$.node.value]}));
              c.emit("</div>\n");
            }
            c.emit("<button type=\"submit\" class=\"ut-btn ut-node-btn\" \n");
            if (R.bool((R.bool((R.bool($.node_lit) || R.bool(!R.bool($.node_ready)))) || R.bool((R.cmp($.talent_free, R.at($.node, "cost")) < 0))))) {
              c.emit("disabled\n");
            }
            c.emit(">\n");
            if (R.bool($.node_lit)) {
              c.emit("✓ ⟪017380⟫\n");
            } else {
              c.emit("⟪017337⟫\n");
            }
            c.emit("</button>\n</form>\n");
          }
        }
        c.emit("</section>\n");
      }
    }
    c.emit("</div>\n<p class=\"ut-empty\" hidden>⟪017382⟫</p>\n");
  }
  c.emit("</div>\n");
  return 1;
}
