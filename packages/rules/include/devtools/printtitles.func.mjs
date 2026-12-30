// BUFFALO · include/devtools/printtitles.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("print_titles_list", function rule_print_titles_list(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "checkstr"), R.slot(c.globals, "checkstr"));
      R.alias(R.slot($, "exit"), R.slot(c.globals, "exit"));
      c.include(c.f.config("achievement", 1), $, false, true);
      $.t_file = R.copy(c.f.config("titles", $.gamecfg));
      if (R.bool(!R.bool(c.f.file_exists($.t_file)))) {
        $.tarr = R.record();
        const _loop1Source = $.ach_list;
        _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
          c.tick();
          $.akey = _loop1Key;
          $.alist = R.copy(_loop1Source[_loop1Key]);
          if (R.bool(!R.bool(!R.bool(R.lookup($.alist, "title"))))) {
            const _loop2Source = R.at($.alist, "title");
            _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
              c.tick();
              $.at = R.copy(_loop2Source[_loop2Key]);
              if (R.bool(!R.bool(c.f.in_array($.at, $.tarr)))) {
                R.child(R.slot($, "tarr")).value = R.copy($.at);
              }
            }
          }
        }
        $.cont = "";
        $.cont = R.copy(c.f.str_replace("?>", "", c.f.str_replace("<?", "<?php", $.checkstr)));
        R.modify(R.slot($, "cont"), ".", (R.str((R.str("$titles = ") + R.str(c.f.var_export($.tarr, 1)))) + R.str(";\r\n?>")));
        c.f.writeover($.t_file, $.cont);
        c.f.chmod($.t_file, 511);
        c.emit((R.str("⟪018596⟫<br>") + R.str($.exit)));
      } else {
        c.emit((R.str(("⟪018597⟫" + R.str($.t_file) + "⟪018595⟫<br>")) + R.str($.exit)));
      }
      return null;
    } finally { R.release($); }
  });

  return 1;
}
