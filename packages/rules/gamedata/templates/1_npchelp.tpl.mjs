// BUFFALO · gamedata/templates/1_npchelp.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("<style>\n.portrait-preview {position:relative; display:inline-block;}\n.portrait-preview .icona {display:none; position:absolute; top:-40px; left:-5px; z-index:20;}\n.portrait-preview:hover .icona, .portrait-preview:focus .icona {display:block;}\n</style>\n");
  if (R.bool(!R.bool(!R.bool($.help_ruleset_id)))) {
    c.emit("<p><span class=\"evergreen\">⟪016208⟫");
    c.emit($.help_ruleset_name);
    c.emit("⟪016209⟫ NPC ⟪016210⟫ <a href=\"help.php#guide-23\"><u>>>⟪013332⟫<<</u></a>⟪025703⟫</span></p>\n");
  }
  if (R.bool(R.eq($.help_ruleset_id, "FCG", true))) {
    c.emit("<p><span class=\"yellow\">⟪016211⟫</span></p>\n");
  } else if (R.bool(R.eq($.help_ruleset_id, "RAIDCAGEDBIRD", true))) {
    c.emit("<p><span class=\"lime\">⟪016212⟫</span>⟪025705⟫<br>\n⟪016214⟫ 48 ⟪016215⟫ 12 ⟪016216⟫ 10 ⟪016217⟫<span class=\"red b\">⟪014344⟫</span>⟪016213⟫</p>\n");
    if (R.bool(c.f.is_array($.ty13))) {
      const _loop1Source = $.ty13;
      _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
        c.tick();
        $.vkind = _loop1Key;
        $.kind = R.copy(_loop1Source[_loop1Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
  }
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "1", true), "sub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "88", true), "sub"))))))) {
    c.emit("<p><span class=\"lime\">⟪016218⟫</span>⟪025705⟫</p>\n⟪016228⟫NPC⟪016229⟫<span class=\"yellow\">⟪016219⟫</span>⟪016220⟫<span class=\"yellow\">⟪016221⟫</span>⟪016222⟫<span class=\"yellow\">⟪016223⟫</span>⟪016224⟫<span class=\"yellow\">⟪016225⟫</span>⟪016226⟫<br>\n⟪016230⟫NPC⟪016231⟫<span class=\"lime\">⟪016227⟫</span>⟪025703⟫<br>\n⟪016232⟫BOSS NPC⟪016233⟫<br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty1))) {
      const _loop2Source = $.ty1;
      _loop2: for (const _loop2Key of R.keys(_loop2Source)) {
        c.tick();
        $.vkind = _loop2Key;
        $.kind = R.copy(_loop2Source[_loop2Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
  }
  if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "5", true), "asub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "6", true), "asub")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "9", true), "asub"))))))) {
    c.emit("⟪016232⟫BOSS NPC⟪016235⟫NPC⟪016236⟫<span class=\"yellow\">⟪015774⟫</span>⟪016234⟫<br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty2))) {
      const _loop3Source = $.ty2;
      _loop3: for (const _loop3Key of R.keys(_loop3Source)) {
        c.tick();
        $.vkind = _loop3Key;
        $.kind = R.copy(_loop3Source[_loop3Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool($.help_ending_v2)) {
    c.emit("<p><span class=\"lime\">⟪016237⟫</span>⟪025705⟫<br>\n⟪013413⟫<span class=\"yellow\">⟪000491⟫</span>⟪016238⟫<br>\n1. ⟪000486⟫<span class=\"yellow\">⟪013352⟫</span>⟪016239⟫<span class=\"lime\">HOROU、ORIHIME、SAYA</span>⟪016251⟫ID⟪016252⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty7_ibis'))\" value=\"⟪016253⟫\" type=\"button\"><br>\n2. ⟪000486⟫<span class=\"yellow\">⟪013359⟫</span>⟪016240⟫<span class=\"ltcrimson\">⟪016241⟫</span>⟪016242⟫<span class=\"yellow\">⟪016243⟫</span>⟪016244⟫<span class=\"ltcrimson\">⟪013363⟫</span>⟪001951⟫<span class=\"clan\">⟪000492⟫</span>⟪016254⟫·⟪016255⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty34'))\" value=\"⟪016256⟫\" type=\"button\">\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty2a'))\" value=\"⟪016257⟫ ⟪000491⟫&⟪000492⟫\" type=\"button\"><br>\n<span class=\"grey\">⟪016245⟫ <a href=\"help.php#guide-23\"><u>⟪016246⟫</u></a>⟪016247⟫</span>\n</p>\n<dialog id=\"ty7_ibis\">\n<p><span class=\"lime b\">⟪016248⟫HOROU / ORIHIME / SAYA⟪016249⟫</span></p>\n<p>⟪016250⟫</p>\n<br>\n");
    if (R.bool(c.f.is_array($.ty7_ibis))) {
      const _loop4Source = $.ty7_ibis;
      _loop4: for (const _loop4Key of R.keys(_loop4Source)) {
        c.tick();
        $.vkind = _loop4Key;
        $.kind = R.copy(_loop4Source[_loop4Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty7_ibis'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty7_ibis'))\">\n</dialog>\n<dialog id=\"ty34\">\n<p><span class=\"lime b\">⟪016258⟫</span></p>\n<p>⟪016259⟫</p>\n<br>\n");
    if (R.bool(c.f.is_array($.ty34))) {
      const _loop5Source = $.ty34;
      _loop5: for (const _loop5Key of R.keys(_loop5Source)) {
        c.tick();
        $.vkind = _loop5Key;
        $.kind = R.copy(_loop5Source[_loop5Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty34'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty34'))\">\n</dialog>\n<dialog id=\"ty2a\">\n<p><span class=\"lime b\">⟪016261⟫·⟪000490⟫ ⟪000491⟫ & ⟪000492⟫ ⟪016262⟫</span></p>\n<p>⟪016263⟫</p>\n<br>\n");
    if (R.bool(c.f.is_array($.ty2a))) {
      const _loop6Source = $.ty2a;
      _loop6: for (const _loop6Key of R.keys(_loop6Source)) {
        c.tick();
        $.vkind = _loop6Key;
        $.kind = R.copy(_loop6Source[_loop6Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty2a'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty2a'))\">\n</dialog>\n<br>\n\n<p><span class=\"lime\">⟪016264⟫</span>⟪025705⟫<br>\n⟪016274⟫ 34 ⟪016275⟫<span class=\"yellow\">⟪013372⟫</span>⟪016265⟫<span class=\"lime\">⟪016266⟫</span>⟪016267⟫<span class=\"yellow\">⟪013368⟫</span>⟪016276⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty36'))\" value=\"⟪016277⟫\" type=\"button\"><br>\n⟪016278⟫<span class=\"yellow\">⟪013376⟫</span>⟪016268⟫<span class=\"clan\">⟪016269⟫</span>⟪016270⟫<span class=\"yellow\">⟪011153⟫</span>⟪016271⟫<span class=\"ltcrimson\">⟪005307⟫</span>⟪016279⟫\n</p>\n<dialog id=\"ty36\">\n<p><span class=\"lime b\">⟪016272⟫</span></p>\n<p>⟪016273⟫</p>\n<br>\n");
    if (R.bool(c.f.is_array($.ty36))) {
      const _loop7Source = $.ty36;
      _loop7: for (const _loop7Key of R.keys(_loop7Source)) {
        c.tick();
        $.vkind = _loop7Key;
        $.kind = R.copy(_loop7Source[_loop7Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty36'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty36'))\">\n</dialog>\n<br>\n");
  } else if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "19", true), "asub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "7", true), "asub_classic"))))))) {
    c.emit("<p>⟪016280⟫\n");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "7", true), "asub_classic"))))) {
      c.emit("<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty7_classic'))\" value=\"⟪016281⟫\" type=\"button\">\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "19", true), "asub"))))) {
      c.emit("<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty2a'))\" value=\"⟪016282⟫BOSS ⟪000491⟫&⟪000492⟫\" type=\"button\">\n");
    }
    c.emit("</p>\n");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "7", true), "asub_classic"))))) {
      c.emit("<dialog id=\"ty7_classic\">\n<p><span class=\"lime b\">⟪016283⟫</span></p>\n<p>⟪016284⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty7_classic))) {
        const _loop8Source = $.ty7_classic;
        _loop8: for (const _loop8Key of R.keys(_loop8Source)) {
          c.tick();
          $.vkind = _loop8Key;
          $.kind = R.copy(_loop8Source[_loop8Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty7_classic'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty7_classic'))\">\n</dialog>\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "19", true), "asub"))))) {
      c.emit("<dialog id=\"ty2a\">\n<p><span class=\"lime b\">⟪000490⟫ ⟪000491⟫&⟪000492⟫ ⟪016262⟫</span></p>\n<p>⟪016285⟫&⟪016286⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty2a))) {
        const _loop9Source = $.ty2a;
        _loop9: for (const _loop9Key of R.keys(_loop9Source)) {
          c.tick();
          $.vkind = _loop9Key;
          $.kind = R.copy(_loop9Source[_loop9Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty2a'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty2a'))\">\n</dialog>\n");
    }
    c.emit("<br>\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "11", true), "asub"))))) {
    c.emit("<p><span class=\"lime\">⟪016287⟫</span>⟪025705⟫</p>\n⟪016228⟫NPC⟪016300⟫<span class=\"yellow\">⟪016288⟫</span>⟪016289⟫<span class=\"yellow\">⟪016290⟫</span>⟪016291⟫<span class=\"yellow\">⟪016292⟫</span>⟪016293⟫<br>⟪016294⟫<br>\n⟪016301⟫NPC⟪016302⟫<span class=\"lime\">⟪016295⟫</span>⟪016296⟫<span class=\"lime\">⟪016297⟫</span>⟪016298⟫<span class=\"yellow\">⟪015773⟫</span>⟪016299⟫<br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty3))) {
      const _loop10Source = $.ty3;
      _loop10: for (const _loop10Key of R.keys(_loop10Source)) {
        c.tick();
        $.vkind = _loop10Key;
        $.kind = R.copy(_loop10Source[_loop10Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "90", true), "sub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "92", true), "sub"))))))) {
    c.emit("<p><span class=\"lime\">⟪016303⟫</span>⟪025705⟫</p>\n⟪016310⟫<span class=\"yellow\">⟪016304⟫</span>⟪016305⟫<br>\n⟪016311⟫<span class=\"lime\">⟪016306⟫</span>⟪016307⟫<span class=\"lime\">⟪016308⟫</span>⟪016309⟫<br>\n⟪016232⟫NPC⟪016233⟫<br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty4))) {
      const _loop11Source = $.ty4;
      _loop11: for (const _loop11Key of R.keys(_loop11Source)) {
        c.tick();
        $.vkind = _loop11Key;
        $.kind = R.copy(_loop11Source[_loop11Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
    if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "93", true), "asub")))) && R.bool(!R.eq($.help_ruleset_id, "RAIDCAGEDBIRD", true))))) {
      c.emit("⟪016319⟫<span class=\"yellow\">⟪016312⟫</span>⟪016313⟫<span class=\"yellow\">⟪016314⟫</span>⟪016315⟫<span class=\"lime\">⟪016316⟫</span>⟪016320⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty13'))\" value=\"⟪016321⟫\" type=\"button\"><br>\n<dialog id=\"ty13\">\n<p><span class=\"lime b\">⟪016317⟫</span>⟪025705⟫</p>\n<p>⟪016318⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty13))) {
        const _loop12Source = $.ty13;
        _loop12: for (const _loop12Key of R.keys(_loop12Source)) {
          c.tick();
          $.vkind = _loop12Key;
          $.kind = R.copy(_loop12Source[_loop12Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty13'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty13'))\">\n</dialog>\n<br>\n");
    }
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "2", true), "asub"))))) {
      c.emit("⟪016322⟫NPC⟪016323⟫NPC⟪016324⟫<br>\n<br>\n");
      if (R.bool(c.f.is_array($.ty5))) {
        const _loop13Source = $.ty5;
        _loop13: for (const _loop13Key of R.keys(_loop13Source)) {
          c.tick();
          $.vkind = _loop13Key;
          $.kind = R.copy(_loop13Source[_loop13Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<br>\n");
    }
  }
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "14", true), "sub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "4", true), "sub"))))))) {
    c.emit("<p><span class=\"lime\">⟪016325⟫</span>⟪025705⟫</p>\n⟪016334⟫<span class=\"yellow\">⟪016326⟫</span>⟪016327⟫<span class=\"yellow\">⟪016328⟫</span>⟪016329⟫<span class=\"yellow\">⟪016330⟫</span>⟪016331⟫ <a href=\"help.php#guide-23\"><u>⟪016332⟫</u></a> ⟪016333⟫<br>\n");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "14", true), "esub"))))) {
      c.emit("<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty6e'))\" value=\"⟪016339⟫\" type=\"button\"><br>\n<dialog id=\"ty6e\">\n<p><span class=\"lime b\">⟪016335⟫</span>⟪025705⟫</p>\n<p>⟪016336⟫<span class=\"yellow b\">⟪016337⟫</span>⟪016338⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty6e))) {
        const _loop14Source = $.ty6e;
        _loop14: for (const _loop14Key of R.keys(_loop14Source)) {
          c.tick();
          $.vkind = _loop14Key;
          $.kind = R.copy(_loop14Source[_loop14Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty6e'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty6e'))\">\n</dialog>\n");
    }
    c.emit("<br>\n");
    if (R.bool(c.f.is_array($.ty6))) {
      const _loop15Source = $.ty6;
      _loop15: for (const _loop15Key of R.keys(_loop15Source)) {
        c.tick();
        $.vkind = _loop15Key;
        $.kind = R.copy(_loop15Source[_loop15Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "89", true), "asub"))))) {
    c.emit("<p><span class=\"lime\">⟪016340⟫</span>⟪025705⟫</p>\n⟪016345⟫NPC⟪016346⟫<span class=\"yellow\">⟪016341⟫</span>⟪016342⟫<span class=\"spitem\">⟪016343⟫</span>⟪016344⟫<br>\n");
    if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "89", true), "esub"))))) {
      c.emit("<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty11e'))\" value=\"⟪016349⟫NPC⟪005657⟫\" type=\"button\"><br>\n<dialog id=\"ty11e\">\n<p><span class=\"lime b\">⟪016347⟫</span>⟪025705⟫</p>\n<p>⟪016348⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty11e))) {
        const _loop16Source = $.ty11e;
        _loop16: for (const _loop16Key of R.keys(_loop16Source)) {
          c.tick();
          $.vkind = _loop16Key;
          $.kind = R.copy(_loop16Source[_loop16Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty11e'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty11e'))\">\n</dialog>\n");
    }
    c.emit("<br>\n");
    if (R.bool(c.f.is_array($.ty11))) {
      const _loop17Source = $.ty11;
      _loop17: for (const _loop17Key of R.keys(_loop17Source)) {
        c.tick();
        $.vkind = _loop17Key;
        $.kind = R.copy(_loop17Source[_loop17Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "13", true), "asub"))))) {
    c.emit("<p><span class=\"lime\">⟪016350⟫</span>⟪025705⟫</p>\n⟪016356⟫NPC⟪016357⟫NPC⟪016358⟫<span class=\"yellow\">⟪016351⟫</span>⟪016352⟫<br>\n⟪016359⟫<span class=\"yellow\">⟪016353⟫</span><br>\n⟪016360⟫<span class=\"yellow\">⟪016354⟫</span><br>\n⟪016361⟫<span class=\"yellow\">⟪016355⟫</span><br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty7))) {
      const _loop18Source = $.ty7;
      _loop18: for (const _loop18Key of R.keys(_loop18Source)) {
        c.tick();
        $.vkind = _loop18Key;
        $.kind = R.copy(_loop18Source[_loop18Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "15", true), "asub"))))) {
    c.emit("<p><span class=\"lime\">⟪016362⟫</span>⟪025705⟫</p>\n⟪016370⟫<span class=\"yellow\">⟪016363⟫</span>⟪016364⟫<br>\n⟪016371⟫NPC⟪016372⟫<span class=\"yellow\">⟪016365⟫</span>⟪016366⟫<span class=\"yellow\">⟪016367⟫</span>⟪025703⟫<br>\n<span class=\"yellow\">⟪016368⟫</span>⟪016369⟫<br>\n<br>\n");
    if (R.bool(c.f.is_array($.ty8))) {
      const _loop19Source = $.ty8;
      _loop19: for (const _loop19Key of R.keys(_loop19Source)) {
        c.tick();
        $.vkind = _loop19Key;
        $.kind = R.copy(_loop19Source[_loop19Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<br>\n");
  }
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "25", true), "asub"))))) {
    c.emit("<p><span class=\"lime\">⟪016373⟫</span>⟪025705⟫</p>\n⟪016375⟫NPC⟪016376⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty25a'))\" value=\"⟪016377⟫\" type=\"button\">\n<br>\n<dialog id=\"ty25a\">\n<p><span class=\"lime b\">⟪016374⟫</span></p>\n<br>\n");
    if (R.bool(c.f.is_array($.ty25a))) {
      const _loop20Source = $.ty25a;
      _loop20: for (const _loop20Key of R.keys(_loop20Source)) {
        c.tick();
        $.vkind = _loop20Key;
        $.kind = R.copy(_loop20Source[_loop20Key]);
        c.include(c.f.template("npcinfohelp"), $, false, false);
      }
    }
    c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty25a'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty25a'))\">\n</dialog>\n<br>\n");
  }
  if (R.bool((R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "22", true), "sub")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "21", true), "sub")))))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "24", true), "sub"))))))) {
    if (R.bool($.help_ending_v2)) {
      c.emit("<p><span class=\"lime\">⟪016378⟫</span>⟪025705⟫<br>\n⟪000323⟫ TORONTO ⟪005769⟫ YELLOWKNIFE ⟪016391⟫ 34 ⟪016392⟫<span class=\"yellow\">⟪016379⟫</span>⟪016380⟫<br>\n⟪016393⟫ 34 ⟪016394⟫ <a href=\"help.php#guide-23\"><u>⟪016381⟫</u></a>⟪016395⟫\n<input class=\"cmdbutton\" onclick=\"showModalDialog($('ty_valhalla'))\" value=\"⟪016396⟫/⟪002855⟫/⟪016397⟫\" type=\"button\">\n</p>\n<dialog id=\"ty_valhalla\">\n<p><span class=\"lime b\">⟪016382⟫ / ⟪002855⟫ / ⟪003332⟫ ⟪016383⟫ & ⟪016384⟫ RuleSet）⟪025705⟫</span></p>\n<p><b>⟪016382⟫</b>⟪016385⟫/ACFUN⟪016386⟫<br>\n<b>⟪002855⟫</b>⟪016387⟫90%⟪016388⟫2000⟪016389⟫<br>\n<b>⟪003332⟫</b>⟪016390⟫</p>\n<br>\n");
      if (R.bool(c.f.is_array($.ty9))) {
        const _loop21Source = $.ty9;
        _loop21: for (const _loop21Key of R.keys(_loop21Source)) {
          c.tick();
          $.vkind = _loop21Key;
          $.kind = R.copy(_loop21Source[_loop21Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      if (R.bool(c.f.is_array($.ty10))) {
        const _loop22Source = $.ty10;
        _loop22: for (const _loop22Key of R.keys(_loop22Source)) {
          c.tick();
          $.vkind = _loop22Key;
          $.kind = R.copy(_loop22Source[_loop22Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      if (R.bool(c.f.is_array($.ty12))) {
        const _loop23Source = $.ty12;
        _loop23: for (const _loop23Key of R.keys(_loop23Source)) {
          c.tick();
          $.vkind = _loop23Key;
          $.kind = R.copy(_loop23Source[_loop23Key]);
          c.include(c.f.template("npcinfohelp"), $, false, false);
        }
      }
      c.emit("<input class=\"cmdbutton\" onclick=\"closeDialog($('ty_valhalla'))\" value=\"⟪016260⟫\" type=\"button\">\n<img class=\"dialog-background\" src=\"img/profile.gif\" onclick=\"closeDialog($('ty_valhalla'))\">\n</dialog>\n<br>\n");
    } else {
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "22", true), "sub"))))) {
        c.emit("<p><span class=\"lime\">⟪016398⟫</span>⟪025705⟫</p>\n⟪016401⟫ACFUN⟪016402⟫NPC⟪016403⟫<span class=\"yellow\">⟪016399⟫</span>⟪016400⟫<br>\n<br>\n");
        if (R.bool(c.f.is_array($.ty9))) {
          const _loop24Source = $.ty9;
          _loop24: for (const _loop24Key of R.keys(_loop24Source)) {
            c.tick();
            $.vkind = _loop24Key;
            $.kind = R.copy(_loop24Source[_loop24Key]);
            c.include(c.f.template("npcinfohelp"), $, false, false);
          }
        }
        c.emit("<br>\n");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "21", true), "sub"))))) {
        c.emit("<p><span class=\"lime\">⟪016404⟫</span>⟪025705⟫</p>\n⟪016409⟫10000⟪016410⟫<span class=\"yellow\">⟪016405⟫</span>⟪016406⟫<span class=\"yellow\">⟪016407⟫</span>⟪016408⟫<br>\n<br>\n");
        if (R.bool(c.f.is_array($.ty10))) {
          const _loop25Source = $.ty10;
          _loop25: for (const _loop25Key of R.keys(_loop25Source)) {
            c.tick();
            $.vkind = _loop25Key;
            $.kind = R.copy(_loop25Source[_loop25Key]);
            c.include(c.f.template("npcinfohelp"), $, false, false);
          }
        }
        c.emit("<br>\n");
      }
      if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "24", true), "sub"))))) {
        c.emit("<p><span class=\"lime\">⟪016411⟫</span>⟪025705⟫</p>\n⟪016414⟫ GE900+ ⟪016415⟫<a href=\"https://bbs.brdts.online/?thread-10.htm\">⟪016412⟫</a>⟪016413⟫<br>\n<br>\n");
        if (R.bool(c.f.is_array($.ty12))) {
          const _loop26Source = $.ty12;
          _loop26: for (const _loop26Key of R.keys(_loop26Source)) {
            c.tick();
            $.vkind = _loop26Key;
            $.kind = R.copy(_loop26Source[_loop26Key]);
            c.include(c.f.template("npcinfohelp"), $, false, false);
          }
        }
        c.emit("<br>\n");
      }
    }
  }
  return 1;
}
