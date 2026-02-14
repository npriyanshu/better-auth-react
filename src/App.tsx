import { useState } from 'react'
import { authClient } from './lib/auth-client'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const { data: session, isPending } = authClient.useSession();

  const clickFunc = async () => {
    const res = await fetch("http://localhost:4000/api/admin-only", {
      credentials: "include",
    });
    const data = await res.json();
    alert(data.message);
  }


  const handleSubmit = async () => {
    if (isLogin) {
      await authClient.signIn.email({
        email,
        password
      }, {
        onSuccess: () => window.location.reload(),
        onError: (ctx) => alert(ctx.error.message)
      })

    } else {
      await authClient.signUp.email({
        email,
        password,
        name,
      }, {
        onSuccess: () => alert("Account created successfully! Please login."),
        onError: (ctx) => alert(ctx.error.message)
      })
    }
  }

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.reload();
  }

  const handleGoogleSignIn = async () => {
    await authClient.signIn.social(
      {
        provider: "google",
        callbackURL: window.location.origin,
      },
      {
        onError: (ctx) => alert(ctx.error.message),
      }
    );
  };

  if (isPending) return <div>Loading...</div>

  if (session) {
    return (
      <div style={{ padding: 20 }}>
        <p>Welcome back, {session.user.name}!</p>
        <p>Email: {session.user.email}</p>
        {/* <p>Role: {session.user.role}</p> */}
        <button onClick={clickFunc}>click me</button>

        <button onClick={handleLogout}>Logout</button>
      </div>
    )
  }

  return (
    <div style={{ padding: 40, maxWidth: 400, margin: '0 auto' }}>
      <h1>{isLogin ? "Sign In" : "Sign Up"}</h1>

      {!isLogin && (
        <input
          placeholder="Name"
          value={name} onChange={e => setName(e.target.value)}
          style={{ display: 'block', margin: '10px 0', padding: 10, width: '100%' }}
        />
      )}
      <input
        placeholder="Email"
        value={email} onChange={e => setEmail(e.target.value)}
        style={{ display: 'block', margin: '10px 0', padding: 10, width: '100%' }}
      />
      <input
        type="password" placeholder="Password"
        value={password} onChange={e => setPassword(e.target.value)}
        style={{ display: 'block', margin: '10px 0', padding: 10, width: '100%' }}
      />

      <button onClick={handleSubmit} style={{ padding: 10, width: '100%' }}>
        {isLogin ? "Login" : "Create Account"}
      </button>

      <button onClick={handleGoogleSignIn} style={{ padding: 10, width: '100%', marginTop: 10 }}>
        Continue with Google
      </button>

      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', color: 'blue', marginTop: 10 }}>
        {isLogin ? "Need an account? Sign Up" : "Have an account? Login"}
      </p>
    </div>
  );
}

export default App
