import { SpendForm } from '@/components/SpendForm';
import { Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="container mx-auto px-4 pt-24 pb-12">
      <div className="flex flex-col items-center text-center mb-16 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-fade-in">
          <Sparkles size={16} />
          <span>New: Support for Windsurf and Gemini Ultra</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black tracking-tight text-white max-w-4xl">
          Stop Overpaying for <span className="text-gradient">Your AI Stack</span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl">
          The average engineering team wastes 32% of their AI budget on redundant plans. 
          Audit your spend in 60 seconds.
        </p>
      </div>

      <div className="relative mb-32">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-emerald-600 rounded-[2rem] blur opacity-25" />
        <SpendForm />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <FeatureCard 
          icon={<ShieldCheck className="text-primary" />}
          title="Privacy First"
          description="Your audit is PII-stripped. We never store individual tool credentials or proprietary data."
        />
        <FeatureCard 
          icon={<Zap className="text-primary" />}
          title="Instant Results"
          description="No waiting for reports. Get your cost-saving recommendations the moment you finish."
        />
        <FeatureCard 
          icon={<Sparkles className="text-primary" />}
          title="AI Powered"
          description="We use Claude 3.5 Sonnet to analyze your stack and provide high-level strategic insights."
        />
      </div>

      <footer className="mt-32 pt-8 border-t border-white/5 text-center text-muted-foreground text-sm">
        <p>© 2026 SpendLogic. Built for the future of AI Operations.</p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass p-8 rounded-3xl space-y-4">
      <div className="p-3 bg-white/5 rounded-2xl w-fit">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
