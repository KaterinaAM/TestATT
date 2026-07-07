export default function initDropdown() {

    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {

        const btn = dropdown.querySelector(".dropdown__btn");

        btn.addEventListener("click", e => {

            e.stopPropagation();

            dropdowns.forEach(item => {

                if (item !== dropdown)
                    item.classList.remove("open");

            });

            dropdown.classList.toggle("open");

        });

    });

    document.addEventListener("click", () => {

        dropdowns.forEach(item => item.classList.remove("open"));

    });

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            dropdowns.forEach(item => item.classList.remove("open"));

        }

    });

}