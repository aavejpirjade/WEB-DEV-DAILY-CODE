const API_KEY = "rc_live_fb893131f1ce44e78d169919e99cbce9"; // Put your API key here

async function searchCountry() {

    const country = document.getElementById("countryInput").value.trim();
    const result = document.getElementById("result");

    if (country === "") {
        alert("Please enter a country name");
        return;
    }

    result.innerHTML = "<h3>Loading...</h3>";

    try {

        const response = await fetch(
            `https://api.restcountries.com/countries/v5/names.common/${country}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();

        console.log(data);

        const c = data.data.objects[0];

        const languages = c.languages
            ? c.languages.map(lang => lang.name).join(", ")
            : "N/A";

        const currencies = c.currencies
            ? c.currencies.map(cur => cur.name).join(", ")
            : "N/A";

        result.innerHTML = `
            <img src="${c.flag.url_png}" alt="${c.names.common}" width="250">

            <h2>${c.names.common}</h2>

            <p><b>Official Name:</b> ${c.names.official}</p>

            <p><b>Capital:</b> ${c.capitals[0]?.name || "N/A"}</p>

            <p><b>Region:</b> ${c.region}</p>

            <p><b>Sub Region:</b> ${c.subregion}</p>

            <p><b>Population:</b> ${c.population.toLocaleString()}</p>

            <p><b>Currency:</b> ${currencies}</p>

            <p><b>Languages:</b> ${languages}</p>

            <p><b>Flag:</b> ${c.flag.emoji}</p>
        `;

    } catch (error) {

        result.innerHTML = `<h2>${error.message}</h2>`;
        console.error(error);

    }
}