/**
 * Content.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, June 19, 2024 at 08:11 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Content.vue"
import bootstrap from "../bootstrap/Content"

const app = createApp("content", AppComponent)
bootstrap(app)
app.mount()
