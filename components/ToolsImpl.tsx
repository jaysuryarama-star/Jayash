import React, { useState, useEffect, useRef } from 'react';
import { ToolId } from '../types';
import { QUOTES } from '../constants';
import { Copy, RefreshCw, Play, Square, TimerReset, Check, Divide, X as Multiply, Minus, Plus, Delete } from 'lucide-react';

interface ToolProps {
  toolId: ToolId;
}

// --- Helper Components ---
const Button = ({ onClick, children, variant = 'primary', className = '' }: any) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants: any = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-200",
    secondary: "bg-slate-200 text-slate-700 hover:bg-slate-300",
    outline: "border-2 border-slate-200 text-slate-600 hover:border-brand-500 hover:text-brand-600",
    ghost: "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
  };
  return <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>{children}</button>;
};

const Input = (props: any) => (
  <input {...props} className={`w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all ${props.className || ''}`} />
);

const Label = ({ children }: { children?: React.ReactNode }) => (
  <label className="block text-sm font-medium text-slate-600 mb-1">{children}</label>
);

// --- Tool Implementations ---

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef<number>(0);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const milli = Math.floor((ms % 1000) / 10);
    return (
      <div className="flex items-baseline gap-1 font-mono text-slate-800">
        <span className="text-6xl md:text-8xl font-bold tracking-tight">{min.toString().padStart(2, '0')}:{sec.toString().padStart(2, '0')}</span>
        <span className="text-3xl md:text-5xl font-medium text-slate-400">.{milli.toString().padStart(2, '0')}</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 py-8">
      {formatTime(time)}
      <div className="flex gap-4">
        <Button onClick={() => setIsRunning(!isRunning)} variant={isRunning ? 'secondary' : 'primary'} className="min-w-[120px]">
          {isRunning ? <><Square size={20} fill="currentColor" /> Stop</> : <><Play size={20} fill="currentColor" /> Start</>}
        </Button>
        <Button onClick={() => { setIsRunning(false); setTime(0); }} variant="outline">
          <TimerReset size={20} /> Reset
        </Button>
      </div>
    </div>
  );
};

const CountdownTimer = () => {
  const [duration, setDuration] = useState(60); // seconds
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsDone(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const format = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-8 py-4">
      <div className={`text-8xl font-mono font-bold transition-all duration-300 ${isDone ? 'text-red-500 animate-[bounce_1s_infinite]' : 'text-slate-800'}`}>
        {format(timeLeft)}
      </div>
      
      {isDone && <div className="text-xl font-bold text-red-500 animate-pulse">Time's Up!</div>}

      {!isRunning && !isDone && (
        <div className="w-full flex flex-col gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
           <Label>Quick Set:</Label>
           <div className="flex flex-wrap gap-2">
             {[1, 5, 10, 25, 30, 60].map(m => (
               <button key={m} onClick={() => { setDuration(m * 60); setTimeLeft(m * 60); }} className="px-4 py-2 bg-white border border-slate-200 hover:border-brand-500 hover:text-brand-600 shadow-sm rounded-lg text-sm font-semibold transition-all">
                 {m}m
               </button>
             ))}
           </div>
           <div className="mt-2">
             <Label>Custom (seconds):</Label>
             <div className="flex gap-2">
                <Input 
                    type="number" 
                    placeholder="Enter seconds..."
                    onChange={(e: any) => {
                        const val = parseInt(e.target.value) || 0;
                        setDuration(val);
                        setTimeLeft(val);
                    }}
                />
             </div>
           </div>
        </div>
      )}

      <div className="flex gap-4">
        {isDone ? (
             <Button onClick={() => { setIsDone(false); setTimeLeft(duration); }} variant="primary" className="w-full">
               Start New Timer
             </Button>
        ) : (
            <>
                <Button onClick={() => setIsRunning(!isRunning)} variant={isRunning ? 'secondary' : 'primary'} className="min-w-[120px]">
                   {isRunning ? 'Pause' : 'Start Timer'}
                </Button>
                <Button onClick={() => { setIsRunning(false); setTimeLeft(duration); }} variant="outline">
                   Reset
                </Button>
            </>
        )}
      </div>
    </div>
  );
};

const CalculatorTool = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  const handlePress = (val: string) => {
    if (val === 'C') {
      setDisplay('0');
      setExpression('');
      return;
    }
    if (val === 'DEL') {
        const newExpr = expression.slice(0, -1);
        setExpression(newExpr);
        setDisplay(newExpr || '0');
        return;
    }
    if (val === '=') {
      try {
        // eslint-disable-next-line no-eval
        const res = eval(expression.replace('x', '*'));
        setDisplay(res.toString());
        setExpression(res.toString());
      } catch {
        setDisplay('Error');
        setExpression('');
      }
      return;
    }
    
    const newExpr = expression === '0' && !isNaN(Number(val)) ? val : expression + val;
    setExpression(newExpr);
    setDisplay(newExpr);
  };

  const buttons = [
    'C', 'DEL', '%', '/',
    '7','8','9','x',
    '4','5','6','-',
    '1','2','3','+',
    '0','.','='
  ];

  const getIcon = (b: string) => {
      if (b === '/') return <Divide size={20} />;
      if (b === 'x') return <Multiply size={20} />;
      if (b === '-') return <Minus size={20} />;
      if (b === '+') return <Plus size={20} />;
      if (b === 'DEL') return <Delete size={20} />;
      return b;
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-900 p-6 rounded-3xl shadow-2xl">
      <div className="bg-slate-800 p-4 rounded-xl mb-6 text-right overflow-hidden flex flex-col justify-end h-28 border border-slate-700">
        <div className="text-slate-400 text-sm h-6 font-mono">{expression || ''}</div>
        <div className="text-4xl font-bold text-white tracking-widest font-mono">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {buttons.map(b => (
          <button 
            key={b} 
            onClick={() => handlePress(b)}
            className={`p-4 rounded-xl font-bold text-lg transition-all active:scale-95 flex items-center justify-center
              ${b === '=' ? 'bg-brand-600 text-white hover:bg-brand-500 col-span-2 shadow-lg shadow-brand-900/50' : 
                ['C', 'DEL'].includes(b) ? 'bg-slate-700 text-red-400 hover:bg-slate-600' :
                ['/','x','-','+','%'].includes(b) ? 'bg-slate-700 text-brand-400 hover:bg-slate-600' : 
                'bg-slate-800 text-slate-200 hover:bg-slate-700 shadow-md shadow-black/20'}`}
             style={b === '=' ? { gridColumn: 'span 2'} : {}}
          >
            {getIcon(b)}
          </button>
        ))}
      </div>
    </div>
  );
};

const QuoteGenerator = () => {
  const [quote, setQuote] = useState(QUOTES[0]);

  const newQuote = () => {
    let next = quote;
    while (next === quote && QUOTES.length > 1) {
      next = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    }
    setQuote(next);
  };

  return (
    <div className="text-center space-y-8 max-w-lg mx-auto py-8">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-10 rounded-2xl border border-indigo-100 shadow-xl relative">
            <span className="absolute top-6 left-6 text-8xl text-indigo-100 font-serif leading-none select-none">“</span>
            <p className="text-2xl font-serif text-slate-800 relative z-10 italic leading-relaxed">
                {quote.split('-')[0].trim()}
            </p>
            <p className="mt-6 text-indigo-600 font-bold uppercase tracking-wider text-sm relative z-10">— {quote.split('-')[1] || 'Unknown'}</p>
        </div>
        <div className="flex justify-center gap-4">
            <Button onClick={newQuote} className="px-8"><RefreshCw size={18} /> Inspire Me</Button>
            <Button variant="outline" onClick={() => navigator.clipboard.writeText(quote)}>
                <Copy size={18} /> Copy
            </Button>
        </div>
    </div>
  );
};

const WordCounter = () => {
  const [text, setText] = useState('');
  
  const stats = {
    words: text.trim() === '' ? 0 : text.trim().split(/\s+/).length,
    chars: text.length,
    charsNoSpace: text.replace(/\s/g, '').length,
    sentences: text.split(/[.!?]+/).filter(Boolean).length
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
            ['Words', stats.words], 
            ['Characters', stats.chars],
            ['No Spaces', stats.charsNoSpace],
            ['Sentences', stats.sentences]
        ].map(([l, v]) => (
            <div key={l} className="bg-white p-4 rounded-xl text-center border border-slate-200 shadow-sm hover:border-brand-200 transition-colors">
                <div className="text-3xl font-bold text-brand-600 mb-1">{v}</div>
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">{l}</div>
            </div>
        ))}
      </div>
      <div className="relative">
        <textarea 
            className="w-full h-64 p-5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-50 outline-none resize-none text-slate-700 text-lg leading-relaxed shadow-inner"
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
        <div className="absolute bottom-4 right-4 text-xs text-slate-300 pointer-events-none font-medium">
            Auto-updates as you type
        </div>
      </div>
      <div className="flex justify-end">
         <Button variant="ghost" onClick={() => setText('')} className="text-red-500 hover:text-red-600 hover:bg-red-50">
             Clear Text
         </Button>
      </div>
    </div>
  );
};

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [useSymbols, setUseSymbols] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    
    let chars = letters;
    if (useNumbers) chars += numbers;
    if (useSymbols) chars += symbols;

    let pass = '';
    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
    setCopied(false);
  };

  useEffect(() => { generate(); }, []);

  const copy = () => {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-md mx-auto space-y-8 py-4">
        <div className="relative group">
            <div className="bg-slate-900 text-emerald-400 p-6 rounded-2xl text-center text-2xl font-mono tracking-wider break-all shadow-xl border border-slate-800">
                {password}
            </div>
            <button 
                onClick={copy}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white border border-slate-700"
                title="Copy Password"
            >
                {copied ? <Check size={20} className="text-green-400"/> : <Copy size={20}/>}
            </button>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-100 space-y-6 shadow-lg">
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <Label>Password Length</Label>
                    <span className="font-mono bg-slate-100 px-2 py-1 rounded text-sm font-bold text-slate-700">{length}</span>
                </div>
                <input 
                    type="range" min="6" max="32" value={length} 
                    onChange={(e) => setLength(parseInt(e.target.value))}
                    className="w-full accent-brand-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
            </div>
            <div className="flex gap-8 pt-2">
                <label className="flex items-center gap-3 cursor-pointer group select-none">
                    <div className={`w-6 h-6 rounded flex items-center justify-center border transition-colors ${useNumbers ? 'bg-brand-600 border-brand-600' : 'bg-white border-slate-300'}`}>
                        {useNumbers && <Check size={14} className="text-white" />}
                    </div>
                    <input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} className="hidden" />
                    <span className="text-slate-700 font-medium group-hover:text-brand-700">Numbers</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group select-none">
                    <div className={`w-6 h-6 rounded flex items-center justify-center border transition-colors ${useSymbols ? 'bg-brand-600 border-brand-600' : 'bg-white border-slate-300'}`}>
                        {useSymbols && <Check size={14} className="text-white" />}
                    </div>
                    <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} className="hidden" />
                    <span className="text-slate-700 font-medium group-hover:text-brand-700">Symbols</span>
                </label>
            </div>
            <Button onClick={generate} className="w-full py-4 text-lg">Generate New Password</Button>
        </div>
    </div>
  );
};

const AgeCalculator = () => {
    const [birthDate, setBirthDate] = useState('');
    const [result, setResult] = useState<any>(null);

    const calculate = () => {
        if (!birthDate) return;
        const birth = new Date(birthDate);
        const now = new Date();
        
        let years = now.getFullYear() - birth.getFullYear();
        let months = now.getMonth() - birth.getMonth();
        let days = now.getDate() - birth.getDate();

        if (days < 0) {
            months--;
            days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }
        setResult({ years, months, days });
    };

    return (
        <div className="max-w-md mx-auto space-y-8 py-4">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                <div className="space-y-2">
                    <Label>Select your Date of Birth</Label>
                    <Input type="date" value={birthDate} onChange={(e:any) => setBirthDate(e.target.value)} className="bg-white" />
                </div>
                <Button onClick={calculate} className="w-full">Calculate Age</Button>
            </div>
            
            {result && (
                <div className="grid grid-cols-3 gap-4 text-center animate-[fade-in_0.5s_ease-out]">
                    <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg shadow-indigo-200">
                        <div className="text-4xl font-bold mb-1">{result.years}</div>
                        <div className="text-xs uppercase font-bold opacity-80">Years</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="text-4xl font-bold text-slate-800 mb-1">{result.months}</div>
                        <div className="text-xs uppercase text-slate-500 font-bold">Months</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="text-4xl font-bold text-slate-800 mb-1">{result.days}</div>
                        <div className="text-xs uppercase text-slate-500 font-bold">Days</div>
                    </div>
                </div>
            )}
        </div>
    );
};

const BMICalculator = () => {
    const [height, setHeight] = useState(''); // cm
    const [weight, setWeight] = useState(''); // kg
    const [bmi, setBmi] = useState<number | null>(null);

    const calculate = () => {
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);
        if (h && w) {
            setBmi(parseFloat((w / (h * h)).toFixed(1)));
        }
    };

    const getCategory = (b: number) => {
        if (b < 18.5) return { text: "Underweight", color: "text-blue-500", bg: "bg-blue-50 border-blue-100" };
        if (b < 25) return { text: "Normal weight", color: "text-green-500", bg: "bg-green-50 border-green-100" };
        if (b < 30) return { text: "Overweight", color: "text-orange-500", bg: "bg-orange-50 border-orange-100" };
        return { text: "Obese", color: "text-red-500", bg: "bg-red-50 border-red-100" };
    };

    const resultData = bmi ? getCategory(bmi) : null;

    return (
        <div className="max-w-md mx-auto space-y-8 py-4">
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Height (cm)</Label>
                    <Input type="number" value={height} onChange={(e:any) => setHeight(e.target.value)} placeholder="175" />
                </div>
                <div className="space-y-2">
                    <Label>Weight (kg)</Label>
                    <Input type="number" value={weight} onChange={(e:any) => setWeight(e.target.value)} placeholder="70" />
                </div>
            </div>
            <Button onClick={calculate} className="w-full">Calculate BMI</Button>

            {bmi !== null && resultData && (
                <div className={`text-center p-8 rounded-2xl border-2 ${resultData.bg} animate-[slide-up_0.3s_ease-out]`}>
                    <div className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-2">Your BMI Score</div>
                    <div className="text-6xl font-black text-slate-800 mb-4">{bmi}</div>
                    <div className={`text-xl font-bold px-4 py-2 rounded-full bg-white inline-block shadow-sm ${resultData.color}`}>
                        {resultData.text}
                    </div>
                </div>
            )}
        </div>
    );
};

const CaseConverter = () => {
    const [text, setText] = useState('');

    const transform = (type: 'upper' | 'lower' | 'title' | 'sentence') => {
        let res = '';
        if (type === 'upper') res = text.toUpperCase();
        if (type === 'lower') res = text.toLowerCase();
        if (type === 'title') res = text.replace(/\w\S*/g, (w) => (w.replace(/^\w/, (c) => c.toUpperCase())));
        if (type === 'sentence') res = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        setText(res);
    };

    return (
        <div className="space-y-6">
             <textarea 
                className="w-full h-40 p-5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none resize-none text-slate-700 text-lg shadow-inner"
                placeholder="Type your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button variant="secondary" onClick={() => transform('upper')}>UPPERCASE</Button>
                <Button variant="secondary" onClick={() => transform('lower')}>lowercase</Button>
                <Button variant="secondary" onClick={() => transform('title')}>Title Case</Button>
                <Button variant="secondary" onClick={() => transform('sentence')}>Sentence case</Button>
            </div>
            <div className="flex justify-end pt-2">
                <Button variant="outline" onClick={() => {navigator.clipboard.writeText(text)}}>
                    <Copy size={18} /> Copy Result
                </Button>
            </div>
        </div>
    );
};

// --- Main Export ---

export const ActiveTool = ({ toolId }: ToolProps) => {
  switch (toolId) {
    case ToolId.STOPWATCH: return <Stopwatch />;
    case ToolId.TIMER: return <CountdownTimer />;
    case ToolId.CALCULATOR: return <CalculatorTool />;
    case ToolId.QUOTE_GENERATOR: return <QuoteGenerator />;
    case ToolId.WORD_COUNTER: return <WordCounter />;
    case ToolId.PASSWORD_GENERATOR: return <PasswordGenerator />;
    case ToolId.AGE_CALCULATOR: return <AgeCalculator />;
    case ToolId.BMI_CALCULATOR: return <BMICalculator />;
    case ToolId.CASE_CONVERTER: return <CaseConverter />;
    default: return <div className="text-center">Tool not found</div>;
  }
};