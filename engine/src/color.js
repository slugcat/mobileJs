/* ---------------- color progressions ---------------- */
// Lighter tint of a base RGB color at each step (step 0 = base color; each step moves 10% toward white).
function colorProgression(step, red, green, blue){
  const base = [red, green, blue], f = step * 0.1;
  return '#' + base.map(v => Math.max(0, Math.min(255, Math.round(v + (255 - v) * f))).toString(16).padStart(2, '0')).join('');
}

// dark green, each step lighter: parent < big child < small child (< its own children ...)
function green(step){
  return colorProgression(step, 12, 38, 24);
}
