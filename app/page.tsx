'use client'
import { useState } from 'react'

export default function DaveAIComplete() {
  
  // ==================== SECTION 1: ARR & ACV ====================
  const [indiaOEMCust, setIndiaOEMCust] = useState(0)
  const [indiaOEMACV, setIndiaOEMACV] = useState(0)
  const [indiaDealerCust, setIndiaDealerCust] = useState(0)
  const [indiaDealerACV, setIndiaDealerACV] = useState(0)
  const [usaOEMCust, setUsaOEMCust] = useState(0)
  const [usaOEMACV, setUsaOEMACV] = useState(0)
  const [usaDealerCust, setUsaDealerCust] = useState(0)
  const [usaDealerACV, setUsaDealerACV] = useState(0)
  
  // ==================== SECTION 2: CAC & PAYBACK ====================
  const [indiaOEMCAC, setIndiaOEMCAC] = useState(0)
  const [indiaDealerCAC, setIndiaDealerCAC] = useState(0)
  const [usaOEMCAC, setUsaOEMCAC] = useState(0)
  const [usaDealerCAC, setUsaDealerCAC] = useState(0)
  const [indiaOEMMonthly, setIndiaOEMMonthly] = useState(0)
  const [indiaDealerMonthly, setIndiaDealerMonthly] = useState(0)
  const [usaOEMMonthly, setUsaOEMMonthly] = useState(0)
  const [usaDealerMonthly, setUsaDealerMonthly] = useState(0)
  const [oemGM, setOemGM] = useState(75)
  const [dealerGM, setDealerGM] = useState(85)
  
  // ==================== SECTION 3: LTV ====================
  const [oemLife, setOemLife] = useState(36)
  const [dealerLife, setDealerLife] = useState(18)
  
  // ==================== SECTION 4: CHURN ====================
  const [indiaOEMStart, setIndiaOEMStart] = useState(0)
  const [indiaOEMChurn, setIndiaOEMChurn] = useState(0)
  const [indiaDealerStart, setIndiaDealerStart] = useState(0)
  const [indiaDealerChurn, setIndiaDealerChurn] = useState(0)
  const [usaOEMStart, setUsaOEMStart] = useState(0)
  const [usaOEMChurn, setUsaOEMChurn] = useState(0)
  const [usaDealerStart, setUsaDealerStart] = useState(0)
  const [usaDealerChurn, setUsaDealerChurn] = useState(0)
  
  // ==================== SECTION 5: NRR ====================
  const [indiaOEMARRStart, setIndiaOEMARRStart] = useState(0)
  const [indiaOEMARREnd, setIndiaOEMARREnd] = useState(0)
  const [indiaDealerARRStart, setIndiaDealerARRStart] = useState(0)
  const [indiaDealerARREnd, setIndiaDealerARREnd] = useState(0)
  const [usaOEMARRStart, setUsaOEMARRStart] = useState(0)
  const [usaOEMARREnd, setUsaOEMARREnd] = useState(0)
  const [usaDealerARRStart, setUsaDealerARRStart] = useState(0)
  const [usaDealerARREnd, setUsaDealerARREnd] = useState(0)
  
  // ==================== SECTION 6: GROSS MARGIN ====================
  const [indiaOEMRev, setIndiaOEMRev] = useState(0)
  const [indiaDealerRev, setIndiaDealerRev] = useState(0)
  const [usaOEMRev, setUsaOEMRev] = useState(0)
  const [usaDealerRev, setUsaDealerRev] = useState(0)
  const [indiaOEMCost, setIndiaOEMCost] = useState(0)
  const [indiaDealerCost, setIndiaDealerCost] = useState(0)
  const [usaOEMCost, setUsaOEMCost] = useState(0)
  const [usaDealerCost, setUsaDealerCost] = useState(0)
  
  // ==================== SECTION 7: MAGIC NUMBER ====================
  const [newARR, setNewARR] = useState(0)
  const [smSpend, setSmSpend] = useState(0)
  
  // ==================== SECTION 8: RULE OF 40 ====================
  const [growth, setGrowth] = useState(0)
  const [margin, setMargin] = useState(0)
  
  // ==================== SECTION 9: CONCENTRATION ====================
  const [top1ARR, setTop1ARR] = useState(0)
  const [top5ARR, setTop5ARR] = useState(0)
  const [top10ARR, setTop10ARR] = useState(0)
  
  // ==================== SECTION 10: MULTI-PRODUCT ====================
  const [cust1Prod, setCust1Prod] = useState(0)
  const [cust2Prod, setCust2Prod] = useState(0)
  const [cust3Prod, setCust3Prod] = useState(0)
  const [cust4Prod, setCust4Prod] = useState(0)
  
  // ==================== SECTION 11: OEM PARTNERSHIP ====================
  const [directDealers, setDirectDealers] = useState(0)
  const [directCAC, setDirectCAC] = useState(0)
  const [oemPartnerDealers, setOemPartnerDealers] = useState(0)
  const [oemRevShare, setOemRevShare] = useState(60)
  const [oemPartnerCAC, setOemPartnerCAC] = useState(0)
  
  // ==================== SECTION 12: PRODUCT ADOPTION ====================
  const [avatarCust, setAvatarCust] = useState(0)
  const [whatsappCust, setWhatsappCust] = useState(0)
  const [viz3DCust, setViz3DCust] = useState(0)
  const [leadGenCust, setLeadGenCust] = useState(0)
  
  // ==================== SECTION 13: INDIA VS USA ====================
  // Uses existing data from sections 1-6
  
  // ==================== SECTION 14: IMPLEMENTATION ====================
  const [oemImplCost, setOemImplCost] = useState(0)
  const [oemImplFee, setOemImplFee] = useState(0)
  const [dealerImplCost, setDealerImplCost] = useState(0)
  const [dealerImplFee, setDealerImplFee] = useState(0)
  
  // ==================== SECTION 15: SALES VELOCITY ====================
  const [oemLeads, setOemLeads] = useState(0)
  const [oemClosedWon, setOemClosedWon] = useState(0)
  const [oemAvgDays, setOemAvgDays] = useState(180)
  const [dealerLeads, setDealerLeads] = useState(0)
  const [dealerClosedWon, setDealerClosedWon] = useState(0)
  const [dealerAvgDays, setDealerAvgDays] = useState(45)
  
  // ==================== CALCULATIONS ====================
  
  // Section 1: ARR
  const indiaOEMARR = indiaOEMCust * indiaOEMACV
  const indiaDealerARR = indiaDealerCust * indiaDealerACV
  const indiaTotalARR = indiaOEMARR + indiaDealerARR
  
  const usaOEMARR = usaOEMCust * usaOEMACV
  const usaDealerARR = usaDealerCust * usaDealerACV
  const usaTotalARR = usaOEMARR + usaDealerARR
  
  const globalOEMARR = indiaOEMARR + usaOEMARR
  const globalDealerARR = indiaDealerARR + usaDealerARR
  const globalTotalARR = indiaTotalARR + usaTotalARR
  
  const totalOEMCust = indiaOEMCust + usaOEMCust
  const totalDealerCust = indiaDealerCust + usaDealerCust
  
  const indiaMix = globalTotalARR > 0 ? (indiaTotalARR / globalTotalARR) * 100 : 0
  const usaMix = globalTotalARR > 0 ? (usaTotalARR / globalTotalARR) * 100 : 0
  const oemMix = globalTotalARR > 0 ? (globalOEMARR / globalTotalARR) * 100 : 0
  const dealerMix = globalTotalARR > 0 ? (globalDealerARR / globalTotalARR) * 100 : 0
  
  const avgOEMACV = totalOEMCust > 0 ? globalOEMARR / totalOEMCust : 0
  const avgDealerACV = totalDealerCust > 0 ? globalDealerARR / totalDealerCust : 0
  
  // Section 2: CAC & Payback
  const indiaOEMPB = (indiaOEMMonthly * (oemGM / 100)) > 0 ? indiaOEMCAC / (indiaOEMMonthly * (oemGM / 100)) : 0
  const indiaDealerPB = (indiaDealerMonthly * (dealerGM / 100)) > 0 ? indiaDealerCAC / (indiaDealerMonthly * (dealerGM / 100)) : 0
  const usaOEMPB = (usaOEMMonthly * (oemGM / 100)) > 0 ? usaOEMCAC / (usaOEMMonthly * (oemGM / 100)) : 0
  const usaDealerPB = (usaDealerMonthly * (dealerGM / 100)) > 0 ? usaDealerCAC / (usaDealerMonthly * (dealerGM / 100)) : 0
  
  const globalOEMCAC = totalOEMCust > 0 ? (indiaOEMCAC * indiaOEMCust + usaOEMCAC * usaOEMCust) / totalOEMCust : 0
  const globalDealerCAC = totalDealerCust > 0 ? (indiaDealerCAC * indiaDealerCust + usaDealerCAC * usaDealerCust) / totalDealerCust : 0
  
  const globalOEMMonthly = totalOEMCust > 0 ? (indiaOEMMonthly * indiaOEMCust + usaOEMMonthly * usaOEMCust) / totalOEMCust : 0
  const globalDealerMonthly = totalDealerCust > 0 ? (indiaDealerMonthly * indiaDealerCust + usaDealerMonthly * usaDealerCust) / totalDealerCust : 0
  
  const globalOEMPB = (globalOEMMonthly * (oemGM / 100)) > 0 ? globalOEMCAC / (globalOEMMonthly * (oemGM / 100)) : 0
  const globalDealerPB = (globalDealerMonthly * (dealerGM / 100)) > 0 ? globalDealerCAC / (globalDealerMonthly * (dealerGM / 100)) : 0
  
  // Section 3: LTV:CAC
  const indiaOEMLTV = indiaOEMMonthly * (oemGM / 100) * oemLife
  const indiaDealerLTV = indiaDealerMonthly * (dealerGM / 100) * dealerLife
  const usaOEMLTV = usaOEMMonthly * (oemGM / 100) * oemLife
  const usaDealerLTV = usaDealerMonthly * (dealerGM / 100) * dealerLife
  
  const globalOEMLTV = globalOEMMonthly * (oemGM / 100) * oemLife
  const globalDealerLTV = globalDealerMonthly * (dealerGM / 100) * dealerLife
  
  const indiaOEMRatio = indiaOEMCAC > 0 ? indiaOEMLTV / indiaOEMCAC : 0
  const indiaDealerRatio = indiaDealerCAC > 0 ? indiaDealerLTV / indiaDealerCAC : 0
  const usaOEMRatio = usaOEMCAC > 0 ? usaOEMLTV / usaOEMCAC : 0
  const usaDealerRatio = usaDealerCAC > 0 ? usaDealerLTV / usaDealerCAC : 0
  
  const globalOEMRatio = globalOEMCAC > 0 ? globalOEMLTV / globalOEMCAC : 0
  const globalDealerRatio = globalDealerCAC > 0 ? globalDealerLTV / globalDealerCAC : 0
  
  // Section 4: Churn
  const indiaOEMMC = indiaOEMStart > 0 ? (indiaOEMChurn / indiaOEMStart) * 100 : 0
  const indiaDealerMC = indiaDealerStart > 0 ? (indiaDealerChurn / indiaDealerStart) * 100 : 0
  const usaOEMMC = usaOEMStart > 0 ? (usaOEMChurn / usaOEMStart) * 100 : 0
  const usaDealerMC = usaDealerStart > 0 ? (usaDealerChurn / usaDealerStart) * 100 : 0
  
  const indiaOEMAC = (1 - Math.pow(1 - indiaOEMMC / 100, 12)) * 100
  const indiaDealerAC = (1 - Math.pow(1 - indiaDealerMC / 100, 12)) * 100
  const usaOEMAC = (1 - Math.pow(1 - usaOEMMC / 100, 12)) * 100
  const usaDealerAC = (1 - Math.pow(1 - usaDealerMC / 100, 12)) * 100
  
  const globalOEMMC = (indiaOEMStart + usaOEMStart) > 0 ? ((indiaOEMChurn + usaOEMChurn) / (indiaOEMStart + usaOEMStart)) * 100 : 0
  const globalDealerMC = (indiaDealerStart + usaDealerStart) > 0 ? ((indiaDealerChurn + usaDealerChurn) / (indiaDealerStart + usaDealerStart)) * 100 : 0
  const globalOEMAC = (1 - Math.pow(1 - globalOEMMC / 100, 12)) * 100
  const globalDealerAC = (1 - Math.pow(1 - globalDealerMC / 100, 12)) * 100
  
  // Section 5: NRR
  const indiaOEMNRR = indiaOEMARRStart > 0 ? (indiaOEMARREnd / indiaOEMARRStart) * 100 : 0
  const indiaDealerNRR = indiaDealerARRStart > 0 ? (indiaDealerARREnd / indiaDealerARRStart) * 100 : 0
  const usaOEMNRR = usaOEMARRStart > 0 ? (usaOEMARREnd / usaOEMARRStart) * 100 : 0
  const usaDealerNRR = usaDealerARRStart > 0 ? (usaDealerARREnd / usaDealerARRStart) * 100 : 0
  
  const globalOEMNRR = (indiaOEMARRStart + usaOEMARRStart) > 0 ? ((indiaOEMARREnd + usaOEMARREnd) / (indiaOEMARRStart + usaOEMARRStart)) * 100 : 0
  const globalDealerNRR = (indiaDealerARRStart + usaDealerARRStart) > 0 ? ((indiaDealerARREnd + usaDealerARREnd) / (indiaDealerARRStart + usaDealerARRStart)) * 100 : 0
  
  // Section 6: Gross Margin
  const indiaOEMGM = indiaOEMRev > 0 ? ((indiaOEMRev - indiaOEMCost) / indiaOEMRev) * 100 : 0
  const indiaDealerGM = indiaDealerRev > 0 ? ((indiaDealerRev - indiaDealerCost) / indiaDealerRev) * 100 : 0
  const usaOEMGM = usaOEMRev > 0 ? ((usaOEMRev - usaOEMCost) / usaOEMRev) * 100 : 0
  const usaDealerGM = usaDealerRev > 0 ? ((usaDealerRev - usaDealerCost) / usaDealerRev) * 100 : 0
  
  const globalOEMGM = (indiaOEMRev * indiaOEMCust + usaOEMRev * usaOEMCust) > 0 
    ? (((indiaOEMRev - indiaOEMCost) * indiaOEMCust + (usaOEMRev - usaOEMCost) * usaOEMCust) / (indiaOEMRev * indiaOEMCust + usaOEMRev * usaOEMCust)) * 100 
    : 0
  const globalDealerGM = (indiaDealerRev * indiaDealerCust + usaDealerRev * usaDealerCust) > 0 
    ? (((indiaDealerRev - indiaDealerCost) * indiaDealerCust + (usaDealerRev - usaDealerCost) * usaDealerCust) / (indiaDealerRev * indiaDealerCust + usaDealerRev * usaDealerCust)) * 100 
    : 0
  
  // Section 7: Magic Number
  const magicNumber = smSpend > 0 ? (newARR * 4) / smSpend : 0
  
  // Section 8: Rule of 40
  const ruleOf40 = growth + margin
  
  // Section 9: Concentration
  const concTop1 = globalTotalARR > 0 ? (top1ARR / globalTotalARR) * 100 : 0
  const concTop5 = globalTotalARR > 0 ? (top5ARR / globalTotalARR) * 100 : 0
  const concTop10 = globalTotalARR > 0 ? (top10ARR / globalTotalARR) * 100 : 0
  
  // Section 10: Multi-Product
  const totalCust = cust1Prod + cust2Prod + cust3Prod + cust4Prod
  const totalProds = cust1Prod * 1 + cust2Prod * 2 + cust3Prod * 3 + cust4Prod * 4
  const avgProdsPerCust = totalCust > 0 ? totalProds / totalCust : 0
  const multiProdRate = totalCust > 0 ? ((cust2Prod + cust3Prod + cust4Prod) / totalCust) * 100 : 0
  
  // Section 11: OEM Partnership
  const directRev = directDealers * avgDealerACV
  const oemPartnerRev = oemPartnerDealers * avgDealerACV * (oemRevShare / 100)
  const directProfit = directRev * (dealerGM / 100)
  const oemPartnerProfit = oemPartnerRev
  const directTotalCAC = directDealers * directCAC
  const oemPartnerTotalCAC = oemPartnerCAC
  const directROI = directTotalCAC > 0 ? directProfit / directTotalCAC : 0
  const oemPartnerROI = oemPartnerTotalCAC > 0 ? oemPartnerProfit / oemPartnerTotalCAC : 0
  
  // Section 12: Product Adoption
  const uniqueCust = totalCust
  const avatarPen = uniqueCust > 0 ? (avatarCust / uniqueCust) * 100 : 0
  const whatsappPen = uniqueCust > 0 ? (whatsappCust / uniqueCust) * 100 : 0
  const viz3DPen = uniqueCust > 0 ? (viz3DCust / uniqueCust) * 100 : 0
  const leadGenPen = uniqueCust > 0 ? (leadGenCust / uniqueCust) * 100 : 0
  
  // Section 14: Implementation
  const oemImplMargin = oemImplFee - oemImplCost
  const dealerImplMargin = dealerImplFee - dealerImplCost
  const oemRecoveryMonths = globalOEMMonthly > 0 ? Math.abs(oemImplMargin) / globalOEMMonthly : 0
  const dealerRecoveryMonths = globalDealerMonthly > 0 ? Math.abs(dealerImplMargin) / globalDealerMonthly : 0
  
  // Section 15: Sales Velocity
  const oemWinRate = oemLeads > 0 ? (oemClosedWon / oemLeads) * 100 : 0
  const dealerWinRate = dealerLeads > 0 ? (dealerClosedWon / dealerLeads) * 100 : 0
  const oemPipelineValue = oemLeads * avgOEMACV
  const dealerPipelineValue = dealerLeads * avgDealerACV
  const oemExpectedRev = oemPipelineValue * (oemWinRate / 100)
  const dealerExpectedRev = dealerPipelineValue * (dealerWinRate / 100)
  
  // Helper functions
  const fmt = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`
  const fmtK = (v: number) => v >= 1000000 ? `$${(v/1000000).toFixed(1)}M` : v >= 1000 ? `$${(v/1000).toFixed(0)}K` : `$${Math.round(v)}`
  const pct = (v: number) => `${v.toFixed(1)}%`
  const num = (v: number) => v.toFixed(1)
  
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="bg-navy text-white px-8 py-6 rounded-lg mb-8 shadow-lg">
          <h1 className="text-3xl font-bold mb-2">DAVE.AI METRICS DASHBOARD</h1>
          <p className="text-blue-200">Complete Edition • 15 Sections • India & USA Markets • OEM & Dealer Analytics</p>
        </div>
        
        {/* LEGEND */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-yellow-100 border-2 border-yellow-600 rounded-lg px-4 py-3 text-center">
            <span className="font-bold text-blue-900">🟡 Yellow = YOUR INPUTS</span>
          </div>
          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg px-4 py-3 text-center">
            <span className="font-bold text-blue-800">🔵 Blue = CALCULATED</span>
          </div>
          <div className="bg-purple-50 border-2 border-purple-400 rounded-lg px-4 py-3 text-center">
            <span className="font-bold text-purple-900">🟣 Purple = INSIGHTS</span>
          </div>
        </div>
        
        {/* ==================== SECTION 1: ARR & ACV ==================== */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">① ARR & ACV BREAKDOWN</div>
          
          {/* INDIA MARKET */}
          <div className="market-section">
            <h3 className="subsection-header">🇮🇳 INDIA MARKET (all values in USD $)</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">OEM Customers (#)</label>
                <input type="number" className="input-field w-full" value={indiaOEMCust || ''} 
                  onChange={e => setIndiaOEMCust(Number(e.target.value))} placeholder="e.g. 3" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">OEM Contract Value ($/year)</label>
                <input type="number" className="input-field w-full" value={indiaOEMACV || ''} 
                  onChange={e => setIndiaOEMACV(Number(e.target.value))} placeholder="e.g. 96000" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Dealer Customers (#)</label>
                <input type="number" className="input-field w-full" value={indiaDealerCust || ''} 
                  onChange={e => setIndiaDealerCust(Number(e.target.value))} placeholder="e.g. 300" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Dealer Subscription ($/year)</label>
                <input type="number" className="input-field w-full" value={indiaDealerACV || ''} 
                  onChange={e => setIndiaDealerACV(Number(e.target.value))} placeholder="e.g. 2400" />
              </div>
            </div>
          </div>
          
          {/* USA MARKET */}
          <div className="market-section">
            <h3 className="subsection-header">🇺🇸 USA MARKET (all values in USD $)</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">OEM Customers (#)</label>
                <input type="number" className="input-field w-full" value={usaOEMCust || ''} 
                  onChange={e => setUsaOEMCust(Number(e.target.value))} placeholder="e.g. 1" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">OEM Contract Value ($/year)</label>
                <input type="number" className="input-field w-full" value={usaOEMACV || ''} 
                  onChange={e => setUsaOEMACV(Number(e.target.value))} placeholder="e.g. 100000" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Dealer Customers (#)</label>
                <input type="number" className="input-field w-full" value={usaDealerCust || ''} 
                  onChange={e => setUsaDealerCust(Number(e.target.value))} placeholder="e.g. 25" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Dealer Subscription ($/year)</label>
                <input type="number" className="input-field w-full" value={usaDealerACV || ''} 
                  onChange={e => setUsaDealerACV(Number(e.target.value))} placeholder="e.g. 2500" />
              </div>
            </div>
          </div>
          
          {/* CALCULATIONS */}
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="font-bold text-lg mb-3">BY MARKET & SEGMENT:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">India OEM<br/>{fmtK(indiaOEMARR)}</div>
              <div className="calc-result">India Dealer<br/>{fmtK(indiaDealerARR)}</div>
              <div className="calc-result">USA OEM<br/>{fmtK(usaOEMARR)}</div>
              <div className="calc-result">USA Dealer<br/>{fmtK(usaDealerARR)}</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">BY MARKET:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">India Total<br/>{fmtK(indiaTotalARR)} ({pct(indiaMix)})</div>
              <div className="calc-result">USA Total<br/>{fmtK(usaTotalARR)} ({pct(usaMix)})</div>
              <div className="calc-result bg-green-50 border-green-500">GLOBAL TOTAL<br/><span className="text-2xl">{fmtK(globalTotalARR)}</span></div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">BY SEGMENT (OEM vs DEALER):</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Total OEM ARR<br/>{fmtK(globalOEMARR)} ({pct(oemMix)})</div>
              <div className="calc-result">Total Dealer ARR<br/>{fmtK(globalDealerARR)} ({pct(dealerMix)})</div>
              <div className={`signal-badge ${oemMix >= 60 ? 'bg-yellow-100 border-yellow-500 text-yellow-800' : 'bg-green-100 border-green-500 text-green-800'}`}>
                {oemMix >= 70 ? '⚠️ OEM-heavy (concentration risk)' : oemMix >= 50 ? 'Balanced' : 'Dealer-focused'}
              </div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">OEM-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Total OEM Customers<br/>{totalOEMCust}</div>
              <div className="calc-result">Avg OEM ACV<br/>{fmtK(avgOEMACV)}</div>
              <div className="calc-result">Total OEM ARR<br/>{fmtK(globalOEMARR)}</div>
              <div className="text-sm text-gray-700">India: {indiaOEMCust} ({pct(indiaOEMCust/totalOEMCust || 0)})<br/>USA: {usaOEMCust} ({pct(usaOEMCust/totalOEMCust || 0)})</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">DEALER-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Total Dealer Customers<br/>{totalDealerCust}</div>
              <div className="calc-result">Avg Dealer ACV<br/>{fmtK(avgDealerACV)}</div>
              <div className="calc-result">Total Dealer ARR<br/>{fmtK(globalDealerARR)}</div>
              <div className="text-sm text-gray-700">India: {indiaDealerCust} ({pct(indiaDealerCust/totalDealerCust || 0)})<br/>USA: {usaDealerCust} ({pct(usaDealerCust/totalDealerCust || 0)})</div>
            </div>
            
            <div className="question-box mt-6">
              💬 <strong>KEY INSIGHTS:</strong> Global ARR is {fmtK(globalTotalARR)} split {pct(indiaMix)} India and {pct(usaMix)} USA. OEM customers ({pct(oemMix)} of ARR) average {fmtK(avgOEMACV)}/year vs dealers at {fmtK(avgDealerACV)}/year - that's {num(avgOEMACV/avgDealerACV || 0)}x higher. {oemMix > 60 ? 'High OEM concentration risk - if top OEM churns you lose significant ARR. Diversify by adding more OEMs or growing dealer-direct.' : 'Dealer-focused revenue is more diversified but watch dealer churn rates carefully.'}
            </div>
          </div>
        </div>
        
        {/* ==================== SECTION 2: CAC & PAYBACK ==================== */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">② CAC & PAYBACK — Acquisition Cost Recovery</div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇮🇳 INDIA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM CAC ($)</label>
                <input type="number" className="input-field w-full" value={indiaOEMCAC || ''} onChange={e => setIndiaOEMCAC(Number(e.target.value))} placeholder="e.g. 25000" /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Monthly Sub ($)</label>
                <input type="number" className="input-field w-full" value={indiaOEMMonthly || ''} onChange={e => setIndiaOEMMonthly(Number(e.target.value))} placeholder="e.g. 8000" /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer CAC ($)</label>
                <input type="number" className="input-field w-full" value={indiaDealerCAC || ''} onChange={e => setIndiaDealerCAC(Number(e.target.value))} placeholder="e.g. 720" /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Monthly Sub ($)</label>
                <input type="number" className="input-field w-full" value={indiaDealerMonthly || ''} onChange={e => setIndiaDealerMonthly(Number(e.target.value))} placeholder="e.g. 200" /></div>
            </div>
          </div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇺🇸 USA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM CAC ($)</label>
                <input type="number" className="input-field w-full" value={usaOEMCAC || ''} onChange={e => setUsaOEMCAC(Number(e.target.value))} placeholder="e.g. 30000" /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Monthly Sub ($)</label>
                <input type="number" className="input-field w-full" value={usaOEMMonthly || ''} onChange={e => setUsaOEMMonthly(Number(e.target.value))} placeholder="e.g. 8333" /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer CAC ($)</label>
                <input type="number" className="input-field w-full" value={usaDealerCAC || ''} onChange={e => setUsaDealerCAC(Number(e.target.value))} placeholder="e.g. 600" /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Monthly Sub ($)</label>
                <input type="number" className="input-field w-full" value={usaDealerMonthly || ''} onChange={e => setUsaDealerMonthly(Number(e.target.value))} placeholder="e.g. 208" /></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div><label className="block text-sm font-semibold mb-2">OEM Gross Margin %</label>
              <input type="number" className="input-field w-full" value={oemGM || ''} onChange={e => setOemGM(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Gross Margin %</label>
              <input type="number" className="input-field w-full" value={dealerGM || ''} onChange={e => setDealerGM(Number(e.target.value))} /></div>
          </div>
          
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="font-bold text-lg mb-3">BY MARKET & SEGMENT (Payback Months):</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">India OEM<br/>{num(indiaOEMPB)} mo</div>
              <div className="calc-result">India Dealer<br/>{num(indiaDealerPB)} mo</div>
              <div className="calc-result">USA OEM<br/>{num(usaOEMPB)} mo</div>
              <div className="calc-result">USA Dealer<br/>{num(usaDealerPB)} mo</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">OEM-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Global OEM CAC<br/>{fmt(globalOEMCAC)}</div>
              <div className="calc-result">Global OEM Payback<br/>{num(globalOEMPB)} months</div>
              <div className={`signal-badge ${globalOEMPB <= 18 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalOEMPB <= 18 ? '✅ Healthy' : '🔴 Too long'}
              </div>
              <div className="text-sm">India: {num(indiaOEMPB)}mo<br/>USA: {num(usaOEMPB)}mo</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">DEALER-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Global Dealer CAC<br/>{fmt(globalDealerCAC)}</div>
              <div className="calc-result">Global Dealer Payback<br/>{num(globalDealerPB)} months</div>
              <div className={`signal-badge ${globalDealerPB <= 6 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalDealerPB <= 6 ? '✅ Healthy' : '🔴 Too long'}
              </div>
              <div className="text-sm">India: {num(indiaDealerPB)}mo<br/>USA: {num(usaDealerPB)}mo</div>
            </div>
            
            <div className="question-box mt-6">
              💬 <strong>KEY INSIGHTS:</strong> OEM payback is {num(globalOEMPB)} months vs dealer at {num(globalDealerPB)} months. {globalOEMPB > 18 ? 'OEM payback is too long - reduce sales cycle or increase pricing.' : 'OEM payback is healthy.'} {usaOEMPB < indiaOEMPB && usaOEMPB > 0 ? `USA OEM (${num(usaOEMPB)}mo) recovers faster than India (${num(indiaOEMPB)}mo) - prioritize USA.` : ''}
            </div>
          </div>
        </div>
        
        {/* ==================== SECTION 3: LTV:CAC ==================== */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">③ LTV:CAC RATIO — Unit Economics</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div><label className="block text-sm font-semibold mb-2">OEM Customer Lifetime (months)</label>
              <input type="number" className="input-field w-full" value={oemLife || ''} onChange={e => setOemLife(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Customer Lifetime (months)</label>
              <input type="number" className="input-field w-full" value={dealerLife || ''} onChange={e => setDealerLife(Number(e.target.value))} /></div>
          </div>
          
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="font-bold text-lg mb-3">BY MARKET & SEGMENT:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">India OEM<br/>{num(indiaOEMRatio)}x</div>
              <div className="calc-result">India Dealer<br/>{num(indiaDealerRatio)}x</div>
              <div className="calc-result">USA OEM<br/>{num(usaOEMRatio)}x</div>
              <div className="calc-result">USA Dealer<br/>{num(usaDealerRatio)}x</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">OEM-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Global OEM LTV<br/>{fmtK(globalOEMLTV)}</div>
              <div className="calc-result">Global OEM LTV:CAC<br/>{num(globalOEMRatio)}x</div>
              <div className={`signal-badge ${globalOEMRatio >= 7 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalOEMRatio >= 7 ? '✅ Excellent' : globalOEMRatio >= 4 ? '🟡 Good' : '🔴 Weak'}
              </div>
              <div className="text-sm">Target: {'>'}7x for OEM</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">DEALER-ONLY ANALYSIS:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Global Dealer LTV<br/>{fmtK(globalDealerLTV)}</div>
              <div className="calc-result">Global Dealer LTV:CAC<br/>{num(globalDealerRatio)}x</div>
              <div className={`signal-badge ${globalDealerRatio >= 4 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalDealerRatio >= 4 ? '✅ Excellent' : globalDealerRatio >= 2.5 ? '🟡 Good' : '🔴 Weak'}
              </div>
              <div className="text-sm">Target: {'>'}4x for Dealer</div>
            </div>
            
            <div className="question-box mt-6">
              💬 <strong>KEY INSIGHTS:</strong> {globalDealerRatio < 2.5 ? `CRITICAL: Dealer LTV:CAC (${num(globalDealerRatio)}x) is too low - dealers barely profitable. Fix before scaling.` : `Unit economics are ${globalOEMRatio >= 7 && globalDealerRatio >= 4 ? 'excellent' : 'acceptable'} across both segments.`}
            </div>
          </div>
        </div>
        
        {/* ==================== SECTION 4: CHURN ==================== */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">④ CHURN & RETENTION — Customer Loss Rate</div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇮🇳 INDIA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM Start Month</label>
                <input type="number" className="input-field w-full" value={indiaOEMStart || ''} onChange={e => setIndiaOEMStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Churned</label>
                <input type="number" className="input-field w-full" value={indiaOEMChurn || ''} onChange={e => setIndiaOEMChurn(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Start Month</label>
                <input type="number" className="input-field w-full" value={indiaDealerStart || ''} onChange={e => setIndiaDealerStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Churned</label>
                <input type="number" className="input-field w-full" value={indiaDealerChurn || ''} onChange={e => setIndiaDealerChurn(Number(e.target.value))} /></div>
            </div>
          </div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇺🇸 USA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM Start Month</label>
                <input type="number" className="input-field w-full" value={usaOEMStart || ''} onChange={e => setUsaOEMStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Churned</label>
                <input type="number" className="input-field w-full" value={usaOEMChurn || ''} onChange={e => setUsaOEMChurn(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Start Month</label>
                <input type="number" className="input-field w-full" value={usaDealerStart || ''} onChange={e => setUsaDealerStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Churned</label>
                <input type="number" className="input-field w-full" value={usaDealerChurn || ''} onChange={e => setUsaDealerChurn(Number(e.target.value))} /></div>
            </div>
          </div>
          
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="font-bold text-lg mb-3">ANNUAL CHURN %:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">India OEM<br/>{pct(indiaOEMAC)}</div>
              <div className="calc-result">India Dealer<br/>{pct(indiaDealerAC)}</div>
              <div className="calc-result">USA OEM<br/>{pct(usaOEMAC)}</div>
              <div className="calc-result">USA Dealer<br/>{pct(usaDealerAC)}</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">OEM-ONLY CHURN:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Monthly: {pct(globalOEMMC)}</div>
              <div className="calc-result">Annual: {pct(globalOEMAC)}</div>
              <div className={`signal-badge ${globalOEMAC <= 5 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalOEMAC <= 5 ? '✅ Excellent' : '🔴 High'}
              </div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">DEALER-ONLY CHURN:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Monthly: {pct(globalDealerMC)}</div>
              <div className="calc-result">Annual: {pct(globalDealerAC)}</div>
              <div className={`signal-badge ${globalDealerAC <= 20 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalDealerAC <= 20 ? '✅ Good' : '🔴 Too high'}
              </div>
            </div>
            
            <div className="question-box mt-6">
              💬 <strong>KEY INSIGHTS:</strong> At {pct(globalDealerAC)} annual dealer churn, your base turns over in {num(100/globalDealerAC || 0)} years. OEM churn ({pct(globalOEMAC)}) is {globalOEMAC <= 5 ? 'healthy' : 'concerning'}.
            </div>
          </div>
        </div>
        
        {/* ==================== SECTION 5: NRR ==================== */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑤ NET REVENUE RETENTION (NRR)</div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇮🇳 INDIA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM ARR Start Year</label>
                <input type="number" className="input-field w-full" value={indiaOEMARRStart || ''} onChange={e => setIndiaOEMARRStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM ARR End Year</label>
                <input type="number" className="input-field w-full" value={indiaOEMARREnd || ''} onChange={e => setIndiaOEMARREnd(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer ARR Start</label>
                <input type="number" className="input-field w-full" value={indiaDealerARRStart || ''} onChange={e => setIndiaDealerARRStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer ARR End</label>
                <input type="number" className="input-field w-full" value={indiaDealerARREnd || ''} onChange={e => setIndiaDealerARREnd(Number(e.target.value))} /></div>
            </div>
          </div>
          
          <div className="market-section">
            <h3 className="subsection-header">🇺🇸 USA MARKET</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM ARR Start Year</label>
                <input type="number" className="input-field w-full" value={usaOEMARRStart || ''} onChange={e => setUsaOEMARRStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM ARR End Year</label>
                <input type="number" className="input-field w-full" value={usaOEMARREnd || ''} onChange={e => setUsaOEMARREnd(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer ARR Start</label>
                <input type="number" className="input-field w-full" value={usaDealerARRStart || ''} onChange={e => setUsaDealerARRStart(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer ARR End</label>
                <input type="number" className="input-field w-full" value={usaDealerARREnd || ''} onChange={e => setUsaDealerARREnd(Number(e.target.value))} /></div>
            </div>
          </div>
          
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="font-bold text-lg mb-3">NRR % BY MARKET & SEGMENT:</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">India OEM<br/>{pct(indiaOEMNRR)}</div>
              <div className="calc-result">India Dealer<br/>{pct(indiaDealerNRR)}</div>
              <div className="calc-result">USA OEM<br/>{pct(usaOEMNRR)}</div>
              <div className="calc-result">USA Dealer<br/>{pct(usaDealerNRR)}</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">OEM-ONLY NRR:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Global OEM NRR<br/>{pct(globalOEMNRR)}</div>
              <div className={`signal-badge ${globalOEMNRR >= 120 ? 'bg-green-100 border-green-500 text-green-800' : globalOEMNRR >= 100 ? 'bg-yellow-100 border-yellow-500 text-yellow-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalOEMNRR >= 120 ? '✅ Exceptional' : globalOEMNRR >= 100 ? '🟡 Healthy' : '🔴 Contracting'}
              </div>
              <div className="text-sm">Target: {'>'}100%</div>
            </div>
            
            <div className="font-bold text-lg mt-6 mb-3">DEALER-ONLY NRR:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Global Dealer NRR<br/>{pct(globalDealerNRR)}</div>
              <div className={`signal-badge ${globalDealerNRR >= 110 ? 'bg-green-100 border-green-500 text-green-800' : globalDealerNRR >= 95 ? 'bg-yellow-100 border-yellow-500 text-yellow-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {globalDealerNRR >= 110 ? '✅ Great' : globalDealerNRR >= 95 ? '🟡 OK' : '🔴 Shrinking'}
              </div>
              <div className="text-sm">Target: {'>'}95%</div>
            </div>
            
            <div className="question-box mt-6">
              💬 <strong>KEY INSIGHTS:</strong> {globalOEMNRR < 100 ? 'OEM NRR below 100% means existing customers spending less - warning sign.' : globalOEMNRR >= 120 ? 'Exceptional OEM expansion - customers buying more products or adding users.' : 'Healthy retention.'}
            </div>
          </div>
        </div>
        
        {/* ==================== SECTION 6-15 (Compact Format) ==================== */}
        
        {/* SECTION 6: GROSS MARGIN */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑥ GROSS MARGIN — Profitability by Segment</div>
          <div className="market-section">
            <h3 className="subsection-header">🇮🇳 INDIA</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM Rev/Mo ($)</label>
                <input type="number" className="input-field w-full" value={indiaOEMRev || ''} onChange={e => setIndiaOEMRev(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Cost/Mo ($)</label>
                <input type="number" className="input-field w-full" value={indiaOEMCost || ''} onChange={e => setIndiaOEMCost(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Rev/Mo ($)</label>
                <input type="number" className="input-field w-full" value={indiaDealerRev || ''} onChange={e => setIndiaDealerRev(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Cost/Mo ($)</label>
                <input type="number" className="input-field w-full" value={indiaDealerCost || ''} onChange={e => setIndiaDealerCost(Number(e.target.value))} /></div>
            </div>
          </div>
          <div className="market-section">
            <h3 className="subsection-header">🇺🇸 USA</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div><label className="block text-sm font-semibold mb-2">OEM Rev/Mo ($)</label>
                <input type="number" className="input-field w-full" value={usaOEMRev || ''} onChange={e => setUsaOEMRev(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">OEM Cost/Mo ($)</label>
                <input type="number" className="input-field w-full" value={usaOEMCost || ''} onChange={e => setUsaOEMCost(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Rev/Mo ($)</label>
                <input type="number" className="input-field w-full" value={usaDealerRev || ''} onChange={e => setUsaDealerRev(Number(e.target.value))} /></div>
              <div><label className="block text-sm font-semibold mb-2">Dealer Cost/Mo ($)</label>
                <input type="number" className="input-field w-full" value={usaDealerCost || ''} onChange={e => setUsaDealerCost(Number(e.target.value))} /></div>
            </div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><div className="font-bold mb-2">OEM GROSS MARGIN:</div>
                <div className="calc-result">Global: {pct(globalOEMGM)}</div></div>
              <div><div className="font-bold mb-2">DEALER GROSS MARGIN:</div>
                <div className="calc-result">Global: {pct(globalDealerGM)}</div></div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> SaaS benchmark is 70-85% GM. Your OEM: {pct(globalOEMGM)}, Dealer: {pct(globalDealerGM)}.
            </div>
          </div>
        </div>
        
        {/* SECTION 7: MAGIC NUMBER */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑦ SALES EFFICIENCY (MAGIC NUMBER)</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-semibold mb-2">New ARR Added This Quarter ($)</label>
              <input type="number" className="input-field w-full" value={newARR || ''} onChange={e => setNewARR(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">S&M Spend Last Quarter ($)</label>
              <input type="number" className="input-field w-full" value={smSpend || ''} onChange={e => setSmSpend(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Magic Number<br/><span className="text-2xl">{num(magicNumber)}</span></div>
              <div className={`signal-badge ${magicNumber >= 1 ? 'bg-green-100 border-green-500 text-green-800' : magicNumber >= 0.75 ? 'bg-yellow-100 border-yellow-500 text-yellow-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {magicNumber >= 1 ? '✅ Efficient' : magicNumber >= 0.75 ? '🟡 Good' : '🔴 Inefficient'}
              </div>
              <div className="text-sm">Target: {'>'} 1.0 (invest more)<br/>0.75-1.0 (good)<br/>{'<'} 0.5 (fix before scaling)</div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> You spent {fmt(smSpend)} to generate {fmt(newARR)} ARR. Magic number {num(magicNumber)}. {magicNumber < 0.75 ? 'Fix sales efficiency before scaling.' : 'Healthy S&M efficiency.'}
            </div>
          </div>
        </div>
        
        {/* SECTION 8: RULE OF 40 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑧ RULE OF 40 — SaaS Health</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-semibold mb-2">YoY Revenue Growth %</label>
              <input type="number" className="input-field w-full" value={growth || ''} onChange={e => setGrowth(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">EBITDA Margin % (negative if burning)</label>
              <input type="number" className="input-field w-full" value={margin || ''} onChange={e => setMargin(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Rule of 40 Score<br/><span className="text-2xl">{num(ruleOf40)}</span></div>
              <div className={`signal-badge ${ruleOf40 >= 50 ? 'bg-green-100 border-green-500 text-green-800' : ruleOf40 >= 40 ? 'bg-yellow-100 border-yellow-500 text-yellow-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {ruleOf40 >= 50 ? '✅ Excellent' : ruleOf40 >= 40 ? '🟡 Healthy' : '🔴 Danger zone'}
              </div>
              <div className="text-sm">{pct(growth)} growth + {pct(margin)} margin = {num(ruleOf40)}</div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> {ruleOf40 < 30 ? 'Not growing fast enough to justify losses. Cut burn or accelerate growth.' : ruleOf40 >= 50 ? 'Excellent balance - ready for scale.' : 'Healthy SaaS metrics.'}
            </div>
          </div>
        </div>
        
        {/* SECTION 9: CONCENTRATION */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑨ CUSTOMER CONCENTRATION RISK</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div><label className="block text-sm font-semibold mb-2">Top 1 Customer ARR ($)</label>
              <input type="number" className="input-field w-full" value={top1ARR || ''} onChange={e => setTop1ARR(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Top 5 Customers ARR ($)</label>
              <input type="number" className="input-field w-full" value={top5ARR || ''} onChange={e => setTop5ARR(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Top 10 Customers ARR ($)</label>
              <input type="number" className="input-field w-full" value={top10ARR || ''} onChange={e => setTop10ARR(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Top 1: {pct(concTop1)}</div>
              <div className="calc-result">Top 5: {pct(concTop5)}</div>
              <div className="calc-result">Top 10: {pct(concTop10)}</div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> {concTop1 > 20 ? `CRITICAL: Top customer is ${pct(concTop1)} of ARR - massive concentration risk.` : 'Healthy diversification.'}
            </div>
          </div>
        </div>
        
        {/* SECTION 10: MULTI-PRODUCT */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑩ MULTI-PRODUCT ATTACH RATE</div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div><label className="block text-sm font-semibold mb-2">1 Product Only</label>
              <input type="number" className="input-field w-full" value={cust1Prod || ''} onChange={e => setCust1Prod(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">2 Products</label>
              <input type="number" className="input-field w-full" value={cust2Prod || ''} onChange={e => setCust2Prod(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">3 Products</label>
              <input type="number" className="input-field w-full" value={cust3Prod || ''} onChange={e => setCust3Prod(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">All 4 Products</label>
              <input type="number" className="input-field w-full" value={cust4Prod || ''} onChange={e => setCust4Prod(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="calc-result">Avg Products/Customer<br/>{num(avgProdsPerCust)}</div>
              <div className="calc-result">Multi-Product Rate<br/>{pct(multiProdRate)}</div>
              <div className={`signal-badge ${multiProdRate >= 40 ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'}`}>
                {multiProdRate >= 40 ? '✅ Strong cross-sell' : '🔴 Single-product risk'}
              </div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> Only {pct(multiProdRate)} use multiple products. Build product bundles to increase retention.
            </div>
          </div>
        </div>
        
        {/* SECTION 11: OEM PARTNERSHIP */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑪ OEM PARTNERSHIP ECONOMICS</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div><label className="block text-sm font-semibold mb-2">Direct Dealers (#)</label>
              <input type="number" className="input-field w-full" value={directDealers || ''} onChange={e => setDirectDealers(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Direct CAC ($)</label>
              <input type="number" className="input-field w-full" value={directCAC || ''} onChange={e => setDirectCAC(Number(e.target.value))} /></div>
            <div></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div><label className="block text-sm font-semibold mb-2">OEM Partner Dealers (#)</label>
              <input type="number" className="input-field w-full" value={oemPartnerDealers || ''} onChange={e => setOemPartnerDealers(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">OEM Partner CAC ($)</label>
              <input type="number" className="input-field w-full" value={oemPartnerCAC || ''} onChange={e => setOemPartnerCAC(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">OEM Revenue Share %</label>
              <input type="number" className="input-field w-full" value={oemRevShare || ''} onChange={e => setOemRevShare(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><div className="font-bold mb-2">DIRECT MODEL:</div>
                <div className="calc-result">Rev: {fmtK(directRev)}</div>
                <div className="calc-result">CAC: {fmtK(directTotalCAC)}</div>
                <div className="calc-result">ROI: {num(directROI)}x</div></div>
              <div><div className="font-bold mb-2">OEM PARTNERSHIP:</div>
                <div className="calc-result">Rev: {fmtK(oemPartnerRev)}</div>
                <div className="calc-result">CAC: {fmtK(oemPartnerTotalCAC)}</div>
                <div className="calc-result">ROI: {num(oemPartnerROI)}x</div></div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> OEM brings {oemPartnerDealers} dealers vs direct {directDealers}. OEM takes {pct(100-oemRevShare)} revenue but lower CAC.
            </div>
          </div>
        </div>
        
        {/* SECTION 12: PRODUCT ADOPTION */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑫ PRODUCT ADOPTION MATRIX</div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div><label className="block text-sm font-semibold mb-2">Virtual Avatar Customers</label>
              <input type="number" className="input-field w-full" value={avatarCust || ''} onChange={e => setAvatarCust(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">WhatsApp Bot Customers</label>
              <input type="number" className="input-field w-full" value={whatsappCust || ''} onChange={e => setWhatsappCust(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">3D Visualization Customers</label>
              <input type="number" className="input-field w-full" value={viz3DCust || ''} onChange={e => setViz3DCust(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Lead Gen AI Customers</label>
              <input type="number" className="input-field w-full" value={leadGenCust || ''} onChange={e => setLeadGenCust(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="calc-result">Avatar<br/>{pct(avatarPen)}</div>
              <div className="calc-result">WhatsApp<br/>{pct(whatsappPen)}</div>
              <div className="calc-result">3D Viz<br/>{pct(viz3DPen)}</div>
              <div className="calc-result">Lead Gen<br/>{pct(leadGenPen)}</div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> WhatsApp Bot has {pct(whatsappPen)} penetration. Virtual Avatar ({pct(avatarPen)}) is your differentiator.
            </div>
          </div>
        </div>
        
        {/* SECTION 13: INDIA VS USA */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑬ INDIA vs USA COMPARISON</div>
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="font-bold">Metric</div>
              <div className="font-bold">🇮🇳 India</div>
              <div className="font-bold">🇺🇸 USA</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>Total ARR</div>
              <div className="calc-result">{fmtK(indiaTotalARR)}</div>
              <div className="calc-result">{fmtK(usaTotalARR)}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>OEM Customers</div>
              <div className="calc-result">{indiaOEMCust}</div>
              <div className="calc-result">{usaOEMCust}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>Dealer Customers</div>
              <div className="calc-result">{indiaDealerCust}</div>
              <div className="calc-result">{usaDealerCust}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>OEM LTV:CAC</div>
              <div className="calc-result">{num(indiaOEMRatio)}x</div>
              <div className="calc-result">{num(usaOEMRatio)}x</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>Dealer LTV:CAC</div>
              <div className="calc-result">{num(indiaDealerRatio)}x</div>
              <div className="calc-result">{num(usaDealerRatio)}x</div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> USA is {pct(usaMix)} of ARR. {usaDealerRatio > indiaDealerRatio ? 'USA dealer economics are better - prioritize USA expansion.' : 'India has stronger unit economics.'}
            </div>
          </div>
        </div>
        
        {/* SECTION 14: IMPLEMENTATION */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑭ IMPLEMENTATION & ONBOARDING COSTS</div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div><label className="block text-sm font-semibold mb-2">OEM Impl Cost ($)</label>
              <input type="number" className="input-field w-full" value={oemImplCost || ''} onChange={e => setOemImplCost(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">OEM Impl Fee Charged ($)</label>
              <input type="number" className="input-field w-full" value={oemImplFee || ''} onChange={e => setOemImplFee(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Impl Cost ($)</label>
              <input type="number" className="input-field w-full" value={dealerImplCost || ''} onChange={e => setDealerImplCost(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Impl Fee ($)</label>
              <input type="number" className="input-field w-full" value={dealerImplFee || ''} onChange={e => setDealerImplFee(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><div className="font-bold mb-2">OEM:</div>
                <div className="calc-result">Margin: {fmt(oemImplMargin)}</div>
                <div className="calc-result">Recovery: {num(oemRecoveryMonths)} months</div></div>
              <div><div className="font-bold mb-2">DEALER:</div>
                <div className="calc-result">Margin: {fmt(dealerImplMargin)}</div>
                <div className="calc-result">Recovery: {num(dealerRecoveryMonths)} months</div></div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> {oemImplMargin < 0 ? `Losing ${fmt(Math.abs(oemImplMargin))} per OEM implementation. Takes ${num(oemRecoveryMonths)} months to recover.` : 'Implementation profitable.'}
            </div>
          </div>
        </div>
        
        {/* SECTION 15: SALES VELOCITY */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="section-header">⑮ SALES VELOCITY & PIPELINE</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div><label className="block text-sm font-semibold mb-2">OEM Leads in Pipeline</label>
              <input type="number" className="input-field w-full" value={oemLeads || ''} onChange={e => setOemLeads(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">OEM Closed Won</label>
              <input type="number" className="input-field w-full" value={oemClosedWon || ''} onChange={e => setOemClosedWon(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">OEM Avg Days to Close</label>
              <input type="number" className="input-field w-full" value={oemAvgDays || ''} onChange={e => setOemAvgDays(Number(e.target.value))} /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div><label className="block text-sm font-semibold mb-2">Dealer Leads</label>
              <input type="number" className="input-field w-full" value={dealerLeads || ''} onChange={e => setDealerLeads(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Closed Won</label>
              <input type="number" className="input-field w-full" value={dealerClosedWon || ''} onChange={e => setDealerClosedWon(Number(e.target.value))} /></div>
            <div><label className="block text-sm font-semibold mb-2">Dealer Avg Days</label>
              <input type="number" className="input-field w-full" value={dealerAvgDays || ''} onChange={e => setDealerAvgDays(Number(e.target.value))} /></div>
          </div>
          <div className="mt-6 space-y-4 border-t-2 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><div className="font-bold mb-2">OEM PIPELINE:</div>
                <div className="calc-result">Pipeline Value: {fmtK(oemPipelineValue)}</div>
                <div className="calc-result">Win Rate: {pct(oemWinRate)}</div>
                <div className="calc-result">Expected Rev: {fmtK(oemExpectedRev)}</div>
                <div className="calc-result">Avg Cycle: {oemAvgDays} days</div></div>
              <div><div className="font-bold mb-2">DEALER PIPELINE:</div>
                <div className="calc-result">Pipeline Value: {fmtK(dealerPipelineValue)}</div>
                <div className="calc-result">Win Rate: {pct(dealerWinRate)}</div>
                <div className="calc-result">Expected Rev: {fmtK(dealerExpectedRev)}</div>
                <div className="calc-result">Avg Cycle: {dealerAvgDays} days</div></div>
            </div>
            <div className="question-box mt-4">
              💬 <strong>KEY INSIGHTS:</strong> OEM pipeline: {fmtK(oemExpectedRev)} expected ({num(oemAvgDays)} day cycle). Dealer: {fmtK(dealerExpectedRev)} expected ({num(dealerAvgDays)} day cycle - {num(oemAvgDays/dealerAvgDays || 0)}x faster).
            </div>
          </div>
        </div>
        
        {/* FOOTER */}
        <div className="text-center text-gray-500 text-sm mt-12 pb-8">
          <p className="mb-2 font-bold">✅ All 15 Sections Complete</p>
          <p className="text-xs">Dave.AI Metrics Dashboard • India & USA Markets • OEM & Dealer Analytics</p>
          <p className="text-xs mt-2">Deploy this to Vercel and start tracking your metrics!</p>
        </div>
        
      </div>
    </div>
  )
}
