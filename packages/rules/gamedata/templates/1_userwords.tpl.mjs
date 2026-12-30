// BUFFALO · gamedata/templates/1_userwords.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table align=\"center\">\n");
  if (R.bool(!R.bool(!R.bool($.udata)))) {
    c.emit("<tr>\n<td>⟪011670⟫</td>\n<td>\n<select id=\"nick\" name=\"nick\" onchange=\"var nicklabel=$('nick').options[$('nick').selectedIndex].getAttribute('comments');if(''!=nicklabel) $('nickcmt').innerHTML=nicklabel; else $('nickcmt').innerHTML='<br><br><br>';\">\n");
    if (R.bool(c.f.is_array(R.at($.nicksrev, "nicks")))) {
      const _loop1Source = R.at($.nicksrev, "nicks");
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.val = R.copy(_loop1Source[_loop1Key]);
        $.title_desc_tmp = R.copy(c.f.str_replace("\r", "<br>", R.at(R.at($.title_desc, $.val), "title")));
        c.emit("<option value=\"");
        c.emit($.val);
        c.emit("\"\n");
        if (R.bool(R.eq(R.at($.udata, "nick"), $.val))) {
          c.emit("selected\n");
        }
        c.emit(" comments=\"");
        c.emit($.title_desc_tmp);
        c.emit("\">");
        c.emit(R.at($.titles_list, $.val));
        c.emit("</option>\n");
      }
    }
    c.emit("</select>\n<span id=\"nickcmt\">⟪017227⟫<br><br><br></span>\n</td>\n</tr>\n");
    if (R.bool((R.bool(!R.bool(!R.bool($.t1_list))) && R.bool(!R.bool(!R.bool($.t2_list)))))) {
      c.emit("<tr>\n<td>⟪013209⟫</td>\n<td>\n<select name=\"club\">\n<optgroup label=\"⟪010102⟫\">\n");
      if (R.bool(c.f.is_array($.t2_list))) {
        const _loop2Source = $.t2_list;
        _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
          c.tick();
          $.key = R.copy(_loop2Source[_loop2Key]);
          c.emit("<option value=\"");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n");
        }
      }
      c.emit("</optgroup>\n<optgroup label=\"⟪010103⟫\">\n");
      if (R.bool(c.f.is_array($.t1_list))) {
        const _loop3Source = $.t1_list;
        _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
          c.tick();
          $.key = R.copy(_loop3Source[_loop3Key]);
          c.emit("<option value=\"");
          c.emit($.key);
          c.emit("\">");
          c.emit(R.at($.clubinfo, $.key));
          c.emit("</option>\n");
        }
      }
      c.emit("</optgroup>\n</select>\n⟪017389⟫<span class=\"lime\">⟪004359⟫</span>⟪017390⟫\n</td>\n</tr>\n");
    }
  }
  c.emit("<tr>\n<td>⟪011702⟫</td>\n<td><input size=\"30\" type=\"text\" name=\"motto\" maxlength=\"30\" value=\"");
  c.emit($.motto);
  c.emit("\">⟪017391⟫</td>\n</tr>\n<tr>\n<tr>\n<td>⟪017244⟫</td>\n<td><input size=\"30\" type=\"text\" name=\"killmsg\" maxlength=\"30\" value=\"");
  c.emit($.killmsg);
  c.emit("\">⟪017392⟫</td>\n</tr>\n<tr>\n<td>⟪003513⟫</td>\n<td><input size=\"30\" type=\"text\" name=\"lastword\" maxlength=\"30\" value=\"");
  c.emit($.lastword);
  c.emit("\">⟪017393⟫</td>\n</tr>\n</table> ");
  return 1;
}
