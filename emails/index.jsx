import React from 'react';

export default function EmailTemplate({ result }) {
  return (
    <div>
      <h1>Appointment Booking Confirmation</h1>
      <p>Dear {result.Name},</p>
      <p>Your appointment has been successfully booked!</p>
      <div>
        <h2>Appointment Details:</h2>
        <p><strong>Doctor:</strong> {result.doctor?.Name || 'N/A'}</p>
        <p><strong>Date:</strong> {result.Date || 'N/A'}</p>
        <p><strong>Time:</strong> {result.Time || 'N/A'}</p>
        <p><strong>Note:</strong> {result.Note || 'N/A'}</p>
      </div>
      <p>Thank you for using our service!</p>
    </div>
  );
}