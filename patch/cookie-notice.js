import {} from "../lang.js";

// Accessibility Patch: Cookie Notice

export function fixCookieNotice() {

  // Fix: The "Manage Settings" button takes the user to the cookie settings, so it should read back as a link.
  // Note: There are two notice types. #system-ialert gives the button an ID. #igdpr-alert doesn't, so we target the
  // button that is neither Accept nor Reject. This avoids relying on the button's (translated) text.

  const manageSettingsBtns = document.querySelectorAll("#system-ialert-manage-button, #igdpr-alert button:not(#igdpr-button, #igdpr-reject-button)");

  manageSettingsBtns.forEach(function(btn) {

    btn.setAttribute("role", "link");

    // Fix: Links don't activate with the spacebar, so block it. Buttons activate on keyup in some browsers, so both
    // keydown and keyup are covered.

    function blockSpacebar(e) {

      if (e.key === " " || e.key === "Spacebar") {

        e.preventDefault();

      }

    }

    btn.addEventListener("keydown", blockSpacebar);
    btn.addEventListener("keyup", blockSpacebar);

  });

}
