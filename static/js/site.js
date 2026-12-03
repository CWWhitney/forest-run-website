(function () {
  // Click-to-load video embeds
  document.addEventListener('click', function (e) {
    var play = e.target.closest('.fr-video-play');
    if (play) {
      var f = document.createElement('iframe');
      f.src = play.dataset.embed;
      f.title = play.dataset.title || 'Video';
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      play.replaceWith(f);
      return;
    }
    var a = e.target.closest('a.fr-zoom');
    if (a && typeof HTMLDialogElement === 'function') {
      e.preventDefault();
      var d = document.createElement('dialog');
      d.className = 'fr-lightbox';
      var img = document.createElement('img');
      img.src = a.href;
      var thumb = a.querySelector('img');
      img.alt = thumb ? thumb.alt : '';
      d.appendChild(img);
      d.addEventListener('click', function () { d.close(); });
      d.addEventListener('close', function () { d.remove(); });
      document.body.appendChild(d);
      d.showModal();
    }
  });
})();
