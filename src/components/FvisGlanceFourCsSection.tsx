import Link from 'next/link';

const steps = [
  {
    number: '01',
    title: 'Comfort Building',
    description:
      'Children start their day in a friendly and safe environment where they feel comfortable.',
    variant: 'is-accent',
    numberFirst: false,
    delayClass: '',
  },
  {
    number: '02',
    title: 'Understanding',
    description:
      'Children start their day in a friendly and safe environment where they feel comfortable.',
    variant: 'is-gradient',
    numberFirst: false,
    delayClass: 'delay-100',
  },
  {
    number: '03',
    title: 'Creative Expression',
    description:
      'Children start their day in a friendly and safe environment where they feel comfortable.',
    variant: 'is-gradient',
    numberFirst: true,
    delayClass: 'delay-200',
  },
  {
    number: '04',
    title: 'Celebrating Milestones',
    description:
      'Children start their day in a friendly and safe environment where they feel comfortable.',
    variant: 'is-accent',
    numberFirst: true,
    delayClass: 'delay-300',
  },
];

export default function FvisGlanceFourCsSection() {
  return (
    <div className="elementor-element elementor-element-5c0c7e6 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        {/* Left Column: How It Work / 4 C's Concept */}
        <div className="elementor-element elementor-element-3f2202e e-con-full e-flex e-con e-child">
          <div className="elementor-element elementor-element-aad8679 section-title elementor-widget elementor-widget-heading reveal-up">
            <h3 className="elementor-heading-title elementor-size-default">
              How It Work
            </h3>
          </div>

          <div className="elementor-element elementor-element-245da76 elementor-widget elementor-widget-heading reveal-up delay-100">
            <h3 className="elementor-heading-title elementor-size-default">
              4 C&apos;s concept : Communication, Collaboration, Critical
              Thinking and Creativity
            </h3>
          </div>

          <div className="elementor-element elementor-element-6a953fc elementor-widget elementor-widget-text-editor reveal-up delay-150">
            <p>
              At FVIS we emphasize these skills as fundamental for 21st-century
              learning, ensuring a comprehensive and meaningful educational
              journey for our students.
            </p>
            <p>
              Floryites are Critical thinkers who questions, claims and seeks
              truth. They think in a way that’s unique to them .They are
              Collaborators who work in groups and create something bigger and
              better than they can on their own. At FVIS,floryites communicates
              efficiently to convey their ideas.
            </p>
          </div>
        </div>

        {/* Right Column: 2x2 Grid with Center Rotating Contact Circle */}
        <div className="elementor-element elementor-element-9296f43 e-con-full e-flex e-con e-child">
          {steps.map((step) => {
            const textBlock = (
              <div className="elementor-widget elementor-widget-icon-box">
                <div className="elementor-icon-box-wrapper">
                  <div className="elementor-icon-box-content">
                    <h3 className="elementor-icon-box-title">
                      <span>{step.title}</span>
                    </h3>
                    <p className="elementor-icon-box-description">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );

            const numberBlock = (
              <div className="four-c-step-num elementor-widget elementor-widget-heading">
                <h2 className="elementor-heading-title elementor-size-default">
                  {step.number}
                </h2>
              </div>
            );

            return (
              <div
                key={step.number}
                className={`elementor-element four-c-step-card ${step.variant} e-con-full e-flex e-con e-child reveal-up ${step.delayClass}`}
              >
                {step.numberFirst ? (
                  <>
                    {numberBlock}
                    {textBlock}
                  </>
                ) : (
                  <>
                    {textBlock}
                    {numberBlock}
                  </>
                )}
              </div>
            );
          })}

          {/* Center Rotating Circular Contact Us Badge */}
          <div className="elementor-element elementor-element-93ac752 e-con-full e-transform elementor-hidden-mobile e-flex e-con e-child">
            <div className="elementor-element elementor-element-9572ffb play-video-circle elementor-widget elementor-widget-text-path">
              <div className="e-text-path">
                <Link href="/contact-us" aria-label="Contact Us">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="250.5"
                    height="250.5"
                    viewBox="0 0 250.5 250.5"
                  >
                    <path
                      d="M.25,125.25a125,125,0,1,1,125,125,125,125,0,0,1-125-125"
                      id="e-path-9572ffb"
                    />
                    <text>
                      <textPath
                        id="e-text-path-9572ffb"
                        href="#e-path-9572ffb"
                        startOffset="0%"
                      >
                        Contact Us * Contact Us * Contact Us *
                      </textPath>
                    </text>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
