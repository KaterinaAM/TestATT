export default function initSchedule() {

    const searchBtn = document.querySelector("#searchBtn");
    const cards = document.querySelectorAll(".tour-card");

    const dateFrom = document.querySelector("#dateFrom");
    const dateTo = document.querySelector("#dateTo");

    

    searchBtn.addEventListener("click", () => {

        const from = dateFrom.value;
        const to = dateTo.value;

        cards.forEach(card => {

            const cardDate = card.dataset.date;

            let visible = true;

            if (from && cardDate < from) {
                visible = false;
            }

            if (to && cardDate > to) {
                visible = false;
            }

            card.style.display = visible ? "block" : "none";

        });

    });


    

    const modal = document.querySelector(".booking-modal");

    const closeBtn =
        document.querySelector(".booking-modal__close");

    const bookingButtons =
        document.querySelectorAll(".tour-card__btn");

    bookingButtons.forEach(btn => {

        btn.addEventListener("click", () => {

            modal.classList.add("active");

        });

    });


    closeBtn.addEventListener("click", () => {

        modal.classList.remove("active");

    });


    modal.addEventListener("click", e => {

        if (e.target === modal) {

            modal.classList.remove("active");

        }

    });


    
    const form = document.querySelector("#bookingForm");

    form.addEventListener("submit", e => {

        e.preventDefault();

        alert("✅ Бронирование успешно оформлено!");

        form.reset();

        modal.classList.remove("active");

    });

}