interface AgeCriteriaRow {
  className: string;
  ageRequirement: string;
}

const ageCriteriaRows: AgeCriteriaRow[] = [
  {
    className: 'Jr. K.G.',
    ageRequirement: '3 years completed – Less than 4 years as on 1st Jun',
  },
  {
    className: 'Sr. K.G.',
    ageRequirement: '4 years completed – Less than 5 years as on 1st Jun',
  },
  {
    className: 'Balvatika.',
    ageRequirement: '5 years completed – Less than 6 years as on 1st Jun',
  },
  {
    className: 'Grade 1.',
    ageRequirement: '6 years completed – Less than 7 years as on 1st Jun',
  },
];

export default function AgeCriteriaContentSection() {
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
                Age Criterea
              </h2>
            </div>
          </div>

          <div className="elementor-element elementor-element-a5ab5d6 elementor-widget__width-initial elementor-widget elementor-widget-text-editor reveal-up delay-200">
            <table className="age-criteria-table" width={1200}>
              <tbody>
                <tr>
                  <td className="age-criteria-cell">
                    <h4>
                      <strong>Class</strong>
                    </h4>
                  </td>
                  <td className="age-criteria-cell">
                    <h4>
                      <strong>Age{'\u00A0'}</strong>
                    </h4>
                  </td>
                </tr>
                {ageCriteriaRows.map((row) => (
                  <tr key={row.className}>
                    <td className="age-criteria-cell">{row.className}</td>
                    <td className="age-criteria-cell">{row.ageRequirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner" />
      </div>
    </>
  );
}
