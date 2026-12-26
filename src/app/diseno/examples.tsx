"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "../../components/garden/controls";
import { AngelFlight } from "../../components/garden/flight";

export function VacancyExample() {
  const [active, setActive] = useState(false);
  return (
    <div className="vacancy">
      <Button onClick={() => setActive(!active)} aria-expanded={active} aria-controls="demo-result">
        {active ? "Cerrar ejemplo" : "Consultar vacantes"}
        {!active && <ArrowRight aria-hidden="true" />}
      </Button>
      <p id="demo-result" role="status">{active && "Es una muestra. No se envió ninguna consulta."}</p>
    </div>
  );
}

export function MotionExample() {
  const [run, setRun] = useState(0);
  return (
    <div className="motion-demo">
      <AngelFlight key={run} />
      <Button className="replay" variant="secondary" onClick={() => setRun(run + 1)}>
        <RotateCcw aria-hidden="true" size={20} /> Repetir animación
      </Button>
      <p className="reduced-note">Movimiento reducido activo. La ilustración permanece quieta.</p>
    </div>
  );
}
