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
  CFormCheck,
  CLink
} from '@coreui/react'
import {
  cilArrowLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { useParams, useSearchParams } from 'react-router-dom'
import { apiUtilities } from 'src/framework/apiendpoint'

const Newactivity = () => {
  const params = useParams()
  const [searchparams] = useSearchParams();
  const [validated, setValidated] = useState(false)
  const [status, setStatus] = useState(false)
  const [formValue, setformValue] = useState()
  const [message, setMessage] = useState('')
  const [userData, setUserData] = useState(null)
  const [markKpi, setmarkKpi] = useState("")
  const todayDate = useState(new Date().toISOString().split('T')[0])
  const [revisedDate, setRevisedDate] = useState("")
  const [oldrevisedDate, setOldRevisedDate] = useState(null)
  const [ScheduleError, setScheduleError] = useState(false)
  const formRef = useRef(null);
 
  const getuserData = apiUtilities.decryptData('user_auth');

  useEffect(()=>{
    if(params.id !== 0){
      apiUtilities.getActivityDetails(params.id).then((actvity)=>{
        if(actvity){
          setformValue(actvity);  
          setmarkKpi(actvity.mark_kpi)
          const d = new Date(actvity.schedule_date);
          const next_date  = new Date(d.setDate(d.getDate() + 1)).toISOString();
          setRevisedDate(next_date.split("T")[0])
          if(actvity.revised_date !== ""){
            setOldRevisedDate(actvity.revised_date)
          }
          
        }else{
          setformValue(null);
        }
      }, error=>{
        console.log(error)
      })     
    }  
    if(getuserData !== null){
      const parseUser = getuserData
      setUserData(parseUser)
    }
  },[params, revisedDate])
  const handleReset = () => {
    formRef.current.reset();
    setValidated(false);
  };
  const handleSubmit = event => {
   const form = event.currentTarget
    if (form.checkValidity() === false) {
      event.preventDefault()
      event.stopPropagation()
    }
    let formdata = {
        name: event.target.elements.actname.value,
        schedule_date: event.target.elements.schdate.value,
        revised_date: event.target.elements.revdate.value,
        progress: event.target.elements.progress.value,
        status:  'enable', //event.target.elements.actstatus.value,
        mark_kpi:  (markKpi === "on") ? markKpi : "",
        kpiValue:  event.target.elements.kpivalue ? event.target.elements.kpivalue?.value :"",
        kpiname: event.target.elements.kpiname ? event.target.elements.kpiname?.value :"",
        kpidate:  event.target.elements.kpidate ? event.target.elements.kpidate?.value :"",
        user_id : userData.id,
        username : userData.username,
        division : userData.divisions,
        isCountIncrese: (oldrevisedDate === event.target.elements.revdate.value) ? "1" : "0",
    }
     const mode = (params.id != 0 && searchparams.get('c') === null) ? "update" : "add";
     if(mode === "update")
     {
      formdata.activity_id = params.id;
     }
     setValidated(true)
     event.preventDefault()
     event.stopPropagation()
     if (form.checkValidity() === true) {
      if(markKpi === 'on'){
        disablePreviousKpi(formdata, mode);
      }else{
        submitFormData(formdata, mode)
      }
      
    }
  }
  const checkKPI = event =>{
    if(event.target.checked === true){
      let text = "Previous KPI will be removed. Still want to continue?"
      if(window.confirm(text) == true){
        setmarkKpi('on')        
      }else{
        setmarkKpi('')
      }
    }else{
      setmarkKpi('')
    }
  }
  const disablePreviousKpi = async(formdata, mode) =>{
   
      await apiUtilities.disablePreviousKpi().then(data=>{
        submitFormData(formdata, mode)
      }, error=>{
        console.log(error)
      })
  }
  const submitFormData = (formdata, mode) =>{
    apiUtilities.addUpdateActivity(formdata, mode).then((data)=>{
      setStatus(data.error)
      setMessage(data.message)
      if(data.error === false){
        handleReset()
        if(params.id !== 0){
          fetchUpdatedData();
        }
        
      }
      setTimeout(function() {
        setStatus(false)
        setMessage("")
      }, 5000);
    }, error=>{
        console.log(error);
    })
  }
  const fetchUpdatedData =()=>{
    apiUtilities.getActivityDetails(params.id).then((actvity)=>{
      if(actvity){
        setformValue(actvity);  
        setmarkKpi(actvity.mark_kpi)
        const d = new Date(actvity.schedule_date);
        const next_date  = new Date(d.setDate(d.getDate() + 1)).toISOString();
        // const getMonth = d.getMonth();
        // const getYear = d.getYear();
        setRevisedDate(next_date.split("T")[0])
        if(actvity.revised_date !== ""){
          setOldRevisedDate(actvity.revised_date)
        }
        
      }else{
        setformValue(null);
      }
    }, error=>{
      console.log(error)
    })  
  }
  const handleDateCheckFormat =event =>{
      const regexdate = /^\d{4}[\-\/\s]?((((0[13578])|(1[02]))[\-\/\s]?(([0-2][0-9])|(3[01])))|(((0[469])|(11))[\-\/\s]?(([0-2][0-9])|(30)))|(02[\-\/\s]?[0-2][0-9]))$/;
      if (regexdate.test(event.target.value)) {
      } else {
        alert('Please Enter correct date format')
        return;
      }
  }
  const handleScheduleChange = event =>{
    const regexdate = /^\d{4}[\-\/\s]?((((0[13578])|(1[02]))[\-\/\s]?(([0-2][0-9])|(3[01])))|(((0[469])|(11))[\-\/\s]?(([0-2][0-9])|(30)))|(02[\-\/\s]?[0-2][0-9]))$/;
    if (regexdate.test(event.target.value)) {
    } else {
      alert('Please Enter correct date format')
      return;
    }
    const d = new Date(event.target.value);
    const next_date  = new Date(d.setDate(d.getDate() + 1)).toISOString();
    if(event.target.value < todayDate[0]){
      setScheduleError(true)
    }else{
      setScheduleError(false)
    }
    // const getMonth = d.getMonth();
    // const getYear = d.getYear();
    setRevisedDate(next_date.split("T")[0])
    // if(actvity.revised_date !== ""){
    //   setOldRevisedDate(actvity.revised_date)
    // }
  }

  return (
    <CContainer>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
          <div>
          <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
            <CLink
              color="link"
              href="/activities"
              className="text-decoration-none"
            >
              <CIcon icon={cilArrowLeft} className="me-2" />
              Back to Activity List
            </CLink>
          </CButton>
          </div>
          <CCardGroup>
            <CCard>
              <CCardHeader>{formValue != undefined && searchparams.get('c') === null ? "Update activity": "New Activity" }</CCardHeader>
              <CCardBody>
                <CForm 
                  ref={formRef}
                  className="needs-validation"
                  noValidate
                  validated={validated}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-3">
                    <div className="mb-2">
                        <strong>Activity Name<sup className='text-danger'>*</sup></strong>
                    </div>
                    <CInputGroup>
                        <CFormInput 
                            name="actname"
                            type="text"
                            pattern="[a-zA-Z0-9\-&, ]+"
                            placeholder="Enter activity name max 100 chars" 
                            feedbackInvalid="Only alphabets, spaces, numbers and hyphens are allowed"
                            defaultValue={formValue?.name}
                            required
                            maxLength='100'
                        />
                    </CInputGroup>
                    
                  </div>
                  <div className="mb-3">
                    <div className="mb-2">
                        <strong>Schedule Date<sup className='text-danger'>*</sup></strong>
                    </div>
                    <CInputGroup>
                        <CFormInput name="schdate" type="date" placeholder="Schedule Date" feedbackInvalid={(ScheduleError === true) ? "Schedule Date must be today or future dates" : "Please enter schedule date"} defaultValue={(searchparams.get('c') === null) && formValue?.schedule_date} min={todayDate[0]} readOnly={(formValue != undefined && searchparams.get('c') === null)} onChange={handleScheduleChange} required />
                    </CInputGroup>
                  </div>
                  <div className="mb-3">
                    <div className="mb-2">
                        <strong>Revised Date</strong>
                    </div>
                    <CInputGroup>
                        <CFormInput name="revdate" type="date" placeholder="Revised Date" feedbackInvalid="Revised Date must be entered and greater then Schedule Date"  defaultValue={(searchparams.get('c') === null) && formValue?.revised_date} min={revisedDate !== "" ? revisedDate :""}  disabled={params.id == 0 ?true:false} onChange={handleDateCheckFormat} required={oldrevisedDate !=null ?true:false}/>
                    </CInputGroup>
                  </div>
                  <div className="mb-3">
                    <div className="mb-2">
                        <strong>Progress (in %)<sup className='text-danger'>*</sup></strong>
                    </div>
                    <CInputGroup>
                        <CFormInput name="progress" type="number" min="0" max="100" placeholder="Progress"  feedbackInvalid="Progress must be 0 to 100" defaultValue={(params.id != 0) ? formValue?.progress:0} onWheel={(e) => e.target.blur()} required />
                    </CInputGroup>
                  </div>
                  <div className="mb-3 d-none">
                    <div className="mb-2">
                        <strong>Status</strong>
                    </div>
                    <CInputGroup>
                        <CFormCheck type="radio" name="actstatus" id="actstatus1" value="enable" label="Enable"  className="me-3" defaultChecked={((formValue?.status !== 'disable'))} /> 
                        <CFormCheck type="radio" name="actstatus" id="actstatus2" value="disable" label="Disabled" className="me-3" defaultChecked={(formValue?.status === 'disable')}/>
                    </CInputGroup>
                  </div>
                  <div className="mb-3">
                    <CFormCheck id="markkpi" label="Mark As KPI (This will be added on dashboard)" defaultChecked={(markKpi === "on")} onChange={checkKPI} />
                  </div>
                  {markKpi === "on" && 
                    <div>
                      <h4 className='text-center border-bottom pb-2'>KPI Details</h4>
                      <div className="mb-3">
                        <div className="mb-2">
                            <strong>KPI Display Name<sup className='text-danger'>*</sup></strong>
                        </div>
                        <CInputGroup>
                            <CFormInput pattern="[a-zA-Z0-9\- ]+" name="kpiname" type="text" placeholder="Please Enter KPI Name (max 20 chars)" feedbackInvalid="Please Enter KPI Name. Only alphabets, spaces, numbers and hyphens are allowed"  defaultValue={formValue?.kpi_name} maxLength='20' required={markKpi==='on'? true : false}/>
                        </CInputGroup>
                      </div>
                      <div className="mb-3">
                        <div className="mb-2">
                            <strong>KPI Last Released Date</strong>
                        </div>
                        <CInputGroup>
                            <CFormInput name="kpidate" type="date" placeholder="Please Enter KPI Date" defaultValue={formValue?.kpi_date} onChange={handleDateCheckFormat} />
                        </CInputGroup>
                      </div>
                      <div className="mb-3">
                        <div className="mb-2">
                            <strong>KPI Value <small>(Last release/Progress)</small></strong>
                        </div>
                        <CInputGroup>
                            <CFormInput name="kpivalue" type="text" defaultValue={formValue?.kpi_data} placeholder="Please Enter KPI value with units (max 18 chars)" maxLength="18" />
                        </CInputGroup>
                        <small className="mt-4 opacity-75"><i>KPI task will reflect on the Dashboard only when KPI value is present</i></small>
                      </div>
                    </div>
                  }
                 
                  
                  <CButton type="submit" color="primary" className="px-4">
                    {formValue != null && searchparams.get('c') === null ? "Update" : "Save"}
                  </CButton>
                  {formValue == null && searchparams.get('c') === null &&(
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

export default Newactivity
