const viewer = document.querySelector(".viewer");

if (typeof viewer?.showModal === "function") {
  const image = viewer.querySelector(".viewer-image");
  const caption = viewer.querySelector("#viewer-caption");
  let openingLink;

  for (const link of document.querySelectorAll(".hero-photo-wrap, .paper-figure > a")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;

      const thumbnail = link.querySelector("img");
      const label = link.closest("figure")?.querySelector("figcaption");
      openingLink = link;
      caption.textContent = label?.textContent || thumbnail.alt;
      image.alt = link.dataset.fullAlt || thumbnail.alt;
      image.src = link.href;
      viewer.showModal();
      event.preventDefault();
    });
  }

  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => {
    image.removeAttribute("src");
    openingLink?.focus({ preventScroll: true });
  });
}
