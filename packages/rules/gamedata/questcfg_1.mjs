// BUFFALO · gamedata/questcfg_1.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.questcfg_global = c.table("BUFFALO/base/questcfg_1","questcfg_global");
  $.questcfg = c.table("BUFFALO/base/questcfg_1","questcfg");
  if (R.bool((R.bool(c.f.function_exists("ending_routes_enabled")) && R.bool(c.f.ending_routes_enabled())))) {
    R.child(R.slot($, "questcfg"), "QD1").value = R.dict(["public_sendo", 1, "title", "⟪006581⟫", "desc", "⟪006582⟫", "gentle", "⟪006583⟫", "rough", "⟪006584⟫"]);
    R.child(R.slot($, "questcfg"), "QD2").value = R.dict(["public_sendo", 1, "title", "⟪006585⟫", "desc", "⟪006586⟫", "gentle", "⟪006587⟫", "rough", "⟪006588⟫"]);
    R.child(R.slot($, "questcfg"), "QD3").value = R.dict(["public_sendo", 1, "title", "⟪006589⟫", "desc", "⟪006590⟫", "gentle", "⟪006591⟫", "rough", "⟪006592⟫"]);
    R.child(R.slot($, "questcfg"), "QD4").value = R.dict(["public_sendo", 1, "title", "⟪006593⟫", "desc", "⟪006594⟫", "gentle", "⟪006595⟫", "rough", "⟪006596⟫"]);
    R.child(R.slot($, "questcfg"), "QD5").value = R.dict(["public_sendo", 1, "title", "⟪006597⟫", "desc", "⟪006598⟫", "gentle", "⟪006599⟫", "rough", "⟪006600⟫"]);
    R.child(R.slot($, "questcfg"), "QD6").value = R.dict(["public_sendo", 1, "title", "⟪006601⟫", "desc", "⟪006602⟫", "gentle", "⟪006603⟫", "rough", "⟪006604⟫"]);
    R.child(R.slot($, "questcfg"), "QD7").value = R.dict(["public_sendo", 1, "title", "⟪006605⟫", "desc", "⟪006606⟫", "gentle", "⟪006607⟫", "rough", "⟪006608⟫"]);
  }
  return 1;
}
