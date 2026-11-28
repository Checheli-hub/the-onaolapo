import React from "react";
import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";

function TermsConditions() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <p className="legal-eyebrow">USING OUR WEBSITE</p>
        <h1>Terms & Conditions</h1>
        <p>
          These terms explain the conditions that apply when you visit or use
          The Onaolapo Show website.
        </p>
        <span>Last updated: 28 November 2026</span>
      </section>

      <div className="legal-content">
        <aside className="legal-intro">
          <h2>Welcome to The Onaolapo Show.</h2>
          <p>
            By accessing or using this website, you agree to these Terms &
            Conditions. If you do not agree with them, please discontinue use of
            the website.
          </p>
        </aside>

        <section className="legal-section">
          <h2>1. About Us</h2>
          <p>
            The Onaolapo Show is a platform committed to protecting children,
            empowering young people, raising awareness and encouraging positive
            change through conversations, education and community involvement.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Acceptable Use</h2>
          <p>When using this website, you agree to:</p>
          <ul>
            <li>Provide accurate information when completing our forms.</li>
            <li>Use the website only for lawful and legitimate purposes.</li>
            <li>Respect the rights, privacy and dignity of others.</li>
            <li>
              Avoid submitting harmful, misleading, abusive or inappropriate
              content.
            </li>
            <li>
              Avoid attempting to disrupt, damage or gain unauthorised access to
              the website.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Intellectual Property</h2>
          <p>
            Unless otherwise stated, the website's original text, branding,
            graphics, designs, videos and other materials belong to The Onaolapo
            Show or are used with permission.
          </p>
          <p>
            You may view and share links to our publicly available content for
            personal and non-commercial purposes, provided the content is not
            misrepresented or altered.
          </p>
          <p>
            You must not reproduce, distribute, modify or commercially exploit
            our materials without prior permission from the appropriate rights
            holder.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Podcast and Educational Content</h2>
          <p>
            Our podcast episodes, articles and other educational materials are
            provided for general awareness, discussion and information.
          </p>
          <p>
            They are not a substitute for professional legal, medical,
            psychological or safeguarding advice.
          </p>
          <p>
            We make reasonable efforts to provide useful information, but we do
            not guarantee that every item of content will always be complete,
            current or applicable to every situation.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Volunteer and Programme Applications</h2>
          <p>
            Submitting a volunteer application, youth programme application or
            partnership enquiry does not automatically guarantee acceptance,
            participation or selection.
          </p>
          <p>
            Applications and enquiries may be reviewed by authorised
            representatives of The Onaolapo. We may contact applicants for
            further information where necessary.
          </p>
          <p>
            Applicants must provide truthful information. Where an application
            involves a child, the appropriate parent or guardian involvement and
            consent requirements apply.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. Donations and Financial Support</h2>
          <p>
            Donations made through our fundraising page are voluntary
            contributions towards supporting the mission and activities of The
            Onaolapo.
          </p>
          <p>
            Our website currently provides bank transfer information rather than
            an integrated online payment system. Donors should verify the
            displayed account details before transferring funds.
          </p>
          <p>
            Donation confirmation through WhatsApp is a communication process
            and does not itself constitute a payment transaction.
          </p>
          <p>
            If you have questions about a donation, please contact us using our
            official contact details.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. External Websites and Services</h2>
          <p>
            Our website may contain links to external platforms, including
            social media, WhatsApp and third-party services.
          </p>
          <p>
            These platforms operate independently and are governed by their own
            terms and policies. We are not responsible for their content,
            availability or practices.
          </p>
        </section>

        <section className="legal-section">
          <h2>8. Website Availability</h2>
          <p>
            We aim to keep our website accessible and functioning properly.
            However, we do not guarantee uninterrupted availability or that the
            website will always be free from errors.
          </p>
          <p>
            We may update, modify, suspend or discontinue parts of the website
            when necessary.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Limitation of Responsibility</h2>
          <p>
            To the extent permitted by applicable law, The Onaolapo Show is not
            responsible for losses arising from the temporary unavailability of
            the website, reliance on general website information or the use of
            independent third-party services.
          </p>
          <p>
            Nothing in these terms excludes or limits any responsibility that
            cannot legally be excluded under applicable law.
          </p>
        </section>

        <section className="legal-section">
          <h2>10. Changes to These Terms</h2>
          <p>
            We may revise these Terms & Conditions as our website, activities or
            legal obligations change. Updated terms will be published on this
            page with a revised date.
          </p>
          <p>
            Continued use of the website after changes are published means you
            accept the updated terms, to the extent permitted by applicable law.
          </p>
        </section>

        <section className="legal-section">
          <h2>11. Governing Law</h2>
          <p>
            These Terms & Conditions shall be interpreted in accordance with
            applicable laws and regulations. Where a legal dispute arises, the
            appropriate jurisdiction and applicable law will be determined based
            on the circumstances of the dispute and relevant legal requirements.
          </p>
        </section>
        <section className="legal-contact">
          <p className="legal-eyebrow">WE ARE HERE TO HELP</p>
          <h2>Questions About These Terms?</h2>
          <p>
            For questions or clarification about these Terms & Conditions,
            please contact The Onaolapo Show.
          </p>
          <a href="mailto:noahjmh@yahoo.com">noahjmh@yahoo.com</a>
        </section>

        <div className="legal-bottom-links">
          <Link to="/privacy-policy">Read Privacy Policy</Link>
          <Link to="/getInvolved">Get Involved</Link>
        </div>
      </div>
    </main>
  );
}

export default TermsConditions;
