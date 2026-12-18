// Accessibility Patch: Mindreader List

export function fixMindReaderList() {

  // Fix: Add role of listbox to each UL

  const mindReaderLists = document.querySelectorAll(".mindreader-results, .typeahead");

  mindReaderLists.forEach(function(list, index) {

    // Precompute list attributes

    const listID = list.getAttribute("id");
    const ariaLabelledBy = listID.replace("-mindreader", "-label");

    // Fix: Skip lists whose control isn't one fixMindReaderInput() handles. The platform adds an empty results list
    // after other fields too, e.g. native <select>s (Job Category and Location talent community forms) and the
    // keyword input (its suggestions use a separate popup, see fixKeywordSearch()). Those labels never get the
    // "-label" ID, so patching these lists would leave an empty listbox with a broken aria-labelledby reference.

    const control = document.getElementById(listID.replace("-mindreader", ""));

    if (control && !control.matches("input.search-location, input.keyword-category, input.keyword-location, input.keyword-facet")) return;

    // Add ARIA attributes to each list

    list.setAttribute("role", "listbox");
    list.setAttribute("aria-labelledby", ariaLabelledBy);

    // Process each list item

    const items = list.querySelectorAll("li");

    items.forEach(function(item, itemIndex) {

      // Generate unique IDs for options

      const optionID = "combobox-item-" + (index + 1) + "-" + (itemIndex + 1);

      // Add role and ID to each item

      item.setAttribute("role", "option");
      item.setAttribute("id", optionID);

    });

  });

}
