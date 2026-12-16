export default function HolisticReportCardContentSection() {
  return (
    <div className="elementor-element elementor-element-28e7caeb e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-4620656c e-con-full e-flex e-con e-child">
          {/* Top 2-Column Grid: Holistic Progress Card Image + Description */}
          <div className="elementor-element elementor-element-6b04e11f e-con-full e-grid e-con e-child">
            <div className="elementor-element elementor-element-5587c120 at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
              <img
                fetchPriority="high"
                decoding="async"
                width={2560}
                height={1706}
                src="/images/TCP_0339-scaled.jpg"
                alt="Flower Valley International School Holistic Progress Card"
                className="attachment-full size-full wp-image-10110"
              />
            </div>

            <div className="elementor-element elementor-element-21f3168a elementor-widget elementor-widget-text-editor reveal-up">
              <p>
                In our school, assessments are viewed as tools for learning rather than merely as
                endpoints. We assess students in both scholastic and co-scholastic areas throughout
                the year, with a strong emphasis on continuous academic performance and
                comprehensive evaluation.
              </p>
              <p>
                Our holistic progress card presents a complete picture of each child’s growth across
                curricular and co-curricular domains, reflecting their overall development,
                achievements, skills, and personal progress.
              </p>
            </div>
          </div>

          {/* Bottom 3-Column Photo Cards */}
          <div className="elementor-element elementor-element-332d0678 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-2b276346 e-con-full e-flex e-con e-child">
              <div
                aria-label="Holistic Report Card Showcase 1"
                className="elementor-element elementor-element-26fd7991 e-con-full e-flex e-con e-child reveal-up"
              />
              <div
                aria-label="Holistic Report Card Showcase 2"
                className="elementor-element elementor-element-62c5458c e-con-full e-flex e-con e-child reveal-up delay-100"
              />
              <div
                aria-label="Holistic Report Card Showcase 3"
                className="elementor-element elementor-element-5f4df31a e-con-full e-flex e-con e-child reveal-up delay-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
