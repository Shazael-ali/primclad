/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */

import "@scss/tiers/website/website.scss";
import "./card-swipper.js";

(() => {
  function main() {
    subMenuActions();
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();

function subMenuActions() {
  let zIndex = 1000;
  let elements: any = [];
  document.querySelectorAll(".menu a.has-sub").forEach((a) => {
    const id = a.id;
    const sub = document.querySelector(`[data-target=${id}]`);
    if (sub) {
      elements.push([a, sub]);
      a.addEventListener("mouseover", () => {
        sub.classList.add("active");
        sub.style.zIndex = ++zIndex;
      });
    }
  });
  document.addEventListener("mouseover", (event) => {
    elements.forEach(([a, sub]) => {
      if (
        !(
          a === event.target ||
          a.contains(event.target) ||
          sub === event.target ||
          sub.contains(event.target)
        )
      ) {
        sub.classList.remove("active");
      }
    });
  });
}
