import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [input, setInput] = useState({
    empName: "",
    empNo: "",
    empCity: "",
    empSalary: ""
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const loadData = async () => {
    try {
      const api = `http://localhost:3000/Employee/${id}`;
      const res = await axios.get(api);
      const data = res.data;
    
      setInput({
        empName: data.empName || "",
        empNo: data.empNo || "",
        empCity: data.empCity || "",
        empSalary: data.empSalary || ""
      });
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleUpdate = async () => {
    try {
      const api = `http://localhost:3000/Employee/${id}`;
      await axios.put(api, input);
      alert("Employee updated successfully!");
      navigate("/update");
    } catch (error) {
      console.error("Error updating data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <h1>This is edit page</h1>

      <input
        type="text"
        name="empName"
        value={input.empName}
        onChange={handleInput}
        placeholder="Employee Name"
      /><br />

      <input
        type="text"
        name="empNo"
        value={input.empNo}
        onChange={handleInput}
        placeholder="Employee Number"
      /><br />

      <input
        type="text"
        name="empCity"
        value={input.empCity}
        onChange={handleInput}
        placeholder="Employee City"
      /><br />

      <input
        type="text"
        name="empSalary"
        value={input.empSalary}
        onChange={handleInput}
        placeholder="Employee Salary"
      /><br />

      <button onClick={handleUpdate}>Update</button>
    </>
  );
};

export default Edit;
