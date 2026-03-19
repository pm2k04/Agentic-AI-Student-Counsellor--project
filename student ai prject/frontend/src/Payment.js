import React from "react";
import API from "./api";

function Payment() {

          const handlePayment = async () => {

                    try {

                              const res = await API.post("/book-session");

                              alert("Payment started");

                              console.log(res.data);

                    } catch (error) {

                              alert("Payment error");

                    }
          };

          return (

                    <div className="container mt-4">

                              <button
                                        className="btn btn-success"
                                        onClick={handlePayment}
                              >
                                        Book Counselling Session ₹500
                              </button>

                    </div>
          );
}

export default Payment;
