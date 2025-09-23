import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Update = () => {
  const [val, setVal] = useState([]);
  const navigate = useNavigate();

  const loadData = () => {
    let api = "http://localhost:3000/Employee";
    axios.get(api).then((res) => {
      setVal(res.data);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const empDelete = (id) => {
    let api = `http://localhost:3000/Employee/${id}`;
    axios.delete(api).then(() => {
      alert("Record deleted successfully");
      loadData();
    });
  };

  // ✅ Function for editing
  const empEdit = (myid) => {
    navigate(`/edit/${myid}`);
  };

  return (
    <>
      <h1>This is update page</h1>
      <table border="1">
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Name</th>
            <th>No.</th>
            <th>City</th>
            <th>Salary</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {val.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.empName}</td>
              <td>{item.empNo}</td>
              <td>{item.empCity}</td>
              <td>{item.empSalary}</td>
              <td>
                <button onClick={() => empDelete(item.id)}>Delete</button>
              </td>
              <td>
                <button onClick={() => empEdit(item.id)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Update;
