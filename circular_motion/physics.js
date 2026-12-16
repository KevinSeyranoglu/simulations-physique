// Mouvement circulaire uniforme — physique de l'app web. Unités SI, fonctions pures, sans DOM.
// Même modèle que sim.py (circular_motion) ; vérifié par web_cases() dans `ck sims`.
const Physics = {
  centripetalAcceleration(v, r) { return v * v / r; },          // a_c = v²/r
  force(m, v, r) { return m * v * v / r; },                     // F_c = m v²/r
  period(r, v) { return 2 * Math.PI * r / v; },                 // T = 2πr/v
  angularSpeed(v, r) { return v / r; },                         // ω = v/r
  position(theta, r) { return [r * Math.cos(theta), r * Math.sin(theta)]; },
  velocity(theta, v) { return [-v * Math.sin(theta), v * Math.cos(theta)]; },   // sens antihoraire
};
