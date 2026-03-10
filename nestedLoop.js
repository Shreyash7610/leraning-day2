// Outer loop starts from 1 and increases by 10 each time
// This controls the starting number of each group
for (let a = 1; a <= 100; a += 10) {

    // Inner loop prints numbers from 'a' up to 'a + 9'
    // Example: if a = 1, it prints 1 to 10
    for (let b = a; b < a + 10; b++) {

        // Print the current value of b
        console.log(b);
    }

    // Print a line break between groups for better readability
    console.log("----");
}