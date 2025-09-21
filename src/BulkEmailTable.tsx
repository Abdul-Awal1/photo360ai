import React, { useEffect, useMemo, useRef, useState } from "react";

// BulkEmailTable (Next.js + Tailwind)
// - Safe against undefined `contacts` prop (defaults to []).
// - Select-all checkbox with proper indeterminate handling.
// - Per-row checkboxes, pagination, modal for composing message.
// - Sends FormData to `/api/send-bulk-email` (example server route included at bottom).
//
// Usage:
// <BulkEmailTable contacts={contactsFromBackend} userPerPage={10} onSent={() => refetch()} />
// Contact shape: { _id: string; email: string }

export type Contact = { _id: string; email: string };

type Props = {
  // contacts is optional now; the component will safely default to an empty array.
  //  contacts?: Contact[];
  userPerPage?: number;
  onSent?: () => void; // optional callback after successful send
};

const BulkEmailTable: React.FC<Props> = ({
  //contacts = [],
  userPerPage = 10,
  onSent,
}) => {
  const mockContacts: Contact[] = [
    { _id: "1", email: "alice@example.com" },
    { _id: "2", email: "bob@example.com" },
    { _id: "3", email: "charlie@example.com" },
    { _id: "4", email: "david@example.com" },
    { _id: "5", email: "emma@example.com" },
    { _id: "6", email: "frank@example.com" },
    { _id: "7", email: "grace@example.com" },
    { _id: "8", email: "henry@example.com" },
    { _id: "9", email: "isabella@example.com" },
    { _id: "10", email: "jack@example.com" },
    { _id: "11", email: "kate@example.com" },
    { _id: "12", email: "leo@example.com" },
    { _id: "13", email: "mia@example.com" },
    { _id: "14", email: "noah@example.com" },
    { _id: "15", email: "olivia@example.com" },
    { _id: "16", email: "peter@example.com" },
    { _id: "17", email: "quinn@example.com" },
    { _id: "18", email: "rachel@example.com" },
    { _id: "19", email: "samuel@example.com" },
    { _id: "20", email: "tina@example.com" },
  ];
  // Defensive/local alias so we never access `undefined`.
  const safeContacts = mockContacts || [];

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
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

      const res = await fetch("/api/send-bulk-email", {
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
      onSent?.();
      setIsOpen(false);
    } catch (err: any) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Table */}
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

            {currentPosts.length === 0 && (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-6 text-center text-sm text-gray-500"
                >
                  No contacts to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {safeContacts.length > userPerPage && (
          <div className="flex justify-center mt-5 mb-5 space-x-2 flex-wrap">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                currentPage === 1
                  ? "opacity-50 cursor-not-allowed bg-gray-200"
                  : "hover:bg-blue-100 border-blue-400"
              }`}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => goToPage(i + 1)}
                className={`px-4 py-2 rounded-md border transition-colors ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "text-blue-600 hover:bg-blue-100 border-blue-400"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md border text-blue-600 transition-colors ${
                currentPage === totalPages
                  ? "opacity-50 cursor-not-allowed bg-gray-200"
                  : "hover:bg-blue-100 border-blue-400"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Action bar */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Selected: <span className="font-semibold">{selectedIds.size}</span> /{" "}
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

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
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
  );
};

export default BulkEmailTable;

/* --- Example Next.js API route (pages/api/send-bulk-email.ts or app/api/send-bulk-email/route.ts) ---

// PAGES ROUTER (pages/api/send-bulk-email.ts)
// NOTE: This example uses `formidable` for parsing multipart form data in Pages router.

// import type { NextApiRequest, NextApiResponse } from 'next';
// import formidable from 'formidable';
// export const config = { api: { bodyParser: false } };
// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
//   const form = formidable({ multiples: true });
//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(400).send('Invalid form data');
//     const title = String(fields.title || '');
//     const description = String(fields.description || '');
//     const emails = Array.isArray(fields.emails) ? fields.emails.map(String) : [String(fields.emails || '')].filter(Boolean);
//     const images = files.images ? (Array.isArray(files.images) ? files.images : [files.images]) : [];
//     if (!title || !description || emails.length === 0) return res.status(400).send('Missing required fields');
//     if (images.length > 5) return res.status(400).send('Max 5 images');
//     // TODO: upload images to storage (S3/Cloudinary) and send emails via your mail service
//     return res.status(200).json({ ok: true, sent: emails.length });
//   });
// }

// APP ROUTER (app/api/send-bulk-email/route.ts)
// import { NextRequest, NextResponse } from 'next/server';
// export const runtime = 'nodejs';
// export async function POST(req: NextRequest) {
//   const formData = await req.formData();
//   const title = String(formData.get('title') || '');
//   const description = String(formData.get('description') || '');
//   const emails = formData.getAll('emails').map(String);
//   const images = formData.getAll('images');
//   if (!title || !description || emails.length === 0) return NextResponse.json({ error: 'Missing' }, { status: 400 });
//   if (images.length > 5) return NextResponse.json({ error: 'Max 5 images' }, { status: 400 });
//   // TODO: upload images & send via provider (e.g., Resend, SendGrid, SES)
//   return NextResponse.json({ ok: true, sent: emails.length });
// }
*/

/* --- Small example export you can use for quick local testing (optional) ---

export const ExampleBulkEmailTable: React.FC = () => {
  const mockContacts: Contact[] = Array.from({ length: 23 }).map((_, i) => ({
    _id: String(i + 1),
    email: `user${i + 1}@example.com`,
  }));

  return <BulkEmailTable contacts={mockContacts} userPerPage={10} onSent={() => console.log('sent')} />;
};

*/
