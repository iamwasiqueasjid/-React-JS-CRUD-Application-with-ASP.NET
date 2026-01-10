import React, {useState,useEffect, Fragment} from "react";
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import axios from 'axios';
import {ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css'

const CRUD = ()=>{

    const [data, setdata] = useState([]);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [name,setName] = useState('');
    const [age,setAge] = useState('');
    const [IsActive,SetIsActive] = useState(0);

    const [editId,setEditId] = useState('');
    const [editName,setEditName] = useState('');
    const [editAge,setEditAge] = useState('');
    const [IsEditActive,SetIsEditActive] = useState(0);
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


    useEffect(()=>{
        getData();
    },[])

    const getData = ()=>{
      axios.get('https://localhost:7023/api/Employee').then((result)=>{
        setdata(result.data)
      }).catch((error)=>{
        console.log(error);
      })
      
    }


    const handleEdit = (id)=>{
        handleShow();
        axios.get(`https://localhost:7023/api/Employee/${id}`).then((result)=>{
        setEditName(result.data.name);
        setEditAge(result.data.age);
        SetIsEditActive(result.data.isActive);
        setEditId(result.data.id);
      }).catch((error)=>{
        console.log(error);
      })
    }

     const handleDelete = (id)=>{
        if(window.confirm("Are you sure you want to Delete this employee?")==true){
            axios.delete(`https://localhost:7023/api/Employee/${id}`).then((result)=>{
              if(result.status==200){
                toast.success("Employee has been deleted successfully");
                getData();
              }
            }).catch((error)=>{
              toast.error(error);
            })
        }
    }

    const handleSave= ()=>{
      const url = 'https://localhost:7023/api/Employee'
      const data = {
      "name": name,
      "age": age,
      "isActive": IsActive
    }
    axios.post(url,data).then((result)=>{
      getData();
      clear();
      toast.success("Employee has been added successfully");
    }).catch((error)=>{
      toast.error(error);
    })
    }

    const clear= ()=>{
      setName('');
      setAge('');
      SetIsActive(0);
      setEditName('');
      setEditAge('');
      SetIsEditActive(0);
      setEditId('');
    }
    const handleActiveChange = (e)=>{
      if(e.target.checked){
        SetIsActive(1);
      }else{
        SetIsActive(0);
      }
    }

    const handleEditActiveChange = (e)=>{
      if(e.target.checked){
        SetIsEditActive(1);
      }else{
        SetIsEditActive(0);
      }
    }

    const handleUpdate = ()=>{
      const url = `https://localhost:7023/api/Employee/${editId}`
      const data = {
        "id": editId,
      "name": editName,
      "age": editAge,
      "isActive": IsEditActive
    }
    axios.put(url,data).then((result)=>{
      handleClose();
      getData();
      clear();
      toast.success("Employee has been updated successfully");
    }).catch((error)=>{
      toast.error(error);
    })

    }

    return(
        <Fragment>
          <ToastContainer/>
                <Container>
          <Row>
        <Col><input type= "text" className= "form-control" placeholder= "Enter Name" value = {name} onChange = {(e)=>setName(e.target.value)}/></Col>
        <Col><input type= "text" className= "form-control" placeholder= "Enter Age" value={age} onChange = {(e)=>setAge(e.target.value)} /></Col>
        <Col>
        <input type= "checkbox" checked={IsActive==1? true:false} onChange = {(e)=>handleActiveChange(e)} value = {IsActive}/>
        <label>IsActive</label>
        </Col>
        <Col>
        <button className="btn btn-primary" onClick = {()=> handleSave()}>Submit</button>
        </Col>
      </Row>
    </Container>
    <br></br>
            <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Age</th>
          <th>isActive</th>
          <td>Actions</td>
        </tr>
      </thead>
      <tbody>
        {
            data && data.length>0 ?
            data.map((item,index)=>{
                return(
                            <tr key= {index}>
        <td>{index +1}</td>
          <td>{item.name}</td>
          <td>{item.age}</td>
          <td>{item.isActive}</td>
          <td colspan= {2}>
            <button className="btn btn-primary" onClick = {()=>handleEdit(item.id)}>Edit</button> &nbsp;
            <button className="btn btn-danger" onClick = {()=>handleDelete(item.id)}>Delete</button>
          </td>
          
        </tr>
                )
            }):
            'Loading....'
        }
      </tbody>
        </Table>
              <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modify/Update Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Row>
        <Col><input type= "text" className= "form-control" placeholder= "Enter Name" value = {editName} onChange = {(e)=>setEditName(e.target.value)}/></Col>
        <Col><input type= "text" className= "form-control" placeholder= "Enter Age" value={editAge} onChange = {(e)=>setEditAge(e.target.value)} /></Col>
        <Col>
        <input type= "checkbox" checked={IsEditActive==1? true:false} onChange = {(e)=>handleEditActiveChange(e)} value = {IsEditActive}/>
        <label>IsActive</label>
        </Col>
      </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
        </Fragment>
    )
}

export default CRUD;