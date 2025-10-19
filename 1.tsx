import React, { useState } from 'react';
import { User, Clock, TrendingUp, Mail } from 'lucide-react';

interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  profession: string;
  reason: string;
  timestamp: number;
  score: number;
  position: number;
}

const BioWaitlist = () => {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    profession: '',
    reason: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Bio-adaptive algorithm: scores based on multiple factors
  const calculateAdaptiveScore = (
    profession: string,
    reason: string,
    timestamp: number
  ): number => {
    let score = 0;

    // Professional relevance (0-40 points)
    const highPriorityProfs = ['developer', 'engineer', 'designer', 'researcher', 'founder', 'ceo'];
    const profLower = profession.toLowerCase();
    if (highPriorityProfs.some(p => profLower.includes(p))) {
      score += 40;
    } else {
      score += 20;
    }

    // Reason quality and length (0-30 points)
    const reasonLength = reason.trim().length;
    if (reasonLength > 100) score += 30;
    else if (reasonLength > 50) score += 20;
    else if (reasonLength > 20) score += 10;

    // Keyword matching in reason (0-20 points)
    const keywords = ['innovation', 'project', 'team', 'urgent', 'business', 'research', 'startup'];
    const reasonLower = reason.toLowerCase();
    const matchCount = keywords.filter(k => reasonLower.includes(k)).length;
    score += Math.min(matchCount * 5, 20);

    // Time-based decay (0-10 points) - earlier submissions get slight bonus
    const hoursSinceStart = (Date.now() - timestamp) / (1000 * 60 * 60);
    score += Math.max(10 - hoursSinceStart * 0.1, 0);

    return Math.round(score);
  };

  const handleSubmit = () => {
    
    if (!formData.name || !formData.email || !formData.profession || !formData.reason) {
      alert('Please fill all fields');
      return;
    }

    const timestamp = Date.now();
    const score = calculateAdaptiveScore(formData.profession, formData.reason, timestamp);
    
    const newEntry: WaitlistEntry = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      timestamp,
      score,
      position: 0
    };

    const updatedEntries = [...entries, newEntry]
      .sort((a, b) => b.score - a.score)
      .map((entry, index) => ({ ...entry, position: index + 1 }));

    setEntries(updatedEntries);
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({ name: '', email: '', profession: '', reason: '' });
      setSubmitted(false);
    }, 3000);
  };

  const userPosition = entries.find(e => e.email === formData.email)?.position;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-gray-800 to-black mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Priority Waitlist</h1>
          <p className="text-gray-400">Bio-adaptive algorithm for intelligent queue management</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profession / Role
              </label>
              <input
                type="text"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
                placeholder="Software Engineer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Why do you want early access?
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your use case and why you need priority access..."
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-gray-900 to-black text-white py-4 rounded-xl font-semibold hover:from-black hover:to-gray-800 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Join Waitlist
            </button>
          </div>

          {submitted && (
            <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-white border-2 border-gray-200 rounded-xl">
              <p className="text-center text-gray-800 font-medium">
                ✓ Successfully added to waitlist!
              </p>
            </div>
          )}
        </div>

        {entries.length > 0 && (
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-gray-800 to-black rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Current Queue</h2>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {entries.slice(0, 10).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 border-2 border-gray-100 rounded-xl hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-gray-800 to-black rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        #{entry.position}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{entry.name}</p>
                      <p className="text-sm text-gray-500 truncate">{entry.profession}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <div className="px-3 py-1 bg-gray-100 rounded-full">
                      <span className="text-xs font-medium text-gray-700">
                        Score: {entry.score}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl">
              <p className="text-center text-sm text-gray-600">
                <Clock className="w-4 h-4 inline mr-1" />
                Total entries: <span className="font-semibold">{entries.length}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BioWaitlist;