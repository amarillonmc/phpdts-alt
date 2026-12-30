// BUFFALO · gamedata/templates/1_songlist.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<input type=\"hidden\" id=\"mode\" name=\"mode\" value=\"command\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n<input type=\"hidden\" id=\"subcmd\" name=\"subcmd\" value=\"\">\n<input type=\"hidden\" id=\"subcmd2\" name=\"subcmd2\" value=\"\">\n⟪016978⟫<br><br>\n<select id=\"songkind\" name=\"songkind\" onchange=\"if(this.value){$('command').value='song';postCmd('gamecmd','command.php');this.disabled=true;}\">\n<option value=\"\">⟪016977⟫</option>\n");
  if (R.bool(c.f.is_array($.songlist))) {
    const _loop1Source = $.songlist;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.song = _loop1Key;
      $.cost = R.copy(_loop1Source[_loop1Key]);
      $.song_label = R.copy(c.f.htmlspecialchars($.song, c.constant("ENT_QUOTES"), "UTF-8"));
      c.emit("<option value=\"");
      c.emit($.song_label);
      c.emit("\">");
      c.emit($.song_label);
      c.emit("（");
      c.emit($.cost);
      c.emit("⟪011622⟫\n");
      if (R.bool((R.bool(c.f.in_array($.song, c.f.song_showcase_songs())) && R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "showcase_sung", true), $.song)))))) {
        c.emit("⟪016979⟫\n");
      }
      c.emit("）</option>\n");
    }
  }
  c.emit("</select>\n<input type=\"button\" class=\"cmdbutton\" value=\"⟪000046⟫\" onclick=\"$('command').value='menu';postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  return 1;
}
