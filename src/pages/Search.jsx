import axios from "axios";
import { useState } from "react";

const Search=()=>{

    const [empNo,setempno] =useState("")
    const [val,setval] =useState([])

    const handleSearch=()=>{
        let api=`http://localhost:3000/Employee=${empNo}`;
        axios.get(api).then((res)=>{
            setval(res.data)
        })
    }

    let sno=0;
    let ans = val.map((key)=>{
        sno++
        return(
            <>
            <tr>
                <td>{sno}</td>
                <td>{key.empName}</td>
                <td>{key.empNo}</td>
                <td>{key.empCity}</td>
                <td>{key.empSalary}</td>
            </tr>
            
            
            </>
        )
    })
    return(
        <>
        <h1>This is search page</h1>

        <input type="text" value={empNo}  onChange={(e)=>{setempno(e.target.value)}}/>
        <button  onClick={handleSearch}>Search</button>

        {ans}
        
        </>
    )
}

export default Search;