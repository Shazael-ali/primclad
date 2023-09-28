/**
 * SideMenu.vue Startup File
 *
 * @project primeclad
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, September 18, 2023 at 08:49 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/SideMenu.vue"
import bootstrap from "../bootstrap/SideMenu"

const app = createApp("sidemenu", AppComponent)
bootstrap(app)
app.mount()
