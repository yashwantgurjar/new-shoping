import axios from "axios";
import { useEffect, useState } from "react";

const Display = () => {
  const [vel, setVel] = useState([]);

  const loadData = () => {
    let api = "http://localhost:3000/Employee";
    axios.get(api).then((res) => {
      setVel(res.data);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>S.No</th>
          <th>Emp No</th>
          <th>Emp Name</th>
          <th>Emp City</th>
          <th>Emp Salary</th>
        </tr>
      </thead>
      <tbody>
        {vel.map((item, index) => (
          <tr key={item.id}>
            <td>{index + 1}</td>
            <td>{item.empNo}</td>
            <td>{item.empName}</td>
            <td>{item.empCity}</td>
            <td>{item.empSalary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Display;
