import { useEffect, useState } from "react";

export default function ExpiryCheck({ expiryDate, children }) {
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const now = new Date().getTime();
    const target = new Date(expiryDate).getTime();

    if (now > target) {
      setExpired(true);
    }
  }, [expiryDate]);

  if (expired) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          fontSize: "22px",
          color: "red",
          fontWeight: "bold",
        }}
      >
        This application has expired.contact company on 07060758339, email: rayicon@gmail.com to reactivate.
      </div>
    );
  }

  return children;
}
