function analyzeContent() {
  let text = document.getElementById("inputText").value;
  let result = document.getElementById("result");

  let score = 100;
  let warning = "";

  // Simple logic (fake AI)
  if (text.includes("rich in 1 day")) {
    score -= 50;
    warning += "⚠️ Unrealistic claim detected<br>";
  }

  if (text.includes("guarantee")) {
    score -= 20;
    warning += "⚠️ Suspicious promise<br>";
  }

  let status = score > 70 ? "✅ Safe" : "⚠️ Risky";

  result.innerHTML = `
    Trust Score: ${score}% <br>
    Status: ${status} <br><br>
    ${warning}
  `;
}