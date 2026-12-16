import type { ReactNode } from 'react';

interface TrusteeBlock {
  sectionClass: string;
  rowClass: string;
  imageColClass: string;
  imageWidgetClass: string;
  contentColClass: string;
  headingWidgetClass: string;
  editorWidgetClass: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  isPriority?: boolean;
  heading: string;
  message: ReactNode;
}

const trusteeBlocks: TrusteeBlock[] = [
  {
    sectionClass: 'elementor-element-9203daf',
    rowClass: 'elementor-element-8c5c678',
    imageColClass: 'elementor-element-8850186',
    imageWidgetClass: 'elementor-element-da2f8ac',
    contentColClass: 'elementor-element-0f8120c',
    headingWidgetClass: 'elementor-element-7c6978c',
    editorWidgetClass: 'elementor-element-8025575',
    imageSrc: '/images/RAMESH-SIR-WEB.jpg',
    imageAlt: 'Shri Rameshbhai Tulsibhai Bhalani — Trustee, Flower Valley International School',
    imageWidth: 500,
    imageHeight: 552,
    isPriority: true,
    heading: 'Trustee’s message',
    message: (
      <>
        <p>
          <strong>Dear Parents,</strong>
        </p>
        <p>
          As a trustee of <strong>Flower Valley&nbsp; International School</strong>, I feel very&nbsp;
          honoured to be part of an educational institution that has a&nbsp; rich history of
          excellence, a vibrant present and an exciting future. As trustees we all are here to guide
          the school’s mission, uphold its values and ensure that it continues to be a place of
          learning, growth and&nbsp; inspiration.
        </p>
        <p>
          At Flower Valley International&nbsp; School, we believe in the power of education to shape
          lives, build&nbsp; character and unlock potential. It’s a belief that has driven us to
          invest our time, energy and resources into this institution. We are dedicated in providing
          a supportive and&nbsp; enriching environment where&nbsp; students are encouraged to excel
          academically, socially and&nbsp; personally.
        </p>
        <p>
          We are deeply thankful for the trust you have placed in us. We invite you to join us in{' '}
          <br />
          this journey of educational growth and excellence. Together, we can ensure that Flower{' '}
          <br />
          Valley International School continues to be a place where dreams are nurtured, futures{' '}
          <br />
          are shaped and students are prepared to embrace the world with confidence and purpose.{' '}
          <br />
          If you have any questions, suggestions or would like to get involved, we welcome your{' '}
          <br />
          inputs and participation. Together, we can become the power of Flower Valley <br />
          International School to achieve its full potential.
        </p>
        <p>
          <strong>Shri Rameshbhai Tulsibhai Bhalani</strong>
        </p>
        <p>&nbsp;</p>
      </>
    ),
  },
  {
    sectionClass: 'elementor-element-40606cc',
    rowClass: 'elementor-element-7d8b8c5',
    imageColClass: 'elementor-element-246d522',
    imageWidgetClass: 'elementor-element-47aeee4',
    contentColClass: 'elementor-element-cd0c5ec',
    headingWidgetClass: 'elementor-element-2b2106c',
    editorWidgetClass: 'elementor-element-e818450',
    imageSrc: '/images/WhatsApp-Image-2026-05-22-at-12.50.49-PM.jpeg',
    imageAlt: 'Mr. Nilesh Jasani — Trustee, Flower Valley International School',
    imageWidth: 1280,
    imageHeight: 853,
    heading: 'Trustee’s message',
    message: (
      <>
        <p>
          <strong>I firmly believe …</strong>
          <br />
          “If you can imagine it, you can become it ….If you can dream it you can achieve it”
        </p>
        <p>
          Striving to be better than the best!
          <br />
          <br />
          Excellence is a journey and not a destination. The price of excellence is discipline,
          perseverance determination and focus. At FVIS, we wish to inculcate in the students the
          passion for excellence and give them strength to dare to dream and conquer. Whether it is
          academics or extra-curricular activities, each child will be encouraged to focus to
          achieve excellence. We believe in nurturing high intellectual standards along with strong
          moral values. We take pride in maintaining a diverse and inclusive school community where
          every student feels valued, respected and is provided with equal opportunities to succeed .
          Our vision is to inspire and empower young minds to become innovative thinkers,
          compassionate leaders and responsible global citizens. We strive to create an environment
          that nurtures culture ,curiosity, sparks creativity, ethics, moral values and promotes
          lifelong learning.
          <br />
          <br />
          I have been associated with the educational field for the past 10 years and it has been my
          constant endeavour to support and strengthen our institutions to shape the future of our
          society. At Flower Valley International School, we remain committed to upholding the
          highest standards of education and values.
          <br />
          <br />
          Our schools have achieved many milestones during the journey and stands out as a hallmark
          of quality education. I am confident that in all our forthcoming endeavours, we will
          achieve pinnacles of success and glory.
          <br />
          <br />
          <strong>Warm Regards,</strong>
          <br />
          <strong>Mr. Nilesh Jasani</strong>
          <br />
          <strong>Trustee</strong>
        </p>
      </>
    ),
  },
];

export default function FoundersDeskMessagesSection() {
  return (
    <>
      {trusteeBlocks.map((block) => (
        <div
          key={block.sectionClass}
          className={`elementor-element ${block.sectionClass} e-flex e-con-boxed e-con e-parent`}
        >
          <div className="e-con-inner">
            <div className={`elementor-element ${block.rowClass} e-con-full e-flex e-con e-child`}>
              <div
                className={`elementor-element ${block.imageColClass} e-con-full e-flex e-con e-child`}
              >
                <div
                  className={`elementor-element ${block.imageWidgetClass} at-shiny-glass-effect team-single-image image-height at-animation-image-style-1 elementor-widget elementor-widget-image`}
                >
                  <img
                    fetchPriority={block.isPriority ? 'high' : undefined}
                    decoding="async"
                    width={block.imageWidth}
                    height={block.imageHeight}
                    src={block.imageSrc}
                    alt={block.imageAlt}
                    className="attachment-full size-full"
                  />
                </div>
              </div>

              <div
                className={`elementor-element ${block.contentColClass} e-con-full e-flex e-con e-child`}
              >
                <div
                  className={`elementor-element ${block.headingWidgetClass} at-heading-animation at-animation-heading-style-3 elementor-widget elementor-widget-heading`}
                >
                  <h2 className="elementor-heading-title elementor-size-default reveal-up">
                    {block.heading}
                  </h2>
                </div>

                <div
                  className={`elementor-element ${block.editorWidgetClass} elementor-widget elementor-widget-text-editor reveal-up delay-100`}
                >
                  {block.message}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
