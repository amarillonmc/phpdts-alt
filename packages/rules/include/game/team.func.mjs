// BUFFALO · include/game/team.func.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.declare("teamcheck", function rule_teamcheck(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "teamcmd"), R.slot(c.globals, "teamcmd"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "team_sp"), R.slot(c.globals, "team_sp"));
      R.alias(R.slot($, "teamj_sp"), R.slot(c.globals, "teamj_sp"));
      R.alias(R.slot($, "teamID"), R.slot(c.globals, "teamID"));
      if (R.bool($.teamID)) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023944⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪023945⟫<br>")));
        $.mode = "command";
      } else if (R.bool((R.bool(R.eq($.teamcmd, "teammake")) && R.bool((R.cmp($.sp, $.team_sp) <= 0))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023946⟫<span class=\"yellow\">") + R.str($.team_sp))) + R.str("</span>⟪010349⟫<br>")));
        $.mode = "command";
      } else if (R.bool((R.bool(R.eq($.teamcmd, "teamjoin")) && R.bool((R.cmp($.sp, $.teamj_sp) <= 0))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023947⟫<span class=\"yellow\">") + R.str($.teamj_sp))) + R.str("</span>⟪010349⟫<br>")));
        $.mode = "command";
      } else {
        $.mode = "team";
      }
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("teammake", function rule_teammake(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tID","tPass","tIcon"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "teamID"), R.slot(c.globals, "teamID"));
      R.alias(R.slot($, "teamPass"), R.slot(c.globals, "teamPass"));
      R.alias(R.slot($, "teamIcon"), R.slot(c.globals, "teamIcon"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "noitm"), R.slot(c.globals, "noitm"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "team_sp"), R.slot(c.globals, "team_sp"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      $.max_tIcon = 12;
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023948⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(!R.bool($.tID)) || R.bool(!R.bool($.tPass))))) {
        R.modify(R.slot($, "log"), ".", "⟪023949⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp(c.f.strlen($.tID), 20) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023950⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp(c.f.strlen($.tPass), 20) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023951⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.tID, $.noitm))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023952⟫<span class=\"red\">") + R.str($.tID))) + R.str("</span>⟪023953⟫<br>")));
        $.mode = "command";
        return null;
      }
      if (R.bool($.teamID)) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023944⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪023945⟫<br>")));
      } else if (R.bool((R.cmp($.sp, $.team_sp) <= 0))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023946⟫<span class=\"yellow\">") + R.str($.team_sp))) + R.str("</span>⟪010349⟫<br>")));
      } else {
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          if (R.bool(c.f.is_string($.clbpara))) {
            $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
          }
          if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
            $.clbpara = R.record();
          }
        }
        if (R.bool(!R.bool((R.lookup($.clbpara, "achvars") != null)))) {
          R.child(R.slot($, "clbpara"), "achvars").value = R.record();
        }
        if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "achvars", true), "team")))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "team").value = 1;
        }
        $.result = R.copy($.db.query(("SELECT pid FROM " + R.str($.tablepre) + "players WHERE teamID='" + R.str($.tID) + "'")));
        if (R.bool($.db.num_rows($.result))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪000647⟫<span class=\"yellow\">") + R.str($.tID))) + R.str("</span>⟪023954⟫<br>")));
        } else {
          if (R.bool(!R.bool(c.f.in_array($.tIcon, c.f.range(0, $.max_tIcon))))) {
            $.tIcon = R.copy(c.f.rand(0, $.max_tIcon));
          }
          $.teamID = R.copy($.tID);
          $.teamPass = R.copy($.tPass);
          $.teamIcon = R.copy($.tIcon);
          R.modify(R.slot($, "sp"), "-", $.team_sp);
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023955⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪025703⟫<br>")));
          c.f.addnews($.now, "teammake", $.teamID, $.name, $.nick);
        }
        $.mode = "command";
        return null;
      }
      return null;
    } finally { R.release($); }
  });
  c.declare("teamjoin", function rule_teamjoin(..._args) {
    const $ = R.bindArgs(R.scope(), _args, ["tID","tPass"]);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "teamID"), R.slot(c.globals, "teamID"));
      R.alias(R.slot($, "teamPass"), R.slot(c.globals, "teamPass"));
      R.alias(R.slot($, "teamIcon"), R.slot(c.globals, "teamIcon"));
      R.alias(R.slot($, "db"), R.slot(c.globals, "db"));
      R.alias(R.slot($, "tablepre"), R.slot(c.globals, "tablepre"));
      R.alias(R.slot($, "noitm"), R.slot(c.globals, "noitm"));
      R.alias(R.slot($, "sp"), R.slot(c.globals, "sp"));
      R.alias(R.slot($, "team_sp"), R.slot(c.globals, "team_sp"));
      R.alias(R.slot($, "teamj_sp"), R.slot(c.globals, "teamj_sp"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "teamlimit"), R.slot(c.globals, "teamlimit"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "clbpara"), R.slot(c.globals, "clbpara"));
      if (R.bool((R.cmp($.gamestate, 40) >= 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023956⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.bool(!R.bool($.tID)) || R.bool(!R.bool($.tPass))))) {
        R.modify(R.slot($, "log"), ".", "⟪023949⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp(c.f.strlen($.tID), 20) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023950⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool((R.cmp(c.f.strlen($.tPass), 20) > 0))) {
        R.modify(R.slot($, "log"), ".", "⟪023951⟫<br>");
        $.mode = "command";
        return null;
      }
      if (R.bool(R.eq($.tID, $.noitm))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023952⟫<span class=\"red\">") + R.str($.tID))) + R.str("</span>⟪023953⟫<br>")));
        $.mode = "command";
        return null;
      }
      if (R.bool($.teamID)) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023944⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪023945⟫<br>")));
      } else if (R.bool((R.cmp($.sp, $.teamj_sp) <= 0))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023947⟫<span class=\"yellow\">") + R.str($.teamj_sp))) + R.str("</span>⟪010349⟫<br>")));
      } else {
        if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
          if (R.bool(c.f.is_string($.clbpara))) {
            $.clbpara = R.copy(c.f.json_decode($.clbpara, true));
          }
          if (R.bool(!R.bool(c.f.is_array($.clbpara)))) {
            $.clbpara = R.record();
          }
        }
        if (R.bool(!R.bool((R.lookup($.clbpara, "achvars") != null)))) {
          R.child(R.slot($, "clbpara"), "achvars").value = R.record();
        }
        if (R.bool(!R.bool(R.lookup(R.lookup($.clbpara, "achvars", true), "team")))) {
          R.child(R.child(R.slot($, "clbpara"), "achvars"), "team").value = 1;
        }
        $.result = R.copy($.db.query(("SELECT teamPass,teamIcon FROM " + R.str($.tablepre) + "players WHERE teamID='" + R.str($.tID) + "'")));
        if (R.bool(!R.bool($.db.num_rows($.result)))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪000647⟫<span class=\"yellow\">") + R.str($.tID))) + R.str("</span>⟪023957⟫<br>")));
        } else if (R.bool((R.cmp($.db.num_rows($.result), $.teamlimit) >= 0))) {
          R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪000647⟫<span class=\"yellow\">") + R.str($.tID))) + R.str("</span>⟪023958⟫<br>")));
        } else {
          $.teaminfo = R.copy($.db.fetch_array($.result));
          if (R.bool(R.eq($.tPass, R.at($.teaminfo, "teamPass")))) {
            $.teamID = R.copy($.tID);
            $.teamPass = R.copy($.tPass);
            $.teamIcon = R.copy(R.at($.teaminfo, "teamIcon"));
            R.modify(R.slot($, "sp"), "-", $.teamj_sp);
            R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023959⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪025703⟫<br>")));
            c.f.addnews($.now, "teamjoin", $.teamID, $.name, $.nick);
          } else {
            R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023960⟫<span class=\"yellow\">") + R.str($.tID))) + R.str("</span>⟪025703⟫<br>")));
          }
        }
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  c.declare("teamquit", function rule_teamquit(..._args) {
    const $ = R.bindArgs(R.scope(), _args, []);
    try {
      R.alias(R.slot($, "log"), R.slot(c.globals, "log"));
      R.alias(R.slot($, "mode"), R.slot(c.globals, "mode"));
      R.alias(R.slot($, "teamID"), R.slot(c.globals, "teamID"));
      R.alias(R.slot($, "teamPass"), R.slot(c.globals, "teamPass"));
      R.alias(R.slot($, "now"), R.slot(c.globals, "now"));
      R.alias(R.slot($, "name"), R.slot(c.globals, "name"));
      R.alias(R.slot($, "gamestate"), R.slot(c.globals, "gamestate"));
      R.alias(R.slot($, "nick"), R.slot(c.globals, "nick"));
      if (R.bool((R.bool($.teamID) && R.bool((R.cmp($.gamestate, 40) < 0))))) {
        R.modify(R.slot($, "log"), ".", (R.str((R.str("⟪023961⟫<span class=\"yellow\">") + R.str($.teamID))) + R.str("</span>⟪025703⟫<br>")));
        c.f.addnews($.now, "teamquit", $.teamID, $.name, $.nick);
        $.teamID = R.copy(($.teamPass = ""));
      } else {
        R.modify(R.slot($, "log"), ".", "⟪023962⟫<br>");
      }
      $.mode = "command";
      return null;
      return null;
    } finally { R.release($); }
  });
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  return 1;
}
