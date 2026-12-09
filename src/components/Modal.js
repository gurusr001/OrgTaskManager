import React from 'react';
import PropTypes from 'prop-types';
import ReactDOM from 'react-dom';
import Login from 'src/views/pages/login/PopupLogin';
import {ReactComponent as CrossIcon} from '../assets/images/xmark-solid.svg';

const ModalOverlay = props => {
  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black background
    zIndex: 1030,
  };

  const modalStyle = {
    backgroundColor: '#fff',
    width:'600px',
    margin:'0 auto',
    padding:'20px',
    borderRadius:'10px',
    marginTop:'10px'
  };
  const headersec={
    borderBottom:'0.5px solid #d3d3d3',
    marginBottom:'20px',
    display:'flex',
    justifyContent:'space-between',
  }
 const modalButton={
    width:'30px',
    height:'30px',
    lineHeight:'1',
    border:'none',
    background:'#fff'
 }
  const content = (
    <div>
      <div style={overlayStyle}>
        
        <div style={modalStyle}>
        <div style={headersec}>
          <h3 style={{textAlign:'center', fontWeight:700}}>Activity Management Dashboard</h3>
            <button onClick={props.onCancel} className="close-button" style={modalButton}>
            <CrossIcon fill="blue" />
            </button>
          </div>
          <Login />
          </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(content, document.getElementById('modal-hook'));
};

const Modal = props => {
  return (
    <React.Fragment>
      {props.show && <ModalOverlay {...props} />}
    </React.Fragment>
  );
};

Modal.propTypes = {
  show: PropTypes.bool,
  onCancel: PropTypes.func
};

export default Modal;



