"use client";

import { useState } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "../../components/garden/controls";
import { AngelFlight } from "../../components/garden/flight";

export function SceneControls() {
  const [paused, setPaused] = useState(false);
  const [clouds, setClouds] = useState(true);
  const action = paused ? "Reanudar animaciones" : "Pausar animaciones";
  const Icon = paused ? Play : Pause;

  return (
    <div className="scene-controls" role="group" aria-label="Movimiento de la escena">
      <button
        type="button"
        role="switch"
        aria-checked={clouds}
        aria-label="Nubes en movimiento"
        onClick={() => setClouds(!clouds)}
      >
        Nubes <span className="cloud-switch" aria-hidden="true" />
      </button>
      <button
        type="button"
        className="scene-pause"
        aria-label={action}
        title={action}
        data-paused={paused}
        onClick={() => setPaused(!paused)}
      >
        <Icon size={17} fill="currentColor" aria-hidden="true" />
      </button>
    </div>
  );
}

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
