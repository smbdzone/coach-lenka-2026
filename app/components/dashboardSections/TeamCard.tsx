"use client";

import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Table from "../shared/common/Table";
import Image from "next/image";
import DeletePopUp from "../shared/common/DeletePopUp";
import {
  fetchAdmins,
  deleteAdmin,
  AdminMember,
} from "@/app/services/teamService";

const TeamCard = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admins"],
    queryFn: fetchAdmins,
  });

  const [selectedClients, setSelectedClients] = React.useState<
    (string | number)[]
  >([]);
  const [showPopup, setShowPopup] = React.useState(false);

  const deleteMutation = useMutation({
    mutationFn: deleteAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      setSelectedClients([]);
      setShowPopup(false);
    },
  });

  const handleDeleteUser = (id: string) => {
    setSelectedClients([id]); // select single admin for now
    setShowPopup(true);
  };

  const handleConfirmDelete = () => {
    if (selectedClients.length > 0) {
      deleteMutation.mutate(selectedClients[0] as string);
    }
  };

  if (isLoading)
    return (
      <div className="text-center text-white/50 mt-8">
        Loading team members...
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-500 mt-8">
        Failed to load team members 😔
      </div>
    );

  const teamLists: AdminMember[] = data || [];

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="border border-white/20 rounded-lg">
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <h2 className="text-lg font-semibold">Team Members</h2>
        </div>
        <div className="overflow-x-auto">
          <Table
            columns={[
              {
                key: "name",
                label: "Name",
                render: (_, row) => (
                  <div className="flex items-center gap-2">{row.name}</div>
                ),
              },
              { key: "email", label: "Email" },
              {
                key: "role",
                label: "Role",
                render: () => "Admin",
              },
              {
                key: "actions",
                label: "Actions",
                render: (_, row) => (
                  <div className="flex items-center justify-start gap-2">
                    <Image
                      src="/images/icons/Edit.png"
                      alt="Edit"
                      width={16}
                      height={16}
                      className="cursor-pointer"
                      onClick={() => console.log("Edit:", row.id)}
                    />
                    <Image
                      src="/images/icons/deleteBasket.png"
                      alt="Delete"
                      width={16}
                      height={16}
                      className="cursor-pointer"
                      onClick={() => handleDeleteUser(row.id)}
                    />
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
          setIsDeleteYes={handleConfirmDelete}
          clientLength={selectedClients.length || 1}
          whichType="team member"
        />
      )}
    </div>
  );
};

export default TeamCard;
