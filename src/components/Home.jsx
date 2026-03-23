import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, LogIn } from 'lucide-react';

function Home() {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Arial, sans-serif',
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '50px',
    },
    manIcon: {
      width: '90px',
      height: '90px',
      margin: '0 15px',
    },
    hireXLogo: {
      fontSize: '4rem',
      fontWeight: 'bold',
      color: '#1e3a8a',
    },
    xPart: {
      color: '#4caf50',
    },
    buttonSection: {
      display: 'flex',
      gap: '20px',
    },
    button: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '15px 30px',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      textDecoration: 'none',
      color: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    registerBtn: {
      backgroundColor: '#3b82f6',
    },
    loginBtn: {
      backgroundColor: '#4caf50',
    },
  };

  const ManIcon = ({ color }) => (
    <svg style={styles.manIcon} viewBox="0 0 24 24" fill={color}>
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  );

  return (
    <div style={styles.container}>
      
      {/* Logo Section */}
      <div style={styles.logoSection}>
        <ManIcon color="#60a5fa" />
        <h1 style={styles.hireXLogo}>
          Hire<span style={styles.xPart}>X</span>
        </h1>
        <ManIcon color="#1e3a8a" />
      </div>

      {/* Buttons */}
      <div style={styles.buttonSection}>
        
        <Link
          to="/register"
          style={{ ...styles.button, ...styles.registerBtn }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#2563eb"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#3b82f6"}
        >
          <UserPlus size={22} />
          REGISTER
        </Link>

        <Link
          to="/login"
          style={{ ...styles.button, ...styles.loginBtn }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#3d8b40"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#4caf50"}
        >
          <LogIn size={22} />
          LOGIN
        </Link>

      </div>
    </div>
  );
}

export default Home;