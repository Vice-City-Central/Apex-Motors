(() => {
  const elements = {
    status: document.querySelector("#admin-status"),
    unavailable: document.querySelector("#admin-unavailable"),
    login: document.querySelector("#admin-login"),
    loginForm: document.querySelector("#admin-login-form"),
    dashboard: document.querySelector("#admin-dashboard"),
    ownerEmail: document.querySelector("#admin-owner-email"),
    logout: document.querySelector("#admin-logout"),
    activeCount: document.querySelector("#admin-stat-active"),
    newCount: document.querySelector("#admin-stat-new"),
    totalCount: document.querySelector("#admin-stat-total"),
    vehiclesTab: document.querySelector("#vehicles-tab"),
    inquiriesTab: document.querySelector("#inquiries-tab"),
    vehiclesPanel: document.querySelector("#vehicles-panel"),
    inquiriesPanel: document.querySelector("#inquiries-panel"),
    vehicleSearch: document.querySelector("#vehicle-search"),
    vehicleRows: document.querySelector("#admin-vehicles"),
    vehicleAdd: document.querySelector("#vehicle-add"),
    vehicleForm: document.querySelector("#vehicle-form"),
    vehicleFormTitle: document.querySelector("#vehicle-form-title"),
    vehicleFormMode: document.querySelector("#vehicle-form-mode"),
    vehicleFormStatus: document.querySelector("#vehicle-form-status"),
    vehicleCancel: document.querySelector("#vehicle-cancel"),
    vehicleCancelBottom: document.querySelector("#vehicle-cancel-bottom"),
    inquiryList: document.querySelector("#admin-inquiries"),
    inquiriesEmpty: document.querySelector("#inquiries-empty")
  };
  if (!elements.dashboard) return;

  let vehicles = [];
  let inquiries = [];
  let editingId = null;
  const text = (value) => String(value ?? "");

  const setStatus = (message, isError = false, target = elements.status) => {
    target.textContent = message;
    target.classList.toggle("error", isError);
  };

  const api = window.ApexSite.apiRequest;

  const showSignedOut = () => {
    elements.dashboard.hidden = true;
    elements.login.hidden = false;
    elements.unavailable.hidden = true;
  };

  const showUnavailable = () => {
    elements.dashboard.hidden = true;
    elements.login.hidden = true;
    elements.unavailable.hidden = false;
    setStatus("The owner API is unavailable on this static hosting origin.", true);
  };

  const setTab = (name) => {
    const showVehicles = name === "vehicles";
    elements.vehiclesTab.classList.toggle("is-active", showVehicles);
    elements.inquiriesTab.classList.toggle("is-active", !showVehicles);
    elements.vehiclesTab.setAttribute("aria-selected", String(showVehicles));
    elements.inquiriesTab.setAttribute("aria-selected", String(!showVehicles));
    elements.vehiclesPanel.hidden = !showVehicles;
    elements.inquiriesPanel.hidden = showVehicles;
  };

  const makeAction = (label, action, className = "button button-outline") => {
    const button = document.createElement("button");
    button.className = className;
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", action);
    return button;
  };

  const renderVehicles = () => {
    const query = elements.vehicleSearch.value.trim().toLocaleLowerCase();
    const filtered = vehicles.filter((vehicle) => (
      `${vehicle.id} ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`.toLocaleLowerCase().includes(query)
    ));
    elements.vehicleRows.replaceChildren();
    for (const vehicle of filtered) {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      const name = document.createElement("strong");
      name.textContent = `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.trim ? ` ${vehicle.trim}` : ""}`;
      const id = document.createElement("span");
      id.className = "admin-secondary-text";
      id.textContent = vehicle.id;
      nameCell.append(name, id);

      const price = document.createElement("td");
      price.textContent = `$${Number(vehicle.price).toLocaleString("en-US")}`;
      const mileage = document.createElement("td");
      mileage.textContent = `${Number(vehicle.mileage).toLocaleString("en-US")} mi`;
      const availability = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = vehicle.active ? "availability-badge" : "availability-badge is-archived";
      badge.textContent = vehicle.active ? "Public" : "Archived";
      availability.append(badge);
      const actions = document.createElement("td");
      actions.className = "admin-actions-cell";
      actions.append(makeAction("Edit", () => editVehicle(vehicle)));
      actions.append(makeAction(
        vehicle.active ? "Archive" : "Restore",
        () => changeAvailability(vehicle, !vehicle.active),
        vehicle.active ? "admin-text-button is-danger" : "admin-text-button"
      ));
      row.append(nameCell, price, mileage, availability, actions);
      elements.vehicleRows.append(row);
    }

    elements.activeCount.textContent = String(vehicles.filter((vehicle) => vehicle.active).length);
  };

  const renderInquiries = () => {
    elements.inquiryList.replaceChildren();
    elements.inquiriesEmpty.hidden = inquiries.length !== 0;
    elements.newCount.textContent = String(inquiries.filter((inquiry) => inquiry.status === "new").length);
    elements.totalCount.textContent = String(inquiries.length);
    for (const inquiry of inquiries) {
      const card = document.createElement("article");
      card.className = "inquiry-card";
      const header = document.createElement("div");
      header.className = "inquiry-card-header";
      const heading = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = inquiry.name;
      const date = document.createElement("p");
      date.className = "admin-secondary-text";
      date.textContent = new Date(inquiry.createdAt).toLocaleString();
      heading.append(title, date);
      const selectLabel = document.createElement("label");
      selectLabel.className = "inquiry-status-control";
      selectLabel.textContent = "Follow-up status";
      const select = document.createElement("select");
      select.setAttribute("aria-label", `Follow-up status for inquiry from ${inquiry.name}`);
      for (const [value, label] of [["new", "New"], ["contacted", "Contacted"], ["closed", "Closed"]]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      }
      select.value = inquiry.status;
      select.addEventListener("change", () => updateInquiry(inquiry, select.value));
      selectLabel.append(select);
      header.append(heading, selectLabel);

      const contact = document.createElement("div");
      contact.className = "inquiry-contact";
      const email = document.createElement("a");
      email.href = `mailto:${encodeURIComponent(inquiry.email)}`;
      email.textContent = inquiry.email;
      contact.append(email);
      if (inquiry.phone) {
        const phone = document.createElement("a");
        phone.href = `tel:${inquiry.phone.replace(/[^\d+]/g, "")}`;
        phone.textContent = inquiry.phone;
        contact.append(phone);
      }
      const subject = document.createElement("p");
      subject.textContent = inquiry.subject;
      const message = document.createElement("p");
      message.className = "inquiry-message";
      message.textContent = inquiry.message;
      card.append(header, contact, subject, message);

      if (inquiry.vehicle) {
        const vehicleLink = document.createElement("a");
        vehicleLink.className = "text-link";
        vehicleLink.href = `vehicle.html?id=${encodeURIComponent(inquiry.vehicle.id)}`;
        vehicleLink.textContent = `Vehicle: ${inquiry.vehicle.year} ${inquiry.vehicle.make} ${inquiry.vehicle.model}`;
        card.append(vehicleLink);
      }
      const consent = document.createElement("p");
      consent.className = "admin-secondary-text";
      consent.textContent = `Consent recorded ${new Date(inquiry.consentAt).toLocaleString()}. Stored locally; email and CRM delivery are not configured.`;
      card.append(consent);
      card.append(makeAction("Delete inquiry", () => deleteInquiry(inquiry), "admin-text-button is-danger"));
      elements.inquiryList.append(card);
    }
  };

  const refresh = async () => {
    const [vehicleResponse, inquiryResponse] = await Promise.all([
      api("/api/admin/vehicles"),
      api("/api/admin/inquiries")
    ]);
    vehicles = vehicleResponse;
    inquiries = inquiryResponse;
    renderVehicles();
    renderInquiries();
  };

  const showDashboard = async (email) => {
    elements.login.hidden = true;
    elements.unavailable.hidden = true;
    elements.dashboard.hidden = false;
    elements.ownerEmail.textContent = email;
    setStatus("");
    await refresh();
  };

  const closeEditor = () => {
    elements.vehicleForm.reset();
    elements.vehicleForm.hidden = true;
    elements.vehicleFormStatus.textContent = "";
    elements.vehicleFormStatus.classList.remove("error");
    elements.vehicleForm.dataset.vehicleId = "";
    editingId = null;
    document.querySelector("#vehicle-id").disabled = false;
  };

  const editVehicle = (vehicle) => {
    const form = elements.vehicleForm;
    editingId = vehicle.id;
    form.dataset.vehicleId = vehicle.id;
    elements.vehicleFormTitle.textContent = `Edit ${vehicle.year} ${vehicle.make} ${vehicle.model}`;
    elements.vehicleFormMode.textContent = "Update an existing listing";
    form.elements.id.value = vehicle.id;
    form.elements.id.disabled = true;
    for (const field of ["year", "make", "model", "trim", "price", "mileage", "condition", "transmission", "fuel", "body", "engine", "drivetrain", "exterior", "interior", "vin", "specSource", "description", "reviewNotes"]) {
      form.elements[field].value = text(vehicle[field]);
    }
    form.elements.features.value = (vehicle.features || []).join("\n");
    form.elements.images.value = (vehicle.images || []).join("\n");
    form.elements.active.checked = vehicle.active;
    elements.vehicleForm.hidden = false;
    elements.vehicleForm.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector("#vehicle-year").focus();
  };

  const openNewVehicle = () => {
    closeEditor();
    elements.vehicleFormTitle.textContent = "Add a vehicle";
    elements.vehicleFormMode.textContent = "Create a new listing";
    elements.vehicleForm.elements.condition.value = "Pre-owned";
    elements.vehicleForm.elements.transmission.value = "Automatic";
    elements.vehicleForm.elements.fuel.value = "Gasoline";
    elements.vehicleForm.elements.body.value = "SUV";
    elements.vehicleForm.elements.active.checked = true;
    elements.vehicleForm.hidden = false;
    elements.vehicleForm.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector("#vehicle-id").focus();
  };

  const serializeVehicleForm = () => {
    const form = elements.vehicleForm;
    const value = (name) => form.elements[name].value.trim();
    return {
      id: value("id"),
      year: Number(value("year")),
      make: value("make"),
      model: value("model"),
      trim: value("trim"),
      price: Number(value("price")),
      mileage: Number(value("mileage")),
      condition: value("condition"),
      transmission: value("transmission"),
      fuel: value("fuel"),
      body: value("body"),
      engine: value("engine"),
      drivetrain: value("drivetrain"),
      exterior: value("exterior"),
      interior: value("interior"),
      vin: value("vin"),
      specSource: value("specSource"),
      description: value("description"),
      features: value("features").split(/\r?\n/).map((item) => item.trim()).filter(Boolean),
      images: value("images").split(/\r?\n/).map((item) => item.trim()).filter(Boolean),
      reviewNotes: value("reviewNotes"),
      active: form.elements.active.checked
    };
  };

  const changeAvailability = async (vehicle, active) => {
    try {
      const updated = await api(`/api/admin/vehicles/${encodeURIComponent(vehicle.id)}`, {
        method: "PUT",
        body: JSON.stringify({ ...vehicle, active })
      });
      vehicles = vehicles.map((item) => item.id === updated.id ? updated : item);
      renderVehicles();
    } catch (error) {
      setStatus(error.message, true);
    }
  };

  const updateInquiry = async (inquiry, status) => {
    try {
      await api(`/api/admin/inquiries/${inquiry.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
      inquiry.status = status;
      renderInquiries();
      setStatus("Inquiry follow-up status saved.");
    } catch (error) {
      setStatus(error.message, true);
      renderInquiries();
    }
  };

  const deleteInquiry = async (inquiry) => {
    if (!window.confirm(`Permanently delete the inquiry from ${inquiry.name}?`)) return;
    try {
      await api(`/api/admin/inquiries/${inquiry.id}`, { method: "DELETE" });
      inquiries = inquiries.filter((item) => item.id !== inquiry.id);
      renderInquiries();
      setStatus("Inquiry deleted.");
    } catch (error) {
      setStatus(error.message, true);
    }
  };

  elements.vehiclesTab.addEventListener("click", () => setTab("vehicles"));
  elements.inquiriesTab.addEventListener("click", () => setTab("inquiries"));
  elements.vehicleSearch.addEventListener("input", renderVehicles);
  elements.vehicleAdd.addEventListener("click", openNewVehicle);
  elements.vehicleCancel.addEventListener("click", closeEditor);
  elements.vehicleCancelBottom.addEventListener("click", closeEditor);

  elements.vehicleForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    elements.vehicleFormStatus.classList.remove("error");
    if (!elements.vehicleForm.reportValidity()) return;
    const vehicle = serializeVehicleForm();
    const method = editingId ? "PUT" : "POST";
    const wasEditing = Boolean(editingId);
    const path = editingId
      ? `/api/admin/vehicles/${encodeURIComponent(editingId)}`
      : "/api/admin/vehicles";
    try {
      await api(path, { method, body: JSON.stringify(vehicle) });
      await refresh();
      closeEditor();
      setStatus(wasEditing ? "Vehicle updated." : "Vehicle added to inventory.");
    } catch (error) {
      setStatus(error.message, true, elements.vehicleFormStatus);
    }
  });

  elements.loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!elements.loginForm.reportValidity()) return;
    const submit = elements.loginForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    setStatus("Checking owner sign-in…");
    try {
      const result = await api("/api/admin/session", {
        method: "POST",
        body: JSON.stringify({
          email: elements.loginForm.elements.email.value,
          password: elements.loginForm.elements.password.value
        })
      });
      elements.loginForm.reset();
      await showDashboard(result.email);
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      submit.disabled = false;
    }
  });

  elements.logout.addEventListener("click", async () => {
    try {
      await api("/api/admin/session", { method: "DELETE" });
      showSignedOut();
      setStatus("You are signed out.");
    } catch (error) {
      setStatus(error.message, true);
    }
  });

  window.ApexSite.ready.then(async () => {
    if (!window.ApexSite.apiAvailable.value) {
      showUnavailable();
      return;
    }

    try {
      await api("/api/health");
      const session = await api("/api/admin/session");
      if (session.authenticated) {
        await showDashboard(session.email);
      } else {
        showSignedOut();
      }
    } catch {
      showUnavailable();
    }
  });
})();
