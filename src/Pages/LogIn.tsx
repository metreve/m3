import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../index.css"
import Icon from "../assets/images/Logo.svg"
import Input from "../assets/components/molecules/Input"
import { findUser, hashPassword, setSession, validateEmail } from "../auth"

function LogIn() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({ email: "", password: "" })

  const handleSubmit = async () => {
    const newErrors = { email: "", password: "" }
    if (!email.trim()) newErrors.email = "Can't be empty"
    else if (!validateEmail(email)) newErrors.email = "Invalid email"
    if (!password.trim()) newErrors.password = "Can't be empty"
    setErrors(newErrors)
    if (newErrors.email || newErrors.password) return

    const user = findUser(email)
    if (!user) { setErrors(e => ({ ...e, email: "No account found" })); return }

    const hash = await hashPassword(password)
    if (hash !== user.passwordHash) { setErrors(e => ({ ...e, password: "Wrong password" })); return }

    setSession(email)
    navigate("/main")
  }

  return (
    <div className="h-full flex flex-col items-center justify-center gap-6">
      <img src={Icon} alt="Logo" />
      <div className="flex rounded-[20px] bg-[rgba(22,29,47,1)] w-[30%] flex-col gap-6 p-8">
        <h1 className="text-white text-[24px] font-[Outfit] font-[400] tracking-[-0.5px]">Login</h1>

        <div className="flex flex-col gap-4">
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: "" })) }}
            error={errors.email}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => { setPassword(e.target.value); setErrors(prev => ({ ...prev, password: "" })) }}
            error={errors.password}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[rgba(255,75,75,1)] hover:bg-[rgba(255,55,55,1)] text-white py-3 rounded-[10px] font-[Outfit] transition-colors"
        >
          Login to your account
        </button>

        <p className="text-center text-[rgba(255,255,255,0.6)] text-sm">
          Don't have an account?{" "}
          <a onClick={e => { e.preventDefault(); navigate("/signup") }} href="/signup" className="text-[rgba(255,75,75,1)] hover:underline cursor-pointer">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  )
}

export default LogIn