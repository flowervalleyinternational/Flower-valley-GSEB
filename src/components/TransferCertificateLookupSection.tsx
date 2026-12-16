'use client';

import { useState, type FormEvent } from 'react';
import { env } from '@/config/env';

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const YEARS = Array.from({ length: 2027 - 1949 + 1 }, (_, i) => String(2027 - i));

interface TcLookupResult {
  found: boolean;
  message: string;
  admissionNo?: string;
}

export default function TransferCertificateLookupSection() {
  const [admissionNo, setAdmissionNo] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ admissionNo?: string; dob?: string }>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: { admissionNo?: string; dob?: string } = {};

    const cleanAdmissionNo = admissionNo.trim();
    if (!cleanAdmissionNo) {
      errors.admissionNo = 'Admission number is required.';
    }
    if (!day || !month || !year) {
      errors.dob = 'Please select Day, Month, and Year for Date of Birth.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setMessage('Please complete all required fields to look up a Transfer Certificate.');
      return;
    }

    setFieldErrors({});
    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch(`${env.apiUrl}/api/tc-lookup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          admissionNo: cleanAdmissionNo,
          day,
          month,
          year,
          website: websiteHp,
        }),
      });

      const data = (await response.json()) as TcLookupResult & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Unable to check Transfer Certificate record.');
      }

      setStatus('done');
      setMessage(
        data.message ||
          `No digital Transfer Certificate record matched Admission No. ${cleanAdmissionNo}. Please contact the school office at +(91) 75676 63000 for assistance.`
      );
    } catch (err) {
      setStatus('error');
      setMessage(
        err instanceof Error
          ? err.message
          : 'Unable to reach Transfer Certificate verification service. Please try again later.'
      );
    }
  };

  return (
    <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
            <h3 className="elementor-heading-title elementor-size-default">
              Tc-Issued
            </h3>
          </div>

          <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
            <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
              Transfer Certificate Verification
            </h2>
          </div>
        </div>

        <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
          <div
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              background: '#FFFFFF',
              border: '1px solid rgba(16, 24, 40, 0.12)',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 10px 30px rgba(16, 24, 40, 0.06)',
            }}
          >
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot field */}
              <div
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
                aria-hidden="true"
              >
                <label htmlFor="tc-website-hp">This field is for validation purposes</label>
                <input
                  id="tc-website-hp"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label
                  htmlFor="tc-admission-no"
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '8px',
                    color: '#101828',
                  }}
                >
                  Admission no <span style={{ color: '#CE4441' }}>*</span>
                </label>
                <input
                  id="tc-admission-no"
                  name="admissionNo"
                  type="text"
                  required
                  placeholder="Enter Admission Number"
                  value={admissionNo}
                  onChange={(e) => setAdmissionNo(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #CBD5E1',
                    fontSize: '15px',
                  }}
                />
                {fieldErrors.admissionNo && (
                  <p style={{ color: '#CE4441', fontSize: '13px', marginTop: '6px' }}>
                    {fieldErrors.admissionNo}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '24px' }}>
                <span
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '8px',
                    color: '#101828',
                  }}
                >
                  DOB <span style={{ color: '#CE4441' }}>*</span>
                </span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '12px',
                  }}
                >
                  <select
                    id="tc-dob-day"
                    name="day"
                    aria-label="Date of Birth Day"
                    required
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    style={{
                      padding: '12px 10px',
                      borderRadius: '10px',
                      border: '1px solid #CBD5E1',
                      fontSize: '15px',
                      backgroundColor: '#FFF',
                    }}
                  >
                    <option value="">Day</option>
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>

                  <select
                    id="tc-dob-month"
                    name="month"
                    aria-label="Date of Birth Month"
                    required
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    style={{
                      padding: '12px 10px',
                      borderRadius: '10px',
                      border: '1px solid #CBD5E1',
                      fontSize: '15px',
                      backgroundColor: '#FFF',
                    }}
                  >
                    <option value="">Month</option>
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>

                  <select
                    id="tc-dob-year"
                    name="year"
                    aria-label="Date of Birth Year"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    style={{
                      padding: '12px 10px',
                      borderRadius: '10px',
                      border: '1px solid #CBD5E1',
                      fontSize: '15px',
                      backgroundColor: '#FFF',
                    }}
                  >
                    <option value="">Year</option>
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                {fieldErrors.dob && (
                  <p style={{ color: '#CE4441', fontSize: '13px', marginTop: '6px' }}>
                    {fieldErrors.dob}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                style={{
                  width: '100%',
                  padding: '14px 24px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: '#CE4441',
                  color: '#FFFFFF',
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: status === 'submitting' ? 'wait' : 'pointer',
                }}
              >
                {status === 'submitting' ? 'Searching...' : 'Search Transfer Certificate'}
              </button>

              {message && (
                <div
                  role="status"
                  style={{
                    marginTop: '18px',
                    padding: '14px 16px',
                    borderRadius: '10px',
                    backgroundColor: status === 'error' ? '#FEF2F2' : '#F0FDF4',
                    border: `1px solid ${status === 'error' ? '#FECACA' : '#BBF7D0'}`,
                    color: status === 'error' ? '#991B1B' : '#166534',
                    fontSize: '14px',
                    lineHeight: 1.5,
                  }}
                >
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
