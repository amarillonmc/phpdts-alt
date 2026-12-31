import {event} from "../../engine/events.mjs"
import {asActor,target} from "../../engine/combat-text.mjs"
// BUFFALO · include/game.func.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("init_playerdata", function rule_init_playerdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "baseexp"), R.slot(c.globals, "baseexp"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "fog"), R.slot(c.globals, "fog"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "upexp"), R.slot(c.globals, "upexp"));
      R.alias(R.slot($, "lvlupexp"), R.slot(c.globals, "lvlupexp"));
      R.alias(R.slot($, "iconImg"), R.slot(c.globals, "iconImg"));
      R.alias(R.slot($, "iconImgB"), R.slot(c.globals, "iconImgB"));
      R.alias(R.slot($, "playerAvatar"), R.slot(c.globals, "playerAvatar"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      $.upexp = R.copy(c.f.round(R.add((R.num($.lvl) * R.num($.baseexp)), (R.num(R.add($.lvl, 1)) * R.num($.baseexp)))));
      $.lvlupexp = (R.num($.upexp) - R.num($.exp));
      $.playerAvatar = R.copy(c.f.avatar_image_path($.gd, $.icon));
      $.iconImg = R.copy(c.f.preg_replace("~^img/~", "", $.playerAvatar));
      $.iconImgB = R.copy(c.f.preg_replace("~^img/~", "", c.f.large_avatar_path($.playerAvatar)));
      if (R.bool((R.bool((R.bool((R.bool(R.eq($.weather, 8)) || R.bool(R.eq($.weather, 9)))) || R.bool(R.eq($.weather, 12)))) || R.bool((R.bool(c.f.function_exists("severe_curse")) && R.bool(c.f.severe_curse($.data, "darkness"))))))) {
        $.fog = true;
      }
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(c.f.function_exists("ruleset_player_init_hook"))) {
        c.f.ruleset_player_init_hook(R.slot($, "data"));
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("init_profile", function rule_init_profile(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    if (_args.length <= 0) $.data = null;
    try {
      R.alias(R.slot($, "infinfo"), R.slot(c.globals, "infinfo"));
      R.alias(R.slot($, "hpcolor"), R.slot(c.globals, "hpcolor"));
      R.alias(R.slot($, "spcolor"), R.slot(c.globals, "spcolor"));
      R.alias(R.slot($, "newhpimg"), R.slot(c.globals, "newhpimg"));
      R.alias(R.slot($, "newspimg"), R.slot(c.globals, "newspimg"));
      R.alias(R.slot($, "karma"), R.slot(c.globals, "karma"));
      R.alias(R.slot($, "notim"), R.slot(c.globals, "notim"));
      R.alias(R.slot($, "nospk"), R.slot(c.globals, "nospk"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "weather"), R.slot(c.globals, "weather"));
      R.alias(R.slot($, "definfo"), R.slot(c.globals, "definfo"));
      R.alias(R.slot($, "atkinfo"), R.slot(c.globals, "atkinfo"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      const _loop1Source = R.list(["wep", "arb", "arh", "ara", "arf", "art", "itm0", "itm1", "itm2", "itm3", "itm4", "itm5", "itm6"]);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.value = R.copy(_loop1Source[_loop1Key]);
        if (R.bool(!R.eq(c.f.strpos($.value, "itm"), false, true))) {
          $.k_value = R.copy(c.f.str_replace("itm", "itmk", $.value));
          $.s_value = R.copy(c.f.str_replace("itm", "itms", $.value));
          $.sk_value = R.copy(c.f.str_replace("itm", "itmsk", $.value));
        } else {
          $.k_value = (R.str($.value) + R.str("k"));
          $.s_value = (R.str($.value) + R.str("s"));
          $.sk_value = (R.str($.value) + R.str("sk"));
        }
        R.alias(R.slot($, R.str((R.str($.value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.k_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.k_value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.s_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.s_value) + R.str("_words")))));
        R.alias(R.slot($, R.str((R.str($.sk_value) + R.str("_words")))), R.slot(c.globals, R.str((R.str($.sk_value) + R.str("_words")))));
        if (R.bool(!R.eq(c.f.strpos($.value, "itm"), false, true))) {
          $.para_value = (R.str("itmpara") + R.str(c.f.substr($.value, 3)));
        } else {
          $.para_value = (R.str($.value) + R.str("para"));
        }
        $[R.str((R.str($.value) + R.str("_words")))] = R.copy(c.f.parse_nameinfo_desc($[R.str($.value)], $.horizon, "", "", (R.bool(($[R.str($.para_value)] != null)) ? $[R.str($.para_value)] : ""), $[R.str($.k_value)]));
        $[R.str((R.str($.k_value) + R.str("_words")))] = R.copy(c.f.parse_kinfo_desc($[R.str($.k_value)], $[R.str($.sk_value)]));
        $[R.str((R.str($.sk_value) + R.str("_words")))] = R.copy(c.f.parse_skinfo_desc($[R.str($.sk_value)], $[R.str($.k_value)], 1));
      }
      $.karma = R.add((R.num((R.num($.rp) * R.num($.killnum))) - R.num($.def)), $.att);
      $.hpcolor = "clan";
      if (R.bool((R.cmp($.hp, 0) <= 0))) {
        $.hpcolor = "red";
      } else if (R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.2))) <= 0))) {
        $.hpcolor = "red";
      } else if (R.bool((R.cmp($.hp, (R.num($.mhp) * R.num(0.5))) <= 0))) {
        $.hpcolor = "yellow";
      }
      if (R.bool((R.cmp($.sp, (R.num($.msp) * R.num(0.2))) <= 0))) {
        $.spcolor = "grey";
      } else if (R.bool((R.cmp($.sp, (R.num($.msp) * R.num(0.5))) <= 0))) {
        $.spcolor = "yellow";
      } else {
        $.spcolor = "clan";
      }
      $.newhppre = R.add(5, c.f.floor((R.num(151) * R.num((R.num(1) - R.num(R.arithmetic($.hp, "/", $.mhp)))))));
      $.newhpimg = (R.str((R.str("<img src=\"img/red2.gif\" style=\"position:absolute; clip:rect(") + R.str($.newhppre))) + R.str("px,55px,160px,0px);\">"));
      $.newsppre = R.add(5, c.f.floor((R.num(151) * R.num((R.num(1) - R.num(R.arithmetic($.sp, "/", $.msp)))))));
      $.newspimg = (R.str((R.str("<img src=\"img/yellow2.gif\" style=\"position:absolute; clip:rect(") + R.str($.newsppre))) + R.str("px,55px,160px,0px);\">"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool(!R.bool(c.f.check_skill_unlock("buff_shield", $.pdata)))) {
        R.alias(R.slot($, "shield_info"), R.slot(c.globals, "shield_info"));
        $.shield_info = (R.str((R.str("<span class=\"blueseed\" tooltip2=\"⟪001185⟫\">(") + R.str(c.f.get_skillpara("buff_shield", "svar", $.clbpara)))) + R.str(")</span>"));
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/revattr.func.php")), $, true, false);
      $.atkinfo = R.copy(c.f["revattr\\get_base_att"](R.slot($, "pdata"), R.slot($, "pdata"), 1, 1));
      $.definfo = R.copy(c.f["revattr\\get_base_def"](R.slot($, "pdata"), R.slot($, "pdata"), 1, 1));
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("init_battle_rev", function rule_init_battle_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","ismeet"]);
    if (_args.length <= 2) $.ismeet = 0;
    try {
      if (R.bool(c.f.function_exists("wheelchair_observe"))) {
        c.f.wheelchair_observe($.pa, $.pd);
      }
      R.alias(R.slot($, "sdata"), R.slot(c.globals, "sdata"));
      R.alias(R.slot($, "tdata"), R.slot(c.globals, "tdata"));
      R.alias(R.slot($, "battle_title"), R.slot(c.globals, "battle_title"));
      R.alias(R.slot($, "hpcolor"), R.slot(c.globals, "hpcolor"));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/init.func.php")), $, true, false);
      c.f.init_icon_states(R.slot($, "pa"), $.pd, 1);
      c.f.init_icon_states(R.slot($, "pd"), $.pa, $.ismeet);
      c.f.init_hp_states(R.slot($, "pa"), $.pd, 1);
      c.f.init_hp_states(R.slot($, "pd"), $.pa, $.ismeet);
      c.f.init_wep_states(R.slot($, "pa"), $.pd, 1);
      c.f.init_wep_states(R.slot($, "pd"), $.pa, $.ismeet);
      c.f.init_inf_states(R.slot($, "pa"), $.pd, 1);
      c.f.init_inf_states(R.slot($, "pd"), $.pa, $.ismeet);
      $.sdata = R.copy($.pa);
      $.tdata = R.copy($.pd);
      return null;
    } finally { R.release($); }
  });
  c.declare("location_scene", function rule_location_scene(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"]);
    $.pls = R.int(R.at($.data, "pls"));
    $.group = R.int(R.at($.data, "pgroup"));
    if (R.bool(c.f.function_exists("ending_routes_enabled"))) {
      if (R.bool((R.bool((R.bool(R.eq($.group, 0, true)) && R.bool(R.eq($.pls, 34, true)))) && R.bool(c.f.ending_routes_enabled())))) {
        return "source/stall";
      }
      if (R.bool((R.bool((R.bool((R.bool((R.cmp($.pls, 120) >= 0)) && R.bool((R.cmp($.pls, 129) <= 0)))) && R.bool(c.f.function_exists("dissociation_active")))) && R.bool(c.f.dissociation_active($.data))))) {
        return (R.str("bay/") + R.str($.pls));
      }
    }
    if (R.bool(c.f.function_exists("raid_get_config"))) {
      $.pve = R.copy(c.f.raid_get_config("pve"));
      if (R.bool((R.bool(R.eq($.group, R.int((R.lookup($.pve, "hidden_group", true) ?? 3)), true)) && R.bool(R.eq($.pls, R.int((R.lookup($.pve, "source_location", true) ?? 121)), true))))) {
        return "source/empty";
      }
    }
    return "";
    return null;
  });
  c.declare("init_bgm", function rule_init_bgm(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["force_update"]);
    if (_args.length <= 0) $.force_update = 0;
    try {
      R.alias(R.slot($, "command"), R.slot(c.globals, "command"));
      R.alias(R.slot($, "bgmname"), R.slot(c.globals, "bgmname"));
      R.alias(R.slot($, "default_volume"), R.slot(c.globals, "default_volume"));
      R.alias(R.slot($, "bgmbook"), R.slot(c.globals, "bgmbook"));
      R.alias(R.slot($, "bgmlist"), R.slot(c.globals, "bgmlist"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.extract($, $.pdata, c.constant("EXTR_REFS"));
      $.clbpara = R.copy(c.f.get_clbpara($.clbpara));
      if (R.bool((R.lookup($.clbpara, "event_bgmbook") != null))) {
        if (R.bool((R.bool((R.bool((R.bool(!R.bool(R.lookup($.clbpara, "bgmbook"))) || R.bool(!R.bool(c.f.is_array(R.at($.clbpara, "bgmbook")))))) || R.bool(c.f.array_diff(R.at($.clbpara, "bgmbook"), R.at($.clbpara, "event_bgmbook"))))) || R.bool(c.f.array_diff(R.at($.clbpara, "event_bgmbook"), R.at($.clbpara, "bgmbook")))))) {
          R.child(R.slot($, "clbpara"), "bgmbook").value = R.copy(R.at($.clbpara, "event_bgmbook"));
          $.force_update = 1;
        }
      } else if (R.bool((R.lookup($.clbpara, "pls_bgmbook") != null))) {
        if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "bgmbook"))) || R.bool(c.f.array_diff(R.at($.clbpara, "bgmbook"), R.at($.clbpara, "pls_bgmbook")))))) {
          R.child(R.slot($, "clbpara"), "bgmbook").value = R.copy(R.at($.clbpara, "pls_bgmbook"));
          $.force_update = 1;
        }
      } else {
        if (R.bool((R.bool(!R.bool(R.lookup($.clbpara, "bgmbook"))) || R.bool(c.f.array_diff(R.at($.clbpara, "bgmbook"), (R.lookup($.clbpara, "valid_bgmbook", true) ?? R.record())))))) {
          R.child(R.slot($, "clbpara"), "bgmbook").value = R.copy((R.lookup($.clbpara, "valid_bgmbook", true) ?? R.record()));
          $.force_update = 1;
        }
      }
      if (R.bool((R.bool(R.eq($.command, "enter")) || R.bool($.force_update)))) {
        $.bgmarr = R.record();
        const _loop2Source = R.at($.clbpara, "bgmbook");
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.book = R.copy(_loop2Source[_loop2Key]);
          const _loop3Source = (R.lookup($.bgmbook, $.book, true) ?? R.record());
          _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
            c.tick();
            $.bgmid = R.copy(_loop3Source[_loop3Key]);
            if (R.bool((R.bool(!R.bool(R.lookup(R.lookup($.bgmlist, $.bgmid, true), "url"))) || R.bool(!R.bool(R.lookup(R.lookup($.bgmlist, $.bgmid, true), "type")))))) {
              continue _loop3;
            }
            R.child(R.child(R.slot($, "bgmarr"), $.bgmid), "name").value = R.copy((R.lookup(R.lookup($.bgmlist, $.bgmid, true), "name", true) ?? ""));
            R.child(R.child(R.slot($, "bgmarr"), $.bgmid), "url").value = R.copy(R.at(R.at($.bgmlist, $.bgmid), "url"));
            R.child(R.child(R.slot($, "bgmarr"), $.bgmid), "type").value = R.copy(R.at(R.at($.bgmlist, $.bgmid), "type"));
            R.child(R.child(R.slot($, "bgmarr"), $.bgmid), "id").value = R.copy($.bgmid);
          }
        }
        if (R.bool(!R.bool($.bgmarr))) {
          $.bgmname = "";
          return "";
        }
        c.f.shuffle(R.slot($, "bgmarr"));
        $.bgmname = R.copy(R.at(R.at($.bgmarr, 0), "name"));
        $.bgmlink = R.copy(c.f.htmlspecialchars(R.at(R.at($.bgmarr, 0), "url"), c.constant("ENT_QUOTES"), "UTF-8"));
        $.bgmtype = R.copy(c.f.htmlspecialchars(R.at(R.at($.bgmarr, 0), "type"), c.constant("ENT_QUOTES"), "UTF-8"));
        $.bgmid = R.copy(R.at(R.at($.bgmarr, 0), "id"));
        $.json_bgmarr = R.copy(c.f.json_encode($.bgmarr, R.arithmetic(c.constant("JSON_HEX_TAG"), "|", c.constant("JSON_HEX_AMP"))));
        c.f.gsetcookie("nowbgmid", $.bgmid, 0, 0);
        $.volume = R.copy(c.f.filter_var((R.lookup(c.globals._COOKIE, "volume", true) ?? ""), c.constant("FILTER_VALIDATE_FLOAT")));
        $.volume_r = R.copy(c.f.max(0, c.f.min(1, c.f.round((R.bool(R.eq($.volume, false, true)) ? R.arithmetic($.default_volume, "/", 100) : $.volume), 2))));
        return ("\t\t\t<audio id=\"gamebgm\" autoplay onplay=\"this.volume=Number($('nowbgmvolume').textContent)\" onended=\"changeBGM()\">\n\t\t\t\t<source id=\"gbgm\" src=\"" + R.str($.bgmlink) + "\" type=\"" + R.str($.bgmtype) + "\">\n\t\t\t</audio>\n\t\t\t<div id=\"bgmlist\">" + R.str($.json_bgmarr) + "</div>\n\t\t\t<div id=\"nowbgm\">0</div>\n\t\t\t<div id=\"nowbgmvolume\">" + R.str($.volume_r) + "</div>");
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("init_mapdata", function rule_init_mapdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      R.alias(R.slot($, "xyinfo"), R.slot(c.globals, "xyinfo"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "areaadd"), R.slot(c.globals, "areaadd"));
      $.mpp = R.record();
      $.mapvcoordinate = R.list(["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"]);
      _loop4: for (($.i = 0); R.bool(((R.cmp($.i, c.f.count($.plsinfo)) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        if (R.bool((R.bool($.hack) || R.bool((R.cmp(c.f.array_search($.i, $.arealist), R.add($.areanum, $.areaadd)) > 0))))) {
          R.child(R.slot($, "plscolor"), $.i).value = "minimapspanlime";
        } else if (R.bool((R.cmp(c.f.array_search($.i, $.arealist), $.areanum) <= 0))) {
          R.child(R.slot($, "plscolor"), $.i).value = "minimapspanred";
        } else {
          R.child(R.slot($, "plscolor"), $.i).value = "minimapspanyellow";
        }
        $.position = R.copy(c.f.explode("-", R.at($.xyinfo, $.i)));
        R.child(R.child(R.slot($, "mpp"), R.at($.position, 0)), R.at($.position, 1)).value = R.copy($.i);
      }
      $.mapcontent = "<TABLE border=\"1\" cellspacing=\"0\" cellpadding=\"0\" background=\"map/neomap.jpg\" style=\"background-size:478px 418px;position:relative;background-repeat:no-repeat;background-position:right bottom;\">";
      R.modify(R.slot($, "mapcontent"), ".", "<TR align=\"center\"><TD colspan=\"11\" height=\"24\" class=b1 align=center>⟪013171⟫</TD></TR>");
      R.modify(R.slot($, "mapcontent"), ".", "<TR align=\"center\">\n\t\t\t<TD width=\"42\" height=\"36\" class=map align=center><div class=nttx>⟪018968⟫</div></TD>");
      _loop5: for (($.x = 1); R.bool(((R.cmp($.x, 10) <= 0))); R.increment(R.slot($, "x"), 1, true)) {
        c.tick();
        R.modify(R.slot($, "mapcontent"), ".", (R.str((R.str("<TD width=\"42\" height=\"36\" class=map align=center><div class=nttx>") + R.str($.x))) + R.str("</div></TD>")));
      }
      R.modify(R.slot($, "mapcontent"), ".", "</TR>");
      _loop6: for (($.i = 0); R.bool(((R.cmp($.i, 10) < 0))); R.increment(R.slot($, "i"), 1, true)) {
        c.tick();
        R.modify(R.slot($, "mapcontent"), ".", (R.str((R.str("<tr align=\"center\"><TD class=map align=center><div class=nttx>") + R.str(R.at($.mapvcoordinate, $.i)))) + R.str("</div></TD>")));
        _loop7: for (($.j = 1); R.bool(((R.cmp($.j, 10) <= 0))); R.increment(R.slot($, "j"), 1, true)) {
          c.tick();
          if (R.bool((R.lookup(R.lookup($.mpp, R.at($.mapvcoordinate, $.i), true), $.j) != null))) {
            R.modify(R.slot($, "mapcontent"), ".", ("<td width=\"42\" height=\"36\" class=\"map2\" align=\"middle\"><a onclick=\"closeDialog($('terminal'));$('mode').value='command';$('command').value='move';$('moveto').value='" + R.str(R.at(R.at($.mpp, R.at($.mapvcoordinate, $.i)), $.j)) + "';postCmd('gamecmd','command.php');this.disabled=true;\"><span class=\"" + R.str(R.at($.plscolor, R.at(R.at($.mpp, R.at($.mapvcoordinate, $.i)), $.j))) + "\">" + R.str(R.at($.plsinfo, R.at(R.at($.mpp, R.at($.mapvcoordinate, $.i)), $.j))) + "</span></a></td>"));
          } else {
            R.modify(R.slot($, "mapcontent"), ".", "<td width=\"42\" height=\"36\" class=\"map2\" align=middle><IMG src=\"map/blank.gif\" width=\"42\" height=\"36\" border=0></td>");
          }
        }
        R.modify(R.slot($, "mapcontent"), ".", "</tr>");
      }
      R.modify(R.slot($, "mapcontent"), ".", "</table>");
      return $.mapcontent;
      return null;
    } finally { R.release($); }
  });
  c.declare("init_clubskillsdata", function rule_init_clubskillsdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["sk","data"]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      $.sk_dir = (R.str("skill_") + R.str($.sk));
      if (R.bool(c.f.file_exists((R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./templates/default/"))) + R.str($.sk_dir))) + R.str(".htm"))))) {
        return R.list([R.copy($.sk_dir)]);
      } else if (R.bool(c.f.array_key_exists($.sk, $.cskills))) {
        return $.sk;
      }
      return 0;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_add_searchmemory", function rule_check_add_searchmemory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id","itp","nm","data","tag"], [3]);
    if (_args.length <= 3) $.data = null;
    if (_args.length <= 4) $.tag = "";
    try {
      R.alias(R.slot($, "allow_semo"), R.slot(c.globals, "allow_semo"));
      R.alias(R.slot($, "smeo_max"), R.slot(c.globals, "smeo_max"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool($.allow_semo)) {
        $.cur_smeo_max = R.copy((R.bool((R.bool((R.lookup($.data, "nick") != null)) && R.bool(R.eq(R.at($.data, "nick"), 1)))) ? R.add($.smeo_max, 1) : $.smeo_max));
        $.now_smeo = R.copy((R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "smeo"))) ? 0 : c.f.count(R.at(R.at($.data, "clbpara"), "smeo"))));
        if (R.bool((R.cmp($.now_smeo, $.cur_smeo_max) >= 0))) {
          c.f.lost_searchmemory(null, R.slot($, "data"));
        }
        $.nm_desc = R.copy((R.bool(R.eq($.itp, "corpse")) ? (R.str($.nm) + R.str("⟪011917⟫")) : $.nm));
        $.flag = 0;
        if (R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "smeo")))) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "smeo").value = R.record();
        } else {
          const _loop8Source = R.at(R.at($.data, "clbpara"), "smeo");
          _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
            c.tick();
            $.sid = _loop8Key;
            $.sm = R.copy(_loop8Source[_loop8Key]);
            if (R.bool((R.bool(R.eq(R.at($.sm, 0), $.id)) && R.bool(R.eq(R.at($.sm, 1), $.itp))))) {
              R.modify(R.slot($, "log"), ".", ("<span class='grey'>" + R.str($.nm_desc) + "⟪018969⟫</span><br>"));
              c.f.lost_searchmemory($.sid, R.slot($, "data"));
              $.flag = 1;
              break _loop8;
            }
          }
        }
        $.entry = R.copy((R.bool(!R.eq($.tag, "", true)) ? R.list([R.copy($.id), R.copy($.itp), R.copy($.nm), R.copy($.tag)]) : R.list([R.copy($.id), R.copy($.itp), R.copy($.nm)])));
        c.f.array_push(R.child(R.child(R.slot($, "data"), "clbpara"), "smeo"), $.entry);
        if (R.bool(!R.bool($.flag))) {
          R.modify(R.slot($, "log"), ".", ("<span class='grey'>⟪018970⟫" + R.str($.nm_desc) + "⟪018971⟫</span><br>"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("lost_searchmemory", function rule_lost_searchmemory(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["key","data"], [1]);
    if (_args.length <= 0) $.key = null;
    if (_args.length <= 1) $.data = null;
    try {
      R.alias(R.slot($, "allow_semo"), R.slot(c.globals, "allow_semo"));
      R.alias(R.slot($, "smeo_max"), R.slot(c.globals, "smeo_max"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      if (R.bool(!R.bool(($.data != null)))) {
        R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
        R.alias(R.slot($, "data"), R.slot($, "pdata"));
      }
      R.extract($, $.data, c.constant("EXTR_REFS"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "smeo"))))) {
        if (R.bool(R.eq($.key, "all"))) {
          R.child(R.child(R.slot($, "data"), "clbpara"), "smeo").value = R.record();
          R.modify(R.slot($, "log"), ".", "<span class=\"grey\">⟪018972⟫</span><br>");
        } else if (R.bool(($.key != null))) {
          R.remove(R.at(R.at($.data, "clbpara"), "smeo"), $.key);
        } else {
          $.n0 = R.copy(c.f.reset(R.at(R.at($.data, "clbpara"), "smeo")));
          $.n0_nm_desc = R.copy((R.bool(R.eq(R.at($.n0, 1), "corpse")) ? (R.str(R.at($.n0, 2)) + R.str("⟪011917⟫")) : R.at($.n0, 2)));
          R.modify(R.slot($, "log"), ".", ("<span class=\"grey\">" + R.str($.n0_nm_desc) + "⟪018973⟫</span><br>"));
          c.f.array_shift(R.child(R.child(R.slot($, "data"), "clbpara"), "smeo"));
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_remaincdtime", function rule_get_remaincdtime(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pid"]);
    $.psdata = R.copy(c.f.get_pstate($.pid));
    if (R.bool($.psdata)) {
      $.cdover = R.add(R.add((R.num(R.at($.psdata, "cdsec")) * R.num(1000)), R.at($.psdata, "cdmsec")), R.at($.psdata, "cdtime"));
      $.nowmtime = R.copy(c.f.floor((R.num(c.f.getmicrotime()) * R.num(1000))));
      $.rmtime = R.copy((R.bool((R.cmp($.nowmtime, $.cdover) >= 0)) ? 0 : (R.num($.cdover) - R.num($.nowmtime))));
      return c.f.floor($.rmtime);
    } else {
      return 0;
    }
    return null;
  });
  c.declare("check_skilllasttimes", function rule_check_skilllasttimes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      R.alias(R.slot($, "cskills"), R.slot(c.globals, "cskills"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      $.nm = R.copy((R.bool((R.bool(R.at($.data, "type")) || R.bool(!R.eq(R.at($.data, "name"), $.name)))) ? R.at($.data, "name") : "⟦v00003⟧"));
      R.child(R.slot($, "data"), "pure_flag").value = 0;
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "lasttimes"))))) {
        const _loop9Source = R.at(R.at($.data, "clbpara"), "lasttimes");
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.sk = _loop9Key;
          $.lts = R.copy(_loop9Source[_loop9Key]);
          $.stm = R.copy((R.bool((R.lookup(R.lookup(R.lookup($.data, "clbpara", true), "starttimes", true), $.sk) != null)) ? R.at(R.at(R.at($.data, "clbpara"), "starttimes"), $.sk) : 0));
          if (R.bool((R.cmp($.now, R.add($.lts, $.stm)) > 0))) {
            $.sk_name = R.copy(R.at(R.at($.cskills, $.sk), "name"));
            if (R.bool(c.f.get_skilltags($.sk, "buff"))) {
              R.modify(R.slot($, "log"), ".", ("<span class='yellow'>「" + R.str($.sk_name) + "」</span>⟪018974⟫<br>"));
            } else {
              R.modify(R.slot($, "log"), ".", (R.str($.nm) + "⟪016814⟫<span class='yellow'>「" + R.str($.sk_name) + "」</span>⟪018975⟫<br>"));
            }
            c.f.lostclubskill($.sk, R.child(R.slot($, "data"), "clbpara"));
            R.child(R.slot($, "data"), "pure_flag").value = 1;
          }
        }
      }
      if (R.bool(!R.eq($.nm, "⟦v00003⟧"))) {
        c.f.player_save($.data);
        return $.data;
      }
      return R.at($.data, "pure_flag");
      return null;
    } finally { R.release($); }
  });
  c.declare("create_dummy_playerdata", function rule_create_dummy_playerdata(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["clb"]);
    if (_args.length <= 0) $.clb = 0;
    $.data = R.copy(c.f.update_db_player_structure(1));
    const _loop10Source = $.data;
    _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
      c.tick();
      $.key = _loop10Key;
      $.type = R.copy(_loop10Source[_loop10Key]);
      if (R.bool(!R.eq(c.f.strpos($.type, "int"), false, true))) {
        $.v = 0;
      } else {
        $.v = "";
      }
      R.child(R.slot($, "data"), $.key).value = R.copy($.v);
    }
    R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
    if (R.bool(!R.bool(!R.bool($.clb)))) {
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/clubslct.func.php")), $, true, false);
      c.f.changeclub($.clb, R.slot($, "data"));
      const _loop11Test = $.clb;
      _loop11: switch (true) {
        case R.eq(_loop11Test, 1): {
          R.child(R.slot($, "data"), "wepk").value = "WP";
          break _loop11;
        }
        case R.eq(_loop11Test, 2): {
          R.child(R.slot($, "data"), "wepk").value = "WK";
          break _loop11;
        }
        case R.eq(_loop11Test, 3): {
          R.child(R.slot($, "data"), "wepk").value = "WC";
          break _loop11;
        }
        case R.eq(_loop11Test, 4): {
          R.child(R.slot($, "data"), "wepk").value = "WG";
          break _loop11;
        }
        case R.eq(_loop11Test, 5): {
          R.child(R.slot($, "data"), "wepk").value = "WD";
          break _loop11;
        }
        case R.eq(_loop11Test, 9): {
          R.child(R.slot($, "data"), "wepk").value = "WF";
          break _loop11;
        }
        default: {
          R.child(R.slot($, "data"), "wepk").value = "WN";
        }
      }
    }
    R.child(R.slot($, "data"), "money").value = 10000;
    return $.data;
    return null;
  });
  c.declare("fetch_playerdata_by_name", function rule_fetch_playerdata_by_name(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["n"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE name = '" + R.str($.n) + "' AND type = 0")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        return null;
      }
      $.data = R.copy($.db.fetch_array($.result));
      c.f.check_player_misc_states(R.slot($, "data"));
      return $.data;
      return null;
    } finally { R.release($); }
  });
  c.declare("fetch_playerdata_by_pid", function rule_fetch_playerdata_by_pid(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    try {
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "gtablepre"), R.slot(c.globals, "gtablepre"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.result = R.copy($.db.query(("SELECT * FROM " + R.str($.tablepre) + "players WHERE pid = '" + R.str($.id) + "'")));
      if (R.bool(!R.bool($.db.num_rows($.result)))) {
        return null;
      }
      $.data = R.copy($.db.fetch_array($.result));
      c.f.check_player_misc_states(R.slot($, "data"));
      return $.data;
      return null;
    } finally { R.release($); }
  });
  c.declare("check_player_misc_states", function rule_check_player_misc_states(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["data"], [0]);
    try {
      if (R.bool(!R.bool(!R.bool(R.lookup($.data, "clbpara"))))) {
        R.child(R.slot($, "data"), "clbpara").value = R.copy(c.f.get_clbpara(R.at($.data, "clbpara")));
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.data, "clbpara", true), "lasttimes"))))) {
        c.f.check_skilllasttimes(R.slot($, "data"));
      }
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.reload_equip_items(R.slot($, "data"));
      c.f.reload_set_items(R.slot($, "data"));
      return $.data;
      return null;
    } finally { R.release($); }
  });
  c.declare("get_safe_plslist", function rule_get_safe_plslist(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["mode"]);
    if (_args.length <= 0) $.mode = 1;
    try {
      R.alias(R.slot($, "areanum"), R.slot(c.globals, "areanum"));
      R.alias(R.slot($, "arealist"), R.slot(c.globals, "arealist"));
      R.alias(R.slot($, "hack"), R.slot(c.globals, "hack"));
      R.alias(R.slot($, "deepzones"), R.slot(c.globals, "deepzones"));
      $.r = R.copy((R.bool($.hack) ? $.arealist : c.f.array_slice($.arealist, R.add($.areanum, 1))));
      if (R.bool($.mode)) {
        $.r = R.copy(c.f.array_diff($.r, $.deepzones));
      }
      return $.r;
      return null;
    } finally { R.release($); }
  });
  c.declare("addnoise", function rule_addnoise(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["wp_kind","wsk","ntime","npls","nid1","nid2","nmode"]);
    try {
      R.alias(R.slot($, "plsinfo"), R.slot(c.globals, "plsinfo"));
      if (R.bool(!R.bool(c.f.array_key_exists($.npls, $.plsinfo)))) {
        return null;
      }
      if (R.bool((R.bool((R.bool(R.eq($.wp_kind, "G")) && R.bool(R.eq(c.f.strpos($.wsk, "S"), false, true)))) || R.bool(R.eq($.wp_kind, "F"))))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = R.copy($.nmode);
        c.f.save_combatinfo();
      } else if (R.bool(!R.eq(c.f.strpos($.wsk, "d"), false, true))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = "D";
        c.f.save_combatinfo();
      }
      if (R.bool((R.cmp(c.f.strlen($.wp_kind), 3) >= 0))) {
        R.alias(R.slot($, "noisetime"), R.slot(c.globals, "noisetime"));
        R.alias(R.slot($, "noisepls"), R.slot(c.globals, "noisepls"));
        R.alias(R.slot($, "noiseid"), R.slot(c.globals, "noiseid"));
        R.alias(R.slot($, "noiseid2"), R.slot(c.globals, "noiseid2"));
        R.alias(R.slot($, "noisemode"), R.slot(c.globals, "noisemode"));
        R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
        $.noisetime = R.copy($.ntime);
        $.noisepls = R.copy($.npls);
        $.noiseid = R.copy($.nid1);
        $.noiseid2 = R.copy($.nid2);
        $.noisemode = R.copy($.wp_kind);
        c.f.save_combatinfo();
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("destory_corpse", function rule_destory_corpse(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["edata"], [0]);
    try {
      if (R.bool((R.bool($.edata) && R.bool((R.cmp(R.at($.edata, "hp"), 0) <= 0))))) {
        R.child(R.slot($, "edata"), "action").value = "";
        R.child(R.slot($, "edata"), "bid").value = 0;
        R.child(R.slot($, "edata"), "state").value = 16;
        R.child(R.slot($, "edata"), "hp").value = 0;
        R.child(R.slot($, "edata"), "money").value = 0;
        R.child(R.slot($, "edata"), "pls").value = 254;
        R.child(R.slot($, "edata"), "weps").value = 0;
        R.child(R.slot($, "edata"), "arbs").value = 0;
        R.child(R.slot($, "edata"), "arhs").value = 0;
        R.child(R.slot($, "edata"), "aras").value = 0;
        R.child(R.slot($, "edata"), "arfs").value = 0;
        R.child(R.slot($, "edata"), "arts").value = 0;
        R.child(R.slot($, "edata"), "itms0").value = 0;
        R.child(R.slot($, "edata"), "itms1").value = 0;
        R.child(R.slot($, "edata"), "itms2").value = 0;
        R.child(R.slot($, "edata"), "itms3").value = 0;
        R.child(R.slot($, "edata"), "itms4").value = 0;
        R.child(R.slot($, "edata"), "itms5").value = 0;
        R.child(R.slot($, "edata"), "itms6").value = 0;
        c.f.player_save($.edata);
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("npc_changewep_rev", function rule_npc_changewep_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","acitve"], [0,1]);
    try {
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "rangeinfo"), R.slot(c.globals, "rangeinfo"));
      R.alias(R.slot($, "ex_dmg_def"), R.slot(c.globals, "ex_dmg_def"));
      R.alias(R.slot($, "def_kind"), R.slot(c.globals, "def_kind"));
      if (R.bool((R.bool(!R.bool(R.at($.pa, "type"))) || R.bool(!R.eq(R.at($.pa, "club"), 98))))) {
        return null;
      }
      if (R.bool((R.bool(c.f.function_exists("erc_has")) && R.bool(c.f.erc_has($.pa, "npc_arsenal"))))) {
        c.f.erc_arsenal_swap(R.slot($, "pa"), R.slot($, "pd"));
        return null;
      }
      $.dice = R.copy(c.f.diceroll(99));
      if (R.bool((R.cmp($.dice, 50) > 0))) {
        $.weplist = R.record();
        $.wepklist = R.list([R.copy(R.at($.pa, "wepk"))]);
        $.weplist2 = R.record();
        _loop12: for (($.i = 0); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itms") + R.str($.i)))))) && R.bool(!R.bool(!R.bool(R.lookup($.pa, (R.str("itme") + R.str($.i)))))))) && R.bool(R.eq(c.f.strpos(R.at($.pa, (R.str("itmk") + R.str($.i))), "W"), 0, true))))) {
            R.child(R.slot($, "weplist")).value = R.list([
              R.copy($.i),
              R.copy(R.at($.pa, (R.str("itm") + R.str($.i)))),
              R.copy(R.at($.pa, (R.str("itmk") + R.str($.i)))),
              R.copy(R.at($.pa, (R.str("itme") + R.str($.i)))),
              R.copy(R.at($.pa, (R.str("itms") + R.str($.i)))),
              R.copy(R.at($.pa, (R.str("itmsk") + R.str($.i)))),
              R.copy((R.lookup($.pa, (R.str("itmpara") + R.str($.i)), true) ?? ""))
            ]);
            R.child(R.slot($, "wepklist")).value = R.copy(R.at($.pa, (R.str("itmk") + R.str($.i))));
          }
        }
        if (R.bool(!R.bool(!R.bool($.weplist)))) {
          $.wepklist = R.copy(c.f.array_unique($.wepklist));
          $.temp_pd_ex_keys = R.copy(c.f.array_merge(c.f["revattr\\get_equip_ex_array"](R.slot($, "pd")), c.f["revattr\\get_wep_ex_array"](R.slot($, "pd"))));
          $.wepkAI = R.copy(($.wepskAI = true));
          if (R.bool(!R.bool(!R.bool($.temp_pd_ex_keys)))) {
            if (R.bool((R.cmp(c.f.count($.wepklist), 1) <= 0))) {
              $.wepkAI = false;
            }
            const _loop13Source = $.temp_pd_ex_keys;
            _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
              c.tick();
              $.ex = R.copy(_loop13Source[_loop13Key]);
              if (R.bool(c.f.in_array($.ex, R.list(["A", "B"])))) {
                $.wepkAI = false;
              }
              if (R.bool(c.f.in_array($.ex, R.list(["a", "b"])))) {
                $.wepskAI = false;
              }
            }
          }
          if (R.bool($.wepkAI)) {
            $.wepk_temp = R.copy(c.f.substr(R.at($.pa, "wepk"), 1, 1));
            $.cur_range = R.copy((R.bool((R.lookup($.rangeinfo, $.wepk_temp) != null)) ? R.at($.rangeinfo, $.wepk_temp) : 0));
            const _loop14Source = $.weplist;
            _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
              c.tick();
              $.val = R.copy(_loop14Source[_loop14Key]);
              $.cand_kind = R.copy(c.f.substr(R.at($.val, 2), 1, 1));
              $.cand_def = R.copy((R.bool((R.lookup($.def_kind, $.cand_kind) != null)) ? R.at($.def_kind, $.cand_kind) : $.cand_kind));
              $.cand_range = R.copy((R.bool((R.lookup($.rangeinfo, $.cand_kind) != null)) ? R.at($.rangeinfo, $.cand_kind) : 0));
              if (R.bool((R.bool((R.cmp($.cand_range, $.cur_range) >= 0)) && R.bool(!R.bool(c.f.in_array($.cand_def, $.temp_pd_ex_keys)))))) {
                R.child(R.slot($, "weplist2")).value = R.copy($.val);
              }
            }
            if (R.bool($.weplist2)) {
              $.weplist = R.copy($.weplist2);
            }
          }
          if (R.bool((R.bool($.wepskAI) && R.bool($.weplist)))) {
            $.minus_slots = R.record();
            const _loop15Source = $.weplist;
            _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
              c.tick();
              $.val = R.copy(_loop15Source[_loop15Key]);
              const _loop16Source = $.ex_dmg_def;
              _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
                c.tick();
                $.key = _loop16Key;
                $.val2 = R.copy(_loop16Source[_loop16Key]);
                if (R.bool((R.bool(!R.eq(c.f.strpos(R.at($.val, 5), $.key), false, true)) && R.bool(c.f.in_array($.val2, $.temp_pd_ex_keys))))) {
                  R.child(R.slot($, "minus_slots"), R.at($.val, 0)).value = true;
                  break _loop16;
                }
              }
            }
            if (R.bool((R.bool(!R.bool(!R.bool($.minus_slots))) && R.bool((R.cmp(c.f.count($.minus_slots), c.f.count($.weplist)) < 0))))) {
              $.filtered_weplist = R.record();
              const _loop17Source = $.weplist;
              _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
                c.tick();
                $.val = R.copy(_loop17Source[_loop17Key]);
                if (R.bool(!R.bool(R.lookup($.minus_slots, R.at($.val, 0))))) {
                  R.child(R.slot($, "filtered_weplist")).value = R.copy($.val);
                }
              }
              $.weplist = R.copy($.filtered_weplist);
            }
          }
        } else {
          return null;
        }
        if (R.bool(!R.bool(!R.bool($.weplist)))) {
          $.oldwep = R.copy(R.at($.pa, "wep"));
          c.f.shuffle(R.slot($, "weplist"));
          $.chosen = R.copy(R.at($.weplist, 0));
          $.c = R.copy(R.at($.chosen, 0));
          R.child(R.slot($, "pa"), (R.str("itm") + R.str($.c))).value = R.copy(R.at($.pa, "wep"));
          R.child(R.slot($, "pa"), (R.str("itmk") + R.str($.c))).value = R.copy(R.at($.pa, "wepk"));
          R.child(R.slot($, "pa"), (R.str("itmsk") + R.str($.c))).value = R.copy(R.at($.pa, "wepsk"));
          R.child(R.slot($, "pa"), (R.str("itme") + R.str($.c))).value = R.copy(R.at($.pa, "wepe"));
          R.child(R.slot($, "pa"), (R.str("itms") + R.str($.c))).value = R.copy(R.at($.pa, "weps"));
          R.child(R.slot($, "pa"), (R.str("itmpara") + R.str($.c))).value = R.copy((R.lookup($.pa, "weppara", true) ?? ""));
          R.child(R.slot($, "pa"), "wep").value = R.copy(R.at($.chosen, 1));
          R.child(R.slot($, "pa"), "wepk").value = R.copy(R.at($.chosen, 2));
          R.child(R.slot($, "pa"), "wepe").value = R.copy(R.at($.chosen, 3));
          R.child(R.slot($, "pa"), "weps").value = R.copy(R.at($.chosen, 4));
          R.child(R.slot($, "pa"), "wepsk").value = R.copy(R.at($.chosen, 5));
          R.child(R.slot($, "pa"), "weppara").value = R.copy(R.at($.chosen, 6));
          c.f.process_set_item_effects(R.slot($, "pa"));
          c.f["revattr\\get_wep_kind"](R.slot($, "pa"));
          R.child(R.slot($, "pa"), "wep_range").value = R.copy(c.f["revattr\\get_wep_range"](R.slot($, "pa")));
          R.child(R.slot($, "pa"), "wep_skill").value = R.copy(c.f["revattr\\get_wep_skill"](R.slot($, "pa")));
          R.child(R.slot($, "pa"), "wep_name").value = R.copy(R.at($.pa, "wep"));
          R.child(R.slot($,"pa"),"change_wep_log").value=asActor("battleSwap",R.at($.pa,"nm"),{old:'<span class="yellow">'+R.str($.oldwep)+'</span>',weapon:'<span class="yellow">'+R.str(R.at($.pa,"wep"))+'</span>'})+"<br>";
        }
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("npc_chat_rev", function rule_npc_chat_rev(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["pa","pd","mode"], [0,1]);
    if (_args.length <= 2) $.mode = "";
    try {
      R.alias(R.slot($, "npcchat"), R.slot(c.globals, "npcchat"));
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcchat, R.at($.pa, "type"), true), R.at($.pa, "name")))))) {
        $.nchat = R.copy(R.at(R.at($.npcchat, R.at($.pa, "type")), R.at($.pa, "name")));
        $.chatcolor = R.copy(R.at($.nchat, "color"));
        $.npcwords = R.copy((R.bool(!R.bool(!R.bool($.chatcolor))) ? ("<span class = \"" + R.str($.chatcolor) + "\">") : "<span>"));
        const _loop18Test = $.mode;
        _loop18: switch (true) {
          case R.eq(_loop18Test, "attack"): {
            if (R.bool(!R.bool(R.lookup($.pa, "itmsk0")))) {
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 0))));
              R.child(R.slot($, "pa"), "itmsk0").value = 1;
            } else if (R.bool((R.cmp(R.at($.pa, "hp"), R.arithmetic(R.at($.pa, "mhp"), "/", 2)) > 0))) {
              $.dice = R.copy(c.f.rand(1, 2));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, $.dice))));
            } else {
              $.dice = R.copy(c.f.rand(3, 4));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, $.dice))));
            }
            break _loop18;
          }
          case R.eq(_loop18Test, "defend"): {
            if (R.bool(!R.bool(R.lookup($.pa, "itmsk0")))) {
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 0))));
              R.child(R.slot($, "pa"), "itmsk0").value = 1;
            } else if (R.bool((R.cmp(R.at($.pa, "hp"), R.arithmetic(R.at($.pa, "mhp"), "/", 2)) > 0))) {
              $.dice = R.copy(c.f.rand(5, 6));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, $.dice))));
            } else {
              $.dice = R.copy(c.f.rand(7, 8));
              R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, $.dice))));
            }
            break _loop18;
          }
          case R.eq(_loop18Test, "death"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 9))));
            break _loop18;
          }
          case R.eq(_loop18Test, "escape"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 10))));
            break _loop18;
          }
          case R.eq(_loop18Test, "cannot"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 11))));
            break _loop18;
          }
          case R.eq(_loop18Test, "critical"): {
            R.modify(R.slot($, "npcwords"), ".", (R.str(R.at($.nchat, 12))));
            break _loop18;
          }
          case R.eq(_loop18Test, "kill"): {
            R.modify(R.slot($,"npcwords"),".",event("npcSays",{actor:R.at($.pa,"nm"),target:target(R.at($.pd,"nm")),words:R.str(R.at($.nchat,13))}));
            break _loop18;
          }
        }
        R.modify(R.slot($, "npcwords"), ".", "</span><br>");
        return $.npcwords;
      } else if (R.bool(R.eq($.mode, "death"))) {
        R.alias(R.slot($, "lwinfo"), R.slot(c.globals, "lwinfo"));
        if (R.bool(c.f.is_array(R.at($.lwinfo, R.at($.pa, "type"))))) {
          $.lastword = R.copy(R.at(R.at($.lwinfo, R.at($.pa, "type")), R.at($.pa, "name")));
        } else {
          $.lastword = R.copy(R.at($.lwinfo, R.at($.pa, "type")));
        }
        $.npcwords = ("<span class=\"yellow\">“" + R.str($.lastword) + "”</span><br>");
        return $.npcwords;
      } else {
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club23.func.php")), $, true, false);
  return 1;
}
