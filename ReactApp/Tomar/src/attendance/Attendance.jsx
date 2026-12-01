
import { useState } from "react";
import "./AttendanceApp.css";

function AttendanceApp() {

  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Students",
    "Mark Attendance",
    "Attendance Records",
    "Reports"
  ];

  return (
    <div className="app">

      <h1>Student Attendance Management System</h1>

      <h2>{activePage}</h2>

    </div>
  );
}

export default AttendanceApp;
