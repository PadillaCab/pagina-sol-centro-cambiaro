export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="w-full flex justify-center">
      <div
        className="relative p-6 w-full h-48 md:h-56 flex flex-col justify-between transition-transform card-soft bg-brand-white"
        style={{
          color: "var(--text)",
        }}
      >
        <div className="flex justify-center mt-1">
          <Icon className="w-10 h-10" style={{ color: "var(--brand-red)" }} />
        </div>

        <div className="px-2">
          <h3 className="font-bold text-center text-md" style={{ color: "var(--text)" }}>
            {title}
          </h3>
          <p className="text-sm text-center mt-2" style={{ color: "var(--muted)" }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
