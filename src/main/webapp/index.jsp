<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Weather App</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

<!-- Background Video -->
<video autoplay loop id="bg-video" src="videos/default.mp4"></video>

<div class="mainContainer">

    <!-- Search -->
    <form action="MyServlet" method="post" class="searchInput">
        <input type="text" name="city" placeholder="Enter City Name" required>
        <button type="submit">Search</button>
    </form>

    <div class="cardsContainer">

        <!-- 🌤 WEATHER CARD -->
        <div class="card weatherCard">

            <img id="weather-icon" src="" alt="Weather Icon">

            <h2>${temperature} °C</h2>
            <h3>${city}</h3>
           <!-- <p>${date}</p> -->

            <div class="extraInfo">
                <p>Humidity: ${humidity}%</p>
                <p>Wind Speed: ${windSpeed} km/h</p>
            </div>

            <!-- Hidden Data for JS -->
            <input type="hidden" id="wc" value="${weatherCondition}">
            <input type="hidden" id="timezone" value="${timezone}">
        </div>


        <!-- 🕒 CLOCK CARD -->
        <div class="card clockCard">

            <h3>Local Time</h3>

            <!-- Digital Clock -->
            <div id="digital-clock">--:--:--</div>

            <!-- Analog Clock -->
            <div class="analog-clock">
                <div class="hand hour" id="hour-hand"></div>
                <div class="hand minute" id="minute-hand"></div>
                <div class="hand second" id="second-hand"></div>
            </div>

        </div>

    </div>

</div>

<script src="myScript.js"></script>

</body>
</html>