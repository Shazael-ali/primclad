<?php

namespace app\tiers\website\api\controllers;

use Yii;
use app\components\inherits\rest\Controller;
use app\enums\CategoryStatus;
use app\models\Category;
use app\models\Content;
use app\models\ContentCategory;

class CategoryController extends Controller
{
    public function actionCategories($cid = 'undefined')
    {
        $query = (new \yii\db\Query())
            ->select([
                'content.*',
                'content.attrs AS content_attrs',
                'content_category.*',
                'content_local.*',
                'category_local.*',
                'category_local.*',
                'content_local.title As content_title',
                // 'content.attrs.image.url As IMAGE',
            ])
            ->from('content')
            ->innerJoin('content_category', 'content_category.content_id = content.id')
            ->innerJoin('content_local', 'content_local.content_id = content.id')
            ->innerJoin('category_local', 'category_local.category_id = content_category.category_id')
            ->andwhere(['content_local.language' => 'en'])
            ->andwhere(['category_local.language' => 'en']);

        // Conditionally add the WHERE clause if $cid is not null
        if ($cid !== 'undefined') {
            $query->andWhere(['content_category.category_id' => $cid]);
        }

        $contents = $query->all();

        return $contents;
        // var_dump($contents);
    }
}
