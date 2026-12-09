import React, { Suspense, useContext } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './scss/style.scss'
import { AuthContext } from './context/Auth.context.js';

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
)

// console.log(navigator.cookieEnabled);
if(!navigator.cookieEnabled){
  alert("Hey, Your browser cookies are disabled, please allow them to continue.");
}
// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// Pages
const Home = React.lazy(() => import('./views/pages/Home/'))

function App() {
  const { state } = useContext(AuthContext);
  return (
    <Router>
      <Suspense fallback={loading}>
        <Routes suppressNoMatchWarning={true}>
          {!state.isLoggedIn ? (
            <>
              <Route exact path="/" name="Home Page" element={<Home />} />
              <Route path="*" name="Home" element={<Home />} />
            </>
          ) : (
            <>
            
              <Route path="*" name="Home" element={<DefaultLayout />} />
              
            </>
          )}
          
          
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App
