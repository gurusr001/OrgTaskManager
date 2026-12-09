import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CRow,
  CLink,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CAvatar,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilPeople,
} from '@coreui/icons'
import { apiUtilities } from 'src/framework/apiendpoint'
import defaultAvtar from 'src/assets/images/defaultavtar.svg'
import { format } from 'date-fns'
import Division from 'src/framework/static/division'
import UserRole from 'src/framework/static/userRole'

const Users = () => {
  const [userlist, setUserlist] = useState(null);
  // let count=0;
  useEffect(() => {
    // console.log("userlist", count+1)
    const getUserList =  async ()=>{
      await apiUtilities.getUserList().then((data)=>{
        // console.log(data);
        if(data.length > 0){
          setUserlist(data)
        }else{
          setUserlist([])
        }
      }, error=>{
          console.log(error);
      })
    }
    getUserList();
  }, [])
  const getDivisionName = (divisions, role)=>{
    if(role === 'edit'){
      const filterDivision = Division.filter((x)=> x.value === divisions);
      return filterDivision[0].name;
    }
    if(role === 'view'){
      const parseJson = JSON.parse(divisions)
      // console.log(parseJson)
      let newJson=[];
      for(let k=0; k<parseJson.length; k++){
        const filterDivision = Division.filter((x)=> x.value === parseJson[k]);
        //  console.log(filterDivision[0].name)
        newJson.push(filterDivision[0].name)
      }
      return JSON.stringify(newJson)
    }else{
      return divisions
    }
    
  }
  return (
    <CContainer>
      <div style={{display:'flex', justifyContent:'space-between'}}>
        <div>
          <h1 className="display-6">Users List</h1>
        </div>
        <div  style={{display:'flex', justifyContent:'space-between',gap:10}}>
          <div >
            <CLink
              className="float-end text-white bg-primary-blue p-2 rounded primary-link-button"
              href="/landingkpi"
              title='Landing KPI'
              style={{ whiteSpace: 'nowrap' }}
            >
              Landing KPI
            </CLink>
          </div>
          <div>
            <CLink
              className="float-end text-white bg-primary-blue p-2 rounded primary-link-button"
              href="/landingchart"
              title='Landing Chart'
              style={{ whiteSpace: 'nowrap' }}
            >
              Landing Chart
            </CLink>
          </div>
          <div>
            <CLink
              className="float-end text-white bg-primary-blue p-2 rounded primary-link-button"
              href="/users/0"
              title='Add User'
              style={{ whiteSpace: 'nowrap' }}
            >
              Add User
            </CLink>
          </div>
        </div>
      </div>

      <CCard className="mb-4">
        <CCardBody>
          <CTable align="middle" className="mb-0 border" hover responsive>
            <CTableHead color="light">
              <CTableRow>
                <CTableHeaderCell className="text-center">
                  <CIcon icon={cilPeople} />
                </CTableHeaderCell>
                <CTableHeaderCell>User</CTableHeaderCell>
                <CTableHeaderCell className="text-left">Role</CTableHeaderCell>
                <CTableHeaderCell>Divisions</CTableHeaderCell>
                <CTableHeaderCell className="text-center">Status</CTableHeaderCell>
                <CTableHeaderCell>Activity</CTableHeaderCell>
                <CTableHeaderCell>Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            {userlist != null && userlist.length > 0 && (
              <CTableBody>
                {userlist.map((item, index) => (
                  <CTableRow v-for="item in tableItems" key={index}>
                    <CTableDataCell className="text-center">
                      <CAvatar size="md" src={defaultAvtar} status={(item.status === 'enable') ? "success" : "danger"} />
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className='text-capitalize'><strong>{item.username}</strong></div>
                      <div className="small text-medium-emphasis">
                        Registered:{' '}
                        {item.date_time}
                      </div>
                    </CTableDataCell>
                    <CTableDataCell className="text-left" style={{textTransform:'capitalize'}}>
                      {(item.access_level === "view") ? UserRole[0].name : (item.access_level === "edit") ? UserRole[1].name : (item.access_level === "all") ? "Admin" : UserRole[2].name}
                    </CTableDataCell>
                    <CTableDataCell  style={{textTransform:'capitalize'}}>
                      {getDivisionName(item.divisions, item.access_level)}
                    </CTableDataCell>
                    <CTableDataCell className={`text-center ${(item.status === 'enable') ? 'text-success' : 'text-danger'}`}>
                      {item.status}
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className="small text-medium-emphasis">Last login</div>
                      <strong>{(item.last_login !== '') && format(new Date(item.last_login), "dd-MM-yyyy")}</strong>
                    </CTableDataCell>
                    <CTableDataCell>
                    {item.access_level !== 'all' && (<CLink
                        className="text-white bg-primary-blue p-2 rounded primary-link-button"
                        href={"/users/"+item.id}
                      >
                        Edit
                      </CLink> )}
                    </CTableDataCell>
                   
                  </CTableRow>
                ))}
              </CTableBody>
            )}
          </CTable>
        </CCardBody>
      </CCard>
    </CContainer>
  )
}

export default Users
