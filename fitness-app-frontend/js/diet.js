(function initDiet() {
  const config = {
    sectionId: "diet",
    title: "🥗 Diet Plans",
    entity: "diet",
    idField: "diet_id",
    columns: ["ID", "User ID", "Plan", "Calories", "Protein", "Carbs", "Fats", "Meal Timing"],
    fields: [
      { name: "user_id", label: "User ID", type: "number", required: true },
      { name: "plan_name", label: "Plan Name", required: true },
      { name: "calories", label: "Calories", type: "number" },
      { name: "protein", label: "Protein", type: "number" },
      { name: "carbs", label: "Carbs", type: "number" },
      { name: "fats", label: "Fats", type: "number" },
      { name: "meal_timing", label: "Meal Timing", className: "full" },
    ],
    mapRow: (r) => [r.diet_id, r.user_id, r.plan_name, r.calories, r.protein, r.carbs, r.fats, r.meal_timing],
  };

  buildSection({ id: config.sectionId, title: config.title, columns: config.columns, formFields: config.fields });
  wireCrud(config);

  async function wireCrud(c) {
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
        setFeedback(feedback, "Diet record saved.");
        await load();
      } catch (error) { setFeedback(feedback, error.message, "error"); }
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
