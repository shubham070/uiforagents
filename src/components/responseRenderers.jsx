import React from 'react';

function toTitleCase(value) {
  return String(value)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(value) {
  if (!value) {
    return 'Not provided';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatValue(value) {
  if (value === null || value === undefined) {
    return '—';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  return String(value);
}

function Card({ title, children, subtitle }) {
  return (
    <div className="data-card">
      <div className="data-card-header">
        <div>
          <div className="data-card-title">{title}</div>
          {subtitle && <div className="data-card-subtitle">{subtitle}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}

export function renderWeatherData(data) {
  const items = Array.isArray(data) ? data : [];

  if (!items.length) {
    return <div className="data-empty">No weather records found.</div>;
  }

  return (
    <div className="data-grid">
      {items.map((item) => (
        <Card key={`${item.date}-${item.temperatureC}-${item.temperatureF}`} title={formatDate(item.date)} subtitle={item.summary || 'Forecast'}>
          <div className="forecast-stats">
            <div className="forecast-stat">
              <span className="forecast-label">Temp C</span>
              <span className="forecast-value">{formatValue(item.temperatureC)}°</span>
            </div>
            <div className="forecast-stat">
              <span className="forecast-label">Temp F</span>
              <span className="forecast-value">{formatValue(item.temperatureF)}°</span>
            </div>
          </div>
          <div className="forecast-summary">{item.summary || 'No summary available'}</div>
        </Card>
      ))}
    </div>
  );
}

function renderContent(content) {
  if (!content || typeof content !== 'object') {
    return null;
  }

  if (content.$type === 'functionCall') {
    const args = content.arguments || {};

    return (
      <div className="message-block">
        <div className="message-pill">Function call</div>
        <div className="message-call-name">{content.name || 'Unknown function'}</div>
        <div className="message-args">
          {Object.entries(args).map(([key, value]) => (
            <span className="message-arg" key={key}>
              {key}: {formatValue(value)}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (content.$type === 'functionResult') {
    return (
      <div className="message-block">
        <div className="message-pill message-pill-success">Function result</div>
        <div className="message-result">{formatValue(content.result)}</div>
      </div>
    );
  }

  if (content.$type === 'text') {
    return <div className="message-text">{content.text}</div>;
  }

  return null;
}

export function renderArithmeticResponse(data) {
  const response = data?.response;
  const messages = Array.isArray(response?.messages) ? response.messages : [];

  return (
    <div className="arith-response">
      <div className="arith-summary-grid">
        <Card title="Inputs" subtitle="Request parameters">
          <div className="summary-row">
            <span className="summary-key">a</span>
            <span className="summary-value">{formatValue(data?.a)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">b</span>
            <span className="summary-value">{formatValue(data?.b)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">operation</span>
            <span className="summary-value">{toTitleCase(data?.operation)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">workflow</span>
            <span className="summary-value">{toTitleCase(data?.workflow)}</span>
          </div>
        </Card>

        <Card title="Agent" subtitle="Response metadata">
          <div className="summary-row">
            <span className="summary-key">agentId</span>
            <span className="summary-value">{formatValue(response?.agentId)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">responseId</span>
            <span className="summary-value summary-mono">{formatValue(response?.responseId)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">createdAt</span>
            <span className="summary-value">{formatDate(response?.createdAt)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-key">finishReason</span>
            <span className="summary-value">{formatValue(response?.finishReason)}</span>
          </div>
        </Card>
      </div>

      <div className="timeline-section">
        <div className="timeline-title">Conversation timeline</div>
        <div className="timeline-list">
          {messages.length ? (
            messages.map((message, index) => (
              <div className="timeline-item" key={message.messageId || `${message.role}-${index}`}>
                <div className="timeline-item-head">
                  <div>
                    <div className="timeline-author">{message.authorName || 'Unknown author'}</div>
                    <div className="timeline-meta">
                      <span>{toTitleCase(message.role)}</span>
                      <span>{formatDate(message.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="timeline-contents">
                  {Array.isArray(message.contents)
                    ? message.contents.map((content, contentIndex) => (
                        <div className="timeline-content" key={`${message.messageId || index}-${contentIndex}`}>
                          {renderContent(content)}
                        </div>
                      ))
                    : null}
                </div>
              </div>
            ))
          ) : (
            <div className="data-empty">No agent messages returned.</div>
          )}
        </div>
      </div>
    </div>
  );
}
