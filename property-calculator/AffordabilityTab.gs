function createAffordabilityTab() {
  const ss  = SpreadsheetApp.getActiveSpreadsheet();
  const src = ss.getSheets()[0];          // Tab 1 (whatever it's named)
  const sn  = src.getName();              // Use real sheet name in formulas

  // Remove old version if exists
  const old = ss.getSheetByName('Affordability');
  if (old) ss.deleteSheet(old);
  const s = ss.insertSheet('Affordability', 1);

  // ── Column widths & freeze ──────────────────
  s.setColumnWidth(1, 270);
  s.setColumnWidth(2, 160);
  s.setFrozenRows(2);

  // ── Color palette ───────────────────────────
  const C = { navy:'#0d1b2a', blue:'#1b4f72', teal:'#0e6655', amber:'#b7770d',
              red:'#922b21', green:'#1e8449', light:'#eaf2ff', mid:'#d5e8f5',
              white:'#ffffff', gray:'#f4f6f7', dgray:'#aab7b8' };

  function cell(r,c){ return s.getRange(r,c); }
  function rng(r,c,nr,nc){ return s.getRange(r,c,nr||1,nc||2); }

  function hdr(r, text, bg, fg) {
    rng(r,1,1,2).merge().setValue(text)
      .setBackground(bg).setFontColor(fg||C.white)
      .setFontWeight('bold').setFontSize(11)
      .setVerticalAlignment('middle').setHorizontalAlignment('left')
      .setPadding ? null : null;
    s.setRowHeight(r, 32);
  }

  function row(r, label, formula, fmt, bold, bg) {
    const lc = cell(r,1), vc = cell(r,2);
    lc.setValue(label).setBackground(bg||C.gray).setFontColor('#333333');
    if (bold) lc.setFontWeight('bold');
    if (formula) {
      vc.setFormula(formula).setBackground(bg||C.white);
      if (fmt) vc.setNumberFormat(fmt);
      if (bold) vc.setFontWeight('bold');
    }
    s.setRowHeight(r, 24);
  }

  function blank(r){ rng(r,1,1,2).setBackground(C.white); s.setRowHeight(r,10); }

  const $ = '"$"#,##0';
  const pct = '0.000%';

  // ══ TITLE ══════════════════════════════════
  rng(1,1,1,2).merge().setValue('PROPERTY AFFORDABILITY CALCULATOR (NACA-Style)')
    .setBackground(C.navy).setFontColor(C.white).setFontWeight('bold').setFontSize(13)
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  s.setRowHeight(1, 44);

  rng(2,1,1,2).merge().setValue('← Values pulled live from "' + sn + '" tab  |  Yellow cells = enter manually here')
    .setBackground(C.amber).setFontColor(C.white).setFontSize(9).setHorizontalAlignment('center');
  s.setRowHeight(2, 22);

  // ══ SECTION 1: PULLED FROM TAB 1 ══════════
  hdr(3, '  📊  INPUTS — Auto-filled from "' + sn + '"', C.blue);
  row(4,  'Purchase Price',            "='" + sn + "'!D15",   $,    false, C.light);
  row(5,  'Gross Monthly Rent (all)',  "='" + sn + "'!D10",   $,    false, C.light);
  row(6,  'Rent per Unit',             "='" + sn + "'!D9",    $,    false, C.light);
  row(7,  'Number of Units (inferred)',"=IFERROR(ROUND(B5/B6,0),1)", '0',  false, C.light);
  row(8,  'Mortgage Term (years)',     "='" + sn + "'!D18",   '0',  false, C.light);
  row(9,  'Annual Interest Rate',      "='" + sn + "'!D19",   pct,  false, C.light);
  row(10, 'Monthly Insurance',         "=IF(ISNUMBER('" + sn + "'!I19),'" + sn + "'!I19,0)", $, false, C.light);
  row(11, 'Monthly Property Tax',      "=IF(ISNUMBER('" + sn + "'!I20),'" + sn + "'!I20,0)", $, false, C.light);
  row(12, 'HOA Fees / month',          "=IF(ISNUMBER('" + sn + "'!I15),'" + sn + "'!I15,0)", $, false, C.light);

  blank(13);

  // ══ SECTION 2: MANUAL INPUTS ══════════════
  hdr(14, '  ✏️  ENTER MANUALLY (this tab only)', C.amber);
  const YELLOW = '#fff9c4';
  function yrow(r, label, val, fmt) {
    cell(r,1).setValue(label).setBackground(C.gray);
    cell(r,2).setValue(val).setBackground(YELLOW).setNumberFormat(fmt||$);
    s.setRowHeight(r,24);
  }
  yrow(15, 'Interest Buydown (%)',   0,   '0.000%');
  yrow(16, 'Inspection Fee',         600, $);
  yrow(17, 'Re-inspection Fee',      100, $);
  yrow(18, 'Available Household Funds', 49000, $);

  blank(19);

  // ══ SECTION 3: MORTGAGE CALCULATIONS ══════
  hdr(20, '  🏦  MORTGAGE CALCULATIONS', C.teal);

  // Final rate & buydown
  row(21, 'Final Interest Rate',       '=MAX(0,B9-B15)',           pct, false, C.mid);
  row(22, 'Buydown Cost',              '=B4*(B15*6/100)',           $,   false, C.mid);

  // P&I — use PMT; guard zeros
  row(23, 'Monthly P&I',
    '=IF(OR(B4=0,B8=0,B9=0),"—",PMT(B21/12,B8*12,-B4))', $, false, C.mid);

  row(24, 'Monthly Tax',               '=B11',                     $,   false, C.mid);
  row(25, 'Monthly Insurance',         '=B10',                     $,   false, C.mid);

  // Gross PITI
  row(26, 'Gross PITI',
    '=IF(ISNUMBER(B23),B23+B24+B25,"—")', $, true, C.mid);

  // Rent offset (NACA = 75% of gross rent)
  row(27, 'Rent Offset (75% of Gross Rent)', '=B5*0.75', $, false, C.mid);

  // Net PITI
  row(28, 'NET MONTHLY PITI (after rent offset)',
    '=IF(ISNUMBER(B26),B26-B27,"—")', '"$"#,##0', true, '#d5f5e3');
  s.setRowHeight(28, 28);

  blank(29);

  // ══ SECTION 4: MINIMUM REQUIRED FUNDS ════
  hdr(30, '  💳  MINIMUM REQUIRED FUNDS (MRF)', C.blue);
  row(31, 'Prepaid Insurance (12 months)',     '=B10*12',  $, false, C.light);
  row(32, 'Prepaid Mortgage Interest (15 days)',
    '=IF(ISNUMBER(B23),CEILING(B4*(B21/365)*15,1),0)', $, false, C.light);
  row(33, 'Escrowed Insurance (3 months)',      '=B10*3',  $, false, C.light);
  row(34, 'Escrowed Property Tax (3 months)',   '=B11*3',  $, false, C.light);
  row(35, 'Required Reserves',
    '=IF(ISNUMBER(B26),B26*IFS(B7<=1,2,B7=2,4,B7=3,5,B7>=4,6),0)', $, false, C.light);
  row(36, 'Buydown Cost',                       '=B22',   $, false, C.light);
  row(37, 'Inspection + Re-inspection Fees',    '=B16+B17',$, false, C.light);

  // Total MRF
  rng(38,1,1,2).setBackground('#fdebd0');
  row(38, 'TOTAL MRF',  '=SUM(B31:B37)', '"$"#,##0', true, '#fdebd0');
  s.setRowHeight(38, 28);

  blank(39);

  // ══ SECTION 5: SURPLUS / DEFICIT ══════════
  hdr(40, '  📈  SURPLUS / DEFICIT', C.navy);
  row(41, 'Available Funds',  '=B18',     $, false, C.light);
  row(42, 'Total MRF',        '=B38',     $, false, C.light);

  // Surplus formula with color note
  const surpFormula = '=B41-B42';
  cell(43,1).setValue('SURPLUS / DEFICIT').setFontWeight('bold').setFontSize(12);
  cell(43,2).setFormula(surpFormula).setNumberFormat('"$"#,##0').setFontWeight('bold').setFontSize(12);
  s.setRowHeight(43, 36);

  // Conditional: green if positive, red if negative (using note — Apps Script can't do CF easily without Rules)
  // Add conditional formatting rules
  const cfRules = s.getConditionalFormatRules();
  const surpRange = s.getRange('B43');

  cfRules.push(SpreadsheetApp.newConditionalFormatRule()
    .whenNumberGreaterThanOrEqualTo(0).setBackground('#d5f5e3').setFontColor('#1e8449')
    .setRanges([surpRange]).build());
  cfRules.push(SpreadsheetApp.newConditionalFormatRule()
    .whenNumberLessThan(0).setBackground('#fadbd8').setFontColor('#922b21')
    .setRanges([surpRange]).build());
  s.setConditionalFormatRules(cfRules);

  blank(44);

  // ══ SECTION 6: QUICK METRICS ══════════════
  hdr(45, '  📊  QUICK METRICS', C.teal);
  row(46, 'NOI (monthly)',
    "=IF(ISNUMBER(B26),B5-B26,'" + sn + "'!D23/12)", $, false, C.mid);
  row(47, 'Cap Rate (annual)',
    '=IF(B4>0,B46*12/B4,0)', '0.00%', false, C.mid);
  row(48, '1% Rule Check (rent/price)',
    '=IF(B4>0,B5/B4,0)', '0.00%', false, C.mid);
  row(49, '50% Rule (50% gross → expenses)',
    '=B5*0.5', $, false, C.mid);

  blank(50);

  // ══ FOOTER ════════════════════════════════
  rng(51,1,1,2).merge()
    .setValue('All calculations reference "' + sn + '" tab live. Fill in Tab 1 fields to update.')
    .setBackground(C.gray).setFontColor(C.dgray).setFontSize(9).setHorizontalAlignment('center');

  // Activate the new sheet
  ss.setActiveSheet(s);
  SpreadsheetApp.getUi().alert('✅ "Affordability" tab created successfully!');
}
