import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency, receipt } = body;

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_YourKeyHere",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "YourSecretHere",
    });

    const order = await razorpay.orders.create({
      amount: amount || 34900,
      currency: currency || "INR",
      receipt: receipt || "order_001",
    });

    return new Response(JSON.stringify(order), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Payment order creation failed";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}