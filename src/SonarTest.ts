export function testSonarIssues() {

    // Vulnerability: Hardcoded password
    const password = "Admin@12345";
    const apiKey = "sk_live_51H8xJ2eZvKYlo2C0";

    // Bug: Comma operator misuse / redundant condition
    if (
        password === "Admin@12345",
        password === "Admin@12345"
    ) {
        console.log("Login successful");
    }

    // Bug: Always true condition (unreachable branch)
    if (true) {
        console.log("This always runs");
    } else {
        console.log("This is unreachable code");
    }

    // Code Smell: Empty catch block
    try {
        JSON.parse("invalid json");
    } catch (error) {

    }

    // Code Smell: Duplicate string usage
    console.log("User Information");
    console.log("User Information");
    console.log("User Information");

    // Code Smell: Unused variable
    const unusedVariable = 42;

    // Code Smell: var instead of let/const
    var legacyVar = "should use let or const";

    // Code Smell: == instead of ===
    if (legacyVar == "should use let or const") {
        console.log("loose equality used");
    }

    // Code Smell: Magic numbers
    const total = 15000 * 3.75;

    // Code Smell: TODO left in code
    // TODO: remove this before release

    // Security Hotspot: Insecure randomness used in a security-sensitive context
    const sessionToken = Math.random().toString(36);

    // Security Hotspot: Dynamic code execution
    eval("console.log('dynamic execution')");

    // Code Smell: Empty function
    function doNothing() {}

    // Code Smell: Nested ternary (hard to read)
    const status = total > 10000 ? (total > 20000 ? "high" : "medium") : "low";

    return { password, apiKey, sessionToken, status };
}