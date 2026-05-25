import { useState } from 'react';
import { Camera, Copy, Check, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const tones = [
  { id: 'funny', label: 'Funny', emoji: '😂' },
  { id: 'flirty', label: 'Flirty', emoji: '😏' },
  { id: 'confident', label: 'Confident', emoji: '😎' },
  { id: 'direct', label: 'Direct', emoji: '🎯' },
];

const mockReplies = {
  funny: [
    "I'm not saying I'm a catch, but I did once find a $20 bill on the ground. 💸",
    "Do you believe in love at first sight, or should I walk by again? 😂",
    "My hobbies include overthinking and making bad jokes. How am I doing so far?"
  ],
  flirty: [
    "I was going to wait for you to text first, but I'm clearly not that patient. 😉",
    "You're dangerously close to being exactly my type.",
    "Stop being so cute, I'm trying to be productive here."
  ],
  confident: [
    "I think we'd be a problem together. The good kind. 🔥",
    "Let's skip the small talk. What's your favorite spot in the city?",
    "I usually have better lines, but you're making me forget them."
  ],
  direct: [
    "I'd love to take you out this weekend. Are you free Friday?",
    "You seem interesting. Let's grab a drink and see if the vibe matches.",
    "Coffee or cocktails? Your choice."
  ]
};

const ReplyGenerator = () => {
  const [input, setInput] = useState('');
  const [selectedTone, setSelectedTone] = useState('funny');
  const [replies, setReplies] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    setReplies([]);

    setTimeout(() => {
      setReplies(mockReplies[selectedTone]);
      setIsGenerating(false);
    }, 1500);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleFileUpload = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setInput("Hey! I saw your profile and thought you looked really cool. What are you up to this weekend?");
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400 ml-1">Paste Conversation</label>
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste the last few messages here..."
            className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
          />
          <label className="absolute bottom-4 right-4 cursor-pointer glass p-2 rounded-xl hover:bg-white/10 transition-colors">
            <Camera className="w-5 h-5 text-gray-400" />
            <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400 ml-1">Select Tone</label>
        <div className="grid grid-cols-2 gap-2">
          {tones.map((tone) => (
            <button
              key={tone.id}
              onClick={() => setSelectedTone(tone.id)}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                selectedTone === tone.id
                  ? 'bg-primary/20 border-primary text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              <span>{tone.emoji}</span>
              <span className="font-medium text-sm">{tone.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating || !input.trim()}
        className="w-full gradient-bg py-4 rounded-2xl font-bold text-white shadow-lg shadow-primary/25 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-5 h-5" />
            Get Rizz Options
          </>
        )}
      </button>

      <div className="space-y-3 pb-4">
        <AnimatePresence>
          {replies.map((reply, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-4 rounded-2xl group relative"
            >
              <p className="text-sm leading-relaxed pr-8">{reply}</p>
              <button
                onClick={() => copyToClipboard(reply, index)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
              >
                {copiedIndex === index ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReplyGenerator;
