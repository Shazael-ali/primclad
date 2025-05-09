<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->col2()->field("imageDown")->label("Image")->type("image")->prop("accept", ["images/jpg", "images/png", "image/jpeg"])->prop("aspect-ratio", 1 / 1)->prop("crop", true);

$setting->col2()->field("missionImage")->label("missionImage")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 912 / 444)->prop("crop", true);

$setting->col2()->field("VisionImage")->label("visionImage")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio",  912 / 444)->prop("crop", true);

$setting->local()->field("missionTitle")->label("Mission Title")->type("string");
$setting->local()->field("missionDescription")->label("Mission Description")->type("text")->attribute("rows", 10);
$setting->local()->field("visionTitle")->label("Vision Title")->type("string");
$setting->local()->field("visionDescription")->label("Vision Description")->type("text")->attribute("rows", 10);
return $setting();
