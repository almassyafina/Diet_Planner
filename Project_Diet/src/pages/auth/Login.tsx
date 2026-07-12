// import React, { useState } from 'react';
// import { Mail, Lock, Eye, EyeOff, Layout, Star, ThumbsUp } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// // Sesuaikan path import ini dengan lokasi file supabase kamu
// import { supabase } from '../../lib/supabaseClient';

// const Login: React.FC = () => {
//   const navigate = useNavigate(); // Untuk mengalihkan halaman setelah login
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ type: '', text: '' });

//   const handleSubmit = async (event: React.FormEvent) => {
//     event.preventDefault();
//     setLoading(true);
//     setMessage({ type: '', text: '' });

//     // Memanggil API Supabase untuk Login
//     const { error } = await supabase.auth.signInWithPassword({
//       email: email,
//       password: password,
//     });

//     if (error) {
//       setMessage({ type: 'error', text: error.message });
//       setLoading(false);
//     } else {
//       setMessage({ type: 'success', text: 'Login berhasil! Mengalihkan...' });
      
//       // Jeda 1 detik agar pesan sukses terlihat, lalu pindah halaman
//       setTimeout(() => {
//         navigate('/'); 
//       }, 1000);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-slate-50 p-4">
//       {/* Frame Utama */}
//       <div className="w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200">
        
//         {/* Header ala Aplikasi Desktop */}
//         <header className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
//           <div className="flex items-center gap-2 text-emerald-600 font-bold">
//             <Layout className="w-5 h-5" />
//             <h1>Be Smart Planner Diet - Login</h1>
//           </div>
//           <div className="flex gap-4 text-slate-400">
//             <Star className="w-5 h-5 cursor-pointer hover:text-amber-400 transition" />
//             <ThumbsUp className="w-5 h-5 cursor-pointer hover:text-emerald-500 transition" />
//           </div>
//         </header>

//         {/* Konten Split Screen */}
//         <div className="grid md:grid-cols-2">
          
//           {/* Sisi Kiri: Ilustrasi */}
//           <div className="hidden md:flex flex-col items-center justify-center bg-slate-50 p-12 gap-6 border-r border-slate-100">
//             <img
//               src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80"
//               alt="Mangkuk Makanan Sehat"
//               className="max-w-full h-auto rounded-xl shadow-md"
//             />
//             <div className="text-center space-y-2">
//               <h2 className="text-2xl font-bold text-slate-800">Asisten Cerdas untuk Anda yang Lebih Sehat.</h2>
//               <p className="text-slate-500 text-sm">
//                 Masuk untuk merencanakan diet, dan mencapai tujuan Anda dengan percaya diri.
//               </p>
//             </div>
//           </div>

//           {/* Sisi Kanan: Form Login */}
//           <div className="p-8 sm:p-12 md:p-16 flex flex-col items-center justify-center gap-6">
//             {/* Logo Lingkaran */}
//             <div className="w-16 h-16 rounded-full border-4 border-emerald-600 flex items-center justify-center relative">
//               <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
//               <div className="absolute inset-1 border-2 border-emerald-600 border-b-transparent rounded-full animate-spin-slow"></div>
//             </div>

//             <div className="text-center space-y-1">
//               <h2 className="text-3xl font-bold text-slate-800">Selamat Datang Kembali</h2>
//               <p className="text-slate-500 text-sm">Silakan masuk untuk melanjutkan perjalanan sehat Anda.</p>
//             </div>

//             {/* Menampilkan pesan error atau sukses */}
//             {message.text && (
//               <div className={`w-full max-w-sm p-3 rounded-lg text-sm ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
//                 {message.text}
//               </div>
//             )}

//             <form className="w-full max-w-sm space-y-4" onSubmit={handleSubmit}>
//               {/* Input Email */}
//               <div className="space-y-1.5">
//                 <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
//                 <div className="relative">
//                   <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
//                   <input
//                     id="email"
//                     type="email"
//                     placeholder="nama@email.com"
//                     className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:bg-white transition"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Input Password */}
//               <div className="space-y-1.5">
//                 <label htmlFor="password" className="text-sm font-semibold text-slate-700">Kata Sandi</label>
//                 <div className="relative">
//                   <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
//                   <input
//                     id="password"
//                     type={showPassword ? 'text' : 'password'}
//                     placeholder="........"
//                     className="w-full px-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:bg-white transition"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
//                   >
//                     {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                   </button>
//                 </div>
//               </div>

//               {/* Tombol Masuk */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className={`w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md shadow-emerald-100 transition duration-200 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
//               >
//                 {loading ? 'Memproses...' : 'Masuk'}
//               </button>
//             </form>

//             <p className="text-sm text-slate-500">
//               Belum punya akun?{' '}
//               <Link to="/register" className="text-emerald-600 font-semibold hover:underline">Daftar</Link>
//             </p>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;