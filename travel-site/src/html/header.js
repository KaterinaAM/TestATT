import logo from "../assets/icons/logo.svg";

export default function header() {
return `

<header class="header">

    <div class="container header__container">

        <a href="/" class="header__logo">
            <img src="${logo}" alt="Экскурсии">
        </a>

        <nav class="header__nav">

            <a href="#hero">Программа</a>

            <a href="#schedule">Расписание</a>

            <a href="#reviews">Отзывы</a>

            <div class="dropdown dropdown--contacts">

                <button class="dropdown__btn">
                    Контакты
                </button>

                <div class="dropdown__menu">

                    <a
                        class="contact-phone"
                        href="tel:+375173944913"
                    >
                        +375 17 394-49-13
                    </a>

                    <div class="header-social">

                        <a href="#" class="social">
                            <img src="/src/assets/icons/whatsapp.svg" alt="">
                        </a>

                        <a href="#" class="social">
                            <img src="/src/assets/icons/telegram.svg" alt="">
                        </a>

                        <a href="#" class="social">
                            <img src="/src/assets/icons/viber.svg" alt="">
                        </a>

                    </div>

                </div>

            </div>

        </nav>

        <div class="header__actions">

            <div class="dropdown dropdown--currency">

                <button class="dropdown__btn">
                    BYN
                </button>

                <div class="dropdown__menu">

                    <button>BYN</button>
                    <button>USD</button>
                    <button>EUR</button>

                </div>

            </div>

            <div class="dropdown dropdown--language">

                <button class="dropdown__btn">
                    РУС
                </button>

                <div class="dropdown__menu">

                    <button>РУС</button>
                    <button>ENG</button>

                </div>

            </div>

            <button class="btn header__btn">
                Бронировать
            </button>

            <button class="burger" aria-label="Меню">

                <span></span>
                <span></span>
                <span></span>

            </button>

        </div>

    </div>

</header>

`;
}