# Lahore-Environmental-Monitoring-WebGIS
Lab Assignment 3
## Project Overview

Lahore Environmental Monitoring WebGIS is a simple interactive Web GIS application developed to monitor current weather conditions at selected locations in Lahore, Pakistan.

The application uses OpenLayers to display an interactive map and the Open-Meteo API to retrieve weather information. Users can view temperature, relative humidity, wind speed, and precipitation for different locations.

## Project Objectives

- Develop an interactive Web GIS application.
- Display selected locations on a map.
- Retrieve current weather information using an API.
- Visualize temperature through different marker colours.
- Display weather information through map popups and dashboard cards.
- Provide a refresh option to update weather data.

## Study Area

The study area is Lahore, Punjab, Pakistan.

The application monitors three selected locations:

1. Badshahi Mosque
2. Lahore Museum
3. Jilani Park

## Technologies Used

- **HTML:** Defines the structure of the website.
- **CSS:** Designs the dashboard and makes it responsive.
- **JavaScript:** Handles map interaction and weather data.
- **OpenLayers:** Provides interactive Web GIS functionality.
- **OpenStreetMap:** Provides the base map.
- **Open-Meteo API:** Provides current weather information.

## Project Structure

```text
Lahore_Environmental_WebGIS/
│
├── index.html
├── script.js
└── README.md
```

## Weather Parameters

The application displays the following weather parameters:

| Parameter | Description | Unit |
|---|---|---|
| Temperature | Current air temperature | °C |
| Relative Humidity | Amount of moisture in the air | % |
| Wind Speed | Current wind speed | km/h |
| Precipitation | Current precipitation | mm |

## Temperature Classification

Weather markers are displayed using three different colours:

| Colour | Temperature Range |
|---|---|
| Blue | Below 20°C |
| Green | 20°C to 30°C |
| Red | Above 30°C |

## Main Features

1. Interactive map of Lahore.
2. Three selected weather monitoring locations.
3. Current weather information.
4. Temperature-based coloured markers.
5. Clickable markers with weather popups.
6. Weather information dashboard.
7. Refresh button to retrieve updated data.
8. Responsive website layout.

## Data Sources

**Open-Meteo API**

https://open-meteo.com/

Used to retrieve current weather information, including temperature, humidity, precipitation, and wind speed.

**OpenStreetMap**

https://www.openstreetmap.org/

Used as the base map for displaying geographical information.

**OpenLayers**

https://openlayers.org/

Used to develop the interactive Web GIS map.

## Installation and Setup

### Step 1: Download or Clone the Project

Download the project folder to your computer.

### Step 2: Open in Visual Studio Code

Open Visual Studio Code and select the project folder:

`Lahore_Environmental_WebGIS`

### Step 3: Install Live Server

Install the Live Server extension in Visual Studio Code.

### Step 4: Run the Website

1. Open `index.html`.
2. Right-click inside the file.
3. Select **Open with Live Server**.
4. The website will open in your browser.

## How to Use the Application

1. Open the website in a browser.
2. View the interactive map of Lahore.
3. Check the weather information for the three selected locations.
4. Click any weather marker to view detailed weather information.
5. Use the Refresh Weather Data button to retrieve updated information.

## Limitations

- An active internet connection is required.
- Weather information depends on the availability of the Open-Meteo API.
- The application currently monitors only three selected locations.
- Weather data is model-based and may differ from physical weather station observations.

## Course Information

**Course:** MET418 – Web GIS Applications

**Degree:** BS Remote Sensing and GIS

**University:** COMSATS University Islamabad

**Project Title:** Developing a Mini Environmental Monitoring WebGIS

## Developed By

**Muhammad Bilal Rizwan**

BS Remote Sensing and GIS

COMSATS University Islamabad

---

*This project was developed for academic and educational purposes as part of the MET418 Web GIS Applications course.*
