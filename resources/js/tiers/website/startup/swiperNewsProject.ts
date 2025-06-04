/**
 * swiperNewsProject.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, May 9, 2025 at 03:06 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/swiperNewsProject.vue"
import bootstrap from "../bootstrap/swiperNewsProject"

const app = createApp("swipernewsproject", AppComponent)
bootstrap(app)
app.mount()
