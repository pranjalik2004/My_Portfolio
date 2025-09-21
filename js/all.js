/*----------------------------------------------------*/
/* PRE LOADING
------------------------------------------------------*/
$(window).on("load", function () {
    $("#loader").fadeOut();
    $("#preloader").delay(200).fadeOut("slow");
    $("body").delay(200).css({ overflow: "visible" });
});

/*----------------------------------------------------*/
/* NICE SCROLL
------------------------------------------------------*/
$(document).ready(function () {
    $("html").niceScroll({
        cursorcolor: "#11abb0",
        cursorwidth: "8px",
        cursorborder: "1px solid #11abb0",
        cursorborderradius: "8px",
        zindex: 9999,
    });
});

/*----------------------------------------------------*/
/* PARALLAX EFFECT
------------------------------------------------------*/
$(window).on("load", function () {
    $(".parallaxie").parallaxie({
        speed: 0.5,
        offset: 0,
    });
});

/*----------------------------------------------------*/
/* HEADER BACKGROUND SCROLL
------------------------------------------------------*/
$(window).on("scroll", function () {
    var scroll = $(window).scrollTop();
    if (scroll >= 50) {
        $("header").addClass("fixed");
    } else {
        $("header").removeClass("fixed");
    }
});

/*----------------------------------------------------*/
/* NAVIGATION
------------------------------------------------------*/
$(function () {
    var header = $("header");
    var nav = $("nav");

    $(window).on("scroll", function () {
        var scroll = $(window).scrollTop();
        if (scroll >= 50) {
            header.addClass("fixed");
            nav.addClass("fixed");
        } else {
            header.removeClass("fixed");
            nav.removeClass("fixed");
        }
    });

    $("a.smoothscroll").on("click", function (e) {
        e.preventDefault();
        var target = this.hash;
        $("html, body").animate(
            {
                scrollTop: $(target).offset().top,
            },
            800
        );
    });
});

/*----------------------------------------------------*/
/* MAGNIFIC POPUP
------------------------------------------------------*/
$(document).ready(function () {
    $(".popup-with-zoom-anim").magnificPopup({
        type: "inline",
        fixedContentPos: false,
        fixedBgPos: true,
        overflowY: "auto",
        closeBtnInside: true,
        preloader: false,
        midClick: true,
        removalDelay: 300,
        mainClass: "my-mfp-zoom-in",
    });
});

/*----------------------------------------------------*/
/* OWL CAROUSEL
------------------------------------------------------*/
$(document).ready(function () {
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 3 },
        },
    });
});

/*----------------------------------------------------*/
/* CONTACT FORM
------------------------------------------------------*/
$("#contactForm").on("submit", function (e) {
    e.preventDefault();

    var form = $(this);
    var formMessages = $("#form-messages");

    $.ajax({
        type: "POST",
        url: form.attr("action"),
        data: form.serialize(),
    })
        .done(function (response) {
            formMessages.removeClass("error").addClass("success").text(response);
            form.trigger("reset");
        })
        .fail(function (data) {
            formMessages.removeClass("success").addClass("error");
            if (data.responseText !== "") {
                formMessages.text(data.responseText);
            } else {
                formMessages.text("Oops! An error occurred and your message could not be sent.");
            }
        });
});
