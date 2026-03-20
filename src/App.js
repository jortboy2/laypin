import { useState } from "react";

function App() {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const handleRun = async () => {
    if (!token || !fromDate || !toDate) {
      alert("Nhập đủ token + ngày");
      return;
    }

    setLoading(true);

    try {
      const url = `http://localhost:3001/apri/tiki/cads?fromDate=${fromDate}&toDate=${toDate}&token=${encodeURIComponent(token)}`;

      const response = await fetch(url);
      const blob = await response.blob();

      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "cards.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
      alert("Lỗi tải file");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Tool lấy thẻ Tiki</h2>
      <div>
        <p>Từ ngày:</p>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
      </div>

      <div>
        <p>Đến ngày:</p>
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>
      <div>
        <p>Token:</p>
        <input
          value={token}
          onChange={(e) => setToken(e.target.value)}
          style={{ width: "400px" }}
        />
      </div>

      <br />

      <button onClick={handleRun} disabled={loading}>
        {loading ? "Đang xử lý..." : "🚀 Chạy & tải Excel"}
      </button>
    </div>
  );
}

export default App;
