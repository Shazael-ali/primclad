<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->max(1);
$setting->local()->field('subTitle')->label('SubTitle')->type("string");
$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", ['image/jpeg', "images/jpg",'images/png'])->prop("aspect-ratio", 275 / 136)->prop("crop", true);

$setting->local()->field('newsp')->label('News Text')->type("text");
$setting->local()->field('prjtsp')->label('Projects Text')->type("text");
return $setting();
