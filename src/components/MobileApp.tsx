import { motion, AnimatePresence } from 'motion/react';
import { Phone, PhoneOff, Clock, AlertTriangle, Shield, Search } from 'lucide-react';
import { Button } from './ui/button';

interface MobileAppProps {
  demoStep: number;
  onAcceptCall: () => void;
}

export function MobileApp({ demoStep, onAcceptCall }: MobileAppProps) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Mobile Frame */}
      <div className="relative bg-white rounded-[40px] shadow-2xl overflow-hidden w-full" style={{
        height: 'clamp(600px, 80vh, 800px)',
        border: 'clamp(8px, 1.5vw, 12px) solid #1a1a1a'
      }}>
        {/* Status Bar */}
        <div className="bg-white flex items-center justify-between px-4 md:px-8" style={{
          height: 'clamp(24px, 4vh, 32px)',
          fontSize: 'clamp(10px, 1.5vw, 12px)'
        }}>
          <span>9:41</span>
          <div className="flex gap-1">
            <div className="w-3 h-2 md:w-4 md:h-3 border border-black rounded-sm"></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="relative h-full bg-gradient-to-b from-slate-50 to-slate-100">
          <AnimatePresence mode="wait">
            {demoStep === 0 && <IdleScreen key="idle" />}
            {demoStep === 1 && <IncomingCallScreen key="incoming" onAccept={onAcceptCall} />}
            {demoStep === 2 && <CallInProgress key="progress" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function IdleScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-center p-6"
    >
      <div className="text-center px-4">
        <Shield className="mx-auto mb-6 md:mb-8 text-blue-600" style={{
          width: 'clamp(80px, 15vw, 128px)',
          height: 'clamp(80px, 15vw, 128px)'
        }} />
        <h2 className="mb-4 md:mb-5" style={{ 
          fontFamily: 'Poppins, sans-serif', 
          fontWeight: '700',
          fontSize: 'clamp(24px, 4vw, 30px)'
        }}>
          Fair Dinkum
        </h2>
        <p className="text-gray-600 mb-8 md:mb-10" style={{
          fontSize: 'clamp(16px, 2.5vw, 18px)'
        }}>AI-Powered Fraud Protection</p>
        <div className="bg-white rounded-2xl p-5 md:p-8 shadow-lg">
          <div className="flex items-center justify-between mb-4 md:mb-5">
            <span className="text-gray-700" style={{ fontSize: 'clamp(15px, 2.5vw, 18px)' }}>Protection Status</span>
            <span className="text-green-600" style={{ fontSize: 'clamp(15px, 2.5vw, 18px)' }}>Active</span>
          </div>
          <div className="text-gray-500" style={{ fontSize: 'clamp(14px, 2vw, 16px)' }}>
            Calls Blocked Today: 3
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function IncomingCallScreen({ onAccept }: { onAccept: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="h-full flex flex-col items-center justify-between p-4 md:p-8 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0064B7 0%, #002147 100%)' }}
    >
      {/* Animated Wave Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
        }}
      />

      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        <div className="bg-white rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-2xl" style={{
          width: 'clamp(100px, 20vw, 128px)',
          height: 'clamp(100px, 20vw, 128px)'
        }}>
          <Phone className="text-blue-600" style={{
            width: 'clamp(50px, 10vw, 64px)',
            height: 'clamp(50px, 10vw, 64px)'
          }} />
        </div>

        <h3 className="text-white mb-2 md:mb-3" style={{ 
          fontFamily: 'Poppins, sans-serif', 
          fontWeight: '600',
          fontSize: 'clamp(18px, 3vw, 24px)'
        }}>
          Incoming Call
        </h3>
        <p className="text-white mb-2 md:mb-3" style={{ fontSize: 'clamp(28px, 5vw, 40px)' }}>+61 491 234 567</p>
        <p className="text-blue-200 mb-6 md:mb-8" style={{ fontSize: 'clamp(16px, 2.5vw, 20px)' }}>Unknown Caller</p>

        {/* AI Scanning Indicator */}
        <motion.div
          className="bg-white/20 backdrop-blur-md rounded-2xl px-4 md:px-8 py-3 md:py-5 flex items-center gap-3 md:gap-4 mb-4 md:mb-6"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="border-3 border-white border-t-transparent rounded-full flex-shrink-0"
            style={{
              width: 'clamp(20px, 4vw, 24px)',
              height: 'clamp(20px, 4vw, 24px)'
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="text-white" style={{ 
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(13px, 2.2vw, 16px)'
          }}>AI Defence scanning in progress…</span>
        </motion.div>

        {/* Risk Warning */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 7 }}
          className="bg-red-500/30 backdrop-blur-md border-2 border-red-400 rounded-2xl px-4 md:px-8 py-3 md:py-5"
        >
          <div className="flex items-start gap-3 md:gap-4">
            <AlertTriangle className="text-red-300 flex-shrink-0 mt-1" style={{
              width: 'clamp(24px, 4vw, 32px)',
              height: 'clamp(24px, 4vw, 32px)'
            }} />
            <div>
              <p className="text-white mb-1 md:mb-2" style={{ 
                fontFamily: 'Poppins, sans-serif', 
                fontWeight: '600',
                fontSize: 'clamp(15px, 2.5vw, 18px)'
              }}>
                ⚠️ Network Risk Score: 72
              </p>
              <p className="text-red-200" style={{ fontSize: 'clamp(13px, 2vw, 16px)' }}>Pick this call with caution</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 md:gap-6 w-full relative z-10">
        <button
          className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center gap-2 md:gap-3 shadow-lg transition-all"
          style={{ 
            fontFamily: 'Poppins, sans-serif', 
            fontWeight: '600',
            padding: 'clamp(16px, 3vw, 28px) clamp(12px, 2vw, 20px)',
            fontSize: 'clamp(14px, 2.5vw, 18px)'
          }}
        >
          <PhoneOff style={{
            width: 'clamp(20px, 3.5vw, 28px)',
            height: 'clamp(20px, 3.5vw, 28px)'
          }} />
          Reject
        </button>
        <button
          onClick={onAccept}
          className="flex-1 text-white rounded-full flex items-center justify-center gap-2 md:gap-3 shadow-lg transition-all"
          style={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '600',
            padding: 'clamp(16px, 3vw, 28px) clamp(12px, 2vw, 20px)',
            fontSize: 'clamp(14px, 2.5vw, 18px)'
          }}
        >
          <Phone style={{
            width: 'clamp(20px, 3.5vw, 28px)',
            height: 'clamp(20px, 3.5vw, 28px)'
          }} />
          Accept
        </button>
      </div>

      {/* Branding */}
      <p className="text-white/50 mt-3 md:mt-5 relative z-10" style={{ fontSize: 'clamp(11px, 2vw, 14px)' }}>Powered by Fair Dinkum</p>
    </motion.div>
  );
}

function CallInProgress() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col p-4 md:p-6"
      style={{ background: 'linear-gradient(135deg, #0064B7 0%, #002147 100%)' }}
    >
      {/* Timer */}
      <div className="text-center text-white mb-6 md:mb-8 pt-2 md:pt-4">
        <Clock className="mx-auto mb-2 md:mb-3" style={{
          width: 'clamp(24px, 4vw, 32px)',
          height: 'clamp(24px, 4vw, 32px)'
        }} />
        <div style={{ 
          fontFamily: 'Poppins, sans-serif', 
          fontWeight: '600',
          fontSize: 'clamp(24px, 4vw, 30px)'
        }}>
          00:01:45
        </div>
      </div>

      {/* Risk Cards */}
      <div className="space-y-3 md:space-y-5 mb-4 md:mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
          className="bg-white rounded-2xl p-4 md:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-gray-700" style={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: '600',
              fontSize: 'clamp(14px, 2.5vw, 18px)'
            }}>
              Network Intel Check
            </span>
            <span className="text-red-600" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)' }}>Risk Score: -72</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full overflow-hidden" style={{
            height: 'clamp(12px, 2vw, 16px)'
          }}>
            <motion.div
              className="h-full bg-gradient-to-r from-red-500 to-red-600"
              initial={{ width: 0 }}
              animate={{ width: '72%' }}
              transition={{ duration: 1.5, delay: 1.8 }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.5 }}
          className="bg-white rounded-2xl p-4 md:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-gray-700" style={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: '600',
              fontSize: 'clamp(14px, 2.5vw, 18px)'
            }}>
              Deepfake Check
            </span>
            <span className="text-orange-600" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)' }}>Risk Score: -64</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full overflow-hidden" style={{
            height: 'clamp(12px, 2vw, 16px)'
          }}>
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 to-orange-600"
              initial={{ width: 0 }}
              animate={{ width: '64%' }}
              transition={{ duration: 1.5, delay: 2.8 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 6.5 }}
        className="bg-red-500/20 backdrop-blur-md border-2 border-red-400 rounded-2xl p-4 md:p-6 mb-4 md:mb-6"
      >
        <div className="flex items-start gap-3 md:gap-4">
          <AlertTriangle className="text-red-300 flex-shrink-0 mt-1" style={{
            width: 'clamp(24px, 4vw, 32px)',
            height: 'clamp(24px, 4vw, 32px)'
          }} />
          <div>
            <p className="text-white mb-1 md:mb-2" style={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: '600',
              fontSize: 'clamp(15px, 2.5vw, 18px)'
            }}>
              ⚠️ Synthetic Voice Detected
            </p>
            <p className="text-red-200" style={{ fontSize: 'clamp(13px, 2vw, 16px)' }}>Confidence: 92%</p>
          </div>
        </div>
      </motion.div>

      {/* Auto Disconnect Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: [1, 1.05, 1] }}
        transition={{ delay: 7.5, scale: { duration: 1, repeat: Infinity } }}
        className="w-full bg-red-600 text-white rounded-full flex items-center justify-center gap-2 md:gap-3 shadow-lg"
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: '600',
          boxShadow: '0 0 30px rgba(239, 68, 68, 0.6)',
          padding: 'clamp(16px, 3vw, 24px)',
          fontSize: 'clamp(14px, 2.5vw, 18px)'
        }}
      >
        <PhoneOff style={{
          width: 'clamp(20px, 3.5vw, 28px)',
          height: 'clamp(20px, 3.5vw, 28px)'
        }} />
        Auto Disconnecting & Report
      </motion.button>

      {/* SMS Alert */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 8.5 }}
        className="mt-4 md:mt-6 bg-white rounded-2xl p-4 md:p-5 shadow-lg border-l-4 border-red-500"
      >
        <p className="text-gray-800 mb-1 md:mb-2" style={{ fontSize: 'clamp(13px, 2vw, 16px)' }}>
          ⚠️ Synthetic voice detected. Fraud prevented successfully.
        </p>
        <p className="text-gray-400" style={{ fontSize: 'clamp(11px, 1.8vw, 14px)' }}>2:17 PM</p>
      </motion.div>

      {/* Call Logs Preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 9.5 }}
        className="mt-auto"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-5">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-white" style={{ fontSize: 'clamp(13px, 2vw, 16px)' }}>Recent Activity</span>
            <Search style={{
              width: 'clamp(16px, 3vw, 20px)',
              height: 'clamp(16px, 3vw, 20px)'
            }} className="text-white/70" />
          </div>
          <div className="space-y-2 md:space-y-3" style={{ fontSize: 'clamp(12px, 1.8vw, 14px)' }}>
            <div className="flex items-center justify-between text-red-300">
              <span>+61 491 234 567</span>
              <span>Blocked</span>
            </div>
            <div className="flex items-center justify-between text-green-300">
              <span>Dad</span>
              <span>Safe</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
