







if (window.innerWidth < 768) {
    $('.SD_models-img').slick({
        dots: true,
    });
}




if (window.innerWidth > 768) {
    $(' .SD_models-img ').slick({
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 2
    });




    $('.SD_list-models').slick({

        infinite: true,
        speed: 300,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    infinite: true,
                }

            },


            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1
                }
            }
            // You can unslick at a given breakpoint now by adding:
            // settings: "unslick"
            // instead of a settings object
        ]
    });

}




