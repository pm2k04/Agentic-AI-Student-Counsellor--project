import stripe
import os
from dotenv import load_dotenv

load_dotenv()

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

def create_checkout_session(course):

    session = stripe.checkout.Session.create(

        payment_method_types=["card"],

        line_items=[{
            "price_data": {
                "currency": "inr",
                "product_data": {
                    "name": course.name,
                },
                "unit_amount": course.fees * 100,
            },
            "quantity": 1,
        }],

        mode="payment",

        success_url="http://localhost:3000/success",

        cancel_url="http://localhost:3000/cancel",

    )

    return session.url
