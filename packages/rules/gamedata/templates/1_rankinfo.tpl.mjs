// BUFFALO · gamedata/templates/1_rankinfo.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<TABLE border=\"0\" cellspacing=\"0\" cellpadding=\"0\">\n<TR height=\"20\">\n<TD class=\"b1\" width=\"30px\"><span>⟪016621⟫</span></TD>\n<TD class=\"b1\" width=\"45px\"><span>UID</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪011670⟫</span></TD>\n<TD class=\"b1\" width=\"95px\"><span>⟪011574⟫</span></TD>\n<TD class=\"b1\" width=\"35px\"><span>⟪011577⟫</span></TD>\n<TD class=\"b1\" width=\"80px\"><span>⟪011580⟫</span></TD>\n<TD class=\"b1\" style=\"maxwidth:120\"><span>⟪011702⟫</span></TD>\n<TD class=\"b1\" width=\"45px\"><span>⟪016622⟫</span></TD>\n<TD class=\"b1\" width=\"35px\"><span>⟪008732⟫</span></TD>\n<TD class=\"b1\" width=\"85px\"><span>⟪016623⟫</span></TD>\n<TD class=\"b1\" width=\"60px\"><span>⟪016624⟫</span></TD>\n<TD class=\"b1\" width=\"35px\"><span>⟪011765⟫</span></TD>\n<TD class=\"b1\" width=\"60px\"><span>⟪016625⟫</span></TD>\n</TR>\n");
  if (R.bool(c.f.is_array($.rankdata))) {
    const _loop1Source = $.rankdata;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.urdata = R.copy(_loop1Source[_loop1Key]);
      c.emit("<TR height=\"20\">\n<TD class=\"b2\"><span>\n");
      if (R.bool(R.eq(R.at($.urdata, "number"), 1))) {
        c.emit("<a title=\"⟪016627⟫\"><span class=\"red\">⟪016626⟫</span></a>\n");
      } else if (R.bool((R.cmp(R.at($.urdata, "number"), 10) <= 0))) {
        c.emit("<span class=\"yellow\">");
        c.emit(R.at($.urdata, "number"));
        c.emit("</span>\n");
      } else {
        c.emit(R.at($.urdata, "number"));
      }
      c.emit("</span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "uid"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "nickinfo"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span><u><a href=\"user_profile.php?playerID=");
      c.emit(R.at($.urdata, "username"));
      c.emit("\">");
      c.emit(R.at($.urdata, "username"));
      c.emit("</a></u></span></TD>\n<TD class=\"b3\"><span>\n");
      if (R.bool(R.at($.urdata, "gender"))) {
        c.emit(R.at($.sexinfo, R.at($.urdata, "gender")));
      } else {
        c.emit(R.at($.sexinfo, "0"));
      }
      c.emit("</span></TD>\n<TD class=\"b3\"><span><IMG src=\"img/");
      c.emit(R.at($.urdata, "img"));
      c.emit("\" width=\"70\" height=\"40\" border=\"0\" align=\"absmiddle\"></span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "motto"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span><span class=\"yellow\">");
      c.emit(R.at($.urdata, "credits"));
      c.emit("</span></span></TD>\n<TD class=\"b3\"><span><span class=\"yellow\">");
      c.emit(R.at($.urdata, "credits2"));
      c.emit("</span></span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "validgames"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "wingames"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "winrate"));
      c.emit("</span></TD>\n<TD class=\"b3\"><span>");
      c.emit(R.at($.urdata, "lastgame"));
      c.emit("</span></TD>\n</TR>\n");
    }
  }
  c.emit("</TABLE>\n");
  return 1;
}
