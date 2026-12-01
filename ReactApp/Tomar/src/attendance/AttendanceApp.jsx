
import { useState } from "react";
import Students from "./Students"

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import StatCard from "./StatCard";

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

      <Sidebar
        menuItems={menuItems}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main">

        <Navbar title={activePage} />

        <section className="content">

          {activePage === "Dashboard" && (
            <>
              <h1>Welcome to Student Attendance System</h1>
              <p>Manage students and daily attendance.</p>

              <div className="cards">
                <StatCard title="Total Students" count={170} />
                <StatCard title="Present Today" count={110} />
                <StatCard title="Absent Today" count={60} />
              </div>
            </>
          )}
          {activePage === "Students" && (
            <Students />
          )}


          {activePage === "Mark Attendance" && (
            <>
              <h1>Mark Attendance</h1>
              <p>Mark daily student attendance here.</p>
            </>
          )}

          {activePage === "Attendance Records" && (
            <>
              <h1>Attendance Records</h1>
              <p>View previous attendance records here.</p>
            </>
          )}

          {activePage === "Reports" && (
            <>
              <h1>Attendance Reports</h1>
              <p>View attendance reports here.</p>
            </>
          )}

        </section>

      </main>

    </div>
  );
}

export default AttendanceApp;
