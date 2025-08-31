const form = document.getElementById('searchForm');
const input = document.getElementById('movieName');
const card = document.getElementById('showcharacteristics');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;

  fetch(`https://api.tvmaze.com/search/shows?q=${(name)}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ошибка! статус: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      if (data.length === 0) {
        card.innerHTML = `<p>Такого фильма нема</p>`;
        return;
      }

      const movie = data[0].show;

      card.innerHTML = `
        <div class="card">
          <h2>${movie.name}</h2>
          ${movie.image ? `<img src="${movie.image.medium}" alt="${movie.name}">` : ""}
          <p><strong>Genre:</strong> ${movie.genres.join(", ") || "—"}</p>
          <p><strong>Rating:</strong> ${movie.rating.average || "нет"}</p>
          <p><strong>Language:</strong> ${movie.language}</p>
          <p><strong>Premiered:</strong> ${movie.premiered || "—"}</p>
          <p><strong>Description:</strong> ${movie.summary ? movie.summary.replace(/<[^>]+>/g, '') : ""}</p>
        </div>
      `;
    })
    .catch(error => {
      console.error(`Помилка: ${error}`);
      card.innerHTML = `<p>Шось пишло не</p>`;
    });
});