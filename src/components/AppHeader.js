import React, {useState, useContext, useEffect} from 'react'
import { createSearchParams, useNavigate, useSearchParams } from 'react-router-dom'
import {
  CContainer,
  CHeader,
  CHeaderBrand,
  CHeaderDivider,
  CHeaderNav,
  CNavLink,
  CNavItem,
  CFormSelect,
  CButton,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilHome} from '@coreui/icons'
import home from 'src/assets/images/home.png'
import { AppBreadcrumb } from './index'
import { AppHeaderDropdown } from './header/index'
import logo from 'src/assets/images/logo.png'
import Division from 'src/framework/static/division'
import { AuthContext } from 'src/context/Auth.context.js';
import { apiUtilities } from 'src/framework/apiendpoint';
import Modal from './Modal';

const AppHeader = () => {
  
  const [searchparams, setSearchparams] = useSearchParams();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { state } = useContext(AuthContext);
  const { updateError } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const getuserData = localStorage.getItem('user_auth');
  const [userData, setUserData] = useState(getuserData !== null ? apiUtilities.decryptData('user_auth') : null)
  const [userDivision, setuserDivision] = useState([])
  const [selectValue, setSelectValue] = useState("")
  
  useEffect(()=>{
    if(userData !== null && userData?.access_level === "view"){
      const divArray = JSON.parse(userData.divisions)
      let mapDivision=[]
      for(var k=0; k < divArray.length; k++){
        const findObj = Division.filter((z)=> z.value === divArray[k])
        mapDivision.push(findObj[0])
      }
      const sortedUserDivision = mapDivision.slice().sort((a, b) => a.name.localeCompare(b.name));
      setuserDivision(sortedUserDivision)
    }
  }, [searchparams])
  const filterData = (event) =>{
    if(window.location.href.indexOf('activities') > -1){
      searchparams.set('kpi', event.target.value)
      setSearchparams(searchparams)
      setSelectValue(event.target.value)     
    }else{
      navigate({
        pathname:"/activities",
        search:  createSearchParams({
          kpi: event.target.value
        }).toString()
      })
    }
    
  }
  
  const openLoginHandler = () => {
    setShowLoginModal(true);
    updateError();
  }
  const closeLoginHandler = () => setShowLoginModal(false);
  return (
    <>
      <CHeader position="sticky" className="mb-4">
        <CContainer fluid>

          <CHeaderBrand className="" to="/">
            <img src={logo} height={48} alt="Ministry " />
          </CHeaderBrand>
          {state.isLoggedIn === true ? (
            <>
              <div className="text-center m-auto relative">
                <h3 style={{textAlign:'center', fontWeight:800}}>{window.location.href.indexOf("dashboard") > -1 ? "Key Performance Indicators" : "Activity Management Dashboard"}</h3>
              </div>
              <CHeaderNav className="d-md-flex" style={{marginRight:"15px"}}>
                {userData != null && userData?.access_level === "all" &&(
                  <CNavItem className='d-none'>
                    <CNavLink href="/users">Users</CNavLink>
                  </CNavItem>
                )}
                {userData != null && (userData?.access_level === "edit" || userData?.access_level === "all") &&(
                  <CNavItem className='d-none'>
                    <CNavLink href="/activities">Activites</CNavLink>
                  </CNavItem>
                )}
              </CHeaderNav>
              {userData != null && userData?.access_level === "view" && (
                  <div className='activityDropdown'>
                    <CFormSelect 
                      name="divisions"
                      onChange={filterData}
                      defaultValue={(selectValue)}
                    >
                      <option value ="">Select Division for Monitoring</option>
                      <option value ="all">All Divisions</option>
                      {userDivision.map((item, index) =>(
                        <option value={item.value} key={index}>{item.name}</option>
                      ))}
                    </CFormSelect>
                  </div>
                )}
                {userData != null && (userData?.access_level !== "edit" && userData?.access_level !== "all" && (window.location.href.indexOf('dashboard') > -1 == false)) &&(
                  <CHeaderNav className="d-md-flex" style={{marginLeft:"15px"}}>
                      <CNavItem>
                        <a href="/dashboard" className="text-center text-decoration-none" style={{textAlign:'center', color:'#333333'}}>
                          <img src={home} height={30} alt="Home" />
                          <div style={{fontSize:'10px'}}>HOME</div>
                        </a>
                      </CNavItem>
                  
                  </CHeaderNav>
                )}
              <CHeaderNav className="ms-3">
                <AppHeaderDropdown />
              </CHeaderNav>
            </>
          ) : (
            <>
              <CHeaderNav className="d-md-flex mx-auto text-center">
                <h3 style={{textAlign:'center', fontWeight:800}}>Activity Management Dashboard</h3>
              </CHeaderNav>
              <CHeaderNav className="ms-3">
                
              <CButton color="primary" onClick={openLoginHandler}>Login</CButton>
              </CHeaderNav>
            </>
          )}
        </CContainer>
        <CHeaderDivider hidden />
        <CContainer fluid hidden>
          <AppBreadcrumb />
        </CContainer>
      </CHeader>
     
      <Modal   
          show={showLoginModal}
          onCancel={closeLoginHandler}
          footer={<button onClick={closeLoginHandler}>CLOSE</button>}
        />
      
      
    </>
  )
}

export default AppHeader

