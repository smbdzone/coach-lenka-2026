"use client";
import Button from "@/app/components/shared/common/Button";
import React, { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import ClientsTable from "@/app/components/dashboardSections/ClientCards";
import EmailContactsTable from "@/app/components/dashboardSections/EmailContactsTable";
import ContactMessagesTable from "@/app/components/dashboardSections/ContactMessagesTable";

type Tab = "clients" | "emails" | "messages";

const SEARCH_PLACEHOLDER: Record<Tab, string> = {
  clients: "Search Clients",
  emails: "Search Email Contacts",
  messages: "Search Contact Inputs",
};

const Page = () => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("clients");

  const tabClass = (tab: Tab) =>
    `px-4 py-2 rounded-md font-medium ${
      activeTab === tab
        ? "opacity-100 text-[rgba(241,92,54,1)] bg-[url('/images/background_shapes/dashboardListBorder.png')] bg-no-repeat bg-[length:100%_100%] transition-all duration-200 rounded-md"
        : "text-white hover:text-[rgba(241,92,54,1)]"
    }`;

  return (
    <div className="px-8">
      {/* Header */}
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Clients</h1>
        <div className="flex gap-2">
          <Button
            type="button"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 bg-transparent"
          >
            <Image
              src="/images/icons/bell.png"
              alt="Notifications"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          </Button>
          <Button
            type="button"
            className="w-9 h-9 rounded-full border border-gray-700 bg-transparent"
          >
            LK
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="mt-4 relative w-[250px]">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={SEARCH_PLACEHOLDER[activeTab]}
          className="w-full h-12 px-4 border border-gray-700 rounded-lg bg-transparent text-white focus:outline-none focus:border-[rgba(241,92,54,1)]"
        />
        <Button
          type="button"
          className="absolute right-2 top-2 h-8 w-8 flex items-center justify-center text-white"
        >
          <Search className="w-4 h-4" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex gap-4">
        <Button
          type="button"
          className={tabClass("clients")}
          onClick={() => setActiveTab("clients")}
        >
          All Clients
        </Button>
        <Button
          type="button"
          className={tabClass("emails")}
          onClick={() => setActiveTab("emails")}
        >
          New Contacts
        </Button>
        <Button
          type="button"
          className={tabClass("messages")}
          onClick={() => setActiveTab("messages")}
        >
          Contact Inputs
        </Button>
      </div>

      {/* Table Section */}
      <div className="mt-6">
        {activeTab === "clients" && <ClientsTable search={search} />}
        {activeTab === "emails" && <EmailContactsTable search={search} />}
        {activeTab === "messages" && <ContactMessagesTable search={search} />}
      </div>
    </div>
  );
};

export default Page;
