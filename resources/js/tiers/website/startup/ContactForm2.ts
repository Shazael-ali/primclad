/**
 * ContactForm2.vue Startup File
 *
 * @project Prime Clad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, June 19, 2024 at 08:11 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/ContactForm2.vue"
import bootstrap from "../bootstrap/ContactForm2"

const app = createApp("contactform2", AppComponent)
bootstrap(app)
app.mount()
