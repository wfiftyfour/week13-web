// ======== Bài 5: Bước 1 - Tạo component SearchBar cho tìm kiếm ========

function SearchBar({ searchTerm, onSearchChange }) {
  // ======== Bài 5: Bước 1 - Render ô tìm kiếm ========
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
      padding: '20px',
      borderRadius: '15px',
      marginBottom: '25px',
      border: '2px solid #667eea40',
      boxShadow: '0 2px 8px rgba(102,126,234,0.1)'
    }}>
      <label style={{
        display: 'flex',
        marginBottom: '12px',
        fontWeight: 'bold',
        color: '#333',
        fontSize: '1.1em',
        alignItems: 'center',
        gap: '8px'
      }}>
        🔍 Tìm kiếm học sinh:
      </label>
      <input
        type="text"
        placeholder="Nhập tên học sinh cần tìm..."
        value={searchTerm}
        onChange={e => onSearchChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 20px',
          fontSize: '1em',
          border: '2px solid #667eea',
          borderRadius: '10px',
          outline: 'none',
          transition: 'all 0.3s ease',
          boxSizing: 'border-box'
        }}
        onFocus={e => {
          e.target.style.borderColor = '#764ba2';
          e.target.style.boxShadow = '0 0 0 4px rgba(118,75,162,0.1)';
        }}
        onBlur={e => {
          e.target.style.borderColor = '#667eea';
          e.target.style.boxShadow = 'none';
        }}
      />
      {searchTerm && (
        <small style={{
          color: '#667eea',
          marginTop: '8px',
          display: 'block',
          fontWeight: '500'
        }}>
          ✨ Đang tìm kiếm: "<strong style={{ color: '#764ba2' }}>{searchTerm}</strong>"
        </small>
      )}
    </div>
  );
  // ======== Kết thúc Bài 5: Bước 1 ========
}

export default SearchBar;
