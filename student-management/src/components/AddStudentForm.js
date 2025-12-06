// ======== Bài 2: Bước 2 - Tạo component riêng cho Form thêm học sinh ========
import { useState } from 'react';
import axios from 'axios';

function AddStudentForm({ onStudentAdded }) {
  // ======== Bài 2: Bước 2 - State để quản lý form thêm học sinh ========
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  // ======== Kết thúc Bài 2: Bước 2 ========

  // ======== Bài 2: Bước 3 - Gửi yêu cầu thêm học sinh từ Frontend ========
  const handleAddStudent = (e) => {
    e.preventDefault(); // Ngăn form reload trang
    
    // Tạo object học sinh mới từ dữ liệu form
    const newStu = { 
      name, 
      age: Number(age), 
      class: stuClass 
    };
    
    // Gửi POST request đến API backend
    axios.post('http://localhost:5001/api/students', newStu)
      .then(res => {
        console.log("Đã thêm:", res.data);
        
        // Gọi callback để cập nhật danh sách ở component cha
        onStudentAdded(res.data);
        
        // Xóa nội dung form sau khi thêm thành công
        setName("");
        setAge("");
        setStuClass("");
        
        // ======== Bài 2: Bước 4 - Hiển thị thông báo thành công ========
        setSuccessMessage("✓ Thêm học sinh thành công!");
        // Tự động ẩn thông báo sau 3 giây
        setTimeout(() => setSuccessMessage(""), 3000);
        // ======== Kết thúc Bài 2: Bước 4 ========
      })
      .catch(err => {
        console.error("Lỗi khi thêm:", err);
        alert("Lỗi khi thêm học sinh. Vui lòng kiểm tra lại!");
      });
  };
  // ======== Kết thúc Bài 2: Bước 3 ========

  // ======== Bài 2: Bước 2 - Render giao diện Form ========
  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
      padding: '30px',
      borderRadius: '15px',
      marginBottom: '30px',
      border: '2px solid #667eea30',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
    }}>
      <h2 style={{
        fontSize: '1.6em',
        color: '#333',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        ➕ Thêm Học sinh Mới
      </h2>

      {/* Hiển thị thông báo thành công */}
      {successMessage && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '15px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '2px solid #c3e6cb',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          animation: 'slideIn 0.3s ease'
        }}>
          ✅ {successMessage}
        </div>
      )}
      
      <form onSubmit={handleAddStudent} style={{
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <input
          type="text"
          placeholder="👤 Họ tên"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={{
            padding: '12px 15px',
            flex: '1',
            minWidth: '200px',
            borderRadius: '10px',
            border: '2px solid #ddd',
            fontSize: '1em',
            transition: 'all 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)';
          }}
          onBlur={e => {
            e.target.style.borderColor = '#ddd';
            e.target.style.boxShadow = 'none';
          }}
        />
        <input
          type="number"
          placeholder="🎂 Tuổi"
          value={age}
          onChange={e => setAge(e.target.value)}
          required
          min="1"
          max="100"
          style={{
            padding: '12px 15px',
            width: '120px',
            borderRadius: '10px',
            border: '2px solid #ddd',
            fontSize: '1em',
            transition: 'all 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)';
          }}
          onBlur={e => {
            e.target.style.borderColor = '#ddd';
            e.target.style.boxShadow = 'none';
          }}
        />
        <input
          type="text"
          placeholder="🏫 Lớp"
          value={stuClass}
          onChange={e => setStuClass(e.target.value)}
          required
          style={{
            padding: '12px 15px',
            flex: '1',
            minWidth: '150px',
            borderRadius: '10px',
            border: '2px solid #ddd',
            fontSize: '1em',
            transition: 'all 0.3s ease',
            outline: 'none'
          }}
          onFocus={e => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 3px rgba(102,126,234,0.1)';
          }}
          onBlur={e => {
            e.target.style.borderColor = '#ddd';
            e.target.style.boxShadow = 'none';
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1em',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 6px rgba(102,126,234,0.3)'
          }}
          onMouseOver={e => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 12px rgba(102,126,234,0.4)';
          }}
          onMouseOut={e => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 6px rgba(102,126,234,0.3)';
          }}
        >
          ➕ Thêm học sinh
        </button>
      </form>
    </div>
  );
  // ======== Kết thúc Bài 2: Bước 2 ========
}

export default AddStudentForm;
