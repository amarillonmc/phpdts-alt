// BUFFALO · gamedata/templates/1_skill_c22_ember.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club22.func.php")), $, true, false);
  $.skid = "c22_ember";
  $.cskill = R.copy(R.at($.cskills, $.skid));
  $.cdesc = R.copy(c.f.parse_skilldesc($.skid, $.uidata));
  $.c22_cfg = R.copy(c.f.club22_ember_config());
  $.c22_para = R.copy(c.f.get_clbpara(R.at($.uidata, "clbpara")));
  $.c22_slots_state = R.copy((R.bool((R.bool((R.lookup(R.lookup(R.lookup($.c22_para, "skillpara", true), "c22_ember", true), "slots") != null)) && R.bool(c.f.is_array(R.at(R.at(R.at($.c22_para, "skillpara"), "c22_ember"), "slots"))))) ? R.at(R.at(R.at($.c22_para, "skillpara"), "c22_ember"), "slots") : R.record()));
  $.c22_ulvl = R.copy((R.bool((R.lookup($.uidata, "lvl") != null)) ? R.int(R.at($.uidata, "lvl")) : 0));
  c.emit("<tr>\n    <td class=\"b1\" width=\"40\"><span>");
  c.emit(R.at($.cskill, "name"));
  c.emit("</span></td>\n    <td class=\"b3\">\n        <div class=\"skilldesc\" style=\"text-align:left; padding:4px;\">");
  c.emit($.cdesc);
  c.emit("</div>\n        \n");
  if (R.bool(!R.bool($.no_skill_input))) {
    c.emit("        <table class=\"skilltable\" style=\"width:100%; margin-top:4px;\">\n            \n");
    if (R.bool(c.f.is_array(R.at($.c22_cfg, "slots")))) {
      const _loop1Source = R.at($.c22_cfg, "slots");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.c22_sid = _loop1Key;
        $.c22_need_lvl = R.copy(_loop1Source[_loop1Key]);
        c.emit("            <tr>\n                <td class=\"b2\" width=\"52\"><span>⟪007132⟫");
        c.emit($.c22_sid);
        c.emit("⟪016677⟫</span></td>\n                \n");
        if (R.bool((R.cmp($.c22_ulvl, $.c22_need_lvl) < 0))) {
          c.emit("                <td class=\"skilldesc_left b3\"><span class=\"grey\">⟪016678⟫ ");
          c.emit($.c22_need_lvl);
          c.emit(" ⟪016680⟫</span></td>\n                <td class=\"skilldesc_right b3\"><span class=\"grey\">⟪016679⟫</span></td>\n                \n");
        } else if (R.bool((R.bool((R.bool((R.lookup($.c22_slots_state, $.c22_sid) != null)) && R.bool(c.f.is_array(R.at($.c22_slots_state, $.c22_sid))))) && R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.c22_slots_state, $.c22_sid, true), "type"))))))) {
          c.emit("                    \n");
          $.c22_st = R.copy(R.at($.c22_slots_state, $.c22_sid));
          $.c22_st_type = R.copy(R.at($.c22_st, "type"));
          $.c22_tname = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.c22_cfg, "types", true), $.c22_st_type, true), "name") != null)) ? R.at(R.at(R.at($.c22_cfg, "types"), $.c22_st_type), "name") : "⟪016681⟫"));
          $.c22_tsum = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.c22_cfg, "types", true), $.c22_st_type, true), "summary") != null)) ? R.at(R.at(R.at($.c22_cfg, "types"), $.c22_st_type), "summary") : ""));
          $.c22_rem = R.copy((R.bool((R.lookup($.c22_st, "rem") != null)) ? R.int(R.at($.c22_st, "rem")) : 0));
          c.emit("                    \n");
          if (R.bool((R.cmp($.c22_rem, 0) > 0))) {
            c.emit("                    <td class=\"skilldesc_left b3\"><span class=\"yellow\">✦");
            c.emit($.c22_tname);
            c.emit("</span> <span class=\"clan\">⟪016682⟫ ");
            c.emit($.c22_rem);
            c.emit(" ⟪016683⟫</span><br><span class=\"grey\">⟪016684⟫");
            c.emit($.c22_tsum);
            c.emit("</span></td>\n                    <td class=\"skilldesc_right b3\"><span class=\"grey\">⟪016685⟫</span></td>\n                    \n");
          } else {
            c.emit("                    <td class=\"skilldesc_left b3\"><span class=\"lime\">✦");
            c.emit($.c22_tname);
            c.emit(" ⟪016686⟫</span><br><span class=\"yellow\">⟪016687⟫");
            c.emit($.c22_tsum);
            c.emit("</span></td>\n                    <td class=\"skilldesc_right b3\"><input type=\"button\" value=\"⟪016688⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_c22_ember',c22_slot:'");
            c.emit($.c22_sid);
            c.emit("',c22_act:'harvest'}}))this.disabled=true;\"></td>\n                    \n");
          }
          c.emit("                \n");
        } else {
          c.emit("                <td class=\"skilldesc_left b3\">\n                    <select id=\"c22_seed_");
          c.emit($.c22_sid);
          c.emit("\" name=\"c22_seed_");
          c.emit($.c22_sid);
          c.emit("\" style=\"max-width:100%;\">\n                        \n");
          if (R.bool(c.f.is_array(R.at($.c22_cfg, "types")))) {
            const _loop2Source = R.at($.c22_cfg, "types");
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.c22_tk = _loop2Key;
              $.c22_tv = R.copy(_loop2Source[_loop2Key]);
              c.emit("                        <option value=\"");
              c.emit($.c22_tk);
              c.emit("\">【");
              c.emit(R.at($.c22_tv, "name"));
              c.emit("】");
              c.emit(R.at($.c22_tv, "cost"));
              c.emit("⟪000340⟫·");
              c.emit(R.at($.c22_tv, "levels"));
              c.emit("⟪016689⟫");
              c.emit(R.at($.c22_tv, "summary"));
              c.emit("）</option>\n                        \n");
            }
          }
          c.emit("                    </select>\n                </td>\n                <td class=\"skilldesc_right b3\">\n                    <input type=\"button\" value=\"⟪001260⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'revskpts',command:'upgskill_c22_ember',c22_slot:'");
          c.emit($.c22_sid);
          c.emit("',c22_act:'plant',c22_seed:$('c22_seed_");
          c.emit($.c22_sid);
          c.emit("').value}}))this.disabled=true;\">\n                </td>\n                \n");
        }
        c.emit("            </tr>\n            \n");
      }
    }
    c.emit("        </table>\n        \n");
  }
  c.emit("    </td>\n</tr>\n");
  return 1;
}
