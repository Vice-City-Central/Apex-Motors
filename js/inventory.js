(() => {
  const results = document.querySelector("#inventory-results");
  if (!results) return;

  window.ApexSite.ready.then((vehicles) => {
  const elements = {
    search: document.querySelector("#search"),
    make: document.querySelector("#make"),
    model: document.querySelector("#model"),
    priceMin: document.querySelector("#price-min"),
    priceMax: document.querySelector("#price-max"),
    yearMin: document.querySelector("#year-min"),
    yearMax: document.querySelector("#year-max"),
    body: document.querySelector("#body"),
    mileageMax: document.querySelector("#mileage-max"),
    transmission: document.querySelector("#transmission"),
    condition: document.querySelector("#condition"),
    sort: document.querySelector("#sort"),
    count: document.querySelector("#results-count"),
    empty: document.querySelector("#empty-results"),
    panel: document.querySelector("#inventory-filters"),
    toggle: document.querySelector(".mobile-filter-toggle")
  };

  const fillOptions = (select, values) => {
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    });
  };

  fillOptions(elements.make, [...new Set(vehicles.map((vehicle) => vehicle.make))].sort());
  fillOptions(elements.body, [...new Set(vehicles.map((vehicle) => vehicle.body))].sort());
  fillOptions(elements.transmission, [...new Set(vehicles.map((vehicle) => vehicle.transmission))].sort());

  const updateModels = () => {
    const make = elements.make.value;
    const previousModel = elements.model.value;
    const models = [...new Set(vehicles
      .filter((vehicle) => !make || vehicle.make === make)
      .map((vehicle) => vehicle.model))].sort();
    elements.model.replaceChildren(new Option("All models", ""));
    fillOptions(elements.model, models);
    elements.model.disabled = !make;
    if (models.includes(previousModel)) elements.model.value = previousModel;
  };

  const numberValue = (element) => element.value === "" ? null : Number(element.value);
  const render = () => {
    const query = elements.search.value.trim().toLocaleLowerCase();
    const minPrice = numberValue(elements.priceMin);
    const maxPrice = numberValue(elements.priceMax);
    const minYear = numberValue(elements.yearMin);
    const maxYear = numberValue(elements.yearMax);
    const maxMileage = numberValue(elements.mileageMax);
    let filtered = vehicles.filter((vehicle) => {
      const searchable = `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} ${vehicle.body} ${vehicle.fuel}`.toLocaleLowerCase();
      return (!query || searchable.includes(query))
        && (!elements.make.value || vehicle.make === elements.make.value)
        && (!elements.model.value || vehicle.model === elements.model.value)
        && (minPrice === null || vehicle.price >= minPrice)
        && (maxPrice === null || vehicle.price <= maxPrice)
        && (minYear === null || vehicle.year >= minYear)
        && (maxYear === null || vehicle.year <= maxYear)
        && (!elements.body.value || vehicle.body === elements.body.value)
        && (maxMileage === null || vehicle.mileage <= maxMileage)
        && (!elements.transmission.value || vehicle.transmission === elements.transmission.value)
        && (!elements.condition.value || vehicle.condition === elements.condition.value);
    });

    switch (elements.sort.value) {
      case "price-low": filtered.sort((a, b) => a.price - b.price); break;
      case "price-high": filtered.sort((a, b) => b.price - a.price); break;
      case "year-new": filtered.sort((a, b) => b.year - a.year || a.mileage - b.mileage); break;
      case "mileage-low": filtered.sort((a, b) => a.mileage - b.mileage); break;
      default: break;
    }

    elements.count.textContent = `${filtered.length} ${filtered.length === 1 ? "vehicle" : "vehicles"} shown`;
    elements.empty.hidden = filtered.length !== 0;
    results.hidden = filtered.length === 0;
    results.innerHTML = filtered.map((vehicle) => window.ApexSite.vehicleCard(vehicle)).join("");
  };

  const reset = () => {
    document.querySelector("#inventory-filters").querySelectorAll("input").forEach((input) => { input.value = ""; });
    elements.make.value = "";
    elements.model.value = "";
    elements.body.value = "";
    elements.transmission.value = "";
    elements.condition.value = "";
    elements.sort.value = "featured";
    updateModels();
    render();
  };

  elements.make.addEventListener("change", () => { updateModels(); render(); });
  [elements.search, elements.model, elements.priceMin, elements.priceMax, elements.yearMin, elements.yearMax, elements.body, elements.mileageMax, elements.transmission, elements.condition, elements.sort]
    .forEach((element) => element.addEventListener(element.tagName === "SELECT" ? "change" : "input", render));
  document.querySelector("#reset-filters").addEventListener("click", reset);
  document.querySelector("#empty-reset").addEventListener("click", reset);
  elements.toggle.addEventListener("click", () => {
    const isOpen = elements.toggle.getAttribute("aria-expanded") === "true";
    elements.toggle.setAttribute("aria-expanded", String(!isOpen));
    elements.toggle.querySelector("span").textContent = isOpen ? "＋" : "−";
    elements.panel.classList.toggle("is-open", !isOpen);
  });

  updateModels();
  render();
  });
})();