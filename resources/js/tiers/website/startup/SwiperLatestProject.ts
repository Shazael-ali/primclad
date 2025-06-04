/**
 * SwiperLatestProject.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, April 28, 2025 at 08:55 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/SwiperLatestProject.vue"
import bootstrap from "../bootstrap/SwiperLatestProject"

const app = createApp("swiperlatestproject", AppComponent)
bootstrap(app)
app.mount()
