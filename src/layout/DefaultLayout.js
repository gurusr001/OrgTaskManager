import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContent, AppFooter, AppHeader } from '../components/index';
import { apiUtilities } from 'src/framework/apiendpoint';

const DefaultLayout = () => {
  const getuserData = localStorage.getItem('user_auth');
  //console.log(getuserData)
  const [userData] = useState(getuserData !== null && apiUtilities.decryptData('user_auth'))
  
  const navigate = useNavigate();
  // let count=0;
  useEffect(()=>{
    // console.log("layout", count+1)
    if(userData.access_level === 'edit' && window.location.href.indexOf("activities") < 0){
      if(window.location.href.indexOf('changepassword') > -1){
        navigate("/changepassword", { replace: true })
      }else{
        navigate("/activities", { replace: true })
      }
      
    }
    if(userData.access_level === 'all' && window.location.href.indexOf("dashboard") > -1){
      navigate("/users", { replace: true })
    }
  },[])
  // <AppSidebar />
  return (
    <div>
      
      <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <AppHeader />
        <div className="body flex-grow-1 px-3">
          <AppContent />
        </div>
        <AppFooter />
      </div>
    </div>
  )
}

export default DefaultLayout
