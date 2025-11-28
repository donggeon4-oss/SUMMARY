async function generate(mode) {
  const userInput = document.getElementById("input").value;

  const response = await fetch("/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userInput, mode })
  });

  const data = await response.json();
  document.getElementById("output").innerText = data.result;
}
