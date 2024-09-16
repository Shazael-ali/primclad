/**
 * Subb.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, September 13, 2024 at 02:04 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Subb.vue"
import bootstrap from "../bootstrap/Subb"

const app = createApp("subb", AppComponent)
bootstrap(app)
app.mount()
