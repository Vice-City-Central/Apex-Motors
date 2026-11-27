(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;
    image.hidden = true;
    image.setAttribute("aria-label", "Image unavailable");
    image.parentElement?.classList.add("image-unavailable");
  }, true);

  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      if (!(status instanceof HTMLElement)) return;
      status.classList.remove("error");

      if (!form.reportValidity()) {
        status.classList.add("error");
        status.textContent = "Please check the highlighted fields and try again.";
        return;
      }

      status.textContent = "Your information is valid. This demo does not send or store messages; connect a secure backend to receive inquiries.";
      form.reset();
    });
  });

  window.ApexSite = {
    vehicleCard(vehicle) {
      const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
      const image = vehicle.images[0];
      return `<article class="vehicle-card">
        <a class="vehicle-card-image" href="vehicle.html?id=${encodeURIComponent(vehicle.id)}" aria-label="View ${title}">
          <img src="${image}" alt="Representative ${vehicle.body.toLowerCase()} photo for ${title}" loading="lazy">
          <span class="condition-tag">${vehicle.condition}</span>
        </a>
        <div class="vehicle-card-body">
          <h3 class="vehicle-card-title"><a href="vehicle.html?id=${encodeURIComponent(vehicle.id)}">${title}</a></h3>
          ${vehicle.trim ? `<p class="vehicle-trim">${vehicle.trim}</p>` : ""}
          <div class="spec-strip"><span>${vehicle.mileage.toLocaleString("en-US")} mi</span><span>${vehicle.transmission}</span><span>${vehicle.body}</span></div>
          <div class="vehicle-card-bottom"><div><p class="vehicle-price">$${vehicle.price.toLocaleString("en-US")}</p><p class="vehicle-mileage">Demo listing · ${vehicle.fuel}</p></div><a class="vehicle-arrow" href="vehicle.html?id=${encodeURIComponent(vehicle.id)}" aria-label="View ${title} details">→</a></div>
        </div>
      </article>`;
    }
  };

  const vehicles = window.APEX_VEHICLES || [];
  const featured = document.querySelector("#featured-vehicles");
  if (featured && vehicles.length) {
    featured.innerHTML = vehicles.slice(0, 3).map((vehicle) => window.ApexSite.vehicleCard(vehicle)).join("");
  }
})();