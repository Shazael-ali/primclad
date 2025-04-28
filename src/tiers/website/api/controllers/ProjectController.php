<?php
namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Content;

class ProjectController extends Controller{

 public function actionGetLatestProjects(){
        return  Content::find()->Where(['type' => 'project', 'status' => ContentStatus::ACTIVE->value])->orderBy(['created_at' => SORT_DESC])->limit(6)->all();
    }
}
