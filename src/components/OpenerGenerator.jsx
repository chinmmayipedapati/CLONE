import { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OpenerGenerator = () => {
  const [bio, setBio] = useState('');
  const [openers, setOpeners] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = () => {
    if (!bio.trim()) return;
    setIsGenerating(true);
    setOpeners([]);

    setTimeout(() => {
      const mockOpeners = [
        `I saw you like ${bio.split(' ')[0] || 'your interests'} - that's actually pretty cool. What's the best part about it?`,
        `Be honest, how many people have used a cheesy line about "${bio.split(' ')[0] || 'your bio'}" on you today?`,
        `You seem like you have good taste. What's the last thing that made you smile?`
      ];
      setOpeners(mockOpeners);
      setIsGenerating(false);
    }, 1500);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400 ml-1">Profile Description</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Enter their bio or interests (e.g. 'loves hiking, sushi, and vintage cars')"
          className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating || !bio.trim()}
        className="w-full gradient-bg py-4 rounded-2xl font-bold text-white shadow-lg shadow-primary/25 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Openers
          </>
        )}
      </button>

      <div className="space-y-3 pb-4">
        <AnimatePresence>
          {openers.map((opener, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-4 rounded-2xl group relative"
            >
              <p className="text-sm leading-relaxed pr-8">{opener}</p>
              <button
                onClick={() => copyToClipboard(opener, index)}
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

export default OpenerGenerator;
