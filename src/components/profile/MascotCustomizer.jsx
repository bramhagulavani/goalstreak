import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Crown, Glasses, PartyPopper, Sparkles, Ban, Scissors, User } from 'lucide-react';
import GoalMascot from '../mascot/GoalMascot';

export default function MascotCustomizer({ profile, onUpdateProfile }) {
  const outfitColors = [
    { id: 'purple', name: 'Purple Glow', bg: 'bg-purple-600' },
    { id: 'cyan', name: 'Cyber Cyan', bg: 'bg-sky-500' },
    { id: 'coral', name: 'Neon Coral', bg: 'bg-rose-500' },
    { id: 'emerald', name: 'Emerald', bg: 'bg-emerald-500' },
    { id: 'amber', name: 'Golden Sun', bg: 'bg-amber-500' },
  ];

  const hairColors = [
    { id: 'dark', name: 'Dark Slate', bg: 'bg-slate-900' },
    { id: 'brown', name: 'Chestnut', bg: 'bg-amber-900' },
    { id: 'blonde', name: 'Golden Blonde', bg: 'bg-amber-400' },
    { id: 'blue', name: 'Electric Blue', bg: 'bg-blue-600' },
  ];

  const accessories = [
    { id: 'glasses', name: 'Cool Glasses', icon: Glasses },
    { id: 'cap', name: 'Stylish Cap', icon: User },
    { id: 'crown', name: 'Royal Crown', icon: Crown },
    { id: 'party', name: 'Party Hat', icon: PartyPopper },
    { id: 'sparkles', name: 'Aura Sparkles', icon: Sparkles },
    { id: 'none', name: 'Classic (None)', icon: Ban },
  ];

  const currentColor = profile?.mascot_color || 'purple';
  const currentHairColor = profile?.mascot_hair_color || 'dark';
  const currentAccessory = profile?.mascot_accessory || 'glasses';

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-xl flex flex-col md:flex-row items-center gap-8">
      {/* Live Mascot Preview */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <GoalMascot
          color={currentColor}
          hairColor={currentHairColor}
          accessory={currentAccessory}
          speechText="Customize my style!"
          size="lg"
        />
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white/90 px-3 py-1.5 rounded-full border border-purple-200 shadow-xs">
          <User className="w-4 h-4 text-purple-600" />
          <span>Companion Mascot "Kai"</span>
        </div>
      </div>

      {/* Selector Controls */}
      <div className="flex-1 w-full flex flex-col gap-6">
        {/* Outfit Color Palette */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-600" />
            <span>Hoodie / Outfit Color</span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            {outfitColors.map((c) => {
              const isSelected = currentColor === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onUpdateProfile({ mascot_color: c.id, mascot_c1_color: c.id })}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${c.bg}`} />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hair Color Selection */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Scissors className="w-4 h-4 text-amber-600" />
            <span>Hair Color & Style</span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            {hairColors.map((h) => {
              const isSelected = currentHairColor === h.id;
              return (
                <button
                  key={h.id}
                  onClick={() => onUpdateProfile({ mascot_hair_color: h.id })}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-md scale-105 ring-2 ring-amber-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${h.bg}`} />
                  <span>{h.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessory Selection */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Crown className="w-4 h-4 text-purple-600" />
            <span>Accessory Style</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {accessories.map((acc) => {
              const isSelected = currentAccessory === acc.id;
              const IconComp = acc.icon;
              return (
                <button
                  key={acc.id}
                  onClick={() => onUpdateProfile({ mascot_accessory: acc.id, mascot_c1_accessory: acc.id })}
                  className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <IconComp className="w-4 h-4 text-purple-600" />
                  <span>{acc.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
