import { series } from "./data.js";
const seriesTableBody = document.getElementById("series-body");
const averageSeasons = document.getElementById("average-seasons");
function renderSeries() {
    if (seriesTableBody) {
        series.forEach((serie) => {
            const row = document.createElement("tr");
            row.innerHTML = `
        <td>${serie.id}</td>
        <td>${serie.name}</td>
        <td>${serie.channel}</td>
        <td>${serie.seasons}</td>
      `;
            seriesTableBody.appendChild(row);
        });
    }
}
function getAverageSeasons() {
    let total = 0;
    series.forEach((serie) => {
        total += serie.seasons;
    });
    return total / series.length;
}
renderSeries();
if (averageSeasons) {
    averageSeasons.innerHTML = `Seasons average: ${getAverageSeasons()}`;
}
