import { useEffect, useState } from "react";
import { createEmployee, getEmployees, deleteEmployee } from "../services/api";




function Employees() {
  const [name, setName] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [salary, setSalary] = useState("");
  const [employees, setEmployees] = useState([]);
  useEffect(() => {
  loadEmployees();
}, []);

const loadEmployees = async () => {
  const data = await getEmployees();
  setEmployees(data);
};
  const handleSubmit = async () => {
    const employeeData = {
      name,
      employeeCode,
      fixedMonthlySalary: salary,
    };

    try {
      const result = await createEmployee(employeeData);
      console.log("Saved:", result);
      alert("Employee added successfully");

      setName("");
      setEmployeeCode("");
      setSalary("");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add employee");
    }
    loadEmployees();
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this employee?");

  if (!confirmDelete) return;

  try {
    await deleteEmployee(id);
    alert("Employee deleted successfully");
    loadEmployees();
  } catch (error) {
    alert("Failed to delete employee");
  }
};

  return (
    <div>
      <h2>Employees</h2>

      <div>
        <label>Name:</label><br />
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <br />

      <div>
        <label>Employee Code:</label><br />
        <input value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} />
      </div>

      <br />

      <div>
        <label>Monthly Salary:</label><br />
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      </div>

      <br />

      <button onClick={handleSubmit}>Add Employee</button>
      <hr />

<h3>Employee List</h3>

<table border="1" cellPadding="10">
  <thead>
    <tr>
      <th>Name</th>
      <th>Employee Code</th>
      <th>Salary</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {employees.map((emp) => (
  <tr key={emp._id}>
    <td>{emp.name}</td>
    <td>{emp.employeeCode}</td>
    <td>{emp.fixedMonthlySalary}</td>
    <td>
      <button onClick={() => handleDelete(emp._id)}>
        Delete
      </button>
    </td>
  </tr>
))}
  </tbody>
</table>
    </div>
  );
}

export default Employees;
