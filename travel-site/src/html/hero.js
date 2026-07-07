import heroImg from "../assets/images/hero.png";

export default function hero() {
    return `
<section class="hero" id="hero">

    <img class="hero__image" src="${heroImg}" alt="Брест">

    <div class="hero__overlay"></div>

    <div class="container">

        <div class="hero__content">

        
            <h1 class="hero__title">
            Экскурсия<br>
            Тысячелетний Брест и<br>
                Брестская крепость
            </h1>
            
            <p class="hero__text">
            Погрузитесь в историю наследия заповедной памяти
            </p>

            <a href="#schedule" class="hero__button">
                РАСПИСАНИЕ
            </a>

            <div class="hero__scroll">
                <span></span>
                <span></span>
                <span></span>

            </div>

        </div>

    </div>

</section>
`;
}