// BUFFALO · gamedata/templates/1_help.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.include(c.f.template("header"), $, false, false);
  c.emit("<div class=\"subtitle\">⟪013175⟫</div>\n\n<HR>\n\n<nav class=\"bf-guide-index\"><strong>⟪013184⟫</strong><a href=\"#guide-0\">⟪013185⟫</a><a href=\"#guide-1\">⟪013186⟫</a><a href=\"#guide-2\">⟪013187⟫</a><a href=\"#guide-3\">⟪013188⟫</a><a href=\"#guide-4\">⟪013189⟫</a><a href=\"#guide-5\">⟪013190⟫</a><a href=\"#guide-6\">⟪013191⟫</a><a href=\"#guide-7\">⟪013192⟫</a><a href=\"#guide-8\">⟪011590⟫</a><a href=\"#guide-9\">⟪011591⟫</a><a href=\"#guide-10\">⟪013193⟫</a><a href=\"#guide-11\">⟪011575⟫</a><a href=\"#guide-12\">⟪001193⟫</a><a href=\"#guide-13\">⟪013194⟫</a><a href=\"#guide-14\">⟪013195⟫</a><a href=\"#guide-15\">⟪013196⟫</a><a href=\"#guide-16\">⟪013197⟫</a><a href=\"#guide-17\">⟪013198⟫</a><a href=\"#guide-18\">⟪013199⟫</a><a href=\"#guide-19\">⟪011939⟫</a><a href=\"#guide-20\">⟪013200⟫</a><a href=\"#guide-21\">⟪013201⟫</a><a href=\"#guide-22\">⟪013202⟫</a><a href=\"#guide-23\">⟪013203⟫</a><a href=\"#guide-24\">⟪013204⟫</a><a href=\"#guide-25\">⟪013205⟫</a><a href=\"#guide-26\">⟪013206⟫</a><a href=\"#guide-27\">⟪013207⟫</a></nav>\n\n<HR>\n");
  c.include(c.f.template("skillhelp"), $, false, false);
  c.emit("<div class=\"help-body\" align=\"left\" style=\"text-align: left; PADDING-LEFT: 2em;PADDING-right: 2em\">\n");
  if (R.bool(!R.bool(!R.bool($.help_ruleset_id)))) {
    c.emit("<p><span class=\"evergreen b\">⟪013211⟫</span>⟪013212⟫<span class=\"yellow b\">「");
    c.emit($.help_ruleset_name);
    c.emit("」</span>⟪013213⟫ <a href=\"help.php#guide-23\"><u>>>⟪013214⟫<<</u></a>⟪025703⟫</p>\n");
  }
  c.emit("<p><span class=\"subtitle2\">⟪013215⟫</span></p>\n<p>⟪013216⟫<br>\n⟪013293⟫<span class=\"yellow\">⟪013217⟫PHPDTS / ACFUN⟪013218⟫</span>⟪025703⟫</p>\n<p>⟪013219⟫<span class=\"lime\">⟪013220⟫</span>⟪013221⟫<br>\n⟪013294⟫ <span class=\"yellow\">TORONTO ～ YELLOWKNIFE</span> ⟪013222⟫ <span class=\"clan\">FCG⟪r00030⟫⟪r99999⟫AN:OTHER⟪013223⟫</span> ⟪013224⟫ <a href=\"help.php#guide-23\"><u>>>⟪013214⟫<<</u></a>⟪013225⟫<br>\n⟪013295⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-0\"><span class=\"subtitle2\">⟪013226⟫</span></a></p>\n<DIV align=\"left\" class=FAQ>⟪013227⟫<BR>\n<DL>\n<DT>⟪013296⟫\n<DD>⟪013228⟫<br>\n⟪013297⟫<span class=\"yellow\">⟪013229⟫</span>⟪013230⟫<span class=\"yellow\">⟪013231⟫</span>⟪013232⟫<span class=\"clan\">⟪013233⟫</span>⟪013234⟫<span class=\"lime\">⟪013235⟫</span>⟪013236⟫<br>\n⟪013298⟫ <span class=\"yellow\">Ctrl+F</span> ⟪013299⟫\n<DT>⟪013300⟫\n<DD>⟪013237⟫<kbd class=\"bf-guide-command\">⟪013238⟫</kbd> ⟪013239⟫<kbd class=\"bf-guide-command\">⟪002734⟫</kbd>⟪013240⟫<br>\n⟪013301⟫15⟪013302⟫/⟪013303⟫/⟪013304⟫<span class=\"yellow\">⟪013241⟫</span>⟪013242⟫<br>\n⟪013305⟫<span class=\"red\">⟪013243⟫</span>⟪013306⟫\n<DT>⟪013307⟫\n<DD>⟪013244⟫<kbd class=\"bf-guide-command\">⟪001978⟫</kbd>⟪013245⟫<kbd class=\"bf-guide-command\">⟪011848⟫</kbd>⟪013246⟫<br>\n⟪013308⟫0⟪013309⟫<span class=\"yellow\">⟪013247⟫</span>⟪013310⟫\n<DT>⟪013311⟫\n<DD>⟪013248⟫<span class=\"yellow\">⟪007727⟫</span>⟪013249⟫<span class=\"yellow\">⟪011969⟫</span>⟪013250⟫NPC/⟪013251⟫QUEST⟪013252⟫<span class=\"lime\">⟪013253⟫</span>⟪013254⟫<br>\n<span class=\"yellow\">⟪013255⟫</span>⟪013256⟫ <a href=\"fireseed_shop.php\"><u>&gt;&gt;⟪012998⟫</u></a> ⟪013312⟫ RuleSet ⟪013313⟫/⟪013314⟫/⟪013315⟫NPC⟪013316⟫\n<DT>⟪013317⟫\n<DD>⟪013257⟫<span class=\"yellow\">⟪013258⟫</span>⟪013259⟫<span class=\"yellow\">⟪013260⟫</span>⟪013261⟫<span class=\"yellow\">⟪013262⟫</span>⟪025703⟫<br>\n⟪013318⟫\n<DT>⟪013319⟫/⟪013320⟫\n<DD>⟪013263⟫<span class=\"yellow\">⟪013264⟫</span>⟪025703⟫<br>\n⟪013321⟫<span class=\"yellow\">⟪013265⟫</span>⟪013266⟫<br>\n⟪013322⟫<span class=\"ltcrimson\">⟪013267⟫</span>⟪013323⟫180⟪013324⟫60⟪013325⟫\n</DL>\n</DIV>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-1\"><span class=\"subtitle2\">⟪013268⟫</span></a></p>\n<p>\n⟪013326⟫<span class=\"yellow b\">⟪013269⟫</span>⟪013270⟫<br>\n⟪013327⟫/⟪013328⟫<kbd class=\"bf-guide-command\">⟪010991⟫</kbd>⟪025703⟫<br><br>\n⟪013329⟫<span class=\"yellow b\">⟪013271⟫</span>⟪013272⟫<br>\n1. <span class=\"yellow\">⟪013273⟫</span>⟪013274⟫<span class=\"lime\">⟪013275⟫</span>⟪013276⟫<br>\n2. <span class=\"yellow\">⟪013277⟫</span>⟪013278⟫<span class=\"lime\">⟪013279⟫</span>⟪013280⟫<br>\n3. <span class=\"yellow\">⟪013281⟫</span>⟪013282⟫<br>\n4. <span class=\"yellow\">⟪013283⟫</span>⟪013284⟫ <span class=\"lime\">⟪013285⟫</span>⟪013286⟫/⟪013287⟫ <span class=\"lime\">⟪013288⟫</span>⟪013289⟫<span class=\"yellow\">⟪013290⟫</span>⟪025703⟫<br><br><details class=\"bf-guide-picture\"><summary>⟪q00007⟫</summary><figure><figcaption>⟪q00008⟫</figcaption><img loading=\"lazy\" decoding=\"async\" lang=\"zh-Hans\" src=\"img/help/help0.gif\" alt=\"\"></figure></details><br><br>\n⟪013330⟫<kbd class=\"bf-guide-command\">" + (c.options.extensions?.entryCaption?.(c) ?? "⟪011508⟫") + "</kbd>⟪013291⟫<br>\n</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-2\"><span class=\"subtitle2\">⟪013292⟫</span></a></p>\n<p>\n");
  if (R.bool(R.eq($.help_ruleset_id, "RAIDCAGEDBIRD", true))) {
    c.emit("<span class=\"lime\">⟪013331⟫</span>⟪025705⟫<br>\n⟪013333⟫RAID⟪013334⟫<br>\n⟪013335⟫ <a href=\"help.php#guide-23\"><u>>>⟪013332⟫<<</u></a>⟪025703⟫<br>\n");
  } else if (R.bool((R.bool(!R.bool(!R.bool($.help_ruleset_id))) && R.bool(!R.bool($.help_ending_v2))))) {
    c.emit("<span class=\"lime\">⟪013336⟫</span>⟪025705⟫<br>\n⟪013337⟫<span class=\"yellow\">「");
    c.emit($.help_ruleset_name);
    c.emit("」</span>⟪013338⟫<br>\n⟪013345⟫ <span class=\"yellow\">YELLOWKNIFE / ⟪010605⟫ / ⟪013339⟫</span>⟪013340⟫ <span class=\"clan\">FCG / AN:OTHER / ⟪013341⟫ / ⟪013342⟫</span>⟪013343⟫ <a href=\"help.php#guide-23\"><u>>>⟪013214⟫<<</u></a>⟪013344⟫<br><br>\n");
  }
  if (R.bool(!R.eq($.help_ruleset_id, "RAIDCAGEDBIRD", true))) {
    c.emit("<span class=\"lime\">⟪013346⟫</span>⟪025705⟫<br>\n<span class=\"yellow b\">⟪013347⟫</span>⟪013348⟫<br><br>\n\n<span class=\"lime\">⟪013349⟫</span>⟪025705⟫<br>\n⟪013409⟫<br><br>\n\n<span class=\"yellow b\">⟪013350⟫</span>⟪025705⟫<br>\n⟪013410⟫PC⟪013411⟫ → ⟪013412⟫ BOSS <span class=\"yellow\">⟪000491⟫</span>⟪013351⟫<span class=\"yellow\">⟪013352⟫</span>⟪013353⟫<span class=\"lime\">HOROU⟪r00030⟫⟪r99999⟫ORIHIME⟪r00030⟫⟪r99999⟫SAYA</span>⟪013354⟫<span class=\"yellow\">⟪013355⟫</span>⟪013356⟫<br>\n<span class=\"grey\">⟪013357⟫</span><br><br>\n\n<span class=\"ltcrimson b\">⟪013358⟫</span>⟪025705⟫<br>\n⟪013413⟫<span class=\"yellow\">⟪000491⟫</span>⟪q00026⟫<span class=\"ltcrimson\">⟪013359⟫</span>⟪013360⟫<span class=\"yellow\">⟪013361⟫</span>⟪013362⟫<span class=\"ltcrimson\">⟪013363⟫</span>⟪013364⟫<span class=\"clan\">⟪000492⟫</span>⟪013365⟫<span class=\"yellow\">⟪013355⟫</span>⟪013366⟫<br><br>\n\n<span class=\"clan b\">⟪013367⟫</span>⟪025705⟫<br>\n⟪013414⟫<span class=\"yellow\">⟪013368⟫</span>⟪013369⟫<span class=\"lime\">⟪013370⟫</span>⟪013371⟫<span class=\"yellow\">⟪013372⟫</span>⟪013373⟫ <span class=\"yellow\">⟪013374⟫</span>⟪013375⟫<span class=\"clan\">⟪013376⟫</span>⟪025703⟫<br>\n⟪013415⟫<span class=\"yellow\">⟪013377⟫</span>⟪013378⟫ <span class=\"yellow\">⟪013379⟫</span>⟪013380⟫<span class=\"clan\">⟪013381⟫</span>⟪013382⟫<span class=\"yellow\">⟪011153⟫</span>⟪013383⟫<span class=\"yellow\">⟪013384⟫</span>⟪013385⟫<br><br>\n\n<span class=\"gold b\">⟪013386⟫</span>⟪025705⟫<br>\n⟪013416⟫<span class=\"lime\">⟪013387⟫</span>⟪013388⟫<span class=\"ltcrimson\">⟪013389⟫</span>⟪013390⟫<span class=\"yellow\">⟪013391⟫</span>⟪013392⟫<span class=\"yellow\">⟪013393⟫</span>⟪013394⟫<span class=\"gold\">⟪013395⟫</span>⟪013396⟫<span class=\"gold\">⟪013397⟫</span>⟪013398⟫<br><br>\n\n<span class=\"lime\">⟪013399⟫</span>⟪025705⟫<br>\n- <span class=\"yellow\">⟪013400⟫</span>⟪013401⟫<br>\n- <span class=\"yellow\">⟪013402⟫</span>⟪013403⟫<br>\n- <span class=\"yellow\">⟪013404⟫</span>⟪013405⟫·⟪013406⟫ 7/7 ⟪013407⟫<br>\n- <span class=\"grey\">⟪013408⟫</span>\n");
  }
  c.emit("</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-3\"><span class=\"subtitle2\">⟪013417⟫</span></a></p>\n<p>⟪013418⟫<br>\n⟪013430⟫ 3 ⟪013431⟫<span class=\"yellow\">⟪013419⟫</span>⟪025703⟫<br>\n⟪013432⟫ RuleSet⟪013433⟫ 2011⟪r00030⟫⟪r99999⟫298SP4 ⟪013434⟫<span class=\"yellow\">⟪013420⟫</span>⟪013421⟫<span class=\"red\">⟪013422⟫</span>⟪013423⟫ <span class=\"yellow\">⟪013424⟫</span>⟪013425⟫<br><br>\n⟪013435⟫<span class=\"yellow\">⟪013426⟫</span>⟪013427⟫<span class=\"yellow\">⟪013428⟫</span>⟪013429⟫<br><br>\n⟪013436⟫NPC⟪013437⟫ <span class=\"yellow\">");
  c.emit($.deathlimit);
  c.emit("</span>⟪013438⟫<span class=\"yellow\">⟪013439⟫</span>⟪025703⟫<br>\n⟪013626⟫<span class=\"yellow\">⟪013440⟫</span>⟪q00025⟫<span class=\"yellow\">⟪013441⟫</span>⟪q00025⟫<span class=\"yellow\">⟪013442⟫</span>⟪q00025⟫<span class=\"yellow\">⟪013443⟫</span>⟪013444⟫<br><br>\n⟪013627⟫1⟪013628⟫<span class=\"yellow\">⟪013445⟫</span>⟪013446⟫<span class=\"yellow\">⟪013447⟫</span>⟪013448⟫<span class=\"red\">⟪013449⟫</span>⟪013450⟫<br>\n<span class=\"grey\">⟪013451⟫</span></p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-4\"><span class=\"subtitle2\">⟪013452⟫</span></a></p>\n<p>⟪013453⟫<span class=\"yellow\">⟪013454⟫</span>⟪013455⟫<span class=\"clan\">⟪013456⟫</span>⟪013457⟫<span class=\"lime\">⟪013458⟫</span>）⟪025703⟫<br><br>\n⟪013629⟫<br>\n<span class=\"yellow b\">⟪013459⟫</span> ⟪013460⟫/⟪001415⟫/⟪013461⟫ RuleSet ⟪013462⟫<br>\n<span class=\"yellow b\">⟪013463⟫</span> ⟪013464⟫<br>\n<span class=\"yellow b\">⟪013465⟫</span> ⟪013466⟫<span class=\"lime\">⟪013275⟫</span>⟪013467⟫<span class=\"lime\">⟪013468⟫</span>⟪025703⟫<br>\n<span class=\"yellow b\">⟪013469⟫</span> ⟪013470⟫<br>\n<span class=\"yellow b\">⟪013471⟫</span> ⟪013472⟫<br>\n<span class=\"yellow b\">⟪013473⟫</span> ⟪013474⟫<span class=\"yellow\">⟪013475⟫</span>⟪025703⟫<br>\n<span class=\"yellow b\">⟪013476⟫</span> ⟪013477⟫<span class=\"yellow\">⟪008732⟫</span>⟪013478⟫<br>\n<span class=\"yellow b\">⟪013479⟫ / ⟪013480⟫</span> ⟪013481⟫/⟪011765⟫/⟪013482⟫<br>\n<span class=\"yellow b\">⟪013483⟫</span> ⟪013484⟫<br>\n<span class=\"yellow b\">⟪013485⟫</span> ⟪013486⟫<span class=\"lime\">⟪013487⟫ / ⟪013488⟫</span>⟪025703⟫<br>\n<span class=\"yellow b\">⟪013489⟫</span> ⟪013490⟫<b>⟪013176⟫</b>⟪013491⟫<b>⟪003336⟫</b>⟪013492⟫<b>⟪013177⟫</b>⟪013493⟫<br>\n<span class=\"yellow b\">⟪013494⟫ / ⟪013495⟫</span> ⟪013496⟫<br>\n<span class=\"yellow b\">⟪013497⟫ / ⟪013498⟫ / ⟪013499⟫</span> ⟪013500⟫</p>\n\n<p><details class=\"bf-guide-picture\"><summary>⟪q00007⟫</summary><figure><figcaption>⟪q00009⟫</figcaption><img loading=\"lazy\" decoding=\"async\" lang=\"zh-Hans\" src=\"img/help/help1.gif\" alt=\"\"></figure></details></p>\n<dl>\n<dt class=\"lime b\">⟪013630⟫\n<dd>⟪013501⟫/⟪013502⟫<br>\n⟪013631⟫\n<dt class=\"lime b\">⟪013632⟫\n<dd>⟪013503⟫<span class=\"yellow\">⟪013241⟫</span>⟪013633⟫ 3 ⟪013634⟫\n<dt class=\"lime b\">⟪013635⟫\n<dd>⟪013504⟫<span class=\"yellow\">⟪013505⟫</span>⟪013506⟫<br>\n- <b>⟪013507⟫</b>⟪013508⟫<br>\n- <b>⟪013509⟫</b>⟪013510⟫<br>\n- <b>⟪013511⟫</b>⟪013636⟫Sun Is Shining⟪013637⟫ＡＩ⟪013638⟫\n<dt class=\"lime b\">⟪013639⟫\n<dd>⟪013640⟫\n</dl>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-5\"><span class=\"subtitle2\">⟪013512⟫</span></a></p>\n<p><span class=\"yellow\">⟪013513⟫</span> ⟪013514⟫<br>\n<span class=\"yellow\">⟪013515⟫</span> ⟪013516⟫<br>\n<span class=\"grey\">⟪013517⟫</span><br>\n<span class=\"yellow\">⟪013518⟫</span> ⟪013519⟫</p>\n\n<p><span class=\"lime\">⟪013520⟫</span>⟪025705⟫<br>\n<span class=\"yellow\">⟪013521⟫</span> ⟪013522⟫<br>\n<span class=\"yellow\">⟪013523⟫ / ⟪011941⟫ / ⟪013524⟫</span> ⟪013525⟫<br>\n<span class=\"yellow\">⟪013526⟫</span> ⟪013527⟫<br>\n<span class=\"yellow\">⟪013528⟫</span> ⟪010360⟫<span class=\"yellow\">⟪013529⟫</span>⟪000650⟫<span class=\"yellow\">⟪013530⟫</span>⟪013531⟫</p>\n\n<p><span class=\"lime\">⟪013532⟫</span>⟪025705⟫<br>\n<span class=\"yellow\">⟪013533⟫ / ⟪013534⟫</span> ⟪013535⟫<br>\n<span class=\"yellow\">⟪013536⟫</span> ⟪013537⟫ <span class=\"yellow\">⟪013538⟫</span>⟪013539⟫ <span class=\"yellow\">⟪013540⟫</span>⟪013541⟫<br>\n<span class=\"yellow\">⟪013542⟫</span> ⟪013543⟫ <span class=\"yellow\">⟪013544⟫</span>⟪013545⟫</p>\n\n<p><span class=\"lime\">⟪013546⟫</span>⟪025705⟫<br>\n<span class=\"yellow\">⟪013547⟫</span> ⟪013548⟫<br>\n<span class=\"yellow\">⟪013549⟫ / ⟪011591⟫ / ⟪013194⟫ / ⟪013550⟫</span> ⟪013551⟫<br>\n<span class=\"yellow\">⟪013552⟫</span> ⟪013553⟫<br>\n<span class=\"yellow\">⟪013554⟫ / ⟪007714⟫ / ⟪013555⟫</span> ⟪013556⟫<br>\n<span class=\"yellow\">⟪013557⟫</span> ⟪013558⟫<br>\n<span class=\"yellow\">⟪013559⟫</span> ⟪013560⟫<br>\n<span class=\"yellow\">⟪013561⟫ / ⟪013562⟫</span> ⟪013563⟫</p>\n\n<p><span class=\"lime\">⟪013564⟫</span>⟪025705⟫<br>\n<span class=\"yellow\">⟪013565⟫ / ⟪011964⟫ / ⟪013566⟫</span> ⟪013567⟫ <span class=\"yellow\">⟪013568⟫</span>⟪013569⟫ <span class=\"yellow\">⟪013570⟫</span>⟪013571⟫ <span class=\"yellow\">⟪013572⟫</span>⟪025703⟫<br>\n<span class=\"yellow\">⟪013573⟫</span> ⟪013574⟫/⟪013575⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-6\"><span class=\"subtitle2\">⟪013576⟫</span></a></p>\n<p>\n⟪013641⟫/⟪013642⟫<br>\n⟪013643⟫<span class=\"yellow b\">⟪013577⟫</span>⟪013578⟫<kbd class=\"bf-guide-command\">⟪001978⟫</kbd>⟪013579⟫<span class=\"gold\">⟪001170⟫/⟪001178⟫</span>⟪013580⟫<kbd class=\"bf-guide-command\">⟪011848⟫</kbd>⟪013581⟫/⟪013582⟫<br>\n⟪013644⟫<br>\n<span class=\"lime b\">⟪013583⟫</span></p><details class=\"bf-guide-picture\"><summary>⟪q00007⟫</summary><figure><figcaption>⟪q00010⟫</figcaption><img loading=\"lazy\" decoding=\"async\" lang=\"zh-Hans\" src=\"img/help/help3.gif\" alt=\"\"></figure></details>\n<p>\n<span class=\"yellow\">⟪013584⟫/⟪013585⟫</span>⟪013586⟫<br>\n<span class=\"yellow\">⟪013587⟫</span>⟪013588⟫<br>\n<span class=\"yellow\">⟪013589⟫</span>⟪013645⟫HP⟪013646⟫\n</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-7\"><span class=\"subtitle2\">⟪013590⟫</span></a></p>\n<p>⟪013591⟫<span class=\"yellow\">⟪013592⟫</span>⟪013593⟫<br>\n⟪013647⟫<br>\n⟪013648⟫<span class=\"yellow\">⟪013594⟫</span>⟪001951⟫<span class=\"yellow\">⟪000527⟫</span>⟪013595⟫<span class=\"yellow\">⟪004337⟫</span>⟪013596⟫/⟪013597⟫H173⟪013598⟫<span class=\"L5\">⟪003266⟫</span>⟪013599⟫</p>\n<BR>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-8\"><span class=\"subtitle2\">⟪013600⟫</span></a></p>\n⟪013649⟫<span class=\"yellow\">⟪013601⟫</span>⟪013602⟫<br>\n<br>\n<table cellSpacing=0 cellPadding=0>\n<TBODY>\n<TR>\n<TD class=\"b1\" height=20px><span>⟪011590⟫</span></TD>\n<TD class=\"b1\"><span>⟪011683⟫</span></TD>\n<TD class=\"b1\"><span>⟪002956⟫</span></TD>\n<TD class=\"b1\"><span>⟪013603⟫</span></TD>\n<TD class=\"b1\"><span>⟪013604⟫</span></TD>\n<TD class=\"b1\"><span>⟪001536⟫</span></TD>\n<TD class=\"b1\"><span>⟪013605⟫</span></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003315⟫</span></TD>\n<TD class=\"b3\"><span>⟪013606⟫</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑↑↑</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑</span></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓</span></TD>\n<TD class=\"b3\"></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003317⟫</span></TD>\n<TD class=\"b3\"><span>⟪013607⟫</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓</span></TD>\n<TD class=\"b3\"></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003318⟫</span></TD>\n<TD class=\"b3\"><span>⟪013608⟫</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑</span></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003319⟫</span></TD>\n<TD class=\"b3\"><span>⟪013609⟫</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003320⟫</span></TD>\n<TD class=\"b3\"><span>⟪013610⟫</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑↑↑</span></TD>\n<TD class=\"b3\"><span class=\"red\">11×↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑↑↑↑</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑↑</span></TD>\n</TR>\n</TBODY>\n</TABLE>\n<p>⟪013611⟫<span class=\"yellow\">⟪013612⟫</span>⟪013613⟫<span class=\"yellow\">⟪013614⟫</span>⟪013615⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-9\"><span class=\"subtitle2\">⟪013616⟫</span></a></p>\n⟪013650⟫<span class=\"yellow\">⟪013617⟫</span>⟪013618⟫<br>\n<br>\n<table cellSpacing=0 cellPadding=0>\n<TBODY>\n<TR>\n<TD class=\"b1\" height=20px><span>⟪011591⟫</span></TD>\n<TD class=\"b1\"><span>⟪011683⟫</span></TD>\n<TD class=\"b1\"><span>⟪002956⟫</span></TD>\n<TD class=\"b1\"><span>⟪013603⟫</span></TD>\n<TD class=\"b1\"><span>⟪001536⟫</span></TD>\n<TD class=\"b1\"><span>⟪001538⟫</span></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪013619⟫</span></TD>\n<TD class=\"b3\"><span>⟪013620⟫</span></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003322⟫</span></TD>\n<TD class=\"b3\"><span>⟪013621⟫</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑</span></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003323⟫</span></TD>\n<TD class=\"b3\"><span>⟪013622⟫</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓</span></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑↑</span></TD>\n</TR>\n<TR>\n<TD class=\"b2\" height=20px><span>⟪003324⟫</span></TD>\n<TD class=\"b3\"><span>⟪013623⟫</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n<TD class=\"b3\"></TD>\n<TD class=\"b3\"><span class=\"clan\">↑↑</span></TD>\n<TD class=\"b3\"><span class=\"yellow\">↓↓↓</span></TD>\n</TR>\n</TBODY>\n</TABLE>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-10\"><span class=\"subtitle2\">⟪013624⟫</span></a></p>\n<p>⟪013625⟫<br>\n<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "HH"), "title"));
  c.emit("\" class=\"yellow\">⟪013651⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "HS"), "title"));
  c.emit("\" class=\"yellow\">⟪013652⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "HB"), "title"));
  c.emit("\" class=\"yellow\">⟪013653⟫</span>⟪013654⟫<br>\n<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "HT"), "title"));
  c.emit("\" class=\"yellow\">⟪013655⟫ / ⟪013656⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "HR"), "title"));
  c.emit("\" class=\"yellow\">⟪013657⟫</span>⟪013658⟫<br>\n<span class=\"grey\">⟪013659⟫</span><br><br>\n<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "C"), "title"));
  c.emit("\" class=\"yellow\">⟪013660⟫</span>⟪013661⟫/⟪013662⟫<br>\n<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "V"), "title"));
  c.emit("\" class=\"yellow\">⟪013663⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "M"), "title"));
  c.emit("\" class=\"yellow\">⟪013664⟫</span>⟪013665⟫<span class=\"lime\">⟪013666⟫</span>⟪013667⟫<br><br>\n<span class=\"yellow\">⟪013668⟫ / ⟪013669⟫ / ⟪013670⟫</span>⟪013671⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "AA"), "title"));
  c.emit("\" class=\"spitem\">⟪013672⟫</span>⟪013673⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "AB"), "title"));
  c.emit("\" class=\"spitem\">⟪013674⟫</span>⟪013675⟫<span class=\"clan\">⟪013676⟫</span>⟪013677⟫<br><br>\n<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "T"), "title"));
  c.emit("\" class=\"yellow\">⟪013678⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "EW"), "title"));
  c.emit("\" class=\"yellow\">⟪013679⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "EE"), "title"));
  c.emit("\" class=\"yellow\">⟪013680⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "ER"), "title"));
  c.emit("\" class=\"yellow\">⟪013681⟫</span>⟪013682⟫/⟪013683⟫<br><br>\n<span class=\"yellow\">⟪013684⟫</span>⟪013685⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GB"), "title"));
  c.emit("\" class=\"clan\">⟪013686⟫</span>⟪r00030⟫⟪r99999⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GBr"), "title"));
  c.emit("\" class=\"clan\">⟪013687⟫</span>⟪r00030⟫⟪r99999⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GBe"), "title"));
  c.emit("\" class=\"clan\">⟪013688⟫</span>⟪r00030⟫⟪r99999⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GBi"), "title"));
  c.emit("\" class=\"clan\">⟪013689⟫</span>⟪r00030⟫⟪r99999⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GBh"), "title"));
  c.emit("\" class=\"clan\">⟪013690⟫</span>⟪013691⟫<span class=\"clan\">⟪013692⟫</span>⟪025703⟫<br>\n<span class=\"yellow\">⟪013693⟫</span>⟪013694⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "ZB"), "title"));
  c.emit("\" class=\"lime\">⟪013695⟫</span>⟪013696⟫<span class=\"purple\">⟪013697⟫</span>⟪013698⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "XA"), "title"));
  c.emit("\" class=\"lime\">⟪013699⟫</span>⟪013700⟫<span class=\"spitem2\">⟪013701⟫</span>⟪013702⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-11\"><span class=\"subtitle2\">⟪013703⟫</span></a></p>\n<p>⟪013704⟫<span class=\"yellow\">⟪013705⟫</span>⟪013706⟫</p>\n\n<table cellSpacing=0 cellPadding=0 width=1140px>\n<tr>\n<td class=\"b1\" height=20px width=160px><span>⟪011818⟫</span></td>\n<td class=\"b1\" width=60px><span>⟪013707⟫</span></td>\n<td class=\"b1\" width=100px><span>⟪013708⟫</span></td>\n<td class=\"b1\" width=100px><span>⟪013709⟫</span></td>\n<td class=\"b1\" width=100px><span>⟪013710⟫</span></td>\n<td class=\"b1\" width=80px><span>⟪013711⟫</span></td>\n<td class=\"b1\" width=250px><span>⟪013712⟫</span></td>\n<td class=\"b1\" width=250px><span>⟪013713⟫</span></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013714⟫</span></td>\n<td class=\"b3\"><span class=\"yellow\">⟪013715⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"yellow\">⟪013717⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013718⟫<br>⟪013719⟫</div></td>\n<td class=\"b3\"><span>⟪013720⟫</span></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013721⟫</span></td>\n<td class=\"b3\"><span class=\"yellow\">⟪013715⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪013722⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪013723⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013724⟫<br>⟪013725⟫</div></td>\n<td class=\"b3\"><span>⟪013726⟫</span></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013727⟫ / ⟪013728⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪013729⟫ / ⟪013730⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013731⟫</span></td>\n<td class=\"b3\"><span class=\"yellow\">⟪013732⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪013723⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013733⟫<br>⟪013734⟫</div></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013735⟫<br>⟪013736⟫</div></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013737⟫ / ⟪013738⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013739⟫</span></td>\n<td class=\"b3\"><span class=\"yellow\">⟪013740⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪000692⟫</span></td>\n<td class=\"b3\"><span class=\"red\">⟪013741⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013742⟫<br>⟪013743⟫</div></td>\n<td class=\"b3\"><span>⟪013744⟫</span></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013745⟫</span></td>\n<td class=\"b3\"><span class=\"evergreen\">⟪013746⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪000692⟫</span></td>\n<td class=\"b3\"><span class=\"red\">⟪013741⟫</span></td>\n<td class=\"b3\"><span class=\"red\">⟪013741⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪000692⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013747⟫<br>⟪013748⟫/⟪013749⟫</div></td>\n<td class=\"b3\"><span>⟪013750⟫</span></td>\n</tr>\n<tr>\n<td class=\"b1\" height=40px><span>⟪013751⟫</span></td>\n<td class=\"b3\"><span class=\"red\">⟪013752⟫</span></td>\n<td class=\"b3\"><span class=\"lime\">⟪013716⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪000692⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪000692⟫</span></td>\n<td class=\"b3\"><span class=\"clan\">⟪013723⟫</span></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013753⟫<br>⟪013754⟫</div></td>\n<td class=\"b3\"><div class=\"nttx\">⟪013755⟫</div></td>\n</tr>\n</table>\n<p>\n※<span class=\"yellow\">⟪001431⟫</span>⟪013756⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_ik, "GBh"), "title"));
  c.emit("\" class=\"clan\">⟪013690⟫</span>⟪025703⟫<br>\n※<span class=\"yellow\">⟪004350⟫</span>⟪013757⟫<span class=\"clan\">⟪013692⟫</span>⟪013758⟫<br>\n※<span class=\"yellow\">⟪013759⟫</span>⟪013760⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "j"), "title"));
  c.emit("\" class=\"clan\">⟪013761⟫</span>⟪013762⟫<br>\n※<span class=\"yellow\">⟪013763⟫</span>⟪013764⟫/⟪013765⟫/⟪013766⟫<span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "o"), "title"));
  c.emit("\" class=\"clan\">⟪013767⟫</span>⟪013775⟫\n</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-12\"><span class=\"subtitle2\">⟪013768⟫</span></a></p>\n<p>⟪013769⟫</p>\n\n<p><span class=\"yellow\">⟪013770⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪013771⟫</span></td>\n<td class=\"b1\"><span>⟪013772⟫</span></td>\n<td class=\"b1\"><span>⟪013773⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "r"), "title"));
  c.emit("\">⟪001458⟫</span></td>\n<td class=\"b3\"><span>⟪013776⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n<td class=\"b3\"><span>⟪013777⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "N"), "title"));
  c.emit("\">⟪001953⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "n"), "title"));
  c.emit("\">⟪001644⟫</span></td>\n<td class=\"b3\"><span>⟪013778⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n<td class=\"b3\"><span>⟪013779⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "y"), "title"));
  c.emit("\">⟪004393⟫</span></td>\n<td class=\"b3\"><span>⟪013780⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n<td class=\"b3\"><span>⟪013781⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "d"), "title"));
  c.emit("\">⟪001391⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "u"), "title"));
  c.emit("\">⟪001386⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "i"), "title"));
  c.emit("\">⟪001388⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "p"), "title"));
  c.emit("\">⟪001620⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "e"), "title"));
  c.emit("\">⟪003496⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "w"), "title"));
  c.emit("\">⟪001390⟫</span></td>\n<td class=\"b3\"><span>⟪013782⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫ / <span class=\"red\">⟪003504⟫</span> / <span class=\"blue\">⟪003505⟫</span> / <span class=\"purple\">⟪001616⟫</span> / <span class=\"yellow\">⟪001581⟫</span> / <span class=\"grey\">⟪003507⟫</span></span></td>\n<td class=\"b3\"><span>⟪013783⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "f"), "title"));
  c.emit("\">⟪001387⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "k"), "title"));
  c.emit("\">⟪001389⟫</span></td>\n<td class=\"b3\"><span>⟪013784⟫/⟪013785⟫</span></td>\n<td class=\"b3\"><span>⟪013786⟫<span class=\"red\">⟪003504⟫</span> / <span class=\"blue\">⟪003505⟫</span></span></td>\n<td class=\"b3\"><span>⟪013787⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "S"), "title"));
  c.emit("\">⟪004386⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "o"), "title"));
  c.emit("\">⟪004382⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "j"), "title"));
  c.emit("\">⟪004377⟫</span></td>\n<td class=\"b3\"><span>⟪013788⟫ / ⟪013789⟫ / ⟪013790⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n<td class=\"b3\"><span>⟪013791⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "L"), "title"));
  c.emit("\">⟪004379⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "R"), "title"));
  c.emit("\">⟪006679⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "X"), "title"));
  c.emit("\">⟪004392⟫</span></td>\n<td class=\"b3\"><span>⟪013792⟫ / ⟪013793⟫ / ⟪013794⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n<td class=\"b3\"><span>⟪013795⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><span class=\"clan\">⟪013796⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪013771⟫</span></td>\n<td class=\"b1\"><span>⟪013772⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "P"), "title"));
  c.emit("\">⟪004383⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "K"), "title"));
  c.emit("\">⟪004378⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "G"), "title"));
  c.emit("\">⟪004372⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "C"), "title"));
  c.emit("\">⟪004368⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "D"), "title"));
  c.emit("\">⟪004369⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "F"), "title"));
  c.emit("\">⟪004371⟫</span></td>\n<td class=\"b3\"><span>⟪013797⟫</span></td>\n<td class=\"b3\"><span>⟪013798⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "A"), "title"));
  c.emit("\">⟪004364⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "B"), "title"));
  c.emit("\">⟪004366⟫</span></td>\n<td class=\"b3\"><span>⟪013799⟫</span></td>\n<td class=\"b3\"><span>⟪013798⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "U"), "title"));
  c.emit("\">⟪004388⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "I"), "title"));
  c.emit("\">⟪004375⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "q"), "title"));
  c.emit("\">⟪004384⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "E"), "title"));
  c.emit("\">⟪004370⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "W"), "title"));
  c.emit("\">⟪004391⟫</span></td>\n<td class=\"b3\"><span>⟪013800⟫</span></td>\n<td class=\"b3\"><span>⟪013801⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "a"), "title"));
  c.emit("\">⟪004365⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "b"), "title"));
  c.emit("\">⟪004367⟫</span></td>\n<td class=\"b3\"><span>⟪013802⟫</span></td>\n<td class=\"b3\"><span>⟪013801⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "H"), "title"));
  c.emit("\">⟪006676⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "h"), "title"));
  c.emit("\">⟪004374⟫</span></td>\n<td class=\"b3\"><span>HP⟪013803⟫ 90% ⟪013804⟫ 2000 ⟪013805⟫</span></td>\n<td class=\"b3\"><span>⟪013806⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "c"), "title"));
  c.emit("\">⟪001507⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "M"), "title"));
  c.emit("\">⟪006678⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "m"), "title"));
  c.emit("\">⟪004381⟫</span></td>\n<td class=\"b3\"><span>⟪013807⟫ 10% ⟪001313⟫ / ⟪013808⟫ / ⟪013809⟫</span></td>\n<td class=\"b3\"><span>⟪013810⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "g"), "title"));
  c.emit("\">⟪004373⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "l"), "title"));
  c.emit("\">⟪004380⟫</span></td>\n<td class=\"b3\"><span>⟪013811⟫</span></td>\n<td class=\"b3\"><span>⟪013812⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "Z"), "title"));
  c.emit("\">⟪004394⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "x"), "title"));
  c.emit("\">⟪002209⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "z"), "title"));
  c.emit("\">⟪002207⟫</span></td>\n<td class=\"b3\"><span>⟪013813⟫/⟪013814⟫ / ⟪013815⟫ / ⟪013816⟫</span></td>\n<td class=\"b3\"><span>⟪013817⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "v"), "title"));
  c.emit("\">⟪004390⟫</span> / <span tooltip=\"");
  c.emit(R.at(R.at($.tps_isk, "V"), "title"));
  c.emit("\">⟪004389⟫</span></td>\n<td class=\"b3\"><span>⟪013818⟫/⟪013819⟫</span></td>\n<td class=\"b3\"><span>⟪013820⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪004398⟫ / ⟪004399⟫ / ⟪013821⟫·⟪013822⟫·⟪004397⟫</span></td>\n<td class=\"b3\"><span>⟪013823⟫ / ⟪013824⟫ / ⟪013825⟫</span></td>\n<td class=\"b3\"><span>⟪013826⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-13\"><span class=\"subtitle2\">⟪013827⟫</span></a></p>\n<p>⟪013828⟫<span class=\"yellow\">⟪013829⟫</span>⟪013830⟫<br>\n⟪013942⟫<span class=\"yellow\">⟪013831⟫</span>⟪013832⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪013833⟫</span></td>\n<td class=\"b1\"><span>⟪013834⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"⟪013943⟫\">⟪003233⟫</span></td>\n<td class=\"b3\"><span>⟪013835⟫</span></td>\n<td class=\"b3\"><span>⟪013836⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"⟪013944⟫\" class=\"darkviolet\">⟪003234⟫</span></td>\n<td class=\"b3\"><span>⟪013837⟫</span></td>\n<td class=\"b3\"><span>⟪013838⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span tooltip=\"⟪000219⟫·⟪013945⟫\" class=\"ltcrimson\">⟪005307⟫</span></td>\n<td class=\"b3\"><span>⟪013839⟫<span class=\"yellow\">×1.5</span>⟪013840⟫</span></td>\n<td class=\"b3\"><span>⟪013841⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-14\"><span class=\"subtitle2\">⟪013842⟫</span></a></p>\n<p>⟪013843⟫<span class=\"yellow\">⟪013844⟫</span>⟪001951⟫<span class=\"yellow\">⟪013845⟫</span>⟪013846⟫<span class=\"ltcrimson\">⟪013847⟫</span>⟪001951⟫<span class=\"purple\">⟪004389⟫</span>⟪025703⟫</p>\n\n<p><span class=\"yellow\">⟪013848⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪013849⟫</span></td>\n<td class=\"b1\"><span>⟪013850⟫</span></td>\n<td class=\"b1\"><span>⟪013851⟫</span></td>\n<td class=\"b1\"><span>⟪013852⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"red\">⟪013853⟫ / ⟪013854⟫ / ⟪013855⟫ / ⟪003503⟫</span></td>\n<td class=\"b3\"><span>⟪013856⟫</span></td>\n<td class=\"b3\"><span>⟪013857⟫</span></td>\n<td class=\"b3\"><span>⟪013858⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"purple\">⟪001616⟫</span> / <span class=\"red\">⟪003504⟫</span></td>\n<td class=\"b3\"><span>⟪013859⟫</span></td>\n<td class=\"b3\"><span>⟪013860⟫</span></td>\n<td class=\"b3\"><span>⟪013861⟫ / ⟪013862⟫ / ⟪003483⟫ / ⟪013863⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"blue\">⟪003505⟫</span> / <span class=\"yellow\">⟪003506⟫</span> / <span class=\"grey\">⟪003507⟫</span></td>\n<td class=\"b3\"><span>⟪013864⟫</span></td>\n<td class=\"b3\"><span>⟪013865⟫</span></td>\n<td class=\"b3\"><span>⟪013866⟫ / ⟪013867⟫ / ⟪013868⟫ / ⟪003483⟫ / ⟪013863⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><span class=\"ltcrimson\">⟪013847⟫</span>（<span class=\"yellow\">⟪013869⟫</span>）⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪013870⟫</span></td>\n<td class=\"b1\"><span>⟪013871⟫</span></td>\n<td class=\"b1\"><span>⟪013872⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"red\">⟪013873⟫ / ⟪013874⟫</span></td>\n<td class=\"b3\"><span>⟪013875⟫ 35%</span></td>\n<td class=\"b3\"><span>⟪013876⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"red\">⟪013877⟫</span></td>\n<td class=\"b3\"><span>⟪013878⟫ 80% ⟪013879⟫ 80% ⟪005540⟫</span></td>\n<td class=\"b3\"><span>⟪013880⟫/⟪013881⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"red\">⟪013882⟫</span></td>\n<td class=\"b3\"><span>⟪013883⟫</span></td>\n<td class=\"b3\"><span>⟪013884⟫/⟪013881⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"red\">⟪013885⟫</span></td>\n<td class=\"b3\"><span>⟪013886⟫</span></td>\n<td class=\"b3\"><span>⟪013887⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"orange\">⟪013888⟫</span> / <span class=\"purple\">⟪005522⟫</span></td>\n<td class=\"b3\"><span>⟪013889⟫</span></td>\n<td class=\"b3\"><span>⟪013890⟫/⟪013891⟫1⟪013892⟫QUEST</span></td>\n</tr>\n</table>\n<br>\n\n<p><span class=\"purple\">⟪013893⟫</span>⟪013894⟫<span class=\"lime\">⟪013895⟫180⟪000091⟫［⟪013896⟫60⟪000091⟫］⟪013897⟫ / ⟪013898⟫</span>⟪013899⟫<br>\n- <span class=\"yellow\">⟪013900⟫</span>：<b>⟪013901⟫</b>⟪013902⟫<b>⟪013903⟫</b>⟪013904⟫<b>⟪013905⟫</b>⟪013906⟫<b>⟪013907⟫</b>⟪013908⟫<b>⟪013909⟫</b>⟪013910⟫<b>⟪013911⟫</b>⟪013912⟫<br>\n- <span class=\"clan\">⟪013913⟫</span>⟪013914⟫<b>⟪013915⟫</b>⟪013916⟫ 1%～10% ⟪013917⟫<b>⟪013918⟫</b>⟪013919⟫<b>⟪013920⟫</b>⟪013921⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-15\"><span class=\"subtitle2\">⟪013922⟫</span></a></p>\n<p>⟪013923⟫<br>\n⟪013946⟫<span class=\"yellow\">⟪013924⟫</span>⟪013925⟫<span class=\"lime\">⟪013926⟫</span>⟪025703⟫<br>\n⟪013947⟫<span class=\"purple\">⟪013927⟫</span>⟪013928⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-16\"><span class=\"subtitle2\">⟪013929⟫</span></a></p>\n<p>⟪013930⟫ <span class=\"yellow\">⟪013931⟫</span>⟪013932⟫ <span class=\"yellow\">⟪013933⟫</span>⟪013934⟫<br>\n⟪013948⟫<span class=\"yellow\">⟪013290⟫</span>⟪013935⟫<span class=\"lime\">⟪013936⟫</span>⟪025703⟫<br>\n⟪013949⟫ 1 ⟪013950⟫ 1 ⟪013951⟫</p>\n<BR>\n<table cellSpacing=1 cellPadding=2>\n<tr>\n<td class=\"b1\" height=20px width=\"80px\"><span>⟪013937⟫</span></td>\n<td class=\"b1\" width=\"50px\"><span>⟪013938⟫</span></td>\n<td class=\"b1\" width=\"500px\"><span>⟪013939⟫</span></td>\n<td class=\"b1\" width=\"120px\"><span>⟪001651⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003253⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013941⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "1"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c1'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003254⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013953⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "2"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c2'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003255⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013954⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "3"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c3'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003256⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013955⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "4"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c4'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003257⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013956⟫+50%⟪013957⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "5"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c5'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003261⟫</span></td>\n<td class=\"b3\"><span>⟪013940⟫</span></td>\n<td class=\"b3\"><span>⟪013958⟫<span class=\"grey\">⟪013959⟫</span></span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "9"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c9'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003259⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013960⟫/⟪013961⟫PC⟪013962⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "7"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c7'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003260⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013963⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "8"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c8'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003258⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013964⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "6"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c6'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003262⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013965⟫ 2 ⟪013966⟫ 25% ⟪013967⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "10"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c10'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003263⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013968⟫\n");
  if (R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.npcinfo, "25", true), "asub"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013969⟫\" onclick=\"showModalDialog($('ty25a'));\">\n");
  } else {
    c.emit("⟪013969⟫\n");
  }
  c.emit("⟪013970⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "11"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c11'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003264⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013971⟫<span class=\"grey\">⟪013972⟫</span></span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "12"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c12'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003265⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013973⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "13"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c13'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003268⟫</span></td>\n<td class=\"b3\"><span>⟪004357⟫</span></td>\n<td class=\"b3\"><span>⟪013974⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "19"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c19'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003269⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013976⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "20"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c20'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"glitch1\">⟪003270⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013977⟫/⟪013978⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "21"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c21'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003271⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013979⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "22"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c22'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"purple\">⟪003272⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013977⟫ 0 ⟪013980⟫ 10%⟪013981⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "23"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c23'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"minirainbow\">⟪000272⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013982⟫·⟪013983⟫/⟪013984⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "24"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c24'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"purple\">⟪003273⟫</span></td>\n<td class=\"b3\"><span>⟪013975⟫</span></td>\n<td class=\"b3\"><span>⟪013977⟫ 1 ⟪013985⟫ 30%⟪013986⟫</span></td>\n<td class=\"b3\">\n");
  if (R.bool(!R.bool(!R.bool(R.lookup($.club_skillslist, "25"))))) {
    c.emit("<input type=\"button\" class=\"cmdbutton\" value=\"⟪013952⟫\" onclick=\"showModalDialog($('skillhelp-c25'));\">\n");
  } else {
    c.emit("-\n");
  }
  c.emit("</td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"L5\">⟪003266⟫</span> / <span>⟪003267⟫</span></td>\n<td class=\"b3\"><span>⟪013987⟫</span></td>\n<td class=\"b3\"><span>⟪013988⟫</span></td>\n<td class=\"b3\"><span>⟪013989⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-17\"><span class=\"subtitle2\">⟪013990⟫</span></a></p>\n<p>⟪013991⟫<a href=\"user.php\"><u>⟪013992⟫</u></a>⟪013993⟫<span class=\"lime\">⟪013994⟫</span>⟪013995⟫<span class=\"clan\">⟪013996⟫</span>⟪013997⟫<br>\n<span class=\"grey\">⟪013998⟫</span><br><br>\n<span class=\"lime\">⟪013999⟫</span>⟪025705⟫<br>\n- <span class=\"yellow\">⟪014000⟫</span>⟪014001⟫/⟪014002⟫ 630～657⟪014003⟫ 1 ⟪014004⟫ 16 ⟪014005⟫ 7⟪014006⟫ 8 ⟪014007⟫ 1⟪014008⟫80 ⟪014009⟫<br>\n- <span class=\"yellow\">⟪014010⟫</span>⟪014011⟫<span class=\"lime\">⟪014012⟫</span>⟪014013⟫<span class=\"yellow\">⟪014014⟫/⟪014015⟫</span>⟪014016⟫<span class=\"yellow\">⟪014017⟫</span>⟪014018⟫<br><br>\n<span class=\"lime\">⟪014019⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px width=\"90px\"><span>⟪014020⟫</span></td>\n<td class=\"b1\" width=\"120px\"><span>⟪014021⟫</span></td>\n<td class=\"b1\"><span>⟪014022⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003297⟫</span></td>\n<td class=\"b3\"><span>⟪014023⟫</span></td>\n<td class=\"b3\"><span>⟪014024⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003298⟫</span></td>\n<td class=\"b3\"><span>⟪014025⟫</span></td>\n<td class=\"b3\"><span>⟪014026⟫<span class=\"yellow\">⟪014027⟫</span>⟪025703⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003299⟫</span></td>\n<td class=\"b3\"><span>⟪014028⟫</span></td>\n<td class=\"b3\"><span>⟪014029⟫<span class=\"yellow\">⟪014030⟫·⟪014031⟫/⟪014032⟫/⟪014033⟫/⟪014034⟫/⟪014035⟫</span>⟪014036⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003300⟫</span></td>\n<td class=\"b3\"><span>⟪014037⟫</span></td>\n<td class=\"b3\"><span>⟪014038⟫<span class=\"yellow\">⟪014039⟫</span>⟪014040⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003301⟫</span></td>\n<td class=\"b3\"><span>⟪014041⟫</span></td>\n<td class=\"b3\"><span>⟪014042⟫ 40%⟪014043⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>ＡＩ</span></td>\n<td class=\"b3\"><span>⟪014044⟫</span></td>\n<td class=\"b3\"><span>⟪014045⟫<span class=\"clan\">⟪014046⟫</span>⟪014047⟫<span class=\"red\">⟪014048⟫</span>⟪014049⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-18\"><span class=\"subtitle2\">⟪014050⟫</span></a></p>\n<p><span class=\"lime\">⟪014051⟫</span>⟪025705⟫<br>\n- <span class=\"yellow\">⟪014052⟫</span>⟪014053⟫<span class=\"clan\">⟪004335⟫</span>⟪014054⟫<span class=\"yellow\">⟪014055⟫</span>⟪014056⟫<br>\n- <span class=\"yellow\">⟪014057⟫</span>⟪014058⟫<br>\n- <span class=\"yellow\">⟪014059⟫</span>⟪014060⟫ <span class=\"lime\">⟪014061⟫</span>⟪014062⟫<span class=\"minirainbow\">⟪014063⟫</span>⟪025703⟫<br>\n- <span class=\"yellow\">⟪014064⟫</span>⟪014065⟫<span class=\"gold\">「【Sun Is Shining】」</span>⟪014066⟫<span class=\"gold\">⟪014067⟫</span>⟪025704⟫<br><br>\n\n<span class=\"lime\">⟪014068⟫</span>⟪025705⟫<br>\n⟪014080⟫<span class=\"yellow\">⟪014069⟫</span>⟪014070⟫<span class=\"clan\">⟪014071⟫Q1～Q7⟪014072⟫/⟪014073⟫</span>⟪014074⟫</p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-19\"><span class=\"subtitle2\">⟪014075⟫</span></a></p>\n<p>⟪014076⟫</p>\n<p><span class=\"evergreen\">⟪014077⟫</span></p>\n<p><span class=\"evergreen\">⟪014078⟫<span class=\"sienna\">⟪006471⟫</span>⟪014079⟫</span></p>\n<br>\n");
  c.emit($.mixhelpinfo);
  c.emit("<br>\n\n<p><span class=\"lime\">⟪014081⟫</span></p>\n<p><font size=2>\n⟪014144⟫‘★ ⟪014145⟫’⟪014146⟫<span class=\"yellow\">⟪014082⟫</span>⟪014083⟫<br>\n<br>\n<table>\n<tr>\n<td class=\"b1\"><span>⟪011750⟫</span></td>\n<td class=\"b1\"><span>⟪002227⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014084⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/170/100/⟪001390⟫+⟪006678⟫+⟪001507⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\"><span>⟪014085⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/130/∞/⟪001507⟫+⟪001386⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014086⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/101/∞/⟪004394⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\"><span>⟪014087⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/33/99/⟪003496⟫+⟪004367⟫+⟪001458⟫+⟪004377⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014088⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/180/∞/⟪001953⟫+HP⟪014089⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\"><span>⟪014090⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/180/70/⟪001386⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014091⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/252/∞/⟪004394⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\"><span>⟪014092⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/120/∞/⟪001507⟫</span></td>\n</tr>\n</table>\n<br>\n⟪014147⟫<br>\n<br>\n<table>\n<tr>\n<td class=\"b1\" height=20px><span>⟪011745⟫</span></td>\n<td class=\"b1\"><span>⟪011746⟫</span></td>\n<td class=\"b1\"><span>⟪011747⟫</span></td>\n<td class=\"b1\"><span>⟪011748⟫</span></td>\n<td class=\"b1\"><span>⟪011749⟫</span></td>\n<td class=\"b1\"></td>\n<td class=\"b1\"><span>⟪011750⟫</span></td>\n<td class=\"b1\"><span>⟪002227⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014093⟫</span></td>\n<td class=\"b3\"><span>⟪014084⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014094⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/100/∞/⟪001507⟫+⟪004394⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014093⟫</span></td>\n<td class=\"b3\"><span>⟪014095⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014096⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/100/∞/⟪001507⟫+⟪001391⟫</span></td>\n</tr>\n</table>\n<br>\n⟪007697⟫<span class=\"yellow\">⟪014097⟫</span>⟪014098⟫<span class=\"yellow\">⟪004376⟫</span>⟪014099⟫<br>\n<br>\n<table>\n<tr>\n<td class=\"b1\" height=20px><span>⟪011745⟫</span></td>\n<td class=\"b1\"><span>⟪011746⟫</span></td>\n<td class=\"b1\"><span>⟪011747⟫</span></td>\n<td class=\"b1\"><span>⟪011748⟫</span></td>\n<td class=\"b1\"><span>⟪011749⟫</span></td>\n<td class=\"b1\"></td>\n<td class=\"b1\"><span>⟪011750⟫</span></td>\n<td class=\"b1\"><span>⟪002227⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014101⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/240/∞/⟪004364⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014102⟫</span></td>\n<td class=\"b3\"><span>⟪004350⟫/210/∞/⟪001391⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014103⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/160/∞/⟪001507⟫+⟪001458⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014104⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/251/∞/⟪006678⟫+⟪001388⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014105⟫</span></td>\n<td class=\"b3\"><span>⟪014106⟫/150/200/⟪001644⟫+⟪001507⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\"><span>⟪014100⟫</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014107⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/380/∞/⟪004364⟫+⟪004365⟫+⟪001458⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014108⟫</span></td>\n<td class=\"b3\"><span>⟪014108⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014109⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/200/∞</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014110⟫</span></td>\n<td class=\"b3\"><span>⟪014110⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014111⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/233/∞/⟪003496⟫+⟪004365⟫</span></td>\n</tr>\n<tr>\n<td class=\"b3\" height=20px><span>⟪014112⟫</span></td>\n<td class=\"b3\"><span>⟪014112⟫</span></td>\n<td class=\"b3\"><span>⟪014112⟫</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\"><span>-</span></td>\n<td class=\"b3\">→</td>\n<td class=\"b3\"><span>⟪014113⟫</span></td>\n<td class=\"b3\"><span>⟪013737⟫/800/∞/⟪001458⟫+⟪001391⟫+⟪001507⟫+⟪004381⟫</span></td>\n</tr>\n</table>\n<br>\n⟪014148⟫\n</font></p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-20\"><span class=\"subtitle2\">⟪014114⟫</span></a></p>\n<p>⟪014115⟫</p>\n\n<p><span class=\"yellow\">⟪014116⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪014117⟫</span></td>\n<td class=\"b1\"><span>⟪014118⟫</span></td>\n<td class=\"b1\"><span>⟪014119⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014120⟫ / ⟪014121⟫ / ⟪014122⟫</span></td>\n<td class=\"b3\"><span>⟪014123⟫</span></td>\n<td class=\"b3\"><span>⟪014124⟫</span></td>\n<td class=\"b3\"><span>⟪014125⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003143⟫ / ⟪014126⟫</span></td>\n<td class=\"b3\"><span>⟪014127⟫</span></td>\n<td class=\"b3\"><span>⟪014124⟫</span></td>\n<td class=\"b3\"><span>⟪014125⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003142⟫ / ⟪014128⟫</span></td>\n<td class=\"b3\"><span>⟪014129⟫</span></td>\n<td class=\"b3\"><span>⟪014130⟫</span></td>\n<td class=\"b3\"><span>⟪011768⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪003227⟫</span></td>\n<td class=\"b3\"><span>⟪014131⟫</span></td>\n<td class=\"b3\"><span>⟪000614⟫</span></td>\n<td class=\"b3\"><span>⟪014132⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014133⟫ / ⟪014134⟫</span></td>\n<td class=\"b3\"><span>⟪014135⟫</span></td>\n<td class=\"b3\"><span>⟪014130⟫</span></td>\n<td class=\"b3\"><span>⟪014136⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014137⟫ / ⟪014138⟫</span></td>\n<td class=\"b3\"><span>⟪014139⟫</span></td>\n<td class=\"b3\"><span>⟪014140⟫</span></td>\n<td class=\"b3\"><span>⟪014141⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪000533⟫</span></td>\n<td class=\"b3\"><span>⟪014142⟫</span></td>\n<td class=\"b3\"><span>⟪000614⟫</span></td>\n<td class=\"b3\"><span>⟪014143⟫</span></td>\n</tr>\n</table>\n<br>\n");
  if (R.bool(R.eq($.help_ruleset_id, "RAIDCAGEDBIRD", true))) {
    c.emit("<p><span class=\"clan\">⟪014149⟫</span>⟪025705⟫<br>\n⟪014150⟫ NPC ⟪014151⟫</p><br>\n");
  } else {
    c.emit("<p><span class=\"clan\">⟪014152⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪014117⟫</span></td>\n<td class=\"b1\"><span>⟪014118⟫</span></td>\n<td class=\"b1\"><span>⟪014119⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014153⟫</span></td>\n<td class=\"b3\"><span>⟪014154⟫HOROU / ORIHIME / SAYA⟪014155⟫</span></td>\n<td class=\"b3\"><span>⟪014156⟫</span></td>\n<td class=\"b3\"><span>⟪014157⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014158⟫</span></td>\n<td class=\"b3\"><span>⟪014159⟫ & ⟪014160⟫</span></td>\n<td class=\"b3\"><span>⟪014156⟫</span></td>\n<td class=\"b3\"><span>⟪014161⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014162⟫</span></td>\n<td class=\"b3\"><span>⟪014163⟫</span></td>\n<td class=\"b3\"><span>⟪014164⟫</span></td>\n<td class=\"b3\"><span>⟪014165⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014166⟫</span></td>\n<td class=\"b3\"><span>⟪014167⟫</span></td>\n<td class=\"b3\"><span>⟪014168⟫</span></td>\n<td class=\"b3\"><span>⟪014169⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014170⟫</span></td>\n<td class=\"b3\"><span>⟪014171⟫</span></td>\n<td class=\"b3\"><span>⟪014172⟫</span></td>\n<td class=\"b3\"><span>⟪014173⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014174⟫·⟪014175⟫ / ⟪014176⟫</span></td>\n<td class=\"b3\"><span>⟪014177⟫</span></td>\n<td class=\"b3\"><span>⟪014178⟫/⟪014179⟫</span></td>\n<td class=\"b3\"><span>⟪014180⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014181⟫</span></td>\n<td class=\"b3\"><span>⟪014182⟫</span></td>\n<td class=\"b3\"><span>⟪014183⟫</span></td>\n<td class=\"b3\"><span>⟪014184⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014185⟫</span></td>\n<td class=\"b3\"><span>⟪014186⟫</span></td>\n<td class=\"b3\"><span>⟪014187⟫</span></td>\n<td class=\"b3\"><span>⟪014188⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪000542⟫ / ⟪014189⟫</span></td>\n<td class=\"b3\"><span>⟪014190⟫</span></td>\n<td class=\"b3\"><span>⟪014191⟫ / BOSS⟪014192⟫</span></td>\n<td class=\"b3\"><span>⟪014193⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014194⟫ / 【E.S.C.A.P.E】</span></td>\n<td class=\"b3\"><span>⟪014195⟫</span></td>\n<td class=\"b3\"><span>⟪014196⟫ / ⟪014197⟫</span></td>\n<td class=\"b3\"><span>⟪014198⟫</span></td>\n</tr>\n</table>\n<br>\n");
  }
  c.emit("<p><span class=\"lime\">⟪014199⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px><span>⟪014117⟫</span></td>\n<td class=\"b1\"><span>⟪014118⟫</span></td>\n<td class=\"b1\"><span>⟪014119⟫</span></td>\n<td class=\"b1\"><span>⟪013774⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014200⟫ / ⟪014201⟫</span></td>\n<td class=\"b3\"><span>⟪014202⟫</span></td>\n<td class=\"b3\"><span>⟪014203⟫0⟪010133⟫ / 1⟪014204⟫</span></td>\n<td class=\"b3\"><span>⟪014205⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014206⟫ / ⟪014207⟫ / ⟪014208⟫</span></td>\n<td class=\"b3\"><span>⟪014209⟫</span></td>\n<td class=\"b3\"><span>⟪014210⟫</span></td>\n<td class=\"b3\"><span>⟪014211⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟦i00532⟧ / ⟦i02947⟧</span></td>\n<td class=\"b3\"><span>⟪014212⟫</span></td>\n<td class=\"b3\"><span>⟪014213⟫ / ⟪014214⟫</span></td>\n<td class=\"b3\"><span>⟪014215⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪014216⟫ / ⟪014217⟫</span></td>\n<td class=\"b3\"><span>⟪014218⟫</span></td>\n<td class=\"b3\"><span>⟪014196⟫ / ⟪014219⟫NPC⟪014220⟫</span></td>\n<td class=\"b3\"><span>⟪014221⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪000676⟫ / ⟪003133⟫</span></td>\n<td class=\"b3\"><span>⟪014222⟫</span></td>\n<td class=\"b3\"><span>⟪014223⟫/⟪014220⟫</span></td>\n<td class=\"b3\"><span>⟪014224⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>■DeathNote■ / ⟪014225⟫ / ⟪014226⟫</span></td>\n<td class=\"b3\"><span>⟪014227⟫ / ⟪014228⟫ / ⟪014229⟫</span></td>\n<td class=\"b3\"><span>⟪014230⟫</span></td>\n<td class=\"b3\"><span>⟪014231⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-21\"><span class=\"subtitle2\">⟪014232⟫</span></a></p>\n<p>⟪014233⟫<br>\n⟪014236⟫</p>\n<TABLE cellSpacing=0 cellPadding=0>\n<TBODY>\n<TR>\n<TD class=\"b1\" height=20px width=\"90px\"><span>⟪013201⟫</span></TD>\n<TD class=\"b1\" width=\"70px\"><span>⟪002956⟫</span></TD>\n<TD class=\"b1\" width=\"70px\"><span>⟪013603⟫</span></TD>\n<TD class=\"b1\" width=\"70px\"><span>⟪014234⟫</span></TD>\n<TD class=\"b1\" width=\"70px\"><span>⟪014235⟫</span></TD>\n<TD class=\"b1\" width=\"260px\"><span>⟪013774⟫</span></TD>\n</TR>\n");
  c.include(c.f.config("combatcfg", $.gamecfg), $, false, false);
  if (R.bool(c.f.is_array($.wthinfo))) {
    const _loop1Source = $.wthinfo;
    _loop1: for (const _loop1Key of R.keys(_loop1Source)) {
      c.tick();
      $.wi = _loop1Key;
      $.wn = R.copy(_loop1Source[_loop1Key]);
      c.emit("<TR>\n<TD class=\"b2\" height=20px><span>『");
      c.emit($.wn);
      c.emit("』</span></TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool(!R.bool((R.lookup($.weather_attack_modifier, $.wi) != null)))) {
        c.emit("-\n");
      } else if (R.bool((R.cmp(R.at($.weather_attack_modifier, $.wi), 0) > 0))) {
        c.emit("<span class=\"lime\">+");
        c.emit(R.at($.weather_attack_modifier, $.wi));
        c.emit("%</span>\n");
      } else if (R.bool((R.cmp(R.at($.weather_attack_modifier, $.wi), 0) < 0))) {
        c.emit("<span class=\"red\">");
        c.emit(R.at($.weather_attack_modifier, $.wi));
        c.emit("%</span>\n");
      } else {
        c.emit(R.at($.weather_attack_modifier, $.wi));
        c.emit("%\n");
      }
      c.emit("</span>\n</TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool(!R.bool((R.lookup($.weather_defend_modifier, $.wi) != null)))) {
        c.emit("-\n");
      } else if (R.bool((R.cmp(R.at($.weather_defend_modifier, $.wi), 0) > 0))) {
        c.emit("<span class=\"lime\">+");
        c.emit(R.at($.weather_defend_modifier, $.wi));
        c.emit("%</span>\n");
      } else if (R.bool((R.cmp(R.at($.weather_defend_modifier, $.wi), 0) < 0))) {
        c.emit("<span class=\"red\">");
        c.emit(R.at($.weather_defend_modifier, $.wi));
        c.emit("%</span>\n");
      } else {
        c.emit(R.at($.weather_defend_modifier, $.wi));
        c.emit("%\n");
      }
      c.emit("</span>\n</TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool(!R.bool((R.lookup($.weather_find_r, $.wi) != null)))) {
        c.emit("-\n");
      } else if (R.bool((R.cmp(R.at($.weather_find_r, $.wi), 0) > 0))) {
        c.emit("<span class=\"clan\">+");
        c.emit(R.at($.weather_find_r, $.wi));
        c.emit("%</span>\n");
      } else if (R.bool((R.cmp(R.at($.weather_find_r, $.wi), 0) < 0))) {
        c.emit("<span class=\"yellow\">");
        c.emit(R.at($.weather_find_r, $.wi));
        c.emit("%</span>\n");
      } else {
        c.emit(R.at($.weather_find_r, $.wi));
        c.emit("%\n");
      }
      c.emit("</span>\n</TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool(!R.bool((R.lookup($.weather_active_r, $.wi) != null)))) {
        c.emit("-\n");
      } else if (R.bool((R.cmp(R.at($.weather_active_r, $.wi), 0) > 0))) {
        c.emit("<span class=\"clan\">+");
        c.emit(R.at($.weather_active_r, $.wi));
        c.emit("%</span>\n");
      } else if (R.bool((R.cmp(R.at($.weather_active_r, $.wi), 0) < 0))) {
        c.emit("<span class=\"yellow\">");
        c.emit(R.at($.weather_active_r, $.wi));
        c.emit("%</span>\n");
      } else {
        c.emit(R.at($.weather_active_r, $.wi));
        c.emit("%\n");
      }
      c.emit("</span>\n</TD>\n<TD class=\"b3\">\n<span>\n");
      if (R.bool((R.bool(!R.eq(([8,9].includes(R.int($.wi)) ? 0 : false), false, true)) || R.bool(!R.eq(([12].includes(R.int($.wi)) ? 0 : false), false, true))))) {
        c.emit("⟪014238⟫\n");
      } else if (R.bool(R.eq($.wi, 17))) {
        c.emit("⟪014239⟫10%⟪014240⟫NPC⟪001346⟫1%⟪014241⟫\n");
      } else if (R.bool(R.eq($.wi, 18))) {
        c.emit("⟪014242⟫\n");
      } else if (R.bool((R.bool((R.cmp($.wi, 10) >= 0)) && R.bool((R.cmp($.wi, 16) <= 0))))) {
        c.emit("⟪014243⟫/⟪014244⟫\n");
      } else {
        c.emit("-\n");
      }
      c.emit("</span>\n</TD>\n</TR>\n");
    }
  }
  c.emit("</TBODY>\n</TABLE>\n<br><br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-22\"><span class=\"subtitle2\">⟪014245⟫</span></a></p>\n<br>\n⟪014246⟫NPC⟪014247⟫<br>\n");
  c.include(c.f.template("npchelp"), $, false, false);
  c.emit("<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-23\"><span class=\"subtitle2\">⟪014248⟫</span></a></p>\n<p>⟪014249⟫<span class=\"yellow\">⟪013229⟫</span>⟪014250⟫</p>\n<p>\n1. <span class=\"lime b\">⟪014251⟫</span>⟪014252⟫/⟪014253⟫ BOT ⟪014254⟫NPC⟪014255⟫<br>\n2. <span class=\"clan b\">⟪013233⟫</span> ⟪001951⟫ <span class=\"yellow b\">⟪013235⟫</span>⟪014256⟫<span class=\"yellow\">⟪014257⟫</span>⟪014463⟫\n</p>\n\n<p><span class=\"clan b\">⟪014258⟫</span>⟪025705⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px width=\"170px\"><span>⟪014259⟫</span></td>\n<td class=\"b1\" width=\"140px\"><span>⟪014260⟫</span></td>\n<td class=\"b1\"><span>⟪014261⟫/⟪014262⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"lime\">⟪010939⟫</span><br><span class=\"grey\">⟪014263⟫</span></td>\n<td class=\"b3\"><span>⟪014264⟫ / ⟪014265⟫<br>⟪014266⟫</span></td>\n<td class=\"b3\"><span>⟪014267⟫<br>\n- <b>⟪014268⟫</b>⟪014269⟫<br>\n- <b>⟪013004⟫</b>⟪014270⟫ 250 ⟪014271⟫/⟪014272⟫<br>\n- <b>⟪014273⟫</b>⟪014274⟫ <a href=\"fireseed_shop.php\"><u>⟪012998⟫</u></a> ⟪014275⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"lime\">⟪010941⟫</span><br><span class=\"grey\">⟪014263⟫</span></td>\n<td class=\"b3\"><span>⟪014276⟫<br>⟪014277⟫</span></td>\n<td class=\"b3\"><span>⟪014278⟫<br>\n- <b>⟪014279⟫</b>⟪014280⟫ 2 ⟪014281⟫ 1 ⟪014282⟫ 2×2 / 3×3 ⟪014283⟫<br>\n- <b>⟪014284⟫</b>⟪014285⟫<br>\n- <b>⟪014286⟫</b>⟪014287⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"clan\">AN:OTHER</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>⟪014289⟫<br>⟪014290⟫</span></td>\n<td class=\"b3\"><span>⟪014291⟫ <span class=\"yellow\">⟪014292⟫</span>⟪014293⟫/⟪006220⟫/⟪014294⟫/⟪007660⟫/⟪006495⟫/⟪014295⟫/⟪014296⟫<br>\n- ⟪014464⟫<b>⟪014297⟫</b>⟪014298⟫<br>\n- ⟪014465⟫REP⟪014466⟫ 20⟪014467⟫<br>\n- <b>⟪014299⟫</b>⟪014300⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"yellow\">⟪010937⟫</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>⟪014301⟫<br>⟪014302⟫</span></td>\n<td class=\"b3\"><span>⟪014303⟫/⟪014304⟫<br>\n- ⟪014468⟫ 2 ⟪014469⟫<b>⟪014305⟫</b>⟪014306⟫<br>\n- ⟪014470⟫<b>⟪014307⟫</b>⟪014308⟫<br>\n- <b>⟪014309⟫</b>⟪014310⟫ <b>⟪014311⟫</b>⟪014312⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"spitem2\">⟪010935⟫</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>⟪014313⟫<br>⟪014314⟫ 11 ⟪000574⟫ / 60 ⟪007349⟫</span></td>\n<td class=\"b3\"><span>⟪014315⟫<b>⟪009752⟫</b>⟪014316⟫<br>\n- <b>⟪014317⟫</b>⟪014318⟫<b>⟪014319⟫ / ⟪013669⟫ / ⟪014320⟫</b>⟪014321⟫<br>\n- <b>⟪014299⟫</b>⟪014322⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"ltcrimson\">⟪010605⟫ / Laika Advent</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>⟪014323⟫<br>⟪014324⟫</span></td>\n<td class=\"b3\"><span>⟪014325⟫<br>\n1. <b>⟪010389⟫</b>⟪014326⟫NPC⟪014327⟫ 15 ⟪014328⟫/⟪001193⟫/⟪011575⟫/⟪014329⟫/⟪014330⟫<b>⟪014331⟫ / ⟪014332⟫ / ⟪014333⟫</b>；<b>⟪014334⟫</b>⟪025704⟫<br>\n2. <b>⟪010448⟫</b>⟪014335⟫<br>\n3. <b>⟪014336⟫</b>⟪014337⟫/⟪014338⟫<b>⟪014339⟫</b>⟪014340⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"orange\">⟪010840⟫</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>⟪014341⟫<br>⟪014342⟫</span></td>\n<td class=\"b3\"><span>⟪014343⟫<br>\n- ⟪014471⟫ 48 ⟪014472⟫<br>\n- ⟪014473⟫ 10 ⟪014474⟫<b>⟪014344⟫</b>⟪014345⟫<br>\n- <b>⟪014346⟫</b>⟪014347⟫<b>⟪014348⟫</b>⟪014349⟫</span></td>\n</tr>\n</table>\n<br>\n\n<p><span class=\"yellow b\">⟪014350⟫</span>⟪025705⟫</p>\n<p>⟪014351⟫ <span class=\"yellow\">TORONTO ～ YELLOWKNIFE</span> ⟪014352⟫<b>「YELLOWKNIFE」</b>⟪014353⟫</p>\n<table cellSpacing=0 cellPadding=0>\n<tr>\n<td class=\"b1\" height=20px width=\"170px\"><span>⟪014354⟫</span></td>\n<td class=\"b1\" width=\"150px\"><span>⟪014355⟫</span></td>\n<td class=\"b1\"><span>⟪014356⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"yellow\">YELLOWKNIFE</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>400 HP/SP⟪014357⟫23⟪014358⟫</span></td>\n<td class=\"b3\"><span>⟪014359⟫<b>⟪014360⟫</b>⟪014361⟫<br>\n- <b>⟪014362⟫</b>⟪014363⟫<b>⟪014364⟫</b>，50%⟪014365⟫<b>⟪014366⟫</b>⟪014367⟫<br>\n- <b>⟪014368⟫</b>⟪014369⟫<b>⟪014370⟫</b>⟪014371⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪010949⟫</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>500 HP / 800 SP<br>⟪014372⟫<br>⟪014373⟫/⟪014374⟫</span></td>\n<td class=\"b3\"><span>⟪014375⟫<b>『acg_xilin』</b>⟪014376⟫<b>⟪014377⟫</b>⟪025703⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪010953⟫</span><br><span class=\"grey\">⟪014288⟫</span></td>\n<td class=\"b3\"><span>400 HP / 400 SP<br>⟪014378⟫<br>⟪014379⟫</span></td>\n<td class=\"b3\"><span>⟪014380⟫<b>⟪014381⟫</b>⟪025703⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span>⟪010957⟫</span><br><span class=\"grey\">⟪014382⟫</span></td>\n<td class=\"b3\"><span>400 HP / 400 SP<br>⟪014383⟫<br>⟪014379⟫</span></td>\n<td class=\"b3\"><span>⟪014384⟫/⟪014385⟫KEY⟪014386⟫7,500 HP⟪014387⟫<b>⟪014388⟫</b>⟪014389⟫</span></td>\n</tr>\n<tr>\n<td class=\"b2\" height=20px><span class=\"minirainbow\">ACDTS298 ALL RANDOM</span><br><span class=\"grey\">⟪014382⟫</span></td>\n<td class=\"b3\"><span>⟪014390⟫</span></td>\n<td class=\"b3\"><span>⟪014391⟫ <b>⟪014392⟫</b>⟪014393⟫</span></td>\n</tr>\n</table>\n<br><br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-24\"><span class=\"subtitle2\">⟪014394⟫</span></a></p>\n<p>⟪014395⟫<br>\n<span class=\"lime\">⟪014396⟫</span><br>\n<a href=\"itemhelp.php\"><u>&gt;&gt;⟪014397⟫&lt;&lt;</u></a></p>\n<br>\n\n<p><a class=\"bf-guide-anchor\" id=\"guide-25\"><span class=\"subtitle2\">⟪014398⟫</span></a></p>\n<p>\n<span class=\"lime\">⟪014399⟫</span><br>\n⟪014475⟫<span class=\"yellow\">⟪014400⟫</span>⟪014401⟫/⟪014402⟫630～657⟪014403⟫<span class=\"lime\">⟪014404⟫</span>⟪025703⟫<br>\n⟪014476⟫<b>⟪014405⟫</b>⟪014406⟫<br><br>\n\n<span class=\"lime\">⟪014407⟫</span><br>\n⟪014477⟫<span class=\"yellow\">⟪014408⟫/⟪014409⟫</span>⟪014410⟫<br>\n- <span class=\"yellow\">⟪013488⟫</span>⟪014411⟫ <a href=\"fireseed_shop.php\"><u>⟪012998⟫</u></a> ⟪014412⟫<span class=\"red\">⟪014413⟫ 1/32⟪014414⟫·⟪014415⟫·⟪014416⟫</span>⟪025703⟫<br><br>\n\n<span class=\"lime\">⟪014417⟫</span><br>\n- <span class=\"yellow\">⟪014418⟫/⟪013140⟫</span>⟪014419⟫<br>\n- <span class=\"yellow\">⟪014420⟫</span>⟪014421⟫<span class=\"yellow\">⟪014422⟫</span>⟪014423⟫<b>⟪014424⟫</b>⟪014425⟫<br><br>\n\n<span class=\"lime\">⟪014426⟫</span><br>\n- <span class=\"yellow\">⟪014427⟫</span>⟪014428⟫<br>\n- <span class=\"yellow\">⟪014429⟫</span>⟪014430⟫<b>⟪013176⟫</b>⟪014431⟫<b>⟪003336⟫</b>⟪001951⟫<b>⟪013177⟫</b>⟪014478⟫ NPC ⟪014479⟫\n</p>\n<br>\n\n<section class=\"bf-guide-setup\">\n<p><a class=\"bf-guide-anchor\" id=\"guide-26\"><span class=\"subtitle2\">⟪q00001⟫</span></a></p>\n<p>⟪q00002⟫</p><ol>\n<li>⟪q00003⟫</li>\n<li><strong>Windows</strong> · ⟪q00004⟫</li>\n<li><strong>Linux</strong> · ⟪q00005⟫</li>\n<li>⟪q00006⟫</li>\n</ol></section>\n<p><a class=\"bf-guide-anchor\" id=\"guide-27\"><span class=\"subtitle2\">⟪014461⟫</span></a></p>\n<p><span class=\"evergreen\">\n1⟪014483⟫<br>\n2⟪014484⟫<br>\n3⟪014485⟫BUG⟪014486⟫<br>\n<br>\n⟪014487⟫</span></p>\n\n</div>\n<a href=\"https://bbs.brdts.online/?forum-2.htm\" target=\"_blank\">⟪014462⟫</a><br>\n\n<form method=\"post\" name=\"backindex\" action=\"index.php\"><input\ntype=\"submit\" name=\"enter\" value=\"⟪008695⟫\"></form>\n");
  c.include(c.f.template("footer"), $, false, false);
  return 1;
}
