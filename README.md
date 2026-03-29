HERE IS THE OVERVIEW OF PROJECT(JS IMPLEMENTATION)
Implemented a turn-based system using a turn variable to alternate between players (X and O).
Used event bubbling by attaching a single addEventListener to the parent container of all grid boxes.
Updated each box dynamically using event.target.textContent based on the current player’s turn.
Maintained a predefined list of winning combinations to evaluate game outcomes.
Created a tracking array to store the state of each box (empty or filled with X/O).
Prevented overwriting moves by checking if a box is already filled before allowing a new move.
Implemented a check function to verify winning conditions after every move.
Used a move counter to detect draw situations when all boxes are filled and no winner is found.
Disabled further interactions after a win using removeEventListener.
Added a restart feature that resets:
   .Game state array
   .Turn and move counter
   .UI (clears all boxes)
   .Event listeners for a fresh game
