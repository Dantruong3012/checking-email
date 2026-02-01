import { useState } from 'react';
import './App.css'; // File CSS mặc định của Vite (nếu có)

function App() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Hàm xử lý gọi API
    const handleCheckEmail = async () => {
        // 1. Validate sơ bộ ở client trước
        if (!email) {
            setMessage("Vui lòng nhập email trước khi kiểm tra!");
            return;
        }

        setLoading(true);
        setMessage(""); // Reset thông báo cũ

        try {
            // 2. Tạo URL với Query Param (phù hợp với @RequestParam ở Java)
            // encodeURIComponent giúp xử lý các ký tự đặc biệt trong email nếu có
            const apiUrl = `http://localhost:8080/email-checking/application/checking-email?email=${encodeURIComponent(email)}`;

            // 3. Gọi API với method GET
            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            // 4. Lấy kết quả trả về (text)
            const data = await response.text();

            if (response.ok) {
                // Backend trả về 200 OK
                setMessage(`Kết quả: ${data}`);
            } else {
                // Backend trả về lỗi (400, 500...)
                setMessage(`Lỗi từ server: ${response.status} - ${response.statusText}`);
            }

        } catch (error) {
            console.error("Lỗi kết nối:", error);
            setMessage("Không thể kết nối đến Backend (Hãy kiểm tra xem server Java đã chạy chưa?)");
        } finally {
            // Luôn chạy sau khi xong (để tắt trạng thái loading)
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
            <h1>Checking Email App</h1>
            <p>Nhập email của bạn để kiểm tra tính hợp lệ.</p>

            <div style={{ margin: '20px auto', maxWidth: '400px', display: 'flex', gap: '10px' }}>
                <input
                    type="email"
                    placeholder="Ví dụ: dantruong@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCheckEmail()} // Bấm Enter cũng chạy
                    style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '6px',
                        border: '1px solid #ccc',
                        fontSize: '16px'
                    }}
                />

                <button
                    onClick={handleCheckEmail}
                    disabled={loading}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: loading ? '#95a5a6' : '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        transition: 'background 0.3s'
                    }}
                >
                    {loading ? 'Đang check...' : 'Kiểm tra'}
                </button>
            </div>

            {/* Khu vực hiển thị kết quả */}
            {message && (
                <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    backgroundColor: message.includes("hợp lệ") || message.includes("true") ? '#d4edda' : '#f8d7da',
                    color: message.includes("hợp lệ") || message.includes("true") ? '#155724' : '#721c24',
                    border: '1px solid',
                    borderColor: message.includes("hợp lệ") || message.includes("true") ? '#c3e6cb' : '#f5c6cb',
                    borderRadius: '6px',
                    maxWidth: '500px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    <strong>{message}</strong>
                </div>
            )}
        </div>
    );
}

export default App;