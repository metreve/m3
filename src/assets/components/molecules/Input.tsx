interface InputProps {
  placeholder: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}

function Input({ placeholder, type = "text", value, onChange, error }: InputProps) {
  return (
    <div className="flex flex-col w-full">
      <div className="flex items-center justify-between relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full bg-transparent py-2 pr-4 outline-none
            text-white placeholder-[rgba(255,255,255,0.3)]
            border-b transition-colors
            font-[Outfit] font-normal
            ${error
              ? "border-[rgba(255,75,75,1)] caret-[rgba(255,75,75,1)]"
              : "border-[rgba(255,255,255,0.2)] caret-white focus:border-white"
            }
          `}
        />
        {error && (
          <span className="font-[Outfit] font-normal absolute right-0 text-[rgba(255,75,75,1)] text-sm whitespace-nowrap">
            {error}
          </span>
        )}
      </div>
    </div>
  )
}

export default Input