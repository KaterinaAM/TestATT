import logo from "../assets/icons/logo.svg";
import whatsapp from "../assets/icons/whatsapp.svg";
import telegram from "../assets/icons/telegram.svg";
import viber from "../assets/icons/viber.svg";

export default function footer() {

return `

<footer class="footer">

    <div class="container">

        <div class="footer__content">

            <div class="footer__left">

                <div class="footer__brand">

                    <img class="footer__logo" src="${logo}" alt="Ekskursii.by">

                    <h1 class="footer__brand-title">
                        kskursii.by
                    </h1>

                </div>

                <h3 class="footer__title">
                    КОНТАКТЫ
                </h3>

                <a href="tel:+375173944913" class="footer__phone">
                    ☎ +375 17 394-49-13
                </a>

                <a href="tel:+375297566665" class="footer__phone">
                    ☎ +375 29 756-66-65
                </a>

                <div class="footer__social">

                    <a href="#" class="social">
                        <img src="${whatsapp}" alt="WhatsApp">
                    </a>

                    <a href="#" class="social">
                        <img src="${telegram}" alt="Telegram">
                    </a>

                    <a href="#" class="social">
                        <img src="${viber}" alt="Viber">
                    </a>

                </div>

            </div>

            <div class="footer__right">

                <p class="footer__company">

                    © Частное научно-производственное унитарное предприятие
                    <br>
                    <strong>"Автоматизированные технологии туризма"</strong>

                </p>

                <p>

                    Свидетельство о регистрации №1808 от 9.08.2007
                    выдано Минским горисполкомом.

                </p>

                <p>

                    УНП: 190855081

                    Сертификат соответствия туристических услуг
                    СТБ № BY/112 04.03.071.00099

                </p>

                <p>

                    выдан Национальным агентством по туризму
                    РБ, действителен до 22.10.2029 г.

                </p>

            </div>

        </div>

        <div class="footer__bottom">

            © 2007–2026 Частное научно-производственное унитарное предприятие
            "Автоматизированные технологии туризма"

        </div>

    </div>

</footer>

`;

}
