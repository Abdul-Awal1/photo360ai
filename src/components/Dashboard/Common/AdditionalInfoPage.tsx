"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import QaFormSkeleton from "../Loader/QaFormSkeleton";

interface pageData {
  page: {};
  onBack: () => void;
}
interface QuestionAnswer {
  id: number | string;
  question: string;
  answer: string;
}

const AdditionalInfoPageModal: React.FC<pageData> = ({ onBack, page }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [description, setDescription] = useState("");
  const [qaPairs, setQaPairs] = useState<QuestionAnswer[]>([]);

  useEffect(() => {
    if (page?.pageId !== undefined) {
      getAdditionalInfoList();
    }
  }, [page]);

  const getAdditionalInfoList = async () => {
    // Build URL with query parameters
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/get-page-info-by-pageId`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          pageId: page?.pageId,
        }),
      }
    );
    const data = await res.json();
    console.log(" Response from server page info:", data);

    if (data.status === 200) {
      setDescription(data.page?.additional_info);
      setQaPairs(
        data.page?.question_answer.map((item, index) => ({
          id: item._id || index + 1, // use backend _id if available, else fallback
          question: item.question,
          answer: item.answer,
        }))
      );
      setIsLoading(false);
    } else if (data.status === 400) {
      toast.error(data.message || "Not Found.");
      setIsLoading(false);
    } else {
      toast.error(data?.message);
      setIsLoading(false);
    }
  };

  const handleAddQaPair = () => {
    if (qaPairs.length < 10) {
      setQaPairs([...qaPairs, { id: Date.now(), question: "", answer: "" }]);
    } else {
      toast.warn("You can add a maximum of 100 question-answer pairs.");
    }
  };

  const handleQaChange = (id: String, field: string, value: string) => {
    setQaPairs(
      qaPairs.map((pair) =>
        pair.id === id ? { ...pair, [field]: value } : pair
      )
    );
  };

  const handleRemoveQaPair = (id) => {
    setQaPairs(qaPairs.filter((pair) => pair.id !== id));
  };

  const handleSave = async (pageInfo) => {
    setIsLoading(true); // Start loading

    try {
      // --- validation ---
      if (description && description.length < 1) {
        toast.error("Additional info cannot be empty");
        return;
      } else if (description && description.length > 5000) {
        toast.error("Additional info cannot exceed 5000 characters");
        return;
      }

      if (qaPairs && Array.isArray(qaPairs)) {
        for (const qa of qaPairs) {
          if (qa.question.length < 1) {
            toast.error("Question cannot be empty");
            return;
          } else if (qa.question.length > 500) {
            toast.error("Question cannot exceed 500 characters");
            return;
          } else if (qa.answer.length < 1) {
            toast.error("Answer cannot be empty");
            return;
          } else if (qa.answer.length > 500) {
            toast.error("Answer cannot exceed 500 characters");
            return;
          }
        }
      }
      console.log(" Response:", pageInfo, description, qaPairs);

      // return;
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/pages/add-page-additional-info`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            pageId: page.pageId,
            additional_info: description,
            question_answer: qaPairs, // <-- keep as object/array, not JSON string
          }),
        }
      );

      const data = await res.json();
      console.log(" Response from server1111111111111111:", data);

      if (data.status === 200) {
        onBack();
        toast.success(
          data.message || "Additional Information Added successfully!"
        );
        // navigateToVerification();
      } else if (data.status === 400) {
        toast.error(data.message || "additional_info must be a string.");
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred while saving info");
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">
            Provide Additional Page Information
          </h3>
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-800 text-3xl leading-none">
            &times;
          </button>
        </div>
        {isLoading ? (
          <>
            <QaFormSkeleton />
          </>
        ) : (
          <>
            <div className="overflow-y-auto flex-grow pr-2">
              {/* Description */}
              <div className="mb-6">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  className={`w-full p-2 border rounded-md shadow-sm focus:ring-2 ${
                    description.length > 5000
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-indigo-500"
                  }`}
                  rows={5}
                  placeholder="Write description (max 5000 characters)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}></textarea>
                <div
                  className={`text-sm mt-1 ${
                    description.length > 5000 ? "text-red-500" : "text-gray-500"
                  }`}>
                  {description.length}/5000 characters
                </div>
              </div>

              {/* Question Answer Section */}
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                Question & Answer
              </h4>

              <div className="space-y-4">
                {qaPairs.map((pair, index) => (
                  <div
                    key={pair.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative">
                    <button
                      onClick={() => handleRemoveQaPair(pair.id)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                      title="Remove Q&A">
                      <FiTrash2 size={18} />
                    </button>

                    <div className="mb-2">
                      <label className="block text-sm font-medium text-gray-600">
                        Question {index + 1}
                      </label>
                      <input
                        type="text"
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                        placeholder={`Enter question ${index + 1}`}
                        value={pair.question}
                        onChange={(e) =>
                          handleQaChange(pair.id, "question", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600">
                        Answer {index + 1}
                      </label>
                      <textarea
                        className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                        rows={2}
                        placeholder={`Enter answer ${index + 1}`}
                        value={pair.answer}
                        onChange={(e) =>
                          handleQaChange(pair.id, "answer", e.target.value)
                        }></textarea>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleAddQaPair}
                className="mt-4 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium py-2 px-4 rounded-md border-2 border-dashed border-indigo-400 hover:bg-indigo-50 transition">
                <FiPlus />
                Add Question & Answer
              </button>
            </div>

            {/* Footer */}
            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
              <button
                onClick={onBack}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                disabled={description.length > 5000}>
                Save
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdditionalInfoPageModal;
