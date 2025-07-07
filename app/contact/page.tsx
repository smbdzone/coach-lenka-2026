import ContactConsultation from "@/app/components/contactSections/ContactConsultation";
import ContactFormSection from "@/app/components/contactSections/ContactFormSection";

import ContactHaveQuestion from "@/app/components/contactSections/ContactHaveQuestion";
import React from "react";

const contact = () => {
  return (
    <div className=" bg-[#272727] flex flex-col">
      <div className="bg-[url(/images/background_shapes/contactBorderBottom.png)] mb-3 bg-cover bg-no-repeat overflow-hidden  bg-center isolate">
        <ContactHaveQuestion />
      </div>
      <div className="px-3 sm:px-6 lg:px-12 pb-2 sm:py-6 lg:py-10 xl:py-16">
        <ContactFormSection />
      </div>
      <div className="px-3 sm:px-6 lg:px-12 py-8 lg:py-16">
        <ContactConsultation />
      </div>
    </div>
  );
};

export default contact;
