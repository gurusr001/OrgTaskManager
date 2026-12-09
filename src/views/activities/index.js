import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import {
    CContainer,
    CRow,
    CCol,
    CLink,
    CCard,
    CCardBody,
    CTable,
    CTableHead,
    CTableRow,
    CTableHeaderCell,
    CTableBody,
    CTableDataCell,
    CProgress,
    CPagination,
    CPaginationItem,
    CFormSelect
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilDelete,cilCopy,cilPencil} from '@coreui/icons'
import { apiUtilities } from 'src/framework/apiendpoint'
import Division from 'src/framework/static/division'
import { format } from 'date-fns'
import ExportExcel from 'src/Excelexport'
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'

const monthArray = [
    {"name":"All", "value":""},
    {"name":"January", "value":"01"},
    {"name":"February", "value":"02"},
    {"name":"March", "value":"03"},
    {"name":"April", "value":"04"},
    {"name":"May", "value":"05"},
    {"name":"June", "value":"06"},
    {"name":"July", "value":"07"},
    {"name":"August", "value":"08"},
    {"name":"September", "value":"09"},
    {"name":"October", "value":"10"},
    {"name":"November", "value":"11"},
    {"name":"December", "value":"12"}
]

const progressArray=[
    {"name":"All", "value":"all"},
    {"name":"Completed","value":100},
    {"name":"Ongoing","value":0},
];
const titleArray=[
    {"name":"Division", "value":"division"},
    {"name":"Activity","value":"name"},
    {"name":"Schedule Date","value":"schedule_date"},
    {"name":"Revised Date","value":"revised_date"},
    {"name":"Date Revisions","value":"count"},
    {"name":"Progress","value":"progress"},
    {"name":"Created Date","value":"creation_date"},
];
let getActivitydata;
const Activites = () => { 
    const defaultYear = 2021;
    const year = (new Date()).getFullYear();
    const calcYear =  year - defaultYear;
    const years = Array.from(new Array((calcYear < 1) ? 1 : calcYear),( val, index) => index + year);
    const [searchparams, setSearchparams] = useSearchParams();
    const getuserData = apiUtilities.decryptData('user_auth');
    const [progressValue, setProgressValue] = useState('');
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(3);

    const [activitylist, setActvitylist] = useState(null);
    const [totalCount, settotalCount] = useState([]);
    const [userData, setUserData] = useState(getuserData !== null && getuserData)
    const [completeTask, setcompleteTask] = useState(0)
    const [delayedTask, setdelayedTask] = useState(0)
    const [inProgress, setinProgress] = useState(0)
    const [totaltaskCount, setTotalTaskCount] = useState(0)
    const [selectedMonth, setSelectedMonth] = useState("")
    const todayDate = useState(new Date().toISOString().split('T'))
    const [filterData,setFilterData] = useState(null);
    const [sortByName,setSortByName] =useState('');
    const [orderByVal,setOrderByVal] = useState('ASC');
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = new Date().getFullYear();
    useEffect(() => {
        let yearStr= currentYear.toString();
        if(searchparams.get('year')==null && yearStr){
            searchparams.set('year',yearStr)
            setSearchparams(searchparams)
        }
        let monthStr= currentMonth.toString();
        if(searchparams.get('month')==null && monthStr){
            setSelectedMonth(monthStr)
            searchparams.set('month',monthStr)
            setSearchparams(searchparams)
        }
        if(searchparams.get('kpi')){
            setPage(0);
            setProgressValue('');
            settotalCount([]);
            setFilterData(null)
        }
        getActivitydata = (filterValue, daterange)=>{
            apiUtilities.getOfficersActivites(filterValue, 3, 0).then((data)=>{
               const activityData = data.data;
               let actList;
               if(searchparams.get('month') !== null && searchparams.get('month') !== ''){
                    actList = activityData.filter((x)=>(x.schedule_date > format(new Date(daterange.lastMonthEndDate), 'yyyy-MM-dd') && x.schedule_date <= format(new Date(daterange.currentMonthEndDate), 'yyyy-MM-dd')) || (x.progress < 100 && x.creation_date < format(new Date(daterange.currentMonthEndDate), 'yyyy-MM-dd')))
               }
               else{
                    actList = activityData.filter((x)=>x.creation_date < format(new Date(daterange.currentMonthEndDate), 'yyyy-MM-dd') || (x.progress < 100 && x.creation_date < format(new Date(daterange.currentMonthEndDate), 'yyyy-MM-dd')));
               }
               setTotalTaskCount(actList.length);
               if(actList.length > 0){
                   const finished = actList.filter((x)=>x.progress === 100);
                   const delayed = actList.filter((y)=>((y.schedule_date < todayDate[0][0]) && y.progress < 100));
                   const underProgress = actList.filter((z)=>(z.schedule_date >= todayDate[0][0]) && z.progress < 100);
                   setcompleteTask(finished.length)
                   setinProgress(underProgress.length)
                   setdelayedTask(delayed.length)
    
                   setActvitylist(actList)                
                   let countArray=[];
                   for(var m=0; m<actList.length/3; m++){
                       countArray.push(m);
                   }
                   settotalCount(countArray)
               }else{
                   setActvitylist([])
                   setcompleteTask(0)
                   setinProgress(0)
                   setdelayedTask(0)
               }
               }, error=>{
                   console.log(error);
               })     
        }
        if(userData?.access_level === "view" || userData?.access_level === "edit"){
        
            let filterValue = []
            if(userData?.access_level === "view"){
                filterValue = (searchparams.get("kpi") !== null && searchparams.get("kpi") !== 'all') ? searchparams.get("kpi") : JSON.parse(userData.divisions)
            }
            else{
                const splitDivision = userData.divisions.split(" ");
                const stringifyData= JSON.stringify(splitDivision);
                filterValue = (searchparams.get("kpi") !== null && searchparams.get("kpi") !== 'all') ? searchparams.get("kpi") : JSON.parse(stringifyData)

            }
            const tdate = new Date(todayDate[0][0]);
            let getDates;
            if(searchparams.get('month') !== null && searchparams.get('month') !== ''){
                let foramtedDate =format(new Date(tdate), 'yyyy-MM-dd').split('-');
                foramtedDate[1] = searchparams.get('month');
                foramtedDate[0] = (searchparams.get('year') !== undefined && searchparams.get('year') !== null) ? searchparams.get('year') : year;
        
                getDates =  endOfMonth(new Date(foramtedDate[0]+"-"+foramtedDate[1]+"-"+foramtedDate[2]));   
            }else{
                getDates =  endOfMonth(tdate)
            }
            
            getActivitydata(filterValue, getDates)
            
        }else{
            apiUtilities.getActivityList('all').then((data)=>{
            if(data.length > 0){
                const finished = data.filter((x)=>x.progress === 100);
                const delayed = data.filter((y)=>(y.schedule_date < todayDate[0][0]) && y.progress < 100);
                const underProgress = data.length - (finished.length + delayed.length);
                setcompleteTask(finished.length)
                setinProgress(underProgress)
                setdelayedTask(delayed.length)
                setActvitylist(data) 
                setTotalTaskCount(data.length);               
                let countArray=[];
                for(var m=0; m<data.length/3; m++){
                    countArray.push(m);
                }
                settotalCount(countArray)
            }else{
                setActvitylist([])
            }
            }, error=>{
                console.log(error);
            })    
        }
        
    }, [searchparams])
    
    function endOfMonth(date)
    {   
        const mjson = {
            lastMonthEndDate : new Date(date.getFullYear(), date.getMonth() + 0, 0),
            currentMonthEndDate : new Date(date.getFullYear(), date.getMonth() + 1, 0)
        }
        return mjson;
    
    }
    const changePage =(pagenum)=>{
        setPage(pagenum);
        
    }
    const deleteActivitiy =(id)=>{
        let text = "This action will not undo. Still want to continue?"
        if(window.confirm(text) === true){
            let formdata = {
                activity_id: id
            }         
            apiUtilities.addUpdateActivity(formdata, "delete").then((data)=>{
                window.location.reload();
                
            }, error=>{
                    console.log(error);
            })
        }
    }
    const handleProgressBy = event =>{
        setPage(0)
        setProgressValue(event.target.value);
        let dataList;
        if(event.target.value==100){
            dataList =activitylist.filter((x=>x.progress ==event.target.value))
            let countArray=[];
            for(var m=0; m<dataList.length/3; m++){
                countArray.push(m);
            }
            settotalCount(countArray)
            setFilterData(dataList);
        }
        if(event.target.value ==0){
            dataList =activitylist.filter((x=>x.progress !== 100))
            let countArray=[];
            for(var m=0; m<dataList.length/3; m++){
                countArray.push(m);
            }
            settotalCount(countArray)
            setFilterData(dataList);
        }
        if(event.target.value=='all'){
            let countArray=[];
            for(var m=0; m<activitylist.length/3; m++){
                countArray.push(m);
            }
            settotalCount(countArray)
            setFilterData(null);
        }
        
    }
    const handleOrderBy = (event) => {
        const sortBy = event.target.value;
        setOrderByVal(sortBy);
        getSortData(sortByName,sortBy)
    }
    const handleSortBy = (event) => {
        setSortByName(event.target.value);
        let sortName=event.target.value;
        getSortData(sortName,orderByVal)
    }

    const getSortData = (sortName,sortOrder) =>{
        const stableKey = 'stableSortKey';
        let sortedData = filterData !==null ? [...filterData] : [...activitylist];
        if(sortOrder=='ASC' && sortName!=''){
            // Add a stable key to each item to ensure stability during sorting
            sortedData = sortedData.map((item, index) => ({ ...item, [stableKey]: index }));

            // Sort first by the stable key (ensures stability)
            sortedData.sort((a, b) => a[stableKey] - b[stableKey]);

            // Then, sort by the desired sorting key
            if (sortName === 'division') {
                sortedData = sortedData.sort((a, b) => a.division.localeCompare(b.division));
            }
            if (sortName === 'name') {
                sortedData = sortedData.sort((a, b) => a.name.localeCompare(b.name));
            }
            if (sortName === 'schedule_date') {
                sortedData = sortedData.sort((a, b) => new Date(a.schedule_date) - new Date(b.schedule_date));
            }
            if (sortName === 'revised_date') {
                sortedData = sortedData.sort((a, b) => new Date(a.revised_date) - new Date(b.revised_date));
            }
            if (sortName === 'count') {
                sortedData = sortedData.sort((a, b) => a.count - b.count);
            }
            if (sortName === 'progress') {
                sortedData = sortedData.sort((a, b) => a.progress - b.progress);
            }
            if (sortName === 'creation_date') {
                sortedData = sortedData.sort((a, b) => new Date(a.creation_date) - new Date(b.creation_date));
            }
            // Add more sorting options for other keys if needed
            if(filterData !==null){
                setFilterData(sortedData);
            }else{
                setActvitylist(sortedData);
            }
            
        }else{
            sortedData = sortedData.map((item, index) => ({ ...item, [stableKey]: index }));

            // Sort first by the stable key (ensures stability)
            sortedData.sort((a, b) => a[stableKey] - b[stableKey]);

            // Then, sort by the desired sorting key
            if (sortName === 'division') {
                sortedData = sortedData.sort((a, b) => b.division.localeCompare(a.division));
            }
            if (sortName === 'name') {
                sortedData = sortedData.sort((a, b) => b.name.localeCompare(a.name));
            }
            if (sortName === 'schedule_date') {
                sortedData = sortedData.sort((a, b) => new Date(b.schedule_date) - new Date(a.schedule_date));
            }
            if (sortName === 'revised_date') {
                sortedData = sortedData.sort((a, b) => new Date(b.revised_date) - new Date(a.revised_date));
            }
            if (sortName === 'count') {
                sortedData = sortedData.sort((a, b) => b.count - a.count);
            }
            if (sortName === 'progress') {
                sortedData = sortedData.sort((a, b) => b.progress - a.progress);
            }
            if (sortName === 'creation_date') {
                sortedData = sortedData.sort((a, b) => new Date(b.creation_date) - new Date(a.creation_date));
            }
            // Add more sorting options for other keys if needed
            if(filterData !==null){
                setFilterData(sortedData);
            }else{
                setActvitylist(sortedData);
            }
        }
    }
    const handleMonthChange = event =>{
        setSelectedMonth(event.target.value)
        setProgressValue('');
        settotalCount([]);
        setFilterData(null);
        setPage(0);
        searchparams.set('month',event.target.value)
        setSearchparams(searchparams)
    }
    const handleYearChange = event =>{
        searchparams.set('year',event.target.value)
        setProgressValue('');
        settotalCount([]);
        setFilterData(null);
        setPage(0);
        setSearchparams(searchparams)
    }
    const getMonthName = () =>{
        const getName = monthArray.filter((m)=>m.value === selectedMonth);
        return getName[0].name
    }
    
    const truncateText=(text)=> {
        let maxLength=30;
        if (text.length > maxLength) {
            return text.substring(0, maxLength) + '...';
        }
        return text;
    }
    return (
        <CContainer>
            {(userData != null && (userData?.access_level === "edit" || userData?.access_level === "view")) && (
                <CRow className='mb-5'>
                    <CCol xs="12" md="3">
                        <div className='bg-info p-3 rounded text-white'>
                            <h2 className='mb-1'><strong>{totaltaskCount}</strong></h2>
                            <h5 className='mb-0'>Total {userData?.access_level !== "edit" && "for the month"}</h5>
                        </div>
                    </CCol>
                    <CCol xs="12" md="3">
                        <div className='bg-success p-3 rounded text-white'>
                            <h2 className='mb-1'><strong>{completeTask}</strong></h2>
                            <h5 className='mb-0'>Completed</h5>
                        </div>
                    </CCol>
                    <CCol xs="12" md="3">
                        <div className='bg-warning p-3 rounded text-white'>
                            <h2 className='mb-1'><strong>{inProgress}</strong></h2>
                            <h5 className='mb-0'>In Progress</h5>
                        </div>
                    </CCol>
                    <CCol xs="12" md="3">
                        <div className='bg-danger p-3 rounded text-white'>
                            <h2 className='mb-1'><strong>{delayedTask}</strong></h2>
                            <h5 className='mb-0'>Delayed</h5>
                        </div>
                    </CCol>
                </CRow>
            )}
            <div style={{display:'flex',justifyContent:'space-between'}}>
                <div>

                    {(userData != null) && (
                        <div className="mb-3 d-flex  justify-content-start">
                            <CFormSelect 
                                name="month"
                                aria-label="Select Month"
                                style={{width:"150px", marginRight:"15px"}}
                                onChange={handleMonthChange}
                                value={searchparams.get('month') || ''}
                            >
                                <option hidden value="">{searchparams.get('month')!= null ?'All':'Select Month'}</option>
                                {monthArray.map((month,index)=>(
                                    <option value={month.value} key={index}>{month.name}</option>
                                ))}
                            </CFormSelect>
                            <CFormSelect 
                                name="year"
                                aria-label="Select Year"
                                style={{width:"150px", marginRight:"15px"}}
                                onChange={handleYearChange}
                                value={searchparams.get('year') || ''}
                            >
                                <option hidden value="">Select Year</option>
                                {years.map((year,index)=>(
                                    <option value={year} key={index}>{year}</option>
                                ))}
                            </CFormSelect>
                            <CFormSelect 
                                style={{width:"150px", marginRight:"10px"}}
                                onChange={handleProgressBy}
                                value={progressValue}
                            >
                                <option hidden >Task Progress</option>
                                {progressArray.map((x,index)=>(
                                    <option value={x.value} key={index}>{x.name}</option>
                                ))}
                            </CFormSelect>
                            <CFormSelect 
                                style={{width:"160px", marginRight:"10px"}}
                                onChange={handleSortBy}
                            >
                                <option hidden value="">Sort By</option>
                                {titleArray.map((x,index)=>(
                                    <option value={x.value} key={index}>{x.name}</option>
                                ))}
                            </CFormSelect>
                            <CFormSelect 
                                style={{width:"150px", marginRight:"10px"}}
                                onChange={handleOrderBy}
                            >
                                {/* <option hidden value="">Order By</option> */}
                                <option value='ASC' key={1}>Ascending</option>
                                <option value='DSC' key={2}>Descending</option>
                            
                            </CFormSelect>
                        
                            <ExportExcel excelData={filterData!=null ? filterData:activitylist} fileName={"activityReport"} />
                        </div>
                    )}
                </div>
                <div>
                    {(userData != null) && (
                        <div className="mb-3 d-flex  justify-content-end">
                            {(userData != null && userData?.access_level === "edit") && (
                                <CLink
                                    className="float-end text-white bg-info p-2 rounded primary-link-button"
                                    href="/activities/0"
                                    title='Create New Activity'
                                    style={{lineHeight:2.5}}
                                >
                                    Add Activity
                                </CLink>
                            )}
                            
                        </div>
                    )}
                </div>
            </div>
            <CCard className="mb-4">
                <CCardBody>
                    <CTable align="middle" className="mb-0 border" cellPadding={5} hover responsive>
                        <CTableHead color="light">
                            <CTableRow>
                                <CTableHeaderCell>Division</CTableHeaderCell>
                                <CTableHeaderCell>Activity</CTableHeaderCell>
                                <CTableHeaderCell>Start Date</CTableHeaderCell>
                                <CTableHeaderCell>End Date</CTableHeaderCell>
                                <CTableHeaderCell>Progress</CTableHeaderCell>
                                {(userData != null && userData?.access_level === "edit") && (
                                    <>
                                        <CTableHeaderCell className="text-left">Action</CTableHeaderCell>
                                    </>
                                )}
                               
                            </CTableRow>
                        </CTableHead>
                        {filterData==null && activitylist != null && activitylist.length > 0 && (
                        <CTableBody>
                            {activitylist.slice(parseInt(page * rowsPerPage), parseInt(page * rowsPerPage + rowsPerPage)).map((item, index) => {
                                const filterDivision = Division.filter((x)=>x.value === item.division)
                                return (
                                <CTableRow v-for="item in tableItems" className={`${(userData != null && item.mark_kpi === 'on') && "bg-secondary"}`} key={index}>
                                    <CTableDataCell className="text-left">
                                        {(userData?.access_level !== "all") ? filterDivision[0].name : filterDivision[0].name}
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left text-truncate">
                                        <a data-tooltip-id={"activity-name"+index} data-for='global'>
                                            {truncateText(item.name)}
                                        </a>
                                        <Tooltip id={"activity-name"+index} aria-haspopup='true' >
                                            <div className='tooltip-content'>
                                                <span>{item.name}</span>   
                                            </div>
                                            
                                        </Tooltip>
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left">
                                        {(item.creation_date !== "0000-00-00" && item.creation_date !== "") ? format(new Date(item.creation_date), "dd-MM-yyyy") : "-"}
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left">
                                        <a data-tooltip-id={"my-tooltip"+index} data-for='global'>
                                             {format(new Date(item.schedule_date), "dd-MM-yyyy")}
                                        </a>
                                        <Tooltip id={"my-tooltip"+index} aria-haspopup='true' >
                                            <div className='d-flex flex-column align-items-start'>
                                                <span><strong>Revised Date :</strong> {(item.revised_date !== "0000-00-00" && item.revised_date !== "") ? format(new Date(item.revised_date), "dd-MM-yyyy") : "-"}</span>
                                                <span><strong>Date Revisions :</strong>  {item.count}</span>
                                                <span><strong>Last Updated Date :</strong>  {(item.update_date !== "0000-00-00" && item.update_date !== "") ? format(new Date(item.update_date), "dd-MM-yyyy") : "-"} </span>
                                            </div>
                                            
                                        </Tooltip>
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left">
                                        <div className="text-medium-emphasis">{item.title}</div>
                                        <small className={`text-left ${(item.progress === 100 && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "text-success" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100) ) ? "text-danger" : "text-warning"}`}>
                                            {(item.progress === 100  && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "Completed" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100)) ? "Delayed" : "Progress"}
                                        </small><br/>
                                        <strong>
                                         {item.progress}% &nbsp;
                                        </strong>
                                        <CProgress thin className="mt-2" color={(item.progress === 100 && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "success" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100)) ? "danger" : "warning"} value={item.progress} />
                                    </CTableDataCell>
                                    {(userData != null && userData?.access_level === "edit") && (
                                        <>
                                            <CTableDataCell className=''>
                                                <CLink
                                                    className="m-1"
                                                    href={"/activities/"+item.id}
                                                >
                                                    <CIcon icon={cilPencil} size="lg" className="text-success" />
                                                </CLink>
                                                <CLink
                                                    className="m-1"
                                                    href={"/activities/"+item.id+"?c=1"}
                                                >
                                                    <CIcon icon={cilCopy} size="lg" className="text-info" />
                                                </CLink>
                                                <CLink
                                                    className="m-1"
                                                    href="#"
                                                    onClick={()=>deleteActivitiy(item.id)}
                                                >
                                                    <CIcon icon={cilDelete} size="lg" className="text-danger" />
                                                </CLink>
                                            </CTableDataCell>
                                        </>
                                    )}      
                                                         
                                </CTableRow>
                                )
                                    
                            })}
                        </CTableBody>
                        )}
                        {filterData != null && filterData.length > 0 && (
                        <CTableBody>
                            {filterData.slice(parseInt(page * rowsPerPage), parseInt(page * rowsPerPage + rowsPerPage)).map((item, index) => {
                                const filterDivision = Division.filter((x)=>x.value === item.division)
                                return (
                                <CTableRow v-for="item in tableItems" className={`${(userData != null && item.mark_kpi === 'on') && "bg-secondary"}`} key={index}>
                                    <CTableDataCell className="text-left">
                                        {(userData?.access_level !== "all") ? filterDivision[0].name : filterDivision[0].name}
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left text-truncate">
                                        <a data-tooltip-id={"activity-name"+index} data-for='global'>
                                            {truncateText(item.name)}
                                        </a>
                                        <Tooltip id={"activity-name"+index} aria-haspopup='true'>
                                            <div className='tooltip-content'>
                                                <span>{item.name}</span>   
                                            </div>
                                            
                                        </Tooltip>
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left">
                                        {(item.creation_date !== "0000-00-00" && item.creation_date !== "") ? format(new Date(item.creation_date), "dd-MM-yyyy") : "-"}
                                    </CTableDataCell>
                                    <CTableDataCell className="text-left">
                                        <a data-tooltip-id={"my-tooltip"+index} data-for='global'>
                                             {format(new Date(item.schedule_date), "dd-MM-yyyy")}
                                        </a>
                                        <Tooltip id={"my-tooltip"+index} aria-haspopup='true' >
                                            <div className='d-flex flex-column align-items-start'>
                                                <span><strong>Revised Date :</strong> {(item.revised_date !== "0000-00-00" && item.revised_date !== "") ? format(new Date(item.revised_date), "dd-MM-yyyy") : "-"}</span>
                                                <span><strong>Date Revisions :</strong>  {item.count}</span>
                                                <span><strong>Last Updated Date :</strong>  {(item.update_date !== "0000-00-00" && item.update_date !== "") ? format(new Date(item.update_date), "dd-MM-yyyy") : "-"} </span>
                                            </div>
                                            
                                        </Tooltip>
                                    </CTableDataCell>   
                                    <CTableDataCell className="text-left">
                                        <div className="text-medium-emphasis">{item.title}</div>
                                        <small className={`text-left ${(item.progress === 100 && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "text-success" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100) ) ? "text-danger" : "text-warning"}`}>
                                            {(item.progress === 100  && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "Completed" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100)) ? "Delayed" : "Progress"}
                                        </small><br/>
                                        <strong>
                                         {item.progress}% &nbsp;
                                        </strong>
                                        <CProgress thin className="mt-2" color={(item.progress === 100 && format(new Date(item.update_date), "yyyy-MM-dd") <= item.schedule_date) ? "success" : ((item.schedule_date < todayDate[0][0] && item.progress < 100) || (item.update_date > item.schedule_date && item.progress === 100)) ? "danger" : "warning"} value={item.progress} />
                                    </CTableDataCell>
                                    {(userData != null && userData?.access_level === "edit") && (
                                        <>
                                            <CTableDataCell className=''>
                                                <CLink
                                                    className="m-1"
                                                    href={"/activities/"+item.id}
                                                >
                                                    <CIcon icon={cilPencil} size="lg" className="text-success" />
                                                </CLink>
                                                <CLink
                                                    className="m-1"
                                                    href={"/activities/"+item.id+"?c=1"}
                                                >
                                                    <CIcon icon={cilCopy} size="lg" className="text-info" />
                                                </CLink>
                                                <CLink
                                                    className="m-1"
                                                    href="#"
                                                    onClick={()=>deleteActivitiy(item.id)}
                                                >
                                                    <CIcon icon={cilDelete} size="lg" className="text-danger" />
                                                </CLink>
                                            </CTableDataCell>
                                        </>
                                    )}      
                                                           
                                </CTableRow>
                                )
                                    
                            })}
                        </CTableBody>
                        )}
                         
                    </CTable>
                    {(filterData==null && activitylist && activitylist.length==0) && (
                        <div style={{textAlign:'center',marginTop:20,fontWeight:600}}>No Record Found</div>
                    )}
                    {(activitylist && filterData && filterData.length==0) && (
                        <div style={{textAlign:'center',marginTop:20,fontWeight:600}}>No Record Found</div>
                    )}
                    {(activitylist != null && activitylist.length > 0) && totalCount.length > 1 && (
                        <div className='mt-4 float-end'>
                            <CPagination size="sm" aria-label="Page navigation example">
                                {totalCount.length>4 && (
                                    <CPaginationItem onClick={() => setPage(0)} className={`mx-1`}>
                                        First
                                    </CPaginationItem>
                                )}
                                {totalCount.length>4 && totalCount.includes(page - 1) && <CPaginationItem onClick={() => {
                                    setPage(page - 1);
                                   
                                }}>Previous</CPaginationItem>
                                }
                                {totalCount.length>4 && totalCount.map((item, key) => {
                                    // Calculate the range of pages to display
                                    const startRange = Math.max(0, page - 2);
                                    const endRange = Math.min(totalCount.length - 1, startRange + 4);
                                    // Only render the page item if it's within the range
                                    if (key >= startRange && key <= endRange) {
                                        return (
                                                <CPaginationItem
                                                    className={`cursor-pointer mx-1 ${key === page ? 'active' : ''}`}
                                                    key={key}
                                                    onClick={() => changePage(key)}
                                                >
                                                    {key + 1}
                                                </CPaginationItem>
                                            );
                                    }
                                        // }else if ((key === startRange - 1 && startRange > 0) || (key === endRange + 1 && endRange < totalCount.length - 1)) {
                                        //     return <span style={{ color: 'blue' }} key={key}>...</span>;
                                        // }
                                        return null;
                                })}
                                {totalCount.length<5 && totalCount.map((item, key)=>(
                                    <CPaginationItem className={`cursor-pointer mx-1 ${key === page ? 'active' : ''}`} key={key} onClick={()=>changePage(key)}>{key+1}</CPaginationItem>
                                ))}
                                {totalCount.length>4 && totalCount.includes(page + 1) && <CPaginationItem className={`mx-1`} onClick={() => {
                                    setPage(page + 1);
                                   
                                }}>Next</CPaginationItem>
                                }
                                {totalCount.length>4 && totalCount.length > 0 && (
                                    <CPaginationItem onClick={() => setPage(totalCount.length - 1)}>
                                        Last
                                    </CPaginationItem>
                                )}
                            </CPagination>
                        </div>
                    )}
                </CCardBody>
            </CCard>
        </CContainer>
        
    )
}

export default Activites
