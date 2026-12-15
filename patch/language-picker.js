import {} from "../lang.js";

// Accessibility Patch: Language Picker

export function fixLanguagePicker() {

  const pageLang = (document.documentElement.getAttribute("lang") || "").toLowerCase().split("-")[0];

  const languageLinks = document.querySelectorAll(".lang-picker__link, .lang-picker__item a, .lang-picker-2__item a, .language-toggle__link a");

  languageLinks.forEach(function(link) {

    // Fix: Each link holds the language's native name and its translated name, which read back together (e.g.
    // "Deutsch Deutsch"). Use the native name as the link's accessible name instead.

    const nativeName = link.querySelector(".lang-picker__native, .lang-picker-2__native");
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

    // Fix: The link for the language the user is already on just reloads the page. Mark it as current and cancel
    // its click, but keep it focusable so keyboard users still hear which language they're on.
    // Note: Only the primary subtag is compared, since <html lang> often includes a region (e.g. "en-US") and
    // data-lang doesn't.

    if (linkLang && pageLang && linkLang.toLowerCase().split("-")[0] === pageLang) {

      link.setAttribute("aria-current", "true");

      // Note: preventDefault() alone isn't enough. TalentBrew's analytics handler for [data-custom-event] is delegated
      // on document and navigates to the link's URL itself after sending the event, so the click is also kept from
      // bubbling up to it. That click is no longer tracked, which is fine since nothing happens.

      link.addEventListener("click", function(e) {

        e.preventDefault();
        e.stopPropagation();

      });

    }

  });

}
