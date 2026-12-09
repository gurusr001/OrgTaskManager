import React, { useEffect, useRef } from 'react'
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
  CLink
} from '@coreui/react'
import {
  cilArrowLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { useParams,useNavigate } from 'react-router-dom'
import { apiUtilities } from 'src/framework/apiendpoint'

const UpdateLandingKPIPage = () => {
  const params = useParams()
  const [kpiValue,setkpiVal] = React.useState('');
  const [nameError,setNameError]= React.useState('');
  const [valueError,setValueError] = React.useState('');
  const [values,setValues] = React.useState({
    //id:params.id,
    kpiname:'',
    kpivalue:'',
    releasedate:''
  });
  const navigate = useNavigate();

  const formRef = useRef(null);
  useEffect(()=>{
    if(params.id !== 0){
      apiUtilities.getLandingKPIDetails(params.id).then((kpidata)=>{
        if(kpidata){
          setValues(kpidata); 
          let kpiVal= kpidata.kpivalue.split("%");
          setkpiVal(kpiVal[0]) 
        }
      }, error=>{
        console.log(error)
      })     
    }  
  },[params])

  const handleUpdate = async () => {

    setNameError('');
    setValueError('');
      if(values.kpiname==''){
        setNameError('KPI name cannot be blank');
        return;
      }
      if(values.kpivalue=='%'){
        setValueError('KPI value cannot be blank');
        return;
      }
      let mode = params.id != 0 ? "update" : "add";
      if(params.id != 0){
        apiUtilities.UpdateLandingKPI(values,mode).then((data)=>{
          if(data){
            navigate({
              pathname:'/landingkpi'
            })
          }
        }, error=>{
          console.log(error)
        })
      }else{
        apiUtilities.UpdateLandingKPI(values,mode).then((data)=>{
         // console.log(data);
          if(data){
            navigate({
              pathname:'/landingkpi'
            })
          }
        }, error=>{
          console.log(error)
        })
      }
       
       
  }
  const handlekpiVal = (e)=>{
    let inputValue = e.target.value;
    setkpiVal(inputValue);
    if(e.target.value){
      setValueError('');
    }
    setValues({...values, kpivalue:inputValue+'%'})
  }
  const handlekpiName = (e)=>{
    let inputValue = e.target.value;
    if(e.target.value){
      setNameError('');
    }
    setValues({...values, kpiname:e.target.value})
  }
  const handleDateCheckFormat =event =>{
    const regexdate = /^\d{4}[\-\/\s]?((((0[13578])|(1[02]))[\-\/\s]?(([0-2][0-9])|(3[01])))|(((0[469])|(11))[\-\/\s]?(([0-2][0-9])|(30)))|(02[\-\/\s]?[0-2][0-9]))$/;
    if (regexdate.test(event.target.value)) {
    } else {
      alert('Please Enter correct date format')
      return;
    }
    setValues({...values, releasedate:event.target.value})
}
  return (
    <CContainer>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
          <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
            <CLink
              color="link"
              href="/landingkpi"
              className="text-decoration-none"
            >
              <CIcon icon={cilArrowLeft} className="me-2" />
              KPI List
            </CLink>
          </CButton>
          <CCardGroup>
            <CCard>
              <CCardHeader style={{fontWeight:700,fontSize:18,textAlign:'center'}}>{params.id != 0 ? "Update" : "Add" } KPI</CCardHeader>
              <CCardBody>
                <CForm 
                  autoComplete='false'
                  ref={formRef}
                  className="needs-validation"
                  noValidate
                >
                  <div className="mb-1">
                    <strong>KPI Name <span style={{fontSize:12,fontWeight:500}}>(Max length 15 letters)</span></strong>
                  </div>
                  <div className="mb-3">
                    <CInputGroup>
                      <CFormInput
                          type="text"
                          placeholder="KPI Name"
                          name="kpiName"
                          value={values.kpiname}
                          maxLength={15}
                          onChange={handlekpiName}
                      />
                    </CInputGroup>
                    {nameError!='' && ( <span style={{color:'red',fontSize:14}}>{nameError}</span>)}
                  </div>
                  
                    <div className="mb-1">
                      <strong>KPI Value <span style={{fontSize:12,fontWeight:500}}>(In %)</span></strong>
                    </div>
                    <div className="mb-3">
                      <CInputGroup >
                      <CFormInput
                          type="number"
                          placeholder="KPI Value"
                          name="kpiValue"
                          value={kpiValue}
                          onChange={handlekpiVal}
			  onWheel={(e) => e.target.blur()}
                      />
                      </CInputGroup>
                      {valueError!='' && ( <span style={{color:'red',fontSize:14}}>{valueError}</span>)}
                    </div>
                    <div className="mb-1">
                      <strong>Release Date <span style={{fontSize:12,fontWeight:500}}>(DD-MM-YY)</span></strong>
                    </div>
                    <CInputGroup>
                    <CFormInput
                        className="mb-3" 
                        name="releaseDate" 
                        type="date" 
                        placeholder="Release Date" 
                        defaultValue={values?.releasedate} 
                        onChange={handleDateCheckFormat} 
                    />
                    </CInputGroup>
                    <CButton onClick={handleUpdate}>
                      {params.id != 0 ? "Update" : "Add" }
                    </CButton>
                </CForm>
              </CCardBody>
            </CCard>
          </CCardGroup>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default UpdateLandingKPIPage
