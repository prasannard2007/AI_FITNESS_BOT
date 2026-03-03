(function initHealth() {
  const config = {
    sectionId: "health",
    title: "❤️ Health Records",
    entity: "health",
    idField: "health_id",
    columns: ["ID", "User ID", "Blood Pressure", "Sugar", "Heart Rate", "Notes", "Recorded"],
    fields: [
      { name: "user_id", label: "User ID", type: "number", required: true },
      { name: "blood_pressure", label: "Blood Pressure" },
      { name: "sugar_level", label: "Sugar Level", type: "number" },
      { name: "heart_rate", label: "Heart Rate", type: "number" },
      { name: "notes", label: "Notes", type: "textarea", className: "full" },
    ],
    mapRow: (r) => [r.health_id, r.user_id, r.blood_pressure, r.sugar_level, r.heart_rate, r.notes, r.recorded_at],
  };
  buildSection({ id: config.sectionId, title: config.title, columns: config.columns, formFields: config.fields });
  wire(config);

  function wire(c) {
    const section = document.getElementById(c.sectionId);
    const form = section.querySelector("form");
    const tbody = section.querySelector("tbody");
    const feedback = section.querySelector(".feedback");

    const load = async () => {
      const rows = await api.getAll(c.entity);
      tbody.innerHTML = rows.map((r) => `<tr>${c.mapRow(r).map(v => `<td>${v ?? ""}</td>`).join("")}<td class="inline-actions"><button class="action-btn edit" data-id="${r[c.idField]}">Edit</button><button class="action-btn delete" data-id="${r[c.idField]}">Delete</button></td></tr>`).join("");
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = toPayload(form, c.fields);
        form.id.value ? await api.update(c.entity, form.id.value, payload) : await api.create(c.entity, payload);
        form.reset();
        await load();
        setFeedback(feedback, "Health record saved.");
      } catch (err) { setFeedback(feedback, err.message, "error"); }
    });

    tbody.addEventListener("click", async (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.classList.contains("delete")) return api.remove(c.entity, id).then(load);
      if (e.target.classList.contains("edit")) {
        const row = await api.getById(c.entity, id);
        form.id.value = id;
        c.fields.forEach((f) => form[f.name].value = row[f.name] ?? "");
      }
    });

    load().catch((e) => setFeedback(feedback, e.message, "error"));
  }
})();
