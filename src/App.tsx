import { GroupedBarChart } from "./components/GroupedBarChart";
import { Callout, Card, CardBody, CardHeader, Stat, Table } from "./components/ui";
import {
  champions,
  correlations,
  dkFades,
  dkFutValue,
  dkMlValue,
  eraComparison,
  groupStageFinal,
  injuryFindings,
  injuryReturns,
  mvPredictive,
  mvR32,
  mvScenarios,
  newFindings,
  preTournamentOut,
  r32InjuryAdjust,
  r32Matches,
  roundPredictive,
  squadValueRank,
  titleRankings,
  topPlayers,
  valueBets,
  xgFindings,
  xgRegression,
  xgR32,
  xgVsPts,
} from "./data";

const INFO = "#2563eb";
const SUCCESS = "#15803d";
const WARNING = "#b45309";

export default function App() {
  return (
    <main className="page">
      <header>
        <h1>World Cup 2026 Knockout Handicap</h1>
        <p className="muted">
          Group stage complete (72/72). Backtest + xG + MV + injuries + DraftKings odds.
          Updated June 28, 2026
        </p>
      </header>

      <div className="row">
        <Stat label="Group stage" value="72/72" />
        <Stat label="9-pt teams" value="3" />
        <Stat label="Best ML EV" value="+39%" />
        <Stat label="France" value="9pts" />
      </div>

      <Callout tone="success">
        Group stage final (June 27): France, Argentina, Mexico all perfect 9pts. Spain 0 GA.
        Netherlands scored 10 from 5.5 xG (-4.5 overperf). Ecuador beat Germany 2-1 but only 2G
        from 5.1 xG — DK Ecuador +270 vs Mexico. All 16 R32 DK lines posted.
      </Callout>

      <Callout tone="warning">
        Top ML value: Australia +230, Ecuador +270, Morocco +260, Senegal +270. Netherlands
        overpriced at +120 ML. Monitor Salah before Australia–Egypt.
      </Callout>

      <div className="grid-2">
        <Card>
          <CardHeader>Predictive Power by Round</CardHeader>
          <CardBody>
            <GroupedBarChart
              categories={roundPredictive.map((r) => r.round)}
              series={[
                { name: "Group pts edge", data: roundPredictive.map((r) => r.pts), color: INFO },
                { name: "Goal diff edge", data: roundPredictive.map((r) => r.gd), color: SUCCESS },
              ]}
            />
            <p className="muted small" style={{ marginTop: 8 }}>
              Source: 2002-2022 World Cups · 96 knockout matches
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>Era Comparison</CardHeader>
          <CardBody>
            <GroupedBarChart
              categories={eraComparison.map((e) => e.era)}
              series={[
                { name: "Pts edge", data: eraComparison.map((e) => e.pts), color: INFO },
                { name: "GD edge", data: eraComparison.map((e) => e.gd), color: SUCCESS },
                { name: "R16 upset rate", data: eraComparison.map((e) => e.r16Upsets), color: WARNING },
              ]}
            />
          </CardBody>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <CardHeader>Historical Correlations (6 cups)</CardHeader>
          <CardBody>
            <GroupedBarChart
              horizontal
              categories={correlations.map((c) => c.metric)}
              series={[
                { name: "Round of 16", data: correlations.map((c) => c.r16), color: SUCCESS },
                { name: "All rounds", data: correlations.map((c) => c.overall), color: INFO },
              ]}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>Champions Group-Stage Profile</CardHeader>
          <CardBody flush>
            <Table headers={["Year", "Winner", "Pts", "GD", "Note"]} rows={champions} />
          </CardBody>
        </Card>
      </div>

      <Card borderless>
        <CardHeader>New Findings vs 3-Cup Sample</CardHeader>
        <CardBody flush>
          <Table headers={["Finding", "Detail"]} rows={newFindings} />
        </CardBody>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>xG vs Points Predictive Power</CardHeader>
          <CardBody>
            <GroupedBarChart
              categories={xgVsPts.map((r) => r.metric)}
              series={[
                { name: "Group pts edge", data: xgVsPts.map((r) => r.pts), color: INFO },
                { name: "Group xGD edge", data: xgVsPts.map((r) => r.xgd), color: SUCCESS },
              ]}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>xG Findings</CardHeader>
          <CardBody flush>
            <Table headers={["Topic", "Detail"]} rows={xgFindings} />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>2026 xG Regression Radar</CardHeader>
        <CardBody flush>
          <Table
            headers={["Category", "Team 1", "Team 2", "Team 3", "Team 4"]}
            rows={xgRegression}
          />
        </CardBody>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>Predictive Power: Pts vs xG vs MV</CardHeader>
          <CardBody>
            <GroupedBarChart
              categories={mvPredictive.map((r) => r.metric)}
              series={[
                { name: "Pts edge", data: mvPredictive.map((r) => r.pts), color: INFO },
                { name: "xGD edge", data: mvPredictive.map((r) => r.xgd), color: SUCCESS },
                { name: "MV edge", data: mvPredictive.map((r) => r.mv), color: WARNING },
              ]}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>Squad Value Rankings</CardHeader>
          <CardBody flush>
            <Table headers={["#", "Team", "Squad", "Top-100", "Note"]} rows={squadValueRank} />
          </CardBody>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <CardHeader>Top 10 Players by Market Value</CardHeader>
          <CardBody flush>
            <Table headers={["#", "Player", "Nation", "Value", "Note"]} rows={topPlayers} />
          </CardBody>
        </Card>
        <Card borderless>
          <CardHeader>Market Value Scenarios</CardHeader>
          <CardBody flush>
            <Table headers={["Scenario", "Detail"]} rows={mvScenarios} />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>Round of 32 Market Value Handicap</CardHeader>
        <CardBody flush>
          <Table headers={["Match", "MV Fav", "Dog", "Ratio", "Signal", "Note"]} rows={mvR32} />
        </CardBody>
      </Card>

      <div className="grid-2">
        <Card borderless>
          <CardHeader>Injury-Adjusted R32 Shifts</CardHeader>
          <CardBody flush>
            <Table
              headers={["Match", "Team", "Shift", "Key news", "New lean"]}
              rows={r32InjuryAdjust}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Injury Findings</CardHeader>
          <CardBody flush>
            <Table headers={["Topic", "Detail"]} rows={injuryFindings} />
          </CardBody>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <CardHeader>Pre-Tournament Absences</CardHeader>
          <CardBody flush>
            <Table headers={["Team", "Player", "Injury", "Impact"]} rows={preTournamentOut} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Key Returns for Knockouts</CardHeader>
          <CardBody flush>
            <Table
              headers={["Team", "Player", "Issue", "Status", "Effect"]}
              rows={injuryReturns}
            />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>Round of 32 xG Handicap</CardHeader>
        <CardBody flush>
          <Table headers={["Match", "xG Fav", "Dog", "xGD Edge", "Signal", "Note"]} rows={xgR32} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>Round of 32 Combined Handicap</CardHeader>
        <CardBody flush>
          <Table
            headers={["Match", "Matchup", "Fav %", "Group edge", "Signal", "Injury"]}
            rows={r32Matches}
          />
        </CardBody>
      </Card>

      <Card borderless>
        <CardHeader>Updated Value Plays</CardHeader>
        <CardBody>
          <div className="value-list">
            {valueBets.map((v) => (
              <div key={v.pick}>
                <div className="value-item-title">
                  {v.pick} <span className="muted small">{v.match}</span>
                </div>
                <p className="muted small">{v.rationale}</p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>R32 3-Way ML Value (DraftKings)</CardHeader>
          <CardBody flush>
            <Table
              headers={["Match", "Pick", "Odds", "DK impl", "Model", "EV", "Conf", "Note"]}
              rows={dkMlValue}
            />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Winner Futures Value (DraftKings)</CardHeader>
          <CardBody flush>
            <Table
              headers={["Team", "Odds", "DK impl", "Model", "EV", "Conf", "Note"]}
              rows={dkFutValue}
            />
          </CardBody>
        </Card>
      </div>

      <div className="grid-2">
        <Card borderless>
          <CardHeader>Group Stage Final (June 27)</CardHeader>
          <CardBody flush>
            <Table headers={["Metric", "Result", "Note"]} rows={groupStageFinal} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Market Fades</CardHeader>
          <CardBody flush>
            <Table headers={["Pick", "Odds", "Market", "Why fade"]} rows={dkFades} />
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>Title Contender Rankings</CardHeader>
        <CardBody flush>
          <Table headers={["#", "Team", "Score", "Group", "Note"]} rows={titleRankings} />
        </CardBody>
      </Card>

      <p className="footer">
        Methodology: 96 KO matches (2002-2022); xG from xGscore; squad values Transfermarkt; DK
        odds June 28. Not betting advice.
      </p>
    </main>
  );
}
