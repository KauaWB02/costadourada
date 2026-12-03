import { useStoryProgress } from "../hooks/useStoryProgress"

const labels = ["Abertura", "Fonte", "História", "Jornada", "Produtos", "Pedido"]

export function ProgressRail() {
  const { progress, chapter } = useStoryProgress()

  return (
    <div className="progress-rail" aria-hidden="true">
      <div className="progress-rail__bar">
        <span style={{ transform: `scaleY(${progress})` }} />
      </div>
      <ol>
        {labels.map((label, index) => (
          <li key={label} data-active={index === chapter ? "true" : "false"}>
            {label}
          </li>
        ))}
      </ol>
    </div>
  )
}
