
<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
// $setting->col2()->field("email")->label("Email")->type("text");
// $setting->col2()->field("phone")->label("Phone")->type("text");
// $setting->col2()->field("location")->label("Location")->type("text");

return $setting();
