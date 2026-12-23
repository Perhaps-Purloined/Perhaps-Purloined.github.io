async function loadTalents() {
  const response = await fetch("talents.json");

  if (!response.ok) {
    throw new Error(`Failed to load talents: ${response.status}`);
  }

  const talents = await response.json();

  const container = document.getElementById("roles");

  container.innerHTML = talents.map((talent, index) => `
    <article class="role-card ${talent.theme}">
      <div class="role-top">
        <span>${String(index + 1).padStart(2, "0")} / ${talent.archetype.toUpperCase()}</span>
        <span aria-hidden="true">${talent.icon}</span>
      </div>

      <h3>${talent.title}</h3>

      <p>${talent.description}</p>

      <span class="role-tag">${talent.tag.toUpperCase()}</span>
    </article>
  `).join("");
}

loadTalents().catch(console.error);
