import React, { useState, useRef } from 'react'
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
  CLink,
  CCardHeader,
  CForm,
} from '@coreui/react'
import {
  cilArrowLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { apiUtilities } from 'src/framework/apiendpoint'


const UpdatePassword = () => {
  const getuserData = apiUtilities.decryptData('user_auth');
  const userData = React.useState(getuserData !== null && getuserData)
  const [validated, setValidated] = useState(false)
  const [status, setStatus] = useState(false)
  const [message, setMessage] = useState('')
  const formRef = useRef(null);
  
  const handleReset = () => {
    formRef.current.reset();
    setValidated(false);
  };
  const handleSubmit = event => {
    const form = event.currentTarget
    if(event.target.elements.userpass.value!= event.target.elements.cuserpass.value){
      alert('Passwords entered do not match!');
      return;
    }
    let formdata = {
      userpass: event.target.elements.userpass.value,
      user_id : userData[0].id,
   }
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
     
     
     setValidated(true)
     event.preventDefault()
     event.stopPropagation()
     
     if (form.checkValidity() === true) {
      apiUtilities.newPassword(formdata).then((data)=>{
        setStatus(data.error)
        setMessage(data.message)
        if(data.error === false){
          handleReset()
        //   alert("loggin out");
        //   logout();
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
 

  return (
    <CContainer>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
            <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
              <CLink
                color="link"
                href="/"
                className="text-decoration-none"
              >
                <CIcon icon={cilArrowLeft} className="me-2" />
                Back to Home
              </CLink>
            </CButton>
        </CCol>
      </CRow>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
          <CCardGroup>
            <CCard>
              <CCardHeader>Change Password</CCardHeader>
              <CCardBody>
                <CForm 
                  autoComplete='false'
                  ref={formRef}
                  className="needs-validation"
                  noValidate
                  validated={validated}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-2">
                    <strong>New Password</strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput
                      autoComplete="off"
                      name="userpass"
                      type="password"
                      placeholder="New Password"
                      feedbackInvalid="Password is required."
                      required
                    />
                  </CInputGroup>
                  <div className="mb-2">
                    <strong>Confirm Password</strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput
                      autoComplete="off"
                      name="cuserpass"
                      type="password"
                      placeholder="Confirm Password"
                      feedbackInvalid="Confirm Password is required."
                      required
                    />
                  </CInputGroup>
                  <CButton type="submit" color="primary" className="px-4">
                    Update
                  </CButton>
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

export default UpdatePassword
