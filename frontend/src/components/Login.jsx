import { useState } from "react"

export default function Login({ onLogin, onSwitch }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async () => {
    setError("")
    const res = await fetch("http://127.0.0.1:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.message)
      return
    }

    localStorage.setItem("token", data.token)
    onLogin()
  }

  return (
    <div
      style={{
        margin: "40px auto",
        width: "300px",
        background: "#111",
        padding: "24px",
        borderRadius: "12px",
        textAlign: "center",
        color: "#fff"
      }}
    >
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          margin: "12px 0",
          borderRadius: "6px",
          background: "#fff",
          color: "#000"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "12px",
          borderRadius: "6px",
          background: "#fff",
          color: "#000"
        }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          background: "#1db954",
          border: "none",
          borderRadius: "20px",
          fontWeight: "bold"
        }}
      >
        Login
      </button>

      <p
        onClick={onSwitch}
        style={{
          marginTop: "14px",
          cursor: "pointer",
          fontSize: "14px",
          color: "#1db954"
        }}
      >
        New user? Sign Up
      </p>
    </div>
  )
}
