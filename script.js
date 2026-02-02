const events = [
    {
        title: "Football Championship",
        date: "2026-02-03",
        description: "Inter-college football tournament.",
        category: "Sports"
    },
    {
        title: "AI Workshop",
        date: "2026-02-05",
        description: "Hands-on AI & ML workshop.",
        category: "Workshop"
    },
    {
        title: "Guest Lecture: Space Science",
        date: "2026-02-06",
        description: "ISRO scientist interaction.",
        category: "Lecture"
    },
    {
        title: "Basketball Tryouts",
        date: "2026-02-07",
        description: "College team selections.",
        category: "Sports"
    },
    {
        title: "Web Development Bootcamp",
        date: "2026-02-08",
        description: "Full-stack training.",
        category: "Workshop"
    },
    {
        title: "Entrepreneurship Talk",
        date: "2026-02-10",
        description: "Startup founders speak.",
        category: "Lecture"
    }
];

const eventsPerPage = 5;
let currentPage = 1;
let filteredEvents = [...events];

const eventList = document.getElementById("eventList");
const pageInfo = document.getElementById("pageInfo");

function renderEvents() {
    eventList.innerHTML = "";

    const start = (currentPage - 1) * eventsPerPage;
    const end = start + eventsPerPage;

    filteredEvents.slice(start, end).forEach(event => {
        eventList.innerHTML += `
            <div class="event-card">
                <h3>${event.title}</h3>
                <p><strong>Date:</strong> ${event.date}</p>
                <p>${event.description}</p>
                <button>View Details</button>
            </div>
        `;
    });

    pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(filteredEvents.length / eventsPerPage)}`;

    document.getElementById("prevBtn").disabled = currentPage === 1;
    document.getElementById("nextBtn").disabled = end >= filteredEvents.length;
}

function applyFilters() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const dateFilter = document.getElementById("dateFilter").value;

    const today = new Date();

    filteredEvents = events.filter(event => {
        const eventDate = new Date(event.date);

        const matchSearch =
            event.title.toLowerCase().includes(search) ||
            event.date.includes(search);

        const matchCategory =
            category === "All" || event.category === category;

        let matchDate = true;
        if (dateFilter === "Today") {
            matchDate = eventDate.toDateString() === today.toDateString();
        } else if (dateFilter === "Week") {
            const weekEnd = new Date();
            weekEnd.setDate(today.getDate() + 7);
            matchDate = eventDate >= today && eventDate <= weekEnd;
        }

        return matchSearch && matchCategory && matchDate;
    });

    currentPage = 1;
    renderEvents();
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("categoryFilter").addEventListener("change", applyFilters);
document.getElementById("dateFilter").addEventListener("change", applyFilters);

document.getElementById("prevBtn").onclick = () => {
    currentPage--;
    renderEvents();
};

document.getElementById("nextBtn").onclick = () => {
    currentPage++;
    renderEvents();
};

renderEvents();
