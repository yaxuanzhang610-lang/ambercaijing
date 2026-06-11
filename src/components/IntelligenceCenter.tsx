/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { historicalCandidates, intelligenceAlerts, recruitmentStrategies } from "../data";
import { EmployeeProfile, Candidate, IntelligenceAlert, RecruitmentStrategy } from "../types";
import { 
  Bell, 
  Search, 
  Filter, 
  Mail, 
  Send, 
  Check, 
  Sparkles, 
  ShieldAlert, 
  Target, 
  Briefcase, 
  User, 
  Award, 
  MapPin, 
  RefreshCw,
  Clock,
  ExternalLink,
  ChevronDown,
  FileText
} from "lucide-react";

interface IntelligenceCenterProps {
  selectedEmployee: EmployeeProfile | null;
  onSelectEmployee: (employee: EmployeeProfile | null) => void;
  allEmployees: EmployeeProfile[];
}

export default function IntelligenceCenter({ 
  selectedEmployee, 
  onSelectEmployee,
  allEmployees
}: IntelligenceCenterProps) {
  const [activeTab, setActiveTab] = useState<"dossier" | "candidates" | "alerts" | "strategies">("dossier");
  
  // Candidates State
  const [candidateFilter, setCandidateFilter] = useState<string>("");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(historicalCandidates[0]);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [outreachCopy, setOutreachCopy] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [aiTip, setAiTip] = useState<string>("");

  // Alerts state
  const [alerts, setAlerts] = useState<IntelligenceAlert[]>(intelligenceAlerts);
  const [selectedAlert, setSelectedAlert] = useState<IntelligenceAlert | null>(intelligenceAlerts[0]);

  // Strategy State
  const [strategies, setStrategies] = useState<RecruitmentStrategy[]>(recruitmentStrategies);
  const [newStrategyTarget, setNewStrategyTarget] = useState("");
  const [newStrategyPool, setNewStrategyPool] = useState("");

  // Helper to copy text to clipboard
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Generate Executive Outreach Copy combining candidate and team alignment
  const generateOutreach = async (cand: Candidate, customMsg: string = "") => {
    setIsGenerating(true);
    setAiTip("");
    
    // Simulate API call to process server-side Gemini or handle local template
    try {
      const response = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          type: "outreach",
          candidateName: cand.name,
          currentCompany: cand.currentCompany,
          currentTitle: cand.currentTitle,
          targetRole: "阿里巴巴 Token Foundry 大算力资深财务专家 (P8+)",
          customPrompt: customMsg,
          context: "Alibaba ATH 6月将未来生活实验室与通义物理合并直接向CEO汇报。"
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setOutreachCopy(data.text);
        setAiTip("✨ 已调用 AI Studio 宿主所绑定之 Gemini 3.5-Flash 大模型，为您深度定制专属游说信件。");
      } else {
        throw new Error("Local fallback required");
      }
    } catch (e) {
      // Graceful local parsing fallback (very realistic)
      const mockWording = `尊敬的 ${cand.name} 总：

我是阿里巴巴财经线的 Talent Specialist。一直以来我都高度关注着您在 ${cand.currentCompany} 担任 ${cand.currentTitle} 期间的研究。

近期，我们注意到您在【${cand.tags[0] || "大算力财务"}】与【${cand.tags[1] || "精细核算"}】领域的显著成就。鉴于阿里巴巴大模型业务线近期进行的战略优化——我们将“未来生活实验室”（Happy Horse视频生成/Oyster世界模型）与“通义大模型事业部”全面整合，正式成立“Token Foundry 事业部”，并由集团 CEO 吴泳铭总直接进行全面扁平化直辖。

这是我们财经算力历史上资金和战略等级最高的一次并网。目前急需一名具备大集群算力租赁、高密度GPU折旧及物理世界模型前沿投入ROI管控经验的财经专家，直接支持吴泳铭总直下特区的算力财政底座。我们认为您卓越的复合背景（${cand.education}）在此风口能发挥巨大推力。

不知近期是否方便抽出15-20分钟，我们对这一代表阿里未来的新合并事业部的首期算力预算规划与发展编制，进行一次非正式的线上探讨？

顺祝商祺，
阿里巴巴 财经人才情报决策组 敬上
2026年6月`;
      
      setOutreachCopy(mockWording);
      setAiTip("提示：当前使用本地情报局策略模板引擎。若您在 AI Studio ['Settings > Secrets'] 中配置 GEMINI_API_KEY，即可解锁智能续写润色。");
    } finally {
      setIsGenerating(false);
    }
  };

  // Add custom strategy
  const handleCreateStrategy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStrategyTarget) return;
    const newStrat: RecruitmentStrategy = {
      id: `strat-00${strategies.length + 1}`,
      targetRole: newStrategyTarget,
      urgency: "HIGH",
      currentGap: "伴随最新组织重合并造成的预算整合摩擦，需要外部独立第三方审计视角的FP&A总监。",
      keyTargetPool: newStrategyPool ? newStrategyPool.split(",").map(s => s.trim()) : ["竞对高层"],
      offeringSlogan: "直连通向未来AI世界物理引擎财务合伙编制",
      actionSteps: ["锁定名单", "精准发信", "CEO特批包游说"]
    };
    setStrategies([...strategies, newStrat]);
    setNewStrategyTarget("");
    setNewStrategyPool("");
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* LEFT NAVIGATION COLUMN */}
      <div className="xl:col-span-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-2">
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2 px-2">决策台职能</div>
        <button
          onClick={() => setActiveTab("dossier")}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
            activeTab === "dossier" 
              ? "bg-orange-600 text-white shadow-sm" 
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" />
            重点标靶画像 (Dossier)
          </span>
          {selectedEmployee && <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>}
        </button>

        <button
          onClick={() => {
            setActiveTab("candidates");
            if (selectedCandidate && !outreachCopy) {
              generateOutreach(selectedCandidate);
            }
          }}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
            activeTab === "candidates" 
              ? "bg-orange-600 text-white shadow-sm" 
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <span className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            人才激活中枢 (Activation)
          </span>
          <span className="bg-slate-100 text-slate-600 rounded-full px-1.5 py-0.2 text-[9px] font-bold">
            {historicalCandidates.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("alerts")}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
            activeTab === "alerts" 
              ? "bg-orange-600 text-white shadow-sm" 
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <span className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            架构异动情报 (Alerts)
          </span>
          <span className="bg-rose-100 text-rose-700 rounded-full px-1.5 py-0.2 text-[9px] font-bold">
            {alerts.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("strategies")}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
            activeTab === "strategies" 
              ? "bg-orange-600 text-white shadow-sm" 
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <span className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            招聘策略制定 (Strategy)
          </span>
        </button>
      </div>

      {/* RIGHT DISPLAY PANEL */}
      <div className="xl:col-span-9">
        
        {/* TAB 1: EMPLOYEES DOSSIER SUMMARY */}
        {activeTab === "dossier" && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[480px]">
            {selectedEmployee ? (
              <div className="space-y-6">
                
                {/* Header Profile Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 text-base font-bold select-none">
                      {selectedEmployee.name[0]}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-bold text-slate-900">{selectedEmployee.name}</h3>
                        {selectedEmployee.englishName && (
                          <span className="text-xs text-slate-550 font-mono">({selectedEmployee.englishName})</span>
                        )}
                        <span className="px-2 py-0.5 text-[10px] bg-orange-50 text-orange-700 rounded-full font-bold font-mono">
                          {selectedEmployee.pLevel || "P8"}
                        </span>
                        {selectedEmployee.isRedDot && (
                          <span className="inline-flex items-center gap-1 bg-rose-105 text-rose-700 px-2 py-0.5 text-[9px] font-bold rounded">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-ping"></span>
                            重点挖猎标靶
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        {selectedEmployee.department} | {selectedEmployee.title}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <span className="block text-[9px] uppercase text-slate-405 font-bold tracking-wider mb-1">
                      流失异动风险等级
                    </span>
                    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      selectedEmployee.status === "HIGH_RISK" 
                        ? "bg-rose-50 text-rose-700 border border-rose-200" 
                        : selectedEmployee.status === "OBSERVING" 
                        ? "bg-amber-50 text-amber-700 border border-amber-200" 
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}>
                      <span className={`h-2 w-2 rounded-full ${
                        selectedEmployee.status === "HIGH_RISK" ? "bg-rose-500 animate-ping" : selectedEmployee.status === "OBSERVING" ? "bg-amber-500" : "bg-emerald-500"
                      }`}></span>
                      {selectedEmployee.status === "HIGH_RISK" ? "极高 (重组直接冲击群)" : selectedEmployee.status === "OBSERVING" ? "高活跃 (伺机观望中)" : "稳定 (日常跟踪中)"}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left Bio and Accomplishments */}
                  <div className="md:col-span-8 space-y-5">
                    <div className="space-y-1.5">
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5 text-orange-505 text-orange-500" />
                        人才画像与业务职责 (Dossier Bio)
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-150">
                        {selectedEmployee.bio}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Award className="h-3.5 w-3.5 text-amber-500" />
                        阿里任内重大产出财务功勋 (Key Achievements)
                      </h4>
                      <ul className="space-y-2">
                        {selectedEmployee.achievements.map((item, idx) => (
                          <li key={idx} className="flex gap-2.5 text-xs text-slate-600 leading-relaxed items-start">
                            <span className="h-5 w-5 rounded-full bg-orange-55 bg-orange-50 text-orange-700 font-bold font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <p className="pt-0.5">{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Intelligence Risk Assessment */}
                  <div className="md:col-span-4 bg-slate-900 text-white rounded-xl p-4 border border-slate-800 space-y-4">
                    <div className="text-xs font-bold text-orange-400 uppercase tracking-widest flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4" />
                      雷达探测：异动原由分析
                    </div>

                    {selectedEmployee.mobilityReason ? (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-400 block font-mono">流失内耗痛点：</span>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {selectedEmployee.mobilityReason}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-400 block font-mono">潜在外流路径指向：</span>
                          <div className="p-2.5 bg-rose-950/30 border border-rose-900/40 rounded text-xs text-rose-300 font-bold flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5" />
                            {selectedEmployee.potentialNextMove}
                          </div>
                        </div>

                        {/* Direct action triggers */}
                        <div className="pt-2 border-t border-slate-800 space-y-2">
                          <button
                            onClick={() => {
                              // Auto switch to candidate and trigger mapping match
                              const matchingCandidate = historicalCandidates.find(c => c.pLevelEquivalent.includes(selectedEmployee.pLevel || "P8"));
                              if (matchingCandidate) {
                                setSelectedCandidate(matchingCandidate);
                                generateOutreach(matchingCandidate, `专门应对 邓昊鸿 所支持的 ${selectedEmployee.department}，帮我们寻找能抗压的备选干将。`);
                                setActiveTab("candidates");
                              } else {
                                setSelectedCandidate(null);
                                setActiveTab("candidates");
                              }
                            }}
                            className="w-full text-center py-2 bg-orange-600 hover:bg-orange-500 text-white rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            启动一号后备挖猎邀约
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400 leading-relaxed text-center py-8">
                        该节点目前在阿里财务内部属于高晋升意图稳定状态，未监测到简历刷新及外部活跃度异动。建议作为日常战略资源保持沟通。
                      </div>
                    )}

                  </div>
                </div>

                {/* Back button to clear */}
                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    onClick={() => onSelectEmployee(null)}
                    className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-850"
                  >
                    清除当前选择，返回全景观测
                  </button>
                </div>

              </div>
            ) : (
              <div className="text-center py-16 text-slate-400 space-y-4 flex flex-col justify-center items-center">
                <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-350 border border-slate-150">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">未选择详细人员探探仪</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm">
                    点击上面【核心汇报架构树】中的任何包含人像/红点的具体人才卡件，即可在此激活极其私密的金融财务一号位档案
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CANDIDATE DISCOVERY & RETRIEVAL (ACTIVATION HUB) */}
        {activeTab === "candidates" && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[480px] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">历史后备中产及外部智库人才池 ({historicalCandidates.length}人入档)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  检索已建联或者面过阿里财经线的前沿算力、GPU基建、中台自动化审计等高端后备候选人
                </p>
              </div>
              <div className="flex gap-2 text-xs">
                <input
                  type="text"
                  placeholder="过滤公司, 姓名或标签..."
                  value={candidateFilter}
                  onChange={(e) => setCandidateFilter(e.target.value)}
                  className="border border-slate-250 rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Candidates ListView */}
              <div className="lg:col-span-5 space-y-2 max-h-[440px] overflow-y-auto">
                {historicalCandidates
                  .filter(c => 
                    c.name.includes(candidateFilter) || 
                    c.currentCompany.includes(candidateFilter) || 
                    c.tags.some(t => t.includes(candidateFilter))
                  )
                  .map(cand => (
                    <div
                      key={cand.id}
                      onClick={() => {
                        setSelectedCandidate(cand);
                        generateOutreach(cand);
                      }}
                      className={`cursor-pointer p-3 rounded-xl border transition-all ${
                        selectedCandidate?.id === cand.id 
                          ? "border-orange-500 bg-orange-100/40" 
                          : "border-slate-150 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-slate-950 text-xs">{cand.name}</span>
                          <span className="text-[9px] bg-slate-100 text-slate-600 px-1 py-0.2 rounded font-semibold font-mono ml-1.5">
                            {cand.pLevelEquivalent}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-orange-600 font-mono">{cand.matchScore}% 匹配度</span>
                      </div>
                      
                      <div className="text-[11px] text-slate-500 mt-0.5">{cand.currentCompany} | {cand.currentTitle}</div>
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {cand.tags.map((tag, idx) => (
                          <span key={idx} className="text-[8px] bg-slate-100 text-slate-600 px-1 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>

              {/* Activation outreach box */}
              <div className="lg:col-span-7 bg-slate-50 border border-slate-150 rounded-xl p-4.5 space-y-4">
                {selectedCandidate ? (
                  <div className="space-y-3">
                    <div className="flex justify-between items-start border-b border-slate-200 pb-2">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{selectedCandidate.name} 专属游说案</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">{selectedCandidate.education}</p>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 rounded">
                        {selectedCandidate.status === "ACTIVE" ? "积极沟通中" : selectedCandidate.status === "IDLE" ? "暂未骚扰" : "Offer跟进期"}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-600 leading-relaxed bg-white p-2.5 rounded border border-slate-150 italic">
                      <span className="font-bold text-amber-600 block text-[9px] uppercase font-mono mb-1">猎头私密评语 (Private Notes):</span>
                      &ldquo;{selectedCandidate.notes}&rdquo;
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                          <Send className="h-3 w-3 text-orange-500" />
                          首发智能直撩触件邀约信 (Outreach Template)
                        </label>
                        <button
                          onClick={() => handleCopy(outreachCopy)}
                          className="text-[10px] text-orange-600 font-semibold hover:underline flex items-center gap-1"
                        >
                          {copiedText ? (
                            <span className="text-emerald-600 flex items-center gap-0.5"><Check className="h-3 w-3" />已复制</span>
                          ) : "一键复制信件"}
                        </button>
                      </div>

                      {isGenerating ? (
                        <div className="h-44 bg-white border border-slate-200 rounded-lg flex flex-col justify-center items-center text-xs text-slate-500 space-y-2">
                          <RefreshCw className="h-5 w-5 animate-spin text-orange-600" />
                          <span>正在融合大算力重组背景，生成定制邀约中...</span>
                        </div>
                      ) : (
                        <textarea
                          value={outreachCopy}
                          onChange={(e) => setOutreachCopy(e.target.value)}
                          className="w-full h-56 text-[11px] font-sans bg-white border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-1 focus:ring-orange-500 leading-relaxed text-slate-700"
                        />
                      )}

                      {aiTip && (
                        <p className="text-[10px] text-slate-500/80 italic font-mono leading-relaxed bg-slate-100 p-2 rounded">
                          {aiTip}
                        </p>
                      )}
                    </div>

                    {/* AI Rewrite controls */}
                    <div className="bg-orange-950 text-white rounded-lg p-3 space-y-2">
                      <span className="text-[9px] text-orange-300 font-bold uppercase tracking-wider block">AI 专属润色指令 (AI Prompter)</span>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="例如：强调吴泳铭对大算力的倾斜支持 / 英文首发..."
                          value={customPrompt}
                          onChange={(e) => setCustomPrompt(e.target.value)}
                          className="bg-slate-900 text-xs border border-slate-800 rounded px-2 py-1 flex-1 text-slate-100"
                        />
                        <button
                          onClick={() => generateOutreach(selectedCandidate, customPrompt)}
                          className="bg-orange-600 text-xs font-semibold px-3 py-1 rounded hover:bg-orange-550 shrink-0"
                        >
                          智能修撰
                        </button>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-16 text-slate-400">请选择左侧任何后备候选人以启动邀约编制</div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: INTELLIGENCE ALERTS MONITOR */}
        {activeTab === "alerts" && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[480px] space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">阿里巴巴财经线异动雷达 (Intelligence Dashboard)</h3>
              <p className="text-xs text-slate-500 mt-1">
                根据最新社交媒体热度、行业情报及组织架构实绩图卷推演，生成的实时猎攻预警
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Alerts List */}
              <div className="lg:col-span-5 space-y-2">
                {alerts.map(al => (
                  <div
                    key={al.id}
                    onClick={() => setSelectedAlert(al)}
                    className={`cursor-pointer p-3.5 rounded-xl border transition-all ${
                      selectedAlert?.id === al.id 
                        ? "border-red-500 bg-red-50/20" 
                        : "border-slate-150 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded font-mono ${
                        al.severity === "HIGH" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {al.severity === "HIGH" ? "高危级红色警戒" : "中危情报"}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{al.date}</span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 leading-snug">{al.title}</h4>
                  </div>
                ))}
              </div>

              {/* Alert Tactical advice */}
              <div className="lg:col-span-7 bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-4">
                {selectedAlert ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[9px] text-slate-400 block font-mono">情报可信度源: {selectedAlert.source}</span>
                        <h3 className="font-bold text-sm text-amber-450 mt-1">{selectedAlert.title}</h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-850 p-3 rounded border border-slate-800">
                      {selectedAlert.content}
                    </p>

                    <div className="space-y-1.5">
                      <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider block">牵连部门 (Affected Areas):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedAlert.implicatedDepts.map((d, dIdx) => (
                          <span key={dIdx} className="text-[10px] bg-orange-900/20 text-orange-200 border border-orange-950/40 px-2 py-0.5 rounded leading-none">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-rose-950/20 border border-rose-900/60 rounded-lg space-y-2">
                      <div className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-rose-450" />
                        猎头战术指导意见 (Tactical Recommendation)
                      </div>
                      <p className="text-[11px] text-slate-350 leading-relaxed whitespace-pre-line">
                        {selectedAlert.actionRecommendation}
                      </p>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-16 text-slate-400">请选择左侧任何一个雷达探测以展示战术研判</div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: RECRUITMENT STRATEGY PLANNER */}
        {activeTab === "strategies" && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[480px] space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">阿里巴巴财经线特种招聘方针 (Recruitment Strategies)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  根据 ATH-Token Foundry 组织并轨，设立的一级重点岗位的寻猎指引与雇主心智攻坚包
                </p>
              </div>
            </div>

            {/* List Strategies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {strategies.map((strat, idx) => (
                <div key={strat.id} className="border border-slate-200 rounded-xl p-4.5 bg-slate-50/50 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded font-bold uppercase font-mono">
                        {strat.urgency === "CRITICAL" ? "生死紧急核卡" : "极高战略级别"}
                      </span>
                      <h4 className="font-bold text-sm text-slate-950 mt-1">{strat.targetRole}</h4>
                    </div>
                    <span className="text-xs font-bold text-slate-300 font-mono select-none">#{idx + 1}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-405 font-bold uppercase tracking-wider block">编制痛点缺口 (Core Vacancy):</span>
                    <p className="text-xs text-slate-650 leading-relaxed bg-white p-2.5 rounded border border-slate-150">
                      {strat.currentGap}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-405 font-bold uppercase tracking-wider block">拟捞鱼目标标靶池 (Target Candidates):</span>
                    <div className="flex flex-wrap gap-1">
                      {strat.keyTargetPool.map((p, pIdx) => (
                        <span key={pIdx} className="text-[10px] bg-orange-50 text-orange-700 border border-orange-100 px-2 py-0.5 rounded leading-none font-semibold">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/80">
                    <span className="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded font-bold uppercase font-mono tracking-wider">
                      核心突破口口号 (Value Proposition)
                    </span>
                    <p className="text-xs text-orange-950 font-bold leading-normal italic pl-1.5 border-l-2 border-orange-600">
                      &ldquo;{strat.offeringSlogan}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form to submit customized strategy */}
            <form onSubmit={handleCreateStrategy} className="p-4 bg-orange-950/10 border border-orange-900/10 rounded-xl space-y-4 pt-4">
              <h4 className="text-xs font-bold text-orange-950 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-orange-650" />
                新增专属寻猎专案计划
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-500 block mb-1 font-semibold">极缺的目标岗位名称</label>
                  <input
                    type="text"
                    placeholder="如：阿里云中台税务自动化VP..."
                    value={newStrategyTarget}
                    onChange={(e) => setNewStrategyTarget(e.target.value)}
                    className="w-full text-xs bg-white border border-slate-250 rounded px-2.5 py-1.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 block mb-1 font-semibold">拟挖角的目的地（用逗号隔开）</label>
                  <input
                    type="text"
                    placeholder="如：美团, 腾讯, 幻方量化"
                    value={newStrategyPool}
                    onChange={(e) => setNewStrategyPool(e.target.value)}
                    className="w-full text-xs bg-white border border-slate-250 rounded px-2.5 py-1.5 text-slate-800"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-orange-600 text-xs font-bold text-white px-4 py-2 rounded-lg hover:bg-orange-550 transition-all shadow"
                >
                  立项特战计划
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
