// BUFFALO · gamedata/templates/1_sp_pbomb.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("“<span class=\"yellow\">⟪017053⟫</span>⟪017054⟫<span class=\"lime\">⟪017055⟫</span>、<span class=\"lime\">⟪011927⟫</span>、<span class=\"lime\">⟪017056⟫</span>⟪017057⟫<span class=\"yellow\">⟪017058⟫</span>⟪017059⟫<span class=\"yellow\">⟪007681⟫</span>⟪017060⟫<span class=\"lime\">⟪016424⟫</span>⟪017061⟫<span class=\"yellow\">⟪017062⟫</span>⟪017063⟫<span class=\"yellow\">⟪017064⟫</span>⟪025703⟫<br>\n⟪017065⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"sp_pbomb\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n\n<input type=\"button\" class=\"cmdbutton\" onclick=\"$('command').value='YES';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017066⟫\">\n\n<input type=\"button\" class=\"cmdbutton\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪000046⟫\">\n\n");
  return 1;
}
