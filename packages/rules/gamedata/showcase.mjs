// BUFFALO · gamedata/showcase.php · f9b507c
import * as R from "../../engine/values.mjs"

export default function run(c, $) {
  c.declare("showcase_catalog", function rule_showcase_catalog(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    $.items = R.record();
    const _loop1Source = R.dict([
      "rook", R.list(["⟪002259⟫", "⟦n00213⟧", "⟪011127⟫", "⟪011128⟫"]),
      "bishop", R.list(["⟪002261⟫", "⟦n00214⟧", "⟪011129⟫", "⟪011130⟫"]),
      "knight", R.list(["⟪002263⟫", "⟦n00215⟧", "⟪011131⟫", "⟪011132⟫"]),
      "pawn", R.list(["⟪002265⟫", "⟦n00216⟧", "⟪011133⟫", "⟪011134⟫"]),
      "king", R.list(["⟪002267⟫", "⟦n00217⟧", "⟪011135⟫", "⟪011136⟫"]),
      "queen", R.list(["⟪002269⟫", "⟦n00218⟧", "⟪011137⟫", "⟪011138⟫"]),
      "cannon", R.list(["⟪002271⟫", "⟦n00219⟧", "⟪011139⟫", "⟪011140⟫"]),
      "guard", R.list(["⟪002273⟫", "⟦n00220⟧", "⟪011141⟫", "⟪011142⟫"])
    ]);
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.id = _loop1Key;
      $.p = R.copy(_loop1Source[_loop1Key]);
      R.child(R.slot($, "items"), $.id).value = R.dict([
        "name", R.at(R.dict(["rook","⟦i03125⟧","bishop","⟦i03126⟧","knight","⟦i03127⟧","pawn","⟦i03128⟧","king","⟦i03129⟧","queen","⟦i03130⟧","cannon","⟦i03131⟧","guard","⟦i03132⟧"]), $.id),
        "kind", "Z",
        "source", (R.str("⟪011143⟫ ") + R.str(R.at($.p, 1))),
        "lore", R.copy(R.at($.p, 2)),
        "max_lore", R.copy(R.at($.p, 3))
      ]);
    }
    const _loop2Source = R.dict([
      "chess", R.list(["⟦i00415⟧", "A", "⟪011144⟫", "⟪011145⟫", "⟪011146⟫"]),
      "antenna", R.list(["⟦i00463⟧", "A", "⟪011147⟫", "⟪011148⟫", "⟪011149⟫"]),
      "paw", R.list(["⟦i00425⟧", "A", "⟪011150⟫", "⟪011151⟫", "⟪011152⟫"]),
      "seal", R.list(["⟦i00427⟧", "A", "⟪011153⟫", "⟪011154⟫", "⟪011155⟫"]),
      "legacy", R.list(["⟦i00433⟧", "A", "⟪011156⟫", "⟪011157⟫", "⟪011158⟫"]),
      "glass", R.list(["⟦i00456⟧", "A", "DIAMOND、OMICRON", "⟪011159⟫", "⟪011160⟫"]),
      "charm", R.list(["⟦i00443⟧", "AD", "⟦n00087⟧", "⟪011161⟫", "⟪011162⟫"]),
      "hank", R.list(["⟦i00118⟧", "Z", "⟪011163⟫", "⟪011164⟫", "⟪011165⟫"]),
      "tdg", R.list(["⟦i00120⟧", "Z", "⟪011166⟫", "⟪011167⟫", "⟪011168⟫"]),
      "tea", R.list(["⟦i00127⟧", "Z", "⟪011169⟫", "⟪011170⟫", "⟪011171⟫"]),
      "pilot", R.list(["⟦i00134⟧", "Z", "⟪011172⟫", "⟪011173⟫", "⟪011174⟫"]),
      "jackpot", R.list(["⟦i00137⟧", "Z", "⟪011175⟫", "⟪011176⟫", "⟪011177⟫"]),
      "monkey", R.list(["⟦i00092⟧", "Y", "⟦n00011⟧", "⟪011178⟫", "⟪011179⟫"]),
      "arcade", R.list(["⟦i00481⟧", "Y", "⟦n00096⟧", "⟪011180⟫", "⟪011181⟫"]),
      "dragon", R.list(["⟦i00193⟧", "A", "⟪011182⟫", "⟪011183⟫", "⟪011184⟫"]),
      "button", R.list(["⟦i00181⟧", "A", "⟦n00031⟧", "⟪011185⟫", "⟪011186⟫"]),
      "echo", R.list(["⟦i02484⟧", "Z", "⟪011187⟫", "⟪011188⟫", "⟪011189⟫"]),
      "ten", R.list(["⟦i02486⟧", "Z", "⟪011190⟫", "⟪011191⟫", "⟪011192⟫"]),
      "frost", R.list(["⟦i02492⟧", "Z", "⟪011193⟫", "⟪011194⟫", "⟪011195⟫"]),
      "dice", R.list(["⟦i02549⟧", "Z", "⟪011196⟫", "⟪011197⟫", "⟪011198⟫"])
    ]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.id = _loop2Key;
      $.p = R.copy(_loop2Source[_loop2Key]);
      R.child(R.slot($, "items"), $.id).value = R.dict(["name", R.copy(R.at($.p, 0)), "kind", R.copy(R.at($.p, 1)), "source", R.copy(R.at($.p, 2)), "lore", R.copy(R.at($.p, 3)), "max_lore", R.copy(R.at($.p, 4))]);
    }
    const _loop3Source = R.dict([
      506, R.list(["⟪011199⟫", "⟪000597⟫", null, "⟪011200⟫", "⟪011201⟫"]),
      659, R.list(["⟪011202⟫", "⟪000297⟫", null, "⟪011203⟫", "⟪011204⟫"]),
      667, R.list(["⟪011205⟫", "⟪000321⟫", null, "⟪011206⟫", "⟪011207⟫"]),
      505, R.list(["⟪011208⟫", "⟪000593⟫", null, "⟪011209⟫", "⟪011210⟫"]),
      660, R.list(["⟪011211⟫", "⟪000300⟫", null, "⟪011212⟫", "⟪011213⟫"]),
      669, R.list(["⟪011214⟫", "⟪000330⟫", null, "⟪011215⟫", "⟪011216⟫"]),
      17, R.list(["⟪011217⟫", "⟪000463⟫", R.list([7, 17, 37]), "⟪011218⟫", "⟪011219⟫"]),
      624, R.list(["⟪011220⟫", "⟪000282⟫", null, "⟪011221⟫", "⟪011222⟫"]),
      631, R.list(["⟪011223⟫", "⟪000215⟫", R.list([1, 3, 7]), "⟪011224⟫", "⟪011225⟫"]),
      633, R.list(["⟪011226⟫", "⟪000219⟫", R.list([1, 3, 7]), "⟪011227⟫", "⟪011228⟫"]),
      674, R.list(["⟪011229⟫", "⟪000349⟫", R.list([1, 3, 7]), "⟪011230⟫", "⟪011231⟫"]),
      200, R.list(["⟪011232⟫", "⟪000608⟫", null, "⟪011233⟫", "⟪011234⟫"]),
      210, R.list(["⟪011235⟫", "⟪000270⟫", null, "⟪011236⟫", "⟪011237⟫"])
    ]);
    _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
      c.tick();
      $.aid = _loop3Key;
      $.p = R.copy(_loop3Source[_loop3Key]);
      R.child(R.slot($, "items"), (R.str("a") + R.str($.aid))).value = R.dict([
        "name", R.copy(R.at($.p, 0)),
        "source", (R.str("⟪011238⟫ ") + R.str(R.at($.p, 1))),
        "aid", R.copy($.aid),
        "steps", R.copy((R.lookup($.p, 2, true) ?? R.list([3, 7, 17]))),
        "lore", R.copy(R.at($.p, 3)),
        "max_lore", R.copy(R.at($.p, 4))
      ]);
    }
    return $.items;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  if (R.bool(!R.bool(c.f.defined("SHOWCASE_SLOT_PRICE")))) {
    c.f.define("SHOWCASE_SLOT_PRICE", 100);
  }
  return 1;
}
