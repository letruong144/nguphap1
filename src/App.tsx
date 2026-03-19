/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardCheck, Send, AlertCircle, Play, CheckCircle2, 
  Loader2, Sword, Crown, BookOpen, Palette, 
  Compass, Heart, HandHelping, Laugh, User, ChevronRight
} from 'lucide-react';

// --- DATA ---
const part1Data = [
  "Bài thi IELTS Listening có tổng cộng ___ phần và ___ câu hỏi. (Gõ 2 số cách nhau bằng dấu phẩy, VD: 4, 40)|4, 40",
  "Thời gian làm bài thi IELTS Reading là ___ phút cho ___ đoạn văn. (Gõ 2 số cách nhau bằng dấu phẩy, VD: 60, 3)|60, 3",
  "Trong Writing Task 1, độ dài tối thiểu bài viết yêu cầu là ___ từ.|150",
  "Bài thi IELTS Speaking kéo dài bao lâu? A. 5-7 phút / B. 11-14 phút / C. 20-25 phút (Chỉ gõ A, B hoặc C)|B",
  "Writing Task 2 chiếm bao nhiêu phần trăm tổng điểm? A. 33.3% / B. 50% / C. 66.6% (Chỉ gõ A, B hoặc C)|C"
];

const part2Data = [
  "1. I always (drink) ________ coffee in the morning.|drink",
  "2. She (go) ________ to the supermarket yesterday.|went",
  "3. They (just / finish) ________ their homework.|have just finished",
  "4. The train (leave) ________ at 8:00 AM every day.|leaves",
  "5. He (buy) ________ a new computer last week.|bought",
  "6. We (live) ________ in this city for 5 years.|have lived",
  "7. Water (boil) ________ at 100 degrees Celsius.|boils",
  "8. I (see) ________ that movie two days ago.|saw",
  "9. She (already / read) ________ that book.|has already read",
  "10. My father (work) ________ in a bank.|works",
  "11. We (play) ________ football last Sunday.|played",
  "12. I (know) ________ him since 2010.|have known",
  "13. The sun (rise) ________ in the east.|rises",
  "14. They (visit) ________ London last summer.|visited",
  "15. He (work) ________ as a teacher for 10 years.|has worked",
  "16. Cats (like) ________ milk.|like",
  "17. I (find) ________ my keys yesterday evening.|found",
  "18. She (recently / move) ________ to a new apartment.|has recently moved",
  "19. We (usually / eat) ________ dinner at 7 PM.|usually eat",
  "20. The meeting (start) ________ at 9 AM yesterday.|started",
  "21. They (build) ________ three new hospitals so far.|have built",
  "22. He (speak) ________ English very well.|speaks",
  "23. I (write) ________ a letter to my friend last night.|wrote",
  "24. We (be) ________ to Japan twice.|have been",
  "25. My sister (study) ________ at university.|studies",
  "26. He (take) ________ an exam last month.|took",
  "27. I (lose) ________ my phone, I can't find it now.|have lost",
  "28. Dogs (bark) ________ when they see strangers.|bark",
  "29. She (clean) ________ her room yesterday.|cleaned",
  "30. The manager (just / arrive) ________ at the office.|has just arrived",
  "31. They (always / travel) ________ by bus.|always travel",
  "32. I (meet) ________ him at the park last Friday.|met",
  "33. We (make) ________ a lot of progress this year.|have made",
  "34. I (not / like) ________ spicy food.|don't like",
  "35. She (not / go) ________ to school yesterday.|didn't go",
  "36. They (not / finish) ________ the project yet.|haven't finished",
  "37. He (not / play) ________ tennis on weekends.|doesn't play",
  "38. We (not / watch) ________ TV last night.|didn't watch",
  "39. I (not / see) ________ him recently.|haven't seen",
  "40. The store (not / open) ________ on Sundays.|doesn't open",
  "41. It (not / rain) ________ yesterday.|didn't rain",
  "42. She (not / call) ________ me since Monday.|hasn't called",
  "43. They (not / understand) ________ the lesson.|don't understand",
  "44. I (not / buy) ________ anything at the mall yesterday.|didn't buy",
  "45. We (not / receive) ________ the email yet.|haven't received",
  "46. My brother (not / eat) ________ fish.|doesn't eat",
  "47. He (not / sleep) ________ well last night.|didn't sleep",
  "48. You (never / visit) ________ my house.|have never visited",
  "49. The car (not / work) ________ properly.|doesn't work",
  "50. She (not / bring) ________ her umbrella yesterday.|didn't bring",
  "51. I (not / have) ________ breakfast yet.|haven't had",
  "52. People (not / use) ________ this road very often.|don't use",
  "53. We (not / win) ________ the game last week.|didn't win",
  "54. He (not / finish) ________ his book yet.|hasn't finished",
  "55. She (not / want) ________ to go out.|doesn't want",
  "56. I (not / hear) ________ the news yesterday.|didn't hear",
  "57. They (not / decide) ________ where to go yet.|haven't decided",
  "58. This phone (not / cost) ________ much.|doesn't cost",
  "59. He (not / send) ________ the letter last week.|didn't send",
  "60. We (not / meet) ________ the new teacher yet.|haven't met",
  "61. I (not / believe) ________ his story.|don't believe",
  "62. She (not / cook) ________ dinner yesterday evening.|didn't cook",
  "63. You (not / pay) ________ the bill yet.|haven't paid",
  "64. The bus (not / stop) ________ here.|doesn't stop",
  "65. I (not / read) ________ the newspaper yesterday.|didn't read",
  "66. They (not / find) ________ a solution yet.|haven't found",
  "67. (you / like) ________ reading books?|Do you like",
  "68. (she / go) ________ to the party last night?|Did she go",
  "69. (you / ever / be) ________ to America?|Have you ever been",
  "70. (he / speak) ________ French?|Does he speak",
  "71. (they / arrive) ________ on time yesterday?|Did they arrive",
  "72. (she / finish) ________ her work yet?|Has she finished",
  "73. (do) ________ they live in London?|Do",
  "74. (did) ________ you see my bag?|Did",
  "75. (have) ________ you eaten lunch?|Have",
  "76. (does) ________ the movie start at 8 PM?|Does",
  "77. (did) ________ he tell you the truth?|Did",
  "78. (has) ________ the train left?|Has",
  "79. How often (you / exercise) ________?|do you exercise",
  "80. Where (you / go) ________ for your holiday last year?|did you go",
  "81. How long (you / know) ________ him?|have you known",
  "82. Why (she / cry) ________ every time she watches this?|does she cry",
  "83. What time (you / wake up) ________ yesterday?|did you wake up",
  "84. (you / read) ________ any good books lately?|Have you read",
  "85. (it / rain) ________ much in your country?|Does it rain",
  "86. (you / buy) ________ the tickets yesterday?|Did you buy",
  "87. (he / find) ________ a new job yet?|Has he found",
  "88. What (they / do) ________ on Sundays?|do they do",
  "89. Who (you / meet) ________ at the restaurant last night?|did you meet",
  "90. (you / see) ________ my glasses anywhere?|Have you seen",
  "91. (does) ________ your mother work in a hospital?|Does",
  "92. (did) ________ the students pass the test?|Did",
  "93. (have) ________ they cleaned the room?|Have",
  "94. When (do) ________ you usually go to bed?|do",
  "95. Why (did) ________ she leave early yesterday?|did",
  "96. (has) ________ he ever driven a car?|Has",
  "97. (do) ________ you understand this word?|Do",
  "98. What (did) ________ you eat for dinner last night?|did",
  "99. (have) ________ we met before?|Have",
  "100. (does) ________ he play the guitar?|Does"
];

const part3Data = [
  "Accommodation|Chỗ ở", "Address|Địa chỉ", "Airport|Sân bay", "Amount|Số lượng", "Application|Đơn xin việc", "Appointment|Cuộc hẹn", "Attend|Tham dự", "Baggage|Hành lý", "Book|Đặt trước", "Branch|Chi nhánh", "Cancel|Hủy bỏ", "Candidate|Ứng cử viên", "Certificate|Chứng chỉ", "Charge|Tính phí", "Collect|Thu thập", "Contact|Liên lạc", "Contract|Hợp đồng", "Cost|Chi phí", "Customer|Khách hàng", "Damage|Sự thiệt hại", "Deliver|Giao hàng", "Department|Phòng ban", "Deposit|Tiền đặt cọc", "Detail|Chi tiết", "Discount|Sự giảm giá", "Document|Tài liệu", "Employee|Nhân viên", "Employer|Người sử dụng lao động", "Equipment|Thiết bị", "Event|Sự kiện", "Facility|Cơ sở vật chất", "Fee|Lệ phí", "Flight|Chuyến bay", "Form|Mẫu đơn", "Include|Bao gồm", "Information|Thông tin", "Interview|Phỏng vấn", "Location|Địa điểm", "Luggage|Hành lý", "Manager|Người quản lý", "Notice|Thông báo", "Offer|Lời đề nghị", "Organize|Tổ chức", "Passport|Hộ chiếu", "Payment|Sự thanh toán", "Price|Giá cả", "Provide|Cung cấp", "Rent|Thuê", "Reserve|Đặt trước", "Schedule|Lịch trình"
];

// --- TYPES ---
interface Question {
  id: string;
  prompt: string;
  answer: string;
}

interface Archetype {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
}

// --- CONSTANTS ---
const BOT_TOKEN = '8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY';
const CHAT_ID = '6789535208';

const ARCHETYPES: Archetype[] = [
  { id: 'warrior', name: 'Warrior', description: 'Brave, strong, and ready for any challenge.', icon: Sword },
  { id: 'leader', name: 'Leader', description: 'Strategic, confident, and born to guide others.', icon: Crown },
  { id: 'sage', name: 'Sage', description: 'Knowledgeable, reflective, and seeking the truth.', icon: BookOpen },
  { id: 'creator', name: 'Creator', description: 'Creative, imaginative, and building the future.', icon: Palette },
  { id: 'explorer', name: 'Explorer', description: 'Independent, adventurous, and always discovering.', icon: Compass },
  { id: 'lover', name: 'Lover', description: 'Connected, passionate, and valuing relationships.', icon: Heart },
  { id: 'caregiver', name: 'Caregiver', description: 'Compassionate, protective, and helping others.', icon: HandHelping },
  { id: 'jester', name: 'Jester', description: 'Joyful, lighthearted, and living in the moment.', icon: Laugh },
];

export default function App() {
  // --- NEW STATE ---
  const [studentName, setStudentName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<string | null>(null);
  const [testStarted, setTestStarted] = useState(false);

  // --- EXISTING STATE ---
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse Data
  const part1: Question[] = part1Data.map((s, i) => {
    const [prompt, answer] = s.split('|');
    return { id: `p1-${i}`, prompt, answer };
  });

  const part2: Question[] = part2Data.map((s, i) => {
    const [prompt, answer] = s.split('|');
    return { id: `p2-${i}`, prompt, answer };
  });

  const part3: Question[] = part3Data.map((s, i) => {
    const [answer, prompt] = s.split('|');
    return { id: `p3-${i}`, prompt, answer };
  });

  const totalQuestions = part1.length + part2.length + part3.length;

  // Fullscreen Logic
  const handleStartTest = async () => {
    if (!studentName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!selectedArchetype) {
      setError("Please select an archetype.");
      return;
    }

    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      setTestStarted(true);
      setError(null);
      setAnswers({});
      setResult(null);
    } catch (err) {
      console.error("Fullscreen request failed", err);
      setError("Please allow fullscreen to start the test.");
    }
  };

  const resetTest = useCallback(() => {
    setTestStarted(false);
    setAnswers({});
    setResult(null);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && testStarted) {
        alert("Fullscreen exited! The test has been reset for security reasons.");
        resetTest();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [testStarted, resetTest]);

  // Submit Logic
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    let score = 0;
    const allQuestions = [...part1, ...part2, ...part3];

    allQuestions.forEach((q) => {
      const userAnswer = (answers[q.id] || '').trim().toLowerCase();
      const correctAnswer = q.answer.trim().toLowerCase();
      if (userAnswer === correctAnswer) {
        score++;
      }
    });

    const resultData = { score, total: totalQuestions };
    setResult(resultData);

    const score10 = ((score / totalQuestions) * 10).toFixed(1);
    const archetypeLabel = ARCHETYPES.find(a => a.id === selectedArchetype)?.name || selectedArchetype;

    // Telegram Notification via Proxy
    try {
      const message = `🎯 *IELTS PRACTICE TEST Submitted!*\n\n👤 Name: ${studentName}\n🎭 Archetype: ${archetypeLabel}\n📊 Score: ${score10}/10\n📈 Raw: ${score}/${totalQuestions}\n⏰ Time: ${new Date().toLocaleString()}`;
      
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          botToken: BOT_TOKEN,
          chatId: CHAT_ID
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send report');
      }
    } catch (err) {
      console.error("Telegram report failed", err);
    } finally {
      setIsSubmitting(false);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleInputChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      <AnimatePresence mode="wait">
        {!testStarted && !result ? (
          // --- WELCOME & ARCHETYPE SELECTION SCREEN ---
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                <ClipboardCheck className="w-8 h-8 text-emerald-500" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                IELTS <span className="text-emerald-500 italic">Mastery</span>
              </h1>
              <p className="text-zinc-400 max-w-md mx-auto text-lg">
                Enter your identity and choose your path to begin the assessment.
              </p>
            </div>

            <div className="w-full max-w-md mb-12">
              <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-2 ml-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-emerald-500 transition-all text-emerald-400 placeholder:text-zinc-700"
                />
              </div>
            </div>

            <div className="w-full mb-12">
              <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-6 text-center">
                Choose Your Archetype
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {ARCHETYPES.map((archetype) => {
                  const Icon = archetype.icon;
                  const isSelected = selectedArchetype === archetype.id;
                  return (
                    <button
                      key={archetype.id}
                      onClick={() => setSelectedArchetype(archetype.id)}
                      className={`group flex flex-col items-center p-6 rounded-2xl border transition-all duration-300 ${
                        isSelected 
                          ? 'bg-emerald-500/10 border-emerald-500 shadow-lg shadow-emerald-500/10' 
                          : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                        isSelected ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-zinc-400 group-hover:text-zinc-200'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className={`font-bold mb-1 ${isSelected ? 'text-emerald-400' : 'text-zinc-200'}`}>
                        {archetype.name}
                      </h4>
                      <p className="text-[10px] text-zinc-500 text-center leading-tight">
                        {archetype.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="space-y-4 w-full max-w-xs">
              <button
                onClick={handleStartTest}
                className="w-full group relative flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-4 px-8 rounded-2xl transition-all active:scale-95 shadow-lg shadow-emerald-900/20"
              >
                <Play className="w-5 h-5 fill-current" />
                Start Test as {selectedArchetype ? ARCHETYPES.find(a => a.id === selectedArchetype)?.name : '...'}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-red-400 text-sm justify-center"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : result ? (
          // --- RESULT SCREEN ---
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-8 border-4 border-emerald-500/20 relative">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
            </div>
            
            <h2 className="text-3xl font-bold mb-2">Assessment Complete</h2>
            <p className="text-zinc-400 mb-8">Well done, {studentName}. Your results have been recorded.</p>
            
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-12 w-full max-w-sm">
              <div className="text-6xl font-black text-emerald-500 mb-2">
                {((result.score / result.total) * 10).toFixed(1)}<span className="text-zinc-700 text-3xl">/10</span>
              </div>
              <div className="text-sm text-zinc-500 uppercase tracking-widest">Final IELTS Score</div>
              <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between text-xs text-zinc-500">
                <span>Raw: {result.score}/{result.total}</span>
                <span>Archetype: {ARCHETYPES.find(a => a.id === selectedArchetype)?.name}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setResult(null);
                setTestStarted(false);
                setStudentName('');
                setSelectedArchetype(null);
              }}
              className="text-zinc-400 hover:text-white transition-colors text-sm underline underline-offset-4"
            >
              Return to Home
            </button>
          </motion.div>
        ) : (
          // --- TEST SCREEN ---
          <motion.div
            key="test"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto px-6 py-12"
          >
            <header className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-md py-4 mb-12 border-b border-zinc-900 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-emerald-500">{studentName}'s Test</h2>
                <p className="text-xs text-zinc-500 uppercase tracking-tighter">
                  {ARCHETYPES.find(a => a.id === selectedArchetype)?.name} Mode · Fullscreen Active
                </p>
              </div>
              <div className="text-sm font-mono bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800">
                Progress: {Object.keys(answers).length}/{totalQuestions}
              </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-20 pb-32">
              {/* SECTION 1 */}
              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-black text-zinc-800">01</span>
                  <h3 className="text-2xl font-bold">General Knowledge</h3>
                </div>
                <div className="grid gap-6">
                  {part1.map((q, idx) => (
                    <div key={q.id} className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition-colors">
                      <p className="mb-4 text-zinc-300 leading-relaxed">{idx + 1}. {q.prompt}</p>
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        placeholder="Your answer..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-all text-emerald-400 placeholder:text-zinc-700"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 2 */}
              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-black text-zinc-800">02</span>
                  <h3 className="text-2xl font-bold">Grammar & Tenses</h3>
                </div>
                <div className="grid gap-4">
                  {part2.map((q) => (
                    <div key={q.id} className="flex flex-col md:flex-row md:items-center gap-4 bg-zinc-900/30 p-4 rounded-xl border border-zinc-900">
                      <p className="flex-1 text-zinc-400 text-sm">{q.prompt}</p>
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        className="w-full md:w-64 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition-all text-sm text-emerald-400"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 3 */}
              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-black text-zinc-800">03</span>
                  <h3 className="text-2xl font-bold">Vocabulary Translation</h3>
                </div>
                <p className="text-zinc-500 text-sm italic">Translate the following Vietnamese words into English.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {part3.map((q) => (
                    <div key={q.id} className="flex items-center justify-between gap-4 bg-zinc-900/30 p-4 rounded-xl border border-zinc-900">
                      <span className="text-zinc-300 font-medium min-w-[120px]">{q.prompt}</span>
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500 transition-all text-sm text-emerald-400"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* SUBMIT FOOTER */}
              <div className="fixed bottom-0 left-0 right-0 p-6 bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-900 flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full max-w-md bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-emerald-500/20 transition-all active:scale-95"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting Results...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Final Test
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOBAL BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
