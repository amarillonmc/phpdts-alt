// BUFFALO · gamedata/templates/1_fcg_skillpanel.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(c.f.fcg_skill_has($.pdata, "attune")) || R.bool(c.f.fcg_skill_has($.pdata, "thorns")))) || R.bool(c.f.fcg_skill_has($.pdata, "evade")))) || R.bool(c.f.fcg_skill_has($.pdata, "chain")))) || R.bool(c.f.fcg_skill_has($.pdata, "imprint")))) || R.bool(c.f.fcg_skill_has($.pdata, "mimic"))))) {
    $.fc = R.copy(R.at($.pdata, "clbpara"));
    $.fcg_nonce_value = R.int((R.lookup($.fc, "fcg_nonce", true) ?? 0));
    $.fcg_colors = R.dict(["W", "⟪013011⟫", "R", "⟪013012⟫", "Y", "⟪013013⟫", "G", "⟪013014⟫", "B", "⟪013015⟫"]);
    $.fcg_names = R.dict(["W", "⟪013016⟫", "R", "⟪013017⟫", "Y", "⟪013018⟫", "G", "⟪013019⟫", "B", "⟪013020⟫"]);
    c.emit("<div style=\"margin:14px 0;padding:14px;border:1px solid #8c7047;background:#151c2b;text-align:left;border-radius:8px\">\n<b class=\"yellow\">⟪013021⟫</b><br><small>⟪013022⟫</small>\n<input type=\"hidden\" name=\"fcg_nonce\" value=\"");
    c.emit($.fcg_nonce_value);
    c.emit("\">\n");
    if (R.bool(c.f.fcg_skill_has($.pdata, "attune"))) {
      c.emit("<p>⟪013023⟫");
      c.emit(R.at($.fcg_colors, R.at($.fc, "fcg_color")));
      c.emit("　⟪013024⟫ ");
      c.emit(R.at($.fc, "fcg_charge"));
      c.emit(" / 10<br>\n");
      if (R.bool(c.f.is_array($.fcg_colors))) {
        const _loop1Source = $.fcg_colors;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.color = _loop1Key;
          $.label = R.copy(_loop1Source[_loop1Key]);
          c.emit("<input type=\"button\" value=\"");
          c.emit($.label);
          c.emit("\" onclick=\"$('mode').value='command';$('command').value='fcg_color_");
          c.emit($.color);
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
        }
      }
      c.emit("</p>\n");
    }
    if (R.bool(c.f.fcg_skill_has($.pdata, "thorns"))) {
      c.emit("<p>⟪013025⟫ ");
      c.emit(R.at($.fc, "fcg_thorns_charges"));
      c.emit(" / 2　⟪013026⟫ ");
      c.emit(R.at($.fc, "fcg_thorns_steps"));
      c.emit(" / 45</p>\n");
    }
    if (R.bool(c.f.fcg_skill_has($.pdata, "evade"))) {
      c.emit("<p>⟪013027⟫\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.fc, "fcg_evade_ready"))))) {
        c.emit("⟪013028⟫\n");
      } else {
        c.emit("⟪001519⟫ ");
        c.emit(R.at($.fc, "fcg_evade_gauge"));
        c.emit(" / 30\n");
      }
      c.emit("</p>\n");
    }
    if (R.bool(c.f.fcg_skill_has($.pdata, "chain"))) {
      c.emit("<p>⟪013029⟫ ");
      c.emit(R.at($.fc, "fcg_draw_steps"));
      c.emit(" / 15）<br>\n");
      if (R.bool(c.f.is_array(R.at($.fc, "fcg_hand")))) {
        const _loop2Source = R.at($.fc, "fcg_hand");
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.i = _loop2Key;
          $.card = R.copy(_loop2Source[_loop2Key]);
          c.emit(R.at($.fcg_names, R.at($.card, "color")));
          if (R.bool((R.cmp(R.at($.card, "quality"), 1) > 0))) {
            c.emit(" ✦⟪013030⟫\n");
          }
          c.emit("<input type=\"button\" value=\"⟪000486⟫\" onclick=\"$('mode').value='command';$('command').value='fcg_card_");
          c.emit($.i);
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\"><br>\n");
        }
      }
      c.emit("<input type=\"button\" value=\"\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.fc, "fcg_ready"))))) {
        c.emit("⟪013031⟫ · ⟪013032⟫\n");
      } else {
        c.emit("⟪013033⟫\n");
      }
      c.emit("\" onclick=\"$('mode').value='command';$('command').value='fcg_ready';postCmd('gamecmd','command.php');this.disabled=true;\"></p>\n");
    }
    if (R.bool(c.f.fcg_skill_has($.pdata, "imprint"))) {
      c.emit("<p>⟪013034⟫ ");
      c.emit(R.at($.fc, "fcg_imprint_uses"));
      c.emit(" / 2　⟪013035⟫ ");
      c.emit(R.at($.fc, "fcg_echo_charge"));
      c.emit(" / 1（");
      c.emit(R.at($.fc, "fcg_imprint_steps"));
      c.emit(" / 35⟪013036⟫<br>\n");
      if (R.bool(c.f.is_array(R.list([1, 2, 3, 4, 5, 6])))) {
        const _loop3Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.i = R.copy(_loop3Source[_loop3Key]);
          c.emit("<input type=\"button\" value=\"⟪013037⟫");
          c.emit($.i);
          c.emit("\" onclick=\"$('mode').value='command';$('command').value='fcg_copy_");
          c.emit($.i);
          c.emit("';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
        }
      }
      c.emit("<br>\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.fc, "fcg_last_hit_dmg"))))) {
        c.emit("⟪013038⟫ ");
        c.emit(R.at(R.at($.fc, "fcg_last_hit_dmg"), "damage"));
        c.emit("⟪025703⟫\n");
      }
      c.emit("<input type=\"button\" value=\"\n");
      if (R.bool(!R.bool(!R.bool(R.lookup($.fc, "fcg_echo_ready"))))) {
        c.emit("⟪013039⟫\n");
      } else {
        c.emit("⟪013040⟫\n");
      }
      c.emit("\" onclick=\"$('mode').value='command';$('command').value='fcg_echo';postCmd('gamecmd','command.php');this.disabled=true;\"></p>\n");
    }
    if (R.bool(c.f.fcg_skill_has($.pdata, "mimic"))) {
      c.emit("<p>⟪013041⟫\n");
      if (R.bool(R.eq(R.at($.fc, "fcg_mimic"), "active"))) {
        c.emit("⟪013042⟫\n");
      } else {
        c.emit("⟪013043⟫ ");
        c.emit(R.at($.fc, "fcg_mimic_steps"));
        c.emit(" / 40\n");
      }
      c.emit("　⟪013044⟫ ");
      c.emit(R.at($.fc, "fcg_growth"));
      c.emit(" / 100</p>\n");
    }
    c.emit("</div>\n");
  }
  if (R.bool((R.bool(c.f.function_exists("flash_skill_has")) && R.bool(c.f.flash_skill_has($.pdata, "bookmark"))))) {
    $.fl_c = R.copy((R.bool(c.f.is_array(R.at($.pdata, "clbpara"))) ? R.at($.pdata, "clbpara") : c.f.get_clbpara(R.at($.pdata, "clbpara"))));
    $.fl_bm = R.copy((R.lookup($.fl_c, "flash_bm", true) ?? R.dict(["marks_left", 2, "jumps_left", 1, "mark", null])));
    $.fl_nonce_value = R.int((R.lookup($.fl_c, "flskill_nonce", true) ?? 0));
    $.fl_mark = R.copy((R.lookup($.fl_bm, "mark", true) ?? null));
    $.fl_mark_pls = R.copy((R.bool(c.f.is_array($.fl_mark)) ? (R.lookup($.plsinfo, R.int(R.at($.fl_mark, "pls")), true) ?? (R.str("#") + R.str(R.at($.fl_mark, "pls")))) : ""));
    c.emit("<div style=\"margin:14px 0;padding:14px;border:1px solid #4c7899;background:#131d2b;text-align:left;border-radius:8px\">\n<b class=\"clan\">⟪002619⟫</b><br><small>⟪013045⟫</small>\n<p style=\"margin:8px 0\">\n");
    if (R.bool(c.f.is_array($.fl_mark))) {
      c.emit("⟪013046⟫<span class=\"yellow\">");
      c.emit($.fl_mark_pls);
      c.emit("</span>⟪013047⟫ HP ");
      c.emit(R.at($.fl_mark, "hp_floor"));
      c.emit(" / SP ");
      c.emit(R.at($.fl_mark, "sp_floor"));
      c.emit("）\n");
    } else {
      c.emit("⟪013046⟫<span class=\"grey\">⟪013048⟫</span>\n");
    }
    c.emit("　⟪013049⟫");
    c.emit(R.at($.fl_bm, "marks_left"));
    c.emit(" / 2　⟪013050⟫");
    c.emit(R.at($.fl_bm, "jumps_left"));
    c.emit(" / 1<br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013051⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'flskill_mark',flskill_nonce:'");
    c.emit($.fl_nonce_value);
    c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
    if (R.bool(!R.bool(R.lookup($.fl_bm, "marks_left")))) {
      c.emit("disabled\n");
    }
    c.emit(">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013052⟫30 ⟪013053⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'flskill_jump',flskill_nonce:'");
    c.emit($.fl_nonce_value);
    c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
    if (R.bool((R.bool((R.bool(!R.bool(R.lookup($.fl_bm, "jumps_left"))) || R.bool(!R.bool(c.f.is_array($.fl_mark))))) || R.bool((R.cmp(R.int(R.at($.pdata, "rage")), 30) < 0))))) {
      c.emit("disabled\n");
    }
    c.emit(">\n</p>\n</div>\n");
  }
  $.bd_c = R.copy((R.bool(c.f.is_array(R.at($.pdata, "clbpara"))) ? R.at($.pdata, "clbpara") : c.f.get_clbpara(R.at($.pdata, "clbpara"))));
  $.bd_has_panel = (R.bool((R.bool(c.f.function_exists("build_skill_has")) && R.bool((R.bool(c.f.build_skill_has($.pdata, "kiosk")) || R.bool(c.f.build_skill_has($.pdata, "anchor")))))) || R.bool((R.cmp(R.int((R.lookup($.bd_c, "boon_radar_left", true) ?? 0)), 0) > 0)));
  if (R.bool($.bd_has_panel)) {
    $.bd_nonce_value = R.int((R.lookup($.bd_c, "bdskill_nonce", true) ?? 0));
    $.bd_kiosk = R.copy((R.lookup($.bd_c, "build_kiosk", true) ?? R.dict(["uses_left", 0, "shop_lvl", 1])));
    $.bd_an = R.copy((R.lookup($.bd_c, "build_anchor", true) ?? R.dict(["sets_left", 0, "jumps_left", 0, "pls", null])));
    $.bd_an_pls = R.copy((R.bool((R.bool(!R.eq(R.at($.bd_an, "pls"), null, true)) && R.bool((R.lookup($.bd_an, "pls") != null)))) ? (R.lookup($.plsinfo, R.int(R.at($.bd_an, "pls")), true) ?? (R.str("#") + R.str(R.at($.bd_an, "pls")))) : ""));
    $.bd_radar = R.int((R.lookup($.bd_c, "boon_radar_left", true) ?? 0));
    c.emit("<div style=\"margin:14px 0;padding:14px;border:1px solid #3c8d99;background:#112029;text-align:left;border-radius:8px\">\n<b class=\"clan\">⟪013054⟫</b><br><small>⟪013055⟫</small>\n");
    if (R.bool((R.bool(c.f.function_exists("build_skill_has")) && R.bool(c.f.build_skill_has($.pdata, "kiosk"))))) {
      c.emit("<p style=\"margin:8px 0\">\n⟪013056⟫ Lv.");
      c.emit(R.at($.bd_kiosk, "shop_lvl"));
      c.emit("⟪013057⟫ ");
      c.emit(R.at($.bd_kiosk, "uses_left"));
      c.emit(" / 2　\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013058⟫20 ⟪013053⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'bdskill_kiosk',bdskill_nonce:'");
      c.emit($.bd_nonce_value);
      c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
      if (R.bool((R.bool(!R.bool(R.lookup($.bd_kiosk, "uses_left"))) || R.bool((R.cmp(R.int(R.at($.pdata, "rage")), 20) < 0))))) {
        c.emit("disabled\n");
      }
      c.emit(">\n</p>\n");
    }
    if (R.bool((R.bool(c.f.function_exists("build_skill_has")) && R.bool(c.f.build_skill_has($.pdata, "anchor"))))) {
      c.emit("<p style=\"margin:8px 0\">\n");
      if (R.bool(!R.eq($.bd_an_pls, "", true))) {
        c.emit("⟪013059⟫<span class=\"yellow\">");
        c.emit($.bd_an_pls);
        c.emit("</span>⟪013060⟫ +10%）\n");
      } else {
        c.emit("⟪013059⟫<span class=\"grey\">⟪013061⟫</span>\n");
      }
      c.emit("　⟪013062⟫");
      c.emit(R.at($.bd_an, "sets_left"));
      c.emit(" / 2　⟪013063⟫");
      c.emit(R.at($.bd_an, "jumps_left"));
      c.emit(" / 1<br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013064⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'bdskill_anchor_set',bdskill_nonce:'");
      c.emit($.bd_nonce_value);
      c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
      if (R.bool(!R.bool(R.lookup($.bd_an, "sets_left")))) {
        c.emit("disabled\n");
      }
      c.emit(">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013065⟫30%⟪011909⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'bdskill_anchor_jump',bdskill_nonce:'");
      c.emit($.bd_nonce_value);
      c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
      if (R.bool((R.bool(!R.bool(R.lookup($.bd_an, "jumps_left"))) || R.bool(R.eq($.bd_an_pls, "", true))))) {
        c.emit("disabled\n");
      }
      c.emit(">\n</p>\n");
    }
    if (R.bool((R.cmp($.bd_radar, 0) > 0))) {
      c.emit("<p style=\"margin:8px 0\">\n⟪013066⟫ ");
      c.emit($.bd_radar);
      c.emit(" ⟪000574⟫　\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013067⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'bdskill_radar',bdskill_nonce:'");
      c.emit($.bd_nonce_value);
      c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\">\n</p>\n");
    }
    c.emit("</div>\n");
  }
  if (R.bool((R.bool(c.f.function_exists("laika_skill_has")) && R.bool(c.f.laika_skill_has($.pdata, "scale"))))) {
    $.lk_c = R.copy((R.bool(c.f.is_array(R.at($.pdata, "clbpara"))) ? R.at($.pdata, "clbpara") : c.f.get_clbpara(R.at($.pdata, "clbpara"))));
    $.lk_nonce_value = R.int((R.lookup($.lk_c, "lkskill_nonce", true) ?? 0));
    $.lk_scale_left = R.int((R.lookup(R.lookup($.lk_c, "laika_tl", true), "scale_left", true) ?? 0));
    $.lk_itm1_ok = (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pdata, "itms1")))) && R.bool(!R.bool(!R.bool(R.lookup($.pdata, "itm1")))))) && R.bool(R.eq(c.f.strpos(R.str((R.lookup($.pdata, "itmsk1", true) ?? "")), "v"), false, true)))) && R.bool(R.eq(c.f.strpos(R.str((R.lookup($.pdata, "itmsk1", true) ?? "")), "V"), false, true)));
    c.emit("<div style=\"margin:14px 0;padding:14px;border:1px solid #4c6282;background:#101826;text-align:left;border-radius:8px\">\n<b class=\"yellow\">⟪002716⟫</b><br><small>⟪013068⟫</small>\n<p style=\"margin:8px 0\">\n⟪013069⟫");
    c.emit($.lk_scale_left);
    c.emit(" / 2<br>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪001897⟫10%⟪005539⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'lkskill_scale_hp',lkskill_nonce:'");
    c.emit($.lk_nonce_value);
    c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
    if (R.bool((R.bool((R.cmp($.lk_scale_left, 0) <= 0)) || R.bool((R.cmp(R.int(R.at($.pdata, "mhp")), 120) <= 0))))) {
      c.emit("disabled\n");
    }
    c.emit(">\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪013070⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'lkskill_scale_itm',lkskill_nonce:'");
    c.emit($.lk_nonce_value);
    c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
    if (R.bool((R.bool((R.cmp($.lk_scale_left, 0) <= 0)) || R.bool(!R.bool($.lk_itm1_ok))))) {
      c.emit("disabled\n");
    }
    c.emit(">\n</p>\n</div>\n");
  }
  if (R.bool((R.bool(c.f.function_exists("raid_pouch_capacity")) && R.bool((R.cmp(c.f.raid_pouch_capacity($.pdata), 0) > 0))))) {
    $.rd_c = R.copy((R.bool(c.f.is_array(R.at($.pdata, "clbpara"))) ? R.at($.pdata, "clbpara") : c.f.get_clbpara(R.at($.pdata, "clbpara"))));
    $.rd_cap = R.copy(c.f.raid_pouch_capacity($.pdata));
    $.rd_nonce_value = R.int((R.lookup($.rd_c, "rdskill_nonce", true) ?? 0));
    $.rd_pouch = R.copy((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.rd_c, "raid_tl", true), "pouch")))) && R.bool(c.f.is_array(R.at(R.at($.rd_c, "raid_tl"), "pouch"))))) ? c.f.array_values(R.at(R.at($.rd_c, "raid_tl"), "pouch")) : R.record()));
    $.rd_pouch_cnt = R.copy(c.f.count($.rd_pouch));
    $.rd_bag_has_empty = R.copy((R.bool(c.f.function_exists("raid_bag_has_empty_slot")) ? c.f.raid_bag_has_empty_slot($.pdata) : true));
    c.emit("<div style=\"margin:14px 0;padding:14px;border:1px solid #8a7343;background:#161b24;text-align:left;border-radius:8px\">\n<b class=\"yellow\">⟪013071⟫");
    c.emit($.rd_pouch_cnt);
    c.emit(" / ");
    c.emit($.rd_cap);
    c.emit("）</b><br><small>⟪013072⟫/⟪013073⟫</small>\n<p style=\"margin:8px 0\">\n");
    if (R.bool(!R.bool(!R.bool($.rd_pouch)))) {
      c.emit("⟪013074⟫\n");
      if (R.bool(c.f.is_array($.rd_pouch))) {
        const _loop4Source = $.rd_pouch;
        _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
          c.tick();
          $.rd_pi = _loop4Key;
          $.rd_pitem = R.copy(_loop4Source[_loop4Key]);
          c.emit("<span class=\"lime\">\n");
          c.emit(c.f.htmlspecialchars(R.str(R.at($.rd_pitem, "itm")), c.constant("ENT_QUOTES"), "UTF-8"));
          c.emit("</span>⟪013075⟫");
          c.emit(R.at($.rd_pitem, "itme"));
          c.emit("/⟪013076⟫");
          c.emit(R.at($.rd_pitem, "itms"));
          c.emit("）\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪010115⟫\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'rdskill_pouch_take_");
          c.emit($.rd_pi);
          c.emit("',rdskill_nonce:'");
          c.emit($.rd_nonce_value);
          c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\" \n");
          if (R.bool(!R.bool($.rd_bag_has_empty))) {
            c.emit("disabled\n");
          }
          c.emit(">　\n");
        }
      }
      c.emit("<br>\n");
    } else {
      c.emit("⟪013074⟫<span class=\"grey\">⟪007696⟫</span><br>\n");
    }
    if (R.bool((R.cmp(c.f.count($.rd_pouch), $.rd_cap) < 0))) {
      if (R.bool(c.f.is_array(R.list([1, 2, 3, 4, 5, 6])))) {
        const _loop5Source = R.list([1, 2, 3, 4, 5, 6]);
        _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
          c.tick();
          $.rd_si = R.copy(_loop5Source[_loop5Key]);
          $.rd_cand = R.dict([
            "itm", R.copy((R.lookup($.pdata, (R.str("itm") + R.str($.rd_si)), true) ?? "")),
            "itmk", R.copy((R.lookup($.pdata, (R.str("itmk") + R.str($.rd_si)), true) ?? "")),
            "itme", R.copy((R.lookup($.pdata, (R.str("itme") + R.str($.rd_si)), true) ?? 0)),
            "itms", R.copy((R.lookup($.pdata, (R.str("itms") + R.str($.rd_si)), true) ?? 0)),
            "itmsk", R.copy((R.lookup($.pdata, (R.str("itmsk") + R.str($.rd_si)), true) ?? "")),
            "itmpara", R.copy((R.lookup($.pdata, (R.str("itmpara") + R.str($.rd_si)), true) ?? ""))
          ]);
          $.rd_can_put = (R.bool((R.bool(!R.bool(!R.bool(R.lookup($.rd_cand, "itm")))) && R.bool(!R.bool(!R.bool(R.lookup($.rd_cand, "itms")))))) && R.bool((R.bool(!R.bool(c.f.function_exists("raid_pouch_item_forbidden"))) || R.bool(!R.bool(c.f.raid_pouch_item_forbidden($.rd_cand))))));
          if (R.bool($.rd_can_put)) {
            c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013077⟫");
            c.emit($.rd_si);
            c.emit(":\n");
            c.emit(c.f.htmlspecialchars(R.str(R.at($.rd_cand, "itm")), c.constant("ENT_QUOTES"), "UTF-8"));
            c.emit("\" onclick=\"if(postCmd('gamecmd','command.php',{data:{mode:'command',command:'rdskill_pouch_put_");
            c.emit($.rd_si);
            c.emit("',rdskill_nonce:'");
            c.emit($.rd_nonce_value);
            c.emit("'}})){closeDialog($('skillpage'));this.disabled=true;}\">\n");
          }
        }
      }
    }
    c.emit("</p>\n</div>\n");
  }
  return 1;
}
