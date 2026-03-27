const TMDB_API_KEY = "dda101a9573e01fa03c1b912568481ef";

async function getDogImage() {
  const output = document.getElementById("dog-output");
  output.innerHTML = "<p>Loading cute dog...</p>";

  try {
    const res = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await res.json();
    output.innerHTML = `<img src="${data.message}" alt="Random Dog">`;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

async function getCatImage() {
  const output = document.getElementById("cat-output");
  output.innerHTML = "<p>Loading cat...</p>";

  try {
    output.innerHTML = `<img src="https://cataas.com/cat" alt="Random Cat">`;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error loading cat image</p>`;
  }
}

async function getWeather() {
  const output = document.getElementById("weather-output");
  output.innerHTML = "<p>Loading weather...</p>";

  const lat = 32.3668;
  const lon = -86.3;

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=America/Chicago`,
    );
    const data = await res.json();

    const current = data.current;
    output.innerHTML = `
            <p><strong>Temperature:</strong> ${current.temperature_2m}°C</p>
            <p><strong>Humidity:</strong> ${current.relative_humidity_2m}%</p>
            <p><strong>Wind Speed:</strong> ${current.wind_speed_10m} km/h</p>
            <small>Current weather in Montgomery, AL</small>
        `;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

async function getExchangeRates() {
  const output = document.getElementById("currency-output");
  output.innerHTML = "<p>Loading exchange rates...</p>";

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();

    let html = `<p><strong>Base: USD</strong></p><ul style="max-height:200px;overflow-y:auto;">`;
    const majors = ["EUR", "GBP", "JPY", "CAD", "AUD", "INR"];
    majors.forEach((currency) => {
      if (data.rates[currency]) {
        html += `<li><strong>${currency}:</strong> ${data.rates[currency].toFixed(4)}</li>`;
      }
    });
    html += `</ul><small>1 USD = ... (updated: ${data.time_last_update_utc})</small>`;
    output.innerHTML = html;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

async function getMovies() {
  const output = document.getElementById("movies-output");
  output.innerHTML = "<p>Loading trending movies...</p>";

  if (!TMDB_API_KEY || TMDB_API_KEY.length < 10) {
    output.innerHTML = `<p style="color:red;">Please update TMDB_API_KEY with your valid key</p>`;
    return;
  }

  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`,
    );
    const data = await res.json();

    let html =
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">';
    data.results.slice(0, 6).forEach((movie) => {
      const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
        : "https://via.placeholder.com/120x180?text=No+Image";

      html += `
                <div style="text-align:center;">
                    <img src="${poster}" style="width:100%;border-radius:4px;" alt="${movie.title}">
                    <p style="font-size:0.9rem;margin-top:4px;">${movie.title}</p>
                </div>`;
    });
    html += "</div>";
    output.innerHTML = html;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">TMDB Error: ${err.message}<br>Check your API key.</p>`;
  }
}

async function getGitHubUser() {
  const output = document.getElementById("github-output");
  output.innerHTML = "<p>Loading GitHub profile...</p>";

  try {
    const res = await fetch("https://api.github.com/users/lukearoehm-cloud");
    const user = await res.json();

    if (user.message === "Not Found") {
      output.innerHTML = `<p style="color:red;">GitHub user "lukearoehm-cloud" not found.</p>`;
      return;
    }

    output.innerHTML = `
            <img src="${user.avatar_url}" style="width:80px;border-radius:50%;" alt="Avatar">
            <p><strong>${user.name || user.login}</strong></p>
            <p>${user.bio ? user.bio : "No bio available"}</p>
            ${user.location ? `<p>📍 ${user.location}</p>` : ""}
            <p>🔗 <a href="${user.html_url}" target="_blank" style="color:#007bff;">View Profile on GitHub</a></p>
            <p><small>Public Repos: ${user.public_repos} | Followers: ${user.followers}</small></p>
        `;
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

async function getJoke() {
  const output = document.getElementById("joke-output");
  output.innerHTML = "<p>Loading joke...</p>";

  try {
    const res = await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart");
    const joke = await res.json();

    if (joke.type === "twopart") {
      output.innerHTML = `
                <p><strong>Setup:</strong> ${joke.setup}</p>
                <p><strong>Punchline:</strong> ${joke.delivery}</p>
            `;
    } else {
      output.innerHTML = `<p>${joke.joke}</p>`;
    }
  } catch (err) {
    output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

async function getAnimeQuote() {
  const output = document.getElementById("anime-output");
  output.innerHTML = "<p>Loading anime quote...</p>";

  try {
    const res = await fetch("https://api.animechan.io/v1/quotes/random");

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const responseData = await res.json();
    const quoteData = responseData.data;

    output.innerHTML = `
            <p><strong>"${quoteData.content}"</strong></p>
            <p>— <em>${quoteData.character.name}</em> 
               <small>(${quoteData.anime.name})</small></p>
        `;
  } catch (err) {
    output.innerHTML = `
            <p style="color:red;">
                Error: ${err.message}<br>
                <small>(Animechan: max 5 requests per hour)</small>
            </p>
        `;
    console.error("Animechan API error:", err);
  }
}
