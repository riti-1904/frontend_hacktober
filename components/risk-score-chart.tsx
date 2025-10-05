export function RiskScoreChart({ score }: { score: number }) {
  const percentage = (score / 10) * 100

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-red-500"
    if (score >= 6) return "text-orange-500"
    if (score >= 4) return "text-yellow-500"
    return "text-green-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 8) return "Critical Risk"
    if (score >= 6) return "High Risk"
    if (score >= 4) return "Medium Risk"
    return "Low Risk"
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">Risk Score</span>
        <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{score.toFixed(1)}/10</span>
      </div>
      <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            score >= 8 ? "bg-red-500" : score >= 6 ? "bg-orange-500" : score >= 4 ? "bg-yellow-500" : "bg-green-500"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">{getScoreLabel(score)}</p>
    </div>
  )
}
