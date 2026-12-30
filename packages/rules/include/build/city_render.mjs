// BUFFALO · include/build/city_render.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("build_city_layout_metrics", function rule_build_city_layout_metrics(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["grid_size"]);
    $.n = R.copy(c.f.max(3, c.f.min(7, R.int($.grid_size))));
    $.tile_w = 104;
    $.tile_h = 52;
    $.half_w = 52;
    $.half_h = 26;
    $.pad_x = 84;
    $.pad_top = 122;
    $.pad_bot = 46;
    $.width = R.add((R.num(2) * R.num($.pad_x)), (R.num((R.num(2) * R.num($.n))) * R.num($.half_w)));
    $.height = R.add(R.add($.pad_top, (R.num((R.num(2) * R.num($.n))) * R.num($.half_h))), $.pad_bot);
    $.origin_x = R.int(R.arithmetic($.width, "/", 2));
    $.origin_y = R.copy($.pad_top);
    $.cells = R.record();
    _loop1: for (($.r = 0); R.bool(((R.cmp($.r, $.n) < 0))); R.increment(R.slot($, "r"), 1, true)) {
      c.tick();
      _loop2: for (($.c = 0); R.bool(((R.cmp($.c, $.n) < 0))); R.increment(R.slot($, "c"), 1, true)) {
        c.tick();
        $.cx = R.add($.origin_x, (R.num((R.num($.c) - R.num($.r))) * R.num($.half_w)));
        $.cy = R.add($.origin_y, (R.num(R.add(R.add($.c, $.r), 1)) * R.num($.half_h)));
        R.child(R.slot($, "cells"), (R.str((R.str($.r) + R.str(","))) + R.str($.c))).value = R.dict([
          "r", R.copy($.r),
          "c", R.copy($.c),
          "cx", R.copy($.cx),
          "cy", R.copy($.cy),
          "top_y", (R.num($.cy) - R.num($.half_h)),
          "bot_y", R.add($.cy, $.half_h),
          "left_x", (R.num($.cx) - R.num($.half_w)),
          "right_x", R.add($.cx, $.half_w),
          "water", (R.bool((R.cmp($.n, 5) >= 0)) && R.bool(R.eq($.c, (R.num($.n) - R.num(1)), true))),
          "hill", (R.bool((R.cmp($.n, 6) >= 0)) && R.bool(R.eq($.r, 0, true)))
        ]);
      }
    }
    return R.dict([
      "grid_size", R.copy($.n),
      "width", R.copy($.width),
      "height", R.copy($.height),
      "tile_w", R.copy($.tile_w),
      "tile_h", R.copy($.tile_h),
      "half_w", R.copy($.half_w),
      "half_h", R.copy($.half_h),
      "origin_x", R.copy($.origin_x),
      "origin_y", R.copy($.origin_y),
      "cells", R.copy($.cells)
    ]);
    return null;
  });
  c.declare("build_city_fill_span", function rule_build_city_fill_span(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rows","w","h","y","x0","x1","rgb3"], [0]);
    try {
      if (R.bool((R.bool((R.cmp($.y, 0) < 0)) || R.bool((R.cmp($.y, $.h) >= 0))))) {
        return null;
      }
      if (R.bool((R.cmp($.x0, 0) < 0))) {
        $.x0 = 0;
      }
      if (R.bool((R.cmp($.x1, $.w) >= 0))) {
        $.x1 = (R.num($.w) - R.num(1));
      }
      if (R.bool((R.cmp($.x0, $.x1) > 0))) {
        return null;
      }
      $.cnt = R.add((R.num($.x1) - R.num($.x0)), 1);
      R.child(R.slot($, "rows"), $.y).value = R.copy(c.f.substr_replace(R.at($.rows, $.y), c.f.str_repeat($.rgb3, $.cnt), (R.num($.x0) * R.num(3)), (R.num($.cnt) * R.num(3))));
      return null;
    } finally { R.release($); }
  });
  c.declare("build_city_fill_diamond", function rule_build_city_fill_diamond(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rows","w","h","cx","cy","hw","hh","rgb3"], [0]);
    try {
      _loop3: for (($.dy = (-R.num($.hh))); R.bool(((R.cmp($.dy, $.hh) <= 0))); R.increment(R.slot($, "dy"), 1, true)) {
        c.tick();
        $.span = R.int(c.f.floor((R.num($.hw) * R.num((R.num(1.0) - R.num(R.arithmetic(c.f.abs($.dy), "/", c.f.max(1, $.hh))))))));
        c.f.build_city_fill_span(R.slot($, "rows"), $.w, $.h, R.add($.cy, $.dy), (R.num($.cx) - R.num($.span)), R.add($.cx, $.span), $.rgb3);
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_city_blit_rle", function rule_build_city_blit_rle(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rows","w","h","fp","meta","dest_x","dest_y"], [0]);
    try {
      if (R.bool((R.bool((R.bool(!R.bool($.fp)) || R.bool(!R.bool($.meta)))) || R.bool((R.cmp(R.at($.meta, "len"), 0) <= 0))))) {
        return null;
      }
      c.f.fseek($.fp, R.at($.meta, "off"));
      $.buf = R.copy(c.f.fread($.fp, R.at($.meta, "len")));
      $.len = R.copy(c.f.strlen($.buf));
      $.pos = 0;
      _loop4: while (R.bool((R.cmp(R.add($.pos, 7), $.len) <= 0))) {
        c.tick();
        $.hdr = R.copy(c.f.unpack("n3v/Cm", c.f.substr($.buf, $.pos, 7)));
        R.modify(R.slot($, "pos"), "+", 7);
        $.sy = R.copy(R.at($.hdr, "v1"));
        $.sx = R.copy(R.at($.hdr, "v2"));
        $.cnt = R.copy(R.at($.hdr, "v3"));
        $.mode = R.copy(R.at($.hdr, "m"));
        $.py = R.add($.dest_y, $.sy);
        $.px = R.add($.dest_x, $.sx);
        if (R.bool(R.eq($.mode, 1, true))) {
          $.byte_len = (R.num($.cnt) * R.num(3));
          if (R.bool((R.cmp(R.add($.pos, $.byte_len), $.len) > 0))) {
            break _loop4;
          }
          if (R.bool((R.bool((R.bool((R.bool((R.cmp($.py, 0) >= 0)) && R.bool((R.cmp($.py, $.h) < 0)))) && R.bool((R.cmp(R.add($.px, $.cnt), 0) > 0)))) && R.bool((R.cmp($.px, $.w) < 0))))) {
            $.clip_l = R.copy((R.bool((R.cmp($.px, 0) < 0)) ? (-R.num($.px)) : 0));
            $.clip_r = R.copy((R.bool((R.cmp(R.add($.px, $.cnt), $.w) > 0)) ? (R.num(R.add($.px, $.cnt)) - R.num($.w)) : 0));
            $.use_cnt = (R.num((R.num($.cnt) - R.num($.clip_l))) - R.num($.clip_r));
            if (R.bool((R.cmp($.use_cnt, 0) > 0))) {
              $.slice = R.copy(c.f.substr($.buf, R.add($.pos, (R.num($.clip_l) * R.num(3))), (R.num($.use_cnt) * R.num(3))));
              R.child(R.slot($, "rows"), $.py).value = R.copy(c.f.substr_replace(R.at($.rows, $.py), $.slice, (R.num(R.add($.px, $.clip_l)) * R.num(3)), (R.num($.use_cnt) * R.num(3))));
            }
          }
          R.modify(R.slot($, "pos"), "+", $.byte_len);
        } else {
          $.byte_len = (R.num($.cnt) * R.num(4));
          if (R.bool((R.cmp(R.add($.pos, $.byte_len), $.len) > 0))) {
            break _loop4;
          }
          if (R.bool((R.bool((R.cmp($.py, 0) >= 0)) && R.bool((R.cmp($.py, $.h) < 0))))) {
            $.row = R.copy(R.at($.rows, $.py));
            _loop5: for (($.k = 0); R.bool(((R.cmp($.k, $.cnt) < 0))); R.increment(R.slot($, "k"), 1, true)) {
              c.tick();
              $.tx = R.add($.px, $.k);
              if (R.bool((R.bool((R.cmp($.tx, 0) < 0)) || R.bool((R.cmp($.tx, $.w) >= 0))))) {
                continue _loop5;
              }
              $.boff = R.add($.pos, (R.num($.k) * R.num(4)));
              $.sr = R.copy(c.f.ord(R.at($.buf, $.boff)));
              $.sg = R.copy(c.f.ord(R.at($.buf, R.add($.boff, 1))));
              $.sb = R.copy(c.f.ord(R.at($.buf, R.add($.boff, 2))));
              $.sa = R.copy(c.f.ord(R.at($.buf, R.add($.boff, 3))));
              $.roff = (R.num($.tx) * R.num(3));
              $.dr = R.copy(c.f.ord(R.at($.row, $.roff)));
              $.dg = R.copy(c.f.ord(R.at($.row, R.add($.roff, 1))));
              $.db = R.copy(c.f.ord(R.at($.row, R.add($.roff, 2))));
              $.inv = (R.num(255) - R.num($.sa));
              R.child(R.slot($, "row"), $.roff).value = R.copy(c.f.chr(R.int(R.arithmetic(R.add((R.num($.sr) * R.num($.sa)), (R.num($.dr) * R.num($.inv))), "/", 255))));
              R.child(R.slot($, "row"), R.add($.roff, 1)).value = R.copy(c.f.chr(R.int(R.arithmetic(R.add((R.num($.sg) * R.num($.sa)), (R.num($.dg) * R.num($.inv))), "/", 255))));
              R.child(R.slot($, "row"), R.add($.roff, 2)).value = R.copy(c.f.chr(R.int(R.arithmetic(R.add((R.num($.sb) * R.num($.sa)), (R.num($.db) * R.num($.inv))), "/", 255))));
            }
            R.child(R.slot($, "rows"), $.py).value = R.copy($.row);
          }
          R.modify(R.slot($, "pos"), "+", $.byte_len);
        }
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("build_city_encode_png", function rule_build_city_encode_png(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["rows","w","h"]);
    $.raw = "";
    _loop6: for (($.y = 0); R.bool(((R.cmp($.y, $.h) < 0))); R.increment(R.slot($, "y"), 1, true)) {
      c.tick();
      R.modify(R.slot($, "raw"), ".", (R.str("\u0000") + R.str(R.at($.rows, $.y))));
    }
    $.idat = R.copy(c.f.gzcompress($.raw, 6));
    $.chunk = function rule_closure_include_build_city_render_php_139(..._args) {
      const $ = R.bindArgs(R.scope(), _args, ["tag","body"]);
      $.crc = R.copy(c.f.crc32((R.str($.tag) + R.str($.body))));
      if (R.bool((R.cmp($.crc, 0) < 0))) {
        R.modify(R.slot($, "crc"), "+", 4294967296);
      }
      return (R.str((R.str((R.str(c.f.pack("N", c.f.strlen($.body))) + R.str($.tag))) + R.str($.body))) + R.str(c.f.pack("N", $.crc)));
      return null;
    };
    $.ihdr = R.copy(c.f.pack("NNCCCCC", $.w, $.h, 8, 2, 0, 0, 0));
    return (R.str((R.str((R.str("\udc89PNG\r\n\u001a\n") + R.str(c.invoke($.chunk, ["IHDR", R.slot($, "ihdr")])))) + R.str(c.invoke($.chunk, ["IDAT", R.slot($, "idat")])))) + R.str(c.invoke($.chunk, ["IEND", ""])));
    return null;
  });
  c.declare("build_city_cache_file", function rule_build_city_cache_file(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["uid"]);
    return (R.str((R.str((R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/city_cache/city_"))) + R.str(R.int($.uid)))) + R.str(".png"));
    return null;
  });
  c.declare("build_render_city_png", function rule_build_render_city_png(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["state","uid","write_disk"]);
    if (_args.length <= 1) $.uid = 0;
    if (_args.length <= 2) $.write_disk = true;
    try {
      R.alias(R.slot($, "manifest"), c.localStatic("build_render_city_png", "manifest", () => null));
      if (R.bool(R.eq($.manifest, null, true))) {
        $.mfile = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/build_assets/manifest.php"));
        $.manifest = R.copy((R.bool(c.f.is_file($.mfile)) ? c.include($.mfile, $, false, false) : R.record()));
      }
      $.pack_file = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/build_assets/tiles.pack.php"));
      $.fp = R.copy((R.bool(c.f.is_file($.pack_file)) ? c.f.fopen($.pack_file, "rb") : false));
      $.metrics = R.copy(c.f.build_city_layout_metrics((R.lookup($.state, "grid_size", true) ?? 3)));
      $.w = R.copy(R.at($.metrics, "width"));
      $.h = R.copy(R.at($.metrics, "height"));
      $.hw = R.copy(R.at($.metrics, "half_w"));
      $.hh = R.copy(R.at($.metrics, "half_h"));
      $.n = R.copy(R.at($.metrics, "grid_size"));
      $.rows = R.record();
      _loop7: for (($.y = 0); R.bool(((R.cmp($.y, $.h) < 0))); R.increment(R.slot($, "y"), 1, true)) {
        c.tick();
        $.t = R.arithmetic($.y, "/", c.f.max(1, (R.num($.h) - R.num(1))));
        if (R.bool((R.cmp($.t, 0.28) < 0))) {
          $.k = R.arithmetic($.t, "/", 0.28);
          $.r = R.int(R.add(32, (R.num(34) * R.num($.k))));
          $.g = R.int(R.add(44, (R.num(46) * R.num($.k))));
          $.b = R.int(R.add(66, (R.num(48) * R.num($.k))));
        } else {
          $.k = R.arithmetic((R.num($.t) - R.num(0.28)), "/", 0.72);
          $.r = R.int((R.num(98) - R.num((R.num(22) * R.num($.k)))));
          $.g = R.int((R.num(116) - R.num((R.num(24) * R.num($.k)))));
          $.b = R.int((R.num(96) - R.num((R.num(20) * R.num($.k)))));
        }
        R.child(R.slot($, "rows"), $.y).value = R.copy(c.f.str_repeat((R.str((R.str(c.f.chr($.r)) + R.str(c.f.chr($.g)))) + R.str(c.f.chr($.b))), $.w));
      }
      $.asphalt = "DIT";
      $.sidewalk = "\udc9a\udc9e\udca6";
      $.lot_turf = "x\udc96n";
      $.lot_paved = "\udcb2\udcb5\udcbc";
      $.river_c1 = "<x\udc9e";
      $.river_c2 = "R\udc92\udcb8";
      $.hill_c = "]uX";
      $.wall_c = "|\udc87";
      $.lane_mark = "\udce6\udce8\udcec";
      c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, R.at($.metrics, "origin_x"), R.add(R.at($.metrics, "origin_y"), (R.num($.n) * R.num($.hh))), R.add((R.num($.n) * R.num($.hw)), 16), R.add((R.num($.n) * R.num($.hh)), 8), $.sidewalk);
      c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, R.at($.metrics, "origin_x"), R.add(R.at($.metrics, "origin_y"), (R.num($.n) * R.num($.hh))), R.add((R.num($.n) * R.num($.hw)), 10), R.add((R.num($.n) * R.num($.hh)), 5), $.asphalt);
      if (R.bool((R.cmp($.n, 5) >= 0))) {
        $.c_start = R.copy(R.at(R.at($.metrics, "cells"), (R.str("0,") + R.str((R.num($.n) - R.num(1))))));
        $.c_end = R.copy(R.at(R.at($.metrics, "cells"), (R.str((R.str((R.num($.n) - R.num(1))) + R.str(","))) + R.str((R.num($.n) - R.num(1))))));
        $.steps = (R.num($.n) * R.num(6));
        _loop8: for (($.s = (-R.num(2))); R.bool(((R.cmp($.s, R.add($.steps, 2)) <= 0))); R.increment(R.slot($, "s"), 1, true)) {
          c.tick();
          $.u = R.arithmetic($.s, "/", c.f.max(1, $.steps));
          $.rcx = R.int(c.f.round(R.add(R.add(R.at($.c_start, "cx"), (R.num((R.num(R.at($.c_end, "cx")) - R.num(R.at($.c_start, "cx")))) * R.num($.u))), 42)));
          $.rcy = R.int(c.f.round(R.add(R.add(R.at($.c_start, "cy"), (R.num((R.num(R.at($.c_end, "cy")) - R.num(R.at($.c_start, "cy")))) * R.num($.u))), 21)));
          c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, (R.num($.rcx) - R.num(3)), (R.num($.rcy) - R.num(2)), 24, 12, $.wall_c);
          c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, $.rcx, $.rcy, 22, 11, (R.bool(R.eq(R.arithmetic($.s, "%", 3), 0, true)) ? $.river_c2 : $.river_c1));
        }
      }
      if (R.bool((R.cmp($.n, 6) >= 0))) {
        _loop9: for (($.c = 0); R.bool(((R.cmp($.c, $.n) < 0))); R.increment(R.slot($, "c"), 1, true)) {
          c.tick();
          $.hc = R.copy(R.at(R.at($.metrics, "cells"), (R.str("0,") + R.str($.c))));
          c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, (R.num(R.at($.hc, "cx")) - R.num(28)), (R.num(R.at($.hc, "cy")) - R.num(16)), 30, 14, $.hill_c);
          c.f.build_city_fill_span(R.slot($, "rows"), $.w, $.h, (R.num(R.at($.hc, "cy")) - R.num(10)), (R.num(R.at($.hc, "cx")) - R.num(38)), (R.num(R.at($.hc, "cx")) - R.num(8)), $.wall_c);
        }
      }
      $.occupied = R.record();
      $.placed_by_anchor = R.record();
      const _loop10Source = (R.lookup($.state, "buildings", true) ?? R.record());
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.bid = _loop10Key;
        $.b = R.copy(_loop10Source[_loop10Key]);
        if (R.bool((R.bool(R.eq(R.at($.b, "row"), null, true)) || R.bool(R.eq(R.at($.b, "col"), null, true))))) {
          continue _loop10;
        }
        $.bw = R.int((R.lookup($.b, "w", true) ?? 1));
        $.bh = R.int((R.lookup($.b, "h", true) ?? 1));
        _loop11: for (($.dr = 0); R.bool(((R.cmp($.dr, $.bh) < 0))); R.increment(R.slot($, "dr"), 1, true)) {
          c.tick();
          _loop12: for (($.dc = 0); R.bool(((R.cmp($.dc, $.bw) < 0))); R.increment(R.slot($, "dc"), 1, true)) {
            c.tick();
            R.child(R.slot($, "occupied"), (R.str((R.str(R.add(R.at($.b, "row"), $.dr)) + R.str(","))) + R.str(R.add(R.at($.b, "col"), $.dc)))).value = R.copy($.bid);
          }
        }
        $.front_r = (R.num(R.add(R.at($.b, "row"), $.bh)) - R.num(1));
        $.front_c = (R.num(R.add(R.at($.b, "col"), $.bw)) - R.num(1));
        R.child(R.slot($, "placed_by_anchor"), (R.str((R.str($.front_r) + R.str(","))) + R.str($.front_c))).value = R.copy($.b);
      }
      const _loop13Source = R.at($.metrics, "cells");
      _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
        c.tick();
        $.key = _loop13Key;
        $.cell = R.copy(_loop13Source[_loop13Key]);
        $.cx = R.copy(R.at($.cell, "cx"));
        $.cy = R.copy(R.at($.cell, "cy"));
        c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, $.cx, $.cy, $.hw, $.hh, $.asphalt);
        if (R.bool(R.eq(R.arithmetic(R.add(R.at($.cell, "r"), R.at($.cell, "c")), "%", 2), 0, true))) {
          c.f.build_city_fill_span(R.slot($, "rows"), $.w, $.h, R.add((R.num($.cy) - R.num($.hh)), 3), (R.num($.cx) - R.num(3)), R.add($.cx, 3), $.lane_mark);
        }
        c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, $.cx, $.cy, (R.num($.hw) - R.num(6)), (R.num($.hh) - R.num(3)), $.sidewalk);
        $.inner = R.copy((R.bool((R.lookup($.occupied, $.key) != null)) ? $.lot_paved : (R.bool(R.at($.cell, "water")) ? "r\udc9c\udc8c" : $.lot_turf)));
        c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, $.cx, $.cy, (R.num($.hw) - R.num(9)), (R.num($.hh) - R.num(5)), $.inner);
      }
      if (R.bool($.fp)) {
        _loop14: for (($.depth = 0); R.bool(((R.cmp($.depth, (R.num(2) * R.num((R.num($.n) - R.num(1))))) <= 0))); R.increment(R.slot($, "depth"), 1, true)) {
          c.tick();
          _loop15: for (($.r = 0); R.bool(((R.cmp($.r, $.n) < 0))); R.increment(R.slot($, "r"), 1, true)) {
            c.tick();
            $.c = (R.num($.depth) - R.num($.r));
            if (R.bool((R.bool((R.cmp($.c, 0) < 0)) || R.bool((R.cmp($.c, $.n) >= 0))))) {
              continue _loop15;
            }
            $.key = (R.str((R.str($.r) + R.str(","))) + R.str($.c));
            $.cell = R.copy(R.at(R.at($.metrics, "cells"), $.key));
            if (R.bool(!R.bool((R.lookup($.occupied, $.key) != null)))) {
              $.hash = R.arithmetic(R.add(R.add((R.num($.r) * R.num(7)), (R.num($.c) * R.num(13))), $.n), "%", 5);
              if (R.bool((R.bool((R.cmp($.hash, 1) <= 0)) && R.bool((R.lookup($.manifest, "prop_tree2") != null))))) {
                $.pm = R.copy(R.at($.manifest, "prop_tree2"));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.pm, (R.num((R.num(R.at($.cell, "cx")) - R.num(R.at($.pm, "ax")))) - R.num(8)), R.add((R.num(R.at($.cell, "cy")) - R.num(R.at($.pm, "ay"))), 2));
              } else if (R.bool((R.bool(R.eq($.hash, 2, true)) && R.bool((R.lookup($.manifest, "prop_cherry") != null))))) {
                $.pm = R.copy(R.at($.manifest, "prop_cherry"));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.pm, R.add((R.num(R.at($.cell, "cx")) - R.num(R.at($.pm, "ax"))), 6), R.add((R.num(R.at($.cell, "cy")) - R.num(R.at($.pm, "ay"))), 3));
              }
              if (R.bool((R.lookup($.manifest, "prop_lamp") != null))) {
                $.lm = R.copy(R.at($.manifest, "prop_lamp"));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.lm, R.add((R.num(R.at($.cell, "cx")) - R.num($.hw)), 10), (R.num(R.at($.cell, "cy")) - R.num(R.at($.lm, "ay"))));
              }
              continue _loop15;
            }
            if (R.bool((R.lookup($.placed_by_anchor, $.key) != null))) {
              $.b = R.copy(R.at($.placed_by_anchor, $.key));
              $.bw = R.int((R.lookup($.b, "w", true) ?? 1));
              $.bh = R.int((R.lookup($.b, "h", true) ?? 1));
              $.top_cell = R.copy(R.at(R.at($.metrics, "cells"), (R.str((R.str(R.at($.b, "row")) + R.str(","))) + R.str(R.at($.b, "col")))));
              $.bot_cell = R.copy($.cell);
              $.center_x = R.int(R.arithmetic(R.add(R.at($.top_cell, "cx"), R.at($.bot_cell, "cx")), "/", 2));
              $.foot_y = (R.num(R.at($.bot_cell, "bot_y")) - R.num(6));
              if (R.bool((R.bool((R.cmp($.bw, 1) > 0)) || R.bool((R.cmp($.bh, 1) > 0))))) {
                $.mid_y = R.int(R.arithmetic(R.add(R.at($.top_cell, "top_y"), R.at($.bot_cell, "bot_y")), "/", 2));
                c.f.build_city_fill_diamond(R.slot($, "rows"), $.w, $.h, $.center_x, $.mid_y, (R.num((R.num($.bw) * R.num($.hw))) - R.num(6)), (R.num((R.num($.bh) * R.num($.hh))) - R.num(3)), $.lot_paved);
              }
              $.sp_id = R.copy((R.lookup($.b, "sprite", true) ?? "shop_1a"));
              if (R.bool((R.lookup($.manifest, $.sp_id) != null))) {
                $.sm = R.copy(R.at($.manifest, $.sp_id));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.sm, (R.num($.center_x) - R.num(R.at($.sm, "ax"))), (R.num($.foot_y) - R.num(R.at($.sm, "ay"))));
              }
              $.lvl = R.int((R.lookup($.b, "level", true) ?? 1));
              if (R.bool((R.lookup($.manifest, "prop_lamp") != null))) {
                $.lm = R.copy(R.at($.manifest, "prop_lamp"));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.lm, R.add(R.at($.bot_cell, "left_x"), 9), (R.num(R.add(R.at($.bot_cell, "cy"), 2)) - R.num(R.at($.lm, "ay"))));
              }
              if (R.bool((R.bool((R.cmp($.lvl, 2) >= 0)) && R.bool((R.lookup($.manifest, "prop_car1") != null))))) {
                $.cm = R.copy(R.at($.manifest, (R.bool(R.eq(R.arithmetic(R.add($.r, $.c), "%", 2), 0, true)) ? "prop_car1" : "prop_car2")));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.cm, (R.num((R.num(R.at($.bot_cell, "right_x")) - R.num(16))) - R.num(R.at($.cm, "ax"))), (R.num(R.add(R.at($.bot_cell, "cy"), 8)) - R.num(R.at($.cm, "ay"))));
              }
              if (R.bool((R.bool((R.cmp($.lvl, 3) >= 0)) && R.bool((R.lookup($.manifest, "prop_cherry") != null))))) {
                $.tm = R.copy(R.at($.manifest, (R.bool((R.bool(R.eq((R.lookup($.b, "type", true) ?? ""), "edu", true)) || R.bool(R.eq((R.lookup($.b, "type", true) ?? ""), "park", true)))) ? "prop_cherry" : "prop_tree2")));
                c.f.build_city_blit_rle(R.slot($, "rows"), $.w, $.h, $.fp, $.tm, (R.num(R.add(R.at($.bot_cell, "left_x"), 18)) - R.num(R.at($.tm, "ax"))), (R.num((R.num(R.at($.bot_cell, "cy")) - R.num(4))) - R.num(R.at($.tm, "ay"))));
              }
            }
          }
        }
        c.f.fclose($.fp);
      }
      $.png = R.copy(c.f.build_city_encode_png($.rows, $.w, $.h));
      if (R.bool((R.bool($.write_disk) && R.bool((R.cmp($.uid, 0) > 0))))) {
        $.dest = R.copy(c.f.build_city_cache_file($.uid));
        $.dir = R.copy(c.f.dirname($.dest));
        if (R.bool(!R.bool(c.f.is_dir($.dir)))) {
          c.f.mkdir($.dir, 511, true);
        }
        $.tmp = (R.str((R.str((R.str($.dest) + R.str("."))) + R.str(c.f.getmypid()))) + R.str(".tmp"));
        if (R.bool(!R.eq(c.f.file_put_contents($.tmp, $.png), false, true))) {
          c.f.rename($.tmp, $.dest);
        }
      }
      return $.png;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
