const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const welcomeEmailTemplate = (subscriberEmail, unsubscribeToken) => {
  const unsubscribeUrl = `${process.env.FRONTEND_URL}/unsubscribe?token=${unsubscribeToken}`;

  return {
    subject: "Welcome to The Onaolapo",
    htmlContent: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #24323d;">
        <h2 style="color: #1b3a4b;">Welcome to The Onaolapo</h2>
        <p>Hello,</p>
        <p>Thank you for subscribing to The Onaolapo newsletter. We're delighted to have you with us!</p>
        <p>You'll receive updates about our conversations, new episodes, campaigns, and activities focused on children, families, education, and empowerment.</p>
        <p>Thank you for being part of our community.</p>
        <p><strong>The Onaolapo Team</strong></p>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 24px 0;">
        <p style="font-size: 13px; color: #666;">
          If you no longer wish to receive newsletter updates,
          <a href="${unsubscribeUrl}" style="color: #1b3a4b;">click here to unsubscribe</a>.
        </p>
      </div>
    `,
  };
};

const newsletterBroadcastTemplate = (subject, message, unsubscribeUrl) => {
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  return {
    subject,
    htmlContent: `
      <div style="font-family: Arial, sans-serif; line-height: 1.8; color: #24323d; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1b3a4b;">The Onaolapo</h2>
        <h3 style="color: #24323d;">${safeSubject}</h3>
        <div style="font-size: 15px;">
          ${safeMessage}
        </div>
        <p style="margin-top: 30px;"><strong>The Onaolapo Team</strong></p>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 24px 0;">
        <p style="font-size: 13px; color: #666;">
          You are receiving this email because you subscribed to The Onaolapo newsletter.
          <a href="${unsubscribeUrl}" style="color: #1b3a4b;">Unsubscribe here</a>.
        </p>
      </div>
    `,
  };
};

const adminNotificationTemplate = (subscriberEmail) => ({
  subject: "New Newsletter Subscriber",
  htmlContent: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #24323d;">
      <h2 style="color: #1b3a4b;">New Newsletter Subscription</h2>
      <p>A new person has subscribed to The Onaolapo newsletter.</p>
      <p><strong>Subscriber email:</strong> ${subscriberEmail}</p>
      <p><strong>Website:</strong> The Onaolapo</p>
    </div>
  `,
});

const volunteerNotificationTemplate = (volunteer) => ({
  subject: "New Volunteer Application - The Onaolapo",
  htmlContent: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #24323d;">
      <h2 style="color: #1b3a4b;">New Volunteer Application</h2>
      <p>A new volunteer application has been submitted.</p>
      <p><strong>Full Name:</strong> ${volunteer.fullName}</p>
      <p><strong>Email:</strong> ${volunteer.email}</p>
      <p><strong>Phone:</strong> ${volunteer.phone}</p>
      <p><strong>Location:</strong> ${volunteer.location}</p>
      <p><strong>Area of Interest:</strong> ${volunteer.interest}</p>
      <p><strong>Skills or Experience:</strong> ${volunteer.skills || "Not provided"}</p>
      <p><strong>Motivation:</strong> ${volunteer.motivation}</p>
      <hr style="border: 0; border-top: 1px solid #ddd; margin: 24px 0;">
      <p><strong>Website:</strong> The Onaolapo</p>
    </div>
  `,
});

const youthProgrammeNotificationTemplate = (application) => ({
  subject: "New Youth Programme Enquiry - The Onaolapo",
  htmlContent: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #24323d;">
      <h2 style="color: #1b3a4b;">New Youth Programme Enquiry</h2>
      <p>A new youth programme enquiry has been submitted.</p>
      <p><strong>Full Name:</strong> ${application.fullName}</p>
      <p><strong>Email:</strong> ${application.email}</p>
      <p><strong>Phone:</strong> ${application.phone}</p>
      <p><strong>Location:</strong> ${application.location}</p>
      <p><strong>Applicant Type:</strong> ${application.applicantType}</p>
      <p><strong>Guardian Name:</strong> ${application.guardianName || "Not provided"}</p>
      <p><strong>Guardian Phone:</strong> ${application.guardianPhone || "Not provided"}</p>
      <p><strong>Programme Interest:</strong> ${application.programmeInterest}</p>
      <p><strong>Message:</strong> ${application.message}</p>
      <hr style="border: 0; border-top: 1px solid #ddd; margin: 24px 0;">
      <p><strong>Website:</strong> The Onaolapo</p>
    </div>
  `,
});

const partnershipNotificationTemplate = (partnership) => ({
  subject: "New Partnership Enquiry - The Onaolapo",
  htmlContent: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #24323d;">
      <h2 style="color: #1b3a4b;">New Partnership Enquiry</h2>
      <p>A new partnership enquiry has been submitted.</p>
      <p><strong>Organisation Name:</strong> ${partnership.organisationName}</p>
      <p><strong>Contact Person:</strong> ${partnership.contactPerson}</p>
      <p><strong>Email:</strong> ${partnership.email}</p>
      <p><strong>Phone:</strong> ${partnership.phone}</p>
      <p><strong>Location:</strong> ${partnership.location}</p>
      <p><strong>Organisation Type:</strong> ${partnership.organisationType}</p>
      <p><strong>Partnership Idea:</strong> ${partnership.partnershipIdea}</p>
      <hr style="border: 0; border-top: 1px solid #ddd; margin: 24px 0;">
      <p><strong>Website:</strong> The Onaolapo</p>
    </div>
  `,
});

module.exports = {
  welcomeEmailTemplate,
  newsletterBroadcastTemplate,
  adminNotificationTemplate,
  volunteerNotificationTemplate,
  youthProgrammeNotificationTemplate,
  partnershipNotificationTemplate,
};
