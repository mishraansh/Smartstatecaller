function QueueDisplay({ queue, onUpdateStatus, onRemove }) {

  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "var(--warning)";
      case "serving":
        return "var(--success)";
      case "completed":
        return "var(--info)";
      default:
        return "var(--text)";
    }
  };

  return (
    <div className="queue-display">
      <h2>Current Queue</h2>

      {queue.length === 0 ? (
        <p className="empty-queue">No customer data</p>
      ) : (
        <div className="queue-list">
          {queue.map((customer) => (
            <div className="queue-item" key={customer.id}>
              
              <h3>{customer?.name}</h3>
              <p>{customer.service}</p>

              <p
                style={{ color: getStatusColor(customer.status) }}
              >
                Status: {customer.status}
              </p>
              <div className="actions">
                {customer.status === 'waiting' && (
                    <button className="serve-btn" onClick={() => onUpdateStatus(customer.id, "serving")}>
                        Server
                    </button>
                )}
                 {customer.status === 'serving' && (
                    <button className="serve-btn" onClick={() => onUpdateStatus(customer.id, "serving")}>
                        serve
                    </button>
                )}
                <button className="remove-btn" onClick={() => onRemove(customer.id)}> remove</button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueueDisplay;
