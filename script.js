const form = document.getElementById("predict-form");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        walk_minutes: parseFloat(document.getElementById("walk_minutes").value),
        play_minutes: parseFloat(document.getElementById("play_minutes").value),
        meal_quality: parseFloat(document.getElementById("meal_quality").value)
    };

    try {
         const response = await fetch(
            "https://YOUR-LOGISTIC-BACKEND.onrender.com/predict",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            }
        );

        const resultData = await response.json();

        result.innerText = resultData.happy === 1
            ? "✅ The dog is HAPPY!"
            : "😢 The dog is NOT happy";

    } catch (error) {
        result.innerText = "❌ Error connecting to backend";
    }
});
