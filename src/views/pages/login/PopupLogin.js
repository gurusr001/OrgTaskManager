import React, {useContext, useEffect} from 'react'
import { AuthContext } from 'src/context/Auth.context.js';
import {
  CButton,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import PropTypes from 'prop-types';


const Login = () => {
  
  const { state: ContextState, login} = useContext(AuthContext);
  const {
    loginError
  } = ContextState;
  const [validated, setValidated] = React.useState(false)
  // const [message, setMessage] = React.useState("")
  const [captchaText, setCaptchaText] = React.useState("")
  const [captchaAns, setCaptchaAns] = React.useState("")
  const [captchaError, setCaptchaError] = React.useState("")
  var randomNr1 = Math.floor(Math.random()*10);
  var randomNr2 = Math.floor(Math.random()*10);

  useEffect(()=>{    
    
    const createCaptcha=()=>{
      var totalNr = randomNr1 + randomNr2;
      setCaptchaAns(totalNr.toString())
      var texti = "What is "+randomNr1+" + "+randomNr2;
      setCaptchaText(texti);  
    }
    createCaptcha();
    
  }, [])
  
  const handleChange = ()=>{
    setCaptchaError("")
  }
  const handleSubmit = event => {
    const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
      setCaptchaError("")  
    }
    if(form.checkValidity() === true && event.target.elements.captcha.value !== captchaAns){
      // alert("error")
      setCaptchaError("Invalid Captcha")
      event.preventDefault()
      event.stopPropagation() 
    }
    // console.log(event.target.elements.captcha.value)
    setValidated(true)
    // return;
    event.preventDefault()
    event.stopPropagation()
    if (form.checkValidity() === true && event.target.elements.captcha.value === captchaAns) {
      login(event.target.elements.username.value, event.target.elements.userpass.value, event.target.elements.captcha.value);
    }
  }
  // const handleVerificationSuccess = (token, ekey)=>{
  //   console.log("Verified: ", token)
  // }

  return (
    <div className="align-items-center">
      <CForm
        className="needs-validation"
        noValidate
        validated={validated}
        onSubmit={handleSubmit}
        >
        <CInputGroup className="mb-3 has-validation">
            <CInputGroupText>
            <CIcon icon={cilUser} />
            </CInputGroupText>
            <CFormInput name="username" type="text" placeholder="Username" feedbackInvalid="Please enter username" required autoComplete="off" onChange={handleChange} />
        </CInputGroup>
        <CInputGroup className="mb-4 has-validation">
            <CInputGroupText>
            <CIcon icon={cilLockLocked} />
            </CInputGroupText>
            <CFormInput
            type="password"
            name="userpass"
            placeholder="Password"
            feedbackInvalid="Please enter password"
            required
            onChange={handleChange}
            />
        </CInputGroup>
        <div className="mb-4 has-validation">
          <label id="ebcaptchatext">{captchaText} = </label>
          <CFormInput
            type="text"
            name="captcha"
            placeholder=""
            className="captcha-input"
            feedbackInvalid={"Please enter captcha"}
            onChange={handleChange}
            required
          />
          {captchaError !== ""&& (<div style={{width: '100%', marginTop: "0.25rem", fontSize: "0.87rem", color: "#e55353"}}>{captchaError}</div>)}
        </div>
        <CRow>
            <CCol xs={6}>
            <CButton type="submit" color="primary" className="px-4">
                Login
            </CButton>
            {loginError !== null && (
                <div className="mt-4 text-danger">
                {loginError}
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
    </div>
  )
}

export default Login

