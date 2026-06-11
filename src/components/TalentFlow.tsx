/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { marketTalentFlowData, alibabaFinanceEmployees } from "../data";
import { MarketFlowData, PersonStatus } from "../types";
import { 
  TrendingUp, 
  ArrowRightLeft, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Sparkles, 
  DollarSign, 
  MessageSquare, 
  Target,
  Zap,
  Award,
  AlertCircle
} from "lucide-react";

export default function TalentFlow() {
  const [selectedFlowItem, setSelectedFlowItem] = useState<MarketFlowData | null>(marketTalentFlowData[0]);
  const [competitorFilter, setCompetitorFilter] = useState<string>("");

  // Quick stats about overall trend
  const totalInflow = marketTalentFlowData.reduce((acc, curr) => acc + curr.inflowCount, 0);
  const totalOutflow = marketTalentFlowData.reduce((acc, curr) => acc + curr.outflowCount, 0);
  const netFlow = totalInflow - totalOutflow;

  // Filtered list
  const filteredFlowData = marketTalentFlowData.filter(item => 
    item.company.toLowerCase().includes(competitorFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Intro section */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-orange-600" />
              全景财经人才流动监控 analysis (Talent Mobility Intelligence)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              追踪阿里公共云、达摩院与 Token Foundry 特区人才流动热力图
            </p>
          </div>
          <div className="flex select-none items-center gap-4 bg-slate-50 p-2.5 rounded-lg border border-slate-150 self-start">
            <div className="text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold font-mono">总追踪流入数</span>
              <span className="text-sm font-bold text-emerald-600 font-mono">+{totalInflow}</span>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold font-mono">总流出阿里数</span>
              <span className="text-sm font-bold text-rose-600 font-mono">-{totalOutflow}</span>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="text-center">
              <span className="block text-[10px] text-slate-400 uppercase font-bold font-mono">净核算流向</span>
              <span className={`text-sm font-bold font-mono ${netFlow >= 0 ? "text-emerald-500" : "text-rose-600"}`}>
                {netFlow >= 0 ? `+${netFlow}` : netFlow}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Competitor Flow List and Heat Indicators */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <Target className="h-4 w-4 text-slate-400" />
              对手平台资本及人才迁徙热力
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder="搜索对手企业..."
                value={competitorFilter}
                onChange={(e) => setCompetitorFilter(e.target.value)}
                className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-orange-500 w-44"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredFlowData.map((item, idx) => {
              const totalFlow = item.inflowCount + item.outflowCount;
              const ratioIn = (item.inflowCount / totalFlow) * 100;
              const ratioOut = (item.outflowCount / totalFlow) * 100;

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedFlowItem(item)}
                  className={`py-4 cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all px-2.5 rounded-lg -mx-2.5 ${
                    selectedFlowItem?.company === item.company
                      ? "bg-orange-50/20 border border-orange-100"
                      : "hover:bg-slate-50/50"
                  }`}
                >
                  <div className="space-y-1 sm:max-w-xs">
                    <div className="font-bold text-sm text-slate-900 group-hover:text-orange-600 flex items-center gap-1.5 transition-all">
                      {item.company}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.hotPLevels.map((lvl, lIdx) => (
                        <span key={lIdx} className="text-[9px] bg-slate-100 text-slate-650 px-1 py-0.2 rounded font-semibold font-mono">
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Flow gauge */}
                  <div className="flex-1 max-w-xs">
                    <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
                      <span className="flex items-center gap-0.5 text-emerald-600">
                        <ArrowDownLeft className="h-3 w-3" /> 阿里吸入 ({item.inflowCount})
                      </span>
                      <span className="flex items-center gap-0.5 text-rose-600">
                        阿里流出 ({item.outflowCount}) <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                    {/* Progress Bar represent flow */}
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                      <div 
                        className="bg-emerald-500 transition-all duration-500" 
                        style={{ width: `${ratioIn}%` }}
                      ></div>
                      <div 
                        className="bg-rose-500 transition-all duration-500" 
                        style={{ width: `${ratioOut}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Premium Tag */}
                  <div className="text-right self-end sm:self-center">
                    <div className="text-[10px] text-slate-400">溢价率</div>
                    <div className="text-xs font-bold font-mono text-orange-600">{item.avgSalaryPremium}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Deep Intelligence Dossier on selected Flow Competitor */}
        <div className="lg:col-span-5 space-y-6">
          {selectedFlowItem ? (
            <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-5">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="text-[9px] bg-orange-500/10 text-orange-400 border border-orange-500/20 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider font-mono">
                    对手战情研判
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">{selectedFlowItem.company}</h3>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="block text-[8px] text-slate-400">平均薪资跳幅</span>
                  <span className="text-sm font-bold text-amber-400 font-mono flex items-center justify-end gap-1">
                    <DollarSign className="h-4 w-4" />
                    {selectedFlowItem.avgSalaryPremium}
                  </span>
                </div>
              </div>

              {/* Mobility Core reasons */}
              <div className="space-y-3">
                <h4 className="text-[11px] text-orange-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-orange-400" />
                  流失核心引力、推力解析
                </h4>
                <div className="space-y-2">
                  {selectedFlowItem.primaryReasons.map((reason, idx) => (
                    <div key={idx} className="flex gap-2 text-xs bg-slate-850 p-2.5 rounded border border-slate-800 text-slate-350 leading-relaxed">
                      <span className="text-orange-400 font-bold font-mono select-none">0{idx + 1}.</span>
                      <p>{reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Target Mapping Alignment Advice */}
              <div className="p-3 bg-orange-950/10 border border-orange-900/30 rounded-lg space-y-2">
                <div className="text-xs font-bold text-orange-350 flex items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-amber-400" />
                  情报官建议：在【{selectedFlowItem.company}】的锁匠行动
                </div>
                <p className="text-[11px] text-orange-200 leading-relaxed">
                  该竞争渠道主要挖角阿里核心大模型算力与预训练账目主管。我们应该：
                </p>
                <ul className="list-disc list-inside text-[10px] text-slate-300 space-y-1.5 pl-1.5">
                  <li>重点盯着其团队中负责GPU池精算中层骨干（如腾讯{selectedFlowItem.company.includes("腾讯") ? "李静茹" : "王浩波/陈旭东"}）</li>
                  <li>推荐使用 Token Foundry 的<strong>“吴泳铭直辖，大资本，极速决策”</strong>作为心智卡点劝退</li>
                  <li>对阿里云公共云财务的司为（Chongwen）、邓昊鸿（Hanju）进行防御性薪酬期权补充锁定</li>
                </ul>
              </div>

              {/* Interactive flow simulator */}
              <div className="border border-slate-800 rounded-lg p-3.5 bg-slate-850/60 space-y-3">
                <div className="text-xs font-bold text-white flex items-center justify-between">
                  <span>挖角阻力与成功概率模拟</span>
                  <span className="text-[10px] text-orange-400 font-mono">AI 测算引擎</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">拟挖回的目标岗位职阶</label>
                    <select className="w-full text-xs bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-white">
                      <option>对应阿里P8+ 资深研发财务主控制 (如登昊鸿同档次/腾讯李静茹)</option>
                      <option>对应阿里P9/P10 业务中后台总盘负责人 (如朱奕/陈旭东)</option>
                      <option>对应阿里P7 精锐多模态视频商业化BP (如沈逸/周若馨)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">拟提供的溢价薪酬结构</label>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-center p-1 border border-slate-800 hover:border-orange-500 rounded text-[10px] text-slate-300 bg-slate-900 cursor-pointer">平价 (30w起+无期权)</span>
                      <span className="text-center p-1 border border-orange-500 bg-orange-950/25 rounded text-[10px] text-orange-300 cursor-pointer">溢价 +30% (配长期限制期权)</span>
                      <span className="text-center p-1 border border-slate-800 hover:border-orange-500 rounded text-[10px] text-slate-300 bg-slate-900 cursor-pointer">黄金特批 +50% (合伙派驻激励)</span>
                    </div>
                  </div>
                  
                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center bg-slate-900 -mx-3.5 -mb-3.5 p-3 rounded-b-lg">
                    <div>
                      <span className="block text-[8px] text-slate-400 uppercase">预测游说激活成功率</span>
                      <span className="text-sm font-bold font-mono text-emerald-400">82.5%</span>
                    </div>
                    <div className="text-[9px] text-slate-400 text-right">
                      匹配 ATH Token Foundry 重组契机，<br />
                      对方更偏好阿里扁平化管理的科研线。
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-slate-900 text-slate-450 border border-slate-800 rounded-xl p-8 text-center h-48 flex flex-col justify-center items-center">
              <AlertCircle className="h-8 w-8 text-slate-600 mb-2" />
              请选择左侧任何一个竞争平台，<br />
              以激活其财经一号位人才流动定向测算
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
