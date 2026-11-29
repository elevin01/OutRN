// Where each kind of motion runs. app/globals.css lays the page out under the same
// queries, written out in full, and a test checks that the two files agree.

/** Any motion that is driven by script: off for reduced motion and without scripting. */
export const motionQuery = "(prefers-reduced-motion:no-preference) and (scripting:enabled)";

/** The three-taps scene, pinned: a window wide and tall enough to hold it beside the list. */
export const sceneWideQuery = "(min-width:921px) and (min-height:600px) and (prefers-reduced-motion:no-preference) and (scripting:enabled)";

/** The three-taps scene on a phone or a narrow window: the phone sticks while the steps scroll past. */
export const sceneNarrowQuery = "(max-width:920px) and (min-height:560px) and (prefers-reduced-motion:no-preference) and (scripting:enabled)";
