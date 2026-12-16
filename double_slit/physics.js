// Fentes de Young (modèle de Fraunhofer) — physique de l'app web. Unités SI, fonctions pures, sans DOM.
// Même modèle que sim.py (double_slit) ; vérifié par web_cases() dans `ck sims`.
// y : position sur l'écran, lam : longueur d'onde, d : distance entre les fentes,
// a : largeur d'une fente, L : distance fentes–écran (sin θ exact, sans petits angles).
const Physics = {
  sinTheta(y, L) {
    return y / Math.hypot(y, L);
  },
  // différence de marche δ = d sin θ
  pathDifference(y, d, L) {
    return d * Physics.sinTheta(y, L);
  },
  // différence de phase Δφ = 2π δ / λ
  phaseDifference(y, lam, d, L) {
    return 2 * Math.PI * Physics.pathDifference(y, d, L) / lam;
  },
  // facteur d'interférence cos²(π d sin θ / λ)
  interference(y, lam, d, L) {
    return Math.cos(Math.PI * d * Physics.sinTheta(y, L) / lam) ** 2;
  },
  // enveloppe de diffraction d'une fente (sin β / β)², β = π a sin θ / λ
  envelope(y, lam, a, L) {
    const b = Math.PI * a * Physics.sinTheta(y, L) / lam;
    return b === 0 ? 1 : (Math.sin(b) / b) ** 2;
  },
  // intensité relative des deux fentes, I / I_max
  intensity(y, lam, d, a, L) {
    return Physics.interference(y, lam, d, L) * Physics.envelope(y, lam, a, L);
  },
  // interfrange Δy = λ L / d (petits angles)
  fringeSpacing(lam, L, d) {
    return lam * L / d;
  },
  // position exacte de la frange brillante d'ordre m (d sin θ = m λ) ; NaN si |m λ / d| ≥ 1
  brightPosition(m, lam, d, L) {
    const s = m * lam / d;
    return Math.abs(s) < 1 ? L * Math.tan(Math.asin(s)) : NaN;
  },
  // couleur perçue d'une lumière monochromatique, [r, g, b] entre 0 et 1 (= coursekit.physics)
  wavelengthToRGB(nm) {
    const w = nm;
    if (w < 380 || w > 780) return [0.5, 0.5, 0.5];
    let r, g, b;
    if (w < 440) [r, g, b] = [-(w - 440) / 60, 0, 1];
    else if (w < 490) [r, g, b] = [0, (w - 440) / 50, 1];
    else if (w < 510) [r, g, b] = [0, 1, -(w - 510) / 20];
    else if (w < 580) [r, g, b] = [(w - 510) / 70, 1, 0];
    else if (w < 645) [r, g, b] = [1, -(w - 645) / 65, 0];
    else [r, g, b] = [1, 0, 0];
    const f = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : w > 700 ? 0.3 + 0.7 * (780 - w) / 80 : 1;
    return [r, g, b].map((x) => (x > 0 ? (x * f) ** 0.8 : 0));
  },
};
