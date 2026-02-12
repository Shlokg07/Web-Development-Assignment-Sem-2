// DOM Selection
const addEventBtn = document.getElementById("addEventBtn");
const eventContainer = document.getElementById("eventContainer");

// 4️⃣ Event Handling – Add Event
addEventBtn.addEventListener("click", function () {

    const titleInput = document.getElementById("eventTitle");
    const dateInput = document.getElementById("eventDate");

    const title = titleInput.value.trim();
    const date = dateInput.value;

    if (title === "" || date === "") {
        alert("Please fill all fields!");
        return;
    }

    // 2️⃣ Create Event Card Dynamically
    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
        <h3>${title}</h3>
        <p>Date: ${date}</p>
        <button class="delete-btn">Delete</button>
    `;

    eventContainer.appendChild(card);

    // Clear form
    titleInput.value = "";
    dateInput.value = "";
});


// 5️⃣ Event Delegation
eventContainer.addEventListener("click", function (e) {

    // Delete Button Click
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }

    // Mark Completed (click anywhere on card)
    if (e.target.classList.contains("event-card") ||
        e.target.parentElement.classList.contains("event-card")) {

        const card = e.target.closest(".event-card");
        card.classList.toggle("completed");
    }
});


// 6️⃣ Text & Style Manipulation Example
// Compare innerText, textContent, innerHTML
console.log("Using innerText:", document.body.innerText);
console.log("Using textContent:", document.body.textContent);
console.log("Using innerHTML:", document.body.innerHTML);
