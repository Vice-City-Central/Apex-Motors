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

  const safeImageUrl = (value) => {
    if (typeof value !== "string" || !value) return "";
    try {
      const url = new URL(value, window.location.origin);
      return url.protocol === "https:"
        || (url.protocol === "http:" && url.origin === window.location.origin)
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  const imageAttribution = (vehicle) => {
    if (!vehicle.imageCredit) return null;

    const { author, license, licenseUrl, sourceUrl } = vehicle.imageCredit;
    const credit = document.createElement("p");
    credit.className = "photo-credit";
    const safeSourceUrl = safeImageUrl(sourceUrl);
    const safeLicenseUrl = safeImageUrl(licenseUrl);
    if (!author || !license || !safeSourceUrl || !safeLicenseUrl) {
      credit.textContent = "Photo attribution needs review.";
      return credit;
    }

    const source = document.createElement("a");
    source.href = safeSourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = `Photo: ${author}`;
    const licenseLink = document.createElement("a");
    licenseLink.href = safeLicenseUrl;
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener noreferrer";
    licenseLink.textContent = license;
    credit.append(source, " · ", licenseLink, " · displayed cropped to fit");
    return credit;
  };

  const vehicleCard = (vehicle) => {
    const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    const href = `vehicle.html?id=${encodeURIComponent(String(vehicle.id))}`;
    const article = document.createElement("article");
    article.className = "vehicle-card";

    const imageLink = document.createElement("a");
    imageLink.className = "vehicle-card-image";
    imageLink.href = href;
    imageLink.setAttribute("aria-label", `View ${title}`);
    const imageUrl = safeImageUrl(vehicle.images?.[0]);
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `Representative ${String(vehicle.body).toLowerCase()} photo for ${title}`;
      image.loading = "lazy";
      imageLink.append(image);
    }
    const condition = document.createElement("span");
    condition.className = "condition-tag";
    condition.textContent = vehicle.condition;
    imageLink.append(condition);

    const body = document.createElement("div");
    body.className = "vehicle-card-body";
    const heading = document.createElement("h3");
    heading.className = "vehicle-card-title";
    const titleLink = document.createElement("a");
    titleLink.href = href;
    titleLink.textContent = title;
    heading.append(titleLink);
    body.append(heading);

    if (vehicle.trim) {
      const trim = document.createElement("p");
      trim.className = "vehicle-trim";
      trim.textContent = vehicle.trim;
      body.append(trim);
    }

    const specs = document.createElement("div");
    specs.className = "spec-strip";
    for (const value of [
      `${Number(vehicle.mileage).toLocaleString("en-US")} mi`,
      vehicle.transmission,
      vehicle.body
    ]) {
      const spec = document.createElement("span");
      spec.textContent = value;
      specs.append(spec);
    }

    const footer = document.createElement("div");
    footer.className = "vehicle-card-bottom";
    const priceGroup = document.createElement("div");
    const price = document.createElement("p");
    price.className = "vehicle-price";
    price.textContent = `$${Number(vehicle.price).toLocaleString("en-US")}`;
    const mileage = document.createElement("p");
    mileage.className = "vehicle-mileage";
    mileage.textContent = `Sample listing · ${vehicle.fuel}`;
    priceGroup.append(price, mileage);

    const arrow = document.createElement("a");
    arrow.className = "vehicle-arrow";
    arrow.href = href;
    arrow.setAttribute("aria-label", `View ${title} details`);
    arrow.textContent = "→";
    footer.append(priceGroup, arrow);
    body.append(specs, footer);

    article.append(imageLink);
    const attribution = imageAttribution(vehicle);
    if (attribution) article.append(attribution);
    article.append(body);
    return article;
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
      featured.replaceChildren(...vehicles.slice(0, 3).map(vehicleCard));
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
    imageAttribution,
    ready,
    safeImageUrl,
    vehicleCard
  };
})();
