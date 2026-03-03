(function initProgress() {
  const config = {
    sectionId: "progress",
    title: "📊 Progress Tracker",
    entity: "progress",
    idField: "progress_id",
    columns: ["ID", "User ID", "Weight", "Body Fat %", "Muscle Mass", "Date"],
    fields: [
      { name: "user_id", label: "User ID", type: "number", required: true },
      { name: "weight", label: "Weight", type: "number" },
      { name: "body_fat_percentage", label: "Body Fat %", type: "number" },
      { name: "muscle_mass", label: "Muscle Mass", type: "number" },
      { name: "recorded_date", label: "Recorded Date", type: "date" },
    ],
    mapRow: (r) => [r.progress_id, r.user_id, r.weight, r.body_fat_percentage, r.muscle_mass, r.recorded_date],
  };

  let chart;
  buildSection({ id: config.sectionId, title: config.title, columns: config.columns, formFields: config.fields });
  wire(config);

  function drawChart(rows) {
    const ctx = document.getElementById("progressChart");
    if (!ctx || typeof Chart === "undefined") return;
    const sorted = [...rows].sort((a, b) => new Date(a.recorded_date) - new Date(b.recorded_date));
    if (chart) chart.destroy();
    chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: sorted.map((r) => r.recorded_date),
        datasets: [
          { label: "Weight", data: sorted.map((r) => r.weight), borderColor: "#8d5bff" },
          { label: "Body Fat %", data: sorted.map((r) => r.body_fat_percentage), borderColor: "#ff5ca8" },
          { label: "Muscle Mass", data: sorted.map((r) => r.muscle_mass), borderColor: "#36a385" },
        ],
      },
      options: { responsive: true, tension: 0.3 },
    });
  }

  function wire(c) {
    const section = document.getElementById(c.sectionId);
    const form = section.querySelector("form");
    const tbody = section.querySelector("tbody");
    const feedback = section.querySelector(".feedback");

    const load = async () => {
      const rows = await api.getAll(c.entity);
      tbody.innerHTML = rows.map((r) => `<tr>${c.mapRow(r).map(v => `<td>${v ?? ""}</td>`).join("")}<td class="inline-actions"><button class="action-btn edit" data-id="${r[c.idField]}">Edit</button><button class="action-btn delete" data-id="${r[c.idField]}">Delete</button></td></tr>`).join("");
      drawChart(rows);
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = toPayload(form, c.fields);
        form.id.value ? await api.update(c.entity, form.id.value, payload) : await api.create(c.entity, payload);
        form.reset();
        await load();
        setFeedback(feedback, "Progress saved.");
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
