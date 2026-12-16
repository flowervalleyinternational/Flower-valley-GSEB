interface OlympiadExamRow {
  exam: string;
  day: string;
  suffix: string;
  rest: string;
}

const olympiadSchedule: OlympiadExamRow[] = [
  {
    exam: 'IGKO – General Knowledge Olympiad',
    day: '6',
    suffix: 'th',
    rest: ' October 2026',
  },
  {
    exam: 'IEO – English Olympiad',
    day: '27',
    suffix: 'th',
    rest: ' October 2026',
  },
  {
    exam: 'ISO – Olympiad',
    day: '3',
    suffix: 'rd',
    rest: ' December 2026',
  },
  {
    exam: 'IMO – Mathematics Olympiad',
    day: '10',
    suffix: 'th',
    rest: ' December 2026 |',
  },
  {
    exam: 'ICSO – Science Olympiad',
    day: '17',
    suffix: 'th',
    rest: ' December 2026',
  },
];

export default function CircularContentSection() {
  return (
    <>
      <div className="elementor-element elementor-element-899d536 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner">
          <div className="elementor-element elementor-element-5c6c831 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-a7c9cce section-title at-heading-animation at-animation-heading-none elementor-widget elementor-widget-heading reveal-up">
              <h3 className="elementor-heading-title elementor-size-default">
                Our {'\u00A0'}Admissions
              </h3>
            </div>

            <div className="elementor-element elementor-element-723f6b1 at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading">
              <h2 className="elementor-heading-title elementor-size-default reveal-up delay-100">
                Circulars
              </h2>
            </div>
          </div>

          <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-drop-cap-yes elementor-drop-cap-view-default elementor-widget elementor-widget-text-editor reveal-up delay-200">
            <p>
              <strong>C</strong>
              <strong>ir.13/FVIS/2026-27</strong>
            </p>
            <p>Dear Parents,</p>
            <p>Greetings from FVIS!!</p>
            <p>
              This is to inform you that the Olympiad Examinations will be
              conducted in the school premises on the respective dates mentioned
              below:
            </p>
            <table>
              <tbody>
                <tr>
                  <td width={286}>
                    <p>Olympiad Examination</p>
                  </td>
                  <td width={315}>
                    <p>Dates</p>
                  </td>
                </tr>
                {olympiadSchedule.map((row) => (
                  <tr key={row.exam}>
                    <td width={286}>
                      <p>{row.exam}</p>
                    </td>
                    <td width={315}>
                      <p>
                        {row.day}
                        <sup>{row.suffix}</sup>
                        {row.rest}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Important Instructions:</p>
            <p>
              The examinations{' '}
              <strong>will be conducted in the school only</strong> on the dates
              mentioned above.Students are requested to practice regularly at
              home and prepare thoroughly for the respective examinations.A
              doubt-solving session will be conducted one week before each
              examination for students who have any doubts or require
              clarification.
            </p>
            <p>
              Students are encouraged to make the best use of these sessions and
              come prepared with their questions.We wish all our participating
              students the very best for their Olympiad examinations!{'\u00A0'}{' '}
              In case of any queries pl feel free to connect us.
            </p>
            <p>Thank you for your cooperation and support.</p>
            <p>Regards,</p>
          </div>

          <div className="elementor-element elementor-element-232e0a3 e-con-full e-flex e-con e-child" />
          <div className="elementor-element elementor-element-2273d03 e-con-full e-flex e-con e-child" />
        </div>
      </div>

      <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner" />
      </div>
    </>
  );
}
