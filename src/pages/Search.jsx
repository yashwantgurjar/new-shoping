import axios from "axios";
import { useState } from "react";

const Search = () => {
  const [empNo, setEmpNo] = useState("");
  const [val, setVal] = useState([]);

  const handleSearch = () => {
  
    let api = `http://localhost:3000/Employee?empNo=${empNo}`;
    axios
      .get(api)
      .then((res) => {
        setVal(res.data); 
      })
      .catch((err) => {
        console.log(err);
        setVal([]);
      });
  };

  return (
    <>
      <h1>This is search page</h1>

      <input
        type="text"
        placeholder="Enter empNo"
        value={empNo}
        onChange={(e) => {
          setEmpNo(e.target.value);
        }}
      />
      <button onClick={handleSearch}>Search</button>

      {val.length > 0 ? (
        <table border="1" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>No.</th>
              <th>City</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {val.map((emp, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{emp.empName}</td>
                <td>{emp.empNo}</td>
                <td>{emp.empCity}</td>
                <td>{emp.empSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ marginTop: "20px" }}>No data found</p>
      )}
    </>
  );
};

export default Search;
