import { labelSaveJob } from "../lang.js";

// Accessibility Patch: Save Job Button 

export function fixSaveJobButton() {

  const btnSaveJobs = document.querySelectorAll(".js-save-job-btn, .js-unsave-job-btn");

  btnSaveJobs.forEach((btn) => {

    // Fix: Only add a label when the button has no name of its own (no text, aria-label or aria-labelledby), e.g. an
    // icon-only button. Always overriding it caused 2.5.3 Label in Name failures where the visible text differed (UDS-29411).

    const hasText = btn.textContent.trim() !== "";
    const hasLabel = (btn.getAttribute("aria-label") || "").trim() !== "" || btn.hasAttribute("aria-labelledby");

    if (!hasText && !hasLabel) {

      btn.setAttribute("aria-label", labelSaveJob);

    }

    // Fix: iOS, NVDA bug, state not reading back so need to implicitly add a role of "button" and remove type attribute. Do not remove until support better.

    btn.removeAttribute("type");
    btn.setAttribute("role", "button");

    // Fix: aria-pressed required, which will properly convey state of the button. Load correct state based on data-job-saved attr.

    if(btn.dataset.jobSaved === "true") {

      btn.setAttribute("aria-pressed", "true");

    } else {

      btn.setAttribute("aria-pressed", "false");

    }

    // Fix: Guard so the sitewide re-runs don't stack a new click listener on the same button each time.

    if (btn.dataset.a11ySaveJobBound === "1") return;

    btn.dataset.a11ySaveJobBound = "1";

    btn.addEventListener("click", function() {

      const pressedState = this.dataset.jobSaved === "true" ? "false" : "true";
      const jobId = this.dataset.jobId;
      const relatedSaveBtns = document.querySelectorAll(`.js-save-job-btn[data-job-id="${jobId}"]`);

      // The reason we target data-job-id is in event two or more buttons exist on the page for the same job. Job detail pages often have more than one. 

      relatedSaveBtns.forEach((saveBtn) => {
    
        saveBtn.setAttribute("aria-pressed", pressedState);

      });

    });

  });

}
