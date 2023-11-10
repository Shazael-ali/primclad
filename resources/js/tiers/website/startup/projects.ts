/**
 * projects.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, November 9, 2023 at 04:40 PM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/projects.vue"
import bootstrap from "../bootstrap/projects"

const app = createApp("projects", AppComponent)
bootstrap(app)
app.mount()
