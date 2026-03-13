import React, { useState } from 'react';
import { Target, FlaskConical, AlertCircle, Activity, CheckCircle2, ChevronRight, ChevronLeft, Atom, Syringe, Pill, Table, Image as ImageIcon, BookOpen, Microscope, Stethoscope } from 'lucide-react';

export default function DrugComparisonApp() {
  const [activeTab, setActiveTab] = useState(0);
  const [innerTab, setInnerTab] = useState(0);

  const handleMainTabChange = (index) => {
    setActiveTab(index);
    setInnerTab(0);
  };

  const drugs = [
    {
      name: "莫替福肽 (Motixafortide)",
      code: "BioLineRx / BL-8040",
      type: "14-mer 大环肽",
      administration: "皮下注射 (SC)",
      adminType: "injection",
      formula: "C97H144N36O16S2",
      mw: "~2159.5 Da",
      sequence: "4-FBz-RR-[2Nal]-CY-[Cit]-K-[dK]-PYR-[Cit]-CR-NH2",
      cyclization: "Cys4-Cys13 二硫键成环",
      ic50: "~1-2 nM",
      vsMotixafortide: "作为对比基准。利用大分子量和高正电荷密度，对 CXCR4 负电口袋形成长效、全覆盖式的‘长鞭式’封锁。",
      structure: (
        <svg viewBox="0 0 200 200" className="w-full h-40 drop-shadow-md">
          <circle cx="100" cy="100" r="60" fill="none" stroke="#3b82f6" strokeWidth="4" strokeDasharray="10 5" />
          <path d="M70,55 Q100,20 130,55" fill="none" stroke="#ef4444" strokeWidth="4" />
          <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#ef4444" fontWeight="bold">二硫键 (Cys4-Cys13)</text>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <circle key={i} cx={100 + 60 * Math.cos(angle * Math.PI / 180)} cy={100 + 60 * Math.sin(angle * Math.PI / 180)} r="7" fill="#2563eb" />
          ))}
          <circle cx="100" cy="100" r="35" fill="#3b82f6" fillOpacity="0.15" />
          <text x="100" y="105" textAnchor="middle" fontSize="13" fill="#1e40af" fontWeight="bold">强正电荷中心 (Arg/Lys)</text>
          <text x="100" y="125" textAnchor="middle" fontSize="10" fill="#64748b">包含 2-Nal 等非天然氨基酸</text>
        </svg>
      ),
      advantages: "极高的电荷密度（含多个Arg/Lys残基）使其与 CXCR4 负电口袋产生极强结合；非天然氨基酸显著延长了体内半衰期。",
      challenges: "分子量超过2100 Da，组织渗透力较弱，且目前仅能通过皮下注射给药（注射部位反应常见）。",
      indications: "造血干细胞动员 (多发性骨髓瘤患者)",
      reasoning: "作为短程、高强度的受体阻断剂，单次给药即可迅速将造血干细胞从骨髓龛释放到外周血中。",
      status: "已获批 (FDA)",
      hasDeepDive: false
    },
    {
      name: "LY2510924",
      code: "礼来 (Eli Lilly)",
      type: "8-mer 紧致短环肽",
      administration: "皮下注射 (SC)",
      adminType: "injection",
      formula: "C64H86N18O10",
      mw: "~1189.5 Da",
      sequence: "H-Phe-[dTyr]-[Lys(iPr)]-[dArg]-[2Nal]-Gly-[dGlu]-[Lys(iPr)]-NH2",
      cyclization: "内酰胺键成环 (Phe N端与 dGlu侧链)",
      ic50: "0.079 nM (皮摩尔级)",
      vsMotixafortide: "相比基准的二硫键，其内酰胺键实现了极致刚性约束，体积小且亲和力达基准十倍以上，组织穿透性更强。",
      structure: (
        <svg viewBox="0 0 200 200" className="w-full h-40 drop-shadow-md">
          <rect x="50" y="50" width="100" height="80" rx="20" fill="none" stroke="#8b5cf6" strokeWidth="4" />
          <path d="M50,90 L150,90" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="6" />
          <text x="100" y="40" textAnchor="middle" fontSize="12" fill="#8b5cf6" fontWeight="bold">内酰胺键成环 (Lactam)</text>
          <circle cx="50" cy="50" r="9" fill="#a78bfa" />
          <circle cx="150" cy="50" r="9" fill="#a78bfa" />
          <circle cx="150" cy="130" r="9" fill="#a78bfa" />
          <circle cx="50" cy="130" r="9" fill="#a78bfa" />
          <path d="M150,130 L180,160" stroke="#f59e0b" strokeWidth="4" />
          <text x="175" y="175" textAnchor="middle" fontSize="11" fill="#d97706" fontWeight="bold">Lys异丙基化尾巴</text>
        </svg>
      ),
      advantages: "采用极其稳定的内酰胺键（Lactam）成环，抗酶解能力极强；IC50达到皮摩尔级（0.079 nM），是目前活性最高的拮抗剂之一。",
      challenges: "成环工艺极其复杂，且单一靶点极高亲和力未能转化为晚期实体瘤的显著生存获益。",
      indications: "小细胞肺癌(SCLC) / 肾癌(RCC)",
      reasoning: "旨在通过高度稳固的结构长期封锁 CXCR4 轴，切断肿瘤微环境互作。",
      status: "研发中止 (Inactive)",
      hasDeepDive: true,
      deepDiveStructure: (
        <div className="space-y-4 text-slate-800 text-sm leading-relaxed">
          <p><strong>1. 成环策略的“降维打击”：</strong> 莫替福肽 (14-mer) 依赖传统的二硫键 (Cys4-Cys13) 成环。二硫键在肿瘤微环境的还原性条件下有被酶解或还原打开的风险。而 LY-2510924 (8-mer) 采用了极为牢固的<strong>内酰胺键 (Lactam bridge)</strong> 成环。这种共价键的刚性极强，几乎将分子“绝对锁死”在最适合插入 CXCR4 口袋的构象中。</p>
          <p><strong>2. 空间位阻与组织渗透性：</strong> 莫替福肽分子量巨大 (~2159 Da)，在致密实体瘤基质中穿透力较差；而 LY-2510924 分子量几乎缩小一半 (~1189 Da)，这种紧致的短肽设计理论上赋予了其优异的实体瘤深层渗透能力。</p>
          <p><strong>3. 活性的极致转化：</strong> 受益于极致的构象约束，LY-2510924 达到了惊人的 <strong>IC50 = 0.079 nM (皮摩尔级)</strong>。这意味着它几乎不产生结合构象的熵损失，与 CXCR4 的亲和力比莫替福肽强了整整一个数量级以上。</p>
        </div>
      ),
      deepDiveClinical: (
        <div className="space-y-6 text-slate-800 text-sm leading-relaxed">
          <div className="bg-red-50 p-4 rounded-xl border border-red-100">
            <h4 className="font-bold text-red-800 text-base mb-2">一、广泛期小细胞肺癌 (SCLC) - Ⅱ期 (NCT01439568)</h4>
            <ul className="list-disc pl-5 space-y-1 text-red-900">
              <li><strong>试验设计：</strong> LY2510924 联合化疗(依托泊苷+卡铂/顺铂) vs 单药化疗。</li>
              <li><strong>终止分析：</strong> 未能显著改善患者的无进展生存期(PFS)或总生存期(OS)。失败核心原因在于 SCLC 异质性极强，CXCR4 仅是转移通路的冰山一角。极端的靶点占有率反而迫使肿瘤细胞利用旁路机制（如上调 CXCR7 或整合素粘附）实现免疫逃逸。</li>
            </ul>
          </div>
          <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
            <h4 className="font-bold text-orange-800 text-base mb-2">二、转移性肾细胞癌 (RCC) - Ⅱ期 (NCT01373203)</h4>
            <ul className="list-disc pl-5 space-y-1 text-orange-900">
              <li><strong>试验设计：</strong> 联合舒尼替尼 (Sunitinib，靶向VEGF/PDGF) 一线治疗。</li>
              <li><strong>终止分析：</strong> <strong>因疗效不足提前终止。</strong> 初始假设是舒尼替尼切断血管，LY2510924 阻断缺氧诱发的新生逃逸。但实际在高度血管化的肾癌中，这种双重封锁加剧了叠加毒性（如血液学毒性），患者依从性下降，且未见生存获益放大。</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h4 className="font-bold text-blue-800 text-base mb-2">三、难治性实体瘤 - Ⅰ/Ⅱ期 (NCT01391130)</h4>
            <ul className="list-disc pl-5 space-y-1 text-blue-900">
              <li><strong>试验设计：</strong> 评估最大耐受剂量(MTD)与初步药效。</li>
              <li><strong>读出数据：</strong> 试验证实了其能引发显著的“白细胞增多”（典型的靶向阻断效应），但作为单药治疗时，客观缓解率(ORR)极低。这证明了<strong>“极高亲和力≠晚期实体瘤的单药疗效”</strong>。</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      name: "Balixafortide",
      code: "Spexis AG / POL6326",
      type: "15-mer 蛋白表位拟肽",
      administration: "静脉输注 (IV)",
      adminType: "injection",
      formula: "C89H135N27O22S2",
      mw: "~1864.1 Da",
      sequence: "Cyclo(ACSA-[dPro]-[Dab]-RYCYQK-[dPro]-PYH)",
      cyclization: "Cys2-Cys9 二硫键成环",
      ic50: "< 10 nM",
      vsMotixafortide: "相比基准的线性大环，发夹结构空间位阻更小、受体特异性更高，但体内结构抗形变能力稍逊。",
      structure: (
        <svg viewBox="0 0 200 200" className="w-full h-40 drop-shadow-md">
          <path d="M60,30 C60,30 140,30 140,100 C140,170 60,170 60,170" fill="none" stroke="#10b981" strokeWidth="5" />
          <path d="M60,30 L60,170" stroke="#10b981" strokeWidth="5" />
          <path d="M80,60 L120,60 M80,100 L120,100 M80,140 L120,140" stroke="#10b981" strokeWidth="3" strokeOpacity="0.4" />
          <text x="100" y="20" textAnchor="middle" fontSize="12" fill="#059669" fontWeight="bold">β-发夹模拟 (β-hairpin Mimetic)</text>
          <circle cx="60" cy="30" r="8" fill="#10b981" />
          <circle cx="60" cy="170" r="8" fill="#10b981" />
          <text x="100" y="185" textAnchor="middle" fontSize="10" fill="#64748b">基于天然配体 SDF-1 构象设计</text>
        </svg>
      ),
      advantages: "基于蛋白质表位模拟技术 (PEM)，通过稳定的β-发夹结构精准模拟 SDF-1，具有极高的靶向选择性。",
      challenges: "体内复杂环境中维持发夹构象的稳定性极难，临床未达 PFS 终点。",
      indications: "转移性乳腺癌",
      reasoning: "特异性阻断 CXCR4 介导的肿瘤细胞向骨髓的归巢转移。",
      status: "III期终止",
      hasDeepDive: false
    },
    {
      name: "布利沙福 (Burixafor)",
      code: "太景医药 / GPC-100",
      type: "含磷酰基小分子",
      administration: "皮下注射 / 静脉",
      adminType: "injection",
      formula: "C25H36N5O3P",
      mw: "501.5 Da",
      sequence: "非肽类小分子",
      cyclization: "无环 (小分子骨架)",
      ic50: "~1.6 nM (Ki)",
      vsMotixafortide: "摒弃基准的多肽长链，改用小分子磷酰基团充当‘锚钩’精准咬合，舍弃储库效应换取了注射后极快的起效速度。",
      structure: (
        <svg viewBox="0 0 200 200" className="w-full h-40 drop-shadow-md">
          <polygon points="100,50 140,80 140,130 100,160 60,130 60,80" fill="none" stroke="#f43f5e" strokeWidth="4" />
          <circle cx="100" cy="105" r="20" fill="#f43f5e" fillOpacity="0.15" />
          <circle cx="100" cy="50" r="12" fill="#e11d48" />
          <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#e11d48" fontWeight="bold">磷酰基靶向锚定 (P=O)</text>
          <path d="M100,105 L170,105" stroke="#f43f5e" strokeWidth="3" strokeDasharray="3" />
          <text x="160" y="125" textAnchor="middle" fontSize="11" fill="#9f1239" fontWeight="bold">极性调控基团</text>
        </svg>
      ),
      advantages: "小分子成本低；独特的磷酰基能与受体内部 Arg 形成强离子键。具备极其惊人的达峰速度。",
      challenges: "小分子缺乏大环肽的立体遮蔽效应，血药浓度下降过快可能会影响长时间单采窗口期。",
      indications: "造血干细胞动员 (AHCT)",
      reasoning: "以打破常规的‘单日极速动员’挑战传统肽类药物的临床操作流。",
      status: "II期在研",
      hasDeepDive: true,
      deepDiveStructure: (
        <div className="space-y-4 text-slate-800 text-sm leading-relaxed">
          <p><strong>1. 从“长鞭覆盖”到“锚钩精准咬合”：</strong> 莫替福肽是一条带强正电荷的长肽，其作用机制像一条“长鞭”覆盖并堵塞整个 CXCR4 口袋；而布利沙福是一个典型的非肽类小分子 (~501 Da)。它的核心设计是利用其特有的<strong>磷酰基团 (P=O)</strong> 充当高亲和力“锚钩”，直击受体内部深处的 Arg 残基，形成极强的氢键和离子键网络。</p>
          <p><strong>2. 彻底颠覆的 PK 动力学 (消除储库效应)：</strong> 莫替福肽由于高电荷和多肽属性，皮下注射后容易与皮下组织基质形成非特异性结合，产生“储库效应 (Depot effect)”。这导致释放缓慢（动员持续长但起效慢）。布利沙福完全摆脱了这一限制，皮下给药后能实现<strong>极速吸收、即刻分布、立刻阻断</strong>。</p>
        </div>
      ),
      deepDiveClinical: (
        <div className="space-y-4 text-slate-800 text-sm leading-relaxed">
          <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-100">
            <h4 className="font-bold text-emerald-800 text-lg mb-3 flex items-center gap-2">
              <Activity className="w-5 h-5"/> 2026年1月22日 Ⅱ期临床最新读出
            </h4>
            <p className="mb-3 text-emerald-900">
              在针对接受自体造血干细胞移植 (AHCT) 的多发性骨髓瘤患者中，布利沙福展示了改变行业规则的<strong>“工作流经济学 (Workflow Economics)”</strong>。
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-3 rounded-lg shadow-sm">
                <div className="text-xs font-bold text-slate-400 mb-1">布利沙福 (Burixafor) 表现</div>
                <div className="font-bold text-emerald-700">峰值时间：45-60 分钟</div>
                <div className="text-xs text-slate-600 mt-1">完美实现<strong>“当天给药、当天单采”</strong>。患者早晨8点打针，9点即可上机采集，极大降低医疗系统排班压力。</div>
              </div>
              <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                <div className="text-xs font-bold text-slate-400 mb-1">vs. 莫替福肽 (Aphexda) 表现</div>
                <div className="font-bold text-slate-700">峰值准备时间：10-14 小时</div>
                <div className="text-xs text-slate-600 mt-1">通常需要在采血前一天的深夜进行皮下注射，患者夜间护理与病床周转成本高昂。</div>
              </div>
            </div>
            <div className="mt-4 text-emerald-900 text-sm">
              <strong>战略隐忧与博弈：</strong> 布利沙福在“速度”上形成了降维打击，但评价动员剂的终极指标是<strong>单次采血总量能否达标 ($\ge 6 \times 10^6$ 个/kg)</strong>。如果其因代谢过快导致“动员高位维持时间 (AUC)”不足以覆盖 4-6 小时的单采机运行时间，则可能面临总量不足的风险。反之，若数据证明其“既快又稳”，莫替福肽的市场护城河将遭受重创。
            </div>
          </div>
        </div>
      )
    },
    {
      name: "CGT-1881",
      code: "盛世泰科",
      type: "高吸收口服小分子",
      administration: "口服 (PO)",
      adminType: "oral",
      formula: "结构未公开",
      mw: "未公开 (<500 Da推测)",
      sequence: "去肽化小分子",
      cyclization: "无环设计",
      ic50: "纳摩尔级",
      vsMotixafortide: "完全放弃了基准的高电荷多肽形态，大幅削弱绝对亲和力，换取了基准完全不具备的口服跨越胃肠屏障能力。",
      structure: (
        <svg viewBox="0 0 200 200" className="w-full h-40 drop-shadow-md">
          <circle cx="80" cy="80" r="25" fill="none" stroke="#06b6d4" strokeWidth="4" />
          <circle cx="120" cy="120" r="25" fill="none" stroke="#06b6d4" strokeWidth="4" />
          <path d="M98,98 L102,102" stroke="#06b6d4" strokeWidth="4" />
          <path d="M145,120 L180,120" stroke="#0891b2" strokeWidth="4" />
          <circle cx="180" cy="120" r="6" fill="#0891b2" />
          <text x="100" y="40" textAnchor="middle" fontSize="13" fill="#0891b2" fontWeight="bold">口服药代动力学 (PK) 深度优化</text>
          <rect x="25" y="150" width="150" height="24" rx="12" fill="#06b6d4" fillOpacity="0.15" />
          <text x="100" y="166" textAnchor="middle" fontSize="11" fill="#0e7490" fontWeight="bold">跨越胃肠道屏障 / 无需注射</text>
        </svg>
      ),
      advantages: "直击行业核心痛点——口服给药！极大地提高了患者顺应性，降低了门诊和住院的管理成本。",
      challenges: "作为小分子，如何在保持与强碱性 CXCR4 的结合力与符合口服吸收规则之间取得平衡。",
      indications: "血液肿瘤动员",
      reasoning: "旨在替代现有的皮下注射方案，使干细胞动员有望实现居家化。",
      status: "I/IIa期在研",
      hasDeepDive: false
    }
  ];

  const drug = drugs[activeTab];
  const isSummaryMode = activeTab === drugs.length;

  const renderFormula = (formula) => {
    if (!formula) return null;
    if (formula.includes('未公开')) return <span className="text-slate-400 text-sm font-sans">{formula}</span>;
    return formula.split(/(\d+)/).map((part, index) => {
      if (!isNaN(part) && part !== '') {
        return <sub key={index} className="text-[0.65em] font-bold ml-[1px]">{part}</sub>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 text-slate-800 font-sans selection:bg-blue-200">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 border-b border-slate-300 pb-5">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 flex items-center gap-4">
            <Atom className="text-blue-600 w-10 h-10" />
            CXCR4 拮抗剂核心竞品深度解析看板
          </h1>
          <p className="text-slate-500 mt-2 text-lg">从化学结构到底层药理，从机制剖析到临床终点复盘</p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-3 space-y-4">
            {drugs.map((d, index) => (
              <button
                key={index}
                onClick={() => handleMainTabChange(index)}
                className={`w-full text-left p-4 rounded-xl transition-all border-2 ${
                  activeTab === index 
                    ? 'bg-white border-blue-500 shadow-xl scale-[1.02] transform z-10 relative' 
                    : 'bg-white border-transparent shadow-sm hover:shadow-md hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-xs text-slate-400 uppercase tracking-wider">{d.code.split('/')[0]}</span>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                    d.status.includes('获批') ? 'bg-green-100 text-green-700' : 
                    d.status.includes('失败') || d.status.includes('中止') ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {d.status}
                  </span>
                </div>
                <div className={`text-lg font-bold ${activeTab === index ? 'text-blue-700' : 'text-slate-800'}`}>
                  {d.name.split(' ')[0]}
                </div>
                <div className="flex justify-between items-center mt-2">
                  <div className="text-xs text-slate-500 font-medium">{d.type}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    {d.adminType === 'oral' ? <Pill className="w-3 h-3"/> : <Syringe className="w-3 h-3"/>}
                  </div>
                </div>
              </button>
            ))}

            <button
              onClick={() => handleMainTabChange(drugs.length)}
              className={`w-full mt-8 text-left p-4 rounded-xl transition-all border-2 flex items-center gap-3 ${
                isSummaryMode 
                  ? 'bg-gradient-to-r from-blue-700 to-indigo-800 border-transparent shadow-xl scale-[1.02] transform z-10 relative text-white' 
                  : 'bg-slate-800 text-slate-200 border-transparent shadow-md hover:bg-slate-700'
              }`}
            >
              <Table className="w-5 h-5 flex-shrink-0" />
              <div>
                <div className="font-bold text-base">结构特性全景汇总</div>
                <div className={`text-[10px] mt-1 ${isSummaryMode ? 'text-blue-200' : 'text-slate-400'}`}>
                  5款药物多维度核心数据对比
                </div>
              </div>
            </button>
          </div>

          <div className="xl:col-span-9 flex flex-col h-full">
            {isSummaryMode ? (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-full flex flex-col p-6 md:p-8">
                <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                  <Table className="text-blue-600 w-8 h-8" />
                  <h2 className="text-2xl font-bold text-slate-900">结构与活性全景维度对比</h2>
                </div>
                
                <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm custom-scrollbar">
                  <table className="w-full text-left border-collapse min-w-[1200px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-sm">
                        <th className="p-4 font-bold text-slate-700 w-48">药物名称 / 进展</th>
                        <th className="p-4 font-bold text-slate-700 w-64">药物类型 & 分子量</th>
                        <th className="p-4 font-bold text-slate-700 w-72">序列特性 / 关键成环设计</th>
                        <th className="p-4 font-bold text-slate-700 w-40">IC₅₀ / 亲和力</th>
                        <th className="p-4 font-bold text-slate-700">对比莫替福肽核心差异</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {drugs.map((d, i) => (
                        <tr key={i} className="hover:bg-blue-50/40 transition-colors">
                          <td className="p-4 align-top">
                            <div className="font-bold text-slate-900">{d.name}</div>
                            <div className="text-xs text-slate-500 mt-1">{d.code}</div>
                            <div className={`text-xs mt-2 inline-block px-2 py-0.5 rounded ${d.status.includes('获批') ? 'bg-green-100 text-green-700' : d.status.includes('中止') ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{d.status}</div>
                          </td>
                          <td className="p-4 align-top">
                            <span className="inline-block px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold mb-2">{d.type}</span>
                            <div className="font-mono font-bold text-indigo-900 mt-1">{renderFormula(d.formula)}</div>
                            <div className="text-xs text-slate-500 mt-1">MW: {d.mw}</div>
                            <div className={`mt-2 flex items-center gap-1 text-xs font-bold ${d.adminType === 'oral' ? 'text-emerald-600' : 'text-purple-600'}`}>
                              {d.adminType === 'oral' ? <Pill className="w-3 h-3"/> : <Syringe className="w-3 h-3"/>}
                              {d.administration}
                            </div>
                          </td>
                          <td className="p-4 align-top">
                            <div className="text-xs font-mono bg-slate-50 p-2 rounded border border-slate-100 text-slate-600 break-words mb-2">
                              {d.sequence}
                            </div>
                            <div className="text-xs font-bold text-blue-800 flex items-start gap-1">
                              <Atom className="w-3 h-3 mt-0.5 flex-shrink-0" />
                              {d.cyclization}
                            </div>
                          </td>
                          <td className="p-4 align-top">
                            <div className="font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded inline-block border border-rose-100">
                              {d.ic50}
                            </div>
                          </td>
                          <td className="p-4 align-top text-slate-700 leading-relaxed text-xs">
                            {d.vsMotixafortide}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-full flex flex-col">
                <div className="bg-slate-50 border-b border-slate-200 px-6 pt-6 md:px-8 md:pt-8 pb-0">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">{drug.name}</h2>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-md text-sm font-semibold shadow-sm">{drug.code}</span>
                        <span className="text-blue-700 font-bold text-base px-2">{drug.type}</span>
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-sm border ${
                      drug.adminType === 'oral' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-purple-50 text-purple-700 border-purple-200'
                    }`}>
                      {drug.adminType === 'oral' ? <Pill className="w-5 h-5"/> : <Syringe className="w-5 h-5"/>}
                      {drug.administration}
                    </div>
                  </div>

                  {drug.hasDeepDive && (
                    <div className="flex gap-1 overflow-x-auto custom-scrollbar pb-px">
                      <button onClick={() => setInnerTab(0)} className={`px-5 py-3 text-sm font-bold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${innerTab === 0 ? 'bg-white text-blue-600 border-blue-600' : 'text-slate-500 border-transparent hover:bg-slate-200'}`}>
                        <BookOpen className="w-4 h-4"/> 基础视图与特性
                      </button>
                      <button onClick={() => setInnerTab(1)} className={`px-5 py-3 text-sm font-bold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${innerTab === 1 ? 'bg-white text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:bg-slate-200'}`}>
                        <Microscope className="w-4 h-4"/> 结构剖析 (vs 莫替福肽)
                      </button>
                      <button onClick={() => setInnerTab(2)} className={`px-5 py-3 text-sm font-bold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${innerTab === 2 ? 'bg-white text-emerald-600 border-emerald-600' : 'text-slate-500 border-transparent hover:bg-slate-200'}`}>
                        <Stethoscope className="w-4 h-4"/> 临床试验深度复盘
                      </button>
                    </div>
                  )}
                  {!drug.hasDeepDive && <div className="h-4"></div>}
                </div>

                <div className="p-6 md:p-8 flex-grow overflow-y-auto">
                  {innerTab === 0 && (
                    <div className="flex flex-col xl:flex-row gap-8">
                      <div className="xl:w-5/12 flex flex-col gap-5">
                        <div className="w-full bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-4 relative flex flex-col items-center justify-center gap-3">
                          <div className="w-full bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex flex-col items-center justify-center h-28 relative overflow-hidden">
                            <FlaskConical className="w-6 h-6 text-indigo-200 mb-1" />
                            <span className="text-xs font-bold text-slate-400 mb-1">分子化学式</span>
                            <div className="text-xl font-black text-indigo-900 tracking-wide font-mono">
                              {renderFormula(drug.formula)}
                            </div>
                          </div>
                          <div className="w-full">
                            {drug.structure}
                          </div>
                          
                          <div className="mt-2 w-full bg-indigo-50 border border-indigo-100 p-3 rounded-lg flex gap-2 items-start">
                            <Activity className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-indigo-900 leading-snug">
                              <strong>vs 莫替福肽：</strong>{drug.vsMotixafortide}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="xl:w-7/12 flex flex-col space-y-5">
                        <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
                          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Target className="w-4 h-4 text-blue-500" /> 布局适应症及临床动因
                          </h3>
                          <div className="font-bold text-lg text-blue-900 mb-1">{drug.indications}</div>
                          <p className="text-sm text-blue-800 leading-relaxed italic">"{drug.reasoning}"</p>
                        </div>

                        <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
                          <h3 className="text-sm font-bold text-green-700 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" /> 结构特性与药学优势
                          </h3>
                          <p className="text-slate-800 text-sm leading-relaxed">{drug.advantages}</p>
                        </div>

                        <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100">
                          <h3 className="text-sm font-bold text-amber-700 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" /> 结构局限与研发挑战
                          </h3>
                          <p className="text-slate-800 text-sm leading-relaxed">{drug.challenges}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {innerTab === 1 && drug.deepDiveStructure && (
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                      <div className="mb-6 pb-2 border-b border-indigo-100 flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 rounded-lg"><Microscope className="w-6 h-6 text-indigo-700"/></div>
                        <h3 className="text-2xl font-bold text-indigo-950">药物结构设计思路与活性影响深度剖析</h3>
                      </div>
                      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        {drug.deepDiveStructure}
                      </div>
                    </div>
                  )}

                  {innerTab === 2 && drug.deepDiveClinical && (
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                      <div className="mb-6 pb-2 border-b border-emerald-100 flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-lg"><Stethoscope className="w-6 h-6 text-emerald-700"/></div>
                        <h3 className="text-2xl font-bold text-emerald-950">临床试验进展跟踪与全景数据复盘</h3>
                      </div>
                      <div>
                        {drug.deepDiveClinical}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}