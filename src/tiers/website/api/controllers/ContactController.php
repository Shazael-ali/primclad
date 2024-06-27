<?php

namespace app\tiers\website\api\controllers;

use Yii;
use app\components\inherits\rest\Controller;


class ContactController extends Controller
{
    public function actionTest()
{
    $formData = Yii::$app->request->post('formData');
    $name = $formData['name'];
    $email = $formData['email'];
    $phone = $formData['phone'];
    $message = $formData['message'];

    $htmlBody = "
        <html>
        <head>
            <style>
                /* ... (CSS styles) */
            </style>
        </head>
        <body>
            <div class='container'>
                <h1>Contact Form Submission</h1>
                <p><strong>Name:</strong> $name</p>
                <p><strong>Email:</strong> $email</p>
                <p><strong>Phone:</strong> $phone</p>
                <p><strong>Message:</strong></p>
                <p>$message</p>
            </div>
        </body>
        </html>
    ";

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Handle invalid email error
        return "Invalid email address";
    }

    
    Yii::$app->mailer->compose()
        ->setFrom($email)
        ->setTo(Yii::$app->params['senderEmail'])
        ->setSubject('Contact Form Submission')
        ->setHtmlBody($htmlBody)
        ->send();

    
    return "Email sent successfully";
}
}
