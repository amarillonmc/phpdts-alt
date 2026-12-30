// BUFFALO · gamedata/templates/1_laika_status.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "laika")))) && R.bool((R.cmp($.hp, 0) > 0))))) {
    $.lk = R.copy(R.at($.clbpara, "laika"));
    $.lk_pts = R.int((R.lookup($.lk, "npc_tax_points", true) ?? 0));
    $.lk_bl = R.copy((R.lookup($.lk, "blessing", true) ?? null));
    $.lk_conds = R.copy((R.lookup($.lk, "tax_conditions", true) ?? R.record()));
    $.lk_cog = R.copy((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.lk, "cog", true), "active")))) ? R.at($.lk, "cog") : null));
    $.lk_cog_stg = R.copy((R.bool(c.f.is_array($.lk_cog)) ? R.int((R.lookup($.lk_cog, "stage", true) ?? 0)) : 0));
    $.lk_cog_map = R.dict([
      0, "⟪015458⟫",
      1, "⟪015459⟫-3%⟪015460⟫",
      2, "⟪015459⟫-5%⟪015460⟫·⟪015461⟫-1%",
      3, "⟪015459⟫-3%⟪015462⟫-8%⟪015460⟫·⟪015463⟫-1%",
      4, "⟪015459⟫-10%⟪015462⟫-100%⟪015460⟫·⟪015463⟫-3%⟪001410⟫-2%"
    ]);
    $.lk_cog_hint = R.copy((R.lookup($.lk_cog_map, $.lk_cog_stg, true) ?? ""));
    c.emit("<div class=\"clan\" style=\"padding:5px 8px;margin-bottom:4px;border:1px solid #3c526b;background:rgba(14,22,36,0.75);font-size:12px;line-height:1.5\" role=\"status\">\n<strong class=\"yellow\">⟪015464⟫</strong>\n<span title=\"⟪015465⟫15⟪015466⟫\">⟪015467⟫");
    c.emit($.lk_pts);
    c.emit("/15</span>\n");
    if (R.bool(c.f.is_array($.lk_bl))) {
      c.emit("<span> ｜ <span class=\"lime\">");
      c.emit(R.at($.lk_bl, "name"));
      c.emit("</span>（");
      c.emit(R.at($.lk_bl, "buff_desc"));
      c.emit("；<span class=\"red\">⟪015468⟫");
      c.emit(R.at($.lk_bl, "debuff_name"));
      c.emit("】\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.lk_bl, "debuff_desc"))))) {
        c.emit("：");
        c.emit(R.at($.lk_bl, "debuff_desc"));
      }
      c.emit("</span>｜⟪015469⟫ ");
      c.emit(R.at($.lk_bl, "remaining"));
      c.emit(" ⟪010422⟫</span>\n");
    }
    if (R.bool(!R.bool(!R.bool($.lk_conds)))) {
      c.emit("<span> ｜ ⟪015470⟫\n");
      if (R.bool(c.f.is_array($.lk_conds))) {
        const _loop1Source = $.lk_conds;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.lk_ci = _loop1Key;
          $.lk_cv = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.cmp($.lk_ci, 0) > 0))) {
            c.emit("、\n");
          }
          c.emit("<span class=\"red\" title=\"⟪015471⟫ ");
          c.emit(R.at($.lk_cv, "actions"));
          c.emit(" ⟪015472⟫\">");
          c.emit(R.at($.lk_cv, "name"));
          c.emit("(⟪015469⟫");
          c.emit(R.at($.lk_cv, "actions"));
          c.emit("⟪015473⟫)</span>\n");
        }
      }
      c.emit("</span>\n");
    }
    if (R.bool(c.f.is_array($.lk_cog))) {
      c.emit("<span title=\"⟪015474⟫1%(Ⅰ) / 40%(Ⅱ) / 70%(Ⅲ) / 100%(Ⅳ)⟪015475⟫\"> ｜ <span class=\"ltcrimson b\">⟪015476⟫·");
      c.emit(R.at($.lk_cog, "route_name"));
      c.emit("</span>⟪015477⟫ ");
      c.emit($.lk_cog_stg);
      if (R.bool(!R.eq($.lk_cog_hint, "", true))) {
        c.emit("（");
        c.emit($.lk_cog_hint);
        c.emit("）\n");
      }
      c.emit(" [");
      c.emit(R.at($.lk_cog, "progress"));
      c.emit("/");
      c.emit(R.at($.lk_cog, "budget"));
      c.emit("]</span>\n");
    }
    c.emit("</div>\n");
  }
  return 1;
}
