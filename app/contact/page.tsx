export default function HomePage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-pink-100 to-pink-200 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-pink-700 drop-shadow-sm">
          🧃Contact🧃
        </h1>
      </div>

      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-8 w-full max-w-md border border-pink-200 hover:shadow-pink-300 transition-all duration-300 flex flex-col items-center">
        
        {/* 🍭 รูปโปรไฟล์ */}
        <img
          src="/images/profile.jpg" // 👉 เปลี่ยนเป็นพาธรูปจริงของหนู เช่น /public/images/dao.jpg
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover shadow-md mb-6 border-4 border-pink-200"
        />

        <ul className="space-y-3 text-pink-700 text-lg text-center">
          <li><strong>Instagram:</strong> pcarex</li>
          <li><strong>Facebook:</strong> Benjapan</li>
          <li><strong>Line ID:</strong> 09365</li>
          <li><strong>Phone:</strong> 0936501165</li>
        </ul>
      </div>
    </section>
  );
}
