import React, { useEffect, useState, useRef } from 'react'
import {
  CButton,
  CCol,
  CContainer,
  CFormInput,
  CInputGroup,
  CRow,
  CCardGroup,
  CCardBody,
  CCard,
  CCardHeader,
  CForm,
  CFormSelect,
  CFormCheck,
  CLink
} from '@coreui/react'
import {
  cilArrowLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { useParams } from 'react-router-dom'
import { apiUtilities } from 'src/framework/apiendpoint'
import Division from 'src/framework/static/division'
var cryptoJS = require('crypto-js');
var md5 = require('md5');
var Decript_SECRET_KEY=""
const Newuser = () => {
  const params = useParams()
  const [validated, setValidated] = useState(false)
  const [status, setStatus] = useState(false)
  const [formValue, setformValue] = useState()
  const [message, setMessage] = useState('')
  const [selectedDivision, setselectedDivision] = useState(null)
  const [userRole, setuserRole] = useState(null);

  const formRef = useRef(null);
  useEffect(()=>{
    if(params.id !== 0){
      apiUtilities.getUserDetails(params.id).then((user)=>{
        if(user && user.access_level !== 'all'){
          setformValue(user);  
          setuserRole(user.access_level);
          if(user.access_level === 'view'){
            const parseDivision = JSON.parse(user.divisions)
            setselectedDivision(parseDivision)
          }else{
            let division=[]; 
            division.push(user.divisions)
            setselectedDivision(division)
          }
          // const filterDivision = Division.find((x)=>x.value === parseDivision);
          
        }else{
          setformValue(null);

        }
      }, error=>{
        console.log(error)
      })     
    }  
  },[params])
  
  const handleReset = () => {
    formRef.current.reset();
    setValidated(false);
    setuserRole("");
  };
  const handleSubmit = event => {
   const form = event.currentTarget
    var selected = [];
    if(userRole !== null && userRole !== "dignitary") {
      for (var option of event.target.elements.divisions.options)
      {
          if (option.selected) {
              selected.push(option.value);
          }
      }
    }
    let newpass='';
    if(params.id != 0){
      if(formValue.userpass!==event.target.elements.userpass.value){
        newpass= md5(event.target.elements.userpass.value);
      }else{
        newpass= formValue.userpass;
      }
    }else{
      newpass=event.target.elements.userpass.value;
    }

    //when array have blank value then we use filter the blank values
    var filterSelection = selected && selected.filter(item => item !== "");
    
    let formdata = {
      name: '', //event.target.elements.name.value,
      username: event.target.elements.username.value,
      userpass: newpass,
      designation: event.target.elements.designation.value,
      divisions: (userRole === "view") ? JSON.stringify(filterSelection) : (userRole === "edit") ? selected[0] :"",
      access_level: event.target.elements.useraccess.value,
      status:  event.target.elements.userstatus.value,
      user_id : (params.id !== 0) ? params.id: 0,
   }
  
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
     
     const mode = (params.id != 0) ? "update" : "add";
     setValidated(true)
     event.preventDefault()
     event.stopPropagation()
     if (form.checkValidity() === true) {
      apiUtilities.addUpdateUser(formdata, mode).then((data)=>{
        setStatus(data.error)
        setMessage(data.message)
        if(data.error === false){
          handleReset()
          if(params.id !== 0){
            getUpdatedValue();
          }
          
          setTimeout(function() {
            setStatus(false)
            setMessage("")
          }, 5000);
        }
      }, error=>{
          console.log(error);
      })
    }
  }
 
  const handleRadioChange =(event) =>{
    setuserRole(event.target.value)
  }
 
  const getUpdatedValue = () =>{
    apiUtilities.getUserDetails(params.id).then((user)=>{
      if(user && user.access_level !== 'all'){
        setformValue(user);  
        setuserRole(user.access_level);
        if(user.access_level === 'view'){
          const parseDivision = JSON.parse(user.divisions)
          setselectedDivision(parseDivision)
        }else{
          let division=[]; 
          division.push(user.divisions)
          setselectedDivision(division)
        }
        
      }else{
        setformValue(null);

      }
    }, error=>{
      console.log(error)
    })  
  }

  return (
    <CContainer>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
          <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
            <CLink
              color="link"
              href="/users"
              className="text-decoration-none"
            >
              <CIcon icon={cilArrowLeft} className="me-2" />
              Users List
            </CLink>
          </CButton>
          <CCardGroup>
            <CCard>
              <CCardHeader>{params.id != 0 ? "Update User": "New User creation" }</CCardHeader>
              <CCardBody>
                <CForm 
                  autoComplete='false'
                  ref={formRef}
                  className="needs-validation"
                  noValidate
                  validated={validated}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-2 d-none">
                    <strong>Name<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3 d-none">
                    <CFormInput pattern="[a-zA-Z ]+" autoComplete='off' name="name" type="text" placeholder="Name" feedbackInvalid="Only Alphabets and Spaces are allowed" defaultValue={formValue?.Name} />
                  </CInputGroup>
                  <div className="mb-2">
                    <strong>Username<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput pattern="[a-zA-Z0-9]+" autoComplete='off' name="username" type="text" placeholder="Username" feedbackInvalid="Spaces and special characters are not allowed" defaultValue={formValue?.username} required />
                  </CInputGroup>
                  <div className="mb-2">
                    <strong>Password<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput
                      autoComplete="off"
                      name="userpass"
                      type="password"
                      defaultValue={formValue?.userpass}
                      placeholder="Password"
                      feedbackInvalid="Password is required."
                      required
                    />
                  </CInputGroup>
                  <div className="mb-2">
                    <strong>Designation<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput pattern="[a-zA-Z ]+"  autoComplete='off' name="designation" type="text" placeholder="Designation" feedbackInvalid="Only Alphabets and Spaces are allowed" defaultValue={formValue?.Designation} required />
                  </CInputGroup>
                  <div className="mb-2">
                    <strong>User Access<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3" onChange={handleRadioChange}>
                    <CFormCheck type="radio" name="useraccess" id="useraccess1" value="view" label="View"  className="me-3" defaultChecked={(userRole === "view")}  feedbackInvalid="Choose user access." required /> 
                    <CFormCheck type="radio" name="useraccess" id="useraccess2" value="edit" label="Edit" className="me-3"  defaultChecked={(userRole === "edit")} />
                    <CFormCheck type="radio" name="useraccess" id="useraccess3" value="dignitary" label="Dashboard" className="me-3"  defaultChecked={(userRole === "dignitary")} />
                  </CInputGroup>
                  {userRole !== null && userRole !== "dignitary" && (
                    <div className="mb-3">
                      <div className="mb-2">
                        <strong>Select Division </strong> {userRole === "view" && (<small>(Press cntrl btn for multiple selections)</small>)}
                      </div>
                      <CFormSelect 
                        name="divisions"
                        aria-label="Select Division"
                        multiple={(userRole === "view") ? true : false}
                        defaultValue={(selectedDivision != null && userRole === "view") ? selectedDivision : (selectedDivision != null && userRole === "edit") ? selectedDivision[0] : (userRole=="view") ? []:""}
                        feedbackInvalid="Select Division"
                        required={userRole !== 'dignitary' || []}
                      >
                        <option hidden value="">Select Division</option>
                        {Division.map((item, index) =>(
                          <option value={item.value} key={index} defaultValue={(selectedDivision != null ) && selectedDivision[0] == item.value}>{item.name}</option>
                        ))}
                      </CFormSelect>
                      </div>
                  )}
                  <div className="mb-2">
                    <strong>User Status<sup className='text-danger'>*</sup></strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormCheck type="radio" name="userstatus" id="userstatus1" value="enable" label="Enable"  className="me-3"  defaultChecked={(formValue?.status === "enable" || formValue?.status == undefined)} feedbackInvalid="User status is required" required /> 
                    <CFormCheck type="radio" name="userstatus" id="userstatus2" value="disable" label="Disabled" className="me-3" defaultChecked={(formValue?.status === "disable")} />
                  </CInputGroup>
                  <CButton type="submit" color="primary" className="px-4">
                    {formValue != null ? "Update" : "Submit"}
                  </CButton>
                  {formValue == null &&(
                    <CButton type="reset" color="primary" variant="outline" className="px-4" style={{marginLeft:"15px"}}>
                      Reset
                    </CButton>
                  )}
                </CForm>
                
                {message !== '' && (
                  <div className={`mt-4 ${(status !== true) ? "text-success" : "text-danger"}`}>
                    {message}
                  </div>
                )}
              </CCardBody>
            </CCard>
          </CCardGroup>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default Newuser
