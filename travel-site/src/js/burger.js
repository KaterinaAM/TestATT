export default function initBurger() {

    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".header__nav");

    if (!burger || !nav) return;

    burger.addEventListener("click", (e) => {

        e.stopPropagation();

        burger.classList.toggle("active");
        nav.classList.toggle("active");

        document.body.classList.toggle("lock");

    });

    // Закрытие при клике на пункт меню
    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            burger.classList.remove("active");
            nav.classList.remove("active");
            document.body.classList.remove("lock");

        });

    });

    // Закрытие по клику вне меню
    document.addEventListener("click", (e) => {

        if (
            !nav.contains(e.target) &&
            !burger.contains(e.target)
        ) {

            burger.classList.remove("active");
            nav.classList.remove("active");
            document.body.classList.remove("lock");

        }

    });

}