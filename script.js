fetch("data/projects.json")
  .then(res => res.json())
  .then(projects => {
    const container = document.getElementById("projects-container");

    projects.forEach(proj => {
      const card = document.createElement("div");
      card.classList.add("project-card");

      card.innerHTML = `
        <img src="${proj.image}" alt="${proj.title}" />
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        <p><strong>Tecnologías:</strong> ${proj.tech.join(", ")}</p>
        <a href="${proj.demo}" target="_blank">🔗 Demo</a> |
        <a href="${proj.repo}" target="_blank">📂 Código</a>
      `;

      container.appendChild(card);
    });
  });
