<?php
namespace app\tiers\website\api\controllers;
use app\components\inherits\rest\Controller;
use app\models\FormData;
class FormController extends Controller
{
    public function actionSendForm()
    {
        $data = post('formData');
        $subject = 'Prime Clad  Form Message';
        sendEmail([param('senderEmail') => param('senderName')], $subject, 'contact-form', ['data' => $data]);
        return  "success";
    }
}