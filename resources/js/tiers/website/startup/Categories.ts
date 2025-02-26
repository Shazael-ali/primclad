/**
 * Categories.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, February 26, 2025 at 10:23 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Categories.vue"
import bootstrap from "../bootstrap/Categories"

const app = createApp("categories", AppComponent)
bootstrap(app)
app.mount()
