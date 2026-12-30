// BUFFALO · gamedata/cache/title_entry.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("title_element_cards", function rule_title_element_cards(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    return R.list([
      R.list(["⟦i01606⟧", "WF", 40, "∞", "uU"]),
      R.list(["⟦i01605⟧", "WF", 30, "∞", "iI"]),
      R.list(["⟦i01607⟧", "WF", 50, "∞", "wWc"]),
      R.list(["⟦i01612⟧", "WF", 130, "∞", "eE"]),
      R.list(["⟦i01610⟧", "WF", 100, "∞", "c"])
    ]);
    return null;
  });
  c.declare("title_reward_entry", function rule_title_reward_entry(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["id"]);
    $.entry = R.copy(($.items = R.record()));
    const _loop1Test = $.id;
    _loop1: switch (true) {
      case R.eq(_loop1Test, 23): {
        return R.dict(["ara", "⟦i00911⟧", "arak", "DA", "arae", 60, "aras", 1, "arask", "", "arapara", "", "rage", "[:+=:]20"]);
      }
      case R.eq(_loop1Test, 25): {
        return R.dict(["wep", "⟦i00817⟧", "wepk", "WK", "wepe", 70, "weps", 128, "wepsk", "u", "weppara", ""]);
      }
      case R.eq(_loop1Test, 27): {
        R.child(R.slot($, "items")).value = R.list(["⟦i01298⟧", "WP", 40, 3, "u"]);
        R.child(R.slot($, "items")).value = R.list(["⟦i01298⟧", "WP", 40, 3, "u"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 29): {
        R.child(R.slot($, "entry"), "wg").value = "[:+=:]20";
        R.child(R.slot($, "items")).value = R.list(["⟦i00615⟧", "HB", 120, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 31): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00821⟧", "WG", 300, 64, "No"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 32): {
        return R.dict(["wg", "[:+=:]50"]);
      }
      case R.eq(_loop1Test, 33): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00578⟧", "WC01", 100, 50, "Ms"]);
        R.child(R.slot($, "items")).value = R.list(["⟦i00046⟧", "ygo", 1, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 34): {
        R.child(R.slot($, "entry"), "wc").value = "[:+=:]40";
        R.child(R.slot($, "items")).value = R.list(["⟦i02154⟧", "WC08", 170, 100, "wMc"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 35): {
        R.child(R.slot($, "items")).value = R.list(["⟦i01969⟧", "X", 10, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 37): {
        R.child(R.slot($, "items")).value = R.list(["⟦i02008⟧", "X", 1, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 39): {
        R.child(R.slot($, "items")).value = R.list(["⟦i01522⟧", "WD", 133, 45, "d"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 41): {

      }
      case R.eq(_loop1Test, 42): {
        $.items = c.table("BUFFALO/title_entry","items");
        c.f.shuffle(R.slot($, "items"));
        $.items = R.copy(c.f.array_slice($.items, 0, (R.bool(R.eq($.id, 41)) ? 1 : 2)));
        break _loop1;
      }
      case R.eq(_loop1Test, 43): {
        R.child(R.slot($, "entry"), "wf").value = "[:+=:]20";
        R.child(R.slot($, "items")).value = R.list(["⟦i01616⟧", "WF", 80, "∞", "dc"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 45): {
        R.child(R.slot($, "entry"), "wf").value = "[:+=:]30";
        $.cards = R.copy(c.f.title_element_cards());
        R.child(R.slot($, "items")).value = R.copy(R.at($.cards, c.f.array_rand($.cards)));
        break _loop1;
      }
      case R.eq(_loop1Test, 47): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00599⟧", "ER", 1, 1, ""]);
        R.child(R.slot($, "items")).value = R.list(["⟦i00601⟧", "BR", 2, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 48): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00976⟧", "ER", 1, 1, "2"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 49): {
        R.child(R.slot($, "items")).value = R.list(["⟦i01459⟧", "HB", 100, 3, ""]);
        R.child(R.slot($, "items")).value = R.list(["⟦i00614⟧", "HS", 60, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 50): {
        R.child(R.slot($, "items")).value = R.list(["⟦i01493⟧", "WP", 120, 25, "NRz"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 62): {

      }
      case R.eq(_loop1Test, 119): {
        return R.dict(["exp", "[:+=:]150"]);
      }
      case R.eq(_loop1Test, 65): {
        return c.f.array_fill_keys(R.list(["wp", "wk", "wg", "wc", "wd", "wf"]), "[:+=:]50");
      }
      case R.eq(_loop1Test, 67): {

      }
      case R.eq(_loop1Test, 68): {
        return R.dict(["art", "⟦i00402⟧", "artk", "A", "arte", 1, "arts", 1, "artsk", "Z", "artpara", ""]);
      }
      case R.eq(_loop1Test, 71): {
        R.child(R.slot($, "entry"), "exp").value = "[:+=:]150";
        R.child(R.slot($, "items")).value = R.list(["⟦i01733⟧", "Y", 1, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 74): {
        R.child(R.slot($, "items")).value = R.list(["⟦i02060⟧", "ZB", 20, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 110): {
        return R.dict(["ss", "[:+=:]150", "mss", "[:+=:]150"]);
      }
      case R.eq(_loop1Test, 125): {
        return R.dict(["ss", "[:+=:]100", "mss", "[:+=:]100"]);
      }
      case R.eq(_loop1Test, 81): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00751⟧", "Y", 1, 2, ""]);
        R.child(R.slot($, "items")).value = R.list(["⟦i00947⟧", "HH", 120, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 82): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00751⟧", "Y", 1, 3, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 83): {

      }
      case R.eq(_loop1Test, 84): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00892⟧", "TN", 800, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 86): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00599⟧", "ER", 1, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 87): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00976⟧", "ER", 1, 1, "2"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 88): {

      }
      case R.eq(_loop1Test, 89): {
        R.child(R.slot($, "items")).value = R.list(["⟦i00711⟧", "EW", 1, 1, "1"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 90): {

      }
      case R.eq(_loop1Test, 91): {
        $.cards = c.table("BUFFALO/title_entry","cards");
        c.f.shuffle(R.slot($, "cards"));
        R.child(R.slot($, "items")).value = R.list([R.at($.cards, 0), "Y", 1, 1, ""]);
        if (R.bool(R.eq($.id, 91))) {
          R.child(R.slot($, "items")).value = R.list([R.at($.cards, 1), "Y", 1, 1, ""]);
        }
        break _loop1;
      }
      case R.eq(_loop1Test, 122): {
        R.child(R.slot($, "items")).value = R.list(["⟦i02164⟧", "Y", 1, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 95): {
        R.child(R.slot($, "entry"), "mss").value = "[:+=:]98";
        R.child(R.slot($, "items")).value = R.list(["【⟦s00003⟧】", "ss", 98, 98, "Z"]);
        break _loop1;
      }
      case R.eq(_loop1Test, 97): {
        $.cards = c.table("BUFFALO/title_entry","cards__2");
        R.child(R.slot($, "items")).value = R.copy(R.at($.cards, c.f.array_rand($.cards)));
        break _loop1;
      }
      case R.eq(_loop1Test, 101): {
        return R.dict(["wep", "⟦i00444⟧", "wepk", "WK", "wepe", 125, "weps", 1250, "wepsk", "i", "weppara", "", "wk", "[:+=:]50"]);
      }
      case R.eq(_loop1Test, 104): {
        R.child(R.slot($, "items")).value = R.list(["⟦i02167⟧", "HH", 104, 1, ""]);
        break _loop1;
      }
      case R.eq(_loop1Test, 107): {
        return R.dict(["arh", "⟦i02168⟧", "arhk", "DH", "arhe", 70, "arhs", 7, "arhsk", "", "arhpara", ""]);
      }
      case R.eq(_loop1Test, 111): {
        return R.dict(["arb", "⟦i00798⟧", "arbk", "DB", "arbe", 10, "arbs", 20, "arbsk", "", "arbpara", "", "arh", "⟦i00790⟧", "arhk", "DH", "arhe", 3, "arhs", 8, "arhsk", "", "arhpara", ""]);
      }
      case R.eq(_loop1Test, 121): {
        $.cards = c.table("BUFFALO/title_entry","cards__3");
        R.child(R.slot($, "items")).value = R.list(["⟦i01970⟧", "X", 12, 1, ""]);
        R.child(R.slot($, "items")).value = R.list([R.copy(R.at($.cards, c.f.array_rand($.cards))), "WC", 100, 1, ""]);
        break _loop1;
      }
    }
    const _loop2Source = $.items;
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.index = _loop2Key;
      $.item = R.copy(_loop2Source[_loop2Key]);
      $.i = (R.num(6) - R.num($.index));
      ((_items3) => {
        R.child(R.slot($, "entry"), (R.str("itm") + R.str($.i))).value = R.copy(R.at(_items3, 0));
        R.child(R.slot($, "entry"), (R.str("itmk") + R.str($.i))).value = R.copy(R.at(_items3, 1));
        R.child(R.slot($, "entry"), (R.str("itme") + R.str($.i))).value = R.copy(R.at(_items3, 2));
        R.child(R.slot($, "entry"), (R.str("itms") + R.str($.i))).value = R.copy(R.at(_items3, 3));
        R.child(R.slot($, "entry"), (R.str("itmsk") + R.str($.i))).value = R.copy(R.at(_items3, 4));
        return _items3;
      })(R.copy($.item));
      R.child(R.slot($, "entry"), (R.str("itmpara") + R.str($.i))).value = "";
    }
    return $.entry;
    return null;
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.f.define("TITLE_RANDOM_ENTRIES", R.list([41, 42, 45, 90, 91, 97, 121]));
  return 1;
}
