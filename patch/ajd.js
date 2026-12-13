import {} from "../lang.js";

// Accessibility Patch: Advanced Job Description (AJD)

export function fixAJD() {

  // Fix: The in-page navigation highlights the current section visually (an "active" class on the <li>, set by click
  // and by scrolling), but doesn't expose it to AT. Mirror that state with aria-current on the link. If nothing is
  // active yet (e.g. on page load), the first link is current.

  const ajdNavigation = document.querySelectorAll(".ajd_navigation");

  ajdNavigation.forEach(function(nav) {

    const navLinks = nav.querySelectorAll(".ajd_navigation__a");

    if (!navLinks.length) return;

    function setCurrent() {

      const activeLink = nav.querySelector(".ajd_navigation__li.active .ajd_navigation__a") || navLinks[0];

      navLinks.forEach(function(link) {

        if (link === activeLink) {

          link.setAttribute("aria-current", "true");

        } else {

          link.removeAttribute("aria-current");

        }

      });

    }

    setCurrent();

    // Note: Only class changes are watched, so setting aria-current here doesn't re-trigger the observer.

    const navObserver = new MutationObserver(setCurrent);

    navObserver.observe(nav, { attributes: true, subtree: true, attributeFilter: ["class"] });

  });

}
