/* =========================================
   VALENTINE WEBSITE
========================================= */


/* =========================================
   SETTINGS
========================================= */

const RECEIVING_EMAIL =
    "bishtdeepak000735@gmail.com";

const FORM_SUBMIT_URL =
    `https://formsubmit.co/ajax/${RECEIVING_EMAIL}`;


/* =========================================
   CURRENT SCREEN
========================================= */

let currentScreen = 1;


/* =========================================
   SCREEN NAVIGATION
========================================= */

function goToScreen(screenNumber) {

    const current =
        document.getElementById(
            `screen${currentScreen}`
        );

    const next =
        document.getElementById(
            `screen${screenNumber}`
        );


    if (!next) return;


    current.classList.remove("active");

    next.classList.add("active");


    currentScreen =
        screenNumber;


    updateProgress();


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   PROGRESS BAR
========================================= */

function updateProgress() {

    const progress =
        document.getElementById(
            "progress"
        );

    const stepText =
        document.getElementById(
            "stepText"
        );


    let percentage;


    if (currentScreen === 1) {

        percentage = 33.33;

        stepText.textContent =
            "1 of 3";

    }

    else if (currentScreen === 2) {

        percentage = 66.66;

        stepText.textContent =
            "2 of 3";

    }

    else {

        percentage = 100;

        stepText.textContent =
            "3 of 3";
    }


    progress.style.width =
        percentage + "%";
}


/* =========================================
   DATE INPUT
========================================= */

const dateInput =
    document.getElementById(
        "dateInput"
    );


if (dateInput) {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    dateInput.min =
        `${year}-${month}-${day}`;
}


/* =========================================
   SAVE DATE & TIME
========================================= */

function saveDate() {

    const date =
        document.getElementById(
            "dateInput"
        ).value;


    const time =
        document.getElementById(
            "timeInput"
        ).value;


    const error =
        document.getElementById(
            "dateError"
        );


    if (!date) {

        error.textContent =
            "Please choose a date ❤️";

        return;
    }


    if (!time) {

        error.textContent =
            "And don't forget the time ⏰";

        return;
    }


    error.textContent = "";


    localStorage.setItem(
        "valentineDate",
        date
    );


    localStorage.setItem(
        "valentineTime",
        time
    );


    goToScreen(3);
}


/* =========================================
   CHARACTER COUNTER
========================================= */

const surpriseInput =
    document.getElementById(
        "surpriseInput"
    );


const characterCount =
    document.getElementById(
        "characterCount"
    );


if (surpriseInput) {

    surpriseInput.addEventListener(
        "input",
        function () {

            characterCount.textContent =
                `${this.value.length} / 300`;

        }
    );
}


/* =========================================
   SEND RESPONSE TO GMAIL
========================================= */

async function finishDate() {

    const surprise =
        document.getElementById(
            "surpriseInput"
        ).value.trim();


    const error =
        document.getElementById(
            "surpriseError"
        );


    const sendButton =
        document.getElementById(
            "sendButton"
        );


    const date =
        localStorage.getItem(
            "valentineDate"
        );


    const time =
        localStorage.getItem(
            "valentineTime"
        );


    /* Validate */

    if (!surprise) {

        error.textContent =
            "Tell me your idea first... 🥺❤️";

        return;
    }


    if (!date || !time) {

        error.textContent =
            "Something went wrong with the date. Please go back and choose it again.";

        return;
    }


    error.textContent = "";


    /* Disable button */

    sendButton.disabled = true;

    sendButton.style.opacity = "0.7";

    sendButton.style.cursor =
        "wait";


    sendButton.innerHTML =
        "Sending... 💌";


    /* Create form data */

    const formData =
        new FormData();


    formData.append(
        "Date",
        formatDate(date)
    );


    formData.append(
        "Time",
        formatTime(time)
    );


    formData.append(
        "Surprise",
        surprise
    );


    formData.append(
        "_subject",
        "💕 New Valentine Date Response!"
    );


    formData.append(
        "_template",
        "table"
    );


    /* Spam protection */

    formData.append(
        "_honey",
        ""
    );


    try {

        const response =
            await fetch(
                FORM_SUBMIT_URL,
                {
                    method: "POST",

                    headers: {
                        "Accept":
                            "application/json"
                    },

                    body: formData
                }
            );


        const result =
            await response.json();


        if (
            response.ok &&
            result.success !== false
        ) {

            /* Save locally too */

            localStorage.setItem(
                "valentineSurprise",
                surprise
            );


            showFinalDetails();


            goToScreen(4);


            celebrationExplosion();

        }

        else {

            throw new Error(
                "Submission failed"
            );
        }

    }

    catch (error) {

        console.error(
            "Email submission error:",
            error
        );


        errorMessage(
            "Oops! I couldn't send the response. Please check your internet connection and try again. ❤️"
        );


        sendButton.disabled =
            false;


        sendButton.style.opacity =
            "1";


        sendButton.style.cursor =
            "pointer";


        sendButton.innerHTML =
            "Send My Answer 💌";
    }
}


/* =========================================
   ERROR MESSAGE
========================================= */

function errorMessage(message) {

    const error =
        document.getElementById(
            "surpriseError"
        );


    error.textContent =
        message;
}


/* =========================================
   FORMAT DATE
========================================= */

function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}


/* =========================================
   FORMAT TIME
========================================= */

function formatTime(timeString) {

    const [
        hours,
        minutes
    ] =
        timeString.split(":");


    const date =
        new Date();


    date.setHours(
        Number(hours),
        Number(minutes)
    );


    return date.toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit"
        }
    );
}


/* =========================================
   FINAL DETAILS
========================================= */

function showFinalDetails() {

    const savedDate =
        localStorage.getItem(
            "valentineDate"
        );


    const savedTime =
        localStorage.getItem(
            "valentineTime"
        );


    const finalDate =
        document.getElementById(
            "finalDate"
        );


    const finalTime =
        document.getElementById(
            "finalTime"
        );


    if (savedDate) {

        finalDate.textContent =
            formatDate(savedDate);
    }


    if (savedTime) {

        finalTime.textContent =
            formatTime(savedTime);
    }
}


/* =========================================
   FLOATING HEARTS
========================================= */

const heartsContainer =
    document.getElementById(
        "hearts-container"
    );


const heartSymbols = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💘",
    "💓"
];


function createHeart() {

    if (!heartsContainer)
        return;


    const heart =
        document.createElement(
            "div"
        );


    heart.classList.add(
        "floating-heart"
    );


    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        (
            12 +
            Math.random() * 18
        ) + "px";


    const duration =
        6 +
        Math.random() * 7;


    heart.style.animationDuration =
        duration + "s";


    heartsContainer.appendChild(
        heart
    );


    setTimeout(
        () => heart.remove(),
        duration * 1000
    );
}


/* Continuous hearts */

setInterval(
    createHeart,
    800
);


/* Initial hearts */

for (
    let i = 0;
    i < 8;
    i++
) {

    setTimeout(
        createHeart,
        i * 300
    );
}


/* =========================================
   CELEBRATION
========================================= */

function celebrationExplosion() {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(
            createHeart,
            i * 80
        );
    }
}


/* =========================================
   RESTART
========================================= */

function restart() {

    localStorage.removeItem(
        "valentineDate"
    );


    localStorage.removeItem(
        "valentineTime"
    );


    localStorage.removeItem(
        "valentineSurprise"
    );


    document.getElementById(
        "dateInput"
    ).value = "";


    document.getElementById(
        "timeInput"
    ).value = "";


    document.getElementById(
        "surpriseInput"
    ).value = "";


    document.getElementById(
        "characterCount"
    ).textContent =
        "0 / 300";


    document.getElementById(
        "surpriseError"
    ).textContent = "";


    const sendButton =
        document.getElementById(
            "sendButton"
        );


    sendButton.disabled =
        false;


    sendButton.style.opacity =
        "1";


    sendButton.style.cursor =
        "pointer";


    sendButton.innerHTML =
        "Send My Answer 💌";


    goToScreen(1);
}