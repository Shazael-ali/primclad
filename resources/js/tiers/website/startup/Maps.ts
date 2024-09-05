/**
 * Maps.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, September 4, 2024 at 04:55 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Maps.vue"
import bootstrap from "../bootstrap/Maps"

const app = createApp("maps", AppComponent)
bootstrap(app)
app.mount()
