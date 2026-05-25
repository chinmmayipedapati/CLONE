import { useState } from 'react';
import { Copy, Check, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const templates = [
  { id: 'short', label: 'Short & Sweet', emoji: '✨' },
  { id: 'funny', label: 'Funny', emoji: '🤡' },
  { id: 'mysterious', label: 'Mysterious', emoji: '🌑' },
  { id: 'adventurous', label: 'Adventurous', emoji: '⛰️' },
];

const BioWriter = () => {
  const [keywords, setKeywords] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('short');
  const [bios, setBios] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = () => {
    if (!keywords.trim()) return;
    setIsGenerating(true);
    setBios([]);

    setTimeout(() => {
      const mockBios = {
        short: [
          `${keywords} & good vibes.`,
          `Just here for the ${keywords.split(',')[0] || 'vibes'}.`,
          `${keywords} enthusiast.`
        ],
        funny: [
          `Professional ${keywords.split(',')[0] || 'procrastinator'}, amateur human.`,
          `If you like ${keywords.split(',')[0] || 'dogs'} and bad puns, we'll get along.`,
          `I'm actually 3 raccoons in a trench coat.`
        ],
        mysterious: [
          `Catch me if you can. ${keywords.split(',')[0] || ''}`,
          `Not all who wander are lost, but I definitely am.`,
          `Less is more.`
        ],
        adventurous: [
          `Always looking for the next ${keywords.split(',')[0] || 'adventure'}.`,
          `Currently planning my next trip. Want to join?`,
          `Nature, ${keywords}, and good company.`
        ]
      };
      setBios(mockBios[selectedTemplate]);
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
        <label className="text-sm font-medium text-gray-400 ml-1">About You</label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="Enter keywords (e.g. dogs, travel, coffee)"
          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400 ml-1">Style Template</label>
        <div className="grid grid-cols-2 gap-2">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                selectedTemplate === template.id
                  ? 'bg-secondary/20 border-secondary text-white'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
            >
              <span>{template.emoji}</span>
              <span className="font-medium text-sm">{template.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating || !keywords.trim()}
        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 py-4 rounded-2xl font-bold text-white shadow-lg shadow-rose-500/25 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            Write My Bio
          </>
        )}
      </button>

      <div className="space-y-3 pb-4">
        <AnimatePresence>
          {bios.map((bioText, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-4 rounded-2xl group relative"
            >
              <p className="text-sm leading-relaxed pr-8">{bioText}</p>
              <button
                onClick={() => copyToClipboard(bioText, index)}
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

export default BioWriter;
