// "use client";
// import React from "react";
// import { useQuery } from "@tanstack/react-query";
// import { fetchAllClasses } from "@/app/services/classService";
// import ClassCard from "@/app/components/dashboardSections/ClassCard";

// const ClassCardList = () => {
//   const {
//     data: classes,
//     isLoading,
//     error,
//   } = useQuery({
//     queryKey: ["classes"],
//     queryFn: fetchAllClasses,
//     staleTime: 1000 * 60 * 5,
//     refetchOnWindowFocus: false,
//   });

//   if (isLoading)
//     return <div className="text-white p-6">Loading classes...</div>;

//   if (error)
//     return <div className="text-red-500 p-6">Failed to load classes.</div>;

//   if (!classes?.length)
//     return <div className="text-gray-400 p-6">No classes available.</div>;

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
//       {classes.map((cls: any) => (
//         <ClassCard key={cls.id} id={cls.id} />
//       ))}
//     </div>
//   );
// };

// export default ClassCardList;
