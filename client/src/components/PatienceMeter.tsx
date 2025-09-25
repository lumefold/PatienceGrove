import { usePatienceGrove } from "../lib/stores/usePatienceGrove";

export default function PatienceMeter() {
  const { patience_meter_value } = usePatienceGrove();

  const getLabel = (value: number): string => {
    if (value <= 25) return "Flustered";
    if (value <= 50) return "Calm";
    if (value <= 75) return "Patient";
    return "Serene";
  };

  return (
    <div className="patience-meter-container">
      <div className="patience-meter-label">
        {getLabel(patience_meter_value)}
      </div>
      <div className="patience-meter-bar">
        <div 
          className="patience-meter-fill"
          style={{ width: `${patience_meter_value}%` }}
        />
      </div>
    </div>
  );
}
