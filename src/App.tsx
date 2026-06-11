/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import OrgChart from "./components/OrgChart";
import TalentFlow from "./components/TalentFlow";
import IntelligenceCenter from "./components/IntelligenceCenter";
import { alibabaFinanceEmployees } from "./data";
import { EmployeeProfile, PersonStatus } from "./types";
import { 
  Building2, 
  Cpu, 
  MapPin, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Compass, 
  RefreshCw, 
  BookOpen,
  Search,
  CheckCircle,
  HelpCircle,
  ArrowRight
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"workspace" | "mobility" | "decision">("workspace");
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeProfile | null>(null);

  // Stats calculate
  const totalEmployees = alibabaFinanceEmployees.length;
  const redDotTargetsCount = alibabaFinanceEmployees.filter(e => e.isRedDot).length;
  const highRiskCount = alibabaFinanceEmployees.filter(e => e.status === PersonStatus.HIGH_RISK).length;

  const handleSelectEmployee = (employee: EmployeeProfile) => {
    setSelectedEmployee(employee);
    // Auto shift view to Decision panel so recruiter can read the dossier instantly
    setActiveTab("decision");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-100 flex flex-col">
      {/* PROFESSIONAL METRICS HEADER TICKER */}
      <div className="bg-slate-950 text-slate-350 text-[11px] py-2 px-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 select-none">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-orange-500 font-bold">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            阿里财经情报雷达已就绪 (RADAR ACTIVE)
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline">锁定重点大算力财务专控：<strong>5</strong> 名红点标靶</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px]">
          <span>系统校准：2026年6月 ATH 组织合并口径</span>
          <span className="bg-slate-800 text-orange-400 px-2 py-0.5 rounded text-[9px] font-bold">V4.2 INTEL</span>
        </div>
      </div>

      {/* CORE LOGO & HEADER HERO LAYOUT */}
      <header className="bg-white border-b border-slate-200 py-5 px-6 shrink-0 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="bg-orange-600 text-white rounded p-1.5 flex items-center justify-center font-bold font-mono text-sm leading-none shrink-0 tracking-tighter">
                FI
              </span>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
                Finance Talent Intelligence <span className="text-orange-600">War Map</span>
              </h1>
            </div>
            <p className="text-xs text-slate-500 max-w-2xl font-medium leading-relaxed">
              <strong>财经行业人才情报决策台</strong>：致力于打破组织物理边界，融合阿里集团 CFO 郑俊芳、司为汇报纵深与底层 Alibaba Token Hub (ATH)、Token Foundry 多模态预训练算力的支出控制人员映射，持续猎攻、激活和策励中高层财经悍将。
            </p>
          </div>

          {/* Quick Dashboard counters */}
          <div className="flex items-center gap-2 md:gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-150 self-start">
            <div className="px-2.5 py-0.5 text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">跟踪编制人数</span>
              <span className="text-lg font-black text-slate-900 font-mono leading-none mt-1 block">{totalEmployees}</span>
            </div>
            <div className="h-6 w-px bg-slate-205"></div>
            <div className="px-2.5 py-0.5 text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">高危猎回标靶</span>
              <span className="text-lg font-black text-rose-600 font-mono leading-none mt-1 block">{redDotTargetsCount}</span>
            </div>
            <div className="h-6 w-px bg-slate-205"></div>
            <div className="px-2.5 py-0.5 text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">重组摩擦指数</span>
              <span className="text-lg font-black text-orange-600 font-mono leading-none mt-1 block">9.2</span>
            </div>
          </div>
        </div>
      </header>

      {/* PRIMARY TAB SYSTEM */}
      <div className="bg-white border-b border-slate-200 px-6 shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex border-b border-transparent -mb-px">
            <button
              onClick={() => setActiveTab("workspace")}
              className={`py-3.5 px-5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "workspace" 
                  ? "border-orange-600 text-orange-600" 
                  : "border-transparent text-slate-550 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              <Building2 className="h-4 w-4" />
              阿里财经组织战策地图
            </button>
            <button
              onClick={() => setActiveTab("mobility")}
              className={`py-3.5 px-5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "mobility" 
                  ? "border-orange-600 text-orange-600" 
                  : "border-transparent text-slate-550 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              <TrendingUp className="h-4 w-4" />
              对手平台及流向监控分析
            </button>
            <button
              onClick={() => setActiveTab("decision")}
              className={`py-3.5 px-5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === "decision" 
                  ? "border-orange-600 text-orange-600" 
                  : "border-transparent text-slate-550 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              <Compass className="h-4 w-4" />
              人才画像寻猎决策台
              {selectedEmployee && (
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
              )}
            </button>
          </div>

          <div className="text-[11px] text-slate-400 font-medium hidden md:inline">
            双击地图中任何【红圈标靶】进行一秒捕猎
          </div>
        </div>
      </div>

      {/* MAIN APPLICATION CORE DISPLAY */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto">
          {activeTab === "workspace" && (
            <div className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4.5 text-xs text-amber-850 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold block">战区合并异动广播（2026年6月）:</span>
                  <p className="leading-relaxed">
                    伴随着通义大模型事业部与未来生活实验室合并为<strong>Token Foundry 事业部</strong>，原通义预训练产研财务负责人<strong>邓昊鸿</strong>汇报链复杂度翻倍，高频率游离于阿里云公共云财务总监<strong>司为</strong>与Token Foundry主控制度拉锯中。其骨干团队（沈逸、张金晶）由于大集群算力对账、Happy Horse视频多模态能耗超发结算困难，离职活跃度达到最高阶段。建议重点进行深度接触与游说。
                  </p>
                </div>
              </div>

              <OrgChart 
                onSelectEmployee={handleSelectEmployee} 
                selectedEmployeeId={selectedEmployee?.id}
              />
            </div>
          )}

          {activeTab === "mobility" && (
            <TalentFlow />
          )}

          {activeTab === "decision" && (
            <IntelligenceCenter 
              selectedEmployee={selectedEmployee}
              onSelectEmployee={setSelectedEmployee}
              allEmployees={alibabaFinanceEmployees}
            />
          )}
        </div>
      </main>

      {/* FOOTER & BRANDING */}
      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-400 shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            阿里巴巴财经人才作战地图 &bull; 决策智库专供
          </p>
          <p className="font-mono text-[10px]">
            © 2026 Talent Intelligence Agent | 融合大算力重组分析机制
          </p>
        </div>
      </footer>
    </div>
  );
}
