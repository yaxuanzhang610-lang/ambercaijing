/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { alibabaFinanceEmployees } from "../data";
import { EmployeeProfile, PersonStatus } from "../types";
import { 
  Building2, 
  Cpu, 
  ChevronRight, 
  User, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  UserMinus, 
  Target, 
  Compass, 
  Sparkles,
  RefreshCw,
  FolderTree,
  Mail,
  Zap
} from "lucide-react";

interface OrgChartProps {
  onSelectEmployee: (employee: EmployeeProfile) => void;
  selectedEmployeeId?: string;
}

export default function OrgChart({ onSelectEmployee, selectedEmployeeId }: OrgChartProps) {
  const [viewMode, setViewMode] = useState<"standard" | "ath-matrix">("standard");
  const [activeDept, setActiveDept] = useState<string | null>(null);

  // Helper to color person node based on Risk Status
  const getRiskStyles = (status: PersonStatus) => {
    switch (status) {
      case PersonStatus.HIGH_RISK:
        return "border-rose-400 bg-rose-50 text-rose-800 ring-rose-200";
      case PersonStatus.OBSERVING:
        return "border-amber-400 bg-amber-50 text-amber-800 ring-amber-200";
      case PersonStatus.STABLE:
        return "border-slate-200 bg-white text-slate-800 ring-slate-100";
    }
  };

  const getRiskBadge = (status: PersonStatus) => {
    switch (status) {
      case PersonStatus.HIGH_RISK:
        return (
          <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-medium text-rose-700">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse"></span>
            高流失风险
          </span>
        );
      case PersonStatus.OBSERVING:
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
            观望活跃
          </span>
        );
      case PersonStatus.STABLE:
        return (
          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            在职稳定
          </span>
        );
    }
  };

  // Groups of employees for matrix view or quick detail
  const damoLabDepts = alibabaFinanceEmployees.filter(e => e.parentDept.includes("达摩院") || e.department.includes("达摩院"));
  const cloudCfoGroup = alibabaFinanceEmployees.filter(e => e.id === "zhengjunfang");
  const publicCloudGroup = alibabaFinanceEmployees.filter(e => e.id === "siwei");
  const tongyiLabGroup = alibabaFinanceEmployees.filter(e => e.head === "denghaohong" || e.id === "denghaohong");
  const middleReportGroup = alibabaFinanceEmployees.filter(e => e.id === "zhuyi");
  const groupFinanceRoot = alibabaFinanceEmployees.filter(e => e.id === "fengtianle" || e.id === "zhaodan");

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-900 text-white rounded-xl p-4 shadow-sm border border-slate-800">
        <div className="space-y-1">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <FolderTree className="h-5 w-5 text-orange-500" />
            阿里巴巴财经线战区地图 & ATH 业务耦合线
          </h2>
          <p className="text-xs text-slate-400">
            融合阿里最新 Group CFO 汇报链路与其底层 Alibaba Token Hub / Token Foundry 算力研发线的财务对接映射
          </p>
        </div>
        <div className="flex items-center bg-slate-800 p-1 rounded-lg self-start sm:self-center border border-slate-700">
          <button
            onClick={() => setViewMode("standard")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              viewMode === "standard" 
                ? "bg-orange-600 text-white shadow-sm" 
                : "text-slate-300 hover:text-white hover:bg-slate-700"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            核心汇报架构树 (徐宏主链)
          </button>
          <button
            onClick={() => setViewMode("ath-matrix")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              viewMode === "ath-matrix" 
                ? "bg-orange-600 text-white shadow-sm" 
                : "text-slate-300 hover:text-white hover:bg-slate-700"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            ATH & Token Foundry 财务对接矩阵
          </button>
        </div>
      </div>

      {/* Visual Workspace Canvas */}
      {viewMode === "standard" ? (
        <div className="w-full overflow-x-auto bg-slate-50 rounded-xl border border-slate-200 p-8 min-h-[640px] shadow-inner relative flex flex-col justify-start items-center">
          
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path d="M550,150 L280,240" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
            <path d="M550,150 L550,240" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
            <path d="M550,150 L825,240" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
          </svg>

          {/* Top CEO & CFO Layer */}
          <div className="flex flex-col items-center mb-8 relative z-10">
            <div className="bg-slate-800 text-slate-300 px-3 py-1 text-[10px] font-mono rounded-full mb-1 tracking-wider uppercase border border-slate-700">
              集团治理最上层
            </div>
            <div className="bg-white border-2 border-slate-900 rounded-xl p-4 shadow-md text-center w-64 ring-4 ring-orange-50">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">阿里巴巴集团 CEO</div>
              <div className="font-bold text-slate-950 text-base mt-0.5">吴泳铭</div>
              <div className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full inline-block mt-1.5">技术&业务最终操盘手</div>
            </div>
            {/* Direct down arrow to Group CFO */}
            <div className="w-0.5 h-6 bg-slate-900 my-1"></div>
            
            {/* Group CFO Box parsed from Image 2 */}
            <div 
              onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "xuhong")!)}
              className={`cursor-pointer group relative w-72 p-4 rounded-xl shadow-md border-2 text-center transition-all duration-300 hover:-translate-y-0.5 ${
                selectedEmployeeId === "xuhong" 
                  ? "border-orange-500 ring-4 ring-orange-100 bg-orange-50" 
                  : "border-slate-900 bg-white hover:shadow-lg hover:border-slate-700"
              }`}
            >
              <div className="absolute top-2 right-2 text-orange-600 opacity-60 group-hover:opacity-100">
                <Target className="h-4 w-4" />
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Alibaba Group CFO</div>
              <div className="font-bold text-slate-950 text-lg flex items-center justify-center gap-1.5 mt-0.5">
                徐宏
                <span className="text-xs font-normal text-slate-500 font-mono">Toby</span>
              </div>
              <div className="text-xs text-slate-600 mt-1">全面掌管集团百亿级预算与分拆出海财务合规</div>
              <div className="mt-2.5 flex justify-center gap-1.5">
                <span className="px-1.5 py-0.5 text-[9px] bg-orange-100 text-orange-700 rounded font-semibold font-mono">P11+ / Partner</span>
                <span className="px-1.5 py-0.5 text-[9px] bg-slate-100 text-slate-600 rounded">集团财务决断端</span>
              </div>
            </div>
          </div>

          {/* Horizontal connection bar spanning branches */}
          <div className="w-[1000px] h-0.5 bg-slate-300 relative z-0 mb-6 flex justify-between">
            {/* Tick vertical line indicators for alignment */}
            <div className="w-0.5 h-4 bg-slate-300 -mt-2"></div>
            <div className="w-0.5 h-4 bg-slate-300 -mt-2"></div>
            <div className="w-0.5 h-4 bg-slate-300 -mt-2"></div>
            <div className="w-0.5 h-4 bg-slate-300 -mt-2"></div>
          </div>

          {/* Core Branches (Damo, Tmall Genie, Cloud CFO, Group Finance) aligned with Image 2 */}
          <div className="w-[1100px] grid grid-cols-4 gap-4 items-start relative z-10">
            
            {/* BRANCH 1: 达摩院 */}
            <div className="space-y-4">
              <div className="bg-orange-50 text-orange-950 text-xs font-bold text-center py-1.5 px-3 rounded-lg border border-orange-200">
                达摩院财务 (Damo Academy)
              </div>
              
              <div className="space-y-3">
                {damoLabDepts.map(person => (
                  <div
                    key={person.id}
                    onClick={() => onSelectEmployee(person)}
                    className={`cursor-pointer p-3 rounded-xl border-2 transition-all hover:shadow-md ${
                      selectedEmployeeId === person.id ? "border-orange-500 ring-2 ring-orange-100" : ""
                    } ${getRiskStyles(person.status)}`}
                  >
                    <div className="flex justify-between items-start gap-1">
                      <span className="font-bold text-slate-900 text-sm">{person.name}</span>
                      <span className="text-[10px] bg-slate-200 text-slate-700 px-1 py-0.2 rounded font-mono font-bold">{person.pLevel || "P8"}</span>
                    </div>
                    <div className="text-xs text-slate-600 mt-1">{person.title}</div>
                    
                    {person.isRedDot && (
                      <div className="mt-2 flex items-center gap-1 text-[10px] text-rose-600 font-bold">
                        <span className="h-2 w-2 rounded-full bg-rose-600 inline-block animate-ping"></span>
                        战队重点标靶候选人
                      </div>
                    )}
                    
                    <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-2">
                      <span className="text-[10px] font-mono text-slate-500">达摩院支线</span>
                      {getRiskBadge(person.status)}
                    </div>
                  </div>
                ))}
                
                {/* Visual leaf for untigerized assets */}
                <div className="border border-dashed border-slate-300 rounded-lg p-2.5 text-center bg-white text-slate-400 text-xs">
                  自动驾驶与机器人研究经费
                  <div className="text-[9px] text-slate-400 mt-0.5">（随产研业务迁移逐步剥离）</div>
                </div>
              </div>
            </div>

            {/* BRANCH 2: 天猫精灵 (Tmall Genie) */}
            <div className="space-y-4">
              <div className="bg-slate-100 text-slate-700 text-xs font-bold text-center py-1.5 px-3 rounded-lg border border-slate-300">
                天猫精灵 (Genie Business)
              </div>
              <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center bg-white text-slate-400 text-xs h-32 flex flex-col justify-center items-center">
                <Building2 className="h-6 w-6 text-slate-300 mb-1" />
                终端AI财务节点
                <div className="text-[10px] text-slate-400 mt-1">
                  融入阿里云智能总预算，主要对账归集由中台完成
                </div>
              </div>
            </div>

            {/* BRANCH 3: 阿里云智能集团 CFO 郑俊芳 (CORE TARGET DEV AREA) */}
            <div className="col-span-1 space-y-4">
              <div 
                onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "zhengjunfang")!)}
                className={`cursor-pointer bg-slate-900 text-white rounded-lg p-3 text-center border transition-all hover:bg-slate-800 ${
                  selectedEmployeeId === "zhengjunfang" ? "ring-2 ring-orange-400" : ""
                }`}
              >
                <div className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">阿里云智能集团 CFO</div>
                <div className="font-bold text-sm mt-0.5">郑俊芳 (师太 Partner)</div>
                <div className="text-[9px] bg-orange-600 text-white inline-block px-1.5 py-0.2 rounded mt-1 font-mono">P11 总执掌</div>
              </div>

              {/* Sub-branches representing Image 2 under Zheng Junfang */}
              <div className="space-y-3 bg-orange-55/20 p-3 rounded-xl border border-orange-100">
                
                {/* 1. 公共云业务财务部 司为 Chongwen */}
                <div className="space-y-2">
                  <div 
                    onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "siwei")!)}
                    className={`cursor-pointer p-2.5 rounded-lg border-2 bg-white transition-all hover:shadow-xs ${
                      selectedEmployeeId === "siwei" 
                        ? "border-orange-500 ring-2 ring-orange-100 shadow-sm" 
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-orange-950 text-xs">司为 <span className="font-normal font-sans text-slate-500">(崇文)</span></span>
                      <span className="text-[9px] bg-slate-100 text-slate-600 px-1 py-0.2 rounded font-mono font-bold">P10 Head</span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">公共云业务财务部 负责</div>
                    
                    <div className="mt-2 flex justify-between items-center text-[9px]">
                      <span className="text-emerald-700 bg-emerald-50 px-1 rounded font-bold">MaaS计费大管家</span>
                      {getRiskBadge(PersonStatus.OBSERVING)}
                    </div>
                  </div>

                  {/* Connecting line to Tongyi Labs under Si Wei */}
                  <div className="pl-4 border-l-2 border-orange-200 py-1 space-y-2">
                    
                    {/* Deng Haohong P8 - CORE RED DOT */}
                    <div 
                      onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "denghaohong")!)}
                      className={`cursor-pointer p-2.5 rounded-lg border-2 transition-all hover:shadow-sm bg-white ${
                        selectedEmployeeId === "denghaohong" 
                          ? "border-orange-500 ring-2 ring-orange-100 shadow-sm" 
                          : "border-rose-300 hover:border-rose-400"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-900 text-xs flex items-center gap-1">
                          邓昊鸿 <span className="font-normal font-sans text-slate-500">(函菊)</span>
                        </span>
                        <span className="text-[9px] bg-rose-100 text-rose-700 px-1 py-0.2 rounded font-mono font-bold">P8 Target</span>
                      </div>
                      <div className="text-[9px] text-slate-500 mt-0.5">产研财务 - 预训练总负责</div>
                      
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        <span className="text-[8px] bg-rose-50 text-rose-700 px-1 py-0.5 rounded border border-rose-100">超百亿算力管控</span>
                        <span className="text-[8px] bg-slate-105 text-slate-600 px-1 py-0.5 rounded">双线汇报中</span>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px]">
                        <span className="text-rose-600 font-bold flex items-center gap-0.5 animate-pulse">
                          <AlertTriangle className="h-2.5 w-2.5" /> 高风险
                        </span>
                        <span className="text-orange-600 hover:underline">点击探针 Dossier</span>
                      </div>
                    </div>

                    {/* Team Members List (Scroll Box / Visual Dropdown) */}
                    <div className="bg-slate-150/40 p-2 rounded-lg border border-slate-200/60">
                      <div className="text-[9px] font-bold text-slate-500 mb-1.5 uppercase tracking-wide px-1">
                        通义及世界模型财务线 (5人团队)
                      </div>
                      <div className="space-y-1.5">
                        {alibabaFinanceEmployees
                           .filter(e => e.head === "denghaohong")
                           .map(member => (
                             <div
                               key={member.id}
                               onClick={() => onSelectEmployee(member)}
                               className={`cursor-pointer flex items-center justify-between p-1.5 rounded text-[11px] bg-white border transition-all ${
                                 selectedEmployeeId === member.id 
                                   ? "border-orange-500 bg-orange-50/20" 
                                   : "border-slate-150 hover:bg-slate-50"
                               }`}
                             >
                               <div className="flex items-center gap-1">
                                 <span className={`h-1.5 w-1.5 rounded-full ${member.isRedDot ? "bg-rose-500 animate-pulse" : "bg-slate-400"}`}></span>
                                 <span className="font-semibold text-slate-800">{member.name}</span>
                                 {member.englishName && <span className="text-[9px] text-slate-405 font-mono">({member.englishName})</span>}
                               </div>
                               <div className="flex items-center gap-1.5">
                                 <span className="text-[8px] font-mono font-bold text-slate-500">{member.pLevel}</span>
                                 {member.isRedDot && <span className="px-1 text-[8px] bg-rose-100 text-rose-700 rounded-sm font-bold">Target</span>}
                               </div>
                             </div>
                           ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* 2. 中台财务报告 朱奕 P9 */}
                <div 
                  onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "zhuyi")!)}
                  className={`cursor-pointer p-2.5 rounded-lg border-2 bg-white transition-all hover:shadow-xs mt-3 ${
                    selectedEmployeeId === "zhuyi" 
                      ? "border-orange-500 ring-2 ring-orange-100 shadow-sm" 
                      : "border-sky-300 hover:border-sky-400"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-slate-900 text-xs">朱奕</span>
                    <span className="text-[9px] bg-sky-150 text-sky-700 px-1 py-0.2 rounded font-mono font-bold">P9 Target</span>
                  </div>
                  <div className="text-[10px] text-slate-600 mt-0.5">中台财务报告部 负责人</div>
                  
                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-1.5">
                    <span className="text-[8px] bg-sky-50 text-orange-700 px-1 py-0.5 rounded">GPU服务器折旧首创者</span>
                    {getRiskBadge(PersonStatus.OBSERVING)}
                  </div>
                </div>

              </div>
            </div>

            {/* BRANCH 4: 集团财务 冯天乐 P10 */}
            <div className="space-y-4">
              <div 
                onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "fengtianle")!)}
                className={`cursor-pointer bg-slate-800 text-white rounded-lg p-3 text-center border transition-all hover:bg-slate-700 ${
                  selectedEmployeeId === "fengtianle" ? "ring-2 ring-slate-400" : ""
                }`}
              >
                <div className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">集团财务 负责人</div>
                <div className="font-bold text-sm mt-0.5">冯天乐</div>
                <div className="text-[9px] bg-slate-700 text-slate-200 inline-block px-1.5 py-0.2 rounded mt-1 font-mono">P10 执掌</div>
              </div>

              {/* Functional Tree according to Photo 2 */}
              <div className="space-y-2 bg-slate-100 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-700">
                <div className="bg-white p-1.5 rounded border border-slate-200 flex justify-between items-center">
                  <span>总账 & 合规核算组</span>
                  <span className="text-[9px] text-slate-400">P8级主管房</span>
                </div>
                
                <div className="bg-white p-1.5 rounded border border-slate-200 flex justify-between items-center">
                  <span>分析及合并报告组</span>
                  <span className="text-[9px] text-slate-400">P8</span>
                </div>

                <div 
                  onClick={() => onSelectEmployee(alibabaFinanceEmployees.find(e => e.id === "zhaodan")!)}
                  className={`cursor-pointer bg-white p-2 rounded border-2 transition-all flex justify-between items-center ${
                    selectedEmployeeId === "zhaodan" ? "border-orange-500 bg-orange-50/20" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div>
                    <div className="font-semibold text-slate-900">赵丹 <span className="font-normal font-sans text-slate-400">(SSC)</span></div>
                    <div className="text-[9px] text-slate-500">财务共享中心 负责人</div>
                  </div>
                  <span className="text-[9px] bg-slate-100 text-slate-700 px-1 rounded font-bold">P9/P10</span>
                </div>

                {/* Function lists under Feng Tianle */}
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">职能财务包围区</div>
                  <div className="grid grid-cols-2 gap-1 text-[9px] font-mono">
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150">法务财务</span>
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150">安全财务</span>
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150">PR/GA财务</span>
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150">CPO财务</span>
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150 col-span-2">战略发展财务BP</span>
                    <span className="bg-white px-1.5 py-0.5 rounded text-center border border-slate-150 col-span-2 text-slate-500">不动产/基建基改/采购/SSC</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Footnotes indicating data source and synchronization */}
          <div className="mt-8 text-center text-xs text-slate-400 max-w-2xl px-4 select-none">
            标红的圆点 <span className="inline-block h-2.5 w-2.5 bg-rose-500 rounded-full animate-pulse vertical-middle"></span> 标识我国内大模型/大算力核算领域之极其稀缺的标靶。当发生重组洗牌时，点击探针可获取最新情报与猎头发信模板。
          </div>
        </div>
      ) : (
        /* ATH ALIGNMENT MATRIX OVERLAY */
        <div className="bg-slate-950 text-slate-100 rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 animate-spin text-amber-400" />
              6月最新战略对齐情报：Alibaba Token Hub (ATH) 物理合并通向 Token Foundry
            </h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              根据最新组织合并：六月份通义大模型事业部（负责人周靖人）与主打视频多模态、生成世界的未来生活实验室（Happy Horse 视频大模型/Happy Oyster 世界模型）进行实质整合，组建为<strong>Token Foundry 事业部</strong>，由集团CEO吴泳铭直接过问管理。
            </p>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              这表明原本由阿里云（公共云+产研）摊销的大模型科研算力开始转向由集团CEO直辖的特区进行重构。负责大算力集群财务对账与ROI管理的财务团队正在发生激烈的角色裂变。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Token Foundry Special District */}
            <div className="space-y-4 border border-orange-900/40 rounded-xl p-4 bg-orange-950/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-orange-500/5 rounded-full pointer-events-none"></div>
              <div className="flex items-center justify-between border-b border-orange-900/40 pb-3">
                <h4 className="text-xs font-bold font-mono tracking-widest text-orange-400 uppercase flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  Token Foundry 预算特区
                </h4>
                <span className="text-[10px] bg-orange-900/30 text-orange-400 px-2 py-0.5 rounded-full font-semibold">吴泳铭直辖部</span>
              </div>
              <div className="text-[11px] text-slate-300 leading-relaxed">
                原‘通义大模型事业部’中台算力团队 + ‘未来生活实验室’（千问、视频大模型、Happy Horse/Oyster）。目前正在剧烈合并。
              </div>

              {/* Matched finance people mapping hgih risk */}
              <div className="space-y-2">
                <div className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">首批派驻财务干将 (2名标靶)</div>
                {[
                  alibabaFinanceEmployees.find(e => e.id === "zhangjinjing")!, 
                  alibabaFinanceEmployees.find(e => e.id === "shenyee")!
                ].map(person => (
                  <div
                    key={person.id}
                    onClick={() => onSelectEmployee(person)}
                    className={`cursor-pointer p-3 rounded-lg border flex flex-col justify-between transition-all bg-slate-900 hover:bg-slate-850 ${
                      selectedEmployeeId === person.id ? "border-orange-500 ring-1 ring-orange-400" : "border-slate-800"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-white flex items-center gap-1">
                        {person.name}
                        {person.isRedDot && <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>}
                      </span>
                      <span className="text-[9px] bg-orange-900/80 text-orange-200 px-1 py-0.2 rounded font-mono font-bold">{person.pLevel}</span>
                    </div>
                    <div className="text-[10px] text-slate-300/80 mt-1">{person.title}</div>
                    
                    <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[9px]">
                      <span className="text-orange-400">大算力、物理世界模型财务</span>
                      {getRiskBadge(person.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Tongyi Lab Basic Research Support */}
            <div className="space-y-4 border border-amber-900/40 rounded-xl p-4 bg-slate-900/40">
              <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
                <h4 className="text-xs font-bold font-mono tracking-widest text-amber-500 uppercase flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  通义实验室 (科研支持线)
                </h4>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-semibold">技术探查底座</span>
              </div>
              <div className="text-[11px] text-slate-300 leading-relaxed">
                主力对接基础大模型、多模态预训练前期资金拨付及千卡/万卡GPU折旧。直接面临商业化变现与研发高耗能赤字核算的巨大张力。
              </div>

              <div className="space-y-2">
                <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">科研财务总盘手</div>
                {[
                  alibabaFinanceEmployees.find(e => e.id === "denghaohong")!
                ].map(person => (
                  <div
                    key={person.id}
                    onClick={() => onSelectEmployee(person)}
                    className={`cursor-pointer p-3 rounded-lg border flex flex-col justify-between transition-all bg-slate-900 hover:bg-slate-850 ${
                      selectedEmployeeId === person.id ? "border-orange-500 ring-1 ring-orange-400" : "border-slate-800"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-white flex items-center gap-1">
                        {person.name}
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                      </span>
                      <span className="text-[9px] bg-amber-900 text-amber-100 px-1 py-0.2 rounded font-mono font-bold">{person.pLevel}</span>
                    </div>
                    <div className="text-[10px] text-slate-300 mt-1">{person.title}</div>
                    
                    <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[9px]">
                      <span className="text-amber-400">大模型ROI、双线汇报拉扯</span>
                      {getRiskBadge(person.status)}
                    </div>
                  </div>
                ))}

                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-2">实验室财务支持官 (3人专员)</div>
                <div className="grid grid-cols-1 gap-1.5">
                  {alibabaFinanceEmployees
                    .filter(e => e.head === "denghaohong" && e.id !== "shenyee" && e.id !== "zhangjinjing")
                    .map(person => (
                      <div
                        key={person.id}
                        onClick={() => onSelectEmployee(person)}
                        className={`cursor-pointer p-2 rounded bg-slate-900 border text-[11px] flex justify-between items-center hover:bg-slate-850 transition-all ${
                          selectedEmployeeId === person.id ? "border-orange-500 text-white" : "border-slate-800 text-slate-300"
                        }`}
                      >
                        <span className="font-semibold">{person.name} ({person.englishName})</span>
                        <span className="text-[9px] text-slate-500 font-mono">{person.pLevel}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Column 3: Upstream Billing & Depreciation Control */}
            <div className="space-y-4 border border-orange-900/40 rounded-xl p-4 bg-orange-950/5">
              <div className="flex items-center justify-between border-b border-orange-900/40 pb-3">
                <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  阿里云上游预算 & 中台折旧
                </h4>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-semibold">云核心支柱</span>
              </div>
              <div className="text-[11px] text-slate-300 leading-relaxed">
                负责阿里云整体计费模型、多租户MaaS微调云服务定价、以及集团超大规模服务器资产在国际双上市公司体系下的资产合规折旧认定。
              </div>

              <div className="space-y-2">
                <div className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">业务与中台总舵手</div>
                {[
                  alibabaFinanceEmployees.find(e => e.id === "siwei")!,
                  alibabaFinanceEmployees.find(e => e.id === "zhuyi")!
                ].map(person => (
                  <div
                    key={person.id}
                    onClick={() => onSelectEmployee(person)}
                    className={`cursor-pointer p-3 rounded-lg border flex flex-col justify-between transition-all bg-slate-900 hover:bg-slate-850 ${
                      selectedEmployeeId === person.id ? "border-orange-500 ring-1 ring-orange-400" : "border-slate-800"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-white flex items-center gap-1">
                        {person.name}
                        {person.isRedDot && <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>}
                      </span>
                      <span className="text-[9px] bg-slate-800 text-slate-300 px-1 py-0.2 rounded font-mono font-bold">{person.pLevel}</span>
                    </div>
                    <div className="text-[10px] text-slate-300 mt-1">{person.title}</div>
                    
                    <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[9px]">
                      <span className="text-rose-400">大云核算、混合云定价</span>
                      {getRiskBadge(person.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Core Recruiter mobility risk analysis widget */}
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-2 space-y-1">
              <div className="text-xs text-slate-400">目前追踪人数</div>
              <div className="text-lg font-bold font-mono text-orange-400">{alibabaFinanceEmployees.length} 人</div>
            </div>
            <div className="p-2 border-y md:border-y-0 md:border-x border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">重点锁定的红点标靶</div>
              <div className="text-lg font-bold font-mono text-rose-500">
                {alibabaFinanceEmployees.filter(e => e.isRedDot).length} 位核心专家优先
              </div>
            </div>
            <div className="p-2 space-y-1">
              <div className="text-xs text-slate-400">流失危险人群</div>
              <div className="text-lg font-bold font-mono text-amber-500">
                {alibabaFinanceEmployees.filter(e => e.status !== PersonStatus.STABLE).length} 名观察挖角期
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
