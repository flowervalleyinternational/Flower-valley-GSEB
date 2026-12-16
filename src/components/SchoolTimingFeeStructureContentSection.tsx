import Image from 'next/image';

export default function SchoolTimingFeeStructureContentSection() {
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
                School Timing &amp; Fee Structure
              </h2>
            </div>
          </div>

          <div className="elementor-element elementor-element-87b9ef1 at-image-animation at-animation-image-none at-none elementor-widget elementor-widget-image reveal-up delay-200">
            <Image
              src="/images/Fee-Structure.jpg"
              alt="Flower Valley International School Fee Structure 2026-27"
              width={1536}
              height={1024}
              priority
              unoptimized
              className="attachment-full size-full wp-image-10214"
              style={{ width: 'auto', height: 'auto', maxWidth: '100%' }}
            />
          </div>
        </div>
      </div>

      <div className="elementor-element elementor-element-00641e3 e-flex e-con-boxed e-con e-parent">
        <div className="e-con-inner" />
      </div>
    </>
  );
}
