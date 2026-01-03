(function ($) {
    "use strict";


    jQuery(document).ready(function ($) {




        //------------ Offcanvas menu -------------

        $('.open__menu').on('click', function () {
            $('.offcanvas__menu, .overlay').addClass('active');
        })
        $('.close_menu, .overlay, .main__menu ul li a').on('click', function () {
            $('.offcanvas__menu, .overlay').removeClass('active');
        })



        //------------ Hero slider -------------

        $('.hero-slier-main').owlCarousel({
            loop: true,
            margin: 10,
            nav: false,
            dot: true,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 1
                },
                1000: {
                    items: 1
                }
            }
        })



        //---owl dots number-----

        var i = 1;

        $('.hero-slier-main.owl-carousel .owl-dot').each(function () {
            $(this).text(i);
            i++;
        });



        // You can also pass an optional settings object
        // below listed default settings
        AOS.init({
            // Global settings:
            disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
            startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
            initClassName: 'aos-init', // class applied after initialization
            animatedClassName: 'aos-animate', // class applied on animation
            useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
            disableMutationObserver: false, // disables automatic mutations' detections (advanced)
            debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
            throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)


            // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
            offset: 120, // offset (in px) from the original trigger point
            delay: 0, // values from 0 to 3000, with step 50ms
            duration: 400, // values from 0 to 3000, with step 50ms
            easing: 'ease', // default easing for AOS animations
            once: true, // whether animation should happen only once - while scrolling down
            mirror: false, // whether elements should animate out while scrolling past them
            anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

        });


    }); //---document-ready-----




    // hero__content__slider
    $('.hero__content__slider').owlCarousel({
        dots: false,
        loop: false,
        nav: false,
        navText: ['<i class="fas fa-long-arrow-alt-left"></i>', '<i class="fas fa-long-arrow-alt-right"></i>'],
        autoplay: true,
        smartSpeed: 600,
        autoplayTimeout: 1000,
        items: 1,
        margin: 20,
        slideToScroll: 1,
        autoplayHoverPause: true,

    });



    // project__slider__blk
    $('.project__slider__blk').owlCarousel({
        dots: false,
        loop: true,
        nav: true,
        navText: ['<i class="far fa-angle-left"></i>', '<i class="far fa-angle-right"></i>'],
        autoplay: true,
        smartSpeed: 1000,
        autoplayTimeout: 3500,
        items: 3,
        margin: 20,
        slideToScroll: 1,
        center: true,
        autoplayHoverPause: true,

        responsive: {
            0: {
                stagePadding: 0,
            },
            320: {
                items: 1,
                stagePadding: 0,
            },
            450: {
                items: 2,
                stagePadding: 0,
            },
            575: {
                items: 2,
                stagePadding: 0,
            },
            768: {
                items: 2,
                stagePadding: 0,
            },

            992: {
                items: 3,
                stagePadding: 0,
            },
            1100: {
                items: 2,
                stagePadding: 0,
            },
            1200: {
                stagePadding: 0,
            },
            1360: {
                stagePadding: 0,
            },
            1449: {
                stagePadding: 0,
            },
            1500: {
                stagePadding: 0,
            },
            1600: {
                stagePadding: 0,
            },
            1700: {
                stagePadding: 0,
            }
        }

    });



    $('.palceholder').click(function () {
        $(this).siblings('input').focus();
    });
    $('.form-control').focus(function () {
        $(this).siblings('.palceholder').hide();
    });
    $('.form-control').blur(function () {
        var $this = $(this);
        if ($this.val().length == 0)
            $(this).siblings('.palceholder').show();
    });
    $('.form-control').blur();



    $(window).scroll(function () {
        if ($(window).scrollTop() > 113) {
            $(".header-nav").addClass('sticky');
        } else {
            $(".header-nav").removeClass('sticky');
        }
    });


}(jQuery));