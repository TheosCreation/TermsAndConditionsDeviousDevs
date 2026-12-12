// Screenshot viewer: opens the full-size image of any .shots link in a dialog with
// previous/next buttons, arrow keys and swipe. Without JavaScript the links still open the image.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".shots a"));
  if (!links.length || !window.HTMLDialogElement) return;

  var box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Screenshot viewer");
  box.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<span class="lb-count"></span>' +
    '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous screenshot">&larr;</button>' +
    '<button type="button" class="lb-next" aria-label="Next screenshot">&rarr;</button>';
  document.body.appendChild(box);

  var img = box.querySelector("img");
  var caption = box.querySelector("figcaption");
  var count = box.querySelector(".lb-count");
  var index = 0;

  function show(i) {
    index = (i + links.length) % links.length;
    var thumb = links[index].querySelector("img");
    img.src = links[index].href;
    img.alt = thumb.alt;
    caption.textContent = thumb.alt;
    count.textContent = (index + 1) + " / " + links.length;
    new Image().src = links[(index + 1) % links.length].href; // preload the next one
  }

  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; // keep "open in new tab"
      e.preventDefault();
      show(i);
      box.showModal();
    });
  });

  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.tagName === "FIGURE") box.close(); // click outside the image
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "ArrowRight") show(index + 1);
  });

  var startX = null;
  box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
  });

  box.addEventListener("close", function () {
    img.removeAttribute("src");
    links[index].focus(); // back to the screenshot that was last on screen
  });
})();
