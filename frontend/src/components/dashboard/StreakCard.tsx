import React from "react";
import { Flame, Trophy } from "lucide-react";

interface Props{
    current: number;
    max: number;
    maxLabel?: string;
}

const StreakCard: React.FC<Props> = ({ current, max, maxLabel = "Max Streak" }) => {
    return (
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#12121A] border border-[#2D2D3F] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                    <Flame className={`w-4 h-4 ${current > 0 ? 'text-orange-400' : 'text-slate-400'}`}/>
                    <span className="font-mono text-xs text-slate-400">Current Streak</span>
                </div>
                <p className="font-mono text-3xl font-bold text-white">{current}</p>
                <p className="font-mono text-xs mt-1 text-slate-400">day{current !== 1 ? 's' : ''}</p>
            </div>

            <div className="bg-[#12121A] border border-[#2D2D3F] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                    <Trophy className={`w-4 h-4 ${max > 0 ? 'text-orange-400' : 'text-slate-400'}`}/>
                    <span className="font-mono text-xs text-slate-400">{maxLabel}</span>
                </div>
                <p className="font-mono text-3xl font-bold text-white">{max}</p>
                <p className="font-mono text-xs mt-1 text-slate-400">day{max !== 1 ? 's' : ''}</p>
            </div>
        </div>
    );
}

export default StreakCard;