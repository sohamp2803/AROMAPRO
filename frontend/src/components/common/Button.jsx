function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-3 bg-[#1e3b32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315c4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
