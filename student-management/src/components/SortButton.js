// ======== Bài 6: Bước 1 - Tạo component SortButton để sắp xếp ========

function SortButton({ sortAsc, onSortToggle }) {
  // ======== Bài 6: Bước 1 - Render nút sắp xếp ========
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
      padding: '20px',
      borderRadius: '15px',
      marginBottom: '25px',
      border: '2px solid #667eea40',
      boxShadow: '0 2px 8px rgba(102,126,234,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '15px'
    }}>
      <label style={{
        fontWeight: 'bold',
        color: '#333',
        fontSize: '1.1em',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        🔄 Sắp xếp danh sách:
      </label>

      <button
        onClick={onSortToggle}
        style={{
          padding: '12px 25px',
          background: sortAsc
            ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'
            : 'linear-gradient(135deg, #17a2b8 0%, #138496 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '1em',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
        onMouseOver={e => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.2)';
        }}
        onMouseOut={e => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }}
      >
        <span style={{ fontSize: '1.3em' }}>
          {sortAsc ? '⬇️' : '⬆️'}
        </span>
        Tên: {sortAsc ? 'A → Z' : 'Z → A'}
      </button>

      <small style={{
        color: '#667eea',
        fontStyle: 'italic',
        fontWeight: '500'
      }}>
        {sortAsc ? '📈 Đang sắp xếp tăng dần' : '📉 Đang sắp xếp giảm dần'}
      </small>
    </div>
  );
  // ======== Kết thúc Bài 6: Bước 1 ========
}

export default SortButton;
