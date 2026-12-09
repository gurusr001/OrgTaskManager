import React,{useContext} from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  CCard,
  CCol,
  CContainer,
  CRow,
} from '@coreui/react'
import { apiUtilities } from 'src/framework/apiendpoint'
import { AuthContext } from '../../context/Auth.context.js'
//new imports
import StatsWidgetProgress from "src/components/StatsWidgetProgress"


const Dashboard = () => {
  const [searchparams] = useSearchParams();
  const getuserData = apiUtilities.decryptData('user_auth');
  const parseUserData = getuserData;
  const userDivision = parseUserData?.access_level === "view"  ? JSON.parse(parseUserData.divisions) : "";
  const [userData, setUserData] = React.useState(getuserData !== null && getuserData)
  const [kpiData, setkpiData] = React.useState(null);
  const { state } = useContext(AuthContext);
  const todayDate = React.useState(new Date().toISOString().split('T'))
  //const todayDate = useState(new Date().toISOString().split('T'))
  const [KPIPresentforUserDivisions,setKPIPresent] = React.useState(false);
  React.useEffect(()=>{
    if(searchparams.get("kpi") !== null){
      searchparams.delete('kpi');
    }
    apiUtilities.getKPIDATA('all').then((data)=>{
      if(data.length > 0){
          for(let j=0; j < data.length; j++){
            if(data[j].progress === 100){
              data[j].pstatus = '3'
            }else if((data[j].schedule_date < todayDate[0][0]) &&  data[j].progress < 100){
              data[j].pstatus = '1'
            }else{
              data[j].pstatus = '2'
            }
          }

         data.sort(function(a, b){return a.pstatus - b.pstatus})
          // data.sort((a, b) => {
          //   const dateA = a.schedule_date;
          //   const dateB = b.schedule_date;
          //   return dateA - dateB;
          // });
          let filterData = data.filter((item)=>item.kpi_name!="" && item.kpi_data!="");
          setkpiData(filterData)

          const divisionsInKpiData = filterData.some((item) => userDivision.includes(item.division));
          setKPIPresent(divisionsInKpiData);
      }else{
         setkpiData([])
      }
    }, error=>{
        console.log(error);
    })
    
  }, [searchparams]) 
  const renderKpiNotAddedMessage = () => {
    return (
      <div style={{position:'relative',top:'50%',transform:'translateY(250%)',borderRadius:'8px',background:'white',paddingTop:'30px',paddingBottom:'30px',textAlign:'center',width:'30%',margin:'auto',boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',fontFamily: 'Stylish Font'}}>
          <h2 style={{marginBottom:'0px'}}>KPI Not Added</h2>
      </div>
      
    );
  };
    return (
      <>
        <CContainer className='px-0'>
          <div className={`text-center m-auto`}>
            {KPIPresentforUserDivisions==false && parseUserData?.access_level != "dignitary" && (
              renderKpiNotAddedMessage()
            )}
            {kpiData != null && kpiData.length < 1 && parseUserData?.access_level == "dignitary" && (
              renderKpiNotAddedMessage()
            )}
          </div>
          <br/>
          {userDivision !== ""? (
            <CRow>
              {kpiData && kpiData.map((kpiitem, index) =>(
                <React.Fragment key={index}> 
                  {userDivision.includes(kpiitem.division) && (
                    <CCol sm={12} md={6} lg={3} key={index}>
                      <CCard className="mb-4 p-4 widgetStats">
                        <StatsWidgetProgress content={kpiitem} />
                      </CCard>
                    </CCol>
                  )}
                </React.Fragment>
              ))}
            </CRow>
          ):(
            <CRow>
              {kpiData && kpiData.map((kpiitem, index) =>(
                <React.Fragment key={index}>
                    <CCol sm={12} md={6} lg={3} key={index}>
                      <CCard className="mb-4 p-4 widgetStats">
                        <StatsWidgetProgress content={kpiitem} />
                      </CCard>
                    </CCol>
                </React.Fragment>
              ))}
            </CRow>
          )}
        </CContainer>
      </>
    )
              }



export default Dashboard
