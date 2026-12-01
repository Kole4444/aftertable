# AfterTable — Campus event reuse planner

**Pack up. Pass on.** AfterTable helps campus event staff match unused folders, badges, notebooks and bags to recipients before their pickup windows close. It is a self-contained Rethinking Waste prototype; all starter data are fictional.

## Run

Extract the source files and open `index.html` in a recent browser. Or run `python3 -m http.server 8080` in this folder and open `http://localhost:8080/`. No dependencies, backend or account are needed. Use **Reset example** to restore the sample. Browser-local storage is optional.

## Try a quick walkthrough

1. The sample contains 49 units. With no extra delay, 32 are matched and 17 need follow-up. Expand the browser window or scroll to see all handoffs and recipient capacities.
2. Move the extra packing delay slider to four hours. The plan changes to 27 matched and 22 needing follow-up.
3. Add five reusable tote bags ready at hour zero. At four hours’ delay, the plan splits them across the Swap Shelf and Maker Studio and matches 32 out of 54 units.
4. Export the handoff and exceptions checklist with **Export plan CSV**.

## How it works

`src/plan.js` is a deterministic, side-effect-free allocator. It prioritizes the latest-ready batches within the model and uses the earliest compatible pickup cutoff for each split allocation. Each material has independent recipient capacities, and damaged stock is not routed. If a recipient can accept a later-ready batch, it can also accept any earlier-ready batch of the same material; that nested eligibility is what makes the greedy strategy suitable here. This is not route optimization. The app never marks a matched unit as collected and never assumes a failed match should be landfilled. `node test.cjs` tests the core planner, including stock conservation, cutoff behavior, capacity limits and exclusion of damaged stock.

## What a pilot would measure

Compare similar events using the current teardown process versus AfterTable. Record the share of reusable units recipients actually collect within 48 hours, the number left without a route, and coordinator time. Record pickup acknowledgements separately so estimated matches never become claimed diversion. A pilot would need real recipient capacity updates, time to travel, and a fallback contact for missed pickups.

## Disclosure

Generated with AI assistance, including code, draft copy and synthetic demo narration. Scenario figures are simulated, not measurements of actual diversion or claims about a real campus. No established partnership or pilot is represented.
