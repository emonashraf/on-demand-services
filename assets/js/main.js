'use strict';
(function ($) {
  // ==========================================
  //      Start Document Ready function
  // ==========================================
  $(document).ready(function () {
    // ========================= Header Sticky Js Start ==============
    $(window).on("scroll", function () {
      if ($(window).scrollTop() >= 400) {
        $(".header").addClass("sticky");
      } else {
        $(".header").removeClass("sticky");
      }
    });
    // ========================= Header Sticky Js End===================

    //============================ Scroll To Top Icon Js Start ========================
    var btn = $('.scroll-top');

    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 300) {
        btn.addClass('show');
      } else {
        btn.removeClass('show');
      }
    });

    btn.on('click', function (e) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: 0
      }, '300');
    });
    //============================ Scroll To Top Icon Js End ========================

    //============================ Mobile Menu Start ========================
    function handleMenuBehavior() {
      if ($(window).width() < 1199) {
        $('.nav-item')
          .off('click')
          .on('click', function (e) {
            e.stopPropagation();
            if ($(this).children('.submenu').length) {
              $(this).siblings('.nav-item').find('.submenu').slideUp();
              $(this).siblings('.nav-item').removeClass('open');
              $(this).children('.submenu').first().slideToggle();
              $(this).toggleClass('open');
            }
          });
      } else {
        $('.nav-item').off('click');
        $('.submenu').removeAttr('style');
        $('.nav-item').removeClass('open');
      }
    }

    $(document).ready(function () {
      handleMenuBehavior();
      $(window).on('resize', function () {
        handleMenuBehavior();
      });
    });
    //============================ Mobile Menu ========================



    //============================ Offcanvas Js End ==============================


    /* ============== Background image Js =================== */
    $('.bg-img').css('background-image', function () {
      var bg = 'url(' + $(this).data('background-image') + ')';
      return bg;
    });


    // ========================= Odometer Js Start ===================
    if ($('.odometer').length > 0) {
      $(window).on('scroll', function () {
        $('.odometer').each(function () {
          if ($(this).isInViewport()) {
            if (!$(this).data('odometer-started')) {
              $(this).data('odometer-started', true);
              this.innerHTML = $(this).data('odometer-final');
            }
          }
        });
      });
    }
    // isInViewport helper function
    $.fn.isInViewport = function () {
      let elementTop = $(this).offset().top;
      let elementBottom = elementTop + $(this).outerHeight();
      let viewportTop = $(window).scrollTop();
      let viewportBottom = viewportTop + $(window).height();
      return elementBottom > viewportTop && elementTop < viewportBottom;
    };
    // ========================= Odometer Js End ===================


    // ========================= Magnific Popup Js Start ===================
    $('.promo__video__play').magnificPopup({
      type: 'iframe',
    });
    // ========================= Magnific Popup Js End ===================

    // ========================= banner Swiper Js Start =====================
    var txtSwiper = new Swiper(".banner__slider-1", {
      speed: 1500,
      loop: true,
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
    });
    var imgSwiper = new Swiper(".banner__slider-2", {
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
      spaceBetween: 24,
      speed: 1500,
      loop: true,
      longSwipesRatio: 0.01,
      followFinger: false,
      grabCursor: true,
      watchSlidesProgress: true,
      parallax: true,
      lazy: {
        loadPrevNext: true,
      },

      navigation: {
        nextEl: '.custom-next',
        prevEl: '.custom-prev',
      }
    });
    imgSwiper.controller.control = txtSwiper;
    // ========================= banner Swiper Js Start =====================
    // ========================= Testimonial Swiper Js Start =====================
    const swiperTestimonials = new Swiper('.testimonial__slider', {
      loop: true,
      autoplay: {
        delay: 2000, 
        disableOnInteraction: false, // keeps autoplay after interaction
      },
      breakpoints: {
        640: {
          slidesPerView: 1.2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 1.3,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
    // ========================= Testimonial Swiper Js End =====================


    // ========================= Select2 Js Start =====================
    if ($('.select2').length) {
      $('.select2').select2();
    }
    // ========================= Select2 Js End =====================
    /* ========================================
       Datepicker Js
     ======================================== */
    if ($('.datepicker').length) {
      $(".datepicker").each(function () {
        $(this)
          .datepicker({
            autoclose: true,
            todayHighlight: true,
            clearBtn: true
          })
          .on("show", function () {
            const input = $(this).find("input");
            if (!input.val()) {
              input.attr("placeholder", input.attr("placeholder"));
            }
          })
          .on("clearDate", function () {
            const input = $(this).find("input");
            input.attr("placeholder", input.attr("placeholder"));
          });
      });
    }


    // ========================= Show Hide Password Js Start ===================
    $(".toggle-password").on("click", function () {
      $(this).toggleClass("ti-eye ti-eye-off");
      var input = $($(this).attr("id"));
      if (input.attr("type") == "password") {
        input.attr("type", "text");
      } else {
        input.attr("type", "password");
      }
    });
    // ========================= Show Hide Password Js End ===================


    // ========================= Scroll Reveal Js Start ===================
    const sr = ScrollReveal({
      origin: 'top',
      distance: '60px',
      duration: 1500,
      delay: 100,
      reset: true,
    })

    sr.reveal('.class__name', {
      delay: 60,
      interval: 100,
      origin: 'bottom',
    })
    // ========================= Scroll Reveal Js End ===================
    // ========================= Overlay Scrollbar Js Start =====================
    if ($('.scroll').length) {
      $('.scroll').overlayScrollbars({});
    }
    // ========================= Overlay Scrollbar Js End =====================

    // ========================== Table Data Label Js Start =====================
    Array.from(document.querySelectorAll('table')).forEach(table => {
      let heading = table.querySelectorAll('thead tr th');
      Array.from(table.querySelectorAll('tbody tr')).forEach((row) => {
        let columArray = Array.from(row.querySelectorAll('td'));
        if (columArray.length <= 1) return;
        columArray.forEach((colum, i) => {
          colum.setAttribute('data-label', heading[i].innerText)
        });
      });
    });
    // ========================== Table Data Label Js End =====================


    // ========================== Label Required Js Start =====================
    $.each($('input, select, textarea'), function (i, element) {
      if (element.hasAttribute('required')) {
        $(element).closest('.form-group').find('label').first().addClass('required');
      }
    });
    // ========================== Label Required Js End =====================
    $('.category-select').on('change', function () {
      var tabId = $(this).val();
      $('.category__tab-item[data-tab-id=' + tabId + ']').removeClass('d-hidden').siblings('.category__tab-item').addClass('d-hidden');
    });

  });
  // ============== Bootstrap Tooltip Enable Start ========
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[title], [data-title], [data-bs-title]'))
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  });
  // =============== Bootstrap Tooltip Enable End =========
  /* ======================== Brand slider Js ============================ */
  const brandSwiper = new Swiper('.brand-active-slid', {
    loop: true,
    slidesPerView: 'auto',
    centeredSlides: true,
    allowTouchMove: false,
    spaceBetween: 20,
    speed: 4000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
  });
  // ========================= Custom Dropzone Start =====================
  function updatePreview(input, file) {
    var $dropzone = $(input).closest('.custom-dropzone');
    var $preview = $dropzone.find('.dropzone-filed__preview');
    var $closeBtn = $dropzone.find('.dropzone-filed__close');

    $preview.html('').removeClass('active');
    $closeBtn.hide();

    if (file) {
      var reader = new FileReader();
      reader.onload = function (e) {
        var content;
        if (file.type.startsWith('image/')) {
          var img = document.createElement('img');
          img.src = e.target.result;
          content = img;
        } else if (file.type.startsWith('video/')) {
          var video = document.createElement('video');
          video.src = e.target.result;
          video.controls = true;
          content = video;
        }

        $preview.html(content).addClass('active');
        $closeBtn.show();
      };
      reader.readAsDataURL(file);
    }
  }
  $('.custom-dropzone input[type="file"]').on('change', function () {
    updatePreview(this, this.files[0]);
  });
  $('.custom-dropzone').on('click', '.dropzone-filed__close', function () {
    var $dropzone = $(this).closest('.custom-dropzone');
    $dropzone.find('.dropzone-filed__preview').html('').removeClass('active');
    $dropzone.find('input[type="file"]').val('');
    $dropzone.find('input[type="file"].required').prop('required', true);
    $(this).hide();
  });
  $('.dropzone-filed__preview').each(function () {
    if (!$(this).hasClass('active')) {
      $(this).closest('.custom-dropzone').find('.dropzone-filed__close').hide();
    }
  });
  $('.dropzone-filed').on('dragover dragleave drop', function (e) {
    e.preventDefault();
    e.stopPropagation();

    var $dropzone = $(this).closest('.custom-dropzone');
    var $fileInput = $dropzone.find('input[type="file"]');

    if (e.type === 'dragover') {
      $(this).addClass('dragging');
    } else if (e.type === 'dragleave' || e.type === 'drop') {
      $(this).removeClass('dragging');
    }

    if (e.type === 'drop') {
      var files = Array.from(e.originalEvent.dataTransfer.files);
      var accept = $fileInput.attr('accept');
      var acceptedTypes = accept ? accept.split(',').map(type => type.trim()) : [];

      var invalidFiles = files.filter(file => {
        var fileType = file.type;
        var fileName = file.name.toLowerCase();
        return !acceptedTypes.some(type => {
          return (type.startsWith('.') && fileName.endsWith(type)) || fileType === type;
        });
      });

      if (invalidFiles.length > 0) {
        alert('Some files are not allowed. Please check the accepted file types.');
        return;
      }

      if (!$fileInput.prop('multiple') && files.length > 1) {
        alert('This input only allows one file.');
        return;
      }

      var dt = new DataTransfer();
      files.forEach(function (file) {
        dt.items.add(file);
      });
      $fileInput[0].files = dt.files;
      $fileInput.trigger('change');
    }
  });
  $('.custom-dropzone input').each(function () {
    if ($(this).prop('required')) {
      $(this).addClass('required');
    }
    if ($(this).closest('.custom-dropzone').find('.dropzone-filed__preview').hasClass('active')) {
      $(this).prop('required', false);
    }
  });
  // ========================= Custom Dropzone End ==========
  // ========================= Account Setup Key Copy Start ==========
  $('.account-setup-key__copy').on('click', function () {
    var inputElement = $('#accountSetupKey');
    inputElement.select();
    document.execCommand('copy');
  });
  // ========================= Account Setup Key Copy End ==========F
  // ==========================================
  //      End Document Ready function
  // ==========================================

  // ========================= Preloader Js Start =====================
  $(window).on('load', function () {
    $('.preloader').fadeOut();
  });
  // ========================= Preloader Js End=====================
  // =============== Home Analytics Chart Js Start =================
  if ($("#dashboard-graph__chart").length) {
    var dashboard_graph__chart__Options = {
      series: [
        {
          name: "Net Profit",
          data: [80, 60, 90, 20, 70, 40, 65, 80, 20, 38, 58, 78],
          color: "hsl(var(--black)/ 0.2)",
          type: 'bar'
        },
        {
          name: "Revenue",
          data: [20, 40, 23, 38, 25, 40, 38, 60, 37, 50, 45, 60],
          color: "hsl(var(--base)/0.1)",
          type: 'area'
        },
        {
          name: "Free Cash Flow",
          data: [10, 25, 13, 23, 15, 25, 28, 40, 27, 30, 25, 40],
          color: "hsl(var(--success))",
          type: 'line'
        },
      ],
      chart: {
        height: 362,
        toolbar: {
          show: false,
        },
        background: "transparent", // Light background remains transparent
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "20%",
          endingShape: "rounded",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 1.5,
        colors: ['transparent', 'hsl(var(--base))'],
        dashArray: [0, 0, 5]
      },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        labels: {
          style: {
            colors: "#333333", // Dark text for labels
          },
        },
        axisBorder: {
          color: "#cccccc", // Light gray border
        },
        axisTicks: {
          color: "#cccccc", // Light gray ticks
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: "#333333", // Dark text for labels
          },
        },
        axisBorder: {
          color: "#cccccc",
        },
        axisTicks: {
          color: "#cccccc",
        },
      },
      grid: {
        strokeDashArray: 5,
        row: {
          colors: ['transparent']
        },
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        theme: "light",
        y: {
          formatter: function (val) {
            return "$ " + val + " thousands";
          },
        },
      },
      legend: {
        show: false
      },
    };

    var chart = new ApexCharts(document.querySelector("#dashboard-graph__chart"), dashboard_graph__chart__Options);
    chart.render();
  }
  // Total Earning Overview
  if ($('#dashboard-graph__chart-2').length) {
    var dashboard_graph__chart_2__Options = {
      series: [
        {
          name: "A",
          data: [10, 41, 35, 51, 49, 62, 69, 91, 148, 100, 55, 40],
          color: 'hsl(var(--base))'
        },
        {
          name: "B",
          data: [5, 46, 20, 64, 45, 88, 23, 46, 65, 50, 150, 30],
          color: 'hsl(var(--base-two-l-200))'
        },
        {
          name: "C",
          data: [1, 60, 70, 20, 105, 50, 115, 70, 50, 90, 100, 10],
          color: 'hsl(var(--info))'
        }
      ],
      chart: {
        height: 362,
        type: 'line',
        zoom: {
          enabled: false
        }
      },
      dataLabels: {
        enabled: false
      },
      fill: {
        type: 'solid'
      },
      markers: {
        size: 5,
        strokeColors: 'inherit',
        strokeWidth: 1,
        fill: '#ffffff',
        hover: {
          size: undefined,
          sizeOffset: 1.5
        }
      },
      stroke: {
        width: 1.5,
        curve: 'smooth'
      },
      legend: {
        show: false
      },
      grid: {
        strokeDashArray: 5,
        row: {
          colors: ['transparent']
        },
      },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      },

    };

    var chart = new ApexCharts(document.querySelector("#dashboard-graph__chart-2"), dashboard_graph__chart_2__Options);
    chart.render();
  }

  // =============== Home Analytics Chart Js End =================

  $(function () {
    function createCartItem(title, price) {
      return `
      <div class="modal-service__cart">
        <div class="modal-service__cart-inner">
          <h4 class="modal-service__title">${title}</h4>
          <div class="modal-service__action">
            <button class="quantity_btn decrement">-</button>
            <span class="quantity">1</span>
            <button class="quantity_btn increment">+</button>
          </div>
        </div>
        <h6 class="modal-service__price text-end">$${price}</h6>
      </div>
    `;
    }

    // Add Now button clicked
    $(document).on('click', '.add-btn', function () {
      const $item = $(this).closest('.modal-service__item');
      const title = $item.find('.modal-service__title').text().trim();
      const priceText = $item.find('.modal-service__price').text().trim();
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));

      // Check if already exists
      const $existing = $('.modal-service__cart').filter(function () {
        return $(this).find('.modal-service__title').text().trim() === title;
      });

      if ($existing.length > 0) {
        $existing.find('.increment').trigger('click');
        return;
      }

      const $newItem = $(createCartItem(title, price));
      $('.modal-service__cart-top').append($newItem);
      bindCartEvents($newItem);
      updateSubtotal();
    });

    // Bind quantity change
    function bindCartEvents($cart) {
      const unitPrice = parseFloat($cart.find('.modal-service__price').text().replace('$', ''));
      $cart.data('unit-price', unitPrice);

      function render(qty) {
        const total = unitPrice * qty;
        $cart.find('.quantity').text(qty);
        $cart.find('.modal-service__price').text(`$${total.toFixed(2)}`);
        updateSubtotal();
      }

      $cart.on('click', '.increment', function () {
        let qty = parseInt($cart.find('.quantity').text(), 10);
        render(++qty);
      });

      $cart.on('click', '.decrement', function () {
        let qty = parseInt($cart.find('.quantity').text(), 10);
        qty--;
        if (qty < 1) {
          $cart.remove();
          updateSubtotal();
        } else {
          render(qty);
        }
      });

      render(1);
    }

    function updateSubtotal() {
      let subtotal = 0;
      $('.modal-service__cart').each(function () {
        const price = parseFloat($(this).find('.modal-service__price').text().replace('$', ''));
        subtotal += price;
      });

      if (subtotal === 0) {
        $('.modal-service__subtotal').hide();
      } else {
        $('.modal-service__subtotal-price').text(`$${subtotal.toFixed(2)}`);
        $('.modal-service__subtotal').show();
      }
    }

  });

  // ================== Dashboard Sidebar Js Start ==========
  $(".header-2__menu").on("click", function () {
    $(".dashboard-sidbar").addClass("show");
  });

  $(".close-sidebar").on("click", function () {
    $(".dashboard-sidbar").removeClass("show");
  });
  // ================== Dashboard Sidebar Js End ==========
  // ========================= Scroll Reveal Js Start ===================
  const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 1500,
    delay: 100,
    reset: false,
  });

  sr.reveal(".section_heading__subtitle", {
    delay: 100,
  });
  sr.reveal(".right-reveal, .banner__form, .outer_right, .about__banner, .accordion-item", {
    delay: 80,
    origin: "right",
  });
  sr.reveal(".left-reveal, .banner__avater, .footer__content", {
    delay: 80,
    origin: "left",
  });
  sr.reveal(".top-reveal,  .section-heading__name, .professional_category__item, .footer__item_title", {
    delay: 60,
    origin: "top",
  });

  sr.reveal(".bottom-reveal,   .section-heading__title, .category__item, .section-heading__desc, .professional_category__item, .process__item, .services__item, .blog__card, .footer__menu_link", {
    delay: 60,
    origin: "bottom",
    distance: "50px"
  });



  // ========================= Scroll Reveal Js End ===================

})(jQuery);