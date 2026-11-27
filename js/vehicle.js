(() => {
  const vehicles = window.APEX_VEHICLES || [];
  const id = new URLSearchParams(window.location.search).get("id");
  const vehicle = vehicles.find((item) => item.id === id);
  const loading = document.querySelector("#vehicle-loading");
  const content = document.querySelector("#vehicle-content");
  const notFound = document.querySelector("#vehicle-not-found");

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
  document.querySelector('meta[name="description"]').content = `${listingLabel} — $${vehicle.price.toLocaleString("en-US")}, ${vehicle.mileage.toLocaleString("en-US")} miles. Fictional Apex Motors demo listing.`;
  document.querySelector("#breadcrumb-current").textContent = title;
  document.querySelector("#vehicle-condition").textContent = `${vehicle.condition} · Fictional demo listing`;
  document.querySelector("#vehicle-title").textContent = title;
  const trim = document.querySelector("#vehicle-trim");
  trim.textContent = vehicle.trim;
  trim.hidden = !vehicle.trim;
  document.querySelector("#vehicle-price").textContent = `$${vehicle.price.toLocaleString("en-US")}`;
  document.querySelector("#vehicle-description").textContent = vehicle.description;
  document.querySelector("#request-vehicle").value = title;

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
  document.querySelector("#vehicle-specs").innerHTML = specifications
    .map(([label, value]) => `<div class="detail-spec"><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  const featureList = document.querySelector("#vehicle-features");
  featureList.innerHTML = vehicle.features
    .map((feature) => `<li>${feature}</li>`).join("");
  featureList.closest(".detail-section").hidden = vehicle.features.length === 0;

  const mainImage = document.querySelector("#gallery-main-image");
  const thumbs = document.querySelector("#gallery-thumbs");
  let activeImage = 0;
  const showImage = (index) => {
    activeImage = (index + vehicle.images.length) % vehicle.images.length;
    mainImage.src = vehicle.images[activeImage];
    mainImage.alt = `Representative ${vehicle.body.toLowerCase()} photo ${activeImage + 1} for ${title}`;
    thumbs.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.setAttribute("aria-current", String(buttonIndex === activeImage));
    });
  };
  vehicle.images.forEach((image, index) => {
    const button = document.createElement("button");
    button.className = "gallery-thumb";
    button.type = "button";
    button.setAttribute("aria-label", `Show vehicle image ${index + 1}`);
    button.setAttribute("aria-current", "false");
    const thumbnail = document.createElement("img");
    thumbnail.src = image.replace("w=1400", "w=220");
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    button.append(thumbnail);
    button.addEventListener("click", () => showImage(index));
    thumbs.append(button);
  });
  showImage(0);
  document.querySelector("#gallery-prev").addEventListener("click", () => showImage(activeImage - 1));
  document.querySelector("#gallery-next").addEventListener("click", () => showImage(activeImage + 1));

  const similar = vehicles.filter((item) => item.id !== vehicle.id && item.body === vehicle.body).slice(0, 2);
  if (similar.length) {
    document.querySelector("#similar-vehicles").innerHTML = similar.map((item) => window.ApexSite.vehicleCard(item)).join("");
    document.querySelector("#similar-section").hidden = false;
  }
})();