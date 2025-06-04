/**
 * Factor.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, April 25, 2025 at 11:42 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Factor.vue"
import bootstrap from "../bootstrap/Factor"

const app = createApp("factor", AppComponent)
bootstrap(app)
app.mount()
