/* Mobile specification: pure data, no engine code.
   Schema is documented at the top of engine/src/schema.js.

   Same layout and look as leafSpineUpMobile, but every shape is an 'egg' (rounded ends; the end nearer
   the widest point, 1/4 of the way along, is the broad, flatter one). Each child is 10% more elongated
   than its parent: its length-to-width ratio (aspect) is 1.1 x its parent's, so the eggs get slimmer
   with each level. Each egg is bent so the crest of the bend (the spine) runs exactly along the line
   between its ends (bendAxis: 0), and rolled 90 deg so that line is horizontal: broad end on the left,
   narrow end on the right.
   Each child is smaller than its parent and hangs by a string from one end:

     L0
     |-- L01   (large, terminal)  from L0's broad end
     '-- L02   (small)            from L0's narrow end
         |-- L021  (large, terminal) from L02's broad end
         '-- L022  (small)           from L02's narrow end
             |-- L0221 (large, terminal) from L022's broad end
             '-- L0222 (small, terminal) from L022's narrow end
   (L0222 has no children.) */

const shapeMat = {
  material: 'balsa',
  grade: 'medium',
  thicknessMm: 1.588,      // 1/16" sheet
  layers: 2,               // 2 layers glued with PVA to hold curve
  crossGrainLayers: false,
  glueType: 'pva',
  warmWetBent: true,
  grainAngleDeg: 90,
  holeReinforced: true,    // CA-hardened pinholes
  minEdgeMarginMm: 3.0,
  finishCoatGPerM2: 60     // spray-painted opaque (sealer + colour coats) to hide the grain
};

const rodMat = {
  material: 'pine',
  diameterMm: 3.175,       // 1/8" dowel
  attachmentMethod: 'groove_tied',
  maxDeflectionRatio: 0.01
};

const threadMat = {
  material: 'cotton_glace', // or 'nylon_monofilament' with diameterMm: 0.14 (2 lb test)
  diameterMm: 0.25,
  safetyFactor: 4.0
};

(function(){
  const BEND_TOP = 1.0;
  const BEND_BOT = 1.25;
  const BASE_TILT = 16; // tilt deg of top shape
  const TILT = 15; // BASE_TILT plus tilt deg per level
  const WIDEST = 0.333; // widest point, as a fraction of the end-to-end length in from the broad (+y) end
  const ASPECT0 = 1/0.825; // length/width of L0 (the default egg proportions)
  const ASPECT_STEP = 1.1; // each child's length/width is this much more than its parent's

  // dark green, each step lighter: parent < big child < small child (< its own children ...)
  function green(step){
    const base = [12,38,24], f = step*0.1;
    return '#' + base.map(v=>Math.round(v+(255-v)*f).toString(16).padStart(2,'0')).join('');
  }
  const FAT = 0.7, TIP = 0.55;   // child size as a fraction of its parent
  // level 0 = L0 (hangs level); each level down is tilted TILT deg more than its parent
  // and is 10% more elongated (aspect).
  // orientation 90 = broad end left; a negative slope raises the broad (left) end.
  // bendAxis: 0 = curves across local x, so the crest of the bend is the local y axis,
  // the line from the narrow end to the broad end.
  // stringLen = length of the string this egg hangs from (its incoming string), simulator units.
  function egg(id, level, size, color, stringLen, kids){
    const bend = BEND_TOP + (BEND_BOT - BEND_TOP) * (level / 3);
    return { id:id, type:'shape', shape:'egg', widest:WIDEST, aspect:ASPECT0 * Math.pow(ASPECT_STEP, level),
             size:size, color:color, string:stringLen,
             orientation:90, targetSlope:-BASE_TILT + -TILT*level, bend:bend, bendAxis:0,
             children:kids };
  }

  const FAT_ATTACH = 0.90; // inset 5% of total egg length (0.10*s) from the broad end
  const TIP_ATTACH = -0.82; // inset 9% of total egg length (0.18*s) from the narrow end
  // where a child hangs on its parent; the string length lives on the child (see egg)
  const fat = (s, node) => ({ at:[0, s * FAT_ATTACH], node:node });
  const tip = (s, node) => ({ at:[0, s * TIP_ATTACH], node:node });

  const s0 = 100, s01 = s0*FAT, s02 = s0*TIP;
  const s021 = s02*FAT, s022 = s02*TIP;
  const s0221 = s022*FAT, s0222 = s022*TIP;

  window.MOBILE = {
    title: `egg shapes curved down, classic proportions widest at ${WIDEST} from broad end), curve axis along length, shades of green`,
    buildSheet: true,
    hideJoints: true,   // no dots where strings meet eggs
    mmPerUnit: 2.0,
    root: egg('L0', 0, s0, green(0), 60, [
      fat(s0, egg('L01', 1, s01, green(1), 110, [])),
      tip(s0, egg('L02', 1, s02, green(2), 60, [
        fat(s02, egg('L021', 2, s021, green(3), 100, [])),
        tip(s02, egg('L022', 2, s022, green(4), 60, [
          fat(s022, egg('L0221', 3, s0221, green(5), 60, [])),
          tip(s022, egg('L0222', 3, s0222, green(6), 60, []))
        ]))
      ]))
    ])
  };
})();
