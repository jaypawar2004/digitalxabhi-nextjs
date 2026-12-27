
"use client";

import { useState } from "react";
import PhoneInput, {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
} from "react-phone-number-input";
import countryNames from "react-phone-number-input/locale/en.json";
import "react-phone-number-input/style.css";
import "./GrowthDiagnosticForm.css";

const countryLabels = Object.fromEntries(
  getCountries().map((country) => [
    country,
    `${countryNames[country]} (+${getCountryCallingCode(country)})`,
  ]),
);

const adSpendOptions = [
  "$600—1.5k",
  "$1.5k—3k",
  "$3k—5k",
  "$5k—7k",
  "$7k+",
];

export default function GrowthDiagnosticForm() {
  const [adSpend, setAdSpend] = useState("");
  const [whatsapp, setWhatsapp] = useState();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidPhoneNumber(whatsapp || "")) {
      setSubmitError("Please enter a valid WhatsApp number.");
      setSubmitMessage("");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      whatsapp,
      email: formData.get("email"),
      website: formData.get("website"),
      adSpend: formData.get("adSpend"),
    };

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/growth-diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your request.");
      }

      form.reset();
      setAdSpend("");
      setWhatsapp(undefined);
      setSubmitMessage(result.message);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

//    return (
//      <section className="growth-section">
//        <div className="growth-container">
//          <div className="growth-badge">
//            <span></span>
//            LIMITED ACCESS · 100% FREE
//          </div>

//          <h2>Claim Your 48-Hour Growth Diagnostic</h2>

//          <p className="growth-subtitle">
//            Delivered directly by senior operators within 48 hours to your WhatsApp.
//          </p>

//          <form onSubmit={handleSubmit}>
//            <div className="growth-grid">
//              <div className="growth-field">
//                <label>
//                  Full Name <span>*</span>
//                </label>
//                <input
//                  type="text"
//                  name="name"
//                  placeholder="e.g. Rahul Sharma"
//                  required
//                />
//              </div>

//              <div className="growth-field">
//                <label>
//                  WhatsApp No. <span>*</span>
//                  <small>(readout sent here)</small>
//                </label>

//                <div className="phone-input">
//                  <span>+91</span>
//                  <input
//                    type="tel"
//                    name="whatsapp"
//                    placeholder="98765 43210"
//                    pattern="[0-9 ]{10,12}"
//                    required
//                  />
//                </div>
//              </div>

//              <div className="growth-field">
//                <label>
//                  Work Email <span>*</span>
//                </label>
//                <input
//                  type="email"
//                  name="email"
//                  placeholder="you@company.com"
//                  required
//                />
//              </div>

//              <div className="growth-field">
//                <label>
//                  Brand / Website URL <span>*</span>
//                </label>
//                <input
//                  type="text"
//                  name="website"
//                  placeholder="e.g. brand.com or Instagram handle"
//                  required
//                />
//              </div>
//            </div>

//            <div className="spend-field">
//              <label>
//                Current Monthly Ad Spend <span>*</span>
//              </label>

//              <div className="spend-options">
//                {adSpendOptions.map((option) => (
//                  <label
//                    key={option}
//                    className={`spend-option ${
//                      adSpend === option ? "selected" : ""
//                    }`}
//                  >
//                    <input
//                      type="radio"
//                      name="adSpend"
//                      value={option}
//                      checked={adSpend === option}
//                      onChange={() => setAdSpend(option)}
//                      required
//                    />
//                    {option}
//                  </label>
//                ))}
//              </div>
//            </div>

//            <p className="growth-disclaimer">
//              Disclaimer: We will do the audit only for ad accounts spending
//              <strong> $5L+/month.</strong>
//            </p>

//            <button type="submit" className="growth-submit">
//              Claim Free Audit <span>↗</span>
//            </button>

//            <div className="growth-trust">
//              <div>♙ <span>256-bit SSL Encryption</span></div>
//              <div>◷ <span>48-Hour WhatsApp Readout</span></div>
//              <div className="trust-full">
//                ♧ <span>100% Free · No Payment Required</span>
//              </div>
//            </div>
//          </form>
//        </div>
//      </section>
//    );


return (
  <section className="growth-section">
    <div className="growth-layout">

      {/* LEFT CONTENT */}
      <div className="growth-content">
        <div className="growth-left-badge">
          PERFORMANCE MARKETING
        </div>

        <h2>
          Stop Wasting Ad Spend.
          <span> Start Scaling Your Business.</span>
        </h2>

        <p className="growth-left-desc">
          Get a clear picture of what's working, what's
          not, and where your next growth opportunity lies.
        </p>

        <div className="growth-benefits">
          <div>✓ Meta & Google Ads Strategy</div>
          <div>✓ Qualified Lead Generation</div>
          <div>✓ Conversion Rate Optimization</div>
          <div>✓ Data-Driven Campaign Insights</div>
        </div>

        <div className="growth-left-note">
          <span>✦</span>
          Your next growth opportunity starts with
          the right strategy.
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="growth-container">

                <div className="growth-badge">
           <span></span>
           LIMITED ACCESS · 100% FREE
         </div>

         <h2>Claim Your 48-Hour Growth Diagnostic</h2>

         <p className="growth-subtitle">
           Delivered directly by senior operators within 48 hours to your WhatsApp.
         </p>

         <form onSubmit={handleSubmit}>
           <div className="growth-grid">
             <div className="growth-field">
               <label>
                 Full Name <span>*</span>
               </label>
               <input
                 type="text"
                 name="name"
                 placeholder="e.g. Rahul Sharma"
                 required
               />
             </div>

             <div className="growth-field">
               <label htmlFor="whatsapp">
                 WhatsApp No. <span>*</span>
                 <small>(readout sent here)</small>
               </label>

               <div className="phone-input">
                 <PhoneInput
                   id="whatsapp"
                   name="whatsapp"
                   defaultCountry="IN"
                   placeholder="Enter phone number"
                   value={whatsapp}
                   onChange={setWhatsapp}
                   labels={countryLabels}
                   required
                 />
               </div>
             </div>

             <div className="growth-field">
               <label>
                 Work Email <span>*</span>
               </label>
               <input
                 type="email"
                 name="email"
                 placeholder="you@company.com"
                 required
               />
             </div>

             <div className="growth-field">
               <label>
                 Brand / Website URL <span>*</span>
               </label>
               <input
                 type="text"
                 name="website"
                 placeholder="e.g. brand.com or Instagram handle"
                 required
               />
             </div>
           </div>

           <div className="spend-field">
             <label>
               Current Monthly Ad Spend <span>*</span>
             </label>

             <div className="spend-options">
               {adSpendOptions.map((option) => (
                 <label
                   key={option}
                   className={`spend-option ${
                     adSpend === option ? "selected" : ""
                   }`}
                 >
                   <input
                     type="radio"
                     name="adSpend"
                     value={option}
                     checked={adSpend === option}
                     onChange={() => setAdSpend(option)}
                     required
                   />
                   {option}
                 </label>
               ))}
             </div>
           </div>

           <p className="growth-disclaimer">
             Disclaimer: We will do the audit only for ad accounts spending
             <strong> $7k+/month.</strong>
           </p>

           <button
             type="submit"
             className="growth-submit"
             disabled={isSubmitting}
           >
             {isSubmitting ? "Submitting..." : "Claim Free Audit"}{" "}
             {!isSubmitting && <span>↗</span>}
           </button>

           {submitError && (
             <p className="growth-form-message error" role="alert">
               {submitError}
             </p>
           )}
           {submitMessage && (
             <p className="growth-form-message success" role="status">
               {submitMessage}
             </p>
           )}

           <div className="growth-trust">
             <div>♙ <span>256-bit SSL Encryption</span></div>
             <div>◷ <span>48-Hour WhatsApp Readout</span></div>
             <div className="trust-full">
               ♧ <span>100% Free · No Payment Required</span>
             </div>
           </div>
         </form>
       </div>
      </div>
  </section>
);

}
