"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import Button from "../shared/common/Button";
import { ADMIN_CLASSES_QUERY_KEY } from "./ClassCard";

export default function ClassCreationForm({
  setAddNewClass,
}: {
  setAddNewClass: (value: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [banner, setBanner] = useState<string | null>(null);
  const [image1, setImage1] = useState<string | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [image1File, setImage1File] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setImage: React.Dispatch<React.SetStateAction<string | null>>,
    setFile: React.Dispatch<React.SetStateAction<File | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!title || !description || !bannerFile || !image1File) {
      alert("Please fill all fields and upload images!");
      return;
    }

    try {
      setLoading(true);

      // Upload through the admin-only server route
      const uploadImage = async (file: File, kind: "banner" | "image") => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("kind", kind);

        const res = await fetch("/api/uploads/class-image", {
          method: "POST",
          body: formData,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Failed to upload image");
        return data.url as string;
      };

      const bannerUrl = await uploadImage(bannerFile, "banner");
      const imageUrl = await uploadImage(image1File, "image");

      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, bannerUrl, imageUrl }),
      });

      if (res.ok) {
        alert("Class added successfully!");
        await queryClient.invalidateQueries({
          queryKey: ADMIN_CLASSES_QUERY_KEY,
        });
        setAddNewClass(false);
      } else {
        const error = await res.json();
        alert(error.error || "Failed to add class.");
      }
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full absolute border border-white/25 top-10 right-20 max-w-3xl mx-auto p-6 bg-[#272727] rounded-lg">
      <div className="space-y-6">
        <div>
          <input
            type="text"
            placeholder="Enter New Class Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-[#272727] border border-white/25 text-white placeholder-gray-400 h-12 w-full px-4 rounded-lg outline-none text-base"
          />
        </div>

        <div>
          <textarea
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-[#272727] border custom-scrollbar border-white/25 outline-none text-white placeholder-gray-400 min-h-32 resize-none w-full px-4 py-3 rounded text-base"
          />
        </div>

        <div className="flex gap-4 items-end">
          <div className="border border-gray-700 w-48 h-20 rounded-lg flex items-center justify-center relative overflow-hidden">
            {banner ? (
              <div className="relative w-full h-full">
                <Image
                  src={banner}
                  alt="Banner preview"
                  fill
                  className="object-cover rounded-lg"
                />
                <button
                  onClick={() => {
                    setBanner(null);
                    setBannerFile(null);
                  }}
                  className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center text-white text-sm">
                <Image
                  src="/images/icons/gallery.png"
                  width={20}
                  height={20}
                  alt=""
                  className="mb-1"
                />
                <span>Upload Banner</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, setBanner, setBannerFile)
                  }
                />
              </label>
            )}
          </div>

          <div className="border border-gray-700 w-48 h-20 rounded-lg flex items-center justify-center relative overflow-hidden">
            {image1 ? (
              <div className="relative w-full h-full">
                <Image
                  src={image1}
                  alt="Image 1 preview"
                  fill
                  className="object-cover rounded-lg"
                />
                <button
                  onClick={() => {
                    setImage1(null);
                    setImage1File(null);
                  }}
                  className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center text-white text-sm">
                <Image
                  src="/images/icons/gallery.png"
                  width={20}
                  height={20}
                  alt=""
                  className="mb-1"
                />
                <span>Upload Image</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e, setImage1, setImage1File)
                  }
                />
              </label>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
          >
            {loading ? "Adding..." : "Add New Class"}
          </Button>
        </div>
      </div>
    </div>
  );
}
