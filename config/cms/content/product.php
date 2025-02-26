<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("prdctImag")->label("Image")->type("image");

$setting->local()->field("home")->label("Display Home (Menu) 1")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->local()->field("shortdesc")->label("Short Description")->type("text");



return $setting();
