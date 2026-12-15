/*!

  Radancy MagicBullet: Accessibility Patch

  Contributor(s):
  Michael "Spell" Spellacy

*/

import { observeComponent, bindComponents } from "./util/observe-component.js";
import { runSafely } from "./util/run-safely.js";

import { fixA11y } from "./patch/a11y.js";
import { fixAdvancedSearchForm } from "./patch/advanced-search-form.js";
import { fixAJD } from "./patch/ajd.js";
import { fixAltAttribute } from "./patch/alt-attribute.js";
import { fixAppliedFilter } from "./patch/applied-filter.js";
import { fixCookieManagement } from "./patch/cookie-management.js";
import { fixCookieNotice } from "./patch/cookie-notice.js";
import { fixCMS } from "./patch/cms.js";
import { fixContentHub } from "./patch/content-hub.js";
import { fixDataForm } from "./patch/data-form.js";
import { fixGlobalDisclosure } from "./patch/global-disclosure.js";
import { fixIframeElement } from "./patch/iframe-element.js";
import { fixKeywordSearch } from "./patch/keyword-search.js";
import { fixLanguagePicker } from "./patch/language-picker.js";
import { fixInputElements } from "./patch/input-elements.js";
import { fixMindReaderInput } from "./patch/mind-reader-input.js";
import { fixMindReaderList } from "./patch/mind-reader-list.js";
import { fixHeader } from "./patch/header.js";
import { fixJobDescription } from "./patch/job-description.js";
import { fixJobLocation } from "./patch/job-location.js";
import { fixJobMap } from "./patch/job-map.js";
import { fixSaveJobButton } from "./patch/save-job-button.js";
import { fixSavedJobsLink } from "./patch/saved-jobs-link.js";
import { fixSearchForm } from "./patch/search-form.js";
import { fixSearchFilters } from "./patch/search-filters.js";
import { fixSearchResults } from "./patch/search-results.js";
import { fixSearchSort } from "./patch/search-sort.js";
import { fixSearchPagination } from "./patch/search-pagination.js";
import { fixSitemap } from "./patch/sitemap.js";
import { fixSocialShare } from "./patch/social-share.js";
import { fixPrivacyNotice } from "./patch/privacy-notice.js";

// Note: The language pack is imported like any other module (see the patch/ files), so the browser has run it, and
// every label is set, before this file runs. No loader or callback needed.

console.log("%cMagicBullet%cv4.4.0", "background: #2d2d2d; color: #fff; padding: 6px 10px; border-radius: 16px 0 0 16px; font-weight: 600;" , "background: #6e00ee; color: #fff; padding: 6px 10px; border-radius: 0 16px 16px 0; font-weight: 600;");

const bodyNode = document.body;

// Add A11y hook for implementation team. May come in handy. Or not.

bodyNode.classList.add("magicbullet-a11y");

// Add global aria-live to pass messages to when needed.

const existingLiveRegion = document.querySelector("#magicbullet-message");

if(!existingLiveRegion) {

  const liveRegion = document.createElement("div");

  liveRegion.classList.add("magicbullet-visually-hidden");
  liveRegion.setAttribute("id", "magicbullet-message");
  liveRegion.setAttribute("aria-live", "polite");
  bodyNode.append(liveRegion);

}

// Architecture: Each component fix owns a MutationObserver scoped to its own container (see initComponentPatch()
// and observeComponent()), so a change in one component only re-runs that component's fix. The one page-wide
// observer below handles the two jobs that have no single container: running the sitewide fixes (images, iframes,
// checkboxes, disclosures, save job buttons) and discovering component containers added or replaced after load.

const pageNode = document.querySelector("#page") || bodyNode;

const pageConfig = { childList: true, subtree: true };

// Fix: Some components are injected straight into <body>, outside #page (e.g. the cookie consent dialog,
// #system-ialert, and MindReader's result lists). Also watch body's direct children (not its subtree, so busy
// third-party widgets don't trigger runs) so those are found when added, not on the next unrelated #page change.

const bodyChildrenConfig = { childList: true };

function observeSitewide() {

  sitewideObserver.observe(pageNode, pageConfig);

  if (pageNode !== bodyNode) {

    sitewideObserver.observe(bodyNode, bodyChildrenConfig);

  }

}

// Note: The first mutation disconnects the observer and schedules one run after the burst settles. No clearTimeout is
// needed: the callback can't fire again until the timer has run and reconnected the observer. Mutations made while
// disconnected are still covered, since the run scans the whole page.

const sitewideObserver = new MutationObserver(function(mutations) {

  // Fix: Ignore text-only changes (e.g. a video player's time display updating every second). Every sitewide fix and
  // component lookup targets elements, so only re-run when an element is added. Removals are skipped too, since a
  // removed element has nothing left to fix.

  const elementAdded = mutations.some(function(mutation) {

    return Array.from(mutation.addedNodes).some(function(node) {

      return node.nodeType === Node.ELEMENT_NODE;

    });

  });

  if (!elementAdded) return;

  sitewideObserver.disconnect();

  setTimeout(function() {

    initDynamicPatch();

    bindComponents();

    observeSitewide();

  }, 1000);

});

initStaticPatch();

initDynamicPatch();

initComponentPatch();

observeSitewide();

// Accessibility Patch: Dynamic (Sitewide)
// Desc: These fixes target elements that can appear anywhere on the page, with no single container to observe.
// They run on page load and again whenever the sitewide observer sees a change under #page.

function initDynamicPatch() {

  runSafely(fixAltAttribute);
  runSafely(fixGlobalDisclosure);
  runSafely(fixIframeElement);
  runSafely(fixInputElements);
  runSafely(fixSaveJobButton);

  console.log("%cMagicBullet%cDynamic Scripts \u2714", "background: #2d2d2d; color: #fff; padding: 6px 10px; border-radius: 16px 0 0 16px; font-weight: 600;" , "background: #228B22; color: #fff; padding: 6px 10px; border-radius: 0 16px 16px 0; font-weight: 600;");

}

// Accessibility Patch: Dynamic (Components)
// Desc: These fixes each target a specific component. Each component instance is fixed once when found, then
// re-fixed by its own observer whenever its container changes. See observeComponent() for the options.

function initComponentPatch() {

  observeComponent(".search-results-options", fixAppliedFilter);
  observeComponent(".data-form", fixDataForm);

  // Note: The hub fix binds its own click listener and observer once per hub, so it doesn't need a re-run observer.

  observeComponent(".js-hub", fixContentHub, { observe: false });

  // Note: Observing the input's form so the fix re-runs if the autocomplete popup is added after load.
  // The popup's own contents are watched by the dedicated keywordObserver inside fixKeywordSearch().

  observeComponent(".search-keyword", fixKeywordSearch, { target: function(input) { return input.form || input.parentNode; } });
  observeComponent("input.search-location, input.keyword-category, input.keyword-location, input.keyword-facet", fixMindReaderInput, { target: function(input) { return input.form || input.parentNode; } });

  // Note: The list fix runs immediately (no debounce) so roles and IDs are on the options before the user arrows through them.

  observeComponent(".mindreader-status, #wrapper-sel-city", fixMindReaderList, { debounce: 0 });
  observeComponent("#system-imessage", fixPrivacyNotice);
  observeComponent("[data-selector-name=recentlyviewedjoblist]", fixSavedJobsLink, {

    target: function(jobList) { return jobList.parentNode; },
    config: { childList: true, subtree: true, attributes: true, attributeFilter: ["data-recently-viewed-jobs"] },
    debounce: 0

  });

  observeComponent("#search-filters", fixSearchFilters);

  // Note: #search-results is replaced wholesale on update, so these observe its parent. fixSearchResults and fixSearchSort
  // only bind once per component (they manage their own observer/listener), so they don't need a re-run observer.

  observeComponent("#search-results", fixSearchResults, { observe: false });
  observeComponent("select[data-search-results-sort-enhanced='true']", fixSearchSort, { observe: false });
  observeComponent("#search-results", fixSearchPagination, { target: function(searchResults) { return searchResults.parentNode; } });

  bindComponents();

  console.log("%cMagicBullet%cComponent Scripts ✔", "background: #2d2d2d; color: #fff; padding: 6px 10px; border-radius: 16px 0 0 16px; font-weight: 600;" , "background: #228B22; color: #fff; padding: 6px 10px; border-radius: 0 16px 16px 0; font-weight: 600;");

}

// Accessibility Patch: Static
// Desc: These fixes address issues that occur on page load only.

function initStaticPatch() {

  runSafely(fixA11y);
  runSafely(fixAdvancedSearchForm);
  runSafely(fixAJD);
  runSafely(fixCookieManagement);
  runSafely(fixCookieNotice);
  runSafely(fixCMS);
  runSafely(fixHeader);
  runSafely(fixJobDescription);
  runSafely(fixJobLocation); 
  runSafely(fixJobMap);
  runSafely(fixLanguagePicker);
  runSafely(fixSearchForm);
  runSafely(fixSitemap);
  runSafely(fixSocialShare);

  console.log("%cMagicBullet%cStatic Scripts \u2714", "background: #2d2d2d; color: #fff; padding: 6px 10px; border-radius: 16px 0 0 16px; font-weight: 600;" , "background: #228B22; color: #fff; padding: 6px 10px; border-radius: 0 16px 16px 0; font-weight: 600;");

}
