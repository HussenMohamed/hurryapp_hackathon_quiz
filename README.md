### Algorithm (Pseudo Code)
1. Find maximum frame number in input array
   - Loop through frames and keep track of highest number
   
2. Create boolean array to mark present frames
   - Array size = maxFrame + 1
   - Set all values to false initially
   
3. Mark received frames as present
   - For each frame in input: present[frame] = true
   
4. Find gaps by scanning the boolean array
   - Loop from 1 to maxFrame
   - When find missing frame: start new gap
   - When find present frame: end current gap
   
5. Calculate results
   - Count total missing frames from all gaps
   - Find longest gap by comparing gap sizes
