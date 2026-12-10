
const password = document.getElementById("password");

const strengthText = document.getElementById("strengthText");
const strengthBar = document.getElementById("strengthBar");
const suggestion = document.getElementById("suggestion");

const togglePassword = document.getElementById("togglePassword");

// Password requirements

const requirements = {
    length: value => value.length >= 8,
    uppercase: value => /[A-Z]/.test(value),
    lowercase: value => /[a-z]/.test(value),
    number: value => /[0-9]/.test(value),
    special: value => /[^A-Za-z0-9]/.test(value)
};

// Show / Hide Password

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});

// Live Password Checking

password.addEventListener("input", function () {

    const value = password.value;

    let score = 0;

    // Reset empty input

    if (value.length === 0) {

        strengthText.textContent = "Not checked";
        strengthBar.style.width = "0%";
        suggestion.textContent =
            "Enter a sample password to see suggestions.";

        Object.keys(requirements).forEach(key => {

            const item = document.getElementById(key);

            item.textContent = "○ " + getLabel(key);
            item.style.color = "#888";

        });

        return;
    }

    // Check each requirement

    for (let key in requirements) {

        const passed = requirements[key](value);

        const item = document.getElementById(key);

        if (passed) {

            score++;

            item.textContent = "✓ " + getLabel(key);
            item.style.color = "green";

        } else {

            item.textContent = "✗ " + getLabel(key);
            item.style.color = "red";

        }

    }

    // Calculate strength

    let percentage = (score / 5) * 100;

    strengthBar.style.width = percentage + "%";

    // Display strength

    if (score <= 2) {

        strengthText.textContent = "Weak";
        strengthBar.style.background = "#ef4444";

    } else if (score <= 4) {

        strengthText.textContent = "Moderate";
        strengthBar.style.background = "#f59e0b";

    } else {

        strengthText.textContent = "Strong";
        strengthBar.style.background = "#22c55e";

    }

    // Security suggestions

    let missing = [];

    for (let key in requirements) {

        if (!requirements[key](value)) {
            missing.push(getLabel(key));
        }

    }

    if (missing.length === 0) {

        suggestion.textContent =
            "All basic requirements are met. Avoid reused passwords and consider using a longer, unique passphrase.";

    } else {

        suggestion.textContent =
            "Improve your password by adding: " + missing.join(", ");

    }

});

// Requirement names

function getLabel(key) {

    const labels = {
        length: "At least 8 characters",
        uppercase: "One uppercase letter",
        lowercase: "One lowercase letter",
        number: "One number",
        special: "One special character"
    };

    return labels[key];

}
