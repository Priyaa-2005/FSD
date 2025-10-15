import React from "react";

const TimeTable = () => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const periods = ["9:00 - 10:00", "10:00 - 11:00", "11:15 - 12:15", "12:15 - 1:15", "2:00 - 3:00"];

  const timetable = {
    Monday: ["Math", "Science", "English", "History", "Computer"],
    Tuesday: ["English", "Math", "Physics", "Chemistry", "Sports"],
    Wednesday: ["Biology", "Geography", "Math", "Computer", "Art"],
    Thursday: ["Chemistry", "Physics", "English", "History", "Library"],
    Friday: ["Math", "Science", "Computer", "Sports", "Music"],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>📅 Weekly Time Table</h1>
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ width: "100%", textAlign: "center", borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f0f0f0" }}>
          <tr>
            <th>Day</th>
            {periods.map((period, index) => (
              <th key={index}>{period}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <td style={{ fontWeight: "bold" }}>{day}</td>
              {timetable[day].map((subject, idx) => (
                <td key={idx}>{subject}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimeTable;