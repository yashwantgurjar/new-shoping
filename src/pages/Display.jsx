import axios from "axios";
import { useEffect, useState } from "react";

const Display = () => {
  const [vel, setvel] = useState([]);

  const loadData = () => {
    let api = "http://localhost:3000/Employee";
    axios.get(api).then((res) => {
      setvel(res.data);
    });
  };

  useEffect(() => {
    loadData();
  }, []); // run only once

  let sno = 0;
  let ans = vel.map((key) => {
    sno++;
    return (
      <tr key={key.empno}>
        <td>{sno}</td>
        <td>{key.empno}</td>
        <td>{key.empcity}</td>
        <td>{key.empsalary}</td>
      </tr>
    );
  });

  return (
    <table border="1">
      <thead>
        <tr>
          <th>S.No</th>
          <th>Emp No</th>
          <th>Emp City</th>
          <th>Emp Salary</th>
        </tr>
      </thead>
      <tbody>{ans}</tbody>
    </table>
  );
};

export default Display;
