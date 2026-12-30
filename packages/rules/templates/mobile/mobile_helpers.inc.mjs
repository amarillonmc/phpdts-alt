// BUFFALO · templates/mobile/mobile_helpers.inc.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("mobile_build_map_nodes", function rule_mobile_build_map_nodes(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["vars"]);
    $.pls = R.copy((R.bool((R.lookup($.vars, "pls") != null)) ? R.int(R.at($.vars, "pls")) : 0));
    $.pgroup = R.copy((R.bool((R.lookup($.vars, "pgroup") != null)) ? R.int(R.at($.vars, "pgroup")) : 0));
    $.plsinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "plsinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "plsinfo"))))) ? R.at($.vars, "plsinfo") : R.record()));
    $.hplsinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "hplsinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "hplsinfo"))))) ? R.at($.vars, "hplsinfo") : R.record()));
    $.xyinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "xyinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "xyinfo"))))) ? R.at($.vars, "xyinfo") : R.record()));
    $.arealist = R.copy((R.bool((R.bool((R.lookup($.vars, "arealist") != null)) && R.bool(c.f.is_array(R.at($.vars, "arealist"))))) ? R.at($.vars, "arealist") : R.record()));
    $.areanum = R.copy((R.bool((R.lookup($.vars, "areanum") != null)) ? R.int(R.at($.vars, "areanum")) : (-R.num(1))));
    $.areaadd = R.copy((R.bool((R.lookup($.vars, "areaadd") != null)) ? R.int(R.at($.vars, "areaadd")) : 0));
    $.hack = !R.bool(!R.bool(R.lookup($.vars, "hack")));
    $.is_hidden_group = (R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup($.hplsinfo, $.pgroup) != null)))) && R.bool(c.f.is_array(R.at($.hplsinfo, $.pgroup))));
    $.source = R.copy((R.bool($.is_hidden_group) ? R.at($.hplsinfo, $.pgroup) : $.plsinfo));
    $.danger_set = R.copy((R.bool((R.bool((R.bool(!R.bool($.is_hidden_group)) && R.bool(!R.bool(!R.bool($.arealist))))) && R.bool((R.cmp($.areanum, 0) >= 0)))) ? c.f.array_slice($.arealist, 0, R.add($.areanum, 1)) : R.record()));
    $.warn_set = R.copy((R.bool((R.bool((R.bool((R.bool(!R.bool($.is_hidden_group)) && R.bool(!R.bool(!R.bool($.arealist))))) && R.bool((R.cmp($.areanum, 0) >= 0)))) && R.bool((R.cmp($.areaadd, 0) > 0)))) ? c.f.array_slice($.arealist, R.add($.areanum, 1), $.areaadd) : R.record()));
    $.nodes = R.record();
    const _loop1Source = $.source;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.name = R.copy(_loop1Source[_loop1Key]);
      $.id = R.int($.key);
      $.is_danger = R.copy(c.f.in_array($.id, $.danger_set));
      $.is_warn = (R.bool(!R.bool($.is_danger)) && R.bool(c.f.in_array($.id, $.warn_set)));
      $.coord = R.copy((R.bool($.is_hidden_group) ? (R.bool((R.lookup($.xyinfo, "hidden") != null)) ? R.str(R.at($.xyinfo, "hidden")) : "??") : (R.bool((R.lookup($.xyinfo, $.id) != null)) ? R.str(R.at($.xyinfo, $.id)) : (R.str("#") + R.str($.id)))));
      R.child(R.slot($, "nodes")).value = R.dict([
        "id", R.copy($.id),
        "name", R.str($.name),
        "coord", R.copy($.coord),
        "current", R.eq($.id, $.pls, true),
        "danger", R.copy($.is_danger),
        "warn", R.copy($.is_warn),
        "canMove", (R.bool(!R.eq($.id, $.pls, true)) && R.bool((R.bool((R.bool($.is_hidden_group) || R.bool(!R.bool($.is_danger)))) || R.bool($.hack))))
      ]);
    }
    return R.dict(["isHiddenGroup", R.copy($.is_hidden_group), "dangerSet", R.copy(c.f.array_values($.danger_set)), "warnSet", R.copy(c.f.array_values($.warn_set)), "nodes", R.copy($.nodes)]);
    return null;
  });
  c.declare("mobile_build_live_state", function rule_mobile_build_live_state(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["vars"]);
    $.src = R.copy((R.bool((R.bool((R.bool((R.lookup($.vars, "sdata") != null)) && R.bool(c.f.is_array(R.at($.vars, "sdata"))))) && R.bool((R.lookup(R.lookup($.vars, "sdata", true), "hp") != null)))) ? R.at($.vars, "sdata") : $.vars));
    $.hp = R.copy((R.bool((R.lookup($.src, "hp") != null)) ? R.int(R.at($.src, "hp")) : (R.bool((R.lookup($.vars, "hp") != null)) ? R.int(R.at($.vars, "hp")) : 0)));
    $.mhp = R.copy((R.bool((R.lookup($.src, "mhp") != null)) ? R.int(R.at($.src, "mhp")) : (R.bool((R.lookup($.vars, "mhp") != null)) ? R.int(R.at($.vars, "mhp")) : 1)));
    $.sp = R.copy((R.bool((R.lookup($.src, "sp") != null)) ? R.int(R.at($.src, "sp")) : (R.bool((R.lookup($.vars, "sp") != null)) ? R.int(R.at($.vars, "sp")) : 0)));
    $.msp = R.copy((R.bool((R.lookup($.src, "msp") != null)) ? R.int(R.at($.src, "msp")) : (R.bool((R.lookup($.vars, "msp") != null)) ? R.int(R.at($.vars, "msp")) : 1)));
    $.rage = R.copy((R.bool((R.lookup($.src, "rage") != null)) ? R.int(R.at($.src, "rage")) : (R.bool((R.lookup($.vars, "rage") != null)) ? R.int(R.at($.vars, "rage")) : 0)));
    $.ss = R.copy((R.bool((R.lookup($.src, "ss") != null)) ? R.int(R.at($.src, "ss")) : (R.bool((R.lookup($.vars, "ss") != null)) ? R.int(R.at($.vars, "ss")) : 0)));
    $.mss = R.copy((R.bool((R.lookup($.src, "mss") != null)) ? R.int(R.at($.src, "mss")) : (R.bool((R.lookup($.vars, "mss") != null)) ? R.int(R.at($.vars, "mss")) : 0)));
    $.inf = R.copy((R.bool((R.lookup($.src, "inf") != null)) ? R.str(R.at($.src, "inf")) : (R.bool((R.lookup($.vars, "inf") != null)) ? R.str(R.at($.vars, "inf")) : "")));
    $.club = R.copy((R.bool((R.lookup($.src, "club") != null)) ? R.int(R.at($.src, "club")) : (R.bool((R.lookup($.vars, "club") != null)) ? R.int(R.at($.vars, "club")) : 0)));
    $.pls = R.copy((R.bool((R.lookup($.src, "pls") != null)) ? R.int(R.at($.src, "pls")) : (R.bool((R.lookup($.vars, "pls") != null)) ? R.int(R.at($.vars, "pls")) : 0)));
    $.pgroup = R.copy((R.bool((R.lookup($.src, "pgroup") != null)) ? R.int(R.at($.src, "pgroup")) : (R.bool((R.lookup($.vars, "pgroup") != null)) ? R.int(R.at($.vars, "pgroup")) : 0)));
    $.skillpoint = R.copy((R.bool((R.lookup($.src, "skillpoint") != null)) ? R.int(R.at($.src, "skillpoint")) : (R.bool((R.lookup($.vars, "skillpoint") != null)) ? R.int(R.at($.vars, "skillpoint")) : 0)));
    $.mode = R.copy((R.bool((R.lookup($.vars, "mode") != null)) ? R.str(R.at($.vars, "mode")) : ""));
    $.plsinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "plsinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "plsinfo"))))) ? R.at($.vars, "plsinfo") : R.record()));
    $.hplsinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "hplsinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "hplsinfo"))))) ? R.at($.vars, "hplsinfo") : R.record()));
    $.wthinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "wthinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "wthinfo"))))) ? R.at($.vars, "wthinfo") : R.record()));
    $.infinfo = R.copy((R.bool((R.bool((R.lookup($.vars, "infinfo") != null)) && R.bool(c.f.is_array(R.at($.vars, "infinfo"))))) ? R.at($.vars, "infinfo") : R.record()));
    $.weather = R.copy((R.bool((R.lookup($.vars, "weather") != null)) ? R.int(R.at($.vars, "weather")) : 0));
    $.pls_name = R.copy((R.bool((R.bool(!R.bool((R.lookup($.plsinfo, $.pls) != null))) && R.bool((R.lookup(R.lookup($.hplsinfo, $.pgroup, true), $.pls) != null)))) ? R.str(R.at(R.at($.hplsinfo, $.pgroup), $.pls)) : (R.bool((R.lookup($.plsinfo, $.pls) != null)) ? R.str(R.at($.plsinfo, $.pls)) : "")));
    $.weather_name = R.copy((R.bool((R.lookup($.wthinfo, $.weather) != null)) ? R.str(R.at($.wthinfo, $.weather)) : ""));
    $.wounds = R.record();
    $.wound_labels = R.dict(["h", "⟪024792⟫", "b", "⟪024793⟫", "a", "⟪024794⟫", "f", "⟪024795⟫"]);
    const _loop2Source = $.wound_labels;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.wk = _loop2Key;
      $.wlabel = R.copy(_loop2Source[_loop2Key]);
      if (R.bool(!R.eq(c.f.strpos($.inf, $.wk), false, true))) {
        R.child(R.slot($, "wounds")).value = R.dict(["key", R.copy($.wk), "label", R.copy($.wlabel)]);
      }
    }
    $.ailments = R.record();
    const _loop3Source = R.list(["p", "u", "i", "e", "w"]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.ak = R.copy(_loop3Source[_loop3Key]);
      if (R.bool(!R.eq(c.f.strpos($.inf, $.ak), false, true))) {
        R.child(R.slot($, "ailments")).value = R.dict(["key", R.copy($.ak), "label", R.copy((R.bool((R.lookup($.infinfo, $.ak) != null)) ? c.f.strip_tags(R.str(R.at($.infinfo, $.ak))) : $.ak))]);
      }
    }
    $.map_info = R.copy(c.f.mobile_build_map_nodes($.vars));
    $.payload = R.dict([
      "hp", R.copy($.hp),
      "mhp", R.copy(c.f.max(1, $.mhp)),
      "hpPct", R.copy((R.bool((R.cmp($.mhp, 0) > 0)) ? c.f.max(0, c.f.min(100, R.int(c.f.round((R.num(R.arithmetic($.hp, "/", $.mhp)) * R.num(100)))))) : 0)),
      "sp", R.copy($.sp),
      "msp", R.copy(c.f.max(1, $.msp)),
      "spPct", R.copy((R.bool((R.cmp($.msp, 0) > 0)) ? c.f.max(0, c.f.min(100, R.int(c.f.round((R.num(R.arithmetic($.sp, "/", $.msp)) * R.num(100)))))) : 0)),
      "rage", R.copy($.rage),
      "ragePct", R.copy(c.f.max(0, c.f.min(100, $.rage))),
      "ss", R.copy($.ss),
      "mss", R.copy($.mss),
      "ssPct", R.copy((R.bool((R.cmp($.mss, 0) > 0)) ? c.f.max(0, c.f.min(100, R.int(c.f.round((R.num(R.arithmetic($.ss, "/", $.mss)) * R.num(100)))))) : 0)),
      "club", R.copy($.club),
      "skillpoint", R.copy($.skillpoint),
      "mode", R.copy($.mode),
      "locationId", R.copy($.pls),
      "locationName", R.copy($.pls_name),
      "pgroup", R.copy($.pgroup),
      "weatherName", R.copy($.weather_name),
      "isHiddenGroup", R.copy(R.at($.map_info, "isHiddenGroup")),
      "inDanger", R.copy(c.f.in_array($.pls, R.at($.map_info, "dangerSet"))),
      "inWarn", R.copy(c.f.in_array($.pls, R.at($.map_info, "warnSet"))),
      "hack", !R.bool(!R.bool(R.lookup($.vars, "hack"))),
      "wounds", R.copy($.wounds),
      "ailments", R.copy($.ailments),
      "canBandage", (R.bool(R.eq($.mode, "command", true)) && R.bool((R.cmp($.hp, 0) > 0))),
      "canCureAilment", (R.bool((R.bool(R.eq($.mode, "command", true)) && R.bool((R.cmp($.hp, 0) > 0)))) && R.bool(R.eq($.club, 16, true))),
      "mapNodes", R.copy(R.at($.map_info, "nodes"))
    ]);
    return c.f.json_encode($.payload, R.arithmetic(R.arithmetic(c.constant("JSON_UNESCAPED_UNICODE"), "|", c.constant("JSON_HEX_TAG")), "|", c.constant("JSON_HEX_AMP")));
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
