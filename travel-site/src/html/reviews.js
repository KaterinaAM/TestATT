export default function reviews(){

    return `
    
    <section class="reviews" id="reviews">

    <div class="container">

        <h2 class="reviews__title">
            Отзывы наших клиентов
        </h2>

        <div class="reviews__slider">

            <div class="reviews__track">

            <div class="reviews__track"></div>
            </div>

        </div>

        <div class="reviews__controls">

            <button class="reviews__prev">
                ‹
            </button>

            <button class="reviews__next">
                ›
            </button>

        </div>

    </div>

</section>

<!-- Модальное окно -->

<div class="review-modal">

    <div class="review-modal__content">

        <button class="review-modal__close">
            ✕
        </button>

        <div class="review-modal__text"></div>

    </div>

</div>

    
    `;
    
    }