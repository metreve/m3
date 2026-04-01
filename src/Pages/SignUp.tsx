import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../index.css"
import Icon from "../assets/images/Logo.svg"
import Input from "../assets/components/molecules/Input"
import { findUser, saveUser, hashPassword, setSession, validateEmail, validatePassword } from "../auth"

function SignUp() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [errors, setErrors] = useState({ email: "", password: "", confirm: "" })

  const handleSubmit = async () => {
    const newErrors = { email: "", password: "", confirm: "" }
    if (!email.trim()) newErrors.email = "Can't be empty"
    else if (!validateEmail(email)) newErrors.email = "Invalid email"
    else if (findUser(email)) newErrors.email = "Already registered"

    const pwErr = validatePassword(password)
    if (!password.trim()) newErrors.password = "Can't be empty"
    else if (pwErr) newErrors.password = pwErr

    if (!confirm.trim()) newErrors.confirm = "Can't be empty"
    else if (confirm !== password) newErrors.confirm = "Passwords don't match"

    setErrors(newErrors)
    if (newErrors.email || newErrors.password || newErrors.confirm) return

    const passwordHash = await hashPassword(password)
    saveUser({ email, passwordHash })
    setSession(email)
    navigate("/main")
  }

  const clear = (field: keyof typeof errors) =>
    setErrors(prev => ({ ...prev, [field]: "" }))

  return (
    <div className="h-full flex flex-col items-center justify-center gap-6">
      <img src={Icon} alt="Logo" />
      <div className="flex rounded-[20px] bg-[rgba(22,29,47,1)] w-[30%] flex-col gap-6 p-8">
        <h1 className="text-white text-[24px] font-[Outfit] font-[400] tracking-[-0.5px]">Sign Up</h1>

        <div className="flex flex-col gap-4">
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => { setEmail(e.target.value); clear("email") }}
            error={errors.email}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => { setPassword(e.target.value); clear("password") }}
            error={errors.password}
          />
          <Input
            type="password"
            placeholder="Repeat password"
            value={confirm}
            onChange={e => { setConfirm(e.target.value); clear("confirm") }}
            error={errors.confirm}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[rgba(255,75,75,1)] hover:bg-[rgba(255,55,55,1)] text-white py-3 rounded-[10px] font-[Outfit] transition-colors"
        >
          Create an account
        </button>

        <p className="text-center text-[rgba(255,255,255,0.6)] text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-[rgba(255,75,75,1)] hover:underline">
            Log In
          </a>
        </p>
      </div>
    </div>
  )
}

export default SignUp