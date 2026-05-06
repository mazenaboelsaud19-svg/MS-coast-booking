import { useState } from "react";

function MSCoast() {
  const COMPANY_NAME = "MS Coast";
  const whatsappNumber = "201278163456";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  // بيانات الشاليه
  const chalet = {
    name: "شاليه رقم 1",
    booked: [{ from: "2026-06-10", to: "2026-06-15" }],
  };

  // حساب عدد الليالي
  const nights =
    fromDate && toDate
      ? Math.round(
          (new Date(toDate) - new Date(fromDate)) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  // رسالة واتساب
  const sendWhatsApp = () => {
    const msg =
      `${COMPANY_NAME}%0A` +
      `الاسم: ${name}%0A` +
      `الموبايل: ${phone}%0A` +
      `الشاليه: ${chalet.name}%0A` +
      `من: ${fromDate}%0A` +
      `إلى: ${toDate}%0A` +
      `عدد الليالي: ${nights}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${msg}`,
      "_blank"
    );
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h1>{COMPANY_NAME}</h1>

      {/* اسم الشاليه */}
      <h3>{chalet.name}</h3>

      <input
        placeholder="اسم العميل"
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="رقم الموبايل"
        onChange={(e) => setPhone(e.target.value)}
      />
      <br />

      <label>بداية الحجز</label>
      <input type="date" onChange={(e) => setFromDate(e.target.value)} />
      <br />

      <label>نهاية الحجز</label>
      <input type="date" onChange={(e) => setToDate(e.target.value)} />
      <br />

      {/* عدد الليالي */}
      {nights > 0 && <p>عدد الليالي: {nights}</p>}

      {!confirmed ? (
        <button
          onClick={() => {
            if (!name || !phone || !fromDate || !toDate) {
              alert("من فضلك املأ كل البيانات");
              return;
            }
            setConfirmed(true);
          }}
        >
          تأكيد الحجز
        </button>
      ) : (
        <button onClick={sendWhatsApp}>
          احجز عبر واتساب
        </button>
      )}
    </div>
  );
}

export default MSCoast;