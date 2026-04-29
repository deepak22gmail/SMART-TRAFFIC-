let chart;

// PROCESS EVENT
function processEvent() {
    const id = document.getElementById("vehicleId").value;
    const speed = parseFloat(document.getElementById("speed").value);
    const zone = document.getElementById("zone").value;
    const emergency = document.getElementById("emergency").checked;

    let output = document.getElementById("output");

    if (!id || !speed || !zone) {
        output.innerText = "Please fill all fields!";
        return;
    }

    if (speed > 80 && !emergency) {
        let fine = 1000;
        if (speed > 120) fine = 5000;
        else if (speed > 100) fine = 2000;

        output.innerHTML = `
            <b>Vehicle:</b> ${id}<br>
            <b>Speed:</b> ${speed}<br>
            <b>Zone:</b> ${zone}<br>
            <b>Fine:</b> ₹${fine}
        `;

        fetch("http://localhost:3500/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, speed, zone, fine })
        });

        loadChart();

    } else {
        output.innerText = "No violation";
    }
}

// LOAD ALL
function loadViolations() {
    fetch("http://localhost:3500/violations")
        .then(res => res.json())
        .then(data => {
            let table = document.querySelector("#table tbody");
            table.innerHTML = "";

            data.forEach(v => {
                table.innerHTML += `
                    <tr>
                        <td>${v.id}</td>
                        <td>${v.vehicle_id}</td>
                        <td>${v.speed}</td>
                        <td>${v.zone}</td>
                        <td>₹${v.fine}</td>
                    </tr>
                `;
            });
        });
}

// SEARCH
function searchVehicle() {
    const id = document.getElementById("searchId").value;

    fetch(`http://localhost:3500/search/${id}`)
        .then(res => res.json())
        .then(data => {
            if (data.length === 0) {
                alert("No record found ❌");
                return;
            }

            let result = data.map(v =>
                `Vehicle: ${v.vehicle_id} | Speed: ${v.speed} | Zone: ${v.zone} | Fine: ₹${v.fine}`
            ).join("\n");

            alert(result);
        });
}

// CHART
function loadChart() {
    fetch("http://localhost:3500/zone-stats")
        .then(res => res.json())
        .then(data => {
            const labels = data.map(d => d.zone);
            const values = data.map(d => d.totalFine);

            if (chart) chart.destroy();

            chart = new Chart(document.getElementById("chart"), {
                type: "bar",
                data: {
                    labels: labels,
                    datasets: [{
                        label: "Total Fine",
                        data: values
                    }]
                }
            });
        });
}

window.onload = loadChart;