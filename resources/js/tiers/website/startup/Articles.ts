/**
 * Articles.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, September 26, 2023 at 04:07 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Articles.vue"
import bootstrap from "../bootstrap/Articles"

const app = createApp("articles", AppComponent)
bootstrap(app)
app.mount()
