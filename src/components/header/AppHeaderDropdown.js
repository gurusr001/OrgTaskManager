import React, {useContext,useState} from 'react'
import { AuthContext } from 'src/context/Auth.context.js';
import {
  CAvatar,
  CDropdown,
  CDropdownHeader,
  CDropdownMenu,
  CDropdownToggle,
  CButton,
  CLink
} from '@coreui/react'
import {
  cilAccountLogout,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'

import avatar8 from './../../assets/images/defaultavtar.svg'
import { format } from 'date-fns'
import { apiUtilities } from 'src/framework/apiendpoint'

const AppHeaderDropdown = () => {
  const { state: ContextState, logout } = useContext(AuthContext);
  const {
    isLoginPending,
    isLoggedIn,
    loginError
  } = ContextState;
  const getuserData = apiUtilities.decryptData('user_auth');
  const [userData, setUserData] = useState(getuserData !== null ? getuserData : null)
  const logOut=()=>{
    logout();
  }
  const changePassword = () =>{

  }
  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0" caret={false}>
        <CAvatar src={avatar8} size="md" />
        
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownHeader className="bg-light py-2">
          <div>
            <p className='fw-semibold' style={{fontSize: "12px",marginBottom:'0px'}}> {userData.Designation}</p>
            {userData.last_login !== '' && (<p style={{fontSize: "12px",marginBottom:'0px'}}> Last Login: {format(new Date(userData.last_login), 'dd-MM-yyyy hh:mm')}</p>)}
          </div>
        </CDropdownHeader>
        <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
          <CLink
            color="link"
            href="/changepassword"
            className="text-decoration-none f12"
          >
            Change Password
          </CLink>
        </CButton>
        
        <CButton color="link" shape="rounded-pill" className="text-decoration-none f12" onClick={logOut}>
          <CIcon icon={cilAccountLogout} className="me-2" />
          Logout
        </CButton>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
