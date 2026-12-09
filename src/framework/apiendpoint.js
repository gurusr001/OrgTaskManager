import axios from "axios"
import CryptoJS from 'crypto-js';

const hashKey= process.env.REACT_APP_SECRET_KEY;

const apiPath = process.env.REACT_APP_APIURL
// console.log(apiPath)


const decryptData = (name) => {
  const encrypted = localStorage.getItem(name);
  const decrypted = CryptoJS.AES.decrypt(encrypted, hashKey).toString(CryptoJS.enc.Utf8);
  return JSON.parse(decrypted);
}

async function newPassword(userData){
    const url = apiPath+"newpassword";
    const body ={
        user: userData
    }
    const result = await axios.post(url, body);
    return result.data
}

async function disablePreviousKpi(){
    const userData = decryptData('user_auth');
    let userInfo;
    if(userData !== null){
        userInfo= userData;
    }
    const url = apiPath+"disablekpidata/"+userInfo?.id;
    const result = await axios.get(url);
    return result.data.data;
}

async function getKPIDATA(division){
    const url = apiPath+"kpidata/"+division;
    const result = await axios.get(url);
    return result.data.data;
}

async function getActivityDetails(id){
    const url = apiPath+"activity/"+id;
    const result = await axios.get(url);
    return result.data.data;
}

async function addUpdateActivity(activityData, mode){
    const url = apiPath+"activity";
    const body ={
        activity: activityData,
        mode: mode
    }
    const result = await axios.post(url, body);
    return result.data
}
//////////////////////////////////////////////////    Chart API CRUD  START////////////////////////////////////////////////////////////
async function getLandingChart(){
    const url = apiPath+"landingchart";
    const result = await axios.get(url);
    return result.data.data;
}
async function getChartDetails(id){
    const url = apiPath+"landingchart/"+id;
    const result = await axios.get(url);
    return result.data.data;
}
async function addUpdateChart(chartData, mode){
    const url = apiPath+"landingchart";
    const body ={
        chartD: chartData,
        mode: mode
    }
    const result = await axios.post(url, body);
    return result.data
}

//////////////////////////////////////////////////    Chart API CRUD  END////////////////////////////////////////////////////////////

//////////////////////////////////////////////////    Update Activity API CRUD  START////////////////////////////////////////////////////////////
async function getLandingKPI(){
    const url = apiPath+"landingkpi";
    const result = await axios.get(url);
    return result.data.data;
}
async function getLandingKPIDetails(id){
    const url = apiPath+"landingkpi/"+id;
    const result = await axios.get(url);
    return result.data.data;
}
async function UpdateLandingKPI(kpiData, mode){
    const url = apiPath+"landingkpi";
    const body ={
        kpiD: kpiData,
        mode: mode
    }
    const result = await axios.post(url, body);
    return result.data
}

//////////////////////////////////////////////////    Update Activity API CRUD  END////////////////////////////////////////////////////////////

async function getActivityList(){
    const userData = apiUtilities.decryptData('user_auth');
    let userInfo;
    if(userData !== null){
        userInfo= userData;
    }
    const url = apiPath+"activitylist";
    const body ={
        useraccess: userInfo?.access_level,
        id: userInfo?.id,
        division: userInfo?.divisions
    }
    const result = await axios.post(url, body);
    return result.data.data;
}
async function getActivitiesStats(filter){
    const userData = apiUtilities.decryptData('user_auth');
    let userInfo;
    if(userData !== null){
        userInfo= userData;
    }
    const url = apiPath+"getActivitiesData";
    const body ={
        useraccess: userInfo?.access_level,
        id: userInfo?.id,
        filter: filter
    }
    const result = await axios.post(url, body);
    return result.data;
}
async function getOfficersActivites(filter, limitCounter, offset){
    const userData = apiUtilities.decryptData('user_auth');
    let userInfo;
    if(userData !== null){
        userInfo= userData;
    }
    const url = apiPath+"activitylist";
    const body ={
        useraccess: userInfo?.access_level,
        id: userInfo?.id,
        filter: filter,
        datalimit: limitCounter,
        offset:offset
    }
    const result = await axios.post(url, body);
    return result.data;
}
async function addUpdateUser(userData, mode){
    const url = apiPath+"user";
    const body ={
        user: userData,
        mode: mode
    }
    const result = await axios.post(url, body);
    return result.data
}
async function getUserList(){
    const url = apiPath+"users";
    const result = await axios.get(url);
    return result.data.data;
}
async function getUserDetails(id){
    const url = apiPath+"users/"+id;
    const result = await axios.get(url);
    return result.data.data;
}
async function login(username, password, captchaText){
    const url = apiPath+"login";
    const exactDateTimestamp = new Date().getTime();
    const jsonData ={
        username: username,
        password: password,
        captchaTxt: captchaText,
        hash: exactDateTimestamp
    }
    const tokenVal = CryptoJS.AES.encrypt(JSON.stringify(jsonData), hashKey).toString();
    const body ={
        token: tokenVal
    }
    
    const result = await axios.post(url, body);
    return result.data
}

// async function getCaptchaToken(){
//     // console.log(userData)
//     // console.log(mode)
//     const url = apiPath+"token";
//     const result = await axios.get(url);
//     console.log(result);
//     return result.data
// }
export const apiUtilities = {
    addUpdateUser,
    getUserList,
    getUserDetails,
    login,
    addUpdateActivity,
    getActivityList,
    getOfficersActivites,
    getActivityDetails,
    getKPIDATA,
    disablePreviousKpi,
    getActivitiesStats,
    newPassword,
    decryptData,
    getLandingChart,
    getChartDetails,
    addUpdateChart,
    getLandingKPI,
    getLandingKPIDetails,
    UpdateLandingKPI
}
