
import React, { useState } from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Stethoscope, Users, HeartPulse, ChevronRight, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';

interface AuthViewProps {
  onLogin: (role: UserRole) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const roles = [
    {
      id: 'DOCTOR' as UserRole,
      title: 'Attending Physician',
      desc: 'Clinical evaluation & diagnosis terminal',
      icon: Stethoscope,
      color: 'bg-blue-600',
      shadow: 'shadow-blue-200'
    },
    {
      id: 'STAFF' as UserRole,
      title: 'Clinical Staff',
      desc: 'Queue management & hospital flow hub',
      icon: Users,
      color: 'bg-indigo-600',
      shadow: 'shadow-indigo-200'
    },
    {
      id: 'PATIENT' as UserRole,
      title: 'Self Registration',
      desc: 'Smart check-in & AI triage portal',
      icon: HeartPulse,
      color: 'bg-emerald-600',
      shadow: 'shadow-emerald-200'
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setError(null);
    setIsAuthenticating(true);

    // Simulate network delay
    setTimeout(() => {
      onLogin(selectedRole);
      setIsAuthenticating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-emerald-600/10 rounded-full blur-[100px]" />
      
      <div className={`max-w-4xl w-full flex flex-col md:flex-row bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden transition-all duration-500 ${shake ? 'animate-shake' : ''}`}>
        
        {/* Left Branding Panel */}
        <div className="md:w-1/2 p-12 lg:p-16 flex flex-col justify-between bg-white/5 border-r border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-900/40">
              <HeartPulse size={32} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">TRIAGE-X</h1>
          </div>
          
          <div className="my-12">
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-none tracking-tighter mb-6">
              Precision <span className="text-blue-500">Triage</span> 
              <br />Intelligence.
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
              The next-generation clinical queue system prioritizing patients through neural risk analysis.
            </p>
          </div>

          <div className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/5 rounded-2xl">
            <ShieldCheck className="text-emerald-500" size={24} />
            <div>
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Security Protocol</p>
              <p className="text-xs font-bold text-white">AES-256 Encrypted Access</p>
            </div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="md:w-1/2 p-12 lg:p-16 flex flex-col">
          {!selectedRole ? (
            <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
              <div>
                <h3 className="text-2xl font-black text-white mb-2">Welcome Back</h3>
                <p className="text-slate-500 font-medium">Please select your clinical portal</p>
              </div>
              
              <div className="space-y-4">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className="w-full p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center gap-6 group hover:bg-white/10 hover:border-white/20 transition-all text-left"
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${role.color} ${role.shadow} group-hover:scale-110 transition-transform`}>
                      <role.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-black text-white leading-none mb-1">{role.title}</p>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{role.desc}</p>
                    </div>
                    <ChevronRight className="text-slate-700 group-hover:text-white transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-8 animate-in slide-in-from-right-10 duration-500">
              <button 
                type="button"
                onClick={() => { setSelectedRole(null); setError(null); }}
                className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest"
              >
                <ArrowLeft size={16} /> Back to selection
              </button>

              <div>
                <h3 className="text-3xl font-black text-white mb-2">Portal Access</h3>
                <p className="text-slate-500 font-medium flex items-center gap-2">
                  Verifying: <span className="text-blue-500 font-bold">{roles.find(r => r.id === selectedRole)?.title}</span>
                </p>
              </div>

              {error && (
                <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-2xl flex items-center gap-3 text-red-500 text-sm font-bold animate-in fade-in zoom-in-95">
                  <AlertCircle size={18} /> {error}
                </div>
              )}

              <div className="p-6 bg-blue-600/10 border border-blue-600/20 rounded-3xl space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Access Approved</p>
                <p className="text-sm text-slate-300 font-medium leading-relaxed">
                  No credentials required. This environment is pre-authorized for secure sandbox access.
                </p>
              </div>

              <button
                disabled={isAuthenticating}
                className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isAuthenticating ? (
                  <><Loader2 className="animate-spin" /> Verifying Credentials...</>
                ) : (
                  <>Establish Link <ChevronRight size={20} /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}} />
    </div>
  );
};

export default AuthView;
