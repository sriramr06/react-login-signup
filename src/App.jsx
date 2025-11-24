import React, { useState } from 'react';
import Header from './Header';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import Popup from './Popup';
import './AuthForms.css';

function App() {
  const [currentForm, setCurrentForm] = useState('login');
  const [popup, setPopup] = useState({
    show: false,
    message: '',
    type: 'success',
    isConfirmation: false,
    onConfirm: null,
  });

  const showPopup = (message, type = 'success') => {
    setPopup({
      show: true,
      message,
      type,
      isConfirmation: false,
      onConfirm: null,
    });
  };

  const showConfirmationPopup = (message, onConfirm) => {
    setPopup({
      show: true,
      message,
      type: 'warning',
      isConfirmation: true,
      onConfirm,
    });
  };

  const closePopup = () => {
    setPopup((prev) => ({ ...prev, show: false }));
  };

  const handlePopupConfirm = () => {
    if (popup.onConfirm) {
      popup.onConfirm();
    }
    closePopup();
  };

  const switchToLogin = () => {
    setCurrentForm('login');
  };

  const switchToRegister = () => {
    setCurrentForm('register');
  };

  return (
    <div className="App">
      <Header />
      <div className="main-content">
        {currentForm === 'login' ? (
          <LoginForm
            onSwitchToRegister={switchToRegister}
            showPopup={showPopup}
          />
        ) : (
          <RegisterForm
            onSwitchToLogin={switchToLogin}
            showPopup={showPopup}
            showConfirmationPopup={showConfirmationPopup}
          />
        )}
      </div>

      <Popup
        popup={popup}
        onClose={closePopup}
        onConfirm={handlePopupConfirm}
      />
    </div>
  );
}

export default App;
