import { useAuth0 } from "@auth0/auth0-react";
import './App.css';

function App() {
  const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      {!isAuthenticated ? (
        // LOGGED OUT VIEW
        <div>
          <h1>Secure Portal</h1>
          <p style={{marginBottom: '2rem', opacity: 0.8}}>
            Enterprise-grade identity management.
          </p>
          <button onClick={() => loginWithRedirect()}>
            Log In securely
          </button>
        </div>
      ) : (
        // LOGGED IN VIEW
        <div>
          <img className="profile-img" src={user.picture} alt={user.name} />
          <h2>Welcome, {user.given_name || user.name}</h2>
          <p className="email">{user.email}</p>
          
          <div style={{textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.8rem'}}>
            <code>Status: Authenticated</code><br/>
            <code>Email Verified: {user.email_verified ? "Yes" : "No"}</code>
          </div>

          <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

export default App;