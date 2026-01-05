import { useEffect, useState } from "react";
import { getEmployees } from "../services/api";
import { getAttendanceSummary } from "../services/api";

function Salary() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [summary, setSummary] = useState(null);
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [calculatedSalary, setCalculatedSalary] = useState(null);

  const selectedEmployeeData = employees.find(
  (emp) => emp._id === selectedEmployee
  );
  useEffect(() => {
  if (selectedEmployee && month) {
    getAttendanceSummary(selectedEmployee, month)
      .then((data) => setAttendanceSummary(data))
      .catch(() => setAttendanceSummary(null));
  }
}, [selectedEmployee, month]);
  useEffect(() => {
  if (
    attendanceSummary &&
    selectedEmployeeData &&
    selectedEmployeeData.fixedMonthlySalary
  ) {
    const totalDays =30;

    if (totalDays === 0) {
      setCalculatedSalary(0);
      return;
    }

    const perDaySalary =
      selectedEmployeeData.fixedMonthlySalary / totalDays;

    const finalSalary =
      perDaySalary *
      (attendanceSummary.presentDays + attendanceSummary.paidLeaves);

    setCalculatedSalary(Math.round(finalSalary));
  }
}, [attendanceSummary, selectedEmployeeData]);

  const handleCalculateSalary = () => {
  setSummary({
    employeeId: selectedEmployee,
    month,
    year
  });
};
  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  return (
    <div>
      <h2>Salary Calculation</h2>

      <label>Employee:</label>
      <select
  value={selectedEmployee}
  onChange={(e) => setSelectedEmployee(e.target.value)}
>
  <option value="">Select Employee</option>
  {employees.map((emp) => (
    <option key={emp._id} value={emp._id}>
      {emp.name}
    </option>
  ))}
</select>
<br />
{selectedEmployeeData && (
  <div style={{ marginTop: "10px" }}>
    <strong>Fixed Monthly Salary:</strong>{" "}
    ₹{selectedEmployeeData.fixedMonthlySalary}
  </div>
)}
<br />
<div style={{ marginTop: "15px" }}>
  <label>Select Month:</label>
  <br />
  <input
    type="month"
    value={month}
    onChange={(e) => setMonth(e.target.value)}
  />
</div>
<br />

<label>Year: </label>
<select value={year} onChange={(e) => setYear(e.target.value)}>
  <option value="">Select Year</option>
  <option value="2024">2024</option>
  <option value="2025">2025</option>
  <option value="2026">2026</option>
  <option value="2027">2027</option>
  <option value="2028">2028</option>
  <option value="2029">2029</option>
  <option value="2030">2030</option>
</select>
<br />

<button
  onClick={handleCalculateSalary}
  disabled={!selectedEmployee || !month || !year}
>
  Calculate Salary
</button>
{summary && (
  <div style={{ marginTop: "20px" }}>
    <h3>Salary Summary</h3>
    <p>Employee ID: {summary.employeeId}</p>
    <p>Month: {summary.month}</p>
    <p>Year: {summary.year}</p>
  </div>
)}
<br />
{attendanceSummary && (
  <div style={{ marginTop: "15px" }}>
    <p>Present Days: {attendanceSummary.presentDays}</p>
    <p>Paid Leaves: {attendanceSummary.paidLeaves}</p>
    <p>Unpaid Leaves: {attendanceSummary.unpaidLeaves}</p>
  </div>
)}
<br />
{calculatedSalary !== null && (
  <div style={{ marginTop: "20px" }}>
    <strong>Final Salary:</strong> ₹{calculatedSalary}
  </div>
)}
    </div>
  );
}

export default Salary;
