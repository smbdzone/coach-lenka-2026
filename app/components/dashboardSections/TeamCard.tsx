"use client";
import React, { useEffect, useState } from "react";
import { teamMembers } from "@/app/data/team";
import Table from "../shared/common/Table";
import Image from "next/image";
import { Check, Eye, X } from "lucide-react";
import DeletePopUp from "../shared/common/DeletePopUp";
import { set } from "date-fns";

export interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  image: string;
}

const TeamCard = () => {
  const [teamLists, setTeamList] = useState<TeamMember[]>(teamMembers);
  const [selectedClients, setSelectedClients] = useState<number[]>([]);
  const [isDeleteYes, setIsDeleteYes] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleDeleteUser = (id: number) => {
    setSelectedClients((prev) => {
      if (prev.includes(id)) {
        return prev.filter((clientId) => clientId !== id);
      } else {
        return [...prev, id];
      }
    });

    setShowPopup(true);
  };

  useEffect(() => {
    if (isDeleteYes) {
      setTeamList((prev) =>
        prev.filter((member) => !selectedClients.includes(member.id)),
      );
      setSelectedClients([]);
      setIsDeleteYes(false);
      setShowPopup(false);
    }
  }, [isDeleteYes, selectedClients]);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 ">
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4  border-b border-white/20">
          <h2 className="text-lg font-semibold">Team Members</h2>
        </div>
        <div className="overflow-x-auto">
          <Table
            columns={[
              {
                key: "name",
                label: "Name",
                render: (_, row) => (
                  <div className="flex items-center gap-2">
                    <Image
                      src={row.image}
                      alt={row.name}
                      width={24}
                      height={24}
                      className="rounded-full object-cover"
                    />
                    {row.name}
                  </div>
                ),
              },
              { key: "email", label: "Email" },
              { key: "role", label: "Role" },
              {
                key: "actions",
                label: "Actions",
                render: (_, row) => (
                  <div className="flex items-center justify-start gap-2">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/images/icons/Edit.png"
                        alt="View"
                        width={16}
                        height={16}
                        className="cursor-pointer"
                        onClick={() => {
                          console.log("Edit:", row.id);
                          setIsDeleteYes(false);
                        }}
                      />
                      <Image
                        src="/images/icons/deleteBasket.png"
                        alt="Delete"
                        width={16}
                        height={16}
                        className="cursor-pointer"
                        onClick={() => {
                          console.log("Delete:", row.id);
                          handleDeleteUser(row.id);
                        }}
                      />
                    </div>
                  </div>
                ),
              },
            ]}
            data={teamLists}
            selectedClients={selectedClients}
            setSelectedClients={setSelectedClients}
          />
        </div>
      </div>
      {showPopup && (
        <DeletePopUp
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setIsDeleteYes={setIsDeleteYes}
          clientLength={selectedClients.length || 1}
          whichType="team member"
        />
      )}
    </div>
  );
};

export default TeamCard;
