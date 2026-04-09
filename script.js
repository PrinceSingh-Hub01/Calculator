const display = document.getElementById("answer");
const buttonsContainer = document.getElementById("buttons");
let currentInput = "";

// 1. Common Logic Function (Click aur Keyboard dono ke liye)
const handleInput = (key) => {
    // 'key' variable mein wo value aayegi jo button ya keyboard se mili hai
    switch (key) {
        case "clear":
        case "Escape": // Keyboard par Esc se clear
            currentInput = "";
            break;

        case "back":
        case "Backspace": // Keyboard par backspace
            currentInput = currentInput.slice(0, -1);
            break;

        case "equal":
        case "Enter": // Keyboard par Enter se calculation
        case "=":
            if (currentInput) {
                try {
                    // Sanitize symbols before calculation
                    const sanitized = currentInput.replace(/x/g, "*").replace(/÷/g, "/");
                    currentInput = eval(sanitized).toString();
                } catch {
                    currentInput = "Error";
                }
            }
            break;

        case "rotate":
            document.body.classList.toggle("landscape");
            return; // Layout change ke baad display update ki zaroorat nahi

        default:
            // Sirf valid characters allow karein (Numbers aur Operators)
            const validKeys = "0123456789+-*/.%";
            if (validKeys.includes(key)) {
                let val = key;
                // Display compatibility
                if (val === "*") val = "x";
                if (val === "/") val = "÷";
                currentInput += val;
            }
    }
    updateDisplay();
};

const updateDisplay = () => {
    display.innerText = currentInput || "0";
};

// 2. Mouse Click Listener
buttonsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    
    // Agar button ke paas ID hai toh wo bhejo, nahi toh text (jaise numbers)
    const action = btn.id || btn.innerText;
    handleInput(action);
});

// 3. Keyboard Key Listener (Pro Feature)
window.addEventListener("keydown", (e) => {
    // Agar hum keyboard se type kar rahe hain, toh default browser behavior roko (jaise search)
    if ((e.key >= "0" && e.key <= "9") || "+-*/.=%".includes(e.key) || e.key === "Enter" || e.key === "Backspace" || e.key === "Escape") {
        e.preventDefault(); 
        handleInput(e.key);
    }
});
