/**
 * ContactForm2.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, April 25, 2025 at 11:42 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/ContactForm2.vue"
import bootstrap from "../bootstrap/ContactForm2"

const app = createApp("contactform2", AppComponent)
bootstrap(app)
app.mount()
