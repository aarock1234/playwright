const message = Buffer.from('Ready ✓');
process.stdout.write(message.subarray(0, -1));
// Make the two writes reach the runner in separate chunks.
setTimeout(() => process.stdout.write(message.subarray(-1)), 250);
process.stdin.resume();
