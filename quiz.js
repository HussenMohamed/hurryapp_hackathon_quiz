function findMissingRanges(frames) {
  let maxFrame = 0;
  for (let i = 0; i < frames.length; i++) {
    if (frames[i] > maxFrame) {
      maxFrame = frames[i];
    }
  }

  let present = new Array(maxFrame + 1).fill(false);

  for (let i = 0; i < frames.length; i++) {
    present[frames[i]] = true;
  }

  let gaps = [];
  let gapStart = -1;

  for (let i = 1; i <= maxFrame; i++) {
    if (!present[i]) {
      if (gapStart === -1) {
        gapStart = i;
      }
    } else {
      if (gapStart !== -1) {
        gaps.push([gapStart, i - 1]);
        gapStart = -1;
      }
    }
  }

  if (gapStart !== -1) {
    gaps.push([gapStart, maxFrame]);
  }

  let longestGap = [];
  let maxGapSize = 0;
  let totalMissing = 0;

  for (let i = 0; i < gaps.length; i++) {
    let gapSize = gaps[i][1] - gaps[i][0] + 1;
    totalMissing += gapSize;

    if (gapSize > maxGapSize) {
      maxGapSize = gapSize;
      longestGap = gaps[i];
    }
  }

  return {
    gaps: gaps,
    longest_gap: longestGap,
    missing_count: totalMissing,
  };
}

let testFrames = [1, 2, 3, 5, 6, 10, 11, 16];
console.log("Input:", testFrames);
console.log("Output:", findMissingRanges(testFrames));

console.log("\n--- Additional Tests ---");

console.log("Test 1 - No gaps:", findMissingRanges([1, 2, 3, 4, 5]));

console.log("Test 2 - Big gap:", findMissingRanges([1, 10]));

console.log("Test 3 - Single frame:", findMissingRanges([5]));

console.log("Test 4 - Unordered:", findMissingRanges([3, 1, 7, 5]));
