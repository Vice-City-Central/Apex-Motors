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

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const safeImageUrl = (value) => {
    try {
      const url = new URL(value, window.location.origin);
      return url.protocol === "https:" || url.origin === window.location.origin ? url.href : "";
    } catch {
      return "";
    }
  };

  const vehicleCard = (vehicle) => {
    const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    const escapedTitle = escapeHtml(title);
    const href = `vehicle.html?id=${encodeURIComponent(vehicle.id)}`;
    const image = safeImageUrl(vehicle.images?.[0]);
    return `<article class="vehicle-card">
      <a class="vehicle-card-image" href="${href}" aria-label="View ${escapedTitle}">
        ${image ? `<img src="${escapeHtml(image)}" alt="Representative ${escapeHtml(vehicle.body.toLowerCase())} photo for ${escapedTitle}" loading="lazy">` : ""}
        <span class="condition-tag">${escapeHtml(vehicle.condition)}</span>
      </a>
      <div class="vehicle-card-body">
        <h3 class="vehicle-card-title"><a href="${href}">${escapedTitle}</a></h3>
        ${vehicle.trim ? `<p class="vehicle-trim">${escapeHtml(vehicle.trim)}</p>` : ""}
        <div class="spec-strip"><span>${Number(vehicle.mileage).toLocaleString("en-US")} mi</span><span>${escapeHtml(vehicle.transmission)}</span><span>${escapeHtml(vehicle.body)}</span></div>
        <div class="vehicle-card-bottom"><div><p class="vehicle-price">$${Number(vehicle.price).toLocaleString("en-US")}</p><p class="vehicle-mileage">Sample listing · ${escapeHtml(vehicle.fuel)}</p></div><a class="vehicle-arrow" href="${href}" aria-label="View ${escapedTitle} details">→</a></div>
      </div>
    </article>`;
  };

  const apiRequest = async (path, options = {}) => {
    const response = await fetch(path, {
      credentials: "same-origin",
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers
      }
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "The request could not be completed.");
    return result;
  };

  const apiAvailable = { value: false };
  const ready = (async () => {
    let vehicles = [];
    if (!window.location.hostname.endsWith(".github.io")) {
      try {
        const response = await fetch("/api/vehicles", { headers: { Accept: "application/json" } });
        if (response.ok) {
          const apiVehicles = await response.json();
          if (!Array.isArray(apiVehicles)) throw new Error("Inventory response was not a list.");
          vehicles = apiVehicles;
          apiAvailable.value = true;
        }
      } catch {
        apiAvailable.value = false;
      }
    }
    if (!apiAvailable.value) {
      try {
        const response = await fetch("data/vehicles.json", { headers: { Accept: "application/json" } });
        if (response.ok) vehicles = await response.json();
      } catch {
        vehicles = [];
      }
    }
    window.APEX_VEHICLES = vehicles;

    const featured = document.querySelector("#featured-vehicles");
    if (featured && vehicles.length) {
      featured.innerHTML = vehicles.slice(0, 3).map(vehicleCard).join("");
    }
    document.querySelectorAll("[data-backend-notice]").forEach((notice) => {
      notice.hidden = apiAvailable.value;
    });
    return vehicles;
  })();

  document.querySelectorAll("form[data-inquiry-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const submit = form.querySelector('button[type="submit"]');
      if (!(status instanceof HTMLElement) || !(submit instanceof HTMLButtonElement)) return;
      status.classList.remove("error");

      if (!form.reportValidity()) {
        status.classList.add("error");
        status.textContent = "Please check the highlighted fields and try again.";
        return;
      }

      if (!apiAvailable.value) {
        status.classList.add("error");
        status.textContent = "The inquiry service is not connected on this hosted static preview. No message was sent or saved.";
        return;
      }

      const values = new FormData(form);
      const payload = Object.fromEntries(values.entries());
      payload.consent = values.get("consent") === "on";
      payload.vehicleId = String(values.get("vehicleId") || "");
      submit.disabled = true;
      status.textContent = "Saving your inquiry…";
      try {
        await apiRequest("/api/inquiries", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        status.textContent = "Your inquiry was saved to the local dealer inbox. Email and CRM notifications are not configured.";
        form.reset();
      } catch (error) {
        status.classList.add("error");
        status.textContent = `${error.message} Your inquiry was not saved.`;
      } finally {
        submit.disabled = false;
      }
    });
  });

  window.ApexSite = {
    apiAvailable,
    apiRequest,
    escapeHtml,
    ready,
    safeImageUrl,
    vehicleCard
  };
})();
