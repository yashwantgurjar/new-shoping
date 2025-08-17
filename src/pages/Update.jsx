import { useState,useEffect } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"


const Update=()=>{

    const [val,setval]=useState([])
    const navigate  =useNavigate()

    const loaddata=()=>{
        let api="http://localhost:3000/Employee"
        axios.get(api).then((res)=>{
          setval(res.data)
        })
    }


    useEffect(()=>{
        loaddata()
    },[])

    const empDelete=(id)=>{
        let api=`http://localhost:3000/Employee/${id}`;
        axios.delete(api).then((res)=>{
         alert("record deleted suecssfully")
         loaddata();
        })
    }


    // const empEdit=(myid)=>{
    //  navigate(`/Edit/${myid}`)
    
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
                <td>
                    <button onClick={()=>{empDelete(key.id)}}>Delete</button>
                </td>

                <td>
                    <button onClick={()=>{empEdit(key.id)}}>Edit</button>
                </td>
            </tr>
            
            
            </>
        )
    })
    return(
        <>
        <h1>This is update page</h1>
        {ans}
        
        </>
    )
}

export default Update;