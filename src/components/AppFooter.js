import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter>
      <div>
        <span className="ms-1 d-none">&copy; {(new Date().getFullYear())}.</span>
      </div>
      <div className="ms-auto" style={{fontSize:'14px'}}>
        <span className="me-1">Designed and Developed By</span>
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
