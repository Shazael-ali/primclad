
<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);

$setting->local()->field('prdtitle')->label('Title')->type("string");
$setting->col1()->field('prdimg')->label('Banner Image')->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 1920 / 1080)->prop("crop", true);


return $setting();
