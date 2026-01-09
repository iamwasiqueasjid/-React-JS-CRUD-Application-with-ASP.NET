import React, {useState,useEffect, Fragment} from "react";
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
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
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(()=>{
        setdata(empdata);
    },[])


    const handleEdit = (id)=>{
        handleShow();
    }

     const handleDelete = (id)=>{
        if(window.confirm("Are you sure you want to Delete this employee?")==true){
            alert(id)
        }
    }

    const handleUpdate = ()=>{

    }

    return(
        <Fragment>
                <Container>
      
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
        <Col><input type= "text" className= "form-control" placeholder= "Enter Name"/></Col>
        <Col><input type= "text" className= "form-control" placeholder= "Enter Age"/></Col>
        <Col>
        <input type= "checkbox"/>
        <label>IsActive</label>
        </Col>
        <Col>
        <button className="btn btn-primary">Submit</button>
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