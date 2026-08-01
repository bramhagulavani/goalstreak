import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Crown, Glasses, Sparkles, Ban, Sparkle, Heart, Cloud, GraduationCap, Flower, Headphones, Wand2, Sun, Sprout } from 'lucide-react';
import GoalMascot from '../mascot/GoalMascot';

export default function MascotCustomizer({ profile, onUpdateProfile }) {
  // Kai Body Colors
  const bodyColors = [
    { id: 'lavender', name: 'Lavender', bg: 'bg-purple-500' },
    { id: 'mint', name: 'Mint', bg: 'bg-emerald-400' },
    { id: 'coral', name: 'Coral', bg: 'bg-rose-400' },
    { id: 'peach', name: 'Peach', bg: 'bg-orange-400' },
    { id: 'sky blue', name: 'Sky Blue', bg: 'bg-sky-400' },
    { id: 'yellow', name: 'Yellow', bg: 'bg-amber-400' },
  ];

  // Kai Head Accessories
  const headAccessories = [
    { id: 'none', name: 'None', icon: Ban },
    { id: 'flower', name: 'Flower', icon: Flower },
    { id: 'headphones', name: 'Headphones', icon: Headphones },
    { id: 'graduation cap', name: 'Grad Cap', icon: GraduationCap },
    { id: 'leaf', name: 'Sprout Leaf', icon: Sprout },
    { id: 'crown', name: 'Gold Crown', icon: Crown },
    { id: 'wizard hat', name: 'Wizard Hat', icon: Wand2 },
    { id: 'halo', name: 'Angel Halo', icon: Sparkles },
  ];

  // Kai Face Accessories
  const faceAccessories = [
    { id: 'none', name: 'None', icon: Ban },
    { id: 'glasses', name: 'Glasses', icon: Glasses },
    { id: 'sunglasses', name: 'Sunglasses', icon: Sun },
  ];

  // Kai Particle Effects
  const particleEffects = [
    { id: 'none', name: 'None', icon: Ban },
    { id: 'sparkles', name: 'Sparkles', icon: Sparkles },
    { id: 'stars', name: 'Stars', icon: Sparkle },
    { id: 'tiny hearts', name: 'Tiny Hearts', icon: Heart },
    { id: 'tiny clouds', name: 'Tiny Clouds', icon: Cloud },
  ];

  // Local state for extra options so user can combine them seamlessly
  const [faceAcc, setFaceAcc] = useState(profile?.mascot_face_accessory || 'none');
  const [effectAcc, setEffectAcc] = useState(profile?.mascot_effect || 'none');

  const currentColor = profile?.mascot_color || 'lavender';
  const currentHeadAccessory = profile?.mascot_accessory || 'none';

  function handleColorChange(cId) {
    onUpdateProfile({ mascot_color: cId, mascot_c1_color: cId });
  }

  function handleHeadAccChange(accId) {
    onUpdateProfile({ mascot_accessory: accId, mascot_c1_accessory: accId });
  }

  function handleFaceAccChange(fId) {
    setFaceAcc(fId);
    onUpdateProfile({ mascot_face_accessory: fId });
  }

  function handleEffectChange(eId) {
    setEffectAcc(eId);
    onUpdateProfile({ mascot_effect: eId });
  }

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-xl flex flex-col md:flex-row items-start gap-8">
      {/* Live Mascot Preview */}
      <div className="flex flex-col items-center gap-3 shrink-0 mx-auto md:mx-0 sticky top-24">
        <GoalMascot
          color={currentColor}
          accessory={currentHeadAccessory}
          faceAccessory={faceAcc}
          effect={effectAcc}
          speechText="I love my new look! ✨"
          size="lg"
        />
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-purple-200 shadow-xs">
          <Sparkle className="w-4 h-4 text-purple-600" />
          <span>Goal Companion "Kai"</span>
        </div>
      </div>

      {/* Selector Controls */}
      <div className="flex-1 w-full flex flex-col gap-6">
        {/* Body Color Palette */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-600" />
            <span>Kai's Body Color</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {bodyColors.map((c) => {
              const isSelected = currentColor === c.id || (currentColor === 'purple' && c.id === 'lavender');
              return (
                <button
                  key={c.id}
                  onClick={() => handleColorChange(c.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${c.bg}`} />
                  <span className="capitalize">{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Head Accessories */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Crown className="w-4 h-4 text-purple-600" />
            <span>Head Accessories</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {headAccessories.map((acc) => {
              const isSelected = currentHeadAccessory === acc.id;
              const IconComp = acc.icon;
              return (
                <button
                  key={acc.id}
                  onClick={() => handleHeadAccChange(acc.id)}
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

        {/* Face Accessories */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Glasses className="w-4 h-4 text-purple-600" />
            <span>Face Accessories</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {faceAccessories.map((fAcc) => {
              const isSelected = faceAcc === fAcc.id;
              const IconComp = fAcc.icon;
              return (
                <button
                  key={fAcc.id}
                  onClick={() => handleFaceAccChange(fAcc.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <IconComp className="w-4 h-4 text-purple-600" />
                  <span>{fAcc.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Particle Effects */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Aura & Particle Effects</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {particleEffects.map((eff) => {
              const isSelected = effectAcc === eff.id;
              const IconComp = eff.icon;
              return (
                <button
                  key={eff.id}
                  onClick={() => handleEffectChange(eff.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-100 text-purple-950 shadow-md scale-105 ring-2 ring-purple-400/40'
                      : 'border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <IconComp className="w-4 h-4 text-purple-600" />
                  <span>{eff.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

