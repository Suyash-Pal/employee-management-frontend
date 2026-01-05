const BASE_URL = "https://ems-backend-c7r4.onrender.com/api";

export const createEmployee = async (employeeData) => {
  const response = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employeeData),
  });
  return response.json();
};
export const getEmployees = async () => {
  const response = await fetch(`${BASE_URL}/employees`);
  return response.json();
};
export const deleteEmployee = async (id) => {
  const response = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
  });

  return response.json();
};
export const saveAttendance = async (data) => {
  const res = await fetch(`${BASE_URL}/attendance`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};
export const getAttendanceByDate = async (date) => {
  const res = await fetch(`${BASE_URL}/attendance/${date}`);
  return res.json();
};
export const getAttendanceSummary = async (employeeId, month) => {
  const res = await fetch(
    `${BASE_URL}/attendance/summary/${employeeId}/${month}`
  );
  return res.json();
};
  