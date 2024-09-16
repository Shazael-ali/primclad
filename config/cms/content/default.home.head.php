<?php

use app\lib\cms\ContentType;

$setting = new ContentType();
$setting->local()->field('subTitle')->label('SubTitle')->type("string");
$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 275 / 136);

$setting->local()->field('newsp')->label('News Text')->type("text");
$setting->local()->field('prjtsp')->label('Projects Text')->type("text");

$setting->max(1);
return $setting();
