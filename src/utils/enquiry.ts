export interface Enquiry {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  details: string;
}

export function buildEnquiryText(e: Enquiry): string {
  return [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    e.company ? `Company: ${e.company}` : null,
    `Service needed: ${e.service}`,
    e.budget ? `Estimated budget: ${e.budget}` : null,
    '',
    'Project details:',
    e.details,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export function buildMailto(to: string, e: Enquiry): string {
  const subject = encodeURIComponent(`New project enquiry — ${e.service} (${e.name})`);
  const body = encodeURIComponent(buildEnquiryText(e));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
