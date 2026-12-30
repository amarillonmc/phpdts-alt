// BUFFALO · gamedata/templates/2_footer.tpl.php · f9b507c
import * as R from "../../../engine/values.mjs"

export default function run(c, $) {
  if (R.bool(!R.bool(c.f.defined("IN_GAME")))) {
    c.exit("Access Denied");
  }
  c.emit("</main>\n\n<aside class=\"nv-theme-panel\" id=\"nv-theme-panel\" hidden aria-labelledby=\"nv-theme-title\">\n    <div class=\"nv-theme-panel__header\">\n        <span class=\"nv-theme-panel__title\" id=\"nv-theme-title\">AERO / EGO \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("⟪017534⟫\n");
  } else {
    c.emit("⟪017535⟫\n");
  }
  c.emit("</span>\n        <button type=\"button\" class=\"nv-window__btn\" onclick=\"if(window.NouveauTheme)window.NouveauTheme.togglePanel(false);\" title=\"⟪011868⟫\">×</button>\n    </div>\n    <div class=\"nv-theme-panel__body\">\n        <div class=\"nv-theme-section\">\n            <div class=\"nv-theme-label\">⟪017536⟫</div>\n            <div class=\"nv-theme-presets\" id=\"nv-theme-presets\">\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"aero-emerald\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#3fe0a8,#35b8ff);\"></span>\n                    <span>⟪017537⟫</span>\n                </button>\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"frutiger-aqua\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#38d6ff,#5ce6b8);\"></span>\n                    <span>⟪017538⟫</span>\n                </button>\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"cobalt-ego\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#5a9bff,#8f7dff);\"></span>\n                    <span>⟪017539⟫</span>\n                </button>\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"amethyst-glass\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#c07cff,#52d1ff);\"></span>\n                    <span>⟪017540⟫</span>\n                </button>\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"amber-pulse\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#f5b942,#ff6b4a);\"></span>\n                    <span>⟪017541⟫</span>\n                </button>\n                <button type=\"button\" class=\"nv-theme-preset\" data-nv-preset=\"crimson-core\">\n                    <span class=\"nv-theme-swatch\" style=\"background:linear-gradient(135deg,#ff5c7c,#ffb347);\"></span>\n                    <span>⟪017542⟫</span>\n                </button>\n            </div>\n        </div>\n        <div class=\"nv-theme-section\">\n            <div class=\"nv-theme-label\">⟪017543⟫</div>\n            <div class=\"nv-theme-custom-grid\">\n                <label class=\"nv-theme-color-field\">\n                    <span>⟪017544⟫</span>\n                    <input type=\"color\" id=\"nv-color-accent\" value=\"#3fe0a8\">\n                </label>\n                <label class=\"nv-theme-color-field\">\n                    <span>⟪017545⟫</span>\n                    <input type=\"color\" id=\"nv-color-accent2\" value=\"#38c8ff\">\n                </label>\n                <label class=\"nv-theme-color-field\">\n                    <span>⟪013119⟫</span>\n                    <input type=\"color\" id=\"nv-color-panel\" value=\"#0c151d\">\n                </label>\n            </div>\n        </div>\n        \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("        <div class=\"nv-theme-section\">\n            <label class=\"nv-theme-label\" for=\"weather-effects-level\">⟪013115⟫</label>\n            <select id=\"weather-effects-level\" onkeyup=\"event.stopPropagation()\">\n                <option value=\"standard\">⟪013116⟫</option>\n                <option value=\"light\">⟪013117⟫</option>\n                <option value=\"off\">⟪011868⟫</option>\n            </select>\n        </div>\n        \n");
  }
  c.emit("        <div class=\"nv-theme-actions\">\n            <button type=\"button\" class=\"cmdbutton\" onclick=\"if(window.NouveauTheme)window.NouveauTheme.reset();\">⟪017546⟫</button>\n            \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("            <button type=\"button\" class=\"cmdbutton\" onclick=\"if(window.NouveauWindows)window.NouveauWindows.resetAll();\">⟪017547⟫</button>\n            \n");
  }
  c.emit("        </div>\n    </div>\n</aside>\n\n<div class=\"nv-taskbar\" id=\"nv-taskbar\" aria-label=\"Nouveau taskbar\">\n    <button type=\"button\" class=\"nv-taskbar__start\" onclick=\"if(window.NouveauTheme)window.NouveauTheme.togglePanel();\" title=\"⟪017548⟫\">NOUVEAU</button>\n    \n");
  if (R.bool(!R.eq(c.constant("CURSCRIPT"), "index"))) {
    c.emit("    <div class=\"nv-taskbar__buttons\" id=\"nv-taskbar-buttons\"></div>\n    \n");
  } else {
    c.emit("    <div class=\"nv-taskbar__index-hint\">⟪017549⟫</div>\n    \n");
  }
  c.emit("    <div class=\"nv-taskbar__status\">\n        \n");
  if (R.bool(R.eq(c.constant("CURSCRIPT"), "game"))) {
    c.emit("        <button type=\"button\" class=\"nv-taskbar__tool\" onclick=\"if(window.NouveauWindows)window.NouveauWindows.resetAll();\" title=\"⟪017551⟫\">⟪017550⟫</button>\n        \n");
  }
  c.emit("        <button type=\"button\" class=\"nv-taskbar__tool\" onclick=\"if(window.NouveauTheme)window.NouveauTheme.togglePanel();\" title=\"⟪017552⟫\">⟪013107⟫</button>\n        <span>⟪017553⟫ ");
  c.emit($.gameversion);
  c.emit("</span>\n    </div>\n</div>\n<div class=\"nv-footer\">\n    <span>DTS ");
  c.emit($.gameversion);
  c.emit("</span>\n    <span>Nouveau Dark Aero Interface</span>\n    <span id=\"error\">");
  c.emit($.error);
  c.emit("</span>\n</div>\n</body>\n</html>\n");
  return 1;
}
