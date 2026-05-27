import { useState } from "react";

import Navbar from "../Components/Layout/Navbar";

import Sidebar from "../Components/Layout/Sidebar";

import {
  Wallet,
  CreditCard,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function Fees() {

  /* CURRENT USER */

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  /* STATES */

  const [paidAmount, setPaidAmount] =
    useState(
      currentUser?.paidAmount || 20000
    );

  const [cardName, setCardName] =
    useState("");

  const [cardNumber, setCardNumber] =
    useState("");

  const [expiryDate, setExpiryDate] =
    useState("");

  const [cvv, setCvv] =
    useState("");

  const [paymentAmount, setPaymentAmount] =
    useState(5000);

  const totalFees = 35000;

  const balance =
    totalFees - paidAmount;

  /* PAYMENT */

  const handlePayment = () => {

    if (
      !cardName ||
      !cardNumber ||
      !expiryDate ||
      !cvv
    ) {

      alert(
        "Please Fill All Card Details"
      );

      return;

    }

    const updatedPaid =
      paidAmount + Number(paymentAmount);

    setPaidAmount(updatedPaid);

    /* UPDATE USER */

    const updatedUser = {

      ...currentUser,

      paidAmount: updatedPaid,

    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    /* UPDATE USERS */

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const updatedUsers =
      users.map((user) =>

        user.email === currentUser.email
          ? updatedUser
          : user

      );

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    /* CLEAR FORM */

    setCardName("");
    setCardNumber("");
    setExpiryDate("");
    setCvv("");

    alert(
      "Payment Successful"
    );

  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="lg:ml-64 w-full min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-6 pt-24 lg:pt-6">

          {/* HEADER */}

          <div className="bg-white p-8 rounded-3xl border border-gray-100 mb-10">

            <h1 className="text-4xl font-bold flex items-center gap-3">

              <Wallet size={35} />

              Student Fees

            </h1>

            <p className="text-gray-500 mt-3">

              Manage your student fees and payments.

            </p>

          </div>

          {/* STUDENT INFO */}

          <div className="bg-white p-8 rounded-3xl border border-gray-100 mb-10">

            <h2 className="text-2xl font-bold mb-6">

              Student Information

            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <p className="text-gray-500">

                  Full Name

                </p>

                <h3 className="text-xl font-bold">

                  {currentUser?.name}

                </h3>

              </div>

              <div>

                <p className="text-gray-500">

                  Student Number

                </p>

                <h3 className="text-xl font-bold">

                  {currentUser?.studentNumber}

                </h3>

              </div>

            </div>

          </div>

          {/* FEES CARDS */}

          <div className="grid md:grid-cols-3 gap-6 mb-10">

            {/* TOTAL */}

            <div className="bg-white p-8 rounded-3xl border border-gray-100">

              <h2 className="text-xl font-bold mb-4">

                Total Fees

              </h2>

              <h1 className="text-4xl font-bold">

                R{totalFees}

              </h1>

            </div>

            {/* PAID */}

            <div className="bg-white p-8 rounded-3xl border border-gray-100">

              <h2 className="text-xl font-bold mb-4">

                Amount Paid

              </h2>

              <h1 className="text-4xl font-bold text-green-600">

                R{paidAmount}

              </h1>

            </div>

            {/* BALANCE */}

            <div className="bg-white p-8 rounded-3xl border border-gray-100">

              <h2 className="text-xl font-bold mb-4">

                Outstanding Balance

              </h2>

              <h1 className="text-4xl font-bold text-red-600">

                R{balance}

              </h1>

            </div>

          </div>

          {/* PAYMENT FORM */}

          <div className="bg-white p-8 rounded-3xl border border-gray-100 mb-10">

            <h2 className="text-3xl font-bold mb-8">

              Make Payment

            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              {/* CARD HOLDER */}

              <div>

                <label className="font-semibold mb-2 block">

                  Card Holder Name

                </label>

                <input
                  type="text"
                  placeholder="Enter Card Holder Name"
                  value={cardName}
                  onChange={(e) =>
                    setCardName(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* CARD NUMBER */}

              <div>

                <label className="font-semibold mb-2 block">

                  Card Number

                </label>

                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* EXPIRY */}

              <div>

                <label className="font-semibold mb-2 block">

                  Expiry Date

                </label>

                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChange={(e) =>
                    setExpiryDate(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* CVV */}

              <div>

                <label className="font-semibold mb-2 block">

                  CVV

                </label>

                <input
                  type="password"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value)
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

              {/* PAYMENT */}

              <div className="md:col-span-2">

                <label className="font-semibold mb-2 block">

                  Payment Amount

                </label>

                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) =>
                    setPaymentAmount(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl"
                />

              </div>

            </div>

            {/* BUTTON */}

            <button
              onClick={handlePayment}
              className="mt-8 bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2"
            >

              <CreditCard size={20} />

              Pay Fees

            </button>

          </div>

          {/* STATUS */}

          <div className="bg-white p-8 rounded-3xl border border-gray-100">

            <h2 className="text-3xl font-bold mb-8">

              Payment Status

            </h2>

            <div className="flex items-center gap-4">

              {balance <= 0 ? (

                <>

                  <CheckCircle
                    size={35}
                    className="text-green-600"
                  />

                  <h3 className="text-2xl font-bold text-green-600">

                    Fees Fully Paid

                  </h3>

                </>

              ) : (

                <>

                  <AlertCircle
                    size={35}
                    className="text-red-600"
                  />

                  <h3 className="text-2xl font-bold text-red-600">

                    Outstanding Balance:
                    {" "}
                    R{balance}

                  </h3>

                </>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Fees;