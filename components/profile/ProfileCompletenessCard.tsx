import { motion } from "framer-motion";
import { Button } from "@heroui/button";

interface ProfileCompletenessCardProps {
  completeness: number;
  onFinishProfile: () => void;
}

export default function ProfileCompletenessCard({
  completeness,
  onFinishProfile,
}: ProfileCompletenessCardProps) {
  if (completeness >= 100) return null;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 p-5 rounded-3xl border border-slate-200 dark:border-white/[0.05] bg-white dark:bg-[#120e24] shadow-sm relative overflow-hidden"
      initial={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2 flex-1">
          <h3 className="text-base font-bold text-slate-800 dark:text-white">
            Profile {completeness}% complete
          </h3>
          <p className="text-xs text-slate-500 dark:text-[#c4b9d0] max-w-sm leading-relaxed">
            Complete your profile to unlock premium matches and instant alert
            notifications.
          </p>
          {/* Progress Bar Container */}
          <div className="w-full h-2 bg-slate-100 dark:bg-[#201938] rounded-full overflow-hidden mt-3">
            <div
              className="h-full bg-gradient-to-r from-[#9d31bd] to-[#e79cff] rounded-full transition-all duration-500"
              style={{ width: `${completeness}%` }}
            />
          </div>
        </div>
        <Button
          className="bg-[#9d31bd] hover:bg-[#b83bde] dark:bg-[#e79cff] dark:hover:bg-[#eeb8ff] text-white dark:text-[#120e24] font-bold rounded-2xl px-5 py-6 text-xs tracking-wider"
          onClick={onFinishProfile}
        >
          Finish Profile
        </Button>
      </div>
    </motion.div>
  );
}
