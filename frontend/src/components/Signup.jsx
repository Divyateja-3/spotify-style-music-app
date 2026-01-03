import { useState } from "react"

export default function Signup({ onSwitch }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  const handleSignup = async () => {
    setMsg("")
    const res = await fetch("http://127.0.0.1:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })

    const data = await res.json()
    setMsg(data.message)

    if (res.ok) {
      setTimeout(onSwitch, 1200)
    }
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
      <h2>Sign Up</h2>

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

      {msg && <p style={{ fontSize: "14px" }}>{msg}</p>}

      <button
        onClick={handleSignup}
        style={{
          width: "100%",
          padding: "10px",
          background: "#1db954",
          border: "none",
          borderRadius: "20px",
          fontWeight: "bold",
          marginTop: "8px"
        }}
      >
        Create Account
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
        Already have an account? Login
      </p>
    </div>
  )
}
