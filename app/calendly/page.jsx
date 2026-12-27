import React from 'react'

const CalendlySlots = () => {
  return (
    <section className="calendly-section " id="book-call">
  <div className="calendly-heading">
    {/* <button className='back-btn'>Back</button> */}
    <span>LET'S CONNECT</span>
    <h2>Book Your Free Strategy Call</h2>
    <p>
      Choose your preferred date and time.
      Let's discuss how we can grow your business.
    </p>
  </div>

  <div className="calendly-wrapper">
    <iframe
      src="https://calendly.com/digitalxabhi/30min?hide_gdpr_banner=1"
      width="100%"
      height="700"
      frameBorder="0"
      title="Book DigitalXAbhi Strategy Call"
    />
  </div>
</section>
  )
}

export default CalendlySlots