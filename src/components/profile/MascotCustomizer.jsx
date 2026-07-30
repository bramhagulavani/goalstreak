import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Crown, Glasses, PartyPopper, Sparkles, Ban, User, Users } from 'lucide-react';
import GoalMascot from '../mascot/GoalMascot';

export default function MascotCustomizer({ profile, onUpdateProfile }) {
  const [activeCharTab, setActiveCharTab] = useState('c1'); // 'c1' for Leo, 'c2' for Maya

  const colorsC1 = [
    { id: 'purple', name: 'Purple Glow', bg: 'bg-purple-600' },
    { id: 'cyan', name: 'Cyber Cyan', bg: 'bg-sky-500' },
    { id: 'emerald', name: 'Emerald', bg: 'bg-emerald-500' },
    { id: 'amber', name: 'Gold Amber', bg: 'bg-amber-500' },
    { id: 'coral', name: 'Vibrant Coral', bg: 'bg-rose-500' },
  ];

  const colorsC2 = [
    { id: 'pink', name: 'Blush Pink', bg: 'bg-pink-500' },
    { id: 'purple', name: 'Lavender', bg: 'bg-purple-500' },
    { id: 'cyan', name: 'Sky Blue', bg: 'bg-cyan-500' },
    { id: 'mint', name: 'Mint Fresh', bg: 'bg-teal-500' },
    { id: 'peach', name: 'Peach Warmth', bg: 'bg-orange-400' },
  ];

  const accessories = [
    { id: 'crown', name: 'Royal Crown', icon: Crown },
    { id: 'shades', name: 'Cool Shades', icon: Glasses },
    { id: 'party', name: 'Party Hat', icon: PartyPopper },
    { id: 'sparkles', name: 'Aura Sparkles', icon: Sparkles },
    { id: 'none', name: 'Classic (None)', icon: Ban },
  ];

  const c1Color = profile?.mascot_c1_color || profile?.mascot_color || 'purple';
  const c1Accessory = profile?.mascot_c1_accessory || profile?.mascot_accessory || 'crown';

  const c2Color = profile?.mascot_c2_color || 'pink';
  const c2Accessory = profile?.mascot_c2_accessory || 'shades';

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/80 shadow-xl flex flex-col lg:flex-row items-center gap-8">
      {/* Live Duo Preview */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <GoalMascot
          c1Color={c1Color}
          c1Accessory={c1Accessory}
          c2Color={c2Color}
          c2Accessory={c2Accessory}
          speechText="Customize Leo & Maya!"
          size="lg"
        />
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white/80 px-3 py-1.5 rounded-full border border-purple-200 shadow-sm">
          <Users className="w-4 h-4 text-purple-600" />
          <span>Goal Duo Companion Team</span>
        </div>
      </div>

      {/* Selector Controls with Character Tabs */}
      <div className="flex-1 w-full flex flex-col gap-6">
        {/* Character Tab Selector */}
        <div className="flex items-center p-1 bg-slate-200/60 rounded-2xl border border-slate-300/50">
          <button
            onClick={() => setActiveCharTab('c1')}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all relative flex items-center justify-center gap-2 ${
              activeCharTab === 'c1' ? 'text-purple-950' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeCharTab === 'c1' && (
              <motion.div
                layoutId="mascotCharTab"
                className="absolute inset-0 bg-white rounded-xl shadow-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <User className="w-4 h-4 text-purple-600 relative z-10" />
            <span className="relative z-10">Character 1: Leo</span>
          </button>

          <button
            onClick={() => setActiveCharTab('c2')}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all relative flex items-center justify-center gap-2 ${
              activeCharTab === 'c2' ? 'text-pink-950' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeCharTab === 'c2' && (
              <motion.div
                layoutId="mascotCharTab"
                className="absolute inset-0 bg-white rounded-xl shadow-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <User className="w-4 h-4 text-pink-600 relative z-10" />
            <span className="relative z-10">Character 2: Maya</span>
          </button>
        </div>

        {/* Customization Options for Active Character */}
        {activeCharTab === 'c1' ? (
          /* Leo Controls */
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center gap-2">
                <Palette className="w-4 h-4 text-purple-600" />
                <span>Leo's Outfit Color</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {colorsC1.map((c) => {
                  const isSelected = c1Color === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => onUpdateProfile({ mascot_c1_color: c.id, mascot_color: c.id })}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                          : 'border-slate-200 bg-white/70 text-slate-600 hover:text-slate-900 hover:bg-white'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full ${c.bg}`} />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-500" />
                <span>Leo's Accessory</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {accessories.map((acc) => {
                  const isSelected = c1Accessory === acc.id;
                  const IconComp = acc.icon;
                  return (
                    <button
                      key={acc.id}
                      onClick={() => onUpdateProfile({ mascot_c1_accessory: acc.id, mascot_accessory: acc.id })}
                      className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-amber-400 bg-amber-50 text-amber-950 shadow-md scale-105 ring-2 ring-amber-400/40'
                          : 'border-slate-200 bg-white/70 text-slate-600 hover:text-slate-900 hover:bg-white'
                      }`}
                    >
                      <IconComp className="w-4 h-4 text-amber-500" />
                      <span>{acc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Maya Controls */
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center gap-2">
                <Palette className="w-4 h-4 text-pink-600" />
                <span>Maya's Outfit Color</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {colorsC2.map((c) => {
                  const isSelected = c2Color === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => onUpdateProfile({ mascot_c2_color: c.id })}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-pink-500 bg-pink-100 text-pink-950 shadow-md scale-105 ring-2 ring-pink-400/40'
                          : 'border-slate-200 bg-white/70 text-slate-600 hover:text-slate-900 hover:bg-white'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full ${c.bg}`} />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-500" />
                <span>Maya's Accessory</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {accessories.map((acc) => {
                  const isSelected = c2Accessory === acc.id;
                  const IconComp = acc.icon;
                  return (
                    <button
                      key={acc.id}
                      onClick={() => onUpdateProfile({ mascot_c2_accessory: acc.id })}
                      className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-bold transition-all ${
                        isSelected
                          ? 'border-amber-400 bg-amber-50 text-amber-950 shadow-md scale-105 ring-2 ring-amber-400/40'
                          : 'border-slate-200 bg-white/70 text-slate-600 hover:text-slate-900 hover:bg-white'
                      }`}
                    >
                      <IconComp className="w-4 h-4 text-amber-500" />
                      <span>{acc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
