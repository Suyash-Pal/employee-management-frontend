import { useEffect, useState } from "react";
import { getEmployees, saveAttendance, getAttendanceByDate } from "../services/api";

function Attendance() {
  const [date, setDate] = useState("");
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  const handleStatusChange = (employeeId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [employeeId]: status,
    }));
  };

  const handleSave = async () => {
  if (!date) {
    alert("Please select a date");
    return;
  }

  const records = Object.keys(attendance).map((employeeId) => ({
    employeeId,
    status: attendance[employeeId],
  }));
  console.log({ date, records });

  await saveAttendance({
    date,
    records,
  });

  alert("Attendance saved successfully");
};

const loadAttendance = async (selectedDate) => {
  const data = await getAttendanceByDate(selectedDate);

  const mappedAttendance = {};
  data.records.forEach((rec) => {
    mappedAttendance[rec.employeeId] = rec.status;
  });

  setAttendance(mappedAttendance);
};

  return (
    <div>
      <h2>Attendance</h2>

      <div>
        <label>Select Date:</label><br />
        <input
  type="date"
  value={date}
  onChange={(e) => {
    setDate(e.target.value);
    loadAttendance(e.target.value);
  }}
/>
      </div>

      <br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Employee Code</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.employeeCode}</td>
              <td>
                <select
                  value={attendance[emp._id] || ""}
                  onChange={(e) =>
                    handleStatusChange(emp._id, e.target.value)
                  }
                >
                  <option value="">Select</option>
                  <option value="PRESENT">Present</option>
                  <option value="PAID_LEAVE">Paid Leave</option>
                  <option value="UNPAID_LEAVE">Unpaid Leave</option>
                  <option value="ABSENT">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
<button onClick={handleSave}>Save Attendance</button>
    </div>
  );
}

export default Attendance;
