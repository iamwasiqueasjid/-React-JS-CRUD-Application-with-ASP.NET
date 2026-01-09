import React, {useState,useEffect, Fragment} from "react";
import Table from 'react-bootstrap/Table';
import 'bootstrap/dist/css/bootstrap.min.css'

const CRUD = ()=>{
    const empdata = [
        {
            id : 1,
            name : "Manoj",
            age : 21,
            isActive : 1
        },
        {
            id : 2,
            name : "Ahmed",
            age : 25,
            isActive : 1
        },
                {
            id : 3,
            name : "Faris",
            age : 23,
            isActive : 1
        }
    ]
    const [data, setdata] = useState([]);

    useEffect(()=>{
        setdata(empdata);
    },[])
    return(
        <Fragment>
            <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>isActive</th>
        </tr>
      </thead>
      <tbody>
        {
            data && data.length>0 ?
            data.map((item,index)=>{
                return(
                            <tr key= {index}>
        <td>{index +1}</td>
          <td>{item.id}</td>
          <td>{item.name}</td>
          <td>{item.age}</td>
          <td>{item.isActive}</td>
        </tr>
                )
            }):
            'Loading....'
        }
      </tbody>
    </Table>
        </Fragment>
    )
}

export default CRUD;