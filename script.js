$(document).ready(function() {
  // Mobile Menu Toggle
  $(".nav__toggle").on("click", function() {
    $(".nav__mobile").toggleClass("is-open");
    const isOpen = $(".nav__mobile").hasClass("is-open");
    $(this).attr("aria-expanded", isOpen);
  });

  // Close mobile menu on link click
  $(".nav__mobile a").on("click", function() {
    $(".nav__mobile").removeClass("is-open");
    $(".nav__toggle").attr("aria-expanded", false);
  });

  // Scroll active section detection
  $(window).on("scroll", function() {
    let scrollPos = $(document).scrollTop();
    $("section[id]").each(function() {
      let top = $(this).offset().top - 120;
      if (scrollPos >= top) {
        let id = $(this).attr("id");
        $(".nav__links a").removeClass("active");
        $(".nav__links a[href='#" + id + "']").addClass("active");
      }
    });

    // Intersection Observer fallback using jQuery to trigger fade-ins
    $(".fade-in").each(function() {
      if (scrollPos + $(window).height() > $(this).offset().top + 50) {
        $(this).addClass("show");
      }
    });
  });

  // Render Skills directly removed as it's now hardcoded in HTML


  // Trigger initial scroll to show elements above fold
  $(window).trigger('scroll');
});
