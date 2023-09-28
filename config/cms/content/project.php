<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 4 / 3);
$setting->col2()->field("previousId")->label("PreviousId")->type("string");
$setting->col2()->field("nextId")->label("NextId")->type("string");
$setting->col2()->field("gallery")->label("Gallery")->type("gallery");

return $setting();
