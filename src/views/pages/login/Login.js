import React, {useContext, useEffect} from 'react'
import { AuthContext } from 'src/context/Auth.context.js';
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CImage,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import logo from 'src/assets/images/logo.png'

const Login = () => {
  const { state: ContextState, login } = useContext(AuthContext);
  const {
    isLoginPending,
    isLoggedIn,
    loginError
  } = ContextState;
  const [validated, setValidated] = React.useState(false)
  const [message, setMessage] = React.useState("")
  useEffect(()=>{
    // console.log(loginError)
    if(loginError !== null){
      setMessage("Invalid Credentials")
    }
  }, [loginError])
  const handleSubmit = event => {
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
    setValidated(true)
    event.preventDefault()
    event.stopPropagation()
    if (form.checkValidity() === true) {
      login(event.target.elements.username.value, event.target.elements.userpass.value);
    }
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer className="login_wrapper">
        <div className="text-center mb-4">
          <CImage fluid src={logo} width={300} />
        </div>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm
                    className="needs-validation"
                    noValidate
                    validated={validated}
                    onSubmit={handleSubmit}
                  >
                    <h2>Activity Management Portal</h2>
                    <CInputGroup className="mb-3 has-validation">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput name="username" type="text" placeholder="Username" feedbackInvalid="Please enter username" required autoComplete="off" />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        name="userpass"
                        placeholder="Password"
                        feedbackInvalid="Please enter password"
                        required
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={6}>
                        <CButton type="submit" color="primary" className="px-4">
                          Login
                        </CButton>
                        {message !=='' && (
                          <div className="mt-4 text-danger">
                            {message}
                          </div>
                        )}
                      </CCol>
                      <CCol xs={6} className="text-right d-none">
                        <CButton color="link" className="px-0">
                          Forgot password?
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
