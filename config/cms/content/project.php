<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

// $setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 4 / 3);
$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 972 / 648)->prop("crop", true);

$setting->local()->field("location")->label("Location")->type("string");
$setting->local()->field("year")->label("Year")->type("string");
$setting->local()->field("bua")->label("BUA")->type("string");
$setting->local()->field("projectValue")->label("Project Value")->type("string");
$setting->col2()->field("gallery")->label("Gallery")->type("gallery")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 600 / 415)->prop("crop", true);

return $setting();
