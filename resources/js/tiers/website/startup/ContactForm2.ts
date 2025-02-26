/**
 * ContactForm2.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, February 26, 2025 at 10:23 AM GMT+2
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/ContactForm2.vue"
import bootstrap from "../bootstrap/ContactForm2"

const app = createApp("contactform2", AppComponent)
bootstrap(app)
app.mount()
