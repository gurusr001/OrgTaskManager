import React from 'react'
import PropTypes from 'prop-types'
import { apiUtilities } from 'src/framework/apiendpoint'
import CryptoJS from 'crypto-js';

const hashKey= process.env.REACT_APP_SECRET_KEY;
// console.log(hashKey);

export const AuthContext = React.createContext(null);

const initialState = {
  isLoggedIn: false,
  isLoginPending: false,
  loginError: null
}
let count=0;
export const ContextProvider = (props) => {
  const [state, setState] = React.useState({
    isLoggedIn: false,
    isLoginPending: false,
    loginError: null
  });
  // console.log(state)
  const userData = localStorage.getItem('user_auth');
  // console.log(JSON.parse(userData));

  const setLoginPending = (isLoginPending) => {setState({isLoginPending})};
  const setLoginSuccess = (isLoggedIn) => {setState({isLoggedIn})};
  const setLoginError = (loginError) => {setState({loginError})};
  
  React.useEffect(()=>{
    // console.log("contextAuth", count+1)
    if(userData !== null){
      setLoginSuccess(true)
    }
  }, [])
  const updateError=()=>{
    setLoginError(null);
  }

  const login = (email, password, captchaText) => {
    // console.log(email);
    setLoginPending(true);
    setLoginSuccess(false);
    setLoginError(null);
    fetchLogin( email, password, captchaText, error => {
      setLoginPending(false);
      if (!error) {
        setLoginSuccess(true);

      } else {
        setLoginError(error);
      }
    })
  }

  const logout = () => {
    setLoginPending(false);
    setLoginSuccess(false);
    setLoginError(null);
    localStorage.removeItem("user_auth");
    window.location.href = "/";
  }

  return (
    <AuthContext.Provider
      value={{
        state,
        updateError,
        login,
        logout,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
ContextProvider.propTypes = {
    children: PropTypes.any,
}

// fake login
const fetchLogin = (email, password, captchaText, callback) => {
    apiUtilities.login(email, password, captchaText).then((data)=>{
        // console.log("fetchLogin", data)
        const decrypted = JSON.parse(CryptoJS.AES.decrypt(data, hashKey).toString(CryptoJS.enc.Utf8));
        // console.log("decrypt", decrypted)
        if(decrypted.error === false){
            if(captchaText !== decrypted.cText){
              decrypted.error = true;
              decrypted.message = "Unauthorized Access";
              return callback("Unauthorized Access");
            }
            const setStorage = CryptoJS.AES.encrypt(JSON.stringify(decrypted.data), hashKey).toString();
 
            localStorage.setItem("user_auth", setStorage);
            updateLoginLogs(decrypted);
            return callback(null);
        }else{
            // setMessage(data.message)
            return callback(decrypted.message);
        }
        }, error=>{
            console.log(error);
    })
}
  
  const updateLoginLogs = async (data)=>{
    // console.log(data.data);
    data.data.logIn = true;
    data.data.user_id = data.data.id;
    await apiUtilities.addUpdateUser(data.data, "update").then(data=>{
      // console.log(data)
    }, error=>{
      console.log(error);
    })
  }