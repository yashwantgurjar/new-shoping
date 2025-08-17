import axios from "axios";
import { useState } from "react";

const Insert = () => {
  const [input, setinput] = useState({
    empname: "",
    empno: "",
    empcity: "",
    empsalary: ""
  });

  const handelinput = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setinput((values) => ({ ...values, [name]: value }));
  };

  const handelsubmit = (e) => {
    e.preventDefault(); // prevent page reload
    let api = "http://localhost:3000/Employee";
    axios.post(api, input).then((res) => {
      alert("Data inserted successfully");
      // reset form
      setinput({ empname: "", empno: "", empcity: "", empsalary: "" });
    });
  };

  return (
    <form onSubmit={handelsubmit}>
      <input
        type="text"
        name="empname"
        value={input.empname || ""}
        onChange={handelinput}
        placeholder="Employee Name"
      />
      <input
        type="text"
        name="empno"
        value={input.empno || ""}
        onChange={handelinput}
        placeholder="Employee No"
      />
      <input
        type="text"
        name="empcity"
        value={input.empcity || ""}
        onChange={handelinput}
        placeholder="City"
      />
      <input
        type="text"
        name="empsalary"
        value={input.empsalary || ""}
        onChange={handelinput}
        placeholder="Salary"
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Insert;
