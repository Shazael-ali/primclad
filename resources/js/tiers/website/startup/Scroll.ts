/**
 * Scroll.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, September 6, 2024 at 10:50 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Scroll.vue"
import bootstrap from "../bootstrap/Scroll"

const app = createApp("scroll", AppComponent)
bootstrap(app)
app.mount()
