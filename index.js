function fuelChecker() {
    let fuel = document.getElementById("fuelInput").value;
    let message = document.getElementById("message");
    let fuelBar = document.getElementById("fuelLevelBar");
    
    // Validation
    if (fuel === "" || fuel < 0 || fuel > 1) {
        message.innerHTML = "⚠️ Enter value between 0 and 1";
        message.className = "show refill";
        fuelBar.style.width = "0%";
        return;
    }
    
    // Tumhara logic - agar 0.25 se kam hai
    if (fuel < 0.25) {
        message.innerHTML = "⛽ Please refill the fuel";
        message.className = "show refill";
        fuelBar.className = "low";
    } else {
        message.innerHTML = "✅ Don't need to refill";
        message.className = "show ok";
        fuelBar.className = "high";
    }
    
    // Fuel bar update karo
    fuelBar.style.width = (fuel * 100) + "%";
}

// Enter key support
document.getElementById("fuelInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        fuelChecker();
    }
});