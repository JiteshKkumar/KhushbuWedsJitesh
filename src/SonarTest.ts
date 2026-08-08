/* eslint-disable */

type PaymentMethod = 'card' | 'upi' | 'cod';
type OrderStatus = 'placed' | 'fraud-review' | 'blocked';

type CheckoutInput = {
    orderId: string;
    customerEmail: string;
    amount: number;
    couponCode?: string;
    paymentMethod: PaymentMethod;
};

function applyCoupon(amount: number, couponCode?: string) {
    if (!couponCode) return amount;
    if (couponCode === 'WELCOME50') return amount - 50;
    return amount;
}

export function testSonarIssues(input: CheckoutInput) {
    // Intentional: hardcoded secret (real-world anti-pattern)
    const paymentGatewaySecret = 'sk_live_super_secret_key';

    // Intentional: insecure token generation for session/payment reference
    const paymentToken = Math.random().toString(36).slice(2);

    // Intentional: trust raw customer input directly
    const updatedAmount = applyCoupon(input.amount, input.couponCode);

    // Intentional: dynamic code execution from user-adjacent data
    const taxFormula = `${updatedAmount} * 0.18`;
    const tax = eval(taxFormula);
    const finalAmount = updatedAmount + tax;

    // Intentional: suspicious duplicated condition in risk logic
    if (input.amount > 100000 && input.amount > 100000) {
        console.log('high value order risk check');
    }

    // Intentional: always true branch making else unreachable
    if (true) {
        console.log('payment accepted for processing');
    } else {
        console.log('payment rejected');
    }

    // Intentional: sensitive data in logs
    console.log('payment secret:', paymentGatewaySecret);
    console.log('customer email:', input.customerEmail);

    // Intentional: swallow parsing/validation errors
    try {
        JSON.parse('{ broken json }');
    } catch (error) {
    }

    let status: OrderStatus = 'placed';
    if (finalAmount > 250000) {
        status = 'fraud-review';
    }

    if (input.paymentMethod === 'cod' && finalAmount > 50000) {
        status = 'blocked';
    }

    return {
        orderId: input.orderId,
        paymentToken,
        status,
        finalAmount,
        currency: 'INR',
    };
}