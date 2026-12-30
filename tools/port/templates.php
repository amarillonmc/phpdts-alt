<?php
// Development-only. Compile the supplied template grammar once for migration.
define('IN_GAME', true);
define('GAME_ROOT', dirname(__DIR__,2).'/.work/base/');
chdir(GAME_ROOT);
define('TEMPLATEID',1);
define('TPLDIR','./templates/default');
require GAME_ROOT.'include/global.func.php';
require GAME_ROOT.'include/template.func.php';
foreach(['default'=>1,'nouveau'=>2,'mobile'=>3] as $style=>$number) {
    $dir = './templates/'.$style;
    foreach (glob($dir.'/*.htm') as $file) {
        $key = basename($file,'.htm');
        if (in_array($key,['lastnews','lastgb'],true)) continue;
        parse_template($key,$number,$dir);
    }
}
parse_template('another',1,'gamedata/ruleset/ANOTHER/templates');
echo count(glob('./gamedata/templates/*.tpl.php'))." template files compiled.\n";
