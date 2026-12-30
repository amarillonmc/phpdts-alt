// BUFFALO · build_avatar.php · f9b507c
import * as R from "../engine/values.mjs"

export default function run(c, $) {
  c.f.define("CURSCRIPT", "build_avatar");
  c.include("./include/common.inc.php", $, false, true);
  c.include((R.str(c.constant("GAME_ROOT")) + R.str("./include/build/selfy.php")), $, true, true);
  c.f.ob_clean();
  $.raw_code = R.copy((R.bool((R.bool((R.lookup(c.globals._GET, "code") != null)) && R.bool(c.f.is_string(R.at(c.globals._GET, "code"))))) ? R.at(c.globals._GET, "code") : ""));
  try {
    $.items = R.copy(c.f.build_selfy_decode($.raw_code));
    R.remove($.items, "bg");
    $.canonical = R.copy(c.f.build_selfy_encode($.items));
  } catch (_error) {
    if (c.catches(_error, "Throwable")) {
      $.e = _error;
      c.f.http_response_code(400);
      c.f.header("Content-Type: text/plain; charset=utf-8");
      c.emit("Invalid SF1 code");
      c.exit(null);
    } else throw _error;
  }
  $.etag = (R.str((R.str("\"sf1-") + R.str(c.f.substr(c.f.sha1($.canonical), 0, 20)))) + R.str("\""));
  if (R.bool((R.bool((R.lookup(c.globals._SERVER, "HTTP_IF_NONE_MATCH") != null)) && R.bool(R.eq(c.f.trim(R.at(c.globals._SERVER, "HTTP_IF_NONE_MATCH")), $.etag, true))))) {
    c.f.http_response_code(304);
    c.exit(null);
  }
  $.cfg = R.copy(c.f.build_config());
  $.selfy_url = R.copy((R.lookup($.cfg, "selfy_url", true) ?? ""));
  const _loop1Source = R.dict(["webp", "image/webp", "png", "image/png"]);
  _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
    c.tick();
    $.ext = _loop1Key;
    $.mime = R.copy(_loop1Source[_loop1Key]);
    $.cached = R.copy(c.f.build_selfy_cache_path($.canonical, $.ext));
    if (R.bool(c.f.is_file($.cached))) {
      c.f.touch($.cached);
      c.f.header((R.str("Content-Type: ") + R.str($.mime)));
      c.f.header("Cache-Control: public, max-age=31536000, immutable");
      c.f.header((R.str("ETag: ") + R.str($.etag)));
      c.f.readfile($.cached);
      c.exit(null);
    }
  }
  if (R.bool((R.bool((R.bool(!R.eq($.selfy_url, "", true)) && R.bool(c.f.preg_match("/\\Ahttps?:\\/\\//i", $.selfy_url)))) && R.bool(!R.bool(R.lookup(c.globals, "BUILD_TEST_OFFLINE")))))) {
    $.cache_root = (R.str(c.constant("GAME_ROOT")) + R.str("./gamedata/selfy_cache"));
    if (R.bool(!R.bool(c.f.is_dir($.cache_root)))) {
      c.f.mkdir($.cache_root, 511, true);
    }
    $.slot_fp = null;
    $.slot_idx = R.arithmetic(c.f.abs(c.f.crc32($.canonical)), "%", 2);
    const _loop2Source = R.list([R.copy($.slot_idx), (R.num(1) - R.num($.slot_idx))]);
    _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
      c.tick();
      $.try_idx = R.copy(_loop2Source[_loop2Key]);
      $.fp = R.copy(c.f.fopen((R.str((R.str((R.str($.cache_root) + R.str("/render_slot_"))) + R.str($.try_idx))) + R.str(".lock")), "c+"));
      if (R.bool((R.bool($.fp) && R.bool(c.f.flock($.fp, R.arithmetic(c.constant("LOCK_EX"), "|", c.constant("LOCK_NB"))))))) {
        $.slot_fp = R.copy($.fp);
        break _loop2;
      }
      if (R.bool($.fp)) {
        c.f.fclose($.fp);
      }
    }
    if (R.bool(!R.bool($.slot_fp))) {
      $.fp = R.copy(c.f.fopen((R.str((R.str((R.str($.cache_root) + R.str("/render_slot_"))) + R.str($.slot_idx))) + R.str(".lock")), "c+"));
      if (R.bool((R.bool($.fp) && R.bool(c.f.flock($.fp, c.constant("LOCK_EX")))))) {
        $.slot_fp = R.copy($.fp);
      } else if (R.bool($.fp)) {
        c.f.fclose($.fp);
      }
    }
    $.png_bytes = false;
    try {
      const _loop3Source = R.dict(["webp", "image/webp", "png", "image/png"]);
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.ext = _loop3Key;
        $.mime = R.copy(_loop3Source[_loop3Key]);
        $.cached = R.copy(c.f.build_selfy_cache_path($.canonical, $.ext));
        if (R.bool(c.f.is_file($.cached))) {
          c.f.header((R.str("Content-Type: ") + R.str($.mime)));
          c.f.header("Cache-Control: public, max-age=31536000, immutable");
          c.f.header((R.str("ETag: ") + R.str($.etag)));
          c.f.readfile($.cached);
          c.exit(null);
        }
      }
      $.headers = "Accept: image/png\r\n";
      if (R.bool(!R.bool(!R.bool(R.lookup($.cfg, "selfy_token"))))) {
        R.modify(R.slot($, "headers"), ".", (R.str((R.str("X-Selfy-Token: ") + R.str(c.f.str_replace(R.list(["\r", "\n"]), "", R.at($.cfg, "selfy_token"))))) + R.str("\r\n")));
      }
      $.url = (R.str((R.str($.selfy_url) + R.str("/api/v1/render?code="))) + R.str(c.f.rawurlencode($.canonical)));
      _loop4: for (($.attempt = 0); R.bool(((R.cmp($.attempt, 2) < 0))); R.increment(R.slot($, "attempt"), 1, true)) {
        c.tick();
        $.ctx = R.copy(c.f.stream_context_create(R.dict([
          "http", R.dict([
            "method", "GET",
            "header", R.copy($.headers),
            "timeout", R.copy(c.f.max(2, c.f.min(15, (R.num(R.int((R.lookup($.cfg, "selfy_timeout", true) ?? 4))) * R.num(2))))),
            "ignore_errors", true
          ])
        ])));
        $.resp = R.copy(c.f.file_get_contents($.url, false, $.ctx));
        if (R.bool((R.bool((R.bool(c.f.is_string($.resp)) && R.bool((R.cmp(c.f.strlen($.resp), 64) > 0)))) && R.bool(R.eq(c.f.substr($.resp, 0, 8), "\udc89PNG\r\n\u001a\n", true))))) {
          $.png_bytes = R.copy($.resp);
          break _loop4;
        }
        if (R.bool(R.eq($.attempt, 0, true))) {
          c.f.usleep(400000);
        }
      }
    } finally {
      if (R.bool($.slot_fp)) {
        c.f.flock($.slot_fp, c.constant("LOCK_UN"));
        c.f.fclose($.slot_fp);
      }
    }
    if (R.bool(!R.eq($.png_bytes, false, true))) {
      $.save_ext = "png";
      $.save_mime = "image/png";
      $.save_bytes = R.copy($.png_bytes);
      if (R.bool((R.bool(c.f.function_exists("imagecreatefromstring")) && R.bool(c.f.function_exists("imagescale"))))) {
        $.src_im = R.copy(c.f.imagecreatefromstring($.png_bytes));
        if (R.bool($.src_im)) {
          $.dst_im = R.copy(c.f.imagecreatetruecolor(260, 380));
          if (R.bool($.dst_im)) {
            c.f.imagealphablending($.dst_im, false);
            c.f.imagesavealpha($.dst_im, true);
            $.trans = R.copy(c.f.imagecolorallocatealpha($.dst_im, 0, 0, 0, 127));
            c.f.imagefilledrectangle($.dst_im, 0, 0, 260, 380, $.trans);
            c.f.imagecopyresampled($.dst_im, $.src_im, 0, 0, 0, 0, 260, 380, c.f.imagesx($.src_im), c.f.imagesy($.src_im));
            c.f.ob_start();
            if (R.bool(c.f.function_exists("imagewebp"))) {
              c.f.imagewebp($.dst_im, null, 86);
              $.save_ext = "webp";
              $.save_mime = "image/webp";
            } else {
              c.f.imagepng($.dst_im, null, 7);
            }
            $.scaled = R.copy(c.f.ob_get_clean());
            if (R.bool((R.bool(c.f.is_string($.scaled)) && R.bool((R.cmp(c.f.strlen($.scaled), 64) > 0))))) {
              $.save_bytes = R.copy($.scaled);
            }
            c.f.imagedestroy($.dst_im);
          }
          c.f.imagedestroy($.src_im);
        }
      }
      $.dest = R.copy(c.f.build_selfy_cache_path($.canonical, $.save_ext));
      $.dest_dir = R.copy(c.f.dirname($.dest));
      if (R.bool(!R.bool(c.f.is_dir($.dest_dir)))) {
        c.f.mkdir($.dest_dir, 511, true);
      }
      $.tmp = (R.str((R.str((R.str($.dest) + R.str("."))) + R.str(c.f.getmypid()))) + R.str(".tmp"));
      if (R.bool(!R.eq(c.f.file_put_contents($.tmp, $.save_bytes), false, true))) {
        c.f.rename($.tmp, $.dest);
      }
      if (R.bool(R.eq(c.f.random_int(1, 100), 1, true))) {
        $.max_bytes = R.copy(c.f.max(33554432, R.int((R.lookup($.cfg, "selfy_cache_max_bytes", true) ?? 314572800))));
        $.files = R.copy(c.f.glob((R.str($.cache_root) + R.str("/*/*.{webp,png}")), c.constant("GLOB_BRACE")));
        if (R.bool((R.bool(c.f.is_array($.files)) && R.bool((R.cmp(c.f.count($.files), 200) > 0))))) {
          $.total = 0;
          $.entries = R.record();
          const _loop5Source = $.files;
          _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
            c.tick();
            $.f = R.copy(_loop5Source[_loop5Key]);
            $.sz = R.int(c.f.filesize($.f));
            R.modify(R.slot($, "total"), "+", $.sz);
            R.child(R.slot($, "entries")).value = R.dict(["path", R.copy($.f), "size", R.copy($.sz), "atime", R.int(c.f.fileatime($.f))]);
          }
          if (R.bool((R.cmp($.total, $.max_bytes) > 0))) {
            c.f.usort(R.slot($, "entries"), function rule_closure_build_avatar_php_158(..._args) {
              const $ = R.bindArgs(R.scope(), _args, ["a","b"]);
              return R.cmp(R.at($.a, "atime"), R.at($.b, "atime"));
              return null;
            });
            const _loop6Source = $.entries;
            _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
              c.tick();
              $.ent = R.copy(_loop6Source[_loop6Key]);
              c.f.unlink(R.at($.ent, "path"));
              R.modify(R.slot($, "total"), "-", R.at($.ent, "size"));
              if (R.bool((R.cmp($.total, R.int((R.num($.max_bytes) * R.num(0.8)))) <= 0))) {
                break _loop6;
              }
            }
          }
        }
      }
      c.f.header((R.str("Content-Type: ") + R.str($.save_mime)));
      c.f.header("Cache-Control: public, max-age=31536000, immutable");
      c.f.header((R.str("ETag: ") + R.str($.etag)));
      c.emit($.save_bytes);
      c.exit(null);
    }
  }
  $.svg = R.copy(c.f.build_selfy_fallback_svg($.items, $.canonical));
  c.f.header("Content-Type: image/svg+xml; charset=utf-8");
  c.f.header((R.str("Cache-Control: ") + R.str((R.bool(R.eq($.selfy_url, "", true)) ? "public, max-age=86400" : "no-cache"))));
  if (R.bool(R.eq($.selfy_url, "", true))) {
    c.f.header((R.str("ETag: ") + R.str($.etag)));
  }
  c.emit($.svg);
  c.exit(null);
  return 1;
}
