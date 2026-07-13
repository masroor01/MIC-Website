/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mail, GraduationCap, Award, ShieldCheck, UserCheck } from "lucide-react";
import { TeamMember } from "../types";

interface TeamShowcaseProps {
  team: TeamMember[];
}

export default function TeamShowcase({ team }: TeamShowcaseProps) {
  return (
    <div className="space-y-10">
      
      {/* Dynamic Grid for Project Personnel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => {
          const isVC = member.id === "t-vc";
          const isPI = member.id === "t-pi";

          return (
            <div 
              key={member.id} 
              className={`bg-white rounded-2xl border transition-all p-5 flex flex-col justify-between hover:shadow-md hover:border-emerald-300 ${
                isVC 
                  ? "border-amber-300 bg-amber-50/5 ring-1 ring-amber-200/50" 
                  : isPI 
                  ? "border-emerald-200 bg-emerald-50/5 ring-1 ring-emerald-100/50" 
                  : "border-slate-100"
              }`}
            >
              <div className="space-y-4">
                
                {/* Photo & Badge Frame */}
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <img 
                      src={member.imageUrl} 
                      alt={member.name} 
                      className={`h-20 w-20 rounded-full object-cover border-2 shadow-inner ${isVC ? "border-amber-400" : "border-emerald-600"}`}
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute -bottom-1 -right-1 p-1 rounded-full text-white shadow-md ${isVC ? "bg-amber-400" : "bg-emerald-700"}`}>
                      {isVC ? <Award className="h-3.5 w-3.5 text-emerald-950" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                    </div>
                  </div>

                  <span className={`px-2 py-1 text-[9px] font-mono tracking-wider uppercase rounded-full ${
                    isVC 
                      ? "bg-amber-100 text-amber-900 border border-amber-200" 
                      : isPI 
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-200" 
                      : "bg-slate-100 text-slate-700 border border-slate-200"
                  }`}>
                    {member.role}
                  </span>
                </div>

                {/* Member Names & Role Labels */}
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-slate-900 leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-600 font-semibold">{member.designation}</p>
                  <p className="text-[11px] text-slate-400 font-medium">{member.institution}</p>
                </div>

                {/* Specialist details */}
                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold font-mono tracking-wide text-emerald-800 block">
                    Domain / Specialization
                  </span>
                  <div className="flex items-start gap-1.5 text-xs text-slate-500">
                    <GraduationCap className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                    <p className="leading-snug">{member.specialization}</p>
                  </div>
                </div>

              </div>

              {/* Action and Contact simulation */}
              <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-xs">
                <span className="text-[10px] font-mono text-slate-400">HADPP MEMBER</span>
                <a 
                  href={`mailto:${member.name.toLowerCase().replace(/[^a-z]/g, "")}@skuastkashmir.ac.in`}
                  className="flex items-center gap-1 text-emerald-700 hover:text-amber-600 font-semibold transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  Official Contact
                </a>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
