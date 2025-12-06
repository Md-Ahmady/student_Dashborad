// Set current date
document.getElementById("date1").innerText = new Date().toLocaleDateString();
document.getElementById("date2").innerText = new Date().toLocaleDateString();
document.getElementById("date3").innerText = new Date().toLocaleDateString();

let attendanceData = { Present: 0, Absent: 0 };

function updateAttendance(selectElement) {
  const value = selectElement.value;
  if (value === "Present") attendanceData.Present++;
  else if (value === "Absent") attendanceData.Absent++;
}

function calculateAttendance() {
  const total = attendanceData.Present + attendanceData.Absent;
  if (total === 0) {
    document.getElementById("result").innerText = "No attendance marked yet.";
    return;
  }
  const percentage = ((attendanceData.Present / total) * 100).toFixed(2);
  document.getElementById("result").innerText = `Attendance: ${percentage}%`;

  drawChart();
}

function drawChart() {
  const ctx = document.getElementById("attendanceChart").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Present", "Absent"],
      datasets: [{
        data: [attendanceData.Present, attendanceData.Absent],
        backgroundColor: ["#1abc9c", "#e74c3c"]
      }]
    }
  });
}
