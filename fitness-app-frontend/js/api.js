// Central API helpers and tiny UI utilities.
const API_BASE = "http://localhost:3000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

const api = {
  getAll: (entity) => request(`/${entity}`),
  getById: (entity, id) => request(`/${entity}/${id}`),
  create: (entity, payload) => request(`/${entity}`, { method: "POST", body: JSON.stringify(payload) }),
  update: (entity, id, payload) => request(`/${entity}/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (entity, id) => request(`/${entity}/${id}`, { method: "DELETE" }),
};

function buildSection({ id, title, columns, formFields }) {
  const template = document.getElementById("section-template");
  const clone = template.content.cloneNode(true);
  const section = clone.querySelector("[data-entity]");
  section.id = id;
  clone.querySelector("h2").textContent = title;

  const form = clone.querySelector(".entity-form");
  form.innerHTML = [
    '<input type="hidden" name="id" />',
    ...formFields.map((field) => {
      if (field.type === "select") {
        return `<select name="${field.name}" ${field.required ? "required" : ""}><option value="">${field.label}</option>${field.options
          .map((v) => `<option value="${v}">${v}</option>`)
          .join("")}</select>`;
      }
      const tag = field.type === "textarea" ? "textarea" : "input";
      const typeAttr = tag === "input" ? `type="${field.type || "text"}"` : "";
      const extra = field.className ? `class="${field.className}"` : "";
      return `<${tag} ${typeAttr} name="${field.name}" placeholder="${field.label}" ${field.required ? "required" : ""} ${extra}></${tag}>`;
    }),
    '<button type="submit" class="full">Save</button>',
  ].join("");

  clone.querySelector("thead tr").innerHTML = columns
    .map((c) => `<th>${c}</th>`)
    .concat("<th>Actions</th>")
    .join("");

  const toggleBtn = clone.querySelector(".toggle-btn");
  const sectionBody = clone.querySelector(".section-body");
  toggleBtn.addEventListener("click", () => sectionBody.classList.toggle("collapsed"));

  document.getElementById("app").appendChild(clone);
}

function setFeedback(el, message, type = "success") {
  el.textContent = message;
  el.className = `feedback ${type}`;
}

function toPayload(form, fields) {
  const formData = new FormData(form);
  const payload = {};
  fields.forEach((f) => {
    const value = formData.get(f.name);
    if (value !== null && value !== "") payload[f.name] = value;
  });
  return payload;
}
