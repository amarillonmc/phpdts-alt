// BUFFALO · gamedata/templates/1_sp_inf.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪017050⟫<br>\n\n<input type=\"hidden\" name=\"mode\" value=\"special\">\n<input type=\"radio\" name=\"command\" id=\"menu\" value=\"menu\" checked><a onclick=sl('menu'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool((R.bool((R.bool((R.bool((R.bool(!R.eq(c.f.strpos($.inf, "h"), false, true)) || R.bool(!R.eq(c.f.strpos($.inf, "b"), false, true)))) || R.bool(!R.eq(c.f.strpos($.inf, "a"), false, true)))) || R.bool(!R.eq(c.f.strpos($.inf, "f"), false, true)))) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infA\" value=\"infA\"><a onclick=sl('infA'); href=\"javascript:void(0);\" ><span class=\"red\">⟪017051⟫</span></a><br>\n");
  }
  if (R.bool(!R.eq(c.f.strpos($.inf, "b"), false, true))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infb\" value=\"infb\"><a onclick=sl('infb'); href=\"javascript:void(0);\" >⟪016543⟫");
    c.emit(R.at($.infinfo, "b"));
    c.emit("<span class=\"red\">⟪017052⟫</span>⟪016542⟫</a><br>\n");
  }
  if (R.bool(!R.eq(c.f.strpos($.inf, "h"), false, true))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infh\" value=\"infh\"><a onclick=sl('infh'); href=\"javascript:void(0);\" >⟪016543⟫");
    c.emit(R.at($.infinfo, "h"));
    c.emit("<span class=\"red\">⟪017052⟫</span>⟪016542⟫</a><br>\n");
  }
  if (R.bool(!R.eq(c.f.strpos($.inf, "a"), false, true))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infa\" value=\"infa\"><a onclick=sl('infa'); href=\"javascript:void(0);\" >⟪016543⟫");
    c.emit(R.at($.infinfo, "a"));
    c.emit("<span class=\"red\">⟪017052⟫</span>⟪016542⟫</a><br>\n");
  }
  if (R.bool(!R.eq(c.f.strpos($.inf, "f"), false, true))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"inff\" value=\"inff\"><a onclick=sl('inff'); href=\"javascript:void(0);\" >⟪016543⟫");
    c.emit(R.at($.infinfo, "f"));
    c.emit("<span class=\"red\">⟪017052⟫</span>⟪016542⟫</a><br>\n");
  }
  if (R.bool((R.bool(!R.eq(c.f.strpos($.inf, "p"), false, true)) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infp\" value=\"infp\"><a onclick=sl('infp'); href=\"javascript:void(0);\" >⟪001220⟫");
    c.emit(R.at($.exdmginf, "p"));
    c.emit("⟪001369⟫</a><br>\n");
  }
  if (R.bool((R.bool(!R.eq(c.f.strpos($.inf, "u"), false, true)) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infu\" value=\"infu\"><a onclick=sl('infu'); href=\"javascript:void(0);\" >⟪001220⟫");
    c.emit(R.at($.exdmginf, "u"));
    c.emit("⟪001369⟫</a><br>\n");
  }
  if (R.bool((R.bool(!R.eq(c.f.strpos($.inf, "i"), false, true)) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infi\" value=\"infi\"><a onclick=sl('infi'); href=\"javascript:void(0);\" >⟪001220⟫");
    c.emit(R.at($.exdmginf, "i"));
    c.emit("⟪001369⟫</a><br>\n");
  }
  if (R.bool((R.bool(!R.eq(c.f.strpos($.inf, "e"), false, true)) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infe\" value=\"infe\"><a onclick=sl('infe'); href=\"javascript:void(0);\" >⟪001220⟫");
    c.emit(R.at($.exdmginf, "e"));
    c.emit("⟪001369⟫</a><br>\n");
  }
  if (R.bool((R.bool(!R.eq(c.f.strpos($.inf, "w"), false, true)) && R.bool(R.eq($.club, 16))))) {
    c.emit("<input type=\"radio\" name=\"command\" id=\"infw\" value=\"infw\"><a onclick=sl('infw'); href=\"javascript:void(0);\" >⟪001220⟫");
    c.emit(R.at($.exdmginf, "w"));
    c.emit("⟪001369⟫</a><br>\n");
  }
  c.emit(" \n\n");
  return 1;
}
