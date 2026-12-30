// BUFFALO · gamedata/templates/1_skill_mercpage.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<dialog id=\"mercpage\" style=\"width: fit-content; max-width: 700px;\">\n");
  $.merc_ids = R.copy(c.f.get_skillpara("c11_merc", "id", $.clbpara));
  $.merc_num = R.copy((R.bool(!R.bool(!R.bool($.merc_ids))) ? c.f.count($.merc_ids) : 0));
  if (R.bool((R.cmp($.merc_num, 0) > 0))) {
    c.emit("⟪016700⟫<span class=\"yellow\">");
    c.emit($.merc_num);
    c.emit("</span>⟪016701⟫<br>\n⟪016702⟫<br><br>\n    \n");
    if (R.bool(c.f.is_array($.merc_ids))) {
      const _loop1Source = $.merc_ids;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.mkey = _loop1Key;
        $.mid = R.copy(_loop1Source[_loop1Key]);
        c.emit("    \n");
        $.nowmerc = R.copy(c.f.fetch_playerdata_by_pid($.mid));
        c.emit("    <table width=\"340px\" CellPadding=0 CellSpacing=0 style=\"margin: 5px; padding: 0px; float: left; border-radius: 3px; border:2px solid rgba(225, 124, 226, 0.5);\">\n        <tr>\n            <td class=\"b1\" colspan=4>\n                ⟪001680⟫(");
        c.emit($.mkey);
        c.emit("⟪000055⟫)⟪016703⟫\n            </td>\n        </tr>\n        <tr>\n            <td>\n                <img width=\"140px\" src=\"img/n_");
        c.emit(R.at($.nowmerc, "icon"));
        c.emit(".gif\" border=\"0\" valign=\"middle\" style=\"\n");
        if (R.bool(R.eq(R.at($.nowmerc, "hp"), 0))) {
          c.emit("filter: grayscale(100%)\n");
        }
        c.emit("\">\n            </td>\n            <td>\n                <table height=\"100%\" width=\"100%\" CellPadding=0 CellSpacing=0>\n                    <tr>\n                        <td class=\"b1\" width=\"40px\" height=\"20px\">⟪011680⟫</td>\n                        <td class=\"b3\" width=\"160px\">\n                            \n");
        $.mercfs = R.copy(c.f.init_friedship_states($.pdata, "c11_merc", $.mkey));
        c.emit("                            ");
        c.emit(R.at($.nowmerc, "name"));
        c.emit($.mercfs);
        c.emit("                        </td>\n                    </tr>\n                    <tr>\n                        <td class=\"b1\" height=\"20px\">⟪016704⟫</td>\n                        <td class=\"b3\">\n                            \n");
        $.nowmerchpstate = R.copy(c.f.init_single_hp_states($.nowmerc));
        c.emit("                            ");
        c.emit($.nowmerchpstate);
        c.emit("                        </td>\n                    </tr>\n                    <tr>\n                        <td class=\"b1\" height=\"20px\">⟪016705⟫</td>\n                        <td class=\"b3\" colspan=3>\n                            \n");
        $.nowpaid = R.copy(R.at(c.f.get_skillpara("c11_merc", "paid", $.clbpara), $.mkey));
        $.movepaid = (R.num($.nowpaid) * R.num(c.f.get_skillvars("c11_merc", "movep")));
        c.emit("                            \n");
        $.nextpaid = (R.num(c.f.get_skillvars("c11_merc", "mst")) - R.num(R.at(c.f.get_skillpara("c11_merc", "mms", $.clbpara), $.mkey)));
        c.emit("                            <span style=\"text-align:left; display:inline-block;\" tooltip2=\"⟪016706⟫");
        c.emit($.nextpaid);
        c.emit(" ⟪016707⟫\">\n                                ");
        c.emit($.nowpaid);
        c.emit(" ⟪000047⟫\n                            </span>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td class=\"b1\" height=\"20px\">⟪011585⟫</td>\n                        <td class=\"b3\">\n                            \n");
        $.cancover = R.copy((R.bool(R.eq(R.at($.nowmerc, "pls"), $.pls)) ? "⟪016708⟫" : ""));
        c.emit("                            <span>");
        c.emit(R.at($.plsinfo, R.at($.nowmerc, "pls")));
        c.emit($.cancover);
        c.emit("</span>\n                        </td>\n                    </tr>\n                </table>\n            </td>\n        </tr>\n        <tr>\n            <td class=\"b3\" colspan=4>\n                \n");
        $.atkpaid = (R.num($.nowpaid) * R.num(c.f.get_skillvars("c11_merc", "atkp")));
        c.emit("                <span style=\"text-align:left; display:inline-block;\">\n                    <table><tr><td>\n                    ⟪000024⟫<span class=\"yellow\">");
        c.emit($.atkpaid);
        c.emit("</span>⟪016709⟫\n                    \n");
        if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.nowmerc, "clbpara", true), "mercchase"))))) {
          c.emit("                        <input type=\"button\" style=\"width:45px\" onclick=\"$('mode').value='revskpts';$('command').value='actskill_c11_merc';$('subcmd').name='c11_mercmkey';$('subcmd').value='");
          c.emit($.mkey);
          c.emit("';$('subcmd2').name='c11_mercchase';$('subcmd').value='");
          c.emit($.mkey);
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪002359⟫\" \n");
          if (R.bool((R.cmp(R.at($.nowmerc, "hp"), 0) <= 0))) {
            c.emit("disabled\n");
          }
          c.emit("  >  \n                    \n");
        }
        c.emit("                    </td></tr></table>\n                </span>\n            </td>\n        </tr>\n        <tr>\n            <td class=\"b3\" colspan=4>\n                <span style=\"text-align:left; display:inline-block;\">\n                    <table><tr><td>\n                    ⟪000024⟫<span class=\"yellow\">");
        c.emit($.movepaid);
        c.emit("</span>⟪016710⟫\n                    <select name=\"c11_merc");
        c.emit($.mkey);
        c.emit("moveto\" id=\"c11_mercmoveto\" style=\"width: 45px;\">\n                        \n");
        if (R.bool(c.f.is_array(c.f.range(0, (R.num(c.f.count($.arealist)) - R.num(1)))))) {
          const _loop2Source = c.f.range(0, (R.num(c.f.count($.arealist)) - R.num(1)));
          _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
            c.tick();
            $.pl = R.copy(_loop2Source[_loop2Key]);
            c.emit("                            \n");
            if (R.bool((R.bool((R.cmp(c.f.array_search($.pl, $.arealist), $.areanum) > 0)) || R.bool($.hack)))) {
              c.emit("                                <option value=\"");
              c.emit($.pl);
              c.emit("\" \n");
              if (R.bool(R.eq(R.at($.nowmerc, "pls"), $.pl))) {
                c.emit("selected\n");
              }
              c.emit(">");
              c.emit(R.at($.plsinfo, $.pl));
              c.emit("<br />\n                            \n");
            }
            c.emit("                        \n");
          }
        }
        c.emit("                    </select>\n                    <input type=\"button\" style=\"width:45px\" onclick=\"$('mode').value='revskpts';$('command').value='actskill_c11_merc';$('subcmd').name='c11_mercmkey';$('subcmd').value='");
        c.emit($.mkey);
        c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001701⟫\" \n");
        if (R.bool((R.cmp(R.at($.nowmerc, "hp"), 0) <= 0))) {
          c.emit("disabled\n");
        }
        c.emit("  >  \n                    </td></tr></table>\n                </span>\n            </td>\n        </tr>\n        <tr>\n            <td class=\"b3\" colspan=4>\n                \n");
        $.nowleave = R.copy(R.at(c.f.get_skillpara("c11_merc", "leave", $.clbpara), $.mkey));
        $.leave_desc = R.copy((R.bool($.nowleave) ? "⟪000048⟫" : "⟪000049⟫"));
        c.emit("                <span style=\"text-align:left; display:inline-block;\">\n                    <table><tr><td>\n                    ⟪016711⟫<input type=\"button\" style=\"width:45px; height:20px;\" value=\"⟪016712⟫\" onclick=\"$('mode').value='revskpts';$('command').value='actskill_c11_merc';$('subcmd').name='c11_mercmkey';$('subcmd').value='");
        c.emit($.mkey);
        c.emit("';$('subcmd2').name='c11_mercfire';$('subcmd2').value='");
        c.emit($.mkey);
        c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">⟪016713⟫<span class=\"yellow\">");
        c.emit($.leave_desc);
        c.emit("</span>\n                </td></tr></table>\n                </span>\n            </td>\n        </tr>\n    </table>\n    \n");
      }
    }
  } else {
    c.emit("⟪016714⟫<br>\n");
  }
  c.emit("<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('mercpage'));this.disabled=true;\">\n</dialog>");
  return 1;
}
