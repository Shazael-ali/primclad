<?php

namespace app\tiers\website\api\controllers;

use app\components\inherits\rest\Controller;
use app\enums\ContentStatus;
use app\models\Content;
use yii\data\ActiveDataProvider;

class ContentController extends Controller
{
    public function actionArticles()
    {

        // return $blogCards;

        $query =  Content::find()->where(['type' => 'news', 'status' => ContentStatus::ACTIVE->value])->andWhere(['=', new \yii\db\Expression('JSON_UNQUOTE(JSON_EXTRACT(attrs, "$.top"))'), '0']);

        return createObject([
            'class' => ActiveDataProvider::class,
            'query' => $query,
        ]);
    }
}
