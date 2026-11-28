import React from "react";
import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <p className="legal-eyebrow">YOUR PRIVACY MATTERS</p>
        <h1>Privacy Policy</h1>
        <p>
          We respect your privacy and are committed to handling your personal
          information responsibly and transparently.
        </p>
        <span>Last updated: 28 November 2026</span>
      </section>

      <div className="legal-content">
        <aside className="legal-intro">
          <h2>Your trust matters to us.</h2>
          <p>
            The Onaolapo is committed to protecting the privacy of visitors,
            volunteers, young people, parents, guardians, partners and
            supporters who interact with our website.
          </p>
        </aside>

        <section className="legal-section">
          <h2>1. Information We Collect</h2>
          <p>
            We may collect personal information that you voluntarily provide
            when using our website or communicating with us. Depending on the
            service you use, this may include:
          </p>
          <ul>
            <li>Your name and email address.</li>
            <li>Your phone number and location.</li>
            <li>Your organisation's name and contact details.</li>
            <li>Information about your skills, interests and motivation.</li>
            <li>
              Information provided through youth programme applications,
              including parent or guardian contact details where applicable.
            </li>
            <li>
              Messages, enquiries and other information you choose to share.
            </li>
          </ul>
          <p>
            Please do not submit sensitive personal information unless it is
            specifically necessary and requested through an appropriate channel.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. How We Use Your Information</h2>
          <p>Information provided to us may be used to:</p>
          <ul>
            <li>Respond to enquiries and messages.</li>
            <li>Review volunteer applications and expressions of interest.</li>
            <li>Process youth programme enquiries and applications.</li>
            <li>Respond to partnership proposals.</li>
            <li>Communicate with donors and supporters about donations.</li>
            <li>Improve our website and the services we provide.</li>
            <li>Meet applicable legal and regulatory obligations.</li>
          </ul>
          <p>
            We will not intentionally use your personal information for purposes
            unrelated to our work without an appropriate legal basis.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Children's Privacy</h2>
          <p>
            Protecting children's privacy is especially important to us. Our
            youth programmes and child-focused activities may involve
            information relating to children and young people.
          </p>
          <p>
            Where a child is under 18, we require appropriate involvement and
            consent from a parent or legal guardian before collecting or
            processing the child's personal information where required by
            applicable law.
          </p>
          <p>
            We encourage parents and guardians to participate in communications
            and applications involving children. We do not knowingly invite
            children to provide unnecessary personal information through our
            website.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. How We Share Information</h2>
          <p>
            We do not sell or rent personal information to third parties.
            Information may be shared only where reasonably necessary,
            including:
          </p>
          <ul>
            <li>
              With service providers that help us operate website forms and
              communicate with visitors.
            </li>
            <li>
              With authorised organisation representatives who need the
              information to respond to your enquiry or application.
            </li>
            <li>
              Where disclosure is required by applicable law or a lawful request
              from an authorised authority.
            </li>
          </ul>
          <p>
            Some website forms currently use FormSubmit to transmit submissions.
            Information entered into those forms may be processed by that
            service as part of delivering the message.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Donations and Payment Information</h2>
          <p>
            Our fundraising page provides bank transfer details for people who
            wish to support our work. We do not currently process card payments
            or collect bank card details through this website.
          </p>
          <p>
            If you contact us through WhatsApp to confirm a donation, you may
            choose to share payment confirmation or receipt information with us.
            Please avoid sharing unnecessary financial or personal information.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. Data Security and Retention</h2>
          <p>
            We take reasonable steps to protect personal information against
            unauthorised access, loss, misuse or disclosure. However, no method
            of transmitting information over the internet can be guaranteed to
            be completely secure.
          </p>
          <p>
            We retain personal information only for as long as reasonably
            necessary for the purpose for which it was collected, or as required
            by applicable legal obligations.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. Your Privacy Rights</h2>
          <p>Subject to applicable law, you may have the right to:</p>
          <ul>
            <li>Request access to personal information we hold about you.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of personal information where applicable.</li>
            <li>Object to or request restriction of certain processing.</li>
            <li>Withdraw consent where processing relies on your consent.</li>
            <li>
              Raise a concern about how your personal information is handled.
            </li>
          </ul>
          <p>To make a privacy request, contact us using the details below.</p>
        </section>

        <section className="legal-section">
          <h2>8. Cookies and External Links</h2>
          <p>
            Our website may contain links to external platforms and services,
            including WhatsApp and social media websites. These platforms
            operate under their own privacy policies and terms.
          </p>
          <p>
            We do not control how external websites collect or use information.
            We encourage you to review their privacy policies before sharing
            personal information with them.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy when our website, services or
            legal obligations change. Any revised version will be published on
            this page with an updated revision date.
          </p>
        </section>

        <section className="legal-contact">
          <p className="legal-eyebrow">NEED TO CONTACT US?</p>
          <h2>Questions About Your Privacy?</h2>
          <p>
            If you have questions, concerns or requests relating to your
            personal information, please contact The Onaolapo.
          </p>
          <a href="mailto:noahjmh@yahoo.com">noahjmh@yahoo.com</a>
        </section>

        <div className="legal-bottom-links">
          <Link to="/terms-and-conditions">Read Terms & Conditions</Link>
          <Link to="/getInvolved">Get Involved</Link>
        </div>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
