$(document).ready(function() {

    $('.fade').on('beforeChange', function(event, slick, currentSlide, nextSlide) {

        slick.$slides.eq(currentSlide).addClass('card-under');
        slick.$slides.eq(nextSlide).addClass('card-shuffle');

    });

    $('.fade').on('afterChange', function() {

        $('.slick-slide').removeClass('card-shuffle card-under');

    });

    $('.fade').slick({
        dots: true,
        infinite: true,
        speed: 700,
        fade: true,
        cssEase: 'ease-in-out',
        autoplay: true,
        autoplaySpeed: 3000
    });

});