export const supportConfig = {
  upiId: "rushadmahmed-1@oksbi",
  payeeName: "Rushad",
  qrImagePath: "/upi-qr.jpg",
};

export function buildUpiUrl() {
  const params = new URLSearchParams({
    pa: supportConfig.upiId,
    pn: supportConfig.payeeName,
    cu: "INR",
  });

  return `upi://pay?${params.toString()}`;
}
