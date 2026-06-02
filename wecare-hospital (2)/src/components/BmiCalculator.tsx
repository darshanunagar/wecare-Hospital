import { useState } from "react";
import { Activity, ArrowRight, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { clsx } from "clsx";

export default function BmiCalculator() {
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();
    if (height && weight) {
      const heightInMeters = parseFloat(height) / 100;
      const weightInKg = parseFloat(weight);
      const calculatedBmi = weightInKg / (heightInMeters * heightInMeters);
      setBmi(Math.round(calculatedBmi * 10) / 10);
    }
  };

  const getBmiStatus = () => {
    if (!bmi) return { label: "", color: "", bgColor: "" };
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-600", bgColor: "bg-blue-50 border-blue-200" };
    if (bmi >= 18.5 && bmi <= 24.9) return { label: "Normal weight", color: "text-green-600", bgColor: "bg-green-50 border-green-200" };
    if (bmi >= 25 && bmi <= 29.9) return { label: "Overweight", color: "text-amber-600", bgColor: "bg-amber-50 border-amber-200" };
    return { label: "Obese", color: "text-red-600", bgColor: "bg-red-50 border-red-200" };
  };

  const status = getBmiStatus();

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/50 flex flex-col md:flex-row">
      {/* Left side: Image and Info */}
      <div className="md:w-5/12 bg-primary-600 relative overflow-hidden text-white p-8 sm:p-10 flex flex-col justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=1000&h=800')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent"></div>
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm mb-6">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-3xl font-bold mb-4">Check Your BMI</h3>
          <p className="text-primary-100 text-sm leading-relaxed mb-6">
            Body Mass Index (BMI) is a simple calculation using a person's height and weight. The formula is BMI = kg/m². It's used to determine whether you're in a healthy weight range for your height.
          </p>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
            <p className="text-sm font-medium mb-2">Did you know?</p>
            <p className="text-xs text-primary-100">Maintaining a healthy weight can reduce the risk of chronic diseases associated with obesity.</p>
          </div>
        </div>
      </div>

      {/* Right side: Calculator */}
      <div className="md:w-7/12 p-8 sm:p-10 flex flex-col justify-center bg-slate-50">
        {!bmi ? (
          <form onSubmit={calculateBmi} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Height (cm)</label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    min="50"
                    max="300"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-white font-semibold text-slate-900"
                    placeholder="e.g. 175"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">cm</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Weight (kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    required
                    min="10"
                    max="400"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-white font-semibold text-slate-900"
                    placeholder="e.g. 70"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">kg</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white px-6 py-4 rounded-xl font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group"
            >
              Calculate BMI
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={clsx("p-8 rounded-2xl border text-center", status.bgColor)}
          >
            <p className="text-slate-600 font-medium mb-2">Your Body Mass Index is</p>
            <div className={clsx("text-6xl font-bold mb-4 tracking-tight", status.color)}>
              {bmi}
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-current" className={status.color} />
              <span className={clsx("font-semibold text-sm", status.color)}>{status.label}</span>
            </div>
            
            <button
              onClick={() => { setBmi(null); setHeight(""); setWeight(""); }}
              className="w-full bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Recalculate
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
