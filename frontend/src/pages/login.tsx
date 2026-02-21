import { useGoogleLogin } from "@react-oauth/google";
import {FcGoogle} from "react-icons/fc";
import { PiSignInBold } from "react-icons/pi";
import { FaApple } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login() {

    const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log("Login SucCess! Access Token: ", tokenResponse.access_token);

      try {
        const res = await axios.post("http://localhost:8000/auth/google", {
          credential: tokenResponse.access_token,
        });

        sessionStorage.setItem("token", res.data.access_token);
        sessionStorage.setItem("user_name", res.data.full_name);
        console.log("BACKEND RESPONSE:", res.data);
        alert(`Welcome, ${res.data.full_name}! Login Complete.`);

        Navigate("/dashboard")

      } catch (error) {
        console.error("Backend Logic Failed: ", error);
        alert("Login Failed on the server");
      }
    },

    onError: () => {
      console.log("Error during Lon");
    }
  });

  const devLogin = () => {
  // 1. Set Fake Session Data
  sessionStorage.setItem("token", "DEV_TOKEN_123");
  sessionStorage.setItem("user_name", "Developer Mode");
  
  // 2. Force Redirect
  navigate("/dashboard");
};
  
  const baseButtonStyle = {
    display:'flex',
          alignItems:'center',
          justifyContent:'center',
          width: '100%',
          padding:'12px',
          color:'black',
          backgroundColor:'white',
          border:'none',
          borderRadius:'8px',
          fontSize:'16px',
          fontWeight:'500',
          cursor:'pointer',
          marginBottom:'16px',
          transition:'background-color 0.2s'
  }

  const googleButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: 'white',
    color:'black',
  }

  const appleButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: 'black',
    color: 'white',
  }

  return (
    // The main background
    <div style={{
      display:'flex',
      justifyContent:'center',
      height:'100vh',
      width:'100vw',
      alignItems:'center',
      backgroundColor:'black',
      backgroundImage:'radial-gradient(circle at 50% 50%, #1a1a1a 0%, #000000 100%)',
      color:'white',
      fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', 
    }}>
      {/*The card*/}
      <div style={{
        backgroundColor: "#111",
        border: "1px solid #333",
        borderRadius: '16px',
        padding: '40px',
        width: '400px',
        textAlign: 'center',
        boxShadow: '0 0 30px rgba(212, 175, 55, 0.25), 0 10px 40px rgba(0, 0, 0, 0.5)',
      }}>
        {/*Top Icon*/}
        <div style={{
          display:'inline-flex',
          justifyContent:'center',
          alignItems:'center',
          width:"60px",
          height:'60px',
          borderRadius:'50%',
          border:'1px solid #D4AF37',
          color:'#D4AF37',
          marginBottom:'20px',
          backgroundColor:'rgba(212, 175, 55, 0.1)',
        }}>
          <PiSignInBold size={28}/>
        </div>

        {/*Title*/}
        <h1 style={{
          fontSize: '28px',
          fontWeight: '600',
          marginBottom: '8px',
        }}>
          Velox OMS Portal
        </h1>
        <p style={{
          fontSize: '14px',
          color:'#888',
          marginBottom:'32px',
        }}>
          Enterprise Order Management System
        </p>
        
        {/* Google Button*/}
        <button 
        onClick={() => login()}
        style={googleButtonStyle}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
        >
          <FcGoogle size={30} style={{ marginRight: '10px' }} />
          Continue with Google
        </button>
        {/*Apple Button*/}
        <button 
        disabled={true}
        style={appleButtonStyle}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'black'}
        >
          <FaApple size={30} style={{ marginRight: '10px' }} />
          Continue with Apple
        </button>

        {/*Footer Text*/}
        <div style={{
          marginTop: "30px",
          fontSize:'12px',
          color:'#555',
        }}>
          <p>Institutional Trading Only</p>
          <p>© 2026 Velox OMS. All rights reserved.</p>
        </div>

        <button 
  onClick={devLogin}
  style={{
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#333',
    color: '#00ff88',
    border: '1px dashed #00ff88',
    borderRadius: '5px',
    cursor: 'pointer',
    fontFamily: 'monospace'
  }}
>
  ⚡ Quick Dev Login (Bypass Auth)
</button>
        
      </div>
    </div>
  )
}

export default Login;