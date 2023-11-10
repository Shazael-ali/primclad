<?php

use app\lib\cms\Setting;

$setting = new Setting();

$general = $setting->category("general")->label("General");
$general->field("logo")->type("image")->label("Logo")->defaultValue("")->attribute("accept", "images/*");
$general->field("year")->type("string")->label("Year")->defaultValue("1987")->attribute("type", "number")->attribute("min", 0)->attribute("max", 9999);

$social = $setting->category("social")->label("Social Media");
$social->field("facebook")->label("Facebook")->icon("mdiFacebook")->defaultValue("#");
$social->field("instagram")->label("Instagram")->icon("mdiInstagram")->defaultValue("#");
$social->field("youtube")->label("Youtube")->icon("mdiYoutube")->defaultValue("#");
$social->field("email")->label("Email")->icon("mdiEmail")->defaultValue("#");
$social->field("phone1")->label("Phone1")->icon("mdiPhone")->defaultValue("#");
$social->field("phone2")->label("Phone2")->icon("mdiPhone")->defaultValue("#");
$location = $setting->category("location")->label("Location");
$location->field("location-link")->label("Location-link")->icon("mdiLocation")->defaultValue("#");
$location->field("location1")->label("Location")->icon("mdiLocation")->defaultValue("#");
$location->field("location2")->label("Location")->icon("mdiLocation")->defaultValue("#");

return $setting();
