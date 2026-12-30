// BUFFALO · gamedata/ruleset/RAIDCAGEDBIRD/cache/addnpc_1.php · f9b507c
import * as R from "../../../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  $.anpcinfo = c.table("RAIDCAGEDBIRD/addnpc_1","anpcinfo");
  $.raid_container_subs = c.table("RAIDCAGEDBIRD/addnpc_1","raid_container_subs");
  R.child(R.slot($, "anpcinfo"), 93).value = R.dict([
    "mode", 1,
    "num", 48,
    "pass", "bra",
    "club", 0,
    "bid", 0,
    "inf", "",
    "rage", 0,
    "pose", 0,
    "tactic", 2,
    "killnum", 0,
    "teamID", "RAID_CONTAINER",
    "teamPass", "RAID_CONTAINER",
    "gd", "n",
    "pls", 99,
    "mhp", 600,
    "msp", 1,
    "att", 1,
    "def", 35,
    "lvl", 8,
    "skill", 1,
    "money", 0,
    "clbpara", R.dict(["raid", R.dict(["role", "container", "immune_to_wipe", true])]),
    "wep", "⟦i02619⟧",
    "wepk", "WP",
    "wepe", 1,
    "weps", 9999,
    "wepsk", "",
    "sub", R.record()
  ]);
  $.raid_container_cfg = R.copy((R.bool(c.f.function_exists("raid_get_config")) ? c.f.raid_get_config("containers") : R.record()));
  R.child(R.child(R.slot($, "anpcinfo"), 93), "num").value = R.copy(c.f.max(0, c.f.intval((R.bool((R.lookup($.raid_container_cfg, "count") != null)) ? R.at($.raid_container_cfg, "count") : 48))));
  R.remove($, "raid_container_cfg");
  _loop1: for (($.raid_container_sub_id = 0); R.bool(((R.cmp($.raid_container_sub_id, 25) < 0))); R.increment(R.slot($, "raid_container_sub_id"), 1, true)) {
    c.tick();
    R.child(R.child(R.child(R.slot($, "anpcinfo"), 93), "sub"), $.raid_container_sub_id).value = R.copy(R.at($.raid_container_subs, R.arithmetic($.raid_container_sub_id, "%", 4)));
  }
  R.remove($, "raid_container_subs");
  R.remove($, "raid_container_sub_id");
  R.child(R.slot($, "anpcinfo"), 94).value = R.dict([
    "mode", 1,
    "num", 1,
    "pass", "bra",
    "club", 0,
    "bid", 0,
    "inf", "",
    "rage", 99,
    "pose", 7,
    "tactic", 3,
    "killnum", 0,
    "teamID", "RAID_BOSS",
    "teamPass", "RAID_BOSS",
    "gd", "f",
    "pls", 99,
    "mhp", 9999999,
    "msp", 9999999,
    "att", 9999999,
    "def", 9999999,
    "lvl", 255,
    "skill", 9999,
    "wp", 9999,
    "wk", 9999,
    "wg", 9999,
    "wc", 9999,
    "wd", 9999,
    "wf", 9999,
    "money", 0,
    "clubskill", R.list(["raid_cagedbird"]),
    "clbpara", R.dict(["raid", R.dict(["role", "boss", "immune_to_wipe", true, "charging", 0])]),
    "wep", "⟦i02620⟧",
    "wepk", "WF",
    "wepe", 9999999,
    "weps", 9999,
    "wepsk", "Nnry",
    "arb", "⟦i02621⟧",
    "arbk", "DB",
    "arbe", 9999999,
    "arbs", 9999,
    "arh", "⟦i02621⟧",
    "arhk", "DH",
    "arhe", 9999999,
    "arhs", 9999,
    "arf", "⟦i02621⟧",
    "arfk", "DF",
    "arfe", 9999999,
    "arfs", 9999,
    "ara", "⟦i02621⟧",
    "arak", "DA",
    "arae", 9999999,
    "aras", 9999,
    "art", "⟦i02621⟧",
    "artk", "A",
    "arte", 9999999,
    "arts", 9999,
    "sub", R.dict([0, R.dict(["name", "⟦n00200⟧", "icon", 201, "description", "⟪010650⟫"]), 1, R.dict(["name", "⟦n00200⟧", "icon", 203, "description", "⟪010651⟫"])])
  ]);
  return 1;
}
