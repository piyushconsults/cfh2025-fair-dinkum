import { useState } from 'react';
import { MobileApp } from './components/MobileApp';
import { BackendDashboard } from './components/BackendDashboard';
import { StepIndicator } from './components/StepIndicator';

export default function App() {
  const [demoStep, setDemoStep] = useState(0);

  const startDemo = () => {
    setDemoStep(1);
  };

  const acceptCall = () => {
    setDemoStep(2);
  };

  const resetDemo = () => {
    setDemoStep(0);
  };

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative" style={{
      background: 'linear-gradient(135deg, #002147 0%, #000B22 100%)'
    }}>
      {/* Header */}
      <div className="text-center py-6 md:py-10 px-4">
        <h1 className="text-white" style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 'clamp(28px, 5vw, 48px)',
          fontWeight: '800',
          textShadow: '0 0 25px rgba(0, 200, 215, 0.6)',
          letterSpacing: '0.5px'
        }}>
          Fair Dinkum Prototype
        </h1>
        <div className="w-64 md:w-80 h-1 mx-auto mt-2 md:mt-4" style={{
          background: 'linear-gradient(90deg, transparent, #00C8D7, transparent)',
          boxShadow: '0 0 20px rgba(0, 200, 215, 0.8)'
        }}></div>
      </div>

      {/* Step Indicator (Desktop Only) */}
      <div className="hidden xl:block">
        <StepIndicator currentStep={demoStep} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row items-start justify-center gap-6 md:gap-8 px-4 md:px-8 pb-8 relative">
        {/* Left Panel - Mobile App */}
        <div className="w-full lg:flex-1 lg:max-w-[600px]">
          <div className="text-center mb-4 md:mb-8">
            <h2 className="text-white" style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(18px, 3vw, 26px)',
              fontWeight: '700',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.6)'
            }}>
              User Mobile View – Powered with Fair Dinkum
            </h2>
          </div>
          <MobileApp demoStep={demoStep} onAcceptCall={acceptCall} />
        </div>

        {/* Vertical Divider - Desktop Only */}
        <div className="hidden lg:block w-1 h-[800px] self-start" style={{
          background: 'linear-gradient(180deg, #00C8D7 0%, #742C9F 100%)',
          boxShadow: '0 0 20px rgba(0, 200, 215, 0.6), 0 0 40px rgba(116, 44, 159, 0.4)'
        }}></div>

        {/* Horizontal Divider - Mobile Only */}
        <div className="lg:hidden w-full h-1 my-6" style={{
          background: 'linear-gradient(90deg, #00C8D7 0%, #742C9F 100%)',
          boxShadow: '0 0 20px rgba(0, 200, 215, 0.6), 0 0 40px rgba(116, 44, 159, 0.4)'
        }}></div>

        {/* Right Panel - Backend Dashboard */}
        <div className="w-full lg:flex-1 lg:max-w-[800px]">
          <div className="text-center mb-4 md:mb-8">
            <h2 className="text-white" style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(18px, 3vw, 26px)',
              fontWeight: '700',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.6)'
            }}>
              Fair Dinkum integrated with Telstra Network Backend
            </h2>
          </div>
          <BackendDashboard demoStep={demoStep} onStartDemo={startDemo} onReset={resetDemo} />
        </div>
      </div>

      {/* Mobile Step Indicator */}
      <div className="xl:hidden px-4 pb-8">
        <div
          className="rounded-3xl p-6 md:p-8 backdrop-blur-lg mx-auto max-w-2xl"
          style={{
            background: 'rgba(0, 33, 71, 0.85)',
            border: '2px solid rgba(0, 200, 215, 0.3)',
            boxShadow: '0 12px 48px rgba(0, 0, 0, 0.6)'
          }}
        >
          <h3
            className="text-white mb-6 md:mb-8 text-center"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(20px, 4vw, 24px)',
              fontWeight: '700',
              textShadow: '0 0 15px rgba(0, 200, 215, 0.6)'
            }}
          >
            Demo Flow
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {[
              { id: 1, label: "It all starts with a call…", minStep: 1 },
              { id: 2, label: "Telstra's AI begins analysing the network.", minStep: 1 },
              { id: 3, label: "CAMARA APIs validate the connection in real time.", minStep: 1 },
              { id: 4, label: "The user picks up… but something feels off.", minStep: 2 },
              { id: 5, label: "AI listens for authenticity — voice doesn't match.", minStep: 2 },
              { id: 6, label: "Deepfake detected. Call terminated automatically.", minStep: 2 },
              { id: 7, label: "You stay protected with Fair Dinkum.", minStep: 2 }
            ].map((step) => {
              const isActive = demoStep >= step.minStep;
              const isCurrentlyHighlighted = 
                (demoStep === 1 && step.id <= 3) ||
                (demoStep === 2 && step.id > 3);
              
              return (
                <div
                  key={step.id}
                  className="flex items-start gap-3 md:gap-4"
                  style={{
                    opacity: isActive ? 1 : 0.3
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    {isActive ? (
                      <div className="w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center" style={{
                        backgroundColor: isCurrentlyHighlighted ? '#00C8D7' : '#22c55e',
                        filter: isCurrentlyHighlighted ? 'drop-shadow(0 0 8px rgba(0, 200, 215, 0.8))' : 'none'
                      }}>
                        <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-gray-500"></div>
                    )}
                  </div>
                  <p
                    className="flex-1 leading-relaxed"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(14px, 2.5vw, 17px)',
                      color: isActive ? (isCurrentlyHighlighted ? '#00C8D7' : '#ffffff') : '#6b7280',
                      fontWeight: isCurrentlyHighlighted ? '600' : '400',
                      textShadow: isCurrentlyHighlighted ? '0 0 10px rgba(0, 200, 215, 0.4)' : 'none'
                    }}
                  >
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
