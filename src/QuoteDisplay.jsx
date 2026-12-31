export default function QuoteDisplay({ revealed }) {
    return (
      <p
        style={{
          fontSize: "1.5rem",
          letterSpacing: "0.3rem",
          whiteSpace: "pre-wrap",
        }}
      >
        {revealed.split(/(\s+)/).map((chunk, i) =>
          /^\s+$/.test(chunk) ? (
            chunk
          ) : (
            <span
              key={i}
              style={{
                display: "inline-block",
                whiteSpace: "nowrap",
              }}
            >
              {chunk}
            </span>
          )
        )}
      </p>
    );
  }
  