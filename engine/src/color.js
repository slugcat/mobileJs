/* ---------------- color progressions ---------------- */
function colorRamp(step, maxSteps, fromRgb, toRgb){
  const f = Math.max(0, Math.min(1, step / maxSteps));
  return '#' + fromRgb.map((v, i) =>
    Math.round(v + (toRgb[i] - v) * f).toString(16).padStart(2, '0')
  ).join('');
}

// dark green, each step lighter: parent < big child < small child (< its own children ...)
function green(step, maxSteps){
  return colorRamp(step, maxSteps, [12, 38, 24], [130, 255, 190]);
}

// dark blue, each step lighter: parent < big child < small child (< its own children ...)
function blue(step, maxSteps){
  return colorRamp(step, maxSteps, [7, 18, 90], [170, 170, 255]);
}
