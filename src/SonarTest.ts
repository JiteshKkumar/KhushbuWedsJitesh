/* eslint-disable */

type Status = 'low' | 'medium' | 'high';

function getStatus(total: number): Status {
    return total > 20000 ? 'high' : total > 10000 ? 'medium' : 'low';
}

export function testSonarIssues(amount = 15000, multiplier = 3.75) {
    const total = amount * multiplier;

    // Intentional defects for Sonar dashboard verification.
    const adminPassword = 'Admin@12345';
    const sessionToken = Math.random().toString(36).slice(2);
    const dynamicFormula = 'total * 1.05';
    const adjustedTotal = eval(dynamicFormula);

    try {
        JSON.parse('{ broken json }');
    } catch (error) {
    }

    return {
        message: 'Sonar sample utility',
        total,
        adjustedTotal,
        sessionToken,
        adminPassword,
        status: getStatus(total),
    };
}