document.addEventListener("DOMContentLoaded", function () {

    const weatherIcon = document.getElementById("weather-icon");
    const wcElement = document.getElementById("wc");
    const video = document.getElementById("bg-video");
    const digitalClock = document.getElementById("digital-clock");
    const timezoneElement = document.getElementById("timezone");

    const hourHand = document.getElementById("hour-hand");
    const minuteHand = document.getElementById("minute-hand");
    const secondHand = document.getElementById("second-hand");

    /* 
       WEATHER + BACKGROUND VIDEO
   */

    if (wcElement && video) {

        let val = wcElement.value;

        if (!val) {
            video.src = "videos/default.mp4";
            video.load();
        } else {

            val = val.toLowerCase();

            if (val.includes("snow")) {
                weatherIcon.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-P3iT_uQK95qFY4h7QGdEtbRc1aVQo9BZy0ZWyPBvCNrP-4wnRStw0xYj9e4xa4ZlYISeNZqVJ33UP4YukR4jBennDD_obIN4QxYNZHdzG_z6_MNL2U08wMXwdFhtfvitW5LGiHgrwMJFC8QJFqbSO3woGSBqOdagGxaEQ20_S31Gc-GYL4vYzPzaPw/s320/snow.png";
                video.src = "videos/snow.mp4";
            }

            else if (val.includes("rain")) {
                weatherIcon.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDW_NdwvxV796rkFf43qmUDiTQePn5dg7PDfn1SijfpjtB0AWJMBcifU6LWyW7iOtjZhfqIJnKEGQ1PwbbXS7NoKMSAmvy7i2ljWXMYLue3EBIBBR2qTFbs6QCe5eoFr2CU9WzCVJ8u0J3z3eAo3Ajv1LXamZASFtbj9sA_gD-Kp3hfgAk17Xh17RoLQ/s320/rainy.png";
                video.src = "videos/rain.mp4";
            }

            else if (val.includes("cloud")) {
                weatherIcon.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwFTkt5z_dxU6w1UnS1PxiZV3HDiPGsAW5Lrsp09MnlCmkQre9GzO8MnGytaaY1eZoqBN6SMJ4U578_uDtiuXswovr1T3o-Kt5KK0mlN_zC0RDodJFaKHQ3Uk-HIZ3vuMvAKNJi8DDFwWA7F6BOxz78Oh-UePwJTuc3PG0ZIZypPE1xlMPl5z46joaEw/s320/Clouds.png";
                video.src = "videos/clouds.mp4";
            }

            else if (val.includes("clear")) {
                weatherIcon.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7pmzNCftryAfpa1YBSzVeYtjgxDQnw09Ug0HVV47J8GEtHPYTH9hJgZ2M1k0YgE0pcZ1qekr4C14zyPCiVuQAfXLClK8Ww3hYB6v77yElP7Lo5BnUKo4n-w6yB17FAbw51WST6YKS0GMwyA4fYNxOZxEyNL6HhUfFRgVhOW0GyRdBRriMHFQ-qfh4cA/s320/sun.png";
                video.src = "videos/clear.mp4";
            }

            else if (val.includes("mist") || val.includes("haze")) {
                weatherIcon.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVpL23l0t1U_ibWi01TFcHMF6J_t-9Ada5PavGlwG4M_mKIcx0pV1md9SN9ip1d84NaVowml5Do16XO3nsuttnM2-Ov05d-wCjEYjdzaOYfKvijw8k6Hfj9pOiPyEZTp2W20EPbTeONTgJE2Rdxs4KZUfg6f2PmbMF1094NcqJ7DwSFUQwYiRmVCNvuA/s320/mist.png";
                video.src = "videos/haze.mp4";
            }

            else {
                video.src = "videos/default.mp4";
            }

            video.loop = true;
            video.load();
        }
    }

    /* 
       DIGITAL + ANALOG CLOCK
    */

    if (timezoneElement) {

        const timezoneOffset = parseInt(timezoneElement.value); // seconds

        function updateClock() {

            const nowUTC = new Date(new Date().getTime() + (new Date().getTimezoneOffset() * 60000));

            const cityTime = new Date(nowUTC.getTime() + (timezoneOffset * 1000));

            const hours = cityTime.getHours();
            const minutes = cityTime.getMinutes();
            const seconds = cityTime.getSeconds();

            // DIGITAL CLOCK
            if (digitalClock) {
                digitalClock.textContent =
                    String(hours).padStart(2, '0') + ":" +
                    String(minutes).padStart(2, '0') + ":" +
                    String(seconds).padStart(2, '0');
            }

            // ANALOG CLOCK
            const hourDeg = (hours % 12) * 30 + minutes * 0.5;
            const minuteDeg = minutes * 6;
            const secondDeg = seconds * 6;

            if (hourHand) hourHand.style.transform = `rotate(${hourDeg}deg)`;
            if (minuteHand) minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
            if (secondHand) secondHand.style.transform = `rotate(${secondDeg}deg)`;
        }

        updateClock();
        setInterval(updateClock, 1000);
    }

});