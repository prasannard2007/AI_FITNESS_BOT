// Handles app_user and personal_info sections.
(function initUserAndPersonal() {
  const configs = [
    {
      sectionId: "users",
      title: "👤 App Users",
      entity: "users",
      idField: "user_id",
      columns: ["ID", "Name", "Email", "Age", "Gender", "Height"],
      fields: [
        { name: "name", label: "Name", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "password", label: "Password", type: "password", required: true },
        { name: "age", label: "Age", type: "number" },
        { name: "gender", label: "Gender" },
        { name: "height", label: "Height (cm)", type: "number" },
      ],
      mapRow: (r) => [r.user_id, r.name, r.email, r.age, r.gender, r.height],
    },
    {
      sectionId: "personal",
      title: "🧍 Personal Info",
      entity: "personal",
      idField: "personal_id",
      columns: ["ID", "User ID", "Weight", "BMI", "Body Type", "Fitness Goal"],
      fields: [
        { name: "user_id", label: "User ID", type: "number", required: true },
        { name: "weight", label: "Weight (kg)", type: "number" },
        { name: "bmi", label: "BMI", type: "number" },
        { name: "body_type", label: "Body Type" },
        { name: "fitness_goal", label: "Fitness Goal", className: "full" },
      ],
      mapRow: (r) => [r.personal_id, r.user_id, r.weight, r.bmi, r.body_type, r.fitness_goal],
    },
  ];

  configs.forEach((config) => {
    buildSection({ id: config.sectionId, title: config.title, columns: config.columns, formFields: config.fields });
    wireCrud(config);
  });

  function wireCrud(config) {
    const section = document.getElementById(config.sectionId);
    const form = section.querySelector("form");
    const tbody = section.querySelector("tbody");
    const feedback = section.querySelector(".feedback");

    async function load() {
      const rows = await api.getAll(config.entity);
      tbody.innerHTML = rows.map((r) => {
        const tds = config.mapRow(r).map((v) => `<td>${v ?? ""}</td>`).join("");
        return `<tr>
          ${tds}
          <td class="inline-actions">
            <button class="action-btn edit" data-id="${r[config.idField]}">Edit</button>
            <button class="action-btn delete" data-id="${r[config.idField]}">Delete</button>
          </td>
        </tr>`;
      }).join("");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const payload = toPayload(form, config.fields);
        const id = form.id.value;
        if (id) await api.update(config.entity, id, payload);
        else await api.create(config.entity, payload);
        form.reset();
        setFeedback(feedback, "Saved successfully!");
        await load();
      } catch (err) {
        setFeedback(feedback, err.message, "error");
      }
    });

    tbody.addEventListener("click", async (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.classList.contains("delete")) {
        await api.remove(config.entity, id);
        setFeedback(feedback, "Deleted successfully.");
        return load();
      }
      if (e.target.classList.contains("edit")) {
        const record = await api.getById(config.entity, id);
        form.id.value = id;
        config.fields.forEach((f) => (form[f.name].value = record[f.name] ?? ""));
      }
    });

    load().catch((err) => setFeedback(feedback, err.message, "error"));
  }
})();
