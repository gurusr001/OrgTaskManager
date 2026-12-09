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

const UpdateChart = () => {
  const params = useParams()
  const [isValidURL, setIsValidURL] = React.useState(true);
  const [widthValue,setWidth] = React.useState('');
  const [heightValue,setHeight] = React.useState('');
  const [widthError,setWidthError] = React.useState('');
  const [heightError,setHeightError] = React.useState('');
  const [values,setValues] = React.useState({
    id:params.id,
    title:'',
    src:'',
    width:'',
    height:''
  });
  const navigate = useNavigate();

  const formRef = useRef(null);
  useEffect(()=>{
    if(params.id !== 0){
      apiUtilities.getChartDetails(params.id).then((cData)=>{
        if(cData){
          setValues(cData); 
          let wVal= cData.width.split("%");
          setWidth(wVal[0]) 
          let hVal= cData.height.split("px");
          setHeight(hVal[0]) 
        }
      }, error=>{
        console.log(error)
      })     
    }  
  },[params])

  const handleUpdate = async () => {
    if(isValidURL==true){
      if(values.width=="%"){
        setWidthError("Width is required");
        return;
      }
      if(values.height=="px"){
        setHeightError("height is required");
        return;
      }
      let mode = params.id != 0 ? "update" : "add";
      if(params.id != 0){
        apiUtilities.addUpdateChart(values,mode).then((data)=>{
          if(data){
            navigate({
              pathname:'/landingchart'
            })
          }
        }, error=>{
          console.log(error)
        })
      }else{
      apiUtilities.addUpdateChart(values,mode).then((data)=>{
       // console.log(data);
        if(data){
          navigate({
            pathname:'/landingchart'
          })
        }
      }, error=>{
        console.log(error)
      })
    }
       
  }
}

  const handleURLChange = (e) => {
    const inputValue = e.target.value;
    setValues({...values, src:e.target.value})
    // Regular expression to match a valid URL pattern.
    const urlPattern = /^(http|https):\/\/([a-zA-Z0-9.-]+(\.[a-zA-Z]{2,})+)(\/\S*)?$/;

    // Check if the input matches the URL pattern.
    setIsValidURL(urlPattern.test(inputValue));
  };
  const handleWidth = (e)=>{
    let inputValue = e.target.value;
    setWidth(inputValue);
    setWidthError('')
    setValues({...values, width:inputValue+'%'})
  }
  const handleHeight = (e)=>{
    const inputValue = e.target.value;
    setHeight(inputValue);
    setHeightError('')
    setValues({...values, height:inputValue+'px'})
  }
  return (
    <CContainer>
      <CRow>
        <CCol xs="12" md="6" className='m-auto'>
          <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
            <CLink
              color="link"
              href="/landingchart"
              className="text-decoration-none"
            >
              <CIcon icon={cilArrowLeft} className="me-2" />
              Chart List
            </CLink>
          </CButton>
          <CCardGroup>
            <CCard>
              <CCardHeader style={{fontWeight:700,fontSize:18,textAlign:'center'}}>{params.id != 0 ? "Update" : "Add" } Chart</CCardHeader>
              <CCardBody>
                <CForm 
                  autoComplete='false'
                  ref={formRef}
                  className="needs-validation"
                  noValidate
                >
                  <div className="mb-1">
                    <strong>Title <span style={{fontSize:12,fontWeight:500}}>(Max length 80 words)</span></strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput
                        type="text"
                        placeholder="Title"
                        name="title"
                        value={values.title}
                        maxLength={80}
                        onChange={e=> setValues({...values, title:e.target.value})}
                    />
                  </CInputGroup>
                  <div className="mb-1">
                    <strong>Iframe Url</strong>
                  </div>
                  <CInputGroup className="mb-3">
                    <CFormInput
                        type="url"
                        pattern="https://.*"
                        placeholder="Image URL"
                        name="src"
                        value={values.src}
                        onChange={handleURLChange}
                    />
                  </CInputGroup>
                  {!isValidURL && <p style={{ color: 'red' }}>Invalid URL</p>}
                 
                    <div className="mb-1">
                      <strong>Width <span style={{fontSize:12,fontWeight:500}}>(In %)</span></strong>
                    </div>
                    <div className="mb-3">
                      <CInputGroup>
                      <CFormInput
                          type="number"
                          placeholder="Width"
                          name="width"
                          value={widthValue}
                          onChange={handleWidth}
                          onWheel={(e) => e.target.blur()}
                      />
                      </CInputGroup>
                      {widthError!='' && ( <span style={{color:'red',fontSize:14}}>{widthError}</span>)}
                    </div>
                    <div className="mb-1">
                      <strong>Height <span style={{fontSize:12,fontWeight:500}}>(In px)</span></strong>
                    </div>
                    <div className="mb-3">
                      <CInputGroup>
                      <CFormInput
                          type="number"
                          placeholder="Height"
                          name="height"
                          value={heightValue}
                          onChange={handleHeight}
                          onWheel={(e) => e.target.blur()}
                      />
                      </CInputGroup>
                      {heightError!= '' &&(<span style={{color:'red',fontSize:14}}>{heightError}</span>)}
                    </div>
                      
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

export default UpdateChart
