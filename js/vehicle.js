(() => {
  const loading = document.querySelector("#vehicle-loading");
  const content = document.querySelector("#vehicle-content");
  const notFound = document.querySelector("#vehicle-not-found");
  const id = new URLSearchParams(window.location.search).get("id");

  window.ApexSite.ready.then((vehicles) => {
    const vehicle = vehicles.find((item) => item.id === id);
    if (!vehicle) {
      loading.hidden = true;
      notFound.hidden = false;
      return;
    }

    loading.hidden = true;
    content.hidden = false;
    const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    const listingLabel = vehicle.trim ? `${title} ${vehicle.trim}` : title;
    document.title = `${title} | Apex Motors`;
    document.querySelector('meta[name="description"]').content =
      `${listingLabel} — $${vehicle.price.toLocaleString("en-US")}, ${vehicle.mileage.toLocaleString("en-US")} miles. Fictional Apex Motors demo listing.`;
    document.querySelector("#breadcrumb-current").textContent = title;
    document.querySelector("#vehicle-condition").textContent = `${vehicle.condition} · Sample listing`;
    document.querySelector("#vehicle-title").textContent = title;
    const trim = document.querySelector("#vehicle-trim");
    trim.textContent = vehicle.trim;
    trim.hidden = !vehicle.trim;
    document.querySelector("#vehicle-price").textContent = `$${vehicle.price.toLocaleString("en-US")}`;
    document.querySelector("#vehicle-description").textContent = vehicle.description;
    document.querySelector("#request-vehicle").value = vehicle.id;
    if (vehicle.specSource) {
      const sourceSection = document.querySelector("#vehicle-source-section");
      const sourceLink = document.querySelector("#vehicle-source");
      sourceLink.href = window.ApexSite.safeImageUrl(vehicle.specSource);
      sourceLink.textContent = "Open the specification source";
      sourceSection.hidden = false;
    }

    const specifications = [
      ["Mileage", `${vehicle.mileage.toLocaleString("en-US")} miles`],
      ["Transmission", vehicle.transmission],
      ["Fuel type", vehicle.fuel],
      ["Body style", vehicle.body],
      ["Engine", vehicle.engine],
      ["Drivetrain", vehicle.drivetrain],
      ["Exterior", vehicle.exterior],
      ["Interior", vehicle.interior],
      ["VIN", vehicle.vin]
    ];
    const specList = document.querySelector("#vehicle-specs");
    specList.replaceChildren();
    specifications.forEach(([label, value]) => {
      if (!value) return;
      const wrapper = document.createElement("div");
      wrapper.className = "detail-spec";
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      wrapper.append(term, description);
      specList.append(wrapper);
    });

    const featureList = document.querySelector("#vehicle-features");
    featureList.replaceChildren();
    vehicle.features.forEach((feature) => {
      const item = document.createElement("li");
      item.textContent = feature;
      featureList.append(item);
    });
    featureList.closest(".detail-section").hidden = vehicle.features.length === 0;
    const imageAttribution = window.ApexSite.imageAttribution(vehicle);
    const imageCredit = document.querySelector("#vehicle-image-credit");
    if (imageAttribution) {
      imageCredit.replaceChildren(imageAttribution);
      imageCredit.hidden = false;
    }

    const mainImage = document.querySelector("#gallery-main-image");
    const thumbs = document.querySelector("#gallery-thumbs");
    let activeImage = 0;
    const showImage = (index) => {
      activeImage = (index + vehicle.images.length) % vehicle.images.length;
      mainImage.src = window.ApexSite.safeImageUrl(vehicle.images[activeImage]);
      mainImage.alt = `Representative ${vehicle.body.toLowerCase()} photo ${activeImage + 1} for ${title}`;
      thumbs.querySelectorAll("button").forEach((button, buttonIndex) => {
        button.setAttribute("aria-current", String(buttonIndex === activeImage));
      });
    };

    vehicle.images.forEach((image, index) => {
      const safeImage = window.ApexSite.safeImageUrl(image);
      if (!safeImage) return;
      const button = document.createElement("button");
      button.className = "gallery-thumb";
      button.type = "button";
      button.setAttribute("aria-label", `Show vehicle image ${index + 1}`);
      button.setAttribute("aria-current", "false");
      const thumbnail = document.createElement("img");
      thumbnail.src = safeImage.replace("w=1400", "w=220");
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      button.append(thumbnail);
      button.addEventListener("click", () => showImage(index));
      thumbs.append(button);
    });

    if (vehicle.images.length > 1) {
      showImage(0);
      document.querySelector("#gallery-prev").addEventListener("click", () => showImage(activeImage - 1));
      document.querySelector("#gallery-next").addEventListener("click", () => showImage(activeImage + 1));
    } else {
      showImage(0);
      document.querySelector(".gallery-controls").hidden = true;
    }

    const similar = vehicles.filter((item) => item.id !== vehicle.id && item.body === vehicle.body).slice(0, 2);
    if (similar.length) {
      document.querySelector("#similar-vehicles").replaceChildren(...similar.map(window.ApexSite.vehicleCard));
      document.querySelector("#similar-section").hidden = false;
    }
  }).catch(() => {
    loading.hidden = true;
    notFound.hidden = false;
  });
})();
