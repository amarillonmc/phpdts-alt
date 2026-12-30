// BUFFALO · gamedata/cache/tooltip_1.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.posetips = c.table("BUFFALO/tooltip_1","posetips");
  $.tactips = c.table("BUFFALO/tooltip_1","tactips");
  $.tps_names = c.table("BUFFALO/tooltip_1","tps_names");
  $.tps_name = c.table("BUFFALO/tooltip_1","tps_name");
  c.invoke(function rule_closure_gamedata_cache_tooltip_1_php_118(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tps_name"], [0]);
    try {
      if (R.bool((R.bool((R.lookup(c.globals, "cskills") != null)) && R.bool(!R.bool(R.at(c.globals, "cskills")))))) {
        return null;
      }
      c.include((R.bool(c.f.function_exists("config")) ? c.f.config("setitems", 1) : (R.str("/gamedata/cache") + R.str("/setitems_1.php"))), $, false, false);
      $.tips = c.table("BUFFALO/tooltip_1","tips");
      $.kinds = c.table("BUFFALO/tooltip_1","kinds");
      const _loop1Source = $.set_items;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.slot = _loop1Key;
        $.parts = R.copy(_loop1Source[_loop1Key]);
        const _loop2Source = $.parts;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.item = _loop2Key;
          $.sid = R.copy(_loop2Source[_loop2Key]);
          if (R.bool(!R.bool((R.lookup($.tips, $.sid) != null)))) {
            continue _loop2;
          }
          $.info = R.copy(R.at($.set_items_info, $.sid));
          $.total = R.copy(R.at(R.at($.info, "active"), 1));
          $.label = R.copy((R.bool(R.eq($.total, 1)) ? "⟪006052⟫" : (R.str((R.str((R.str((R.str("⟪006053⟫") + R.str(R.at($.info, "name")))) + R.str(" "))) + R.str($.total))) + R.str("⟪000335⟫"))));
          R.child(R.child(R.slot($, "tps_name"), $.item), "class").value = R.copy(R.at(R.at($.tips, $.sid), 0));
          R.child(R.child(R.slot($, "tps_name"), $.item), "title").value = (R.str((R.str((R.str("【") + R.str($.label))) + R.str("】\r"))) + R.str(R.at(R.at($.tips, $.sid), 1)));
          R.child(R.child(R.child(R.slot($, "tps_name"), $.item), "set_kinds")).value = R.copy(R.at($.kinds, $.slot));
        }
      }
      return null;
    } finally { R.release($); }
  }, [R.slot($, "tps_name")]);
  $.tps_name_lore = c.table("BUFFALO/tooltip_1","tps_name_lore");
  $.tps_ik = c.table("BUFFALO/tooltip_1","tps_ik");
  $.tps_isk = c.table("BUFFALO/tooltip_1","tps_isk");
  R.child(R.slot($, "tps_name"), "⟦i02061⟧").value = R.dict(["class", "purple", "title", "⟪006194⟫\r⟪006195⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02204⟧").value = R.dict(["class", "minirainbow", "title", "⟪006196⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02062⟧").value = R.dict(["class", "purple", "title", "⟪006197⟫\r⟪006198⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02631⟧").value = R.dict(["class", "purple", "title", "⟪006199⟫\r⟪025945⟫"]);
  R.child(R.slot($, "tps_ik"), "WFq").value = R.dict(["class", "purple", "title", "⟪006202⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02022⟧").value = R.dict(["class", "tmagenta", "title", "⟪006203⟫\r⟪025946⟫\r⟪025947⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02023⟧").value = R.dict(["class", "tmagenta", "title", "⟪006217⟫\r⟪025948⟫\r⟪025949⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02024⟧").value = R.dict(["class", "tmagenta", "title", "⟪006235⟫\r⟪025950⟫\r⟪025951⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02025⟧").value = R.dict(["class", "tmagenta", "title", "⟪006244⟫\r⟪025952⟫\r⟪025953⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02026⟧").value = R.dict(["class", "tmagenta", "title", "⟪022329⟫\r⟪025975⟫\r⟪025976⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02027⟧").value = R.dict(["class", "tmagenta", "title", "⟪006269⟫\r⟪025977⟫\r⟪025978⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02028⟧").value = R.dict(["class", "spitem2", "title", "⟪006279⟫\r⟪006280⟫\r⟪025954⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02029⟧").value = R.dict(["class", "spitem2", "title", "⟪006288⟫\r⟪006289⟫\r⟪025955⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i01543⟧").value = R.dict(["class", "spitem2", "title", "⟪006293⟫\r⟪025956⟫\r⟪025957⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02022⟧").value = R.dict(["title", "⟪006303⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02023⟧").value = R.dict(["title", "⟪006304⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02024⟧").value = R.dict(["title", "⟪006305⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02025⟧").value = R.dict(["title", "⟪006306⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02026⟧").value = R.dict(["title", "⟪006307⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02027⟧").value = R.dict(["title", "⟪006308⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02028⟧").value = R.dict(["title", "⟪006309⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02029⟧").value = R.dict(["title", "⟪006310⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i01543⟧").value = R.dict(["title", "⟪025958⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02645⟧").value = R.dict(["class", "clan", "title", "⟪006313⟫\r⟪006314⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02963⟧").value = R.dict(["class", "yellow", "title", "⟪006315⟫\r⟪025959⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02964⟧").value = R.dict(["class", "clan", "title", "⟪006319⟫\r⟪025960⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02965⟧").value = R.dict(["class", "lime", "title", "⟪006322⟫\r⟪025961⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02722⟧").value = R.dict(["class", "spitem2", "title", "⟪006325⟫\r⟪006326⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02644⟧").value = R.dict(["class", "spitem2", "title", "⟪006327⟫\r⟪006328⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02667⟧").value = R.dict(["class", "lime", "title", "⟪006329⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02643⟧").value = R.dict(["class", "spitem2", "title", "⟪006330⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02722⟧").value = R.dict(["title", "⟪006331⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02645⟧").value = R.dict(["title", "⟪006332⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02001⟧").value = R.dict(["class", "clan", "title", "⟪006333⟫\r⟪025962⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02002⟧").value = R.dict(["class", "clan", "title", "⟪006336⟫\r⟪025963⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02003⟧").value = R.dict(["class", "clan", "title", "⟪006338⟫\r⟪006339⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02004⟧").value = R.dict(["class", "clan", "title", "⟪006340⟫\r⟪006341⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02005⟧").value = R.dict(["class", "clan", "title", "⟪006342⟫\r⟪006343⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02006⟧").value = R.dict(["class", "clan", "title", "⟪006344⟫\r⟪006345⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02007⟧").value = R.dict(["class", "clan", "title", "⟪006346⟫\r⟪006347⟫"]);
  R.child(R.slot($, "tps_name"), "⟪006348⟫").value = R.dict(["class", "yellow", "title", "⟪006349⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02001⟧").value = R.dict(["title", "⟪006350⟫"]);
  R.child(R.slot($, "tps_name_lore"), "⟦i02007⟧").value = R.dict(["title", "⟪006351⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02077⟧").value = R.dict(["class", "clan", "title", "⟪006352⟫\r⟪006353⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02078⟧").value = R.dict(["class", "clan", "title", "⟪006354⟫\r⟪006355⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i00797⟧").value = R.dict(["class", "lime", "title", "⟪006356⟫\r⟪006357⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02079⟧").value = R.dict(["class", "lime", "title", "⟪006358⟫\r⟪006359⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02087⟧").value = R.dict(["class", "lime", "title", "⟪006360⟫\r⟪006361⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i00437⟧").value = R.dict(["class", "lime", "title", "⟪006362⟫\r⟪006363⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02088⟧").value = R.dict(["class", "clan", "title", "⟪006364⟫\r⟪006365⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02638⟧").value = R.dict(["class", "clan", "title", "⟪006366⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02089⟧").value = R.dict(["class", "clan", "title", "⟪006367⟫\r⟪006368⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02095⟧").value = R.dict(["class", "yellow", "title", "⟪006369⟫\r⟪025964⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i01329⟧").value = R.dict(["class", "yellow", "title", "⟪006371⟫\r⟪006372⟫"]);
  R.child(R.slot($, "tps_name"), "⟦i02254⟧").value = R.dict(["class", "spitem2", "title", "⟪006373⟫\r⟪006374⟫"]);
  return 1;
}
