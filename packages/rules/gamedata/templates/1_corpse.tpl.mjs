import {recordOption} from "../../../engine/field-api.mjs"
// BUFFALO · gamedata/templates/1_corpse.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  c.corpseMenu=c.globals._GET?.is_new!=null?{actions:[],items:[]}:null;
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("⟪012001⟫<br><br>\n<input type=\"hidden\" name=\"mode\" value=\"corpse\">\n");
  if (R.bool(R.eq($.club, 20))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"element_split", "⟪000040⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"element_split\" value=\"element_split\" \n");
    if (R.bool(!R.bool($.w_money))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=sl('element_split'); href=\"javascript:void(0);\" >⟪000040⟫</a>\n    \n");
    if (R.bool(!R.bool(c.f.check_skill_unlock("c20_zombie", $.pdata)))) {
      if (c.corpseMenu) recordOption(c.corpseMenu,$,"c20_zombie", "⟪000041⟫");
      c.emit("        <input type=\"radio\" name=\"command\" id=\"c20_zombie\" value=\"c20_zombie\" style=\"margin-left:5px;\"><a onclick=sl('c20_zombie'); href=\"javascript:void(0);\" ><span class=\"mtgblack\">⟪000041⟫</span></a>\n    \n");
    }
    c.emit("    <br>\n");
  } else if (R.bool((R.bool((R.bool(R.eq($.club, 22)) && R.bool(R.eq($.w_type, 92)))) && R.bool(!R.bool(R.lookup($.w_clbpara, "owner")))))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"fireseed_recruit", "⟪012002⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"fireseed_recruit\" value=\"fireseed_recruit\" \n");
    if (R.bool(!R.bool($.w_money))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=sl('fireseed_recruit'); href=\"javascript:void(0);\" ><span class=\"lime\">⟪012002⟫</span></a><br>\n");
  } else if (R.bool((R.bool($.allow_destory_corpse) && R.bool(!R.bool(c.f.in_array($.w_type, $.no_destory_corpse_type)))))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"destory", "⟪000042⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"destory\" value=\"destory\" \n");
    if (R.bool(!R.bool($.w_money))) {
      c.emit("checked\n");
    }
    c.emit("><a onclick=sl('destory'); href=\"javascript:void(0);\" >⟪000042⟫</a><br>\n");
  }
  if (R.bool($.cstick_flag)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"cstick", "⟪000043⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"cstick\" value=\"cstick\"><a onclick=sl('cstick'); href=\"javascript:void(0);\" ><span tooltip=\"⟪000600⟫100⟪012003⟫\">⟪000043⟫</span></a><br>\n");
  }
  if (R.bool($.pickpocket_flag)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"pickpocket", "⟪000044⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"pickpocket\" value=\"pickpocket\"><a onclick=sl('pickpocket'); href=\"javascript:void(0);\" ><span tooltip=\"⟪000600⟫30⟪012004⟫\">⟪000044⟫</span></a><br>\n");
  }
  if (R.bool($.corpsebox_flag)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"corpsebox", "⟪012005⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"corpsebox\" value=\"corpsebox\"><a onclick=sl('corpsebox'); href=\"javascript:void(0);\" ><span tooltip=\"⟪000600⟫25⟪012006⟫\">⟪012005⟫</span></a><br>\n");
  }
  if (R.bool($.loot_depot_flag)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"loot_depot", "⟪000045⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"loot_depot\" value=\"loot_depot\"><a onclick=sl('loot_depot'); href=\"javascript:void(0);\" >⟪000045⟫</a><br>\n");
  }
  c.emit("<!-- RAID⟪012007⟫ / Claim the RAID corpse ledger -->\n");
  if (R.bool((R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.w_clbpara, "raid", true), "score")))) || R.bool(!R.bool(!R.bool(R.lookup(R.lookup($.w_clbpara, "raid", true), "stored_items"))))))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"raid_claim_corpse", "⟪012008⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"raid_claim_corpse\" value=\"raid_claim_corpse\"><a onclick=sl('raid_claim_corpse'); href=\"javascript:void(0);\" >⟪012008⟫</a><br>\n");
  }
  if (c.corpseMenu) recordOption(c.corpseMenu,$,"back", "⟪000046⟫");
  c.emit("<input type=\"radio\" name=\"command\" id=\"back\" value=\"back\" \n");
  if (R.bool((R.bool((R.bool(!R.bool($.w_money)) && R.bool(!R.eq($.club, 20)))) && R.bool(!R.bool($.allow_destory_corpse))))) {
    c.emit("checked\n");
  }
  c.emit("><a onclick=sl('back'); href=\"javascript:void(0);\" >⟪000046⟫</a><br><br>\n");
  if (R.bool((R.bool($.w_weps) && R.bool($.w_wepe)))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"wep");
    c.emit("<input type=\"radio\" name=\"command\" id=\"wep\" value=\"wep\"><a onclick=sl('wep'); href=\"javascript:void(0);\" >");
    c.emit($.w_wep_words);
    c.emit("/");
    c.emit($.w_wepk_words);
    c.emit("/");
    c.emit($.w_wepe);
    c.emit("/");
    c.emit($.w_weps);
    if (R.bool($.w_wepsk_words)) {
      c.emit("/");
      c.emit($.w_wepsk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool((R.bool($.w_wep2s) && R.bool($.w_wep2e)))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"wep2");
    c.emit("<input type=\"radio\" name=\"command\" id=\"wep2\" value=\"wep2\"><a onclick=sl('wep2'); href=\"javascript:void(0);\" >");
    c.emit($.w_wep2_words);
    c.emit("/");
    c.emit($.w_wep2k_words);
    c.emit("/");
    c.emit($.w_wep2e);
    c.emit("/");
    c.emit($.w_wep2s);
    if (R.bool($.w_wep2sk_words)) {
      c.emit("/");
      c.emit($.w_wep2sk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool((R.bool($.w_arbs) && R.bool($.w_arbe)))) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"arb");
    c.emit("<input type=\"radio\" name=\"command\" id=\"arb\" value=\"arb\"><a onclick=sl('arb'); href=\"javascript:void(0);\" >");
    c.emit($.w_arb_words);
    c.emit("/");
    c.emit($.w_arbk_words);
    c.emit("/");
    c.emit($.w_arbe);
    c.emit("/");
    c.emit($.w_arbs);
    if (R.bool($.w_arbsk_words)) {
      c.emit("/");
      c.emit($.w_arbsk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_arhs)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"arh");
    c.emit("<input type=\"radio\" name=\"command\" id=\"arh\" value=\"arh\"><a onclick=sl('arh'); href=\"javascript:void(0);\" >");
    c.emit($.w_arh_words);
    c.emit("/");
    c.emit($.w_arhk_words);
    c.emit("/");
    c.emit($.w_arhe);
    c.emit("/");
    c.emit($.w_arhs);
    if (R.bool($.w_arhsk_words)) {
      c.emit("/");
      c.emit($.w_arhsk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_aras)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"ara");
    c.emit("<input type=\"radio\" name=\"command\" id=\"ara\" value=\"ara\"><a onclick=sl('ara'); href=\"javascript:void(0);\" >");
    c.emit($.w_ara_words);
    c.emit("/");
    c.emit($.w_arak_words);
    c.emit("/");
    c.emit($.w_arae);
    c.emit("/");
    c.emit($.w_aras);
    if (R.bool($.w_arask_words)) {
      c.emit("/");
      c.emit($.w_arask_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_arfs)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"arf");
    c.emit("<input type=\"radio\" name=\"command\" id=\"arf\" value=\"arf\"><a onclick=sl('arf'); href=\"javascript:void(0);\" >");
    c.emit($.w_arf_words);
    c.emit("/");
    c.emit($.w_arfk_words);
    c.emit("/");
    c.emit($.w_arfe);
    c.emit("/");
    c.emit($.w_arfs);
    if (R.bool($.w_arfsk_words)) {
      c.emit("/");
      c.emit($.w_arfsk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_arts)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"art");
    c.emit("<input type=\"radio\" name=\"command\" id=\"art\" value=\"art\"><a onclick=sl('art'); href=\"javascript:void(0);\" >");
    c.emit($.w_art_words);
    c.emit("/");
    c.emit($.w_artk_words);
    c.emit("/");
    c.emit($.w_arte);
    c.emit("/");
    c.emit($.w_arts);
    if (R.bool($.w_artsk_words)) {
      c.emit("/");
      c.emit($.w_artsk_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms0)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm0");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm0\" value=\"itm0\"><a onclick=sl('itm0'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm0_words);
    c.emit("/");
    c.emit($.w_itmk0_words);
    c.emit("/");
    c.emit($.w_itme0);
    c.emit("/");
    c.emit($.w_itms0);
    if (R.bool($.w_itmsk0_words)) {
      c.emit("/");
      c.emit($.w_itmsk0_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms1)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm1");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm1\" value=\"itm1\"><a onclick=sl('itm1'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm1_words);
    c.emit("/");
    c.emit($.w_itmk1_words);
    c.emit("/");
    c.emit($.w_itme1);
    c.emit("/");
    c.emit($.w_itms1);
    if (R.bool($.w_itmsk1_words)) {
      c.emit("/");
      c.emit($.w_itmsk1_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms2)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm2");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm2\" value=\"itm2\"><a onclick=sl('itm2'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm2_words);
    c.emit("/");
    c.emit($.w_itmk2_words);
    c.emit("/");
    c.emit($.w_itme2);
    c.emit("/");
    c.emit($.w_itms2);
    if (R.bool($.w_itmsk2_words)) {
      c.emit("/");
      c.emit($.w_itmsk2_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms3)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm3");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm3\" value=\"itm3\"><a onclick=sl('itm3'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm3_words);
    c.emit("/");
    c.emit($.w_itmk3_words);
    c.emit("/");
    c.emit($.w_itme3);
    c.emit("/");
    c.emit($.w_itms3);
    if (R.bool($.w_itmsk3_words)) {
      c.emit("/");
      c.emit($.w_itmsk3_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms4)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm4");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm4\" value=\"itm4\"><a onclick=sl('itm4'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm4_words);
    c.emit("/");
    c.emit($.w_itmk4_words);
    c.emit("/");
    c.emit($.w_itme4);
    c.emit("/");
    c.emit($.w_itms4);
    if (R.bool($.w_itmsk4_words)) {
      c.emit("/");
      c.emit($.w_itmsk4_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms5)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm5");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm5\" value=\"itm5\"><a onclick=sl('itm5'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm5_words);
    c.emit("/");
    c.emit($.w_itmk5_words);
    c.emit("/");
    c.emit($.w_itme5);
    c.emit("/");
    c.emit($.w_itms5);
    if (R.bool($.w_itmsk5_words)) {
      c.emit("/");
      c.emit($.w_itmsk5_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_itms6)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"itm6");
    c.emit("<input type=\"radio\" name=\"command\" id=\"itm6\" value=\"itm6\"><a onclick=sl('itm6'); href=\"javascript:void(0);\" >");
    c.emit($.w_itm6_words);
    c.emit("/");
    c.emit($.w_itmk6_words);
    c.emit("/");
    c.emit($.w_itme6);
    c.emit("/");
    c.emit($.w_itms6);
    if (R.bool($.w_itmsk6_words)) {
      c.emit("/");
      c.emit($.w_itmsk6_words);
    }
    c.emit("</a><br>\n");
  }
  if (R.bool($.w_money)) {
    if (c.corpseMenu) recordOption(c.corpseMenu,$,"money", "⟪000047⟫");
    c.emit("<input type=\"radio\" name=\"command\" id=\"money\" value=\"money\" checked><a onclick=sl('money'); href=\"javascript:void(0);\" >");
    c.emit($.w_money);
    c.emit(" ⟪000047⟫ </a><br>\n");
  }
  c.emit("<input type=\"button\" id=\"zz\" name=\"submit\" class=\"cmdbutton\" style=\"margin-top: 15px; width: 70px;\" value=\"[Z]⟪011508⟫\" onclick=\"postCmd('gamecmd','command.php');this.disabled=true;\">\n");
  c.include(c.f.template("set_actions"), $, false, false);
  c.include(c.f.template("title_actions"), $, false, false);
  c.include(c.f.template("race_ai_command"), $, false, false);
  return 1;
}
