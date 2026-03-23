export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-[1126px] px-4 py-8 text-center text-sm text-white/60 sm:px-6">
        © {new Date().getFullYear()} 个人作品集网站
      </div>
    </footer>
  )
}

