"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    merchantName: "",
    date: "",
    totalAmount: "",
    currency: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [receipts, setReceipts] = useState([]);

  useEffect(() => {
    const savedReceipts =
      JSON.parse(localStorage.getItem("receipts")) || [];

    setReceipts(savedReceipts);
  }, []);

  const handleExtract = async () => {
  if (!file) {
    alert("Please upload a receipt image first.");
    return;
  }

  setLoading(true);
  setSuccess(false);

  try {
    const formData = new FormData();
    formData.append("receipt", file);

    const res = await fetch("/api/extract", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    console.log(data);

    setForm({
      merchantName: data.merchantName || "",
      date: data.date || "",
      totalAmount: data.totalAmount || "",
      currency: data.currency || "",
    });
  } catch (error) {
    console.error(error);
    alert("Failed to extract receipt data.");
  } finally {
    setLoading(false);
  }
};

  const handleSubmit = () => {
    const newReceipt = {
      id: Date.now(),
      ...form,
    };

    const updatedReceipts = [newReceipt, ...receipts];

    setReceipts(updatedReceipts);

    localStorage.setItem(
      "receipts",
      JSON.stringify(updatedReceipts)
    );

    setSuccess(true);

    setForm({
      merchantName: "",
      date: "",
      totalAmount: "",
      currency: "",
    });

    setFile(null);
  };

  const handleDelete = (id) => {
    const filteredReceipts = receipts.filter(
      (receipt) => receipt.id !== id
    );

    setReceipts(filteredReceipts);

    localStorage.setItem(
      "receipts",
      JSON.stringify(filteredReceipts)
    );
  };

  return (
    <main className="page">
      <div className="card">
        <h1>Receipt-to-Form Auto-Fill</h1>

        <p className="subtitle">
          Upload a receipt image and extract receipt
          information using AI.
        </p>

        <div className="uploadBox">
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          {file && (
            <p className="fileName">
              Selected: {file.name}
            </p>
          )}
        </div>

        <button
          className="primaryBtn"
          onClick={handleExtract}
          disabled={loading}
        >
          {loading
            ? "Extracting..."
            : "Extract Receipt"}
        </button>

        <div className="formSection">
          <label>Merchant Name</label>

          <input
            value={form.merchantName}
            onChange={(e) =>
              setForm({
                ...form,
                merchantName: e.target.value,
              })
            }
            placeholder="Merchant name"
          />

          <label>Date</label>

          <input
            value={form.date}
            onChange={(e) =>
              setForm({
                ...form,
                date: e.target.value,
              })
            }
            placeholder="YYYY-MM-DD"
          />

          <label>Total Amount</label>

          <input
            value={form.totalAmount}
            onChange={(e) =>
              setForm({
                ...form,
                totalAmount: e.target.value,
              })
            }
            placeholder="0.00"
          />

          <label>Currency</label>

          <input
            value={form.currency}
            onChange={(e) =>
              setForm({
                ...form,
                currency: e.target.value,
              })
            }
            placeholder="MYR"
          />
        </div>

        <button
          className="submitBtn"
          onClick={handleSubmit}
        >
          Submit Extracted Data
        </button>

        {success && (
          <div className="successBox">
            Receipt submitted successfully!
          </div>
        )}

        <div className="historySection">
          <h2>Receipt History</h2>

          {receipts.length === 0 ? (
            <p className="emptyText">
              No receipts submitted yet.
            </p>
          ) : (
            receipts.map((receipt) => (
              <div
                className="receiptCard"
                key={receipt.id}
              >
                <div>
                  <h3>
                    {receipt.merchantName}
                  </h3>

                  <p>
                    Date: {receipt.date}
                  </p>

                  <p>
                    Total:{" "}
                    {receipt.currency}{" "}
                    {receipt.totalAmount}
                  </p>
                </div>

                <button
                  className="deleteBtn"
                  onClick={() =>
                    handleDelete(receipt.id)
                  }
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}