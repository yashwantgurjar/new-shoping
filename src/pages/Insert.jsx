import axios from "axios";
import { useState } from "react";

const Insert = () => {
  const [input, setInput] = useState({
    empNo: "",
    empName: "",
    empCity: "",
    empSalary: ""
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      empNo: Number(input.empNo),
      empName: input.empName,
      empCity: input.empCity,
      empSalary: Number(input.empSalary)
    };

    axios.post("http://localhost:3000/Employee", payload)
      .then((res) => {
        alert("Data inserted successfully");
        setInput({ empNo: "", empName: "", empCity: "", empSalary: "" });
      })
      .catch((err) => {
        console.error("Error inserting data:", err);
        alert("Failed to insert data");
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="empNo"
        value={input.empNo}
        onChange={handleInput}
        placeholder="Employee No"
        required
      />
      <input
        type="text"
        name="empName"
        value={input.empName}
        onChange={handleInput}
        placeholder="Employee Name"
        required
      />
      <input
        type="text"
        name="empCity"
        value={input.empCity}
        onChange={handleInput}
        placeholder="City"
        required
      />
      <input
        type="text"
        name="empSalary"
        value={input.empSalary}
        onChange={handleInput}
        placeholder="Salary"
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Insert;

