export default function StudentCouncilContentSection() {
  return (
    <div className="elementor-element elementor-element-e18c942 e-flex e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        <div className="elementor-element elementor-element-4a446f6 e-con-full e-flex e-con e-child">
          {/* Top 2-Column Grid: Image + Student Council Description */}
          <div className="elementor-element elementor-element-77199c6 e-con-full e-grid e-con e-child">
            <div className="elementor-element elementor-element-8debcd5 at-image-animation at-animation-image-style-1 at-shiny-glass-effect page-single-image elementor-widget elementor-widget-image">
              <img
                fetchPriority="high"
                decoding="async"
                width={2560}
                height={1440}
                src="/images/IMG_6876-scaled.jpg"
                alt="Flower Valley International School Student Council"
                className="attachment-full size-full wp-image-10650"
              />
            </div>

            <div className="elementor-element elementor-element-282ff07 elementor-widget elementor-widget-text-editor reveal-up delay-100">
              <p>
                The student council plays a key role in our school. Participating as a student
                council member is a rewarding and challenging experience. The student council
                comprises of Head Boy and Head Girl, Vice-Head Boy and Vice-Head Girl, House
                Captains, Vice Captains and Prefects and Directors of various clubs. The members of
                the council are selected through nominations followed by interviews.
              </p>
              <p>
                The council helps in developing the culture of participation throughout the school.
                This commitment manifests itself as a whole school ethos—seen not only in policies
                and planning but in the values and attitudes that dominate the school. A clear and
                sustained commitment to a full system of house councils and directors, with regular
                and formalized meetings, timetabled and systematic ways for providing feedback and
                the generation of sub-committees to involve as many students as possible.
              </p>
              <p>
                Inter-house activities and competitions are conducted regularly and scores are
                awarded to winning teams. The House with the maximum score in sports activities is
                awarded House Cup on the Sports Day/ Annual day.
              </p>
            </div>
          </div>

          {/* Bottom 3-Column Photo Cards */}
          <div className="elementor-element elementor-element-d6e4069 e-con-full e-flex e-con e-child">
            <div className="elementor-element elementor-element-ce33949 e-con-full e-flex e-con e-child">
              <div
                aria-label="Student Council Investiture and House Leaders"
                className="elementor-element elementor-element-ad4dd2b e-con-full e-flex e-con e-child reveal-up"
              />
              <div
                aria-label="Student Council Activities and Teamwork"
                className="elementor-element elementor-element-99e1a05 e-con-full e-flex e-con e-child reveal-up delay-100"
              />
              <div
                aria-label="Student Council Leadership and House Cup"
                className="elementor-element elementor-element-c71e0a6 e-con-full e-flex e-con e-child reveal-up delay-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
