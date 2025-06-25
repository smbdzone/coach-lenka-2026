import ContactConsultation from "@/app/components/contact/ContactConsultation";
import ContactForm from "@/app/components/contact/ContactForm";
import ContactHaveQuestion from "@/app/components/contact/ContactHaveQuestion";
import React from "react";

const contact = () => {
  return (
    <div className=" bg-[#272727] flex flex-col">
      <div className="bg-[url(/contact/contactBorderBottom.png)] mb-3 bg-cover bg-no-repeat overflow-hidden bg-center isolate">
        <ContactHaveQuestion />
      </div>
      <div className="px-6 lg:px-12 py-8 lg:py-16">
        <ContactForm />
      </div>
      <div className="px-6 lg:px-12 py-8 lg:py-16">
        <ContactConsultation />
      </div>
    </div>
  );
};

export default contact;
