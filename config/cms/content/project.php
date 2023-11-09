<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 4 / 3);
$setting->col2()->field("previousId")->label("PreviousId")->type("string");
$setting->col2()->field("nextId")->label("NextId")->type("string");
$setting->col2()->field("location")->label("Location")->type("string");
$setting->col2()->field("year")->label("Year")->type("string");
$setting->col2()->field("bua")->label("Bua")->type("string");
$setting->col2()->field("projectValue")->label("ProjectValue")->type("string");
$setting->col2()->field("gallery")->label("Gallery")->type("gallery");
$setting->col2()->field("top")->label("Display At Top")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

return $setting();
