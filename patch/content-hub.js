// Accessibility Patch: Content Hub

export function fixContentHub(hub) {

  // Fix: When "See More" / "Load More" reveals more items, focus stays on the button, so keyboard and screen reader
  // users have to find where the new items start. Move focus to the first newly revealed item's link instead.
  // Note: The hub already announces "X new items have been loaded." in its own live region, so no message is needed here.

  const loadMoreBtn = hub.querySelector(".js-hub-load-more-button");

  if (!loadMoreBtn) return;

  let hiddenItems = [];

  const revealObserver = new MutationObserver(function() {

    const firstRevealed = hiddenItems.find(function(item) {

      return item.classList.contains("showing-by-load");

    });

    if (!firstRevealed) return;

    hiddenItems = [];
    revealObserver.disconnect();

    const firstLink = firstRevealed.querySelector(".js-hub-item-link");

    if (firstLink) {

      firstLink.focus();

    }

  });

  // Note: Listen in the capture phase on the hub, so the hidden items are recorded before the hub's own click handler
  // reveals them.

  hub.addEventListener("click", function(event) {

    if (!event.target.closest(".js-hub-load-more-button")) return;

    hiddenItems = Array.from(hub.querySelectorAll(".js-hub-item.hidden-by-load"));

    if (!hiddenItems.length) return;

    revealObserver.observe(hub, { attributes: true, subtree: true, attributeFilter: ["class"] });

  }, true);

}
