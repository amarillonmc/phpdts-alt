// BUFFALO · gamedata/templates/1_sp_skpts.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪016725⟫<span class=\"lime\">");
  c.emit($.skillpoint);
  c.emit("</span>⟪016726⟫<br>\n⟪017088⟫ <br>\n<TABLE border=\"0\" cellSpacing=0 cellPadding=0 height=100% width=100%>\n<tr>\n<TD class=b1 width=\"40\"><span>⟪011680⟫</span></TD>\n<TD class=b1><span>⟪017086⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪017087⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪011537⟫</span></TD>\n</tr>\n\n<input type=\"hidden\" name=\"mode\" value=\"sp_skpts\">\n<input type=\"hidden\" id=\"command\" name=\"command\" value=\"menu\">\n");
  if (R.bool(!R.eq($.club, 17))) {
    c.emit("<tr>\n<td class=b1><span>⟪001280⟫</span></td>\n<td class=b3><span>\n");
    if (R.bool(R.eq($.club, 13))) {
      c.emit("⟪005539⟫<span class=\"yellow\">+6</span>\n");
    } else {
      c.emit("⟪005539⟫<span class=\"yellow\">+3</span>\n");
    }
    c.emit("</span></td>\n<td class=b3><span class=\"lime\">1</span></td>\n<td class=b3>\n");
    if (R.bool((R.cmp($.skillpoint, 1) >= 0))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='clubbasic1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
    }
    c.emit("</td>\n</tr>\n\n<tr>\n<td class=b1><span>⟪001285⟫</span></td>\n<td class=b3><span>\n");
    if (R.bool(R.eq($.club, 14))) {
      c.emit("⟪010456⟫<span class=\"yellow\">+9</span><br>⟪010457⟫<span class=\"yellow\">+12</span>\n");
    } else {
      c.emit("⟪010456⟫<span class=\"yellow\">+4</span><br>⟪010457⟫<span class=\"yellow\">+6</span>\n");
    }
    c.emit("</span></td>\n<td class=b3><span class=\"lime\">1</span></td>\n<td class=b3>\n");
    if (R.bool((R.cmp($.skillpoint, 1) >= 0))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='clubbasic2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
    }
    c.emit("</td>\n</tr>\n");
  }
  c.emit("<tr>\n<td class=b1><span>⟪001220⟫</span></td>\n<td class=b3><span>\n⟪017089⟫<br>\n⟪017090⟫\n</span></td>\n<td class=b3><span class=\"lime\">1</span></td>\n<td class=b3>\n");
  if (R.bool((R.cmp($.skillpoint, 1) >= 0))) {
    c.emit("<input type=\"button\" onclick=\"$('command').value='clubbasic3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001220⟫\">\n");
  } else {
    c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001220⟫\">\n");
  }
  c.emit("</td>\n</tr>\n");
  if (R.bool(c.f.is_array($.p12))) {
    const _loop1Source = $.p12;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.key = _loop1Key;
      $.value = R.copy(_loop1Source[_loop1Key]);
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 1))) {
        c.emit("<tr>\n<td class=b1><span>⟪001293⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017091⟫*<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdef"));
          c.emit("%</span>⟪017092⟫<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017091⟫*<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newdef"));
          c.emit("%</span>(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdef"));
          c.emit("%)⟪017096⟫2000⟪000340⟫\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 2))) {
        c.emit("<tr>\n<td class=b1><span>⟪017097⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017098⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curatt"));
          c.emit("%</span>⟪017099⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%</span>⟪017100⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdec"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017098⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newatt"));
          c.emit("%</span>⟪017101⟫(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curatt"));
          c.emit("%)⟪017102⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpro"));
          c.emit("%</span>⟪017103⟫(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%)⟪017104⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newdec"));
          c.emit("%</span>(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdec"));
          c.emit("%)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 3))) {
        c.emit("<tr>\n<td class=b1><span>⟪017105⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017106⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curacc"));
          c.emit("%</span>⟪017107⟫<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017106⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newacc"));
          c.emit("%</span>⟪017101⟫(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curacc"));
          c.emit("%)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 4))) {
        c.emit("<tr>\n<td class=b1><span>⟪017108⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017109⟫/⟪017110⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017109⟫/⟪017110⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpro"));
          c.emit("%</span>(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 7))) {
        c.emit("<tr>\n<td class=b1><span>⟪001372⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017111⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017111⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpro"));
          c.emit("%</span>(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill7';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 8))) {
        c.emit("<tr>\n<td class=b1><span>⟪001393⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017112⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curatt"));
          c.emit("%</span>⟪017113⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curfluc"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017112⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newatt"));
          c.emit("%</span>⟪017114⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curatt"));
          c.emit("%</span>⟪017115⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newfluc"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curfluc"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill8';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 5))) {
        c.emit("<tr>\n<td class=b1><span>⟪001426⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017117⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curacc"));
          c.emit("%</span>⟪017107⟫<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017117⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newacc"));
          c.emit("%</span>⟪017101⟫(⟪017095⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curacc"));
          c.emit("%)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 6))) {
        c.emit("<tr>\n<td class=b1><span>⟪017118⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017119⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%</span>⟪017120⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cureff"));
          c.emit("⟪001971⟫</span>⟪017121⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro2"));
          c.emit("%</span>⟪017122⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdmg"));
          c.emit("%</span>⟪017123⟫<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017119⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpro"));
          c.emit("%</span>⟪017124⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro"));
          c.emit("%</span>⟪017125⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "neweff"));
          c.emit("⟪001971⟫</span>⟪017126⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cureff"));
          c.emit("⟪001971⟫</span>⟪017127⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpro2"));
          c.emit("%</span>⟪017128⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpro2"));
          c.emit("%</span>⟪017129⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newdmg"));
          c.emit("%</span>⟪017130⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curdmg"));
          c.emit("%</span>)⟪025703⟫\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 9))) {
        c.emit("<tr>\n<td class=b1><span>⟪017131⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017132⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curhid"));
          c.emit("%</span>⟪017133⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curact"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017132⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newhid"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curhid"));
          c.emit("%</span>⟪017134⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newact"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curact"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill9';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 10))) {
        c.emit("<tr>\n<td class=b1><span>⟪017135⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017136⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curmis"));
          c.emit("%</span>⟪017137⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpic"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017136⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newmis"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curmis"));
          c.emit("%</span>⟪017138⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newpic"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curpic"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill10';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 11))) {
        c.emit("<tr>\n<td class=b1><span>⟪007662⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017132⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curhid"));
          c.emit("%</span>⟪017133⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curact"));
          c.emit("%</span>⟪017139⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curcnt"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017132⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newhid"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curhid"));
          c.emit("%</span>⟪017134⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newact"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curact"));
          c.emit("%</span>⟪017140⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newcnt"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curcnt"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill11';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 12))) {
        c.emit("<tr>\n<td class=b1><span>⟪017141⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017142⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curmis"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017142⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newmis"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curmis"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill12';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 13))) {
        c.emit("<tr>\n<td class=b1><span>⟪001501⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017143⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curles"));
          c.emit("%</span>⟪017144⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curcnt"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017143⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newles"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curles"));
          c.emit("%</span>⟪017145⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newcnt"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "curcnt"));
          c.emit("%</span>)\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill13';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 14))) {
        c.emit("<tr>\n<td class=b1><span>⟪017146⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017147⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "wdmgdown"));
          c.emit("%</span>⟪017148⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "dmgdown"));
          c.emit("%</span>⟪017149⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "rpdec"));
          c.emit("%</span>(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017147⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newwdmgdown"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "wdmgdown"));
          c.emit("%</span>⟪017150⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newdmgdown"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "dmgdown"));
          c.emit("%</span>)⟪025706⟫\n⟪017151⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newrpdec"));
          c.emit("%</span>⟪017116⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "rpdec"));
          c.emit("%</span>)⟪025703⟫\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill14';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
      if (R.bool(R.eq(R.at($.skarr, (R.str("learn") + R.str($.key))), 15))) {
        c.emit("<tr>\n<td class=b1><span>⟪017152⟫</span></td>\n<td class=b3><span>\n");
        if (R.bool(R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("⟪017153⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "rpdmgr"));
          c.emit("%</span>。(<span class=\"yellow\">⟪017093⟫</span>)\n");
        } else {
          c.emit("(<span class=\"yellow\">⟪016814⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "lv"));
          c.emit("⟪017094⟫");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"));
          c.emit("⟪008144⟫</span>)<br>\n⟪017154⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "newrpdmgr"));
          c.emit("%</span>⟪017155⟫<span class=\"yellow\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "rpdmgr"));
          c.emit("%</span>)⟪025706⟫\n");
        }
        c.emit("</span></td>\n<td class=b3>\n");
        if (R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))) {
          c.emit("<span class=\"lime\">");
          c.emit(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost"));
          c.emit("</span>\n");
        } else {
          c.emit($.nosta);
        }
        c.emit("</td>\n<td class=b3>\n");
        if (R.bool((R.bool((R.cmp($.skillpoint, R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "cost")) >= 0)) && R.bool(!R.eq(R.at(R.at($.skarr, (R.str("sk") + R.str($.key))), "nextlv"), (-R.num(1))))))) {
          c.emit("<input type=\"button\" onclick=\"$('command').value='clubskill15';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪001078⟫\">\n");
        } else {
          c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪001078⟫\">\n");
        }
        c.emit("</td>\n</tr>\n");
      }
    }
  }
  c.emit("</table>\n<br>\n");
  if (R.bool((R.bool(R.eq($.club, 18)) && R.bool((R.cmp(R.at($.skarr, "learn"), 0) > 0))))) {
    c.emit("⟪017156⟫<span class=\"yellow\">");
    c.emit(R.at($.skarr, "learn"));
    c.emit("</span>⟪017157⟫<br>\n⟪017159⟫ <br>\n\n<TABLE border=\"0\" cellSpacing=0 cellPadding=0 height=100% width=100%>\n<tr>\n<TD class=b1 width=\"80\"><span>⟪017158⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪011680⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪000600⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪011537⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪011680⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪000600⟫</span></TD>\n<TD class=b1 width=\"40\"><span>⟪011537⟫</span></TD>\n</tr>\n\n<tr>\n<td class=b3><span>⟪003265⟫</span></td>\n<td class=b1><span>⟪001293⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs1"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs1cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs1cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs1"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs1';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪017097⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs2"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs2cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs2cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs2"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs2';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003254⟫</span></td>\n<td class=b1><span>⟪017105⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs3"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs3cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs3cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs3"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs3';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪017108⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs4"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs4cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs4cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs4"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs4';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003256⟫</span></td>\n<td class=b1><span>⟪001426⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs5"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs5cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs5cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs5"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs5';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪017118⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs6"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs6cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs6cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs6"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs6';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003255⟫</span></td>\n<td class=b1><span>⟪001372⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs7"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs7cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs7cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs7"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs7';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪001393⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs8"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs8cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs8cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs8"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs8';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003257⟫</span></td>\n<td class=b1><span>⟪017131⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs9"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs9cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs9cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs9"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs9';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪017135⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs10"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs10cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs10cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs10"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs10';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003258⟫</span></td>\n<td class=b1><span>⟪007662⟫</span></td>\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs11"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs11cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs11cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs11"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs11';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n<td class=b1><span>⟪017141⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs12"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs12cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs12cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs12"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs12';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n\n<tr>\n<td class=b3><span>⟪003261⟫</span></td>\n<td class=b1><span>⟪001501⟫</span></td>\n\n<td class=b3>\n");
    if (R.bool(!R.eq(R.at($.skarr, "rs13"), 1))) {
      c.emit("<span class=\"lime\">");
      c.emit(R.at($.skarr, "rs13cost"));
      c.emit("</span>\n");
    } else {
      c.emit($.nosta);
    }
    c.emit("</td>\n<td class=b3>\n");
    if (R.bool((R.bool((R.cmp($.skillpoint, R.at($.skarr, "rs13cost")) >= 0)) && R.bool(!R.eq(R.at($.skarr, "rs13"), 1))))) {
      c.emit("<input type=\"button\" onclick=\"$('command').value='learnrs13';postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪017160⟫\">\n");
    } else {
      c.emit("<input type=\"button\" disabled=\"true\" value=\"⟪017160⟫\">\n");
    }
    c.emit("</td>\n\n</tr>\n</table>\n<br>\n");
  }
  c.emit("<input type=\"button\" class=\"cmdbutton\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\" value=\"⟪000046⟫\">\n\n");
  return 1;
}
