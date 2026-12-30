// BUFFALO · gamedata/templates/1_ending_routes_story.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(R.eq((R.lookup($.gamevars, "ending_subroute", true) ?? ""), "jiejin_v", true))) {
    if (R.bool(R.eq($.state, 6))) {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">5</div>\n<div id=\"op_sht_0\" class=\"shootings\">\n");
      if (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "ending_wheelchair")))) || R.bool(!R.bool(!R.bool(R.lookup($.clbpara, "ending_wheelchair"))))))) {
        c.emit("<span class=\"red b\">⟪012474⟫</span><br>\n⟪r00477⟫⟦i00405⟧⟪r99999⟫<br>\n⟪012477⟫<span class=\"ltcrimson\">⟪012475⟫</span><br><br>\n");
      } else if (R.bool(!R.bool(!R.bool(R.lookup($.gamevars, "ending_df_key"))))) {
        c.emit("⟪r00478⟫⟦i00405⟧⟪r99999⟫<br>\n⟪012479⟫<br><br>\n");
      } else {
        c.emit("⟪r00479⟫⟦i00405⟧⟪r99999⟫<br>\n⟪012482⟫<br>\n⟪r00480⟫⟪r99999⟫<br><br>\n");
      }
      c.emit("⟪012503⟫<br>\n⟪012504⟫<br><br>\n⟪012505⟫<br>\n⟪012506⟫<br>\n<span class=\"ltcrimson\">⟪012485⟫</span>\n</div>\n<div id=\"op_sht_1\" class=\"shootings\">\n⟪012507⟫<br>\n<span class=\"b\">⟪012486⟫</span>⟪012487⟫<br><br>\n⟪012508⟫<br>\n<span class=\"ltcrimson\">⟪012488⟫</span><br>\n⟪012509⟫<br>\n<span class=\"ltcrimson\">⟪012489⟫</span><br><br>\n<span class=\"b\">⟪012490⟫</span><br>\n<span class=\"ltcrimson\">⟪012491⟫</span>⟪012492⟫<span class=\"ltcrimson\">⟪012493⟫</span>\n</div>\n<div id=\"op_sht_2\" class=\"shootings\">\n⟪012510⟫<br>\n<span class=\"ltcrimson\">⟪012494⟫</span><br>\n⟪012511⟫<br>\n<span class=\"ltcrimson\">⟪012495⟫</span><br>\n<span class=\"ltcrimson\">⟪012496⟫</span><br><br>\n⟪012512⟫<span class=\"b\">⟪012497⟫</span><br><br>\n<span class=\"ltcrimson\">⟪012498⟫</span><br>\n⟪012513⟫<br>\n<span class=\"ltcrimson\">⟪012499⟫</span>\n</div>\n<div id=\"op_sht_3\" class=\"shootings\">\n⟪012514⟫<br>\n<span class=\"ltcrimson\">⟪012500⟫</span><br>\n⟪012515⟫<br><br>\n<span class=\"ltcrimson\">⟪012501⟫</span><br>\n<span class=\"ltcrimson\">⟪012502⟫</span>\n</div>\n<div id=\"op_sht_4\" class=\"shootings\">\n⟪012516⟫<br>\n⟪012517⟫<br><br>\n⟪012518⟫<br>\n⟪012519⟫<br>\n⟪012520⟫<br><br>\n⟪012521⟫<br>\n<span class=\"yellow b\">⟪012522⟫");
      c.emit($.sNo);
      c.emit("⟪012140⟫");
      c.emit($.winner);
      c.emit("⟪012524⟫</span>\n</div>\n<div id=\"op_sht_5\" class=\"shootings\">\n⟪012525⟫<br>\n⟪012526⟫<br><br>\n⟪012527⟫<br>\n⟪012528⟫<br><br><br>\n<span class=\"evergreen b\">■ GAME CLEAR - END #3 ■</span><br>\n<span class=\"evergreen b\" style=\"font-weight:700;font-size:16pt;\">⟪012523⟫</span>\n</div>\n");
    } else {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">0</div>\n<div id=\"op_sht_0\" class=\"shootings\">\n⟪012529⟫<br>\n⟪012530⟫<br><br>\n<span class=\"yellow b\">⟪012522⟫");
      c.emit($.sNo);
      c.emit("⟪012140⟫");
      c.emit($.winner);
      c.emit("⟪012532⟫</span><br><br>\n⟪012533⟫<br>\n⟪012534⟫<br><br>\n<span class=\"evergreen b\">⟪012531⟫</span>\n</div>\n");
    }
  } else if (R.bool(R.eq((R.lookup($.gamevars, "ending_subroute", true) ?? ""), "jiejin_Zv", true))) {
    if (R.bool(R.eq($.state, 6))) {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">5</div>\n<div id=\"op_sht_0\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jiejin_Zv_1.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n⟪012542⟫<br>\n⟪r00481⟫⟦i00200⟧⟪r00000⟫⟦i00205⟧⟪r00000⟫⟦i00405⟧⟪r99999⟫<br>\n⟪012546⟫\n</div>\n<div id=\"op_sht_1\" class=\"shootings\">\n⟪012547⟫<br>\n⟪012548⟫<br>\n<span class=\"ltcrimson\">⟪012535⟫</span><br>\n⟪012549⟫<br>\n<span class=\"ltcrimson\">⟪012536⟫</span>\n</div>\n<div id=\"op_sht_2\" class=\"shootings\">\n⟪r00482⟫⟪r99999⟫<br>\n<span class=\"clan\">⟪012537⟫</span><br>\n⟪012552⟫<br>\n<span class=\"clan\">⟪012538⟫</span><br><br>\n⟪012553⟫\n</div>\n<div id=\"op_sht_3\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jiejin_Zv_2.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n⟪012554⟫<br>\n<span class=\"ltcrimson\">⟪012539⟫</span><br>\n⟪012555⟫<br>\n<span class=\"ltcrimson\">⟪012540⟫</span><br><br>\n⟪012556⟫<br>\n<span class=\"yellow b\">⟪012522⟫");
      c.emit($.sNo);
      c.emit("⟪012140⟫");
      c.emit($.winner);
      c.emit("⟪012524⟫</span>\n</div>\n<div id=\"op_sht_4\" class=\"shootings\">\n⟪012560⟫<br>\n⟪012561⟫<br><br>\n<span class=\"ltcrimson\">⟪012557⟫</span><br>\n<span class=\"clan\">⟪012558⟫</span><br><br>\n⟪012562⟫\n</div>\n<div id=\"op_sht_5\" class=\"shootings\">\n<span class=\"evergreen b\">■ GAME CLEAR - END #3 ■</span><br>\n<span class=\"evergreen b\" style=\"font-weight:700;font-size:16pt;\">⟪012559⟫</span>\n</div>\n");
    } else {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">0</div>\n<div id=\"op_sht_0\" class=\"shootings\">⟪012563⟫<br><span class=\"yellow b\">⟪012522⟫");
      c.emit($.sNo);
      c.emit("⟪012140⟫");
      c.emit($.winner);
      c.emit("⟪012532⟫</span><br>⟪012564⟫<br><span class=\"evergreen\">⟪012565⟫</span></div>\n");
    }
  } else if (R.bool(R.eq((R.lookup($.gamevars, "ending_subroute", true) ?? ""), "jieli_phantom", true))) {
    if (R.bool(R.eq($.state, 6))) {
      $.ph_animals = R.copy((R.lookup(R.lookup(R.lookup($.gamevars, "dissociation", true), "phantom", true), "animals", true) ?? R.record()));
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">5</div>\n<div id=\"op_sht_0\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jieli_phantom_1.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n⟪012567⟫<br>\n⟪012568⟫\n</div>\n<div id=\"op_sht_1\" class=\"shootings\">\n⟪012569⟫<br>\n⟪012570⟫<br><br>\n⟪012571⟫<br>\n<span class=\"yellow\">⟪012566⟫</span>\n</div>\n<div id=\"op_sht_2\" class=\"shootings\">\n⟪012572⟫<br>\nBlasty ⟪012573⟫Dante ⟪012574⟫Akane ⟪012575⟫<br>\n⟪012576⟫ Holly ⟪012577⟫Sandy ⟪012578⟫Albert ⟪012579⟫ Kiko ⟪012580⟫<br>\n");
      if (R.bool($.ph_animals)) {
        $.ph_names_map = R.dict([0, "⟦n00229⟧", 1, "⟦n00230⟧", 2, "⟦n00231⟧", 3, "⟦n00232⟧", 4, "⟦n00233⟧", 5, "⟦n00234⟧", 6, "⟦n00235⟧"]);
        $.ph_met = R.record();
        const _loop1Source = $.ph_animals;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.ph_idx = R.copy(_loop1Source[_loop1Key]);
          if (R.bool((R.lookup($.ph_names_map, $.ph_idx) != null))) {
            R.child(R.slot($, "ph_met")).value = R.copy(R.at($.ph_names_map, $.ph_idx));
          }
        }
        if (R.bool($.ph_met)) {
          c.emit("<span class=\"grey\">⟪012581⟫ \n");
          c.emit(c.f.implode("、", $.ph_met));
          c.emit(" ⟪012582⟫</span><br>\n");
        }
      }
      c.emit("<br>\n⟪012589⟫<br>\n<span class=\"linen\">⟪012583⟫</span>\n</div>\n<div id=\"op_sht_3\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jieli_phantom_2.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n<span class=\"linen\">⟪012584⟫</span><br><br>\n⟪012590⟫<br>\n<span class=\"yellow\">⟪012585⟫</span><br>\n<span class=\"yellow\">⟪012586⟫</span>\n</div>\n<div id=\"op_sht_4\" class=\"shootings\">\n⟪012591⟫<br>\n⟪012592⟫<br>\n<span class=\"lime\">⟪012587⟫</span><br><br>\n⟪r00483⟫⟦i00409⟧⟪r99999⟫\n</div>\n<div id=\"op_sht_5\" class=\"shootings\">\n<span class=\"evergreen b\">■ GAME CLEAR - END #7 ■</span><br>\n<span class=\"evergreen b\" style=\"font-weight:700;font-size:16pt;\">⟪r00484⟫⟪000476⟫⟪r99999⟫</span>\n</div>\n");
    } else {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">0</div>\n<div id=\"op_sht_0\" class=\"shootings\">⟪012595⟫<br><span class=\"evergreen\">⟪012596⟫</span></div>\n");
    }
  } else if (R.bool(R.eq((R.lookup($.gamevars, "ending_subroute", true) ?? ""), "jieli_true", true))) {
    if (R.bool(R.eq($.state, 6))) {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">7</div>\n<div id=\"op_sht_0\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jieli_true_1.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n⟪012610⟫<br>\n⟪012611⟫\n</div>\n<div id=\"op_sht_1\" class=\"shootings\">\nDIAMOND ⟪012612⟫<br>\n⟪012613⟫<br>\n<span class=\"yellow\">⟪012597⟫0.34%⟪012598⟫</span><br>\n⟪012614⟫Z⟪012615⟫<br>\n<span class=\"yellow\">⟪012599⟫</span>\n</div>\n<div id=\"op_sht_2\" class=\"shootings\">\n⟪012616⟫OMICRON ⟪012617⟫<br>\n⟪012618⟫<br>\n<span class=\"purple\">⟪012600⟫</span><br>\n⟪012619⟫<br>\n<span class=\"purple\">⟪012601⟫</span>\n</div>\n<div id=\"op_sht_3\" class=\"shootings\">\n<img src=\"img/ending_routes/ending_jieli_true_2.jpg\" style=\"max-width:640px;width:100%;\" alt=\"⟪012541⟫\"><br>\n⟪012620⟫<br>\n⟪012621⟫<br><br>\n⟪012622⟫\n</div>\n<div id=\"op_sht_4\" class=\"shootings\">\n⟪012623⟫<br>\n⟪r00485⟫⟦i02706⟧⟪r99999⟫<br>\n<span class=\"ltcrimson\">⟪012602⟫</span><br><br>\n⟪r00486⟫⟪r99999⟫<br>\n⟪r00487⟫⟦i00410⟧⟪r99999⟫\n</div>\n<div id=\"op_sht_5\" class=\"shootings\">\n……<br>\n⟪012630⟫ · ⟪012631⟫<br><br>\n<span class=\"clan\">⟪012603⟫</span><br>\n⟪012632⟫<br>\n<span class=\"clan\">⟪012604⟫</span><br><br>\n⟪012633⟫<br>\n<span class=\"ltcrimson\">⟪012605⟫</span><br>\n⟪012634⟫<br>\n<span class=\"ltcrimson\">⟪012606⟫</span>\n</div>\n<div id=\"op_sht_6\" class=\"shootings\">\n⟪012635⟫ · ⟪012636⟫<br><br>\n<span class=\"clan\">⟪012607⟫</span><br>\n⟪012637⟫<br><br>\n⟪012638⟫<br>\n<span class=\"yellow\">⟪012608⟫</span><br><br>\n⟪012639⟫<br>\n<span class=\"seagreen\">⟪012609⟫</span><br>\n⟪012640⟫<br>\n<span class=\"seagreen\">⟪012641⟫");
      c.emit($.winner);
      c.emit("）。」</span>\n</div>\n<div id=\"op_sht_7\" class=\"shootings\">\n⟪012643⟫<br><br><br>\n<span class=\"evergreen b\">■ GAME CLEAR - END #7 ■</span><br>\n<span class=\"evergreen b\" style=\"font-weight:700;font-size:16pt;\">⟪012642⟫</span>\n</div>\n");
    } else {
      c.emit("<div id=\"op_sht_endpage\" class=\"shootings\">0</div>\n<div id=\"op_sht_0\" class=\"shootings\">⟪012644⟫<br>⟪012645⟫<br><span class=\"evergreen\">⟪012646⟫</span></div>\n");
    }
  }
  return 1;
}
