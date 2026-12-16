// Wave superposition — physics of the web app. Pure functions, no DOM.
// Same model as sim.py (pulse_superposition); checked by web_cases() in `ck sims`.
// Units are the caller's: sim.py uses m and s, the app uses arbitrary units.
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
