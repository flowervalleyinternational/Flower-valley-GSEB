import type { ReactNode } from 'react';
import Link from 'next/link';
import { env, getSchoolUrl } from '@/config/env';

interface DisclosureRow {
  sl: string;
  label: ReactNode;
  value: ReactNode;
  valueCentered?: boolean;
  valueMinWidth?: string;
}

const sectionARows: DisclosureRow[] = [
  {
    sl: '1',
    label: 'Name of the School',
    value: <b>{'\u00A0'}Flower Valley International School{'\u00A0'}</b>,
    valueMinWidth: '180px',
  },
  {
    sl: '2',
    label: 'Affiliation No. (If Applicable)',
    value: 'In process',
    valueMinWidth: '180px',
  },
  {
    sl: '3',
    label: 'School Code (If Applicable)',
    value: 'In process',
    valueMinWidth: '180px',
  },
  {
    sl: '4',
    label: 'Complete Address With Pin Code',
    value: '\u00A0Makhaniya Faliyu, Near VariyavRingroad, Variyav, Surat-394520.\u00A0',
    valueMinWidth: '180px',
  },
  {
    sl: '5',
    label: 'Principal Name & Qualification',
    value: '\u00A0\u00A0Pooja Mandviwala (M.A B.ed)',
    valueMinWidth: '180px',
  },
  {
    sl: '6',
    label: 'School Email ID',
    value: '\u00A0\u00A0fvisaffiliation@gmail.com\u00A0',
    valueMinWidth: '180px',
  },
  {
    sl: '7',
    label: 'Contact Details (Landline/Mobile)',
    value: '\u00A07567663000',
    valueMinWidth: '180px',
  },
];

const UPLOAD_INDENT = '\u00A0 '.repeat(9);
const UPLOAD_INDENT_SHORT = '\u00A0 '.repeat(8) + '\u00A0';

const sectionBRows: DisclosureRow[] = [
  {
    sl: '1',
    label: 'Copies of Affiliation/Upgradation Letter and Recent Extension of Affiliation, If Any',
    value: `${'\u00A0 '.repeat(7)}\u00A0Proposed`,
  },
  {
    sl: '2',
    label: 'Copies of Societies/Trust/Company Registration/Renewal Certificate, As Applicable',
    value: (
      <>
        {UPLOAD_INDENT}
        <strong>
          <a href={getSchoolUrl('/wp-content/uploads/2026/05/Trust-deed.pdf')}>
            View
          </a>
        </strong>
      </>
    ),
  },
  {
    sl: '3',
    label: 'Copy of No Objection Certificate (NOC) Issued, If Applicable, by the State Govt./UT',
    value: `${'\u00A0 '.repeat(10)}View`,
  },
  {
    sl: '4',
    label: 'Copies of Recognition Certificate Under RTE Act, 2009, and Its Renewal If Applicable',
    value: (
      <>
        {UPLOAD_INDENT}
        <strong>
          <a href={getSchoolUrl('/wp-content/uploads/2026/08/Recog-6-8-1.pdf')}>
            View
          </a>
        </strong>
      </>
    ),
  },
  {
    sl: '5',
    label: 'Copy of Valid Building Safety Certificate as Per the National Building Code',
    value: (
      <>
        {UPLOAD_INDENT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/08/Building-safety-Cert.pdf')}>
          <strong>View</strong>
        </a>
      </>
    ),
  },
  {
    sl: '6',
    label: 'Copy of Valid Fire Safety Certificate Issued by the Competent Authority',
    value: (
      <>
        {UPLOAD_INDENT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/08/fire-Safety.pdf')}>
          <strong>View</strong>
        </a>
      </>
    ),
  },
  {
    sl: '7',
    label:
      'Copy of the DEO Certificate Submitted by the School for Affiliation/Upgradation/Extension of Affiliation or Self Certification by School',
    value: (
      <>
        {UPLOAD_INDENT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/08/GetSelfCertificationPdf1.pdf')}>
          <strong>View</strong>
        </a>
      </>
    ),
  },
  {
    sl: '8',
    label:
      'Copies of Valid Drinking Water, Health and Sanitation Certificates and Water Testing Report',
    value: (
      <>
        {UPLOAD_INDENT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/08/Safe-drinking.pdf')}>
          <strong>View</strong>
        </a>
      </>
    ),
  },
];

const sectionCRows: DisclosureRow[] = [
  {
    sl: '1',
    label: 'Fee Structure of the School',
    value: (
      <>
        {UPLOAD_INDENT}
        <Link href="/school-timing-fee-structure">
          <b>View</b>
        </Link>
      </>
    ),
  },
  {
    sl: '2',
    label: 'Annual Academic Calendar',
    value: (
      <>
        {UPLOAD_INDENT_SHORT}
        <Link href="/annual-calendar">
          <strong>View</strong>
        </Link>
      </>
    ),
  },
  {
    sl: '3',
    label: 'List of School Management Committee (SMC)',
    value: (
      <b>
        {UPLOAD_INDENT_SHORT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/08/SMC.pdf')}>
          View
        </a>
      </b>
    ),
  },
  {
    sl: '4',
    label: 'List of Parents Teachers Association (PTA) Members',
    value: (
      <>
        {UPLOAD_INDENT_SHORT}
        <a href={getSchoolUrl('/wp-content/uploads/2026/05/PTA-FVIS.pdf')}>
          <strong>View</strong>
        </a>
      </>
    ),
  },
  {
    sl: '5',
    label: 'Last Three-Year Result of the Board Examination (As Per Applicability)',
    value: `${'\u00A0 '.repeat(10)}NA`,
  },
];

const sectionERows: DisclosureRow[] = [
  {
    sl: '1',
    label: 'Total Campus Area of the School (in Sqr Mtr)',
    value: '4549 sq mts',
    valueCentered: true,
  },
  {
    sl: '2',
    label: 'No. and Size of the Classroom (in Sqr Mtr)',
    value: (
      <>
        57 nos each 66.97_Sq
        <br />
        mts
      </>
    ),
    valueCentered: true,
  },
  {
    sl: '3',
    label: 'No. and Size of Laboratories Including Computer Labs (in Sqr Mtr)',
    value: (
      <>
        6 LABS:
        <br />
        1 Chemistry Lab
        <br />
        – 79.90 sq mts
        <br />
        1 Physics Lab – 66.97
        <br />
        sq mts.
        <br />
        1 Biology Lab – 66.97
        <br />
        sq mts.
        <br />
        1 Mathematics Lab –
        <br />
        62.54 sq mts.
        <br />
        1 Computer Lab –
        <br />
        116.90 sq mts
        <br />
        1 Composite lab 81.33
        <br />
        sq mts
      </>
    ),
    valueCentered: true,
  },
  {
    sl: '4',
    label: 'No. and Size of Library (in Sqr Mtr)',
    value: '166.58 sq mts',
    valueCentered: true,
  },
  {
    sl: '5',
    label: 'Internet Facility (Yes/No)',
    value: 'Yes',
    valueCentered: true,
  },
  {
    sl: '6',
    label: 'No. of Girls Toilets',
    value: '40',
    valueCentered: true,
  },
  {
    sl: '7',
    label: 'No. of Boys Toilets',
    value: '95',
    valueCentered: true,
  },
  {
    sl: '8',
    label: 'No. of CWSN Toilets',
    value: '10',
    valueCentered: true,
  },
  {
    sl: '9',
    label:
      'Link of YouTube Video of the Inspection of School Covering the Infrastructure of the School',
    value: (
      <a
        href={env.inspectionVideoUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Link- {env.inspectionVideoUrl}
      </a>
    ),
  },
];

function BoardResultTable({ title }: { title: string }) {
  return (
    <>
      <div className="mpd-sub-heading">{title}</div>
      <div className="mpd-scroll-x">
        <table className="mpd-table mpd-table-wide">
          <thead>
            <tr>
              <th className="mpd-th" style={{ width: '60px' }}>
                S.NO.
              </th>
              <th className="mpd-th">Year</th>
              <th className="mpd-th">No. of Registered Students</th>
              <th className="mpd-th">No. of Students Passed</th>
              <th className="mpd-th">Pass Percentage</th>
              <th className="mpd-th">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {['1', '2', '3'].map((sl, index) => {
              const rowClass = index % 2 === 0 ? 'mpd-row-even' : 'mpd-row-odd';
              return (
                <tr key={sl} className={rowClass}>
                  <td className={`mpd-td mpd-td-sl ${rowClass}`}>{sl}</td>
                  <td
                    className={`mpd-td ${rowClass}`}
                    style={
                      index === 2 && title === 'Result Class: X'
                        ? { textAlign: 'center' }
                        : undefined
                    }
                  >
                    {'\u00A0'}
                  </td>
                  <td className={`mpd-td ${rowClass}`} style={{ textAlign: 'center' }}>
                    {'\u00A0'}
                  </td>
                  <td className={`mpd-td ${rowClass}`} style={{ textAlign: 'center' }}>
                    {'\u00A0'}
                  </td>
                  <td className={`mpd-td ${rowClass}`} style={{ textAlign: 'center' }}>
                    {'\u00A0'}
                  </td>
                  <td className={`mpd-td ${rowClass}`} style={{ textAlign: 'center' }}>
                    {'\u00A0 \u00A0 NA'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ThreeColumnDisclosureTable({
  slHeader,
  middleHeader,
  rightHeader,
  rightWidth,
  rows,
}: {
  slHeader: string;
  middleHeader: string;
  rightHeader: string;
  rightWidth?: string;
  rows: DisclosureRow[];
}) {
  return (
    <div className="mpd-scroll-x">
      <table className="mpd-table">
        <thead>
          <tr>
            <th className="mpd-th" style={{ width: '60px' }}>
              {slHeader}
            </th>
            <th className="mpd-th">{middleHeader}</th>
            <th
              className="mpd-th"
              style={rightWidth ? { width: rightWidth } : undefined}
            >
              {rightHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const rowClass = index % 2 === 0 ? 'mpd-row-even' : 'mpd-row-odd';
            return (
              <tr key={row.sl} className={rowClass}>
                <td className={`mpd-td mpd-td-sl ${rowClass}`}>{row.sl}</td>
                <td className={`mpd-td mpd-td-label ${rowClass}`}>{row.label}</td>
                <td
                  className={`mpd-td ${rowClass}`}
                  style={{
                    ...(row.valueMinWidth ? { minWidth: row.valueMinWidth } : {}),
                    ...(row.valueCentered ? { textAlign: 'center' } : {}),
                  }}
                >
                  {row.value}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function MandatoryPublicDisclosureSection() {
  return (
    <>
      {/* Section Heading Banner */}
      <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner">
          <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
              <h3 className="elementor-heading-title elementor-size-default">
                Our  Admissions
              </h3>
            </div>
            <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading reveal-up delay-100">
              <h2 className="elementor-heading-title elementor-size-default">
                <a
                  href={getSchoolUrl('/wp-content/uploads/2026/08/Mandatory-Disclosure-2.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mandatory Public Disclosure
                </a>
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Disclosure Tables Container */}
      <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner">
          <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor">
            <div className="mpd-table-wrap">
              <p />
              <p />

              <div>
                <span style={{ textDecoration: 'underline' }}>
                  <strong>Mandatory Disclosure Pdf</strong>
                </span>
                <strong>{'\u00A0 '.repeat(36)}</strong>
                <a
                  href={getSchoolUrl('/wp-content/uploads/2026/08/Mandatory-Disclosure-Details-final-1.pdf')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              </div>

              {/* ===== SECTION A ===== */}
              <div className="mpd-section-heading">A: General Information</div>
              <ThreeColumnDisclosureTable
                slHeader="SL NO."
                middleHeader="Information"
                rightHeader="Details"
                rows={sectionARows}
              />

              <p />

              {/* ===== SECTION B ===== */}
              <div className="mpd-section-heading">B: Documents and Information</div>
              <ThreeColumnDisclosureTable
                slHeader="SL NO."
                middleHeader="Documents / Information"
                rightHeader="Upload Documents"
                rightWidth="180px"
                rows={sectionBRows}
              />

              <p />

              {/* ===== SECTION C ===== */}
              <div className="mpd-section-heading">C: Result and Academics</div>
              <ThreeColumnDisclosureTable
                slHeader="S.NO."
                middleHeader="Documents / Information"
                rightHeader="Upload Documents"
                rightWidth="180px"
                rows={sectionCRows}
              />

              <p />
              <BoardResultTable title="Result Class: X" />

              <p />
              <BoardResultTable title="Result Class: XII" />

              <p />

              {/* ===== SECTION D ===== */}
              <div className="mpd-section-heading">D: Staff (Teaching)</div>
              <div className="mpd-scroll-x">
                <table className="mpd-table">
                  <thead>
                    <tr>
                      <th className="mpd-th" style={{ width: '50px' }}>
                        S. No.
                      </th>
                      <th className="mpd-th">Information</th>
                      <th className="mpd-th" style={{ width: '150px' }}>
                        Number / Strength
                      </th>
                      <th className="mpd-th">{'\u00A0'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="mpd-row-even">
                      <td className="mpd-td mpd-td-sl mpd-row-even">1</td>
                      <td className="mpd-td mpd-td-label mpd-row-even">Principal</td>
                      <td className="mpd-td mpd-row-even">
                        {'\u00A0 '.repeat(9) + '\u00A0 1'}
                      </td>
                      <td className="mpd-td mpd-row-even">{'\u00A0'}</td>
                    </tr>
                    <tr className="mpd-row-odd">
                      <td className="mpd-td mpd-td-sl mpd-row-odd">2</td>
                      <td className="mpd-td mpd-td-label mpd-row-odd">
                        Vice Principal
                      </td>
                      <td className="mpd-td mpd-row-odd">
                        {'\u00A0 '.repeat(9) + 'NA'}
                      </td>
                      <td className="mpd-td mpd-row-odd">{'\u00A0'}</td>
                    </tr>
                    <tr className="mpd-row-even">
                      <td className="mpd-td mpd-td-sl mpd-row-even">3</td>
                      <td className="mpd-td mpd-td-label mpd-row-even">
                        Headmistress / Headmaster
                      </td>
                      <td className="mpd-td mpd-row-even">
                        {'\u00A0 '.repeat(9) + 'NA'}
                      </td>
                      <td className="mpd-td mpd-row-even">{'\u00A0'}</td>
                    </tr>
                    <tr className="mpd-row-odd">
                      <td className="mpd-td mpd-td-sl mpd-row-odd">4</td>
                      <td
                        className="mpd-td mpd-td-label mpd-row-odd"
                        style={{ verticalAlign: 'top' }}
                      >
                        <p>
                          Total No. of{'\u00A0'} Teachers
                          <br />
                          <span
                            style={{
                              display: 'block',
                              paddingLeft: '14px',
                              fontWeight: 400,
                              fontSize: '13px',
                              color: '#555',
                            }}
                          >
                            • PGT
                          </span>
                          <br />
                          <span
                            style={{
                              display: 'block',
                              paddingLeft: '14px',
                              fontWeight: 400,
                              fontSize: '13px',
                              color: '#555',
                            }}
                          >
                            • TGT
                          </span>
                          <br />
                          <span
                            style={{
                              display: 'block',
                              paddingLeft: '14px',
                              fontWeight: 400,
                              fontSize: '13px',
                              color: '#555',
                            }}
                          >
                            • PRT
                          </span>
                        </p>
                        <p>
                          {'\u00A0 \u00A0.\u00A0 \u00A0'}
                          <span
                            style={{
                              color: '#555555',
                              fontSize: '13px',
                              fontWeight: 400,
                              fontFamily: 'inherit',
                            }}
                          >
                            NTT
                          </span>
                        </p>
                      </td>
                      <td
                        className="mpd-td mpd-row-odd"
                        style={{ verticalAlign: 'top' }}
                      >
                        <p style={{ textAlign: 'center' }}>27</p>
                        <p style={{ textAlign: 'center' }}>8 PGT</p>
                        <p style={{ textAlign: 'center' }}>6 TGT</p>
                        <p style={{ textAlign: 'center' }}>7 PRT</p>
                        <p style={{ textAlign: 'center' }}>2</p>
                      </td>
                      <td
                        className="mpd-td mpd-row-odd"
                        style={{ verticalAlign: 'top', textAlign: 'center' }}
                      >
                        {'\u00A0'}
                      </td>
                    </tr>
                    <tr className="mpd-row-even">
                      <td className="mpd-td mpd-td-sl mpd-row-even">5</td>
                      <td className="mpd-td mpd-td-label mpd-row-even">
                        Teachers Section Ratio
                      </td>
                      <td
                        className="mpd-td mpd-row-even"
                        style={{ textAlign: 'center' }}
                      >
                        1:1:5
                      </td>
                      <td className="mpd-td mpd-row-even">{'\u00A0'}</td>
                    </tr>
                    <tr className="mpd-row-odd">
                      <td className="mpd-td mpd-td-sl mpd-row-odd">6</td>
                      <td className="mpd-td mpd-td-label mpd-row-odd">
                        Details of Special Educator
                      </td>
                      <td
                        className="mpd-td mpd-row-odd"
                        style={{ textAlign: 'center' }}
                      >
                        Ms Ekta Dave
                      </td>
                      <td className="mpd-td mpd-row-odd">{'\u00A0'}</td>
                    </tr>
                    <tr className="mpd-row-even">
                      <td className="mpd-td mpd-td-sl mpd-row-even">7</td>
                      <td className="mpd-td mpd-td-label mpd-row-even">
                        Details of Counsellor &amp; Wellness Teacher
                      </td>
                      <td
                        className="mpd-td mpd-row-even"
                        style={{ textAlign: 'center' }}
                      >
                        Ms Mini Mathews
                      </td>
                      <td className="mpd-td mpd-row-even">{'\u00A0'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p />

              {/* ===== SECTION E ===== */}
              <div className="mpd-section-heading">E: School Infrastructure</div>
              <ThreeColumnDisclosureTable
                slHeader="S. No."
                middleHeader="Information"
                rightHeader="Details"
                rightWidth="220px"
                rows={sectionERows}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
