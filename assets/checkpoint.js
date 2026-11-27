/* Checkpoint widget — interactive in-page quiz with instant feedback.
   No external dependencies. Load alongside styles.css in every lesson.

   Markup contract (in the lesson HTML):
   <section class="checkpoint" id="checkpoint">
     <h3>Checkpoint</h3>
     <div class="q" data-answer="0">
       <p class="prompt">Which party approves the payment?</p>
       <button class="opt" data-index="0">The issuer</button>
       <button class="opt" data-index="1">The acquirer</button>
     </div>
     <!-- more .q blocks ... -->
   </section>

   `data-answer` on each `.q` is the 0-based index of the correct `.opt`.
   Clicking an option reveals correct/incorrect inline and locks the
   question; a running score is shown at the bottom.
*/
(function () {
  "use strict";

  function wire(section) {
    var questions = section.querySelectorAll(".q");
    var answered = 0;
    var correct = 0;
    var scoreEl = document.createElement("p");
    scoreEl.className = "score";
    scoreEl.setAttribute("aria-live", "polite");
    section.appendChild(scoreEl);

    function paint() {
      scoreEl.textContent = "Score: " + correct + " / " + questions.length;
    }
    paint();

    questions.forEach(function (q, qi) {
      var answer = parseInt(q.getAttribute("data-answer"), 10);
      var opts = q.querySelectorAll(".opt");
      var feedback = document.createElement("p");
      feedback.className = "feedback";
      q.appendChild(feedback);

      opts.forEach(function (opt) {
        opt.addEventListener("click", function () {
          if (q.getAttribute("data-locked") === "true") return; // already answered
          q.setAttribute("data-locked", "true");
          var idx = parseInt(opt.getAttribute("data-index"), 10);
          var isCorrect = idx === answer;

          // reveal correct answer even if wrong
          opts.forEach(function (o) {
            o.setAttribute("disabled", "disabled");
            var oi = parseInt(o.getAttribute("data-index"), 10);
            if (oi === answer) o.classList.add("correct");
            else if (oi === idx && !isCorrect) o.classList.add("incorrect");
          });

          answered += 1;
          if (isCorrect) correct += 1;
           feedback.textContent = (isCorrect ? "Correct. " : "Not quite. ") +
             (q.getAttribute("data-explanation") || "See the correct answer above.");
          feedback.className = "feedback " + (isCorrect ? "good" : "bad");
          paint();
        });
      });
    });
  }

  function init() {
    var sections = document.querySelectorAll(".checkpoint");
    sections.forEach(wire);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
