import React from "react";
import { Shield } from "lucide-react";
import { Dialog, Button } from "@/components/ui";

export interface GroupRuleItem {
  num: string;
  title: string;
  desc: string;
}

const DEFAULT_GROUP_RULES: GroupRuleItem[] = [
  {
    num: "1",
    title: "Be Respectful & Kind",
    desc: "Treat fellow members with empathy and courtesy. Constructive debate is welcome; harassment or abuse is strictly prohibited.",
  },
  {
    num: "2",
    title: "No Spam or Self-Promotion",
    desc: "Avoid repetitive promotional links, unsolicited advertisements, or commercial pitching outside of designated showcase threads.",
  },
  {
    num: "3",
    title: "Keep Discussions Relevant",
    desc: "Ensure your posts, questions, and responses align directly with the topics and mission of this community.",
  },
  {
    num: "4",
    title: "Respect Privacy & Security",
    desc: "Never share private conversations, API keys, credentials, or proprietary source code without explicit consent.",
  },
  {
    num: "5",
    title: "Offer Constructive Feedback",
    desc: "When sharing code reviews or critiques, offer actionable suggestions and celebrate member achievements.",
  },
];

export interface GroupRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupName?: string;
  rules?: GroupRuleItem[];
}

export default function GroupRulesModal({
  isOpen,
  onClose,
  groupName,
  rules = DEFAULT_GROUP_RULES,
}: GroupRulesModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-white font-bold">
          <Shield className="text-blue-400" size={18} />
          <span>Group Rules & Guidelines</span>
        </div>
      }
      description={`Community standards for ${groupName || "this group"}.`}
      size="md"
    >
      <div className="space-y-3 pt-2 text-xs">
        {rules.map((rule) => (
          <div
            key={rule.num}
            className="p-3 rounded-xl bg-[#0f172a] border border-[#1f2937] flex gap-3"
          >
            <span className="h-6 w-6 rounded-full bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center shrink-0 text-xs border border-blue-500/30">
              {rule.num}
            </span>
            <div>
              <h4 className="font-bold text-white text-xs">{rule.title}</h4>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                {rule.desc}
              </p>
            </div>
          </div>
        ))}

        <div className="flex justify-end pt-3 border-t border-[#1f2937]">
          <Button variant="primary" size="sm" onClick={onClose}>
            I Understand & Agree
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
