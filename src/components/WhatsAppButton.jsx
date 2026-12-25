import React from 'react';

const PHONE = '917703934588';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hi MobileBuzz, I need help with a mobile repair.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with MobileBuzz on WhatsApp"
      title="Chat on WhatsApp"
    >
      <img src="/images/whatsapp.webp" alt="WhatsApp" />
    </a>
  );
}
