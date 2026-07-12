import React, { useState, useEffect } from 'react';
import { Utensils, Loader2, RefreshCw, Salad } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Groq from 'groq-sdk';

// =========================
// 1. INTERFACES
// =========================
interface WeeklySummary {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
}

interface AiMeal {
  id?: string;
  type?: string;
  calories?: number;
  title?: string;
  description?: string;
  image?: string;
}

interface AiPlanData {
  summary: WeeklySummary;
  meals: AiMeal[];
  snack: Snack;
  workout: Workout;
}

interface Snack {
  title: string;
  description: string;
  calories: number;
}

interface Workout{
    title:string;
    duration:string;
    frequency:string;
    burn:number;
    description:string;
}

const AiPlanner: React.FC = () => {
  const [planData, setPlanData] = useState<AiPlanData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const location = useLocation();
  const targetCalories = (location.state as any)?.targetCalories;

  // =========================
  // 2. HELPERS
  // =========================
  const extractJson = (text: string): string => {
  let cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/gi, "")
    .trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("JSON tidak ditemukan.");
    }
  cleaned = cleaned.substring(firstBrace, lastBrace + 1);

  JSON.parse(cleaned);
  return cleaned;
  };

  const generateMealImage = (title: string) => {
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(
    `Foto makanan ${title}, masakan sehat Indonesia, real food, food photography, restaurant quality, realistic, top view`
  )}?width=600&height=400&model=flux&nologo=true&seed=${Math.floor(
    Math.random() * 999999
  )}`;
};

  const validateAiPlanData = (data: any): AiPlanData => {
    if (!data || typeof data !== 'object') throw new Error('Format data AI tidak valid.');
    if (!data.summary || !Array.isArray(data.meals) || !data.snack || !data.workout) throw new Error('Struktur JSON AI tidak lengkap.');
    
    return {
      summary: {
        calories: Number(data.summary.calories ?? targetCalories),
        protein: Number(data.summary.protein ?? 0),
        carbs: Number(data.summary.carbs ?? 0),
        fat: Number(data.summary.fat ?? 0),
        tags: Array.isArray(data.summary.tags) ? data.summary.tags : ['Menu Diet'],
      },
      meals: data.meals.map((meal: any, index: number) => ({
      id: meal.id ?? String(index + 1),

      type: meal.type ?? `Menu ${index + 1}`,

      calories: Number(meal.calories ?? 0),

      title: meal.title ?? "Menu Tanpa Nama",

      description:
        meal.description ??
        "Menu sehat yang disesuaikan dengan kebutuhan kalori.",

      image:
        meal.image || generateMealImage(meal.title ?? "Menu Diet Sehat"),
})),
      snack: {
        title: data.snack.title ?? 'Camilan Sehat',
        description: data.snack.description ?? 'Camilan sehat harian.',
        calories: Number(data.snack.calories ?? 0),
      },
       workout: {
        title: data.workout?.title ?? "Jalan Kaki",
        duration: data.workout?.duration ?? "30 Menit",
        frequency: data.workout?.frequency ?? "5 Hari/Minggu",
        burn: Number(data.workout?.burn ?? 200),
        description:
        data.workout?.description ?? "Lakukan aktivitas fisik ringan setiap hari."
      }
    };
  };

const buildPrompt = (calories: number) => `
Anda adalah Ahli Gizi Profesional Indonesia dan Meal Planner.

Buat rekomendasi menu makan sehat dengan target ${calories} kkal.

ATURAN

- Gunakan Bahasa Indonesia.
- Semua nama makanan harus menggunakan nama Indonesia.
- Gunakan konsep Real Food.
- Jangan menggunakan makanan instan atau ultra processed.
- Gunakan bahan yang mudah ditemukan di Indonesia.
- Menu harus sehat, tinggi protein, tinggi serat, rendah gula tambahan.

VARIASI MENU

- Jangan mengulang nama menu.
- Jangan mengulang kombinasi bahan yang sama.
- Variasikan sumber protein (ayam, telur, tahu, tempe, ikan, udang, daging tanpa lemak).
- Variasikan sumber karbohidrat (nasi merah, nasi putih, kentang, ubi, singkong, talas, jagung, oatmeal).
- Variasikan sayuran.
- Variasikan buah.
- Variasikan cara memasak (kukus, rebus, panggang, pepes, tumis sedikit minyak, sup).

DISTRIBUSI KALORI

Total = ${calories} kkal

- Sarapan 25%
- Makan Siang 40%
- Makan Malam 25%
- Snack 10%
Jika hasil pembulatan menyebabkan selisih,
sesuaikan kalori pada menu terakhir sehingga total akhir tetap tepat ${calories} kkal.

DESKRIPSI

Keterangan bahan tambahan jelaskan bahan lain yang dibutuhkan beserta takarannya/ spesifik
Cara memasak singkat langkah-langkah ringkas dan mudah dipahami
Manfaat gizi (jelaskan kandungan nutrisi dan manfaat kesehatannya)

IMAGE

Isi field image dengan URL berikut:

https://image.pollinations.ai/prompt/Foto makanan [NAMA MENU], masakan sehat Indonesia, real food, food photography, realistic?width=600&height=400&model=flux&nologo=true

Ganti [NAMA MENU] sesuai title.

OUTPUT

Kembalikan HANYA JSON valid.

PENTING: Untuk nilai "protein", "carbs", "fat", dan "burn", berikan HANYA ANGKA (integer). Jangan tambahkan satuan huruf seperti "g" atau "kkal" pada nilainya.

Jangan menggunakan markdown.

Jangan menggunakan \`\`\`.

Jangan menambahkan penjelasan.

Format:

{
  "summary":{
    "calories":${calories},
    "protein":0,
    "carbs":0,
    "fat":0,
    "tags":[]
  },
  "meals":[
    {
      "id":"1",
      "type":"Sarapan",
      "calories":0,
      "title":"",
      "description":"",
      "image":""
    },
    {
      "id":"2",
      "type":"Makan Siang",
      "calories":0,
      "title":"",
      "description":"",
      "image":""
    },
    {
      "id":"3",
      "type":"Makan Malam",
      "calories":0,
      "title":"",
      "description":"",
      "image":""
    }
  ],
  "snack":{
    "title":"",
    "description":"",
    "calories":0
  },
  "workout":{
   "title":" ",
   "duration":" ",
   "frequency":" ",
   "burn":0, 
   "description":" "
  }
}
`;


  // =========================
  // 3. GROQ GENERATOR
  // =========================
  const generateMenuWithGroq = async (calories: number) => {
    setIsLoading(true);
    setError(null);
    setPlanData(null);

        try {
      const apiKey = import.meta.env.VITE_AI_API_KEY;
      if (!apiKey) {
        throw new Error("API Key (VITE_AI_API_KEY) tidak ditemukan.");
      }

      const groq = new Groq({
        apiKey,
        dangerouslyAllowBrowser: true,
      });

      const chatCompletion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: buildPrompt(calories),
          },
        ],
        temperature: 0.7,
        max_completion_tokens: 1200,
        top_p: 0.9,
        stream: false,
        response_format: {
          type: "json_object",
        },
      });

      const rawText =
        chatCompletion.choices?.[0]?.message?.content ?? "{}";

      console.log("RAW GROQ RESPONSE:", rawText);

      const jsonText = extractJson(rawText);

      const parsed = JSON.parse(jsonText);

      const validated = validateAiPlanData(parsed);

      setPlanData(validated);
    } catch (err: any) {
      console.error("Groq Error :", err);

      if (err.message?.includes("JSON")) {
        setError("AI menghasilkan format JSON yang tidak valid. Silakan Generate Ulang.");
      } else {
        setError(
          err.message ||
            "Terjadi kesalahan saat membuat rekomendasi menu."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    generateMenuWithGroq(targetCalories);
  }, [targetCalories]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 flex flex-col">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full bg-white rounded-b-3xl shadow-sm mb-8">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-xl"><span>Be Smart Planner Diet</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
          <Link to="/" className="hover:text-emerald-700 transition-colors">Kalkulator</Link>
          <Link to="/planner" className="text-emerald-700 border-b-2 border-emerald-700 pb-1">AI Planner</Link>
        </div>
        {/* <div className="flex items-center gap-4 text-slate-600"><button className="hover:bg-slate-100 p-2 rounded-full transition"><Bell className="w-5 h-5" /></button><Link to="/auth/Login"><button className="hover:bg-slate-100 p-2 rounded-full transition"><User className="w-5 h-5" /></button></Link></div> */}
      </nav>

      <main className="grow max-w-7xl mx-auto px-4 sm:px-8 w-full space-y-8 mb-12">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-emerald-500">Rencana Makan Harian Anda</h1>
            <p className="text-slate-500 text-sm">Dihasilkan oleh AI dengan target <span className="font-bold text-emerald-600">{targetCalories} kkal</span>.</p>
          </div>
          {!isLoading && <button onClick={() => generateMenuWithGroq(targetCalories)} className="flex items-center justify-center gap-2 bg-white border border-emerald-200 text-emerald-600 px-4 py-2 rounded-xl font-medium hover:bg-emerald-50 transition"><RefreshCw className="w-4 h-4" /> Generate Ulang</button>}
        </div>

        {isLoading && <div className="flex flex-col items-center justify-center py-24 space-y-4 bg-white rounded-3xl border border-slate-100 shadow-sm"><Loader2 className="w-10 h-10 text-emerald-500 animate-spin" /><p className="text-slate-500 font-medium"> Memproses Menu Sesuai Kebutuhan Tubuh Anda...</p></div>}
        {!isLoading && error && <div className="bg-red-50 text-red-600 p-8 rounded-3xl border border-red-100 text-center shadow-sm">
        <Utensils className="w-12 h-12 text-red-300 mx-auto mb-4" />
        <p className="font-semibold text-lg">{error}</p>
        <button onClick={() => generateMenuWithGroq(targetCalories)} className="mt-6 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors">Coba Lagi</button>
        </div>}
        
        {!isLoading && !error && planData && (
          <>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-3"><h2 className="text-xl font-bold text-slate-800">Ringkasan Nutrisi</h2><div className="flex flex-wrap gap-2 text-xs font-semibold">{planData.summary.tags.map((tag, idx) => <span key={idx} className={`${idx === 0 ? 'bg-emerald-500 text-white' : 'bg-sky-100 text-sky-700'} px-3 py-1 rounded-full`}>{tag}</span>)}</div></div>
              <div className="flex flex-wrap gap-4 w-full md:w-auto">
                <div className="bg-emerald-50 px-6 py-3 rounded-xl text-center border border-emerald-100 flex-1 md:flex-none"><p className="text-xs text-emerald-600 font-bold mb-1">Total Kalori</p><p className="text-2xl font-bold text-emerald-600">{planData.summary.calories}</p></div>
                <div className="bg-slate-50 px-6 py-3 rounded-xl text-center flex-1 md:flex-none"><p className="text-xs text-slate-400 font-medium mb-1">Protein</p><p className="text-xl font-bold text-slate-700">{planData.summary.protein}g</p></div>
                <div className="bg-slate-50 px-6 py-3 rounded-xl text-center flex-1 md:flex-none"><p className="text-xs text-slate-400 font-medium mb-1">Karbo</p><p className="text-xl font-bold text-slate-700">{planData.summary.carbs}g</p></div>
                <div className="bg-slate-50 px-6 py-3 rounded-xl text-center flex-1 md:flex-none"><p className="text-xs text-slate-400 font-medium mb-1">Lemak</p><p className="text-xl font-bold text-slate-700">{planData.summary.fat}g</p></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {planData.meals.map((meal) => (
                <div key={meal.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow  min-h-700px">
                  <div className="relative h-40 w-full bg-slate-50 border-b border-slate-100 overflow-hidden">
                  {meal.image ? (
                    <img
                      src={meal.image}
                      alt={meal.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = generateMealImage(meal.title ?? "menu sehat")
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Utensils className="w-10 h-10 text-emerald-200" />
                    </div>
                  )}

                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 border border-slate-100">
                    <span className="text-emerald-500">🔥</span>
                    {meal.calories} Kal
                  </div>
                </div>
                {/* Isi Card */}
          <div className="p-5 flex flex-col flex-1">

            <span className="text-xs uppercase tracking-widest text-emerald-500 font-bold">
              {meal.type}
            </span>

            <h3 className="text-xl font-bold text-slate-800 mt-2 leading-snug">
              {meal.title}
            </h3>

            <div className="mt-4 bg-orange-50 border border-orange-100 rounded-xl p-4 flex-1">
              <p className="text-sm font-semibold text-orange-600 mb-2">
                Resep Sederhana
              </p>

              <p className="text-sm text-slate-700 leading-7">
                {meal.description}
              </p>
            </div>
          </div>
        </div>
      ))}
  
  
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mt-8 center">
    <h2 className="text-xl font-bold text-emerald-600 mb-5">
      Rekomendasi Olahraga
    </h2>

    <div className="space-y-4">

      <div className="flex justify-between border-b border-slate-100 pb-3">
        <span className="font-semibold text-slate-600">Olahraga</span>
        <span className="font-bold text-slate-800">
          {planData.workout.title}
        </span>
      </div>

      <div className="flex justify-between border-b border-slate-100 pb-3">
        <span className="font-semibold text-slate-600">Durasi</span>
        <span className="text-slate-800">
          {planData.workout.duration}
        </span>
      </div>

      <div className="flex justify-between border-b border-slate-100 pb-3">
        <span className="font-semibold text-slate-600">Frekuensi</span>
        <span className="text-slate-800">
          {planData.workout.frequency}
        </span>
      </div>

      <div className="flex justify-between border-b border-slate-100 pb-3">
        <span className="font-semibold text-slate-600">
          Kalori Terbakar
        </span>
        <span className="font-bold text-orange-500">
           {planData.workout.burn} kkal
        </span>
      </div>

      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
        <p className="text-sm font-semibold text-emerald-700 mb-2">
          Manfaat
        </p>

        <p className="text-slate-700 leading-7">
          {planData.workout.description}
        </p>
      </div>

    </div>
  </div>
    </div>
            <div className="bg-[#f0f9ff] border border-[#e0f2fe] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-full"><div className="bg-sky-100 p-3 rounded-xl text-sky-500 shrink-0"><Salad className="w-6 h-6" /></div><div><p className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1">Camilan Harian</p><p className="text-base font-bold text-slate-800">{planData.snack.title}</p><p className="text-sm text-slate-600 mt-1">{planData.snack.description}</p></div></div>
              <div className="shrink-0 w-full sm:w-auto text-right"><span className="inline-block bg-white text-sky-600 border border-sky-200 text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm">{planData.snack.calories} Kal</span></div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AiPlanner;