/* Grip test checklist: counts checked boxes and gives plain guidance. Nothing is stored or sent. */
(function () {
  "use strict";
  var f = document.getElementById("gripcheck");
  if (!f) { return; }
  var out = document.getElementById("gc-out");
  var boxes = f.querySelectorAll('input[type="checkbox"]');
  function run() {
    var n = 0, i;
    for (i = 0; i < boxes.length; i++) { if (boxes[i].checked) { n++; } }
    var total = boxes.length, msg;
    if (n === 0) {
      msg = "Check the boxes above to see what your answers suggest.";
    } else if (n === total) {
      msg = n + " of " + total + " checked. Your hands handled every test today. Most control styles may work for you, but test again on a stiff morning before you decide.";
    } else if (n >= total - 2) {
      msg = n + " of " + total + " checked. Most tests were comfortable. Look at the boxes you left empty: those are the controls to ask about by name before you order.";
    } else if (n >= 3) {
      msg = n + " of " + total + " checked. Several tasks were hard. Put long levers, large raised buttons and a hand shower with its own on/off button at the top of your list, and ask an occupational therapist to review your choice.";
    } else {
      msg = n + " of " + total + " checked. Many hand tasks were hard today. Talk with your doctor or an occupational therapist before choosing a tub, and ask about lever controls, a preset temperature valve and help with bath time.";
    }
    out.textContent = msg;
  }
  f.addEventListener("change", run);
  run();
})();
