export default function HigherSecondaryContentSection() {
  return (
    <div className="elementor-element elementor-element-1208708a e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-54aa5e7f e-con-full e-flex e-con e-child">
          {/* Top 2-Column Grid: Feature Image + Higher Secondary Content */}
          <div className="elementor-element elementor-element-14fe1506 e-con-full e-grid e-con e-child">
            <div className="elementor-element elementor-element-4e3a4075 at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
              <img
                fetchPriority="high"
                decoding="async"
                width={2560}
                height={1707}
                src="/images/TCP_0029-scaled.jpg"
                alt="Flower Valley International School Higher Secondary Programme"
                className="attachment-full size-full wp-image-10095"
              />
            </div>

            <div className="elementor-element elementor-element-53ad4820 elementor-widget elementor-widget-text-editor reveal-up delay-100">
              <p>
                At FVIS, our Higher Secondary programme under the CBSE curriculum prepares students
                for higher education, competitive examinations, and successful careers. We offer a
                focused, supportive, and inspiring environment where students are guided to achieve
                academic excellence while building confidence and clarity about their future goals.
              </p>
              <p>
                Students can choose streams based on their interests and aspirations, including
                Science, Commerce, and Humanities, with well-structured academic guidance and expert
                faculty support. The curriculum emphasizes conceptual understanding, practical
                knowledge, research skills, and independent learning.
              </p>
              <p>
                Regular assessments, career counselling, competitive exam preparation support,
                laboratory work, and skill development programmes ensure students are fully prepared
                for university admissions and future opportunities.
              </p>
              <p>
                At FVIS, our Higher Secondary programme empowers students to become knowledgeable,
                responsible, and future-ready individuals capable of succeeding in a dynamic
                world.
              </p>
            </div>
          </div>

          {/* Bottom 3-Column Photo Cards */}
          <div className="elementor-element elementor-element-b35ca02 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-6f7efc3a e-con-full e-flex e-con e-child">
              <div
                aria-label="Higher Secondary Programme Learning Showcase 1"
                className="elementor-element elementor-element-10e7f572 e-con-full e-flex e-con e-child reveal-up"
              />
              <div
                aria-label="Higher Secondary Programme Learning Showcase 2"
                className="elementor-element elementor-element-52bcd3e8 e-con-full e-flex e-con e-child reveal-up delay-100"
              />
              <div
                aria-label="Higher Secondary Programme Learning Showcase 3"
                className="elementor-element elementor-element-64288fde e-con-full e-flex e-con e-child reveal-up delay-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
