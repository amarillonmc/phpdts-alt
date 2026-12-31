import {event} from "../../../engine/events.mjs"
// BUFFALO · include/game/itembag.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("decode_item", function rule_decode_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["i"]);
    if (R.bool(!R.bool($.i))) {
      $.i_list = R.record();
    } else {
      $.i_list = R.copy(c.f.json_decode($.i, true));
    }
    return $.i_list;
    return null;
  });
  c.declare("count_item", function rule_count_item(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      $.itmnum = R.copy(c.f.sizeof(c.f.array_keys($.item_list)));
      return null;
    } finally { R.release($); }
  });
  c.declare("item_weight", function rule_item_weight(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      R.alias(R.slot($, "weight"), R.slot(c.globals, "weight"));
      R.alias(R.slot($, "wep"), R.slot(c.globals, "wep"));
      R.alias(R.slot($, "arb"), R.slot(c.globals, "arb"));
      R.alias(R.slot($, "arh"), R.slot(c.globals, "arh"));
      R.alias(R.slot($, "ara"), R.slot(c.globals, "ara"));
      R.alias(R.slot($, "arf"), R.slot(c.globals, "arf"));
      R.alias(R.slot($, "art"), R.slot(c.globals, "art"));
      R.alias(R.slot($, "itmwtinfo"), R.slot(c.globals, "itmwtinfo"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      $.weight = 0;
      const _loop1Source = c.f.array_keys($.item_list);
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.iid = R.copy(_loop1Source[_loop1Key]);
        $.itm = R.copy(R.at(R.at($.item_list, $.iid), "itm"));
        $.itms = R.copy(R.at(R.at($.item_list, $.iid), "itms"));
        R.modify(R.slot($, "weight"), "+", (R.num(R.at($.itmwtinfo, $.itm)) * R.num($.itms)));
      }
      const _loop2Source = c.f.array_keys(R.dict([$.wep, R.copy($.wep), $.arb, R.copy($.arb), $.arh, R.copy($.arh), $.ara, R.copy($.ara), $.arf, R.copy($.arf), $.art, R.copy($.art)]));
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.ar = R.copy(_loop2Source[_loop2Key]);
        R.modify(R.slot($, "weight"), "+", R.at($.itmwtinfo, $.ar));
      }
      return $.weight;
      return null;
    } finally { R.release($); }
  });
  c.declare("count_getitem", function rule_count_getitem(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "getitem"), R.slot(c.globals, "getitem"));
      $.item_list = R.copy(c.f.decode_item($.getitem));
      $.getitmnum = R.copy(c.f.sizeof(c.f.array_keys($.item_list)));
      return $.getitmnum;
      return null;
    } finally { R.release($); }
  });
  c.declare("getitem_weight", function rule_getitem_weight(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["git","gitnum"]);
    try {
      R.alias(R.slot($, "weight"), R.slot(c.globals, "weight"));
      R.alias(R.slot($, "weightlimit"), R.slot(c.globals, "weightlimit"));
      R.alias(R.slot($, "itmwtinfo"), R.slot(c.globals, "itmwtinfo"));
      $.rest_wt = (R.num($.weightlimit) - R.num($.weight));
      $.true_gitnum = R.copy(c.f.floor(R.arithmetic($.rest_wt, "/", (R.num(R.at($.itmwtinfo, $.git)) * R.num($.gitnum)))));
      $.over_wt_num = R.copy((R.bool((R.cmp($.gitnum, $.true_gitnum) <= 0)) ? 0 : (R.num($.gitnum) - R.num($.true_gitnum))));
      return $.over_wt_num;
      return null;
    } finally { R.release($); }
  });
  c.declare("item_arr", function rule_item_arr(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      return $.item_list;
      return null;
    } finally { R.release($); }
  });
  c.declare("item_info", function rule_item_info(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      R.alias(R.slot($, "iteminfo"), R.slot(c.globals, "iteminfo"));
      R.alias(R.slot($, "itemspkinfo"), R.slot(c.globals, "itemspkinfo"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      R.modify(R.slot($, "log"), ".", "⟪022605⟫<br><br>");
      const _loop3Source = $.item_list;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.item = R.copy(_loop3Source[_loop3Key]);
        R.modify(R.slot($, "log"), ".", ("<span class='yellow'>" + R.str(R.at($.item, "itm")) + "</span>/" + R.str(R.at($.item, "itme")) + "/" + R.str(R.at($.item, "itms")) + "/" + R.str(c.f.parse_skinfo_desc($.item.itmsk,$.item.itmk)) + "<br>"));
      }
      R.modify(R.slot($,"log"),".","<br>"+event("bagUsed",{used:'<span class="lime">'+R.str($.itmnum)+'</span>',limit:'<span class="lime">'+R.str($.itmnumlimit)+'</span>'})+"<br>");
      $.mode = "command";
      return null;
    } finally { R.release($); }
  });
  c.declare("item_encase", function rule_item_encase(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["ilist"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "getitem"), R.slot(c.globals, "getitem"));
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      const _loop4Source = $.ilist;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.i = R.copy(_loop4Source[_loop4Key]);
        R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
        R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.i)))));
        $.git_list = R.copy(c.f.decode_item($.getitem));
        R.alias(R.slot($, "itm"), R.slot($, R.str((R.str("itm") + R.str($.i)))));
        R.alias(R.slot($, "itmk"), R.slot($, R.str((R.str("itmk") + R.str($.i)))));
        R.alias(R.slot($, "itme"), R.slot($, R.str((R.str("itme") + R.str($.i)))));
        R.alias(R.slot($, "itms"), R.slot($, R.str((R.str("itms") + R.str($.i)))));
        R.alias(R.slot($, "itmsk"), R.slot($, R.str((R.str("itmsk") + R.str($.i)))));
        R.alias(R.slot($, "itmpara"), R.slot($, R.str((R.str("itmpara") + R.str($.i)))));
        if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.itmsk, "V"), false, true)) || R.bool(!R.eq(c.f.strpos($.itmsk, "v"), false, true)))) || R.bool(c.f.fcg_phantom($.itmpara))))) {
          R.modify(R.slot($, "log"), ".", "⟪022607⟫<br>");
        } else if (R.bool((R.cmp(c.f.round(R.add(R.add(c.f.sizeof($.git_list), 1), $.itmnum)), $.itmnumlimit) > 0))) {
          R.modify(R.slot($, "log"), ".", "⟪022608⟫<br>");
        } else {
          c.f.item_find($.itm, $.itmk, $.itme, $.itms, $.itmsk, $.itmpara);
          $.itm = R.copy(($.itmk = R.copy(($.itmsk = R.copy(($.itmpara = ""))))));
          $.itme = R.copy(($.itms = 0));
        }
      }
      c.f.item_get();
      return null;
    } finally { R.release($); }
  });
  c.declare("item_find", function rule_item_find(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["itm","itmk","itme","itms","itmsk","itmpara"]);
    try {
      R.alias(R.slot($, "getitem"), R.slot(c.globals, "getitem"));
      $.git_list = R.copy(c.f.decode_item($.getitem));
      $.gitarr = R.dict(["itm", R.copy($.itm), "itmk", R.copy($.itmk), "itme", R.copy($.itme), "itms", R.copy($.itms), "itmsk", R.copy($.itmsk), "itmpara", R.copy($.itmpara)]);
      c.f.array_push(R.slot($, "git_list"), $.gitarr);
      $.getitem = R.copy(c.f.json_encode_comp($.git_list));
      return null;
    } finally { R.release($); }
  });
  c.declare("item_get", function rule_item_get(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itmstkinfo"), R.slot(c.globals, "itmstkinfo"));
      R.alias(R.slot($, "itmwtinfo"), R.slot(c.globals, "itmwtinfo"));
      R.alias(R.slot($, "getitem"), R.slot(c.globals, "getitem"));
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      R.alias(R.slot($, "weight"), R.slot(c.globals, "weight"));
      R.alias(R.slot($, "weightlimit"), R.slot(c.globals, "weightlimit"));
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      $.git_list = R.copy(c.f.decode_item($.getitem));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      const _loop5Source = c.f.array_keys($.git_list);
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.gid = R.copy(_loop5Source[_loop5Key]);
        $.git = R.copy(R.at(R.at($.git_list, $.gid), "itm"));
        $.gitk = R.copy(R.at(R.at($.git_list, $.gid), "itmk"));
        $.gite = R.copy(R.at(R.at($.git_list, $.gid), "itme"));
        $.gits = R.copy(R.at(R.at($.git_list, $.gid), "itms"));
        $.gitsk = R.copy(R.at(R.at($.git_list, $.gid), "itmsk"));
        $.gitpara = R.copy(R.at(R.at($.git_list, $.gid), "itmpara"));
        if (R.bool((R.bool((R.bool(!R.bool($.gits)) || R.bool(!R.bool($.gitk)))) || R.bool(!R.bool($.git))))) {
          R.modify(R.slot($, "log"), ".", "⟪022609⟫<br>");
        } else {
          $.over = false;
          $.full_stk = false;
          _loop6: for (($.i = 0); R.bool(((R.cmp($.i, c.f.sizeof(c.f.array_keys($.item_list))) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
            c.tick();
            if (R.bool((R.bool((R.bool((R.bool((R.bool((R.bool((R.bool(R.eq($.git, R.at(R.at($.item_list, $.i), "itm"))) && R.bool(R.eq($.gitk, R.at(R.at($.item_list, $.i), "itmk"))))) && R.bool(c.f.in_array($.gitk, c.f.array_keys($.itmstkinfo))))) && R.bool((R.cmp(R.at(R.at($.item_list, $.i), "itms"), R.at($.itmstkinfo, $.gitk)) < 0)))) && R.bool(!R.bool($.over)))) && R.bool(!R.bool(c.f.club25_item_marked($.gitpara))))) && R.bool(!R.bool(c.f.club25_item_marked((R.lookup(R.lookup($.item_list, $.i, true), "itmpara", true) ?? ""))))))) {
              if (R.bool((R.cmp(R.add(R.at(R.at($.item_list, $.i), "itms"), $.gits), R.at($.itmstkinfo, $.gitk)) > 0))) {
                $.add_git = (R.num(R.at($.itmstkinfo, $.gitk)) - R.num(R.at(R.at($.item_list, $.i), "itms")));
                R.modify(R.child(R.child(R.slot($, "item_list"), $.i), "itms"), "+", $.add_git);
                R.modify(R.child(R.child(R.slot($, "git_list"), $.gid), "itms"), "-", $.add_git);
                R.modify(R.slot($,"log"),".",event("bagPart",{item:'<span class="yellow">'+R.str($.git)+'</span>'})+"<br>");
              } else {
                R.modify(R.slot($, "weight"), "+", (R.num(R.at($.itmwtinfo, $.git)) * R.num(R.at(R.at($.git_list, $.gid), "itms"))));
                R.modify(R.child(R.child(R.slot($, "item_list"), $.i), "itms"), "+", R.at(R.at($.git_list, $.gid), "itms"));
                R.child(R.child(R.slot($, "git_list"), $.gid), "itms").value = 0;
                R.modify(R.slot($,"log"),".",event("bagMerged",{item:'<span class="yellow">'+R.str($.git)+'</span>'})+"<br>");
                $.full_stk = true;
              }
              $.gits = R.copy(R.at(R.at($.git_list, $.gid), "itms"));
              $.over = true;
            }
          }
          $.overnum = R.copy((R.bool((R.cmp(R.add($.itmnum, 1), $.itmnumlimit) > 0)) ? true : false));
          if (R.bool((R.bool($.overnum) && R.bool(!R.bool($.full_stk))))) {
            R.modify(R.slot($, "log"), ".", "⟪022608⟫<br>");
            return null;
          } else {
            $.weight = R.copy(c.f.item_weight());
            if (R.bool(!R.bool($.full_stk))) {
              R.increment(R.slot($, "itmnum"), 1, true);
              R.modify(R.slot($, "weight"), "+", (R.num(R.at($.itmwtinfo, $.git)) * R.num($.gits)));
              $.gitarr = R.dict(["itm", R.copy($.git), "itmk", R.copy($.gitk), "itme", R.copy($.gite), "itms", R.copy($.gits), "itmsk", R.copy($.gitsk), "itmpara", R.copy($.gitpara)]);
              c.f.array_push(R.slot($, "item_list"), $.gitarr);
              R.modify(R.slot($,"log"),".",event("bagStored",{item:'<span class="yellow">'+R.str($.git)+'</span>'})+"<br>");
            }
            R.remove($.git_list, $.gid);
            $.getitem = R.copy(c.f.json_encode_comp($.git_list));
            $.itembag = R.copy(c.f.json_encode_comp($.item_list));
          }
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("item_out", function rule_item_out(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["iid"]);
    try {
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itmpara0"), R.slot(c.globals, "itmpara0"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      if (R.bool(!R.bool(c.f.in_array($.iid, c.f.array_keys($.item_list))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        return null;
      }
      if (R.bool((R.bool((R.bool(!R.bool(R.at(R.at($.item_list, $.iid), "itm"))) || R.bool(!R.bool(R.at(R.at($.item_list, $.iid), "itms"))))) || R.bool(!R.bool(R.at(R.at($.item_list, $.iid), "itmk")))))) {
        R.modify(R.slot($, "log"), ".", "⟪019237⟫<br>");
        return null;
      }
      $.itm0 = R.copy(R.at(R.at($.item_list, $.iid), "itm"));
      $.itmk0 = R.copy(R.at(R.at($.item_list, $.iid), "itmk"));
      $.itme0 = R.copy(R.at(R.at($.item_list, $.iid), "itme"));
      $.itms0 = R.copy(R.at(R.at($.item_list, $.iid), "itms"));
      $.itmsk0 = R.copy(R.at(R.at($.item_list, $.iid), "itmsk"));
      $.itmpara0 = R.copy(R.at(R.at($.item_list, $.iid), "itmpara"));
      R.remove($.item_list, $.iid);
      $.itmnum = R.copy(c.f.sizeof(c.f.array_keys($.item_list)));
      $.itembag = R.copy(c.f.json_encode_comp($.item_list));
      c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/itemmain.func.php")), $, true, false);
      c.f.itemget();
      return null;
    } finally { R.release($); }
  });
  c.declare("overnumlimit", function rule_overnumlimit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "itembag"), R.slot(c.globals, "itembag"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "itmnum"), R.slot(c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      if (R.bool((R.cmp($.itmnum, $.itmnumlimit) > 0))) {
        $.p = (R.num($.itmnum) - R.num($.itmnumlimit));
        _loop7: for (($.a = 1); R.bool(((R.cmp($.a, $.p) <= 0))); R.increment(R.slot($, "a"), 1, true)) {
          c.tick();
          c.f.array_pop(R.slot($, "item_list"));
          $.itembag = R.copy(c.f.json_encode_comp($.item_list));
        }
        R.modify(R.slot($, "log"), ".", "⟪022613⟫<br>");
        $.itmnum = R.copy($.itmnumlimit);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("drop_itembag", function rule_drop_itembag(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["owner"], [0]);
    try {
      R.alias(R.slot($, "itembag"), R.slot($.owner ?? c.globals, "itembag"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "itmnum"), R.slot($.owner ?? c.globals, "itmnum"));
      R.alias(R.slot($, "itmnumlimit"), R.slot($.owner ?? c.globals, "itmnumlimit"));
      R.alias(R.slot($, "pls"), R.slot($.owner ?? c.globals, "pls"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      $.item_list = R.copy(c.f.decode_item($.itembag));
      const _loop8Source = c.f.array_keys($.item_list);
      _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
        c.tick();
        $.iid = R.copy(_loop8Source[_loop8Key]);
        $.itm = R.copy(R.at(R.at($.item_list, $.iid), "itm"));
        $.itmk = R.copy(R.at(R.at($.item_list, $.iid), "itmk"));
        $.itme = R.copy(R.at(R.at($.item_list, $.iid), "itme"));
        $.itms = R.copy(R.at(R.at($.item_list, $.iid), "itms"));
        $.itmsk = R.copy(R.at(R.at($.item_list, $.iid), "itmsk"));
        $.itmpara = R.copy(R.at(R.at($.item_list, $.iid), "itmpara"));
        const meta = R.isArray($.itmpara) ? c.f.json_encode($.itmpara,c.constant("JSON_UNESCAPED_UNICODE")) : R.str($.itmpara);
        $.db.array_insert(R.str($.tablepre)+"mapitem",R.dict(["itm",$.itm,"itmk",$.itmk,"itme",$.itme,"itms",$.itms,"itmsk",$.itmsk,"itmpara",meta,"pls",$.pls]));
      }
      R.modify(R.slot($, "log"), ".", "⟪022614⟫<br>");
      $.itmnum = R.copy(($.itmnumlimit = 0));
      $.item_list = R.record();
      $.itembag = R.copy(c.f.json_encode_comp($.item_list));
      return null;
    } finally { R.release($); }
  });
  c.declare("replace_itembag", function rule_replace_itembag(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["keep"], [0]);
    try {
      R.alias(R.slot($, "itm0"), R.slot(c.globals, "itm0"));
      R.alias(R.slot($, "itmk0"), R.slot(c.globals, "itmk0"));
      R.alias(R.slot($, "itme0"), R.slot(c.globals, "itme0"));
      R.alias(R.slot($, "itms0"), R.slot(c.globals, "itms0"));
      R.alias(R.slot($, "itmsk0"), R.slot(c.globals, "itmsk0"));
      R.alias(R.slot($, "itmpara0"), R.slot(c.globals, "itmpara0"));
      R.alias(R.slot($, "arb"), R.slot(c.globals, "arb"));
      R.alias(R.slot($, "arbk"), R.slot(c.globals, "arbk"));
      R.alias(R.slot($, "arbe"), R.slot(c.globals, "arbe"));
      R.alias(R.slot($, "arbs"), R.slot(c.globals, "arbs"));
      R.alias(R.slot($, "arbsk"), R.slot(c.globals, "arbsk"));
      R.alias(R.slot($, "arbpara"), R.slot(c.globals, "arbpara"));
      R.alias(R.slot($, "pdata"), R.slot(c.globals, "pdata"));
      R.alias(R.slot($, "itmnumlimit"), R.slot(c.globals, "itmnumlimit"));
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "pls"), R.slot(c.globals, "pls"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      if (R.bool(!R.eq(c.f.strpos($.itmsk0, "^"), false, true))) {
        $.r_flag = false;
        _loop9: for (($.i = 1); R.bool(((R.cmp($.i, 6) <= 0))); R.increment(R.slot($, "i"), 1, true)) {
          c.tick();
          R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
          R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
          if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.arbsk, "^"), false, true)) && R.bool($.arbs))) && R.bool($.arbe)))) {
            $.r_flag = "arb";
          } else if (R.bool((R.bool((R.bool(!R.eq(c.f.strpos($[R.str((R.str("itmsk") + R.str($.i)))], "^"), false, true)) && R.bool($[R.str((R.str("itms") + R.str($.i)))]))) && R.bool($[R.str((R.str("itme") + R.str($.i)))])))) {
            $.r_flag = R.copy($.i);
          }
        }
        if (R.bool((R.bool($.r_flag) && R.bool((R.cmp($.itms0, $.itmnumlimit) > 0))))) {
          if (R.bool(R.eq($.r_flag, "arb"))) {
            $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict([
              "itm", R.copy($.arb),
              "itmk", R.copy($.arbk),
              "itme", R.copy($.arbe),
              "itms", R.copy($.arbs),
              "itmsk", R.copy($.arbsk),
              "itmpara", R.copy((R.bool(c.f.is_array($.arbpara)) ? c.f.json_encode($.arbpara, c.constant("JSON_UNESCAPED_UNICODE")) : $.arbpara)),
              "pls", R.copy($.pls)
            ]));
            $.arb = R.copy($.itm0);
            $.arbk = R.copy($.itmk0);
            $.arbe = R.copy($.itme0);
            $.arbs = R.copy($.itms0);
            $.arbsk = R.copy($.itmsk0);
            $.arbpara = R.copy($.itmpara0);
            $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
            $.itme0 = R.copy(($.itms0 = 0));
            c.f.club25_item_trip(R.slot($, "pdata"), "arb");
          } else {
            $.i = R.copy($.r_flag);
            R.alias(R.slot($, R.str((R.str("itm") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itm") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itmk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmk") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itme") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itme") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itms") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itms") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itmsk") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmsk") + R.str($.i)))));
            R.alias(R.slot($, R.str((R.str("itmpara") + R.str($.i)))), R.slot(c.globals, R.str((R.str("itmpara") + R.str($.i)))));
            $.oldpara = R.copy($[R.str((R.str("itmpara") + R.str($.i)))]);
            $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict([
              "itm", R.copy($[R.str((R.str("itm") + R.str($.i)))]),
              "itmk", R.copy($[R.str((R.str("itmk") + R.str($.i)))]),
              "itme", R.copy($[R.str((R.str("itme") + R.str($.i)))]),
              "itms", R.copy($[R.str((R.str("itms") + R.str($.i)))]),
              "itmsk", R.copy($[R.str((R.str("itmsk") + R.str($.i)))]),
              "itmpara", R.copy((R.bool(c.f.is_array($.oldpara)) ? c.f.json_encode($.oldpara, c.constant("JSON_UNESCAPED_UNICODE")) : $.oldpara)),
              "pls", R.copy($.pls)
            ]));
            $[R.str((R.str("itm") + R.str($.i)))] = R.copy($.itm0);
            $[R.str((R.str("itmk") + R.str($.i)))] = R.copy($.itmk0);
            $[R.str((R.str("itme") + R.str($.i)))] = R.copy($.itme0);
            $[R.str((R.str("itms") + R.str($.i)))] = R.copy($.itms0);
            $[R.str((R.str("itmsk") + R.str($.i)))] = R.copy($.itmsk0);
            $[R.str((R.str("itmpara") + R.str($.i)))] = R.copy($.itmpara0);
            $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
            $.itme0 = R.copy(($.itms0 = 0));
            c.f.club25_item_trip(R.slot($, "pdata"), $.i);
          }
          R.modify(R.slot($, "log"), ".", "⟪022615⟫<br>");
        } else if (R.bool($.r_flag)) {
          $.db.array_insert((R.str($.tablepre) + R.str("mapitem")), R.dict([
            "itm", R.copy($.itm0),
            "itmk", R.copy($.itmk0),
            "itme", R.copy($.itme0),
            "itms", R.copy($.itms0),
            "itmsk", R.copy($.itmsk0),
            "itmpara", R.copy((R.bool(c.f.is_array($.itmpara0)) ? c.f.json_encode($.itmpara0, c.constant("JSON_UNESCAPED_UNICODE")) : $.itmpara0)),
            "pls", R.copy($.pls)
          ]));
          $.itm0 = R.copy(($.itmk0 = R.copy(($.itmsk0 = R.copy(($.itmpara0 = ""))))));
          $.itme0 = R.copy(($.itms0 = 0));
          R.modify(R.slot($, "log"), ".", "⟪022616⟫<br>");
        } else {
          $.keep = true;
        }
        $.mode = "command";
      }
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/game/club25.func.php")), $, true, false);
  return 1;
}
