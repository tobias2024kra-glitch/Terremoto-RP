import React, { useState } from "react";

// === Terremoto RP — Normativas (completa para FiveM) ===
// Incluye todos los conceptos y reglas típicas de servidores RP.

const DATA = [
  {
    title: "Conceptos Básicos",
    rules: [
      "Interpretación del personaje: siempre actuar de acuerdo a la personalidad y contexto de tu personaje.",
      "Power Gaming (PG): no forzar acciones irreales sobre otros jugadores.",
      "Metagaming (MG): no usar información de fuera del juego para sacar ventaja.",
      "Valorar la vida: priorizar la supervivencia coherente del personaje.",
      "Fair Play (FP): mantener el rol justo y equilibrado.",
      "Rol de Entorno (RDE): interactuar con el entorno de manera lógica.",
      "Rol de Interpretación: respetar la coherencia narrativa y emocional del rol.",
      "Character Kill (CK): asesinato de personaje solo en contexto de rol.",
      "DeathMatch (DM): prohibido matar sin rol justificado.",
      "Vehicle DeathMatch (VDM): prohibido usar vehículos para matar sin rol.",
      "Player Kill (PK): matar a otro jugador solo con justificación rol.",
      "Revenge Kill (RK): venganza solo mediante rol, no inmediata.",
      "Cortar Rol: no interrumpir de manera irrealista la escena de otro.",
      "Evadir Rol: evitar responsabilidades de forma incoherente.",
      "Rol Ajeno: no interferir en escenas que no te conciernen.",
      "Meta Kill (MK): matar usando información fuera del juego prohibido.",
      "Insultos fuera de rol: prohibidos.",
      "Car Jacked (CJ): secuestro de vehículo solo mediante rol.",
      "Bad Driving (BD): conducción coherente y segura en rol.",
      "Away From Keyboard (AFK): no usar desconexión para evitar rol.",
    ],
  },
  {
    title: "Trabajadores Públicos",
    rules: [
      "Actuar con responsabilidad y coherencia en el rol de trabajador público.",
      "Uso de autos de facción: solo con autorización y dentro del rol.",
      "Robo de objetos de facción: prohibido sin contexto de rol.",
    ],
  },
  {
    title: "Tipos de Zonas",
    rules: [
      "Zonas Seguras (ZS): áreas donde el combate está prohibido.",
      "Zonas Naranja (ZN): zonas con rol de riesgo moderado.",
      "Zonas de Corte (ZC): áreas restringidas donde se pueden hacer controles rol.",
      "Zonas Rojas (ZR): áreas de alto riesgo donde todo es roleable.",
      "Roles de una zona a otra: respetar reglas específicas de cada área.",
    ],
  },
  {
    title: "Roles Agresivos",
    rules: [
      "Uso de armas: proporcional al contexto y justificado por rol.",
      "Duración de roles agresivos: limitar el tiempo para mantener realismo.",
      "Cacheos, robos y secuestros: solo dentro de rol coherente.",
      "Límite de tiempo: respetar los tiempos definidos por staff.",
      "Enfrentamiento igualitario: no atacar con ventaja injusta.",
      "Tiro limpio: disparos solo cuando haya justificación de rol.",
      "Negociaciones: intentar resolver conflictos con rol antes de violencia.",
    ],
  },
  {
    title: "Comandos Dentro del Rol",
    rules: [
      "/ME: describir acciones de tu personaje.",
      "/DO: describir estados del entorno para interacción.",
      "/ANON: enviar mensajes anónimos coherentes con rol.",
      "/TWT: comunicar vía Twitter dentro del juego.",
      "/GR: usar para grabaciones de rol.",
      "/REPORT: reportar situaciones al staff siguiendo rol.",
    ],
  },
  {
    title: "Otros Conceptos",
    rules: [
      "Traspaso de bienes: solo mediante rol y acuerdo.",
      "Beneficios OOC e IC: diferenciarlos claramente.",
      "Multicuenta: prohibida, solo un personaje por jugador.",
      "Abuso de bugs: prohibido explotar fallas del juego.",
      "Vestimenta no permitida: respetar uniformes y rol.",
      "Doble trabajo: permitido solo si tiene coherencia dentro del rol.",
      "Objetos prohibidos por facción: solo usar los permitidos.",
    ],
  },
];

function Section({ section }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-l-4 border-red-600 dark:border-red-400 rounded-r-xl mb-4 bg-white/80 dark:bg-neutral-900/70 shadow-lg">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-5 py-3 text-left font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800"
      >
        {section.title}
        <span className="text-sm opacity-70">{open ? "–" : "+"}</span>
      </button>
      {open && (
        <ul className="px-6 pb-4 list-disc text-sm space-y-1">
          {section.rules.map((rule, i) => (
            <li key={i}>{rule}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900 text-neutral-900 dark:text-neutral-100">
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur bg-white/70 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-600 text-white grid place-items-center font-black">TR</div>
          <div>
            <h1 className="text-xl font-black tracking-tight">TERREMOTO RP</h1>
            <p className="text-xs opacity-70">Normativas oficiales de FiveM</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {DATA.map((section, idx) => (
          <Section key={idx} section={section} />
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 mt-8 text-center text-sm opacity-75">
        © {new Date().getFullYear()} Terremoto RP — Las normas pueden actualizarse sin previo aviso.
      </footer>
    </div>
  );
}
