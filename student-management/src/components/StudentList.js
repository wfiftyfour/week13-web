// ======== Bài 1: Bước 7 - Tạo component riêng cho danh sách học sinh ========
import { useNavigate } from 'react-router-dom';

function StudentList({ students, loading, error, onDelete }) {
  // ======== Bài 3: Bước 2 - Sử dụng useNavigate để điều hướng ========
  const navigate = useNavigate();
  
  // ======== Bài 3: Bước 2 - Hàm xử lý khi bấm nút Sửa ========
  const handleEdit = (studentId) => {
    // Điều hướng đến trang chỉnh sửa với ID của học sinh
    navigate(`/edit/${studentId}`);
  };
  // ======== Kết thúc Bài 3: Bước 2 ========

  // ======== Bài 4: Bước 2 - Hàm xử lý khi bấm nút Xóa ========
  const handleDelete = (studentId, studentName) => {
    // Hiển thị hộp thoại xác nhận trước khi xóa
    if (window.confirm(`Bạn có chắc muốn xóa học sinh "${studentName}" không?`)) {
      // Gọi callback từ component cha để xử lý xóa
      onDelete(studentId);
    }
  };
  // ======== Kết thúc Bài 4: Bước 2 ========

  // ======== Bài 1: Bước 7 - Render danh sách học sinh ========
  return (
    <div>
      <h2 style={{
        fontSize: '1.8em',
        color: '#333',
        marginBottom: '20px',
        borderBottom: '3px solid #667eea',
        paddingBottom: '10px'
      }}>
        📚 Danh sách Học sinh
      </h2>

      {/* Hiển thị trạng thái loading */}
      {loading && (
        <p style={{
          textAlign: 'center',
          fontSize: '1.2em',
          color: '#667eea',
          padding: '20px'
        }}>
          ⏳ Đang tải dữ liệu...
        </p>
      )}

      {/* Hiển thị lỗi nếu có */}
      {error && (
        <p style={{
          color: 'white',
          backgroundColor: '#dc3545',
          padding: '15px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          ❌ {error}
        </p>
      )}
      
      {/* Hiển thị danh sách học sinh */}
      {!loading && !error && (
        <>
          {students.length === 0 ? (
            <p style={{
              textAlign: 'center',
              fontSize: '1.2em',
              color: '#999',
              padding: '40px',
              backgroundColor: '#f9f9f9',
              borderRadius: '10px'
            }}>
              📭 Chưa có học sinh nào trong danh sách.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'separate',
                borderSpacing: '0',
                backgroundColor: 'white',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <thead>
                  <tr style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}>
                    <th style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>STT</th>
                    <th style={{ padding: '15px', textAlign: 'left', fontWeight: 'bold' }}>👤 Họ tên</th>
                    <th style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>🎂 Tuổi</th>
                    <th style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>🏫 Lớp</th>
                    {/* ======== Bài 3: Bước 2 - Thêm cột Thao tác ======== */}
                    <th style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>⚙️ Thao tác</th>
                    {/* ======== Kết thúc Bài 3: Bước 2 ======== */}
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student._id} style={{
                      backgroundColor: index % 2 === 0 ? '#f8f9ff' : 'white',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.backgroundColor = '#e8ebff';
                      e.currentTarget.style.transform = 'scale(1.01)';
                      e.currentTarget.style.boxShadow = '0 4px 8px rgba(102,126,234,0.2)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#f8f9ff' : 'white';
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}>
                      <td style={{
                        padding: '15px',
                        textAlign: 'center',
                        fontWeight: 'bold',
                        color: '#667eea'
                      }}>
                        {index + 1}
                      </td>
                      <td style={{ padding: '15px', fontWeight: '500', color: '#333' }}>
                        {student.name}
                      </td>
                      <td style={{ padding: '15px', textAlign: 'center', color: '#666' }}>
                        {student.age}
                      </td>
                      <td style={{ padding: '15px', textAlign: 'center', color: '#666' }}>
                        {student.class}
                      </td>
                      {/* ======== Bài 3 & Bài 4: Bước 2 - Thêm nút Sửa và Xóa cho mỗi học sinh ======== */}
                      <td style={{ padding: '15px', textAlign: 'center' }}>
                        <button
                          onClick={() => handleEdit(student._id)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#ffc107',
                            color: '#000',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            marginRight: '8px',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                          }}
                          onMouseOver={e => {
                            e.target.style.backgroundColor = '#e0a800';
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                          }}
                          onMouseOut={e => {
                            e.target.style.backgroundColor = '#ffc107';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                          }}
                        >
                          ✏️ Sửa
                        </button>

                        {/* ======== Bài 4: Bước 2 - Thêm nút Xóa ======== */}
                        <button
                          onClick={() => handleDelete(student._id, student.name)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                          }}
                          onMouseOver={e => {
                            e.target.style.backgroundColor = '#c82333';
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                          }}
                          onMouseOut={e => {
                            e.target.style.backgroundColor = '#dc3545';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                          }}
                        >
                          🗑️ Xóa
                        </button>
                        {/* ======== Kết thúc Bài 4: Bước 2 ======== */}
                      </td>
                      {/* ======== Kết thúc Bài 3 & Bài 4: Bước 2 ======== */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
  // ======== Kết thúc Bài 1: Bước 7 ========
}

export default StudentList;
