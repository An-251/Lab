import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
// import { useDispatch } from 'react-redux';
// import { setUser } from '../store/authSlice'; // Tương lai

function Login() {
  // const dispatch = useDispatch();

  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    
    console.log("Logged in user:", decoded);
    alert(`Welcome, ${decoded.name}!`);
    
    // NÂNG CAO:
    // 1. Tạo một authSlice.js
    // 2. dispatch(setUser({ name: decoded.name, email: decoded.email, picture: decoded.picture }));
    // 3. Lưu token vào localStorage (dùng hook useLocalStorage của bạn)
    // 4. Điều hướng về trang Profile
  };

  const handleError = () => {
    console.log('Login Failed');
    alert('Login Failed. Please try again.');
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h2>Login/Register</h2>
      <p>Please login to manage your orchids</p>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </div>
  );
}

export default Login;