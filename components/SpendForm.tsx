"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserToolInput, ToolName, PlanLevel } from '@/lib/types';
import { PRICING_DATA } from '@/lib/pricingData';
import { Plus, Trash2, Calculator, ArrowRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function SpendForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [inputs, setInputs] = useState<UserToolInput[]>([
    { toolName: 'Cursor', currentPlan: 'Pro', seatCount: 1, usageFrequency: 'Medium' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addTool = () => {
    setInputs([...inputs, { toolName: 'GitHub Copilot', currentPlan: 'Individual', seatCount: 1, usageFrequency: 'Medium' }]);
  };

  const removeTool = (index: number) => {
    setInputs(inputs.filter((_, i) => i !== index));
  };

  const updateInput = (index: number, field: keyof UserToolInput, value: any) => {
    const newInputs = [...inputs];
    newInputs[index] = { ...newInputs[index], [field]: value };
    setInputs(newInputs);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tools: inputs })
      });
      const data = await res.json();
      router.push(`/audit/${data.id}`);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  };

  const toolNames: ToolName[] = Array.from(new Set(PRICING_DATA.map(p => p.name)));

  return (
    <div className="max-w-2xl mx-auto glass rounded-3xl p-8 shadow-2xl">
      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Build Your AI Stack</h2>
              <p className="text-muted-foreground">Select the tools you currently pay for.</p>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {inputs.map((input, index) => (
                <div key={index} className="flex flex-col gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between gap-4">
                    <select
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-primary"
                      value={input.toolName}
                      onChange={(e) => updateInput(index, 'toolName', e.target.value)}
                    >
                      {toolNames.map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                    <button
                      onClick={() => removeTool(index)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                      disabled={inputs.length === 1}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase text-muted-foreground block mb-1 ml-1">Current Plan</label>
                      <select
                        className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-primary text-sm"
                        value={input.currentPlan}
                        onChange={(e) => updateInput(index, 'currentPlan', e.target.value)}
                      >
                        {PRICING_DATA.filter(p => p.name === input.toolName).map(p => (
                          <option key={p.plan} value={p.plan}>{p.plan}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-muted-foreground block mb-1 ml-1">Seat Count</label>
                      <input
                        type="number"
                        min="1"
                        className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-primary text-sm"
                        value={input.seatCount}
                        onChange={(e) => updateInput(index, 'seatCount', parseInt(e.target.value) || 1)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addTool}
              className="w-full py-3 rounded-xl border border-dashed border-white/20 text-muted-foreground hover:text-white hover:border-white/40 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Another Tool
            </button>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all flex items-center justify-center gap-2"
            >
              Next Step <ArrowRight size={20} />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Usage Analysis</h2>
              <p className="text-muted-foreground">How often do you use these tools?</p>
            </div>

            <div className="space-y-6">
              {inputs.map((input, index) => (
                <div key={index} className="space-y-2">
                  <label className="text-sm font-medium text-white/80">{input.toolName} Frequency</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Low', 'Medium', 'High'].map((freq) => (
                      <button
                        key={freq}
                        onClick={() => updateInput(index, 'usageFrequency', freq)}
                        className={`py-2 rounded-lg border text-sm transition-all ${
                          input.usageFrequency === freq
                            ? 'bg-primary/20 border-primary text-primary'
                            : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} /> Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-[2] bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? 'Auditing...' : (
                  <>Run Audit <Calculator size={20} /></>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
