// Auto-synced from world-cup-knockout-handicap.canvas.tsx
export const roundPredictive = [
  { round: "R16", pts: 69, gd: 75 },
  { round: "QF", pts: 38, gd: 46 },
  { round: "SF", pts: 33, gd: 33 },
  { round: "Final", pts: 33, gd: 33 },
];

export const eraComparison = [
  { era: "2002-2010", pts: 48, gd: 52, r16Upsets: 29 },
  { era: "2014-2022", pts: 54, gd: 62, r16Upsets: 4 },
];

export const correlations = [
  { metric: "Higher pts", r16: 69, overall: 51 },
  { metric: "Higher GD", r16: 75, overall: 57 },
  { metric: "Higher xGD", r16: 83, overall: 65 },
  { metric: "GW beats RU", r16: 78, overall: 78 },
  { metric: "Pts model", r16: 71, overall: 67 },
];

export const xgVsPts = [
  { metric: "Round of 16", pts: 75, xgd: 83 },
  { metric: "Quarter-finals", pts: 33, xgd: 33 },
  { metric: "Semi-finals", pts: 50, xgd: 67 },
  { metric: "Final", pts: 33, xgd: 67 },
  { metric: "All knockouts", pts: 54, xgd: 65 },
];

export const xgR32 = [
  ["R32-1", "Canada", "S. Africa", "+5.2", "Strong", "Best xGD in R32"],
  ["R32-2", "Brazil", "Japan", "+2.0", "Lean", "Neymar in; Kubo doubt"],
  ["R32-3", "Germany", "Paraguay", "+3.9", "Chalk", "Germany -3.2G overperf"],
  ["R32-4", "Morocco", "Netherlands", "+0.3", "Value MAR", "NL -4.5G overperf; gutted"],
  ["R32-5", "Norway", "Ivory Coast", "+0.5", "Toss-up", "Even 6pts; Haaland vs IC"],
  ["R32-6", "France", "Sweden", "+3.4", "Chalk", "France -3.9G overperf"],
  ["R32-7", "Ecuador", "Mexico", "+1.1", "Value EC", "EC 2G from 5.1 xG"],
  ["R32-8", "England", "DR Congo", "+2.4", "Chalk", "RB crisis but heavy fav"],
  ["R32-9", "Belgium", "Senegal", "+1.4", "Value SEN", "Senegal live at +270"],
  ["R32-10", "USA", "BiH", "+1.3", "Lean", "USA -3.1G overperf; Pulisic back"],
  ["R32-11", "Spain", "Austria", "+4.8", "Strong", "0 GA in groups"],
  ["R32-12", "Portugal", "Croatia", "+1.3", "Value CRO", "Croatia 6pts; xG underperf"],
  ["R32-13", "Switzerland", "Algeria", "+1.4", "Lean", "SUI group winner"],
  ["R32-14", "Australia", "Egypt", "+0.0", "Value AUS", "Salah doubt — monitor"],
  ["R32-15", "Argentina", "Cape Verde", "+3.7", "Chalk", "CV drew all 3 group games"],
  ["R32-16", "Colombia", "Ghana", "+1.6", "Lean", "Colombia 0 GA in 2 wins"],
];

export const xgRegression = [
  ["Overperformers (fade)", "Netherlands -4.5G", "France -3.9G", "Germany -3.2G", "USA -3.1G"],
  ["Underperformers (back)", "Ecuador +3.1G", "Canada xG leader", "Croatia -2.2G vs xG", "Spain 0 GA"],
  ["Best xGD (final)", "Canada +5.2", "Spain +4.8", "Portugal +4.0", "Belgium +3.4"],
  ["Best xGC (final)", "Spain 0.7", "Argentina 1.7", "Mexico 1.7", "England 1.7"],
];

export const xgFindings = [
  ["xG beats pts", "Group xGD picks 65% of KO winners vs 54% for pts (2014-22, n=48)."],
  ["R16 sweet spot", "xGD edge wins 83% in R16 — best single predictor found."],
  ["2026 groups final", "72 matches complete. ~205 goals from ~168 xG (+22% finishing)."],
  ["Biggest overperf", "Netherlands 10G from 5.5 xG (-4.5). France 10G from 6.1 xG (-3.9)."],
  ["Biggest underperf", "Ecuador 2G from 5.1 xG (+3.1). Canada 8G from 7.5 xG (+0.5 but only 4pts)."],
  ["Spain template", "0 GA in 3 games, 0.7 xGC. Only elite defensive profile in the field."],
];

export const groupStageFinal = [
  ["Perfect 9pts", "France, Argentina, Mexico", "3 teams — 68% historical KO win rate"],
  ["Best xGD", "Canada +5.2", "8GF but only 4pts — process > results"],
  ["Best defense", "Spain 0 GA", "5GF, 7pts — 2010 slow-start mirror"],
  ["Worst xG luck", "Netherlands -4.5G", "10GF from 5.5 xG — top fade candidate"],
  ["Best 3rd place", "Ecuador 4pts", "Beat Germany 2-1; 2G from 5.1 xG"],
  ["Draw merchants", "Cape Verde 3D", "3pts, 2GF — Argentina trap?"],
  ["Hosts", "USA 6pts, Mexico 9pts", "Mexico perfect; USA lost to Turkey 3-2"],
  ["Eliminated shock", "South Korea, Iran, Uruguay", "Missed as 3rd-place qualifiers"],
];

export const mvPredictive = [
  { metric: "Group stage", pts: 54, xgd: 65, mv: 67 },
  { metric: "Knockouts", pts: 51, xgd: 65, mv: 69 },
  { metric: "R16 only", pts: 69, xgd: 83, mv: 72 },
];

export const squadValueRank = [
  ["1", "France", "€1.52bn", "13", "€908m XI record"],
  ["2", "England", "€1.36bn", "15", "Most top-100 players"],
  ["3", "Spain", "€1.22bn", "8", "Yamal €200m"],
  ["4", "Portugal", "€1.01bn", "6", "Vitinha + Neves €140m"],
  ["5", "Germany", "€947m", "9", "Wirtz + Musiala €100m"],
  ["6", "Brazil", "€928m", "8", "Vini €140m"],
  ["7", "Argentina", "€808m", "5", "Messi €15m — experience > price"],
  ["8", "Netherlands", "€754m", "5", "Deep but no €100m+ star"],
  ["9", "Norway", "€590m", "2", "Haaland = 34% of squad"],
  ["10", "Belgium", "€548m", "3", "Undervalued vs xG profile"],
  ["11", "Ivory Coast", "€522m", "2", "Diomande €90m"],
  ["27", "Mexico", "€192m", "0", "9pts — worst value/result gap"],
  ["19", "Ecuador", "€369m", "3", "Caicedo €100m — value > Mexico"],
];

export const mvR32 = [
  ["R32-1", "Canada", "S. Africa", "4.1x", "Lean", "€199m vs €49m"],
  ["R32-2", "Brazil", "Japan", "3.4x", "Lean", "Standard favorite"],
  ["R32-3", "Germany", "Paraguay", "6.1x", "Chalk", "Largest tier gap"],
  ["R32-4", "Netherlands", "Morocco", "1.7x", "Toss-up", "Not a MV lock"],
  ["R32-5", "Norway", "Ivory Coast", "1.1x", "Toss-up", "MV favors Norway"],
  ["R32-6", "France", "Sweden", "3.7x", "Chalk", "€908m XI possible"],
  ["R32-7", "Ecuador", "Mexico", "1.9x", "UPSET", "Higher $ underdog by pts"],
  ["R32-8", "England", "DR Congo", "3.5x", "Chalk", "England 15 top-100"],
  ["R32-9", "Belgium", "Senegal", "1.8x", "Toss-up", "Senegal value at +270"],
  ["R32-10", "USA", "BiH", "2.6x", "Lean", "Host + depth"],
  ["R32-11", "Spain", "Austria", "5.0x", "Chalk", "Yamal + Pedri core"],
  ["R32-12", "Portugal", "Croatia", "2.6x", "Toss-up", "Croatia 6pts underdog"],
  ["R32-13", "Switzerland", "Algeria", "2.8x", "Lean", "Group winner"],
  ["R32-14", "Egypt", "Australia", "1.5x", "Toss-up", "Salah doubt flips AUS"],
  ["R32-15", "Argentina", "Cape Verde", "16.5x", "Chalk", "Largest gap overall"],
  ["R32-16", "Colombia", "Ghana", "1.3x", "Toss-up", "Closest elite match"],
];

export const mvScenarios = [
  ["Record starting XI", "France €908m vs Senegal — most expensive XI in World Cup history (Transfermarkt)."],
  ["Front four > full XI", "France MBappé+Olise+Doué+Dembélé (€550m) > Spain's entire XI vs Cape Verde."],
  ["Bench strength", "France benched Konaté (€45m), Thuram (€65m), Zaire-Emery (€70m); cut Griezmann, Camavinga."],
  ["Star dependency", "Haaland €200m = 34% of Norway squad. Ghana Semenyo €80m = 34% of Ghana."],
  ["Top-100 depth", "England 15, France 13, Germany 9 in global top 100 — best replacement quality."],
  ["Value/result mismatch", "Mexico €192m (28th) won group; Ecuador €369m (19th) finished 3rd."],
  ["Historical MV", "2014-22 champions all top-5 squad value. Croatia 2018: €291m, most efficient ever."],
  ["MV backtest", "Higher squad value wins 69% of knockouts (2018+2022, n=32). Matches R16 pts edge."],
];

export const topPlayers = [
  ["1", "Lamine Yamal", "Spain", "€200m", "18 yrs"],
  ["2", "Erling Haaland", "Norway", "€200m", "34% of squad"],
  ["3", "Kylian Mbappé", "France", "€180m", "Record XI anchor"],
  ["4", "Pedri", "Spain", "€150m", "Injury managed"],
  ["5", "Michael Olise", "France", "€150m", "Part of €550m front 4"],
  ["6", "Vinicius Jr", "Brazil", "€140m", "Brazil's top asset"],
  ["7", "Vitinha", "Portugal", "€140m", "Midfield engine"],
  ["8", "Jude Bellingham", "England", "€130m", "England's crown jewel"],
  ["9", "Declan Rice", "England", "€120m", "6th in top 100"],
  ["10", "Désiré Doué", "France", "€120m", "Youngest in France front 4"],
];

export const preTournamentOut = [
  ["France", "Hugo Ekitike", "Achilles rupture", "Replaced by Mateta"],
  ["Netherlands", "Xavi Simons", "ACL tear", "Lost €90m+ creator"],
  ["Netherlands", "Jurrien Timber", "Groin", "Replaced by Geertruida"],
  ["Netherlands", "Matthijs de Ligt", "Back", "No replacement quality"],
  ["Netherlands", "Jerdy Schouten", "ACL", "Midfield depth hit"],
  ["England", "Tino Livramento", "Tournament-ending", "No natural RB"],
  ["Argentina", "Leonardo Balerdi", "Calf", "CB depth reduced"],
  ["Japan", "Wataru Endo", "Foot surgery", "Captain retired from NT"],
  ["Japan", "Kaoru Mitoma", "Pre-tournament", "Wing option lost"],
  ["Brazil", "Wesley", "Pre-tournament", "Defensive option lost"],
  ["Canada", "Ismaël Koné", "Broken leg vs Qatar", "Midfield starter out"],
];

export const injuryReturns = [
  ["Canada", "Alphonso Davies", "Hamstring", "RETURN — capped mins vs SA", "Upgrade"],
  ["USA", "Christian Pulisic", "Calf", "RETURN — ~32 min vs Turkey", "Major upgrade"],
  ["Brazil", "Neymar", "Calf", "RETURN — sub vs Scotland", "Partial upgrade"],
  ["Spain", "Lamine Yamal", "Hamstring", "RETURN — building to full 90", "Upgrade"],
  ["England", "Bukayo Saka", "Achilles", "RETURN — fit vs Panama", "Upgrade"],
  ["Morocco", "Achraf Hakimi", "Hamstring (Apr)", "FULL — 120 min UCL final", "No change"],
];

export const r32InjuryAdjust = [
  ["R32-1", "Canada", "UP", "Davies fit after group stage", "Strong"],
  ["R32-2", "Brazil", "MIXED", "Neymar back; Raphinha OUT R32", "Lean Brazil"],
  ["R32-3", "Germany", "—", "Schlotterbeck OUT; Rüdiger fine", "Chalk"],
  ["R32-4", "Morocco", "UP", "NL gutted; Hakimi fit", "Morocco +260"],
  ["R32-5", "—", "—", "Both at full strength", "Toss-up"],
  ["R32-6", "France", "—", "Record XI healthy", "Chalk"],
  ["R32-7", "Ecuador", "UP", "2G from 5.1 xG; Caicedo fit", "EC +270 value"],
  ["R32-8", "England", "DOWN", "RB crisis; James/Quansah doubts", "Chalk only"],
  ["R32-9", "Senegal", "UP", "Belgium draw-heavy group", "Senegal +270"],
  ["R32-10", "USA", "UP", "Pulisic returned vs Turkey", "Lean USA"],
  ["R32-11", "Spain", "UP", "Yamal full 90; 0 GA in groups", "Strong"],
  ["R32-12", "Croatia", "UP", "6pts; xG underperformance", "Croatia +370"],
  ["R32-13", "—", "—", "Both qualified via different paths", "Lean SUI"],
  ["R32-14", "Australia", "UP", "Salah hamstring doubt", "AUS +230"],
  ["R32-15", "Argentina", "CAUTION", "Romero knee managed", "Chalk"],
  ["R32-16", "—", "—", "Full strength both sides", "Lean COL"],
];

export const injuryFindings = [
  ["Netherlands gutted", "Simons, Timber, De Ligt, Schouten all OUT before KO — MV edge overstates quality."],
  ["France record XI", "€908m lineup healthy; Ekitike already replaced. Front four €550m intact."],
  ["England RB crisis", "Livramento out, James doubt, Quansah injured — Spence only natural RB."],
  ["Brazil swap", "Neymar returns but Raphinha OUT until ~QF. Vinícius carries more load."],
  ["USA Pulisic", "Missed 2 of 3 group games; ~75 min total. Return boosts M81 significantly."],
  ["Salah doubt", "Egypt's best player hamstring — M88 flips toward Australia if he sits."],
  ["Davies decoy", "Marsch hid Davies through groups; real return boosts Canada M73."],
  ["Yamal ramp", "Barcelona load-management done — full match vs Uruguay, R32 ready."],
];

export const champions = [
  ["2002", "Brazil", "9pts", "GD+8", "Perfect group — won title"],
  ["2006", "Italy", "7pts", "GD+4", "Group winner"],
  ["2010", "Spain", "5pts", "GD+2", "Lowest-pts champion ever"],
  ["2014", "Germany", "7pts", "GD+4", "Group winner"],
  ["2018", "France", "7pts", "GD+3", "Group winner"],
  ["2022", "Argentina", "6pts", "GD+3", "Group winner"],
];

export const newFindings = [
  ["Brazil 2002", "Only 9-pt team to win the title (9pts, GD+8). Revises the 3-cup 'never 9' claim."],
  ["Spain 2010", "Won with just 5 group pts (W1 D2). Beat 9-pt Netherlands in the final."],
  ["Era shift", "R16 upsets dropped from 29% (2002-10) to 4% (2014-22). Recent cups favor chalk."],
  ["GW vs RU", "Group winners beat runners-up 78% (not 92%). Still strong but less automatic."],
  ["9-pt teams", "15-7 in knockouts (68%). Strong but far from invincible."],
  ["GD+6 elite", "Teams with GD+6 win only 56% of knockout matches — weaker than expected."],
  ["All 6 champs", "Every champion since 2002 won their group. France 2006 lost as a group RU."],
  ["Host boost", "Host nations win 74% of knockout matches when involved (2002-2022)."],
];

export const r32Matches = [
  ["R32-1", "SA vs Canada", "65%", "4pts; GD +5 vs -1", "Strong CAN", "Davies fit"],
  ["R32-2", "Brazil vs Japan", "58%", "7 vs 5 pts", "Lean BRA", "Neymar in"],
  ["R32-3", "Germany vs Paraguay", "74%", "6 vs 4 pts; 3rd place", "Chalk GER", "Overperf fade"],
  ["R32-4", "NL vs Morocco", "50%", "Both 7 pts", "Value MAR", "NL -4.5G xG"],
  ["R32-5", "IC vs Norway", "50%", "Both 6 pts", "Toss-up", "IC +265 value"],
  ["R32-6", "France vs Sweden", "76%", "9 vs 4 pts (3rd)", "Chalk FRA", "Sweden 3rd"],
  ["R32-7", "Mexico vs Ecuador", "42%", "9 vs 4 pts (3rd)", "Value EC", "EC 2G/5.1 xG"],
  ["R32-8", "England vs DR Congo", "78%", "7 vs 4 pts (3rd)", "Chalk ENG", "RB crisis"],
  ["R32-9", "Belgium vs Senegal", "50%", "5 vs 3 pts (3rd)", "Value SEN", "SEN +270"],
  ["R32-10", "USA vs BiH", "70%", "6 vs 4 pts (3rd)", "Lean USA", "Pulisic back"],
  ["R32-11", "Spain vs Austria", "76%", "7 vs 4 pts", "Strong ESP", "0 GA groups"],
  ["R32-12", "Portugal vs Croatia", "52%", "5 vs 6 pts", "Value CRO", "CRO +370"],
  ["R32-13", "Switzerland vs Algeria", "55%", "7 vs 4 pts (3rd)", "Lean SUI", "—"],
  ["R32-14", "Australia vs Egypt", "50%", "4 vs 5 pts", "Value AUS", "Salah doubt"],
  ["R32-15", "Argentina vs Cape Verde", "84%", "9 vs 3 pts", "Chalk ARG", "CV 3 draws"],
  ["R32-16", "Colombia vs Ghana", "62%", "7 vs 4 pts (3rd)", "Lean COL", "—"],
];

export const titleRankings = [
  ["1", "France", "9.8", "9pts GD+8", "Perfect group; -3.9G xG overperf"],
  ["2", "Spain", "8.6", "7pts GD+5, 0 GA", "Best defensive xG; Yamal fit"],
  ["3", "Argentina", "8.2", "9pts GD+7", "Perfect group; Romero managed"],
  ["4", "Germany", "7.6", "6pts GD+6", "Soft R32; -3.2G overperf"],
  ["5", "Brazil", "7.4", "7pts GD+6", "Neymar back; Raphinha out R32"],
  ["6", "Mexico", "7.0", "9pts GD+6", "Perfect group + host; xG underperf"],
  ["7", "Belgium", "6.8", "5pts GD+4", "xG title path; draw-heavy"],
  ["8", "England", "5.6", "7pts GD+4", "RB crisis; -370 chalk vs DRC"],
];

export const valueBets = [
  {
    pick: "Ecuador ML +270",
    match: "R32-7 vs Mexico",
    rationale:
      "DK line now live. Ecuador 2G from 5.1 xG (+3.1 underperf). Mexico 9pts but only 3.8 xG. €369m vs €192m squad.",
  },
  {
    pick: "Australia ML +230",
    match: "R32-14 vs Egypt",
    rationale:
      "Salah hamstring doubt persists. Model 42% vs DK 29%. Biggest ML EV after Ecuador.",
  },
  {
    pick: "Morocco ML +260",
    match: "R32-4 vs Netherlands",
    rationale:
      "NL -4.5G xG overperf + gutted squad (Simons/Timber/De Ligt/Schouten). xG coin flip.",
  },
  {
    pick: "Senegal ML +270",
    match: "R32-9 vs Belgium",
    rationale:
      "Belgium won group with 3 draws. Senegal 8GF in groups. DK has Belgium +115 — model favors upset.",
  },
  {
    pick: "Croatia ML +370",
    match: "R32-12 vs Portugal",
    rationale:
      "Croatia 6pts beat Portugal on head-to-head path. 2.8 xG vs 5 actual goals — due regression.",
  },
  {
    pick: "Canada ML -145",
    match: "R32-1 vs South Africa",
    rationale:
      "Best xGD in R32 (+5.2). Davies fit. 8GF in groups despite only 4pts.",
  },
  {
    pick: "Mexico +5000 futures",
    match: "Tournament",
    rationale:
      "Perfect 9pts + host. DK implies 1.6%; model 3.9%. Top futures EV.",
  },
  {
    pick: "Belgium +4000 futures",
    match: "Tournament",
    rationale:
      "Elite xGD (+3.4) despite draw-heavy group. Spain closest process rival.",
  },
  {
    pick: "Fade Netherlands",
    match: "R32-4 + futures +1500",
    rationale:
      "10G from 5.5 xG. Four pre-tournament absences. DK still has NL +120 ML.",
  },
];

export const dkMlValue = [
  ["Aus–Egy", "Australia ML", "+230", "29.1%", "42.0%", "+39%", "A", "Salah doubt"],
  ["Mex–ECU", "Ecuador ML", "+270", "26.0%", "36.0%", "+33%", "A", "2G from 5.1 xG"],
  ["Net–Mor", "Morocco ML", "+260", "26.7%", "36.0%", "+30%", "A", "NL -4.5G xG overperf"],
  ["BEL–SEN", "Senegal ML", "+270", "25.8%", "34.0%", "+26%", "A", "Belgium 3 draws"],
  ["IC–NOR", "Ivory Coast ML", "+265", "26.2%", "33.0%", "+21%", "B", "Even 6pts"],
  ["POR–CRO", "Croatia ML", "+370", "20.4%", "25.0%", "+18%", "B", "Croatia 6pts"],
  ["SA–CAN", "Canada ML", "-145", "56.9%", "65.0%", "+10%", "A", "Best xGD + Davies"],
  ["IC–NOR", "Draw", "+250", "27.3%", "30.0%", "+5%", "B", "Toss-up KO"],
];

export const dkFutValue = [
  ["Mexico", "+5000", "1.64%", "3.9%", "+97%", "A", "9pts perfect + host"],
  ["Ecuador", "+10000", "0.83%", "1.7%", "+67%", "A", "R32 + futures stack"],
  ["Belgium", "+4000", "2.04%", "3.9%", "+59%", "A", "xG title path"],
  ["Canada", "+20000", "0.42%", "0.6%", "+29%", "A", "Host long shot"],
  ["Senegal", "+10000", "0.83%", "1.2%", "+25%", "A", "Deep run if beats Belgium"],
  ["Morocco", "+4500", "1.82%", "2.5%", "+14%", "A", "NL upset opens path"],
  ["Spain", "+700", "10.45%", "13.3%", "+6%", "B", "0 GA groups; process"],
  ["Germany", "+1800", "4.40%", "5.6%", "+6%", "B", "Soft bracket"],
];

export const dkFades = [
  ["Netherlands ML", "+120", "43.7% implied fav", "Gutted + -4.5G xG overperf"],
  ["Mexico ML", "+130", "41.9% implied fav", "Ecuador value opposite side"],
  ["Belgium ML", "+115", "44.4% implied fav", "Senegal +270 on other side"],
  ["Netherlands futures", "+1500", "5.2% implied", "Four pre-tournament absences"],
  ["England futures", "+700", "10.5% implied", "RB crisis; easy R32 draw"],
];