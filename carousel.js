// Just Good Sites: project carousel.
// Works on any element with data-carousel. No autoplay. Swiping is native scrolling.
(function () {
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(track.children);
    var section = root.closest('section');
    var controls = section.querySelector('[data-controls]');
    var prev = section.querySelector('[data-prev]');
    var next = section.querySelector('[data-next]');
    var count = section.querySelector('[data-count]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = 0;

    controls.hidden = false; // buttons only appear when JavaScript is working

    function update() {
      count.textContent = (current + 1) + ' / ' + slides.length;
      prev.disabled = current === 0;
      next.disabled = current === slides.length - 1;
    }

    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    }

    // Work out which slide is closest to the left edge as the person scrolls or swipes
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var best = 0, bestDist = Infinity;
        slides.forEach(function (s, i) {
          var d = Math.abs(s.offsetLeft - slides[0].offsetLeft - track.scrollLeft);
          if (d < bestDist) { bestDist = d; best = i; }
        });
        // Near the end of the track, treat the last slide as current
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = slides.length - 1;
        current = best;
        update();
        ticking = false;
      });
    }, { passive: true });

    prev.addEventListener('click', function () { goTo(current - 1); });
    next.addEventListener('click', function () { goTo(current + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
    });

    update();
  });
})();
