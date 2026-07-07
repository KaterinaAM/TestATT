import initDropdown from "./dropdown";
import initReviews from "./reviews";
import initSchedule from "./schedule";
import initBurger from "./burger";

export default function initApp() {

    initDropdown();
    document.querySelector(".hero__scroll")
?.addEventListener("click", () => {

    document
        .querySelector("#schedule")
        ?.scrollIntoView({
            behavior: "smooth"
        });

});
    initReviews();
    initSchedule();
    initBurger();

}