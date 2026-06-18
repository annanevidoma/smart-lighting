// Select the main page elements that JavaScript needs to control.
const roomCards = document.querySelectorAll(".room-card");
const allOffBtn = document.getElementById("allOffBtn");
const nightModeBtn = document.getElementById("nightModeBtn");
const totalPower = document.getElementById("totalPower");
const statusMessage = document.getElementById("statusMessage");

// Updates one room card when its switch or brightness value changes.
function updateRoom(card) {
    const lightSwitch = card.querySelector(".light-switch");
    const brightnessSlider = card.querySelector(".brightness-slider");
    const brightnessValue = card.querySelector(".brightness-value");
    const status = card.querySelector(".status");
    const bulb = card.querySelector(".bulb");

    if (lightSwitch.checked) {
        if (brightnessSlider.value == 0) {
            brightnessSlider.value = 50;
        }

        status.textContent = "ON";
        bulb.textContent = "💡";
        card.classList.add("active");
    } else {
        brightnessSlider.value = 0;
        status.textContent = "OFF";
        bulb.textContent = "○";
        card.classList.remove("active");
    }

    brightnessValue.textContent = brightnessSlider.value + "%";
    updatePowerUsage();
}

// Applies the selected light color by changing the room card CSS class.
function updateColor(card) {
    const colorSelect = card.querySelector(".color-select");

    card.classList.remove("warm", "neutral", "cold");
    card.classList.add(colorSelect.value);
}

// Calculates total brightness and displays estimated power usage.
function updatePowerUsage() {
    let total = 0;
    let activeLights = 0;

    roomCards.forEach(function(card) {
        const lightSwitch = card.querySelector(".light-switch");
        const brightnessSlider = card.querySelector(".brightness-slider");

        if (lightSwitch.checked) {
            total = total + Number(brightnessSlider.value);
            activeLights++;
        }
    });

    const watts = Math.round(total * 0.6);
    totalPower.textContent = "Estimated power usage: " + watts + " W";

    if (activeLights === 0) {
        statusMessage.textContent = "All lights are currently off.";
    } else if (activeLights === 1) {
        statusMessage.textContent = "1 light is currently on.";
    } else {
        statusMessage.textContent = activeLights + " lights are currently on.";
    }
}

// Adds event listeners to each room so every card works independently.
roomCards.forEach(function(card) {
    const lightSwitch = card.querySelector(".light-switch");
    const brightnessSlider = card.querySelector(".brightness-slider");
    const brightnessValue = card.querySelector(".brightness-value");
    const colorSelect = card.querySelector(".color-select");

    lightSwitch.addEventListener("change", function() {
        updateRoom(card);
    });

    brightnessSlider.addEventListener("input", function() {
        brightnessValue.textContent = brightnessSlider.value + "%";

        if (brightnessSlider.value > 0) {
            lightSwitch.checked = true;
        } else {
            lightSwitch.checked = false;
        }

        updateRoom(card);
    });

    colorSelect.addEventListener("change", function() {
        updateColor(card);
    });
});

// Turns every room light off using the shared updateRoom function.
allOffBtn.addEventListener("click", function() {
    roomCards.forEach(function(card) {
        const lightSwitch = card.querySelector(".light-switch");

        lightSwitch.checked = false;
        updateRoom(card);
    });
});

// Sets all rooms to a low warm brightness for night use.
nightModeBtn.addEventListener("click", function() {
    roomCards.forEach(function(card) {
        const lightSwitch = card.querySelector(".light-switch");
        const brightnessSlider = card.querySelector(".brightness-slider");
        const brightnessValue = card.querySelector(".brightness-value");
        const colorSelect = card.querySelector(".color-select");

        lightSwitch.checked = true;
        brightnessSlider.value = 20;
        brightnessValue.textContent = "20%";
        colorSelect.value = "warm";

        updateColor(card);
        updateRoom(card);
    });
});
