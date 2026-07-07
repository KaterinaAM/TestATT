export default function schedule() {
    return `
<section class="schedule" id="schedule">

    <div class="container">

        <h2 class="schedule__title">
            Расписание экскурсии
        </h2>

        <h3 class="schedule__subtitle">
            Тысячелетний Брест и Брестская крепость
        </h3>

        <form class="schedule__search">

            <div class="schedule__field">
                <label>Дата с</label>
                <input type="date" id="dateFrom">
            </div>

            <div class="schedule__field">
                <label>Дата по</label>
                <input type="date" id="dateTo">
            </div>

            <div class="schedule__field">
                <label>Кол-во взрослых</label>

                <select id="adults">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                </select>

            </div>

            <div class="schedule__field">
                <label>Кол-во детей</label>

                <select id="children">
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                </select>

            </div>

            <button
                type="button"
                class="schedule__search-btn"
                id="searchBtn"
            >
                Поиск
            </button>

        </form>


        <div class="schedule__cards">

            <article class="tour-card" data-date="2026-06-18">

                <div class="tour-card__header">

                    <span>18.06.2026 (чт.)</span>

                    <strong>60.00 BYN / 55.00 BYN</strong>

                </div>

                <p>Начало: 18:00 • 4 ч. 15 мин.</p>

                <p class="tour-card__places full">
                    Нет мест
                </p>

            </article>


            <article class="tour-card" data-date="2026-06-25">

                <div class="tour-card__header">

                    <span>25.06.2026 (чт.)</span>

                    <strong>60.00 BYN / 55.00 BYN</strong>

                </div>

                <p>Начало: 18:00 • 4 ч. 15 мин.</p>

                <p class="tour-card__places">
                    Осталось мест: 2
                </p>

                <button class="tour-card__btn">
                    Бронировать
                </button>

            </article>


            <article class="tour-card" data-date="2026-06-25">

                <div class="tour-card__header">

                    <span>25.06.2026 (чт.)</span>

                    <strong>60.00 BYN / 55.00 BYN</strong>

                </div>

                <p>Начало: 18:00 • 4 ч. 15 мин.</p>

                <p class="tour-card__places">
                    Осталось мест: 2
                </p>

                <button class="tour-card__btn">
                    Бронировать
                </button>

            </article>


            <article class="tour-card" data-date="2026-06-25">

                <div class="tour-card__header">

                    <span>25.06.2026 (чт.)</span>

                    <strong>60.00 BYN / 55.00 BYN</strong>

                </div>

                <p>Начало: 18:00 • 4 ч. 15 мин.</p>

                <p class="tour-card__places">
                    Осталось мест: 2
                </p>

                <button class="tour-card__btn">
                    Бронировать
                </button>

            </article>


            <article class="tour-card" data-date="2026-06-25">

                <div class="tour-card__header">

                    <span>25.06.2026 (чт.)</span>

                    <strong>60.00 BYN / 55.00 BYN</strong>

                </div>

                <p>Начало: 18:00 • 4 ч. 15 мин.</p>

                <p class="tour-card__places">
                    Осталось мест: 2
                </p>

                <button class="tour-card__btn">
                    Бронировать
                </button>

            </article>

        </div>

    </div>


    <div class="booking-modal">

        <div class="booking-modal__content">

            <button class="booking-modal__close">
                ×
            </button>

            <h3>
                Бронирование экскурсии
            </h3>

            <form id="bookingForm">

                <input
                    type="text"
                    placeholder="Ваше имя"
                    required
                >

                <input
                    type="tel"
                    placeholder="Телефон"
                    required
                >

                <input
                    type="email"
                    placeholder="E-mail"
                    required
                >

                <button type="submit">
                    Забронировать
                </button>

            </form>

        </div>

    </div>

</section>
`;
}