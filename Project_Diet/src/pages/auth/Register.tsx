// import React, { useState } from 'react';
// import { Leaf, User, Mail, Lock } from 'lucide-react';
// import { Link } from 'react-router-dom';
// // Sesuaikan path import ini dengan lokasi file supabase.js/ts kamu
// import { supabase } from '../../lib/supabaseClient'; 

// const Register: React.FC = () => {
//   // 1. Tambahkan state untuk menyimpan inputan user
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ type: '', text: '' });

//   // 2. Fungsi untuk memproses registrasi ke Supabase
//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault(); // Mencegah halaman refresh
//     setLoading(true);
//     setMessage({ type: '', text: '' });

//     const { error } = await supabase.auth.signUp({
//       email: email,
//       password: password,
//       options: {
//         data: {
//           full_name: fullName, // Menyimpan nama ke metadata Supabase
//         }
//       }
//     });

//     if (error) {
//       setMessage({ type: 'error', text: error.message });
//     } else {
//       setMessage({ type: 'success', text: 'Registrasi berhasil! Silakan cek email Anda.' });
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen flex font-sans bg-white">
      
//       {/* Kiri: Bagian Gambar */}
//       <div className="hidden lg:block lg:w-1/2 relative bg-slate-100">
//         <img 
//           src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1200" 
//           alt="Healthy Lifestyle" 
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-emerald-900/10"></div>
//       </div>

//       {/* Kanan: Bagian Formulir */}
//       <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 relative">
        
//         {/* Logo */}
//         <div className="absolute top-8 left-8 flex items-center gap-2 text-emerald-800 font-bold text-xl">
//           <Leaf className="w-6 h-6" />
//           <span>Be Smart Planner Diet</span>
//         </div>

//         {/* Card Formulir */}
//         <div className="w-full max-w-md mt-16 lg:mt-0">
          
//           {/* Header Form */}
//           <div className="text-center mb-10 relative">
//             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-emerald-100 rounded-full blur-2xl opacity-60"></div>
//             <div className="relative z-10 flex justify-center mb-4">
//                <div className="w-12 h-12 bg-white border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-sm">
//                  <Leaf className="w-6 h-6" />
//                </div>
//             </div>
//             <h2 className="relative z-10 text-2xl font-bold text-slate-800 mb-2">
//               Mulai Perjalanan Sehat Anda
//             </h2>
//             <p className="relative z-10 text-sm text-slate-500">
//               Daftar untuk mendapatkan rencana diet cerdas Anda.
//             </p>
//           </div>

//           {/* Menampilkan pesan error atau sukses */}
//           {message.text && (
//             <div className={`mb-4 p-3 rounded-xl text-sm ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
//               {message.text}
//             </div>
//           )}

//           {/* Form Input - Ditambahkan onSubmit */}
//           <form className="space-y-5" onSubmit={handleRegister}>
//             {/* Nama Lengkap */}
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
//               <div className="relative">
//                 <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//                 <input 
//                   type="text" 
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   required
//                   placeholder="Masukkan nama lengkap" 
//                   className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-sm"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email</label>
//               <div className="relative">
//                 <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//                 <input 
//                   type="email" 
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   placeholder="Masukkan alamat email" 
//                   className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-sm"
//                 />
//               </div>
//             </div>

//             {/* Kata Sandi */}
//             <div>
//               <label className="block text-xs font-semibold text-slate-700 mb-1.5">Kata Sandi</label>
//               <div className="relative">
//                 <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//                 <input 
//                   type="password" 
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   placeholder="Buat kata sandi yang kuat" 
//                   className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-sm"
//                 />
//               </div>
//             </div>

//             {/* Tombol Daftar - Tipe diubah jadi submit */}
//             <button 
//               type="submit" 
//               disabled={loading}
//               className={`w-full bg-[#047857] hover:bg-[#065f46] text-white font-semibold py-3.5 rounded-xl text-sm transition-colors mt-4 shadow-sm ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
//             >
//               {loading ? 'Memproses...' : 'Daftar Sekarang'}
//             </button>
//           </form>

//           {/* Opsi Login */}
//           <div className="mt-8 text-center text-sm text-slate-500">
//             Sudah memiliki akun?{' '}
//             <Link to="/login" className="text-emerald-700 font-bold hover:underline">
//               Masuk di sini
//             </Link>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;