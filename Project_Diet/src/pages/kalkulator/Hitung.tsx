import React, { useState } from 'react';
import { ArrowRight, Activity} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Hitung: React.FC = () => {
  const navigate = useNavigate();
  
  const [gender, setGender] = useState<'laki-laki' | 'perempuan'>('laki-laki');
  const [activity, setActivity] = useState<'minim' | 'sedang' | 'aktif'>('minim');
  const [usia, setUsia] = useState('');
  const [beratBadan, setBeratBadan] = useState('');
  const [tinggiBadan, setTinggiBadan] = useState('');
  
  const [hasilKalori, setHasilKalori] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", {
  usia: parseFloat(usia),
  berat: parseFloat(beratBadan),
  tinggi: parseFloat(tinggiBadan),
  gender: gender,
  aktivitas: activity
});

console.log("Response:", response);
console.log("Response.data:", response.data);

      setHasilKalori(response.data.data.rekomendasi_kalori);
    } catch (error) {
      console.error("Gagal prediksi:", error);
      alert("Pastikan Backend FastAPI sudah jalan di port 8000!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-xl"><span>Be Smart Planner Diet</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
          <Link to="/" className="text-emerald-700 border-b-2 border-emerald-700 pb-1">Kalkulator</Link>
          <Link to="/planner" className="hover:text-emerald-700 transition-colors">AI Planner</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pb-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-emerald-900 mb-2">Kalkulator Kebutuhan Kalori Anda</h1>
          {/* <p className="text-slate-500">Intelligent wellness assistant. We use AI to calculate your precise daily energy needs.</p> */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT: FORM PARAMETERS */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-800">Masukkan Parameter Anda</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setGender('laki-laki')} className={`py-3 rounded-lg font-semibold border ${gender === 'laki-laki' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-gray-50 text-slate-600 border-gray-200'}`}>Laki-Laki</button>
                <button onClick={() => setGender('perempuan')} className={`py-3 rounded-lg font-semibold border ${gender === 'perempuan' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-gray-50 text-slate-600 border-gray-200'}`}>Perempuan</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">Umur</label>
                  <input type="number" placeholder="Masukkan Umur Anda" value={usia} onChange={(e) => setUsia(e.target.value)} className="w-full mt-1 p-3 border rounded-lg bg-gray-50" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">Berat Badan(kg)</label>
                  <input type="number" placeholder="Masukkan Berat Badan Anda" value={beratBadan} onChange={(e) => setBeratBadan(e.target.value)} className="w-full mt-1 p-3 border rounded-lg bg-gray-50" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Tinggi Badan (cm)</label>
                <input type="number" placeholder="Masukkan Tinggi Badan Anda" value={tinggiBadan} onChange={(e) => setTinggiBadan(e.target.value)} className="w-full mt-1 p-3 border rounded-lg bg-gray-50" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Tingkat Aktivitas Anda</label>
                <div className="grid grid-cols-3 gap-2">
                  {['minim', 'sedang', 'aktif'].map((lvl) => (
                    <button key={lvl} onClick={() => setActivity(lvl as any)} className={`py-3 rounded-lg border text-sm font-bold ${activity === lvl ? 'bg-emerald-100 text-emerald-800 border-emerald-400' : 'bg-gray-50 text-slate-500 border-gray-200'}`}>
                      {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handlePredict} disabled={isLoading} className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-4 rounded-xl font-bold transition flex items-center justify-center gap-2">
               {isLoading ? 'Menghitung...' : 'Mulai Hitung'}
              </button>
            </div>
          </div>

          {/* RIGHT: SUMMARY CARD */}
          <div className="space-y-6">
            <div className="bg-emerald-600 text-white p-8 rounded-3xl shadow-lg">
              <p className="text-emerald-100 text-sm font-medium">Target Harian Anda</p>
              <h2 className="text-5xl font-black">{hasilKalori ? hasilKalori : '0'} <span className="text-2xl font-light">kcal</span></h2>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 uppercase mb-4">Rincian Makronutrisi</h3>
              {hasilKalori ? (
                (() => {
                  const pKcal = hasilKalori * 0.25;
                  const cKcal = hasilKalori * 0.45;
                  const fKcal = hasilKalori * 0.30;
                  const macros = [
                    { name: 'Protein', grams: Math.round(pKcal / 4), percent: 25, color: 'bg-emerald-600' },
                    { name: 'Karbo', grams: Math.round(cKcal / 4), percent: 45, color: 'bg-amber-500' },
                    { name: 'Lemak', grams: Math.round(fKcal / 9), percent: 30, color: 'bg-blue-500' },
                  ];
                  return macros.map((macro) => (
                    <div key={macro.name} className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-slate-600">{macro.name}</span>
                        <span className="font-bold text-slate-800">{macro.grams}g ({macro.percent}%)</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${macro.color}`} style={{ width: `${macro.percent}%` }}></div>
                      </div>
                    </div>
                  ));
                })()
              ) : (
                <p className="text-xs text-slate-400 italic">Hitung kalori untuk melihat rincian.</p>
              )}
            </div>

            <div className="bg-teal-50 p-6 rounded-3xl border border-teal-100 text-sm text-teal-800">
              untuk melanjutkan diet yang sempurna, kami rekomendasikan menu pendukung diet anda.
            </div>

            <button onClick={() => hasilKalori !== null && navigate('/planner', { state: { targetCalories: hasilKalori } })} disabled={hasilKalori === null} className="w-full border-2 border-emerald-600 text-emerald-700 py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50">
              Rekomendasi Menu <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Hitung;