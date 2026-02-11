function loadModule(module) {
    const content = document.getElementById("content");

    content.style.opacity = 0;

    setTimeout(() => {

        if (module === "home") {
            content.innerHTML = `
                <h2>Welcome to CyberMind</h2>
                <p>Select a module above to begin your cybersecurity training.</p>
            `;
        }

        if (module === "password") {
            content.innerHTML = `
                <h2>Password Strength Analyzer</h2>
                <input type="password" id="passwordInput" placeholder="Enter your password" />
                <div class="strength-container">
                    <div id="strengthBar"></div>
                </div>
                <p id="strengthText"></p>
            `;
            initPasswordModule();
        }

        if (module === "phishing") {
            content.innerHTML = `
                <h2>Phishing Email Detector</h2>
                <div id="emailCard" class="email-card"></div>
                <div id="phishingOptions"></div>
                <p id="phishingFeedback"></p>
                <button id="nextEmailBtn" class="hidden">Next Email</button>
                <p id="phishingScore"></p>
            `;
            initPhishingModule();
        }

        if (module === "terminal") {
            content.innerHTML = `
                <h2>Cyber Terminal</h2>
                <div id="terminal" class="terminal"></div>
                <div class="terminal-input">
                    <span>>></span>
                    <input type="text" id="terminalInput" autocomplete="off" />
                </div>
            `;
            initTerminal();
        }

        if (module === "social") {
            content.innerHTML = `
                <h2>Social Engineering Simulator</h2>
                <p id="seScore">Score: 100</p>
                <div id="seCard" class="email-card"></div>
                <div id="seOptions"></div>
                <p id="seFeedback"></p>
                <button id="seNextBtn" class="hidden">Next Scenario</button>
            `;
            initSocialEngineering();
        }

        content.style.opacity = 1;

    }, 200);
}


  

function initSocialEngineering() {

    const scenarios = [
        {
            question: "You receive a call from IT asking for your OTP to fix your account.",
            options: [
                { text: "Share OTP", score: -20, feedback: "Never share OTP. This is vishing." },
                { text: "Verify through official channel", score: 10, feedback: "Correct security behavior." },
                { text: "Ignore the call", score: 5, feedback: "Better than sharing, but verification is best." }
            ]
        },
        {
            question: "A well-dressed person asks you to hold the secure office door open.",
            options: [
                { text: "Let them in", score: -20, feedback: "This is tailgating." },
                { text: "Ask for ID", score: 10, feedback: "Correct action." },
                { text: "Walk away", score: -5, feedback: "You should verify properly." }
            ]
        },
        {
            question: "You find a USB drive labeled 'Confidential Salary Data'.",
            options: [
                { text: "Plug it in", score: -20, feedback: "USB drop attack risk." },
                { text: "Give it to IT", score: 10, feedback: "Correct handling." },
                { text: "Take it home", score: -10, feedback: "Still unsafe behavior." }
            ]
        }
    ];

    let current = 0;
    let score = 100;

    const card = document.getElementById("seCard");
    const optionsDiv = document.getElementById("seOptions");
    const feedback = document.getElementById("seFeedback");
    const nextBtn = document.getElementById("seNextBtn");
    const scoreDisplay = document.getElementById("seScore");

    function loadScenario() {
        const scenario = scenarios[current];

        card.innerHTML = `<p>${scenario.question}</p>`;
        optionsDiv.innerHTML = "";
        feedback.textContent = "";
        nextBtn.classList.add("hidden");

        scenario.options.forEach(option => {
            const btn = document.createElement("button");
            btn.textContent = option.text;
            btn.onclick = () => selectOption(option);
            optionsDiv.appendChild(btn);
        });
    }

    function selectOption(option) {
        score += option.score;
        scoreDisplay.textContent = "Score: " + score;
        feedback.textContent = option.feedback;

        Array.from(optionsDiv.children).forEach(btn => {
            btn.disabled = true;
        });

        nextBtn.classList.remove("hidden");
    }

    nextBtn.onclick = function () {
        current++;
        if (current < scenarios.length) {
            loadScenario();
        } else {
            showResult();
        }
    };

    function showResult() {
        card.innerHTML = "<h3>Simulation Complete</h3>";
        optionsDiv.innerHTML = "";
        feedback.textContent = "";
        nextBtn.classList.add("hidden");

        let message;

        if (score >= 80) {
            message = "Security Champion 🛡️";
        } else if (score >= 50) {
            message = "Needs Improvement ⚠️";
        } else {
            message = "High Risk Employee 🚨";
        }

        card.innerHTML += `<p>Final Score: ${score}</p><h3>${message}</h3>`;
    }

    loadScenario();
}


   


  
function initPhishingModule() {

    const emails = [
        {
            from: "payroll-update@secure-company.com",
            subject: "Urgent: Verify Payroll Access",
            body: "Your payroll access will be suspended. Click here to verify immediately.",
            isPhishing: true,
            explanation: "Urgency + link verification request = phishing red flag."
        },
        {
            from: "hr@company.com",
            subject: "Holiday Schedule Update",
            body: "Please check the attached document for updated holiday schedule.",
            isPhishing: false,
            explanation: "Legitimate internal communication."
        },
        {
            from: "security-alert@micr0soft-support.com",
            subject: "Suspicious Login Attempt",
            body: "We detected unusual login activity. Confirm your password now.",
            isPhishing: true,
            explanation: "Misspelled domain + password request = phishing attempt."
        }
    ];

    let currentEmail = 0;
    let score = 0;

    const emailCard = document.getElementById("emailCard");
    const optionsDiv = document.getElementById("phishingOptions");
    const feedback = document.getElementById("phishingFeedback");
    const nextBtn = document.getElementById("nextEmailBtn");
    const scoreDisplay = document.getElementById("phishingScore");

    function loadEmail() {
        const email = emails[currentEmail];

        emailCard.innerHTML = `
            <p><strong>From:</strong> ${email.from}</p>
            <p><strong>Subject:</strong> ${email.subject}</p>
            <hr>
            <p>${email.body}</p>
        `;

        optionsDiv.innerHTML = `
            <button onclick="selectEmail(true)">Phishing</button>
            <button onclick="selectEmail(false)">Safe</button>
        `;

        feedback.textContent = "";
        nextBtn.classList.add("hidden");
    }

    window.selectEmail = function(userChoice) {
        const email = emails[currentEmail];

        if (userChoice === email.isPhishing) {
            score++;
            feedback.textContent = "Correct. " + email.explanation;
        } else {
            feedback.textContent = "Incorrect. " + email.explanation;
        }

        optionsDiv.innerHTML = "";
        nextBtn.classList.remove("hidden");
        scoreDisplay.textContent = "Score: " + score + " / " + emails.length;
    };

    nextBtn.onclick = function() {
        currentEmail++;
        if (currentEmail < emails.length) {
            loadEmail();
        } else {
            emailCard.innerHTML = "<h3>Module Complete</h3>";
            optionsDiv.innerHTML = "";
            feedback.textContent = "";
            nextBtn.classList.add("hidden");
        }
    };

    loadEmail();
}





// Load home by default
loadModule("home");
function initPasswordModule() {
    const input = document.getElementById("passwordInput");
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");

    input.addEventListener("input", function () {
        const password = input.value;
        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const strengthLevels = ["Very Weak", "Weak", "Moderate", "Strong", "Very Strong"];
        const width = (score / 5) * 100;

        strengthBar.style.width = width + "%";

        if (score === 0) {
            strengthBar.style.backgroundColor = "transparent";
            strengthText.textContent = "";
        } else {
            strengthBar.style.backgroundColor = score <= 2 ? "red" :
                                                score === 3 ? "orange" :
                                                score === 4 ? "yellowgreen" :
                                                "green";

            strengthText.textContent = strengthLevels[score - 1];
        }
    });
}


function initTerminal() {
    const terminal = document.getElementById("terminal");
    const input = document.getElementById("terminalInput");

    if (!terminal || !input) return;

    function printLine(text) {
        const line = document.createElement("div");
        line.textContent = text;
        terminal.appendChild(line);
        terminal.scrollTop = terminal.scrollHeight;
    }

    function bootSequence() {
        printLine("CyberMind Terminal v1.0");
        printLine("Initializing security modules...");
        printLine("System ready.");
        printLine("Type 'help' to view commands.");
        printLine("");
    }

    function processCommand(command) {
        switch (command) {

            case "help":
                printLine("Available Commands:");
                printLine("scan      - Scan system for vulnerabilities");
                printLine("analyze   - Analyze network traffic");
                printLine("trace     - Trace suspicious IP");
                printLine("status    - Show security status");
                printLine("clear     - Clear terminal");
                break;

            case "scan":
                printLine("Scanning system...");
                printLine("✔ Firewall Active");
                printLine("✔ Antivirus Updated");
                printLine("⚠ 3 Vulnerabilities Found");
                break;

            case "analyze":
                printLine("Analyzing network packets...");
                printLine("Suspicious outbound connection detected.");
                break;

            case "trace":
                printLine("Tracing IP address...");
                printLine("IP: 192.168.45.23");
                printLine("Location: Proxy Server (Unknown)");
                break;

            case "status":
                printLine("System Status: SECURE");
                printLine("Threat Level: LOW");
                break;

            case "clear":
                terminal.innerHTML = "";
                break;

            case "":
                break;

            default:
                printLine("Unknown command. Type 'help'.");
        }

        printLine("");
    }

    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            const command = input.value.trim().toLowerCase();
            printLine(">> " + command);
            processCommand(command);
            input.value = "";
        }
    });

    bootSequence();
}
