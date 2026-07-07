export default function initReviews() {

    const reviews = [
        {
            name: "Марина",
            city: "Санкт-Петербург",
            stars: 5,
            date: "11 июня 2026",
            avatar: "https://i.pravatar.cc/80?img=12",
            short: "Поездка очень понравилась...",
            full: "Поездка очень понравилась! Усадьба Огинского, которого знают все, но знают о нём гораздо меньше. Экскурсия была великолепной."
        },
        {
            name: "Светлана",
            city: "Минск",
            stars: 5,
            date: "18 июня 2026",
            avatar: "https://i.pravatar.cc/80?img=25",
            short: "Очень интересная экскурсия...",
            full: "Очень интересная экскурсия. Брестская крепость оставила огромное впечатление. Организация на высшем уровне."
        },
        {
            name: "Игорь",
            city: "Москва",
            stars: 4,
            date: "25 июня 2026",
            avatar: "https://i.pravatar.cc/80?img=33",
            short: "Замечательная поездка...",
            full: "Спасибо организаторам! Всё прошло отлично. Хотелось бы только немного больше свободного времени."
        }
    ];

    const track = document.querySelector(".reviews__track");

    if (!track) return;

    track.innerHTML = reviews.map(review => `
        <article class="review-card">

            <div class="review-card__top">

                <img src="${review.avatar}" class="review-card__avatar">

                <div class="review-card__info">

                    <div class="review-card__name">
                        ${review.name},
                        <span>${review.city}</span>
                    </div>

                    <div class="review-card__stars">
                        ${"★".repeat(review.stars)}${"☆".repeat(5-review.stars)}
                    </div>

                </div>

                <div class="review-card__date">
                    ${review.date}
                </div>

            </div>

            <p class="review-card__text">

                ${review.short}

                <span class="review-card__more">
                    далее...
                </span>

            </p>

            <div class="review-card__full" hidden>
                ${review.full}
            </div>

        </article>
    `).join("");

    const cards = track.querySelectorAll(".review-card");

    let current = 0;

    const next = document.querySelector(".reviews__next");
    const prev = document.querySelector(".reviews__prev");

    function visible() {
        return window.innerWidth < 992 ? 1 : 2;
    }

    function update() {

        const width = cards[0].offsetWidth + 24;

        track.style.transform = `translateX(-${current * width}px)`;

    }

    next.onclick = () => {

        if (current < cards.length - visible()) {

            current++;

            update();

        }

    };

    prev.onclick = () => {

        if (current > 0) {

            current--;

            update();

        }

    };

    window.addEventListener("resize", update);

    update();

    const modal = document.querySelector(".review-modal");

    const modalText = document.querySelector(".review-modal__text");

    document.querySelectorAll(".review-card__more").forEach(btn => {

        btn.onclick = () => {

            modalText.textContent =
                btn.parentElement.nextElementSibling.textContent;

            modal.classList.add("active");

        };

    });

    document.querySelector(".review-modal__close").onclick = () => {

        modal.classList.remove("active");

    };

    modal.onclick = e => {

        if (e.target === modal)

            modal.classList.remove("active");

    };

}