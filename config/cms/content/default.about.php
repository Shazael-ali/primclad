<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(4);
$setting->col2()->field("imageDown")->label("ImageDown")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 1 / 1);
$setting->col2()->field("imageW")->label("Imagew")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 76 / 37);
$setting->col2()->field("imageV")->label("ImageV")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 96 / 131);

return $setting();
