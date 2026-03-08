console.log("Extension script started");

let pageText = document.body.innerText;

fetch("http://127.0.0.1:8000/classify", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Access-Control-Request-Private-Network": "true"
    },
    body: JSON.stringify({
        text: pageText.substring(0, 1000)
    })
})
.then(response => response.json())
.then(data => {
    console.log("Prediction:", data.prediction);

    if (data.prediction === "unproductive") {
        alert("Unproductive site detected. Closing in 4 minutes.");

        setTimeout(() => {
            window.close();
        }, 240000);
    }
})
.catch(error => console.error("Fetch error:", error));