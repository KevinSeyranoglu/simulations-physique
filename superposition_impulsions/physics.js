// Superposition des ondes — physique de l'appli web. Fonctions pures, sans DOM.
// Même modèle que sim.py (superposition_impulsions) ; comparé par web_cases() dans `ck sims`.
// Unités de l'appelant : sim.py utilise m et s, l'appli des unités arbitraires.
const Physics = {
  // Gaussian pulse of amplitude A and width w centred on `center`.
  gaussianPulse(x, center, A, w) {
    return A * Math.exp(-(((x - center) / w) ** 2));
  },
  // Two pulses starting at ∓x0, moving toward each other at speed c: [y1, y2]. Their sum is y.
  pulsePair(x, t, A1, A2, w, x0, c) {
    return [Physics.gaussianPulse(x, -x0 + c * t, A1, w), Physics.gaussianPulse(x, x0 - c * t, A2, w)];
  },
  // Sinusoidal wave y = A sin(kx − ωt + φ), travelling toward +x.
  sineWave(x, t, A, k, omega, phase) {
    return A * Math.sin(k * x - omega * t + phase);
  },
};
