
import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [activePage, setActivePage] = useState("Dashboard");

const [leaves, setLeaves] = useState([]);
async function fetchLeaves() {
  try {
    const response = await fetch("http://localhost:3000/api/leaves");
    const data = await response.json();

    const formattedLeaves = data.map((leave) => ({
      id: leave._id,
      name: leave.name,
      type: leave.leaveType,
      from: leave.fromDate.slice(0, 10),
      to: leave.toDate.slice(0, 10),
      days: leave.days,
      reason: leave.reason,
      status: leave.status,
    }));

    setLeaves(formattedLeaves);
  } catch (error) {
    console.log("Error fetching leaves:", error);
    alert("Unable to connect to backend!");
  }
}

async function updateStatus(id, status) {
  try {
    const response = await fetch(
      `http://localhost:3000/api/leaves/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Status update failed!");
      return;
    }

    await fetchLeaves();
    alert(`Leave ${status} successfully!`);

  } catch (error) {
    console.log(error);
    alert("Unable to connect to backend!");
  }
}

useEffect(() => {
  fetchLeaves();
}, []);

const [form, setForm] = useState({
  name: "",
  type: "Casual Leave",
  from: "",
  to: "",
  reason: "",
});


  const totalLeaves = 170;
  const approvedLeaves = leaves
    .filter((l) => l.status === "Approved")
    .reduce((sum, l) => sum + l.days, 0);
  const usedLeaves = approvedLeaves;

  const remainingLeaves = totalLeaves - usedLeaves;

  const pending = leaves.filter((l) => l.status === "Pending").length;
  const rejected = leaves.filter((l) => l.status === "Rejected").length;

async function applyLeave(e) {
  e.preventDefault();

  const start = new Date(form.from + "T00:00:00");
  const end = new Date(form.to + "T00:00:00");

  if (end < start) {
    alert("To date cannot be before From date!");
    return;
  }

  const days = Math.floor((end - start) / 86400000) + 1;

  if (days > remainingLeaves) {
    alert("Not enough leave balance!");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:3000/api/leaves/apply",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          leaveType: form.type,
          fromDate: form.from,
          toDate: form.to,
          reason: form.reason,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Leave application failed!");
      return;
    }

    await fetchLeaves();

    setForm({
      type: "Casual Leave",
      from: "",
      to: "",
      reason: "",
    });

    alert("Leave request submitted successfully!");
    setActivePage("Leave Requests");

  } catch (error) {
    console.log(error);
    alert("Unable to connect to backend!");
  }
}

  const menu = [
    "Dashboard",
    "Apply Leave",
    "Leave Requests",
    "Leave Balance",
  ];

  return (
    <div className="layout">

      <aside className="sidebar">
        <h2>Leave<span>Flow</span></h2>
        <p className="menu-title">MAIN MENU</p>

        {menu.map((item) => (
          <button
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item === "Dashboard" && "▦"}
            {item === "Apply Leave" && "＋"}
            {item === "Leave Requests" && "▤"}
            {item === "Leave Balance" && "◷"}
            {" "}{item}
          </button>
        ))}

        <div className="profile">
          <div className="avatar">H</div>
          <div>
            <strong>Hardik</strong>
            <small>Employee</small>
          </div>
        </div>
      </aside>

      <main className="main">

        <header className="navbar">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome to Leave Management System</p>
          </div>
          <div className="user">Hardik 👤</div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <h2 className="welcome">Dashboard Overview</h2>
            <p className="subtitle">Manage your leaves in one place.</p>

            <div className="stats">
              <div className="stat-card blue">
                <p>Total Leave Balance</p>
                <h1>{totalLeaves - approvedLeaves}</h1>
                <small>Days remaining</small>
              </div>

              <div className="stat-card orange">
                <p>Pending Requests</p>
                <h1>{pending}</h1>
                <small>Waiting for approval</small>
              </div>

              <div className="stat-card green">
                <p>Approved Leaves</p>
                <h1>{approvedLeaves}</h1>
                <small>Total approved days</small>
              </div>

              <div className="stat-card red">
                <p>Rejected Requests</p>
                <h1>{rejected}</h1>
                <small>Rejected applications</small>
              </div>
            </div>

            <div className="section">
              <h3>Recent Leave Requests</h3>
              <LeaveTable leaves={leaves.slice(-5).reverse()} />
            </div>
          </>
        )}

        {activePage === "Apply Leave" && (
          <div className="section form-section">
            <h3>Apply For Leave</h3>
            <p className="subtitle">Fill the form to submit your leave request.</p>

            <form onSubmit={applyLeave}>
              <label>Employee Name</label>
              <input
                type="text"
                 placeholder="Enter employee name"
                 required
                 value={form.name}
                 onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
              }
            />
              <label>Leave Type</label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
              >
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Personal Leave</option>
                <option>Emergency Leave</option>
              </select>

              <div className="form-row">
                <div>
                  <label>From Date</label>
                  <input
                    type="date"
                    required
                    value={form.from}
                    onChange={(e) =>
                      setForm({ ...form, from: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label>To Date</label>
                  <input
                    type="date"
                    required
                    min={form.from || undefined}
                    value={form.to}
                    onChange={(e) =>
                      setForm({ ...form, to: e.target.value })
                    }
                  />
                </div>
              </div>

              <label>Reason</label>
              <textarea
                required
                placeholder="Enter your reason..."
                value={form.reason}
                onChange={(e) =>
                  setForm({ ...form, reason: e.target.value })
                }
              />

              <button className="submit-btn" type="submit">
                Submit Leave Request
              </button>
            </form>
          </div>
        )}

        {activePage === "Leave Requests" && (
          <div className="section">
            <h3>All Leave Requests</h3>
            <LeaveTable
              leaves={[...leaves].reverse()}
              onUpdate={updateStatus}
              showActions
            />
          </div>
        )}

        {activePage === "Leave Balance" && (
          <div className="section balance-section">
            <h3>My Leave Balance</h3>

            <div className="balance-number">
              <h1>{totalLeaves - approvedLeaves}</h1>
              <p>Available Leave Days</p>
            </div>

            <div className="balance-row">
              <span>Total Allocated Leaves</span>
              <strong>{totalLeaves} Days</strong>
            </div>

            <div className="balance-row">
              <span>Approved Leaves</span>
              <strong>{approvedLeaves} Days</strong>
            </div>

            <div className="balance-row">
              <span>Remaining Leaves</span>
              <strong>{totalLeaves - approvedLeaves} Days</strong>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

function LeaveTable({ leaves, onUpdate, showActions }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Days</th>
            <th>Status</th>
            {showActions && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {leaves.length === 0 ? (
            <tr>
              <td colSpan={showActions ? 7 : 6}>No leave requests found.</td>
            </tr>
          ) : (
            leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.name}</td>
                <td>{leave.type}</td>
                <td>{leave.from}</td>
                <td>{leave.to}</td>
                <td>{leave.days}</td>
                <td>
                  <span className={`status ${leave.status.toLowerCase()}`}>
                    {leave.status}
                  </span>
                </td>

                {showActions && (
                  <td>
                    {leave.status === "Pending" ? (
                      <>
                        <button
                          className="approve"
                          onClick={() => onUpdate(leave.id, "Approved")}
                        >
                          Approve
                        </button>

                        <button
                          className="reject"
                          onClick={() => onUpdate(leave.id, "Rejected")}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      "-"
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
