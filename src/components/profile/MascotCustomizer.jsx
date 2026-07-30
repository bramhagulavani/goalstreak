import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Crown, Glasses, PartyPopper, Sparkles, Ban } from 'lucide-react';
import GoalMascot from '../mascot/GoalMascot';

export default function MascotCustomizer({ profile, onUpdateProfile }) {
  const colors = [
    { id: 'purple', name: 'Purple Glow', bg: 'bg-purple-500' },
    { id: 'cyan', name: 'Cyber Cyan', bg: 'bg-cyan-500' },
    { id: 'pink', name: 'Neon Pink', bg: 'bg-rose-500' },
    { id: 'emerald', name: 'Mint Fresh', bg: 'bg-emerald-500' },
    { id: 'amber', name: 'Sunset Gold', bg: 'bg-amber-500' },
  ];

  const accessories = [
    { id: 'crown', name: 'Royal Crown', icon: Crown },
    { id: 'shades', name: 'Cool Shades', icon: Glasses },
    { id: 'party', name: 'Party Hat', icon: PartyPopper },
    { id: 'sparkles', name: 'Aura Sparkles', icon: Sparkles },
    { id: 'none', name: 'Classic (None)', icon: Ban },
  ];

  const currentColor = profile?.mascot_color || 'purple';
  const currentAccessory = profile?.mascot_accessory || 'crown';

  return (
    <div className="glass-card rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col md:flex-row items-center gap-8">
      {/* Live Preview */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <GoalMascot
          color={currentColor}
          accessory={currentAccessory}
          speechText="Customize my style!"
          size="lg"
        />
        <span className="text-xs font-semibold text-purple-300">Companion "Sparky"</span>
      </div>

      {/* Selector Controls */}
      <div className="flex-1 w-full flex flex-col gap-6">
        {/* Color Palette */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" />
            <span>Mascot Color Palette</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {colors.map((c) => {
              const isSelected = currentColor === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onUpdateProfile({ mascot_color: c.id })}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-purple-400 bg-purple-950/60 text-white shadow-lg scale-105 ring-2 ring-purple-400/50'
                      : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${c.bg}`} />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessory Picker */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>Companion Accessory</span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            {accessories.map((acc) => {
              const isSelected = currentAccessory === acc.id;
              const IconComp = acc.icon;
              return (
                <button
                  key={acc.id}
                  onClick={() => onUpdateProfile({ mascot_accessory: acc.id })}
                  className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/60 text-amber-200 shadow-lg scale-105 ring-2 ring-amber-400/50'
                      : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-white'
                  }`}
                >
                  <IconComp className="w-4 h-4 text-amber-400" />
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
