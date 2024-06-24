<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

<?php

namespace app\twig\filters;

use app\lib\TwigFilter;
use Twig\Markup;

class ArabicPhone extends TwigFilter
{
    public function __construct(
        public $content,
        public $currentUrl
    ) {
    }

    public static function name(): string
    {
        return 'arphone';
    }

    public function execute()
    {
        $phone = is_string($this->content) ? $this->content : '';
        $isArabic = $this->isArabicUrl();

        if ($isArabic) {
            $phone = $this->flipPhoneNumber($phone);
        }

        return new Markup(str_replace("\\n", "<br>", nl2br(htmlentities($phone, ENT_QUOTES, 'UTF-8'))), 'UTF-8');
    }

    private function isArabicUrl(): bool
    {
        $urlParts = parse_url($this->currentUrl);
        $path = $urlParts['path'] ?? '';
        $pathSegments = explode('/', trim($path, '/'));

        return count($pathSegments) > 1 && $pathSegments[1] === 'ar';
    }

    private function flipPhoneNumber(string $phone): string
    {
        $flippedChars = [
            '0' => '٠',
            '1' => '١',
            '2' => '٢',
            '3' => '٣',
            '4' => '٤',
            '5' => '٥',
            '6' => '٦',
            '7' => '٧',
            '8' => '٨',
            '9' => '٩',
        ];

        $flippedPhone = strrev(str_replace(array_keys($flippedChars), array_values($flippedChars), $phone));

        return $flippedPhone;
    }
}