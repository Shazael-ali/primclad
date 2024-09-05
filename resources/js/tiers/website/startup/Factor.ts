/**
 * Factor.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, September 4, 2024 at 11:36 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Factor.vue"
import bootstrap from "../bootstrap/Factor"

const app = createApp("factor", AppComponent)
bootstrap(app)
app.mount()
