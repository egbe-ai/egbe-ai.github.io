import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "localize-app-store-screenshots-or-text-first";

export const storeLocalization: Post = {
  slug,
  title: "Should you localize your App Store screenshots or listing text first?",
  description: "Compare two Apple Maps illustrations to decide which part of your US listing to translate first and when to leave a feature claim out.",
  category: "App stores",
  publishedAt: "2026-12-25",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two captions describe the same selected area before the download starts.",
  },
  sections: [
    ["two-languages", "Two languages"],
    ["screen-details", "Screen details"],
    ["what-to-translate", "What to translate"],
    ["check-captions", "Check captions"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your walking guide has its first paying customers in the US. You want to show Spanish-speaking walkers how to save a neighborhood map before they leave home. You have time today to work on either the description or the first screenshot.</p>
        <p><strong>Start with the screenshot if the buyer needs to recognize a button.</strong> Check that the action works in Spanish, then capture that screen. If the image shows only the result and makes sense without words, units or plan details, start with the description.</p>
        <p>There’s a third option. If you can’t verify that the buyer can use the feature in their language, region and plan, leave the claim out of both.</p>
      <section id="two-languages">
        <h2>One storefront, two languages</h2>
        <p>A <a href="https://www.reddit.com/r/AppStoreOptimization/comments/1ye8yca/when_you_add_a_new_app_store_country_do_you/" target="_blank" rel="noopener">developer asked which part of a listing to translate first</a> when expanding to another country. You can face the same choice without leaving the US. Keep <a href="/blog/market-research-for-founders/#segment-after-sales">the audience you want to reach</a> and the task fixed. Change the language.</p>
        <p><a href="https://developer.apple.com/localization/" target="_blank" rel="noopener">Apple’s localization guide</a> covers testing the interface and adapting your product page. Three language labels matter when you put those steps together.</p>
        <ul>
          <li><strong>App Store listing.</strong> <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/app-store-localizations/" target="_blank" rel="noopener">App Store Connect</a> lists English (US) as the default for the US storefront and Spanish (Mexico) as one of its additional options.</li>
          <li><strong>App interface.</strong> The <a href="https://apps.apple.com/us/app/apple-maps/id915056765" target="_blank" rel="noopener">US Apple Maps listing</a> includes English and Spanish among the languages the app supports. A language list alone can’t show you what a particular button says.</li>
          <li><strong>Help page.</strong> Apple uses <code>es-us</code> for its Spanish-language iPhone guide for the US. That address identifies the guide. It doesn’t tell you which App Store localization a buyer saw.</li>
        </ul>
        <p>We checked the listing, guides and illustrations on December 17, 2026. The images below are linked examples from the iPhone guide. We didn’t test a phone or inspect anyone’s settings.</p>
      </section>
      <section id="screen-details">
        <h2>What has the walker actually done?</h2>
        <p>Follow the profile menu in the <a href="https://support.apple.com/guide/iphone/download-offline-maps-iphcfb5f5bc6/27/ios/27" target="_blank" rel="noopener">English instructions</a> or the <a href="https://support.apple.com/es-us/guide/iphone/iphcfb5f5bc6/27/ios/27" target="_blank" rel="noopener">Spanish instructions</a>. The English route goes through <strong>Offline Maps</strong> and <strong>Add Offline Map</strong>. In Spanish, look for <strong><bdi lang="es">Mapas sin conexión</bdi></strong> and <strong><bdi lang="es">Agregar mapa sin conexión</bdi></strong>. Both guides say availability varies by region.</p>
        <p>Now open the <a href="https://ipcdn-web.apple.com/assets/v2/web/afb358b7-c090-403d-b1d9-c61043ad9e33" target="_blank" rel="noopener">English illustration</a> and the <a href="https://ipcdn-web.apple.com/assets/v2/web/1bfca12e-72a6-4a2d-aa88-54c53d29145d" target="_blank" rel="noopener">Spanish illustration</a>. The walker is already past those menus.</p>
        <table role="table" className={styles.comparison}>
          <caption>One selected map area in two Apple Maps illustrations</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What to check</th><th role="columnheader" scope="col">English image</th><th role="columnheader" scope="col">Spanish image</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">What will download?</th><td role="cell"><span aria-hidden="true">English image</span>The area inside the adjustable frame around the Golden Gate Bridge</td><td role="cell"><span aria-hidden="true">Spanish image</span>The same framed area</td></tr>
            <tr role="row"><th role="rowheader" scope="row">How big is this selection?</th><td role="cell"><span aria-hidden="true">English image</span>Size of selected map, 268.9 MB</td><td role="cell"><span aria-hidden="true">Spanish image</span><bdi lang="es">Tamaño del mapa seleccionado</bdi>, 268.9 MB</td></tr>
            <tr role="row"><th role="rowheader" scope="row">What can the walker do next?</th><td role="cell"><span aria-hidden="true">English image</span>Cancel or Download</td><td role="cell"><span aria-hidden="true">Spanish image</span><bdi lang="es">Cancelar</bdi> or <bdi lang="es">Descargar</bdi></td></tr>
            <tr role="row"><th role="rowheader" scope="row">What does the map scale show?</th><td role="cell"><span aria-hidden="true">English image</span>0 to 3.75 mi</td><td role="cell"><span aria-hidden="true">Spanish image</span>0 to 6 km</td></tr>
          </tbody>
        </table>
        <p><strong>The walker has selected an area. The download still needs to start.</strong> The blue button offers the next action. A caption saying “Your map is ready offline” would put the buyer a step ahead of the image.</p>
        <p>The 268.9 MB figure belongs to the area inside the frame. It tells you the size of this download. It says nothing about free space on the phone or the size of a different map. The scale at the top helps you judge distances on the map. Neither value gives you a walking route length. The two illustrations also don’t explain why the units differ.</p>
      </section>
      <section id="what-to-translate">
        <h2>Two ways to spend the first hour</h2>
        <p>Consider two possible images for your own fictional walking guide. Use your own app and wording for both.</p>
        <h3 id="screenshot-first">If the image teaches an action, capture it first</h3>
        <p>Open the same neighborhood on the same plan in both languages. Check that you can select the area, start the download and open the saved map afterward without a connection. Capture the selection step in each language. Make sure the button, area and file size remain legible at the size a buyer will see.</p>
        <p>Try this pair of captions for the selection screen.</p>
        <table role="table" className={styles.comparison}>
          <caption>Captions for the selection step</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">English</th><th role="columnheader" scope="col">Spanish</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Choose an area to download</th><td role="cell"><span aria-hidden="true">Spanish</span><bdi lang="es">Elige una zona para descargar</bdi></td></tr>
          </tbody>
        </table>
        <p>Give each version to someone who reads that language. Ask them to point to the area, explain the size and show which button starts the download. Ask one last question before revealing the next screen. “Could you put your phone in airplane mode and use this map right now?”</p>
        <p>If the answer is “yes” based on the selection alone, check the caption and the image together. Replacing the headline while leaving an unfamiliar button underneath can still leave the reader guessing.</p>
        <h3 id="description-first">If the image shows the result, write the description first</h3>
        <p>Suppose your opening image shows an illustrated neighborhood map with landmarks and a highlighted walk. There are no instructions, labels, units or pricing conditions to interpret. The route looks the same in both languages. Start with the sentence explaining what the buyer can do with it.</p>
        <p>For example, if you’ve verified offline access on the paid plan, try “On the paid plan, download a neighborhood map before you go.” In Spanish, “<bdi lang="es">Con el plan de pago, descarga un mapa del barrio antes de salir.</bdi>”</p>
        <p>A picture of a route can show its shape. It can’t establish that the map will open offline. If you only checked the English build or tested with a different plan, keep the offline promise out until you can reproduce it. Use a verified description of the route instead.</p>
        <p>Whichever item you work on first, review the complete page in both languages before you <a href="/blog/next-acquisition-channel/#compare-channels">choose where to show it to buyers</a>.</p>
      </section>
      <section id="check-captions">
        <h2>Check a caption pair against the screen</h2>
        <PlanPrompt>{"Draft a private review of two captions for the same US walking app.\nEnglish — Choose an area to download\nSpanish — Tu mapa ya está disponible sin conexión\n\nBoth images show a selected area, a file size and a button to start\nthe download. The buttons read Download and Descargar. We have no\nconfirmation of offline access for the Spanish build on the paid plan\nin the area shown.\n\nDescribe the step each caption implies. Which one goes too far?\nSuggest a matched pair for this step. Name the evidence needed\nbefore we can promise the result. Choose the screenshot or description\nto work on first. Would your answer change for a finished route image\nwith no labels, units or conditions?\n\nUse these notes only. Do not access accounts, edit the listing,\ncontact anyone, spend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_localize_caption_check">Open Egbe Dashboard to compare two captions and flag unsupported claims</a>
      </aside>
    </>
  );
}
