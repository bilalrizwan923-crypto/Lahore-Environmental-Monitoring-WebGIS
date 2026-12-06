
// Three selected locations in Lahore, Pakistan.
const locations = [
    {
        name: "Badshahi Mosque",
        lat: 31.5880,
        lon: 74.3100
    },
    {
        name: "Lahore Museum",
        lat: 31.5675,
        lon: 74.3145
    },
    {
        name: "Jilani Park",
        lat: 31.5497,
        lon: 74.3320
    }
];


// Create OpenLayers map.
const map = new ol.Map({

    target: "map",

    layers: [
        new ol.layer.Tile({
            source: new ol.source.OSM()
        })
    ],

    view: new ol.View({
        center: ol.proj.fromLonLat([74.319, 31.568]),
        zoom: 12
    })
});


// Create vector layer for weather markers.
const weatherSource = new ol.source.Vector();

const weatherLayer = new ol.layer.Vector({
    source: weatherSource
});

map.addLayer(weatherLayer);


// Create popup.
const popupElement = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");

const popup = new ol.Overlay({
    element: popupElement,
    positioning: "bottom-center",
    offset: [0, -12],
    autoPan: {
        animation: {
            duration: 250
        }
    }
});

map.addOverlay(popup);


// Close popup.
document.getElementById("popup-closer").onclick = function(event) {

    event.preventDefault();

    popup.setPosition(undefined);
};


// Set marker colour according to temperature.
function getColor(temp) {

    if (temp < 20) {
        return "#2878d0";
    }

    else if (temp <= 30) {
        return "#20a45a";
    }

    else {
        return "#e53935";
    }
}


// Get weather data from Open-Meteo API.
async function getWeather(location) {

    const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&timezone=Asia%2FKarachi`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather API request failed");
    }

    const data = await response.json();

    return {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        precipitation: data.current.precipitation,
        wind: data.current.wind_speed_10m,
        time: data.current.time
    };
}


// Add weather marker on map.
function addMarker(location, weather) {

    const feature = new ol.Feature({

        geometry: new ol.geom.Point(
            ol.proj.fromLonLat([
                location.lon,
                location.lat
            ])
        ),

        name: location.name,
        temperature: weather.temperature,
        humidity: weather.humidity,
        precipitation: weather.precipitation,
        wind: weather.wind,
        time: weather.time
    });

    feature.setStyle(
        new ol.style.Style({

            image: new ol.style.Circle({

                radius: 10,

                fill: new ol.style.Fill({
                    color: getColor(weather.temperature)
                }),

                stroke: new ol.style.Stroke({
                    color: "#ffffff",
                    width: 3
                })

            })

        })
    );

    weatherSource.addFeature(feature);
}


// Display weather in dashboard.
function updateLocationCard(location, weather) {

    const item = document.createElement("div");
    item.className = "location";

    const title = document.createElement("div");
    title.className = "loc-title";

    const name = document.createElement("span");
    name.textContent = location.name;

    const temp = document.createElement("span");
    temp.textContent = `${weather.temperature} °C`;
    temp.style.color = getColor(weather.temperature);

    title.append(name, temp);

    const readings = document.createElement("div");
    readings.className = "reading";

    readings.innerHTML = `
        <div class="metric">
            <b>${weather.humidity}%</b>
            <small>Humidity</small>
        </div>

        <div class="metric">
            <b>${weather.wind}</b>
            <small>Wind km/h</small>
        </div>

        <div class="metric">
            <b>${weather.precipitation}</b>
            <small>Rain mm</small>
        </div>
    `;

    item.append(title, readings);

    document.getElementById("locationList")
        .appendChild(item);
}


// Load weather data for all locations.
async function loadWeather() {

    const button = document.getElementById("refresh");
    const status = document.getElementById("mapStatus");

    button.disabled = true;
    button.textContent = "Loading...";

    status.textContent = "Retrieving current weather...";

    weatherSource.clear();
    popup.setPosition(undefined);

    document.getElementById("locationList").innerHTML = "";

    let successful = 0;

    for (const location of locations) {

        try {

            const weather = await getWeather(location);

            addMarker(location, weather);

            updateLocationCard(location, weather);

            successful++;

        }

        catch (error) {

            console.error(location.name, error);

            const msg = document.createElement("div");

            msg.className = "location status";

            msg.textContent =
                `${location.name}: weather data could not be loaded.`;

            document.getElementById("locationList")
                .appendChild(msg);
        }
    }

    document.getElementById("lastUpdated").textContent =
        `Last updated: ${new Date().toLocaleString()}`;

    status.textContent =
        `${successful} of ${locations.length} locations loaded`;

    button.disabled = false;
    button.textContent = "Refresh Weather Data";
}


// Display popup when marker is clicked.
map.on("singleclick", function(event) {

    const feature = map.forEachFeatureAtPixel(
        event.pixel,
        item => item
    );

    if (!feature) {
        popup.setPosition(undefined);
        return;
    }

    popupContent.innerHTML = `

        <div class="popup-title">
            ${feature.get("name")}
        </div>

        <div class="popup-row">
            <span>Temperature</span>
            <b>${feature.get("temperature")} °C</b>
        </div>

        <div class="popup-row">
            <span>Relative Humidity</span>
            <b>${feature.get("humidity")} %</b>
        </div>

        <div class="popup-row">
            <span>Wind Speed</span>
            <b>${feature.get("wind")} km/h</b>
        </div>

        <div class="popup-row">
            <span>Precipitation</span>
            <b>${feature.get("precipitation")} mm</b>
        </div>

        <div class="popup-row">
            <span>Observation Time</span>
            <b>${feature.get("time")}</b>
        </div>
    `;

    popup.setPosition(event.coordinate);
});


// Change cursor when moving over a marker.
map.on("pointermove", function(event) {

    if (event.dragging) return;

    const hit = map.hasFeatureAtPixel(event.pixel);

    map.getTargetElement().style.cursor =
        hit ? "pointer" : "";
});


// Refresh button.
document.getElementById("refresh")
    .addEventListener("click", loadWeather);


// Load weather automatically.
loadWeather();
