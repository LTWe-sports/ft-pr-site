export default function Home() {
  const players = [
    { name: "PlayerA", pr: 1250, rank: 1 },
    { name: "PlayerB", pr: 980, rank: 2 },
    { name: "PlayerC", pr: 760, rank: 3 },
    { name: "PlayerD", pr: 540, rank: 4 },
  ]

  const sortedPlayers = players.sort((a, b) => b.pr - a.pr)

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🏆 Season PR Ranking</h1>

      <table border="1" cellPadding="10" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>順位</th>
            <th>名前</th>
            <th>PR</th>
            <th>シーズン順位</th>
          </tr>
        </thead>
        <tbody>
          {sortedPlayers.map((player, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{player.name}</td>
              <td>{player.pr}</td>
              <td>{player.rank}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
