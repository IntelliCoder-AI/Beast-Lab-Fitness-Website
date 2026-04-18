import { NextRequest, NextResponse } from "next/server";

// POST /api/stripe/checkout — Create a Stripe Checkout Session
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { plan, billing, email } = body;

    // In demo mode, return a mock checkout URL
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({
        url: "/auth/signup?demo=true",
        message: "Demo mode — Stripe not configured. Redirecting to sign up.",
      });
    }

    // Production: Create actual Stripe checkout session
    const { stripe, PLAN_PRICES } = await import("@/lib/stripe");
    const priceId =
      PLAN_PRICES[plan as keyof typeof PLAN_PRICES]?.[
        billing as keyof (typeof PLAN_PRICES)["starter"]
      ];

    if (!priceId) {
      return NextResponse.json({ error: "Invalid plan or billing cycle" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: email || undefined,
      success_url: `${req.nextUrl.origin}/dashboard?success=true`,
      cancel_url: `${req.nextUrl.origin}/#pricing`,
      metadata: { plan, billing },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
