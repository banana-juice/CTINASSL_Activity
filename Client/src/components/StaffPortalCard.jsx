// Shared frame for the login and forgot-password screens
function PortalLogo() {
  return (
    <svg className="portal__logo" viewBox="0 0 80 80" role="img" aria-label="Staff Portal logo">
      <path
        d="M28 4h24a4 4 0 0 1 4 4v20h20a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H56v20a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V52H4a4 4 0 0 1-4-4V32a4 4 0 0 1 4-4h20V8a4 4 0 0 1 4-4Z"
        fill="#1f4d2e"
      />
      <path
        d="M40 8v26a6 6 0 0 1-6 6H8M40 72V46a6 6 0 0 1 6-6h26"
        fill="none"
        stroke="#e8efe4"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function StaffPortalCard({ subtitle, children }) {
  return (
    <main className="portal">
      <section className="portal__card">
        <PortalLogo />
        <h1 className="portal__title">Staff Portal</h1>
        <p className="portal__subtitle">{subtitle}</p>
        {children}
      </section>
    </main>
  )
}
