// Announce slide changes for the Section 11 double carousel - Spell
// Companion to the "Temp fix for double carousel" script. Announces the title (icon carousel)
// plus the body copy (copy carousel). Listens on the copy carousel only, since the icon carousel
// is synced to it via asNavFor and would cause a duplicate announcement.
// See https://fdjunited-v3.runmytests.eu/en/your-playing-field

(() => {

    const isFrench = document.documentElement.lang.toLowerCase().startsWith("fr");

    const slideLabel = (number, total) => isFrench ? `Diapositive ${number} sur ${total}` : `Slide ${number} of ${total}`;

    const sliderGroups = document.querySelectorAll(".section11__slider-group");

    sliderGroups.forEach((group) => {

        const copySlider = group.querySelector(".section11-slider-copy");

        if (!copySlider) return;

        window.jQuery(copySlider).on("afterChange", (event, slick, currentSlide) => {

            const title = group.querySelector(`.section11-slider-icons .slick-slide[data-slick-index="${currentSlide}"] .section11-slider-icons__copy`);
            const titleText = title?.textContent.trim() ?? "";
            const bodyText = slick.$slides[currentSlide]?.textContent.replace(/\s+/g, " ").trim() ?? "";
            const slideText = [titleText, bodyText].filter(Boolean).join(". ");
            const slideNumber = currentSlide + 1;
            const totalSlides = slick.slideCount;

            const ariaAnnc = document.querySelector("#magicbullet-message");

            if (ariaAnnc) {

                ariaAnnc.textContent = `${slideLabel(slideNumber, totalSlides)}. ${slideText}`;

            }

        });

    });

})();
