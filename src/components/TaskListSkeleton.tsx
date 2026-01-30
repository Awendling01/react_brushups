export function TaskListSkeleton() {
  return (
    <div
      style={{
        border: '1px solid #eee',
        borderRadius: 4,
      }}
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 8px',
            borderBottom: i < 2 ? '1px solid #eee' : 'none',
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              backgroundColor: '#f0f0f0',
              borderRadius: 2,
            }}
          />
          <div
            style={{
              flex: 1,
              height: 16,
              backgroundColor: '#f0f0f0',
              borderRadius: 2,
              animation: 'pulse 2s infinite',
            }}
          />
          <div
            style={{
              width: 60,
              height: 32,
              backgroundColor: '#f0f0f0',
              borderRadius: 4,
            }}
          />
        </div>
      ))}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </div>
  );
}