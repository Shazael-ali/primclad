/**
 * Categories.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, February 14, 2025 at 11:42 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Categories.vue"
import bootstrap from "../bootstrap/Categories"

const app = createApp("categories", AppComponent)
bootstrap(app)
app.mount()
