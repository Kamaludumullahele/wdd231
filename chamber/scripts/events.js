const eventContainer = document.querySelector("#event-cards");

async function getEvents(params) {
    try {
        const response = await fetch("data/events.json");
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        const events = await response.json();
        displayEvents(events);
    } catch (error) {
        console.error(error);
    }
}
function displayEvents(data) {
    if (!data || !data.events) {
        console.error("No events data found!");
        return;
    }
    data.events.slice(0, 3).forEach(event => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        card.innerHTML = `
        <h3>${event.name}</h3>
        <p>📅 ${event.date}</p>
        <p>📍 ${event.location}</p>
        <p>${event.description}</p>
        `;
        eventContainer.appendChild(card);
    });
}
getEvents();