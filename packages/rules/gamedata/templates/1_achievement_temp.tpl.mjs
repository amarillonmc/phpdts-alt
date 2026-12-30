// BUFFALO · gamedata/templates/1_achievement_temp.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<table>\n<tr>\n    \n");
  $.alvl = R.copy((R.bool(R.eq(R.at($.cpl, $.aid), 999)) ? R.at(R.at($.alist, $.aid), "lvl") : R.at($.cpl, $.aid)));
  $.rlvl = R.copy((R.bool(R.eq(R.at($.cpl, $.aid), 999)) ? (R.num(R.at(R.at($.alist, $.aid), "lvl")) - R.num(1)) : R.at($.cpl, $.aid)));
  c.emit("    <td>\n        \n");
  if (R.bool(c.f.file_exists((R.str((R.str((R.str((R.str("img/ach/") + R.str($.aid))) + R.str("_"))) + R.str($.alvl))) + R.str(".png"))))) {
    c.emit("            <!-- ⟪011283⟫ -->\n            <img src=\"img/ach/");
    c.emit($.aid);
    c.emit("_");
    c.emit($.alvl);
    c.emit(".png\">\n        \n");
  } else if (R.bool(c.f.file_exists((R.str((R.str((R.str((R.str("img/ach/") + R.str($.aid))) + R.str("_"))) + R.str($.rlvl))) + R.str(".png"))))) {
    c.emit("            <!-- ⟪011284⟫ -->\n            <img src=\"img/ach/");
    c.emit($.aid);
    c.emit("_");
    c.emit($.rlvl);
    c.emit(".png\">\n        \n");
  } else if (R.bool((R.bool($.alvl) && R.bool(c.f.file_exists((R.str((R.str("img/ach/") + R.str($.aid))) + R.str(".gif"))))))) {
    c.emit("            <!-- ⟪011285⟫ -->\n            <img src=\"img/ach/");
    c.emit($.aid);
    c.emit(".gif\">\n        \n");
  } else {
    c.emit("            <!-- ⟪011286⟫ -->\n            \n");
    if (R.bool(!R.bool(!R.bool($.alvl)))) {
      c.emit("                \n");
      if (R.bool(c.f.file_exists((R.str((R.str("img/ach/") + R.str($.tid))) + R.str("_D.png"))))) {
        c.emit("                    <img src=\"img/ach/");
        c.emit($.tid);
        c.emit("_D.png\">\n                \n");
      } else {
        c.emit("                    <img src=\"img/ach/D.gif\">\n                \n");
      }
      c.emit("            \n");
    } else {
      c.emit("                \n");
      if (R.bool(c.f.file_exists((R.str((R.str("img/ach/") + R.str($.tid))) + R.str("_N.png"))))) {
        c.emit("                    <img src=\"img/ach/");
        c.emit($.tid);
        c.emit("_N.png\">\n                \n");
      } else {
        c.emit("                    <img src=\"img/ach/N.gif\">\n                \n");
      }
      c.emit("            \n");
    }
    c.emit("        \n");
  }
  c.emit("    </td>\n    <td class=\"ach_cont\">\n        <!-- ⟪011287⟫ -->\n        <span class=\"ach_title\">\n        \n");
  if (R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.alist, $.aid, true), "name", true), $.alvl)))) {
    c.emit("        <b>");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "name"), $.rlvl));
    c.emit("</b>\n        \n");
  } else {
    c.emit("        <b>");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "name"), $.alvl));
    c.emit("</b>\n        \n");
  }
  c.emit("        </span>\n        \n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.alist, $.aid, true), "lvldesc", true), $.alvl))))) {
    c.emit("            <!-- ⟪011288⟫ -->\n            ");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "lvlname"), $.alvl));
    c.emit("        \n");
  } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.alist, $.aid, true), "lvldesc", true), $.rlvl))))) {
    c.emit("            ");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "lvlname"), $.rlvl));
    c.emit("        \n");
  } else {
    c.emit("            <!-- ⟪011289⟫ -->\n            \n");
    if (R.bool(R.eq($.alvl, R.at(R.at($.alist, $.aid), "lvl")))) {
      c.emit("                <span class=\"lime\">[⟪011239⟫]</span>\n            \n");
    } else if (R.bool(!R.bool(!R.bool($.alvl)))) {
      c.emit("                <span class=\"clan\">[⟪011241⟫]</span>\n            \n");
    } else {
      c.emit("                <span class=\"red\">[⟪011240⟫]</span>\n            \n");
    }
    c.emit("        \n");
  }
  c.emit("        <br>\n        <!-- ⟪011290⟫ -->\n        <font color=\"yellow\">\n        \n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.alist, $.aid, true), "request")))) && R.bool(!R.bool(c.f.is_array(R.at(R.at($.alist, $.aid), "request"))))))) {
    c.emit("                \n");
    $.areq = R.copy(R.at(R.at($.alist, $.aid), "request"));
    $.areq = R.copy(c.f.str_replace("[:request:]", R.at($.prc, $.aid), $.areq));
    c.emit("                ");
    c.emit($.areq);
    c.emit(" \n        \n");
  } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.alist, $.aid, true), "request", true), $.alvl))))) {
    c.emit("                \n");
    $.areq = R.copy(R.at(R.at(R.at($.alist, $.aid), "request"), $.alvl));
    $.areq = R.copy(c.f.str_replace("[:request:]", R.at($.prc, $.aid), $.areq));
    c.emit("                ");
    c.emit($.areq);
    c.emit(" \n        \n");
  } else if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup(R.lookup($.alist, $.aid, true), "request", true), $.rlvl))))) {
    c.emit("                \n");
    $.areq = R.copy(R.at(R.at(R.at($.alist, $.aid), "request"), $.rlvl));
    $.areq = R.copy(c.f.str_replace("[:request:]", R.at($.prc, $.aid), $.areq));
    c.emit("                ");
    c.emit($.areq);
    c.emit(" \n        \n");
  } else if (R.bool(R.eq($.alvl, R.at(R.at($.alist, $.aid), "lvl")))) {
    c.emit("                ⟪011471⟫");
    c.emit(R.at($.prc, $.aid));
    c.emit("⟪000574⟫\n        \n");
  } else {
    c.emit("                ⟪011472⟫");
    c.emit(R.at($.prc, $.aid));
    c.emit("⟪000574⟫\n        \n");
  }
  c.emit("        </font>\n        <br>\n        <!-- ⟪011293⟫ -->\n        <font color=\"olive\">\n            ⟪011266⟫\n            \n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.alist, $.aid, true), "talent"))))) {
    c.emit("                ⟪011473⟫ ");
    c.emit(R.at(R.at($.alist, $.aid), "talent"));
    c.emit("⟪011474⟫\n            \n");
  }
  c.emit("            \n");
  if (R.bool(R.at(R.at(R.at($.alist, $.aid), "c1"), $.rlvl))) {
    c.emit("                ⟪011294⟫");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "c1"), $.rlvl));
    c.emit("            \n");
  }
  c.emit("            \n");
  if (R.bool(R.at(R.at(R.at($.alist, $.aid), "c2"), $.rlvl))) {
    c.emit("                ⟪008732⟫");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "c2"), $.rlvl));
    c.emit("            \n");
  }
  c.emit("            \n");
  if (R.bool(R.at(R.at(R.at($.alist, $.aid), "title"), $.rlvl))) {
    c.emit("                <span class=\"evergreen\">⟪011295⟫ ");
    c.emit(R.at(R.at(R.at($.alist, $.aid), "title"), $.rlvl));
    c.emit("</span>\n            \n");
  }
  c.emit("        </font>\n        <br>\n        <!-- ⟪011296⟫ -->\n        ");
  c.emit(R.at(R.at(R.at($.alist, $.aid), "desc"), $.rlvl));
  c.emit(" \n</td>\n</tr>\n</table>\n");
  return 1;
}
