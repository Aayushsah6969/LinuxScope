async function updateDashboard() {
    try {
        const response = await fetch("/api/system/");

        if (!response.ok) {
            throw new Error("Unable to retrieve system metrics");
        }

        const data = await response.json();

        document.getElementById("cpu").textContent =
            `${data.cpu.usage_percent.toFixed(1)}%`;

        document.getElementById("memory").textContent =
            `${data.memory.usage_percent.toFixed(1)}%`;

        document.getElementById("disk").textContent =
            `${data.disk.usage_percent.toFixed(1)}%`;

        document.getElementById("cores").textContent =
            data.cpu.logical_cores;

        document.getElementById("uptime").textContent =
            formatUptime(data.uptime_seconds);

    } catch (error) {
        console.error("Dashboard update failed:", error);
    }
}

function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return `${days}d ${hours}h ${minutes}m`;
}

updateDashboard();

setInterval(updateDashboard, 3000);