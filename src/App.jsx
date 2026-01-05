import Employees from "./pages/Employees";
import Attendance from "./pages/attendance";
import Salary from "./pages/salary";


function App() {
  return (
    <div>
      <h1>Employee Management System</h1>

      <Employees />
      <hr />
      <Attendance />
      <hr />
      <Salary />
    </div>
  );
}

export default App;
