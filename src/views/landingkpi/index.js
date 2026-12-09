import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCol,
  CButton,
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
import {
  cilArrowLeft,
  cilPlus,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { apiUtilities } from 'src/framework/apiendpoint'

const KPIList = () => {
    const [kpiList,setkpiList] = React.useState(null);
    useEffect(() => {
      const getList =  async ()=>{
        await apiUtilities.getLandingKPI().then((data)=>{
          if(data.length > 0){
            setkpiList(data)
          }else{
            setkpiList([])
          }
        }, error=>{
            console.log(error);
        })
      }
      getList();
    }, [])

    const deleteKPI =(id)=>{
      let text = "This action will not undo. Still want to continue?"
      if(window.confirm(text) === true){
          let formdata = {
              id: id
          }         
          apiUtilities.UpdateLandingKPI(formdata, "delete").then((data)=>{
              // console.log(data)
              window.location.reload();
              
          }, error=>{
                  console.log(error);
          })
      }
  }
  return (
    <CContainer>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:15}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:20}}>
          <h1 className="display-6">KPI List</h1>
          {(kpiList!=null && kpiList.length<4) &&(
            <CLink
              className="float-end text-white bg-primary-blue p-2 rounded"
              href="/landingkpi/0"
              title='Create KPI'
            >
              <CIcon icon={cilPlus} />
            </CLink>
          )}
        </div>
        <div>
          <CButton color="link" shape="rounded-pill" className="text-decoration-none" >
            <CLink
              color="link"
              href="/users"
              className="text-decoration-none"
            >
              <CIcon icon={cilArrowLeft} className="me-2" />
              Back to Home
            </CLink>
          </CButton>
          
        </div>
      </div>
      <CCard className="mb-4">
        <CCardBody>
          <CTable align="middle" className="mb-0 border" hover responsive>
            <CTableHead color="light">
              <CTableRow>
                <CTableHeaderCell>S.No.</CTableHeaderCell>
                <CTableHeaderCell>KPI Name</CTableHeaderCell>
                <CTableHeaderCell className="text-left">KPI Value</CTableHeaderCell>
                <CTableHeaderCell>Release Date</CTableHeaderCell>
                <CTableHeaderCell>Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            {kpiList != null && kpiList.length > 0 && (
              <CTableBody>  
                {kpiList.map((item, index) => (
                  <CTableRow v-for="item in tableItems" key={index}>
                    <CTableDataCell>
                      <div><strong>{index+1}</strong></div>
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className='text-capitalize'><strong>{item.kpiname}</strong></div>
                    </CTableDataCell>
                    <CTableDataCell className="text-left" style={{textTransform:'capitalize'}}>
                      {item.kpivalue}
                    </CTableDataCell>
                    <CTableDataCell  style={{textTransform:'capitalize'}}>
                    {item.releasedate}
                    </CTableDataCell>
                   
                    <CTableDataCell>
                    {item.access_level !== 'all' && (
                      <>
                        <CLink
                          className="text-white bg-primary-blue p-2 rounded primary-link-button"
                          href={"/landingkpi/"+item.id}
                        >
                          Edit
                        </CLink> 
                        <CLink
                            className="text-white bg-danger p-2 rounded primary-link-button m-2"
                            href="#"
                            onClick={()=>deleteKPI(item.id)}
                        >
                          Delete
                        </CLink>
                      </>
                    )}
                    </CTableDataCell>
                   
                  </CTableRow>
                ))}
                
              </CTableBody>
            )}
            {kpiList && kpiList.length==0 && (
                <CTableBody> 
                    <CTableRow v-for="item in tableItems">
                      <CTableDataCell className="text-center" style={{textTransform:'capitalize'}} colSpan="5">
                        No Record Found
                      </CTableDataCell>
                    </CTableRow>
                </CTableBody>
            )}
          </CTable>
        </CCardBody>
      </CCard>
    </CContainer>
  )
}

export default KPIList
