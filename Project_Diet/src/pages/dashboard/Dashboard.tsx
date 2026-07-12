// import React from 'react';
// import { Leaf, ArrowRight, Calculator, Sparkles, Activity } from 'lucide-react';
// import { Link } from 'react-router-dom';

// const Dashboard: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
//       {/* Navbar */}
//       <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
//         <div className="flex items-center gap-2 text-emerald-800 font-bold text-xl">
//           <Leaf className="w-6 h-6" />
//           <span>Be Smart Planner Diet</span>
//         </div>
//         <div className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
//           <Link to="/" className="text-emerald-700 border-b-2 border-emerald-700 pb-1">Home</Link>
//           <Link to="/kalkulator" className="hover:text-emerald-700 transition-colors">Kalkulator</Link>
//           <Link to="/planner" className="hover:text-emerald-700 transition-colors">AI Planner</Link>
//         </div>
//         <div>
//           <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-emerald-700 transition">
//             Login
//           </Link>
//         </div>
//       </nav>

//       <main className="max-w-7xl mx-auto px-8 py-12 space-y-24">
//         {/* Hero Section */}
//         <section className="flex flex-col md:flex-row items-center justify-between gap-12">
//           <div className="flex-1 space-y-6">
//             <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
//               Kesehatan <br />
//               Anda, <br />
//               <span className="text-emerald-700">Dipersonalisasi <br /> oleh AI.</span>
//             </h1>
//             <p className="text-slate-500 text-sm max-w-md leading-relaxed">
//               Kami menggunakan data Anda (berat, tinggi, dan aktivitas) untuk menciptakan rencana diet yang berkelanjutan dan tidak menyiksa. Asisten cerdas yang memahami kebutuhan unik tubuh Anda.
//             </p>
//             <Link to="/login">
//             <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
//               Mulai Sekarang <ArrowRight className="w-4 h-4" />
//             </button>
//             </Link>
//           </div>
//           <div className="flex-1 flex justify-end">
//             {/* Ganti src dengan asset gambar yang sesuai nantinya */}
//             <img 
//               src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800" 
//               alt="Healthy Food Bowls" 
//               className="rounded-2xl shadow-xl w-full max-w-lg object-cover h-80"
//             />
//           </div>
//         </section>

//         {/* Section: Mulai Perjalanan Anda */}
//         <section className="bg-blue-50/50 rounded-3xl p-12 text-center flex flex-col items-center border border-blue-100/50">
//           <h2 className="text-2xl font-bold mb-2">Mulai Perjalanan Anda</h2>
//           <p className="text-slate-500 text-sm mb-8">Beri tahu asisten kami sedikit tentang Anda.</p>
          
//           <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 max-w-xl w-full flex flex-col items-center space-y-6">
//             <div className="bg-emerald-100 p-3 rounded-full text-emerald-700">
//               <Calculator className="w-6 h-6" />
//             </div>
//             <p className="text-sm text-slate-600 max-w-sm">
//               Gunakan kalkulator cerdas kami untuk mendapatkan analisis kebutuhan energi harian Anda secara akurat.
//             </p>
//             <Link to="/kalkulator">
//               <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
//                 <Calculator className="w-4 h-4" /> Hitung Kebutuhan Saya
//               </button>
//             </Link>
//             <p className="text-xs text-slate-400">Analisis didukung oleh AI berdasarkan profil kesehatan Anda.</p>
//           </div>
//         </section>

//         {/* Section: AI Planner Menu Anda */}
//         <section className="space-y-6">
//           <div className="flex items-center gap-2">
//             <Sparkles className="w-5 h-5 text-emerald-700" />
//             <h2 className="text-2xl font-bold">AI Planner Menu Anda</h2>
//           </div>
//           <p className="text-slate-500 text-sm">
//             Rekomendasi disesuaikan dengan target kalori Anda. 
//           </p>

//           <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center space-y-6">
//             <Sparkles className="w-8 h-8 text-emerald-700" />
//             <h3 className="text-xl font-bold">Rencana Makan Personal Anda Sudah Siap</h3>
//             <p className="text-sm text-slate-500">Buka asisten AI untuk melihat detail menu harian dan resep lengkap.</p>
//             <Link to="/planner">
//               <button className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
//                 Buka AI Planner <ArrowRight className="w-4 h-4" />
//               </button>
//             </Link>
//           </div>

//           {/* Rekomendasi Olahraga Banner */}
//           <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-4">
//             <div className="bg-amber-100 p-2 rounded-lg text-amber-700 mt-1">
//               <Activity className="w-5 h-5" />
//             </div>
//             <div>
//               <h4 className="text-sm font-bold text-slate-800">Rekomendasi Olahraga (Berdasarkan Profil Anda)</h4>
//               <p className="text-sm text-slate-600 mt-1">Berjalan Santai 30 Menit - Mulai perlahan untuk membangun kebiasaan tanpa merasa terbebani.</p>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="border-t border-slate-200 mt-24 py-8">
//         <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
//           <div className="flex items-center gap-2">
//             <Leaf className="w-4 h-4" />
//             <span>© 2026 Be Smart Planner Diet. Your AI-driven wellness partner.</span>
//           </div>
//           <div className="flex gap-6">
//             <a href="#" className="hover:text-slate-600">Privacy Policy</a>
//             <a href="#" className="hover:text-slate-600">Terms of Service</a>
//             <a href="#" className="hover:text-slate-600">Contact Support</a>
//             <a href="#" className="hover:text-slate-600">About Us</a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Dashboard;