export default function RobotUnit({ state }) {
  return (
    <div
      className="absolute w-14 h-14 bg-blue-700 rounded-xl flex items-center justify-center transition-transform duration-75 ease-linear z-10 border-4 border-black shadow-2xl"
      style={{ transform: `translate(${state.x || 0}px, ${state.y || 0}px)` }}
    >
      {/* Rest of the component stays the same */}
      {state.isShielded && (
        <div className="absolute inset-[-10px] border-8 border-blue-400 rounded-full animate-pulse blur-md opacity-70"></div>
      )}

      <div className="text-white font-black text-[10px] leading-tight text-center   tracking-tighter">You</div>

      {state.weapon === 'gun' && (
        <div
          className="absolute top-0 w-2 h-8 bg-gray-900 origin-bottom transition-transform duration-300 border-x border-t border-black"
          style={{ transform: `translateY(-100%) rotate(${state.gunAngle}deg)` }}
        >
          <div className="w-1.5 h-2 bg-red-600 absolute top-0 left-1/2 -translate-x-1/2"></div>
          {state.isShooting && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[2000px] w-1 h-[2000px] bg-red-500 shadow-[0_0_30px_red] opacity-90"></div>
          )}
        </div>
      )}
      {state.weapon === 'axe' && (
        <div
          className="absolute flex items-center justify-center transition-transform duration-75"
          style={{ transform: `rotate(${state.axeAngle}deg)` }}
        >
          <div className="w-2 h-16 bg-gray-600 shadow-xl relative border-x-2 border-black">
            <div className="absolute -top-6 -left-4 w-8 h-10 bg-gray-300 border-4 border-black rounded-xl transform -skew-x-12 shadow-lg"></div>
            <div className="absolute -top-6 -right-4 w-8 h-10 bg-gray-300 border-4 border-black rounded-xl transform skew-x-12 shadow-lg"></div>
          </div>
        </div>
      )}
    </div>
  );
}