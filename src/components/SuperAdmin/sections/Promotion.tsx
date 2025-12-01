"use client";
import ContactTableSkeleton from "@/components/Dashboard/Loader/ContactTableSkeleton";
import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactPaginate from "react-paginate";
interface ContactMessage {
  id: string;
  email: string;
}

// const initialContacts: ContactMessage[] = [
//   { id: "1", email: "johndoe@example.com" },
//   { id: "2", email: "janedoe@example.com" },
// ];

const Promotion: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  useEffect(() => {
    // const email = localStorage.getItem("email") || "";
    // const email = "das014803@gmail.com";

    // if (email) {
    //   getDashboardData(email);
    // }
    getSuperAdminPromotionalEmail();
  }, []);
  const getSuperAdminPromotionalEmail = async () => {
    // console.log("reload1", "test1");
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/promotion/get-all-promotional-emails`,
      {
        method: "POST",
        credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify({ email: email }), // body must be a JSON string
      }
    )
      .then((response) => {
        // console.log("reload", response);
        return response.json();
      })
      .then((data) => {
        if (data.status === 410) {
          localStorage.clear();
          window.location.replace("auth/superadmin/signin");
        } else {
          setIsLoading(false);
          // console.log("reload", data.data);
          setContacts(data.data);
        }
      })
      .catch((error) => {
        setIsLoading(false);
        // console.error("Error:", error);
      });
  };
  // // Pagination State and Logic
  // const [currentPage, setCurrentPage] = useState(1); // Current page number
  // const userPerPage = 15; // Number of posts to display per page
  // const totalPages = Math.ceil(contacts.length / userPerPage); // Calculate total pages
  // const indexOfLastUser = currentPage * userPerPage;
  // const indexOfFirstPost = indexOfLastUser - userPerPage;
  // const currentPosts = contacts.slice(indexOfFirstPost, indexOfLastUser); // Posts for the current page
  // // Function to navigate to a specific page
  // const goToPage = (page) => {
  //   if (page >= 1 && page <= totalPages) {
  //     setCurrentPage(page);
  //   }
  // };

  // ---------------------------------------------------
  const safeContacts = contacts || [];
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 15;
  const totalPages = Math.max(1, Math.ceil(safeContacts.length / userPerPage));

  // If the number of pages shrinks (e.g., after filtering or contacts update), keep page in range.
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [totalPages, currentPage]);

  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * userPerPage;
    return safeContacts.slice(start, start + userPerPage);
  }, [safeContacts, currentPage, userPerPage]);

  // Selection state
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const isAllVisibleSelected =
    currentPosts.length > 0 &&
    currentPosts.every((c) => selectedIds.has(c._id));
  const isIndeterminate =
    !isAllVisibleSelected && currentPosts.some((c) => selectedIds.has(c._id));

  // Use a ref to set `indeterminate` reliably when `isIndeterminate` changes.
  const selectAllRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (selectAllRef.current)
      selectAllRef.current.indeterminate = isIndeterminate;
  }, [isIndeterminate]);

  const toggleSelectAllVisible = () => {
    const next = new Set(selectedIds);
    if (isAllVisibleSelected) {
      currentPosts.forEach((c) => next.delete(c._id));
    } else {
      currentPosts.forEach((c) => next.add(c._id));
    }
    setSelectedIds(next);
  };

  const toggleOne = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const clearSelection = () => setSelectedIds(new Set());

  const selectedEmails = useMemo(() => {
    const byId = new Map(safeContacts.map((c) => [c._id, c.email]));
    return Array.from(selectedIds)
      .map((id) => byId.get(id)!)
      .filter(Boolean);
  }, [selectedIds, safeContacts]);

  // Modal
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const openModal = () => {
    setIsOpen(true);
    setError(null);
    setSuccess(null);
  };
  const closeModal = () => {
    if (submitting) return; // do not allow close during submit
    setIsOpen(false);
  };

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    const total = Math.min(5, images.length + files.length);
    const next: File[] = [...images, ...files].slice(0, total);
    setImages(next);
  };

  const removeImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  // NEW: Function to handle page change event from react-paginate (uses 0-based index)
  const handlePageClick = (data: { selected: number }) => {
    // Convert 0-based index to 1-based page number
    goToPage(data.selected + 1);
  };

  const handleSendClick = () => {
    if (selectedEmails.length === 0) {
      setError("Please select at least one email address.");
      setTimeout(() => setError(null), 2500);
      return;
    }
    openModal();
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim()) return setError("Title is required.");
    if (!description.trim()) return setError("Description is required.");
    if (images.length > 5) return setError("Maximum 5 images allowed.");

    try {
      setSubmitting(true);
      const fd = new FormData();
      fd.append("title", title);
      fd.append("description", description);
      selectedEmails.forEach((email) => fd.append("emails", email));
      images.forEach((file) => fd.append("images", file)); // supports multiple

      const res = await fetch("/api/v1/users/send-bulk-email", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to send message.");
      }

      setSuccess("Message queued for delivery to selected emails.");
      setTitle("");
      setDescription("");
      setImages([]);
      clearSelection();
      // onSent?.();
      setIsOpen(false);
    } catch (err: any) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };
  // -------------------------------------------------

  return (
    <main className="flex justify-center items-start">
      <div className="w-full max-w-8xl bg-white rounded-lg shadow-2xl p-8 border border-gray-100 animate-fadeIn">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-black tracking-tight">
            Promotional Email List
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            View the list of emails collected for our latest promotions.
          </p>
        </header>
        {isLoading ? (
          <>
            <ContactTableSkeleton />
          </>
        ) : (
          <>
            {contacts.length > 0 ? (
              <>
                {/* Action bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-gray-600">
                    Selected:{" "}
                    <span className="font-semibold">{selectedIds.size}</span> /{" "}
                    {safeContacts.length}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={clearSelection}
                      disabled={selectedIds.size === 0}
                      className={`px-4 py-2 rounded-md border transition-colors ${
                        selectedIds.size === 0
                          ? "opacity-50 cursor-not-allowed bg-gray-200"
                          : "hover:bg-gray-100 border-gray-300"
                      }`}
                    >
                      Clear
                    </button>
                    <button
                      onClick={handleSendClick}
                      className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={selectedIds.size === 0}
                    >
                      Send
                    </button>
                  </div>
                </div>
                <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                  <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="w-12 px-4 py-3">
                          {/* Select All checkbox for current page */}
                          <label className="inline-flex items-center">
                            <input
                              ref={selectAllRef}
                              type="checkbox"
                              className="h-4 w-4 rounded border-gray-300"
                              checked={isAllVisibleSelected}
                              onChange={toggleSelectAllVisible}
                              aria-label="Select all emails on this page"
                            />
                          </label>
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          Email Address
                        </th>
                      </tr>
                    </thead>

                    <>
                      {" "}
                      <tbody className="bg-white divide-y divide-gray-100">
                        {currentPosts.map((contact) => (
                          <tr
                            key={contact._id}
                            className="hover:bg-blue-50 transition-all duration-200"
                          >
                            <td className="w-12 px-4 py-3">
                              <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300"
                                checked={selectedIds.has(contact._id)}
                                onChange={() => toggleOne(contact._id)}
                                aria-label={`Select ${contact.email}`}
                              />
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                              {contact.email}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </>
                  </table>
                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="w-full flex justify-center pt-8 pb-12 mt-4">
                      <ReactPaginate
                        previousLabel={"Previous"}
                        nextLabel={"Next"}
                        breakLabel={"..."}
                        // Configuration for Pages Display
                        pageCount={totalPages}
                        marginPagesDisplayed={3} // Show 1 page at the start/end
                        pageRangeDisplayed={1} // Show 1 page around the current page
                        onPageChange={handlePageClick}
                        forcePage={currentPage - 1} // Ensure the active page is highlighted (0-based)
                        // 🎨 Styling for Responsiveness and Layout
                        containerClassName={
                          "flex flex-wrap justify-center items-center gap-1 sm:gap-2 max-w-full"
                        }
                        pageClassName={"page-item flex-shrink-0 mb-1"} // Added mb-1 for vertical spacing
                        pageLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 text-sm" // Responsive padding
                        }
                        breakClassName={"page-item flex-shrink-0 mb-1"}
                        breakLinkClassName={
                          "page-link px-3 py-1 sm:px-4 sm:py-2 text-sm"
                        }
                        previousClassName={"page-item flex-shrink-0 mb-1"}
                        previousLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-sm"
                        }
                        nextClassName={"page-item flex-shrink-0 mb-1"}
                        nextLinkClassName={
                          "px-3 py-1 sm:px-4 sm:py-2 rounded-md border text-blue-600 transition-colors hover:bg-blue-100 border-blue-400 disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-sm"
                        }
                        activeClassName={"active"}
                        activeLinkClassName={
                          "bg-blue-600 text-white border-blue-600"
                        }
                      />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-400 italic">
                    No emails available.
                  </td>
                </tr>
              </>
            )}
          </>
        )}

        <footer className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            This data is used for promotional communication only.
          </p>
        </footer>
        {/* Modal */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={closeModal}
            />
            <div className="relative z-10 w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">Compose Message</h3>
                <button
                  onClick={closeModal}
                  className="rounded-full p-1 hover:bg-gray-100"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {error && (
                <div className="mt-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}
              {success && (
                <div className="mt-2 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter message title"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write your message..."
                    rows={5}
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-gray-700">
                      Images (max 5, optional)
                    </label>
                    <span className="text-xs text-gray-500">
                      {images.length}/5
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
                  />

                  {images.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {images.map((file, idx) => (
                        <div
                          key={idx}
                          className="relative overflow-hidden rounded-lg border bg-gray-50"
                        >
                          {/* `URL.createObjectURL` is only used client-side while images are present */}
                          <img
                            src={
                              typeof window !== "undefined"
                                ? URL.createObjectURL(file)
                                : ""
                            }
                            alt={file.name}
                            className="h-28 w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute right-1 top-1 rounded bg-white/90 px-2 py-0.5 text-xs shadow hover:bg-white"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                    disabled={submitting}
                  >
                    {submitting ? "Sending…" : "Message Send"}
                  </button>
                </div>
              </form>

              <div className="mt-3 text-xs text-gray-500">
                Sending to{" "}
                <span className="font-semibold">{selectedEmails.length}</span>{" "}
                email(s)
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Promotion;
