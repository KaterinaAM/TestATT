import "./scss/style.scss";

import header from "./html/header";
import hero from "./html/hero";
import schedule from "./html/schedule";
import reviews from "./html/reviews";
import footer from "./html/footer";

import initApp from "./js/app";

document.querySelector("#app").innerHTML = `
${header()}
<main>
    ${hero()}
    ${schedule()}
    ${reviews()}
</main>
${footer()}
`;

initApp();