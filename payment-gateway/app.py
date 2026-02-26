import re
import uuid
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint."""
    return jsonify({"status": "healthy", "service": "Payment Gateway"})


@app.route("/payment/charge", methods=["POST"])
def charge():
    """Process a payment charge.
    
    Accepts: amount, card_number, expiry, cvv, currency
    Returns: transaction result with success status
    """
    data = request.get_json()
    if not data:
        return jsonify({"success": False, "message": "No data provided"}), 400

    amount = data.get("amount")
    card_number = str(data.get("card_number", ""))
    expiry = data.get("expiry", "")
    cvv = str(data.get("cvv", ""))
    currency = data.get("currency", "USD")

    # Validate amount
    try:
        amount_value = float(amount)
    except (TypeError, ValueError):
        return jsonify({"success": False, "message": "Invalid amount"}), 400

    if amount_value <= 0:
        return jsonify({"success": False, "message": "Invalid amount"}), 400

    # Validate card number (16 digits)
    if not re.match(r"^\d{16}$", card_number.replace(" ", "")):
        return jsonify({"success": False, "message": "Invalid card number (must be 16 digits)"}), 400

    # Validate expiry (MM/YY format) and ensure it's not in the past
    if not re.match(r"^\d{2}/\d{2}$", expiry):
        return jsonify({"success": False, "message": "Invalid expiry format (use MM/YY)"}), 400
    from datetime import date
    exp_month, exp_year = int(expiry[:2]), 2000 + int(expiry[3:])
    today = date.today()
    if (exp_year, exp_month) < (today.year, today.month):
        return jsonify({"success": False, "message": "Card has expired"}), 400

    # Validate CVV (3-4 digits)
    if not re.match(r"^\d{3,4}$", cvv):
        return jsonify({"success": False, "message": "Invalid CVV (must be 3-4 digits)"}), 400

    transaction_id = str(uuid.uuid4())
    return jsonify({
        "success": True,
        "transaction_id": transaction_id,
        "amount": amount_value,
        "currency": currency,
        "message": "Payment authorized successfully",
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8001, debug=False)
