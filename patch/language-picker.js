import {} from "../lang.js";

// Accessibility Patch: Language Picker

export function fixLanguagePicker() {

  const languageLinks = document.querySelectorAll(".lang-picker__link, .lang-picker__item a, .lang-picker-2__item a, .language-toggle__link a");

  languageLinks.forEach(function(link) {

    // Fix: Each link holds the language's native name and its translated name, which read back together (e.g.
    // "Deutsch Deutsch"). Use the native name as the link's accessible name instead.

    const nativeName = link.querySelector(".lang-picker__native");
    const linkLabel = nativeName ? nativeName.textContent.trim() : "";

    if (linkLabel) {

      link.setAttribute("aria-label", linkLabel);

    }

    // Fix: Set the link's language so its name is pronounced correctly, and hreflang so the target page's language
    // is exposed.

    const linkLang = link.dataset.lang;

    if (linkLang) {

      link.setAttribute("lang", linkLang);
      link.setAttribute("hreflang", linkLang);

    }

  });

}
