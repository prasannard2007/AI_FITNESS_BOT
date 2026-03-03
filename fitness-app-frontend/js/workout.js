(function initWorkoutAndSessions() {
  const configs = [
    {
      sectionId: "workout",
      title: "🏋️ Workout Plans",
      entity: "workout",
      idField: "workout_id",
      columns: ["ID", "User ID", "Name", "Type", "Duration", "Intensity"],
      fields: [
        { name: "user_id", label: "User ID", type: "number", required: true },
        { name: "workout_name", label: "Workout Name", required: true },
        { name: "workout_type", label: "Workout Type" },
        { name: "duration", label: "Duration (mins)", type: "number" },
        { name: "intensity", label: "Intensity" },
      ],
      mapRow: (r) => [r.workout_id, r.user_id, r.workout_name, r.workout_type, r.duration, r.intensity],
    },
    {
      sectionId: "sessions",
      title: "🔥 Workout Sessions",
      entity: "session",
      idField: "session_id",
      columns: ["ID", "Workout ID", "Calories Burned", "Status", "Date"],
      fields: [
        { name: "workout_id", label: "Workout ID", type: "number", required: true },
        { name: "calories_burned", label: "Calories Burned", type: "number" },
        { name: "completion_status", label: "Completion Status" },
        { name: "session_date", label: "Session Date", type: "date" },
      ],
      mapRow: (r) => [r.session_id, r.workout_id, r.calories_burned, r.completion_status, r.session_date],
    },
  ];

  configs.forEach((cfg) => {
    buildSection({ id: cfg.sectionId, title: cfg.title, columns: cfg.columns, formFields: cfg.fields });
    bindCrud(cfg);
  });

  function bindCrud(cfg) {
    const section = document.getElementById(cfg.sectionId);
    const form = section.querySelector("form");
    const tbody = section.querySelector("tbody");
    const feedback = section.querySelector(".feedback");

    const load = async () => {
      const rows = await api.getAll(cfg.entity);
      tbody.innerHTML = rows.map((r) => `<tr>${cfg.mapRow(r).map(v => `<td>${v ?? ""}</td>`).join("")}<td class="inline-actions"><button class="action-btn edit" data-id="${r[cfg.idField]}">Edit</button><button class="action-btn delete" data-id="${r[cfg.idField]}">Delete</button></td></tr>`).join("");
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = toPayload(form, cfg.fields);
        form.id.value ? await api.update(cfg.entity, form.id.value, payload) : await api.create(cfg.entity, payload);
        form.reset();
        setFeedback(feedback, "Saved.");
        await load();
      } catch (error) { setFeedback(feedback, error.message, "error"); }
    });

    tbody.addEventListener("click", async (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.classList.contains("delete")) return api.remove(cfg.entity, id).then(load);
      if (e.target.classList.contains("edit")) {
        const row = await api.getById(cfg.entity, id);
        form.id.value = id;
        cfg.fields.forEach((f) => form[f.name].value = row[f.name] ?? "");
      }
    });

    load().catch((e) => setFeedback(feedback, e.message, "error"));
  }
})();
