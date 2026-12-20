import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { budgetOptions, serviceOptions, site } from '../config/site';
import { buildEnquiryText, buildMailto, type Enquiry } from '../utils/enquiry';

const initial = { name: '', email: '', company: '', service: '', budget: '', details: '' };
export default function Contact({ service, setService }: { service: string; setService: (value: string) => void }) {
  const [form, setForm] = useState<Enquiry>(initial);
  const [feedback, setFeedback] = useState('');
  const enquiry = { ...form, service };
  const update = (key: keyof Enquiry, value: string) => setForm(current => ({ ...current, [key]: value }));
  async function copy(text: string, label: string) {
    try { await navigator.clipboard.writeText(text); setFeedback(`${label} copied to clipboard.`); }
    catch { setFeedback('Unable to copy automatically. Please select and copy your enquiry manually.'); }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!site.email) { setFeedback('A contact email has not been configured yet. You can copy your enquiry below.'); return; }
    const url = buildMailto(site.email, enquiry);
    if (url.length > 1900) { setFeedback('Your enquiry is too long for an email link. Please copy it instead.'); return; }
    window.location.href = url;
    setFeedback('Your email draft is ready. Please send it from your email app.');
  }
  return <section className="section contact" id="contact"><div className="container contact-grid"><div><div className="section-meta"><span className="section-number">04</span><span className="eyebrow">LET'S TALK</span></div><p className="section-kicker">Your next move starts here.</p><h2 className="section-title">Have a good<br/>idea? <em className="accent-italic">Let's talk.</em></h2><p className="lead contact-lead">Tell us what you're working on. We'll bring thoughtful questions, honest advice and a clear next step.</p><div className="contact-promises"><span>A real conversation.</span><span>No pressure.</span><span>No generic sales pitch.</span></div><div className="contact-status"><span className="status-dot"/> Open to new projects <span> / </span> Pakistan · Worldwide</div>{site.email && <button className="text-button" onClick={() => copy(site.email, 'Email address')}><Copy size={16}/> Copy email address</button>}</div>
    <form className="contact-form" onSubmit={submit}><div className="form-heading"><div><span className="eyebrow">THE FIRST STEP</span><h3>Tell us a little more.</h3></div><ArrowUpRight size={22}/></div><div className="form-grid"><label>Your name <span>*</span><input required autoComplete="name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" /></label><label>Work email <span>*</span><input required type="email" autoComplete="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@company.com" /></label><label>Company<input autoComplete="organization" value={form.company} onChange={e => update('company', e.target.value)} placeholder="Company name" /></label><label>What do you need? <span>*</span><select required value={service} onChange={e => setService(e.target.value)}><option value="">Select a service</option>{serviceOptions.map(item => <option key={item}>{item}</option>)}</select></label><label className="full">Estimated budget<select value={form.budget} onChange={e => update('budget', e.target.value)}><option value="">Select a range</option>{budgetOptions.map(item => <option key={item}>{item}</option>)}</select></label><label className="full">Project details <span>*</span><textarea required maxLength={3000} rows={5} value={form.details} onChange={e => update('details', e.target.value)} placeholder="A little about your idea, goals and timeline..."/><small className="counter">{form.details.length} / 3000</small></label></div>{service && <p className="selection-note">Selected service: <strong>{service}</strong></p>}<button className="btn btn-primary form-submit" type="submit">Prepare enquiry <ArrowUpRight size={18}/></button><button className="copy-enquiry" type="button" onClick={() => copy(buildEnquiryText(enquiry), 'Enquiry')}><Copy size={15}/> Copy enquiry instead</button><p className="form-note">{site.email ? 'This opens a draft in your email app. Please send it there.' : 'Contact email not configured yet. Copy your enquiry to keep it.'}</p><p className="feedback" role="status">{feedback}</p></form>
  </div></section>;
}
