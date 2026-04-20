import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Play, 
  RotateCcw, 
  ChevronRight, 
  Trophy,
  History,
  Languages,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Data: 50 Phrases ---

interface Phrase {
  sp: string;
  am: string;
}

const PHRASES: Phrase[] = [
  { sp: "Hablo español", am: "Ես խոսում եմ իսպաներեն" },
  { sp: "¿Hablas inglés?", am: "Խոսո՞ւմ ես անգլերեն:" },
  { sp: "Ella habla despacio", am: "Նա դանդաղ է խոսում:" },
  { sp: "Nosotros hablamos mucho", am: "Մենք շատ ենք խոսում:" },
  { sp: "Ellos hablan catalán", am: "Նրանք խոսում են կատալոներեն:" },
  { sp: "¿Puedo hablar contigo?", am: "Կարո՞ղ եմ խոսել քեզ հետ:" },
  { sp: "Habla con tu padre", am: "Խոսիր հորդ հետ:" },
  { sp: "No hablo francés", am: "Ֆրանսերեն չեմ խոսում:" },
  { sp: "Hablamos por teléfono", am: "Խոսում ենք հեռախոսով:" },
  { sp: "Siempre habla de fútbol", am: "Միշտ ֆուտբոլից է խոսում:" },
  { sp: "Quiero hablar español", am: "Ուզում եմ իսպաներեն խոսել:" },
  { sp: "Usted habla muy bien", am: "Դուք շատ լավ եք խոսում:" },
  { sp: "¿Qué hablas?", am: "Ի՞նչ ես խոսում:" },
  { sp: "Hablar es fácil", am: "Խոսելը հեշտ է:" },
  { sp: "Habláis muy rápido", am: "Դուք շատ արագ եք խոսում:" },
  { sp: "Ella no me habla", am: "Նա ինձ հետ չի խոսում:" },
  { sp: "Hablemos de eso", am: "Եկեք խոսենք դրա մասին:" },
  { sp: "Como una manzana", am: "Ես խնձոր եմ ուտում:" },
  { sp: "¿Qué comes?", am: "Ի՞նչ ես ուտում:" },
  { sp: "Él come mucho", am: "Նա շատ է ուտում:" },
  { sp: "Comemos en casa", am: "Մենք տանն ենք ուտում:" },
  { sp: "Ellos comen pizza", am: "Նրանք պիցցա են ուտում:" },
  { sp: "Quiero comer algo", am: "Ուզում եմ մի բան ուտել:" },
  { sp: "Buen provecho", am: "Բարի ախորժակ" },
  { sp: "No como carne", am: "Միս չեմ ուտում:" },
  { sp: "Comes muy sano", am: "Շատ առողջ ես ուտում:" },
  { sp: "Coméis en el restaurante", am: "Դուք ռեստորանում եք ուտում:" },
  { sp: "Ella come despacio", am: "Նա դանդաղ է ուտում:" },
  { sp: "Vamos a comer", am: "Գնանք ուտելու:" },
  { sp: "Comemos paella", am: "Պաելյա ենք ուտում:" },
  { sp: "Me gusta comer chocolate", am: "Սիրում եմ շոկոլադ ուտել:" },
  { sp: "¿A qué hora comes?", am: "Ժամը քանիսի՞ն ես ուտում:" },
  { sp: "Ellos comen con nosotros", am: "Նրանք ուտում են մեզ հետ:" },
  { sp: "Vivo en Madrid", am: "Ես ապրում եմ Մադրիդում:" },
  { sp: "¿Dónde vives?", am: "Որտե՞ղ ես ապրում:" },
  { sp: "Él vive solo", am: "Նա մենակ է ապրում:" },
  { sp: "Vivimos en Armenia", am: "Մենք ապրում ենք Հայաստանում:" },
  { sp: "Ellos viven en España", am: "Նրանք ապրում են Իսպանիայում:" },
  { sp: "Quiero vivir aquí", am: "Ուզում եմ այստեղ ապրել:" },
  { sp: "Vivir es soñar", am: "Ապրել նշանակում է երազել:" },
  { sp: "Vivís muy cerca", am: "Դուք շատ մոտ եք ապրում:" },
  { sp: "Ella vive con sus padres", am: "Նա ապրում է ծնողների հետ:" },
  { sp: "No vivo en la ciudad", am: "Ես քաղաքում չեմ ապրում:" },
  { sp: "Vivimos muy felices", am: "Մենք շատ երջանիկ ենք ապրում:" },
  { sp: "¿Vives con alguien?", am: "Ինչ-որ մեկի հե՞տ ես ապրում:" },
  { sp: "Ellos viven lejos", am: "Նրանք հեռու են ապրում:" },
  { sp: "Me gusta vivir aquí", am: "Սիրում եմ այստեղ ապրել:" },
  { sp: "Usted vive en el centro", am: "Դուք կենտրոնում եք ապրում:" },
  { sp: "Vivimos bien", am: "Մենք լավ ենք ապրում:" },
  { sp: "¡Viva la vida!", am: "Կեցցե՜ կյանքը:" }
];

export default function SpeechMaster() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<{phrase: string, success: boolean}[]>([]);
  const [unsupported, setUnsupported] = useState(false);
  const [view, setView] = useState<'intro' | 'game' | 'results'>('intro');

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setUnsupported(true);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      checkAnswer(text);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      console.error(event.error);
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const checkAnswer = (spokenText: string) => {
    const target = PHRASES[currentIdx].sp.toLowerCase().replace(/[¿?!¡]/g, '').trim();
    const spoken = spokenText.toLowerCase().replace(/[¿?!¡]/g, '').trim();

    // Flexible matching: clean special characters and check if spoken contains major words
    if (spoken === target || target.includes(spoken) || spoken.includes(target)) {
      setResult('success');
      setScore(s => s + 1);
      setHistory(h => [...h, { phrase: PHRASES[currentIdx].sp, success: true }]);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    } else {
      setResult('fail');
      setHistory(h => [...h, { phrase: PHRASES[currentIdx].sp, success: false }]);
    }
  };

  const startRecording = () => {
    if (!recognitionRef.current) return;
    setTranscript('');
    setResult(null);
    setIsRecording(true);
    recognitionRef.current.start();
  };

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(PHRASES[currentIdx].sp);
    utterance.lang = 'es-ES';
    window.speechSynthesis.speak(utterance);
  };

  const nextQuestion = () => {
    if (currentIdx + 1 < PHRASES.length) {
      setCurrentIdx(i => i + 1);
      setTranscript('');
      setResult(null);
    } else {
      setView('results');
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setScore(0);
    setHistory([]);
    setResult(null);
    setTranscript('');
    setView('game');
  };

  if (unsupported) {
    return (
      <div className="min-h-screen bg-slate-950 flex shadow-inner items-center justify-center p-8 text-white text-center font-sans">
        <div className="max-w-md space-y-6">
          <MicOff size={64} className="mx-auto text-rose-500 animate-pulse" />
          <h1 className="text-3xl font-black uppercase tracking-tighter">Սարքը չի աջակցվում</h1>
          <p className="text-slate-400 font-medium">Ձեր բրաուզերը չի աջակցում Speech Recognition API-ն: Խնդրում ենք օգտագործել Chrome կամ Safari:</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
         <div className="absolute top-10 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-[120px]" />
         <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-12 border-b border-white/5 pb-6">
           <div className="space-y-1">
              <h1 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">
                 VOZ <span className="text-orange-500 underline decoration-2 underline-offset-4">ESPAÑOLA</span>
              </h1>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                 <Languages size={12} className="text-orange-400" /> Speak, Listen & Master
              </p>
           </div>
           
           {view === 'game' && (
              <div className="flex items-center gap-4 bg-white/5 backdrop-blur-xl px-6 py-2 rounded-full border border-white/10">
                 <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-slate-500 uppercase">Առաջընթաց</span>
                    <span className="text-sm font-black italic">{currentIdx + 1}/{PHRASES.length}</span>
                 </div>
                 <div className="w-px h-6 bg-white/10" />
                 <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-slate-500 uppercase">Միավոր</span>
                    <span className="text-sm font-black italic text-orange-400">{score}</span>
                 </div>
              </div>
           )}
        </header>

        <main className="flex-1 flex flex-col justify-center">
           <AnimatePresence mode="wait">
              {view === 'intro' && (
                 <motion.div 
                   key="intro"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   className="text-center space-y-12"
                 >
                    <div className="space-y-4">
                       <h2 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] text-white">
                          ԱՐՏԱՍԱՆԻ՛Ր <br /> <span className="text-blue-500">ԻՍՊԱՆԵՐԵՆ</span>
                       </h2>
                       <p className="text-slate-400 max-w-lg mx-auto font-medium text-sm md:text-lg leading-relaxed px-6">
                          Սովորիր 'Hablar', 'Comer' և 'Vivir' բայերի օգտագործումը: Լսիր, ձայնագրիր և ստացիր ակնթարթային հետադարձ կապ:
                       </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                       {[
                         { icon: <Volume2 />, label: "ԼՍԵԼ", desc: "Իմացիր ճիշտ արտասանությունը" },
                         { icon: <Mic />, label: "ԽՈՍԵԼ", desc: "Ձայնագրիր քո տարբերակը" },
                         { icon: <CheckCircle2 />, label: "ՍՏՈՒԳԵԼ", desc: "Ավտոմատ վերլուծություն" }
                       ].map((item, i) => (
                         <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-3xl space-y-3">
                            <div className="text-orange-500">{item.icon}</div>
                            <h3 className="font-black italic uppercase text-xs tracking-widest">{item.label}</h3>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">{item.desc}</p>
                         </div>
                       ))}
                    </div>

                    <button 
                      onClick={() => setView('game')}
                      className="group bg-white text-black px-12 py-6 rounded-full font-black uppercase text-xl italic flex items-center gap-4 mx-auto hover:bg-orange-500 hover:text-white transition-all shadow-2xl shadow-white/10"
                    >
                       ՍԿՍԵԼ ՄԱՐԶՈՒՄԸ <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                    </button>
                 </motion.div>
              )}

              {view === 'game' && (
                 <motion.div 
                   key="game"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="space-y-8 md:space-y-12"
                 >
                    <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-20 text-center space-y-10 relative overflow-hidden">
                       
                       {/* Progress bar top */}
                       <div className="absolute top-0 left-0 h-1 bg-orange-500 transition-all duration-500" style={{ width: `${(currentIdx + 1) / PHRASES.length * 100}%` }} />

                       <div className="space-y-2">
                          <span className="text-blue-400 font-black uppercase text-[10px] tracking-[0.4em] italic mb-4 block">ԱՐՏԱՀԱՅՏՈՒԹՅՈՒՆ</span>
                          <h2 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter text-white leading-tight">
                             {PHRASES[currentIdx].sp}
                          </h2>
                          <p className="text-xl md:text-3xl font-bold text-slate-500 italic uppercase mt-4">
                             {PHRASES[currentIdx].am}
                          </p>
                       </div>

                       <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                          <button 
                            onClick={speak}
                            className="w-20 h-20 md:w-28 md:h-28 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-xl shadow-blue-500/20 group"
                          >
                             <Volume2 size={32} className="group-hover:animate-pulse" />
                          </button>

                          <div className="relative">
                            <motion.button 
                               onClick={startRecording}
                               disabled={isRecording}
                               animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
                               transition={isRecording ? { repeat: Infinity, duration: 2 } : {}}
                               className={`w-32 h-32 md:w-44 md:h-44 rounded-full flex items-center justify-center transition-all relative z-10
                                 ${isRecording ? 'bg-orange-600 shadow-2xl shadow-orange-600/40' : 'bg-white text-black hover:bg-orange-500 hover:text-white'}
                               `}
                            >
                               {isRecording ? <Mic size={48} className="animate-pulse" /> : <Mic size={48} />}
                            </motion.button>
                            {isRecording && (
                               <div className="absolute inset-x-0 -bottom-10 text-center">
                                  <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest animate-bounce">Լսում եմ...</span>
                               </div>
                            )}
                          </div>
                       </div>

                       {transcript && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-black/40 p-6 rounded-3xl border border-white/5 inline-block"
                          >
                             <div className="flex items-center gap-3">
                                <Info size={16} className="text-slate-500" />
                                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ԴՈՒ ԱՍԱՑԻՐ․</span>
                             </div>
                             <p className="text-2xl font-black italic text-white mt-2">"{transcript}"</p>
                          </motion.div>
                       )}
                    </div>

                    <div className="h-24 md:h-32 flex items-center justify-center">
                       <AnimatePresence mode="wait">
                          {result === 'success' ? (
                             <motion.div 
                                key="success"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center gap-6 w-full"
                             >
                                <div className="flex items-center gap-4 bg-emerald-500/10 text-emerald-500 px-8 py-4 rounded-full border border-emerald-500/20">
                                   <CheckCircle2 size={32} />
                                   <span className="text-2xl font-black italic uppercase italic">ՀՐԱՇԱԼԻ՜ Է</span>
                                </div>
                                <button 
                                  onClick={nextQuestion}
                                  className="group bg-white text-black px-12 py-5 rounded-full font-black uppercase text-base italic flex items-center gap-3 hover:bg-emerald-500 hover:text-white transition-all shadow-xl"
                                >
                                   Հաջորդը <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                                </button>
                             </motion.div>
                          ) : result === 'fail' ? (
                             <motion.div 
                                key="fail"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center gap-6 w-full"
                             >
                                <div className="flex items-center gap-4 bg-rose-500/10 text-rose-500 px-8 py-4 rounded-full border border-rose-500/20">
                                   <XCircle size={32} />
                                   <span className="text-2xl font-black italic uppercase italic">ՓՈՐՁԻ՛Ր ՆՈՐԻՑ</span>
                                </div>
                                <div className="flex gap-4">
                                   <button 
                                     onClick={startRecording}
                                     className="px-8 py-5 bg-white/5 border border-white/10 rounded-full font-black uppercase text-sm italic hover:bg-white hover:text-black transition-all"
                                   >
                                      Կրկին ձայնագրել
                                   </button>
                                   <button 
                                     onClick={nextQuestion}
                                     className="px-8 py-5 bg-slate-800 text-slate-400 rounded-full font-black uppercase text-sm italic hover:bg-slate-700 transition-all"
                                   >
                                      Բաց թողնել
                                   </button>
                                </div>
                             </motion.div>
                          ) : null}
                       </AnimatePresence>
                    </div>
                 </motion.div>
              )}

              {view === 'results' && (
                 <motion.div 
                   key="results"
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center space-y-12"
                 >
                    <div className="relative inline-block">
                       <div className="absolute inset-0 bg-orange-500/30 blur-[80px] rounded-full animate-pulse" />
                       <div className="w-40 h-40 md:w-64 md:h-64 bg-gradient-to-br from-orange-400 to-orange-600 rounded-[3rem] flex items-center justify-center relative z-10 shadow-2xl border-b-8 border-orange-800">
                          <Trophy size={100} className="text-white drop-shadow-lg" />
                       </div>
                    </div>

                    <div className="space-y-4">
                       <h2 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
                          ՄԱՐԶՈՒՄՆ <br /> <span className="text-blue-500">ԱՎԱՐՏՎԱԾ Է</span>
                       </h2>
                       <div className="inline-flex items-baseline gap-4 bg-white/5 px-12 py-6 rounded-full border border-white/10 md:mt-6">
                          <span className="text-6xl md:text-[10rem] font-black italic tracking-tighter leading-none">{score}</span>
                          <span className="text-xl md:text-5xl font-black text-slate-600 italic">/ 50</span>
                       </div>
                    </div>

                    <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4 text-left">
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                          <History className="text-orange-500" />
                          <div>
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Պատմություն</p>
                             <p className="font-bold leading-tight uppercase">Վերջին 50 փորձերը</p>
                          </div>
                       </div>
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                          <Languages className="text-blue-500" />
                          <div>
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Բառապաշար</p>
                             <p className="font-bold leading-tight uppercase">Hablar, Comer, Vivir</p>
                          </div>
                       </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                       <button 
                         onClick={reset}
                         className="px-16 py-6 bg-white text-black rounded-full font-black uppercase text-xl italic flex items-center gap-4 hover:bg-orange-500 hover:text-white transition-all shadow-2xl shadow-white/5"
                       >
                         <RotateCcw size={20} /> ԿՐԿՆԵԼ
                       </button>
                       <button 
                         onClick={() => setView('intro')}
                         className="px-16 py-6 bg-white/5 border border-white/10 rounded-full font-black uppercase text-base italic hover:bg-white/10 transition-all"
                       >
                          ՄՈՒՏՔԱՅԻՆ ԷՋ
                       </button>
                    </div>
                 </motion.div>
              )}
           </AnimatePresence>
        </main>

        <footer className="mt-12 pt-8 border-t border-white/5 text-center opacity-40">
           <p className="text-[8px] font-black uppercase tracking-[0.5em] italic">Voz Española • Pronunciation Lab • v1.0 • 50 Stages</p>
        </footer>

      </div>
    </div>
  );
}
