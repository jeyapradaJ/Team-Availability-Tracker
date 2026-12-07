
const API_URL = "https://team-availability-tracker-qofp.onrender.com/api/team";

let teamMembers = [];

async function fetchTeamMembers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch team members");
        }

        teamMembers = await response.json();

        updateDashboard();
    } catch (error) {
        console.error("Error:", error);
        document.getElementById("teamContainer").innerHTML =
            "<p>Unable to load team members. Please check the backend server.</p>";
    }
}

function updateDashboard() {
    const total = teamMembers.length;
    const available = teamMembers.filter(m => m.status === "Available").length;
    const busy = teamMembers.filter(m => m.status === "Busy").length;
    const away = teamMembers.filter(m => m.status === "Away").length;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("availableCount").textContent = available;
    document.getElementById("busyCount").textContent = busy;
    document.getElementById("awayCount").textContent = away;

    displayTeamMembers();
}

function displayTeamMembers() {
    const container = document.getElementById("teamContainer");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("statusFilter").value;

    const filtered = teamMembers.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(search) ||
            member.role.toLowerCase().includes(search);

        const matchesStatus = filter === "All" || member.status === filter;

        return matchesSearch && matchesStatus;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "<p>No team members found.</p>";
        return;
    }

    filtered.forEach(member => {
        const card = document.createElement("div");
        card.className = "member-card";

        card.innerHTML = `
            <h3>${member.name}</h3>
            <p>Role: ${member.role}</p>
            <p>Timezone: ${member.timezone}</p>
            <span class="status ${member.status}">
                ${member.status}
            </span>
            <select onchange="updateStatus(${member.id}, this.value)">
                <option value="Available" ${member.status === "Available" ? "selected" : ""}>Available</option>
                <option value="Busy" ${member.status === "Busy" ? "selected" : ""}>Busy</option>
                <option value="Away" ${member.status === "Away" ? "selected" : ""}>Away</option>
            </select>
        `;

        container.appendChild(card);
    });
}

async function updateStatus(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            throw new Error("Status update failed");
        }

        await fetchTeamMembers();
    } catch (error) {
        alert("Unable to update availability. Please try again.");
        console.error(error);
    }
}

document.getElementById("searchInput")
    .addEventListener("input", displayTeamMembers);

document.getElementById("statusFilter")
    .addEventListener("change", displayTeamMembers);

// Automatically refresh dashboard every 10 seconds
fetchTeamMembers();
setInterval(fetchTeamMembers, 10000);
