async function getMembers() {
    try {
        const response = await fetch("data/members.json");
        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }
        const data = await response.json();
        return data.businesses;
    } catch (error) {
        console.error(error);
        return [];
    }
}

function getRandomSpotlight(members, count) {
    // Filter for gold (level 3) and silver (level 2) members
    const qualifiedMembers = members.filter(member => member.membershipLevel >= 2);
    
    // Shuffle the qualified members
    const shuffled = [...qualifiedMembers].sort(() => Math.random() - 0.5);
    
    // Return 2-3 random members
    const randomCount = Math.random() < 0.5 ? 2 : 3;
    return shuffled.slice(0, Math.min(randomCount, shuffled.length));
}

function displaySpotlight(spotlight) {
    const container = document.getElementById("spotlight-cards");
    if (!container) return;
    
    container.innerHTML = "";
    
    spotlight.forEach(member => {
        const membershipLevelName = member.membershipLevel === 3 ? "Gold" : "Silver";
        
        const card = document.createElement("div");
        card.className = "spotlight-card";
        card.innerHTML = `
            <img src="images/${member.image}" alt="${member.name} logo" class="spotlight-logo" loading="lazy">
            <h3>${member.name}</h3>
            <p><strong>Membership:</strong> ${membershipLevelName}</p>
            <p><strong>Category:</strong> ${member.category}</p>
            <p><strong>Phone:</strong> <a href="tel:${member.phone}">${member.phone}</a></p>
            <p><strong>Address:</strong> ${member.address}</p>
            <p><a href="${member.website}" target="_blank" class="website-link">Visit Website</a></p>
        `;
        container.appendChild(card);
    });
}

async function loadSpotlight() {
    const members = await getMembers();
    const spotlight = getRandomSpotlight(members);
    displaySpotlight(spotlight);
}

loadSpotlight();
