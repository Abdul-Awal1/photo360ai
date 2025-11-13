"use client";

import React, { useState, useEffect } from "react";
interface WhatsAppTemplateManagerProps {
  connected: boolean;
  setConnected: React.Dispatch<React.SetStateAction<boolean>>;
  //   templateCount: number;
  //   updateTemplateCount: (count: number) => void;
}
const WhatsAppTemplateManager: React.FC<WhatsAppTemplateManagerProps> = ({
  connected,
  setConnected,
  //   templateCount,
  //   updateTemplateCount,
}) => {
  // Initial data and state for the template manager
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Welcome_Message",
      language: "en_US",
      category: "Transactional",
      content: "Hi {{1}}, welcome to Reply Master AI!",
    },
    {
      id: 2,
      name: "Order_Confirmation",
      language: "en_US",
      category: "Transactional",
      content: "Hello {{1}}, your order #{{2}} has been confirmed.",
    },
    {
      id: 3,
      name: "Payment_Reminder",
      language: "en_US",
      category: "Transactional",
      content: "Hi {{1}}, this is a reminder for invoice #{{2}}.",
    },
  ]);
  // Dummy number list
  const [numbers, setNumbers] = useState([
    { id: 1, number: "01732324232", checked: false },
    { id: 2, number: "01812345678", checked: false },
    { id: 3, number: "01987654321", checked: false },
    { id: 4, number: "01611223344", checked: false },
    { id: 5, number: "01599887766", checked: false },
  ]);
  const [selectAll, setSelectAll] = useState(false);
  // Number list handlers
  const toggleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setNumbers(numbers.map((n) => ({ ...n, checked: newSelectAll })));
  };

  const toggleNumber = (id: number) => {
    setNumbers(
      numbers.map((n) => (n.id === id ? { ...n, checked: !n.checked } : n))
    );
  };
  const [selected, setSelected] = useState<any>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [editorData, setEditorData] = useState({
    id: null,
    name: "",
    language: "en_US",
    category: "Transactional",
    content: "",
  });
  const [testNumber, setTestNumber] = useState("8801XXXXXXXX");
  const [logs, setLogs] = useState<any>([]);

  //   useEffect(() => {
  //     updateTemplateCount(templates.length);
  //   }, [templates, updateTemplateCount]);

  function fakeMetaLogin() {
    setLogs((l: any) => [
      { ts: Date.now(), level: "info", msg: "Opening Meta login popup..." },
      ...l,
    ]);
    setTimeout(() => {
      setConnected(true);
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "success",
          msg: "WhatsApp Business Account connected successfully.",
        },
        ...l,
      ]);
    }, 1200);
  }

  function openEditor(template: any = null) {
    if (template) {
      setEditorData({ ...template });
    } else {
      setEditorData({
        id: null,
        name: "",
        language: "en_US",
        category: "Transactional",
        content: "",
      });
    }
    setShowEditor(true);
  }

  function saveTemplate() {
    if (!editorData.name || !editorData.content) {
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "error",
          msg: "Template name and content are required.",
        },
        ...l,
      ]);
      return;
    }
    if (editorData.id) {
      setTemplates((t: any) =>
        t.map((x: any) => (x.id === editorData.id ? editorData : x))
      );
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "success",
          msg: `Template ${editorData.name} updated.`,
        },
        ...l,
      ]);
    } else {
      const id =
        templates.length > 0
          ? Math.max(...templates.map((t: any) => t.id)) + 1
          : 1;
      const newT = { ...editorData, id };
      setTemplates((t: any) => [newT, ...t]);
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "success",
          msg: `Template ${editorData.name} created.`,
        },
        ...l,
      ]);
    }
    setShowEditor(false);
  }

  function sendTestMessage(template: any) {
    if (!connected) {
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "error",
          msg: "Please connect to WhatsApp Business first.",
        },
        ...l,
      ]);
      return;
    }
    setLogs((l: any) => [
      {
        ts: Date.now(),
        level: "info",
        msg: `Sending template ${template.name} to ${testNumber}...`,
      },
      ...l,
    ]);
    setTimeout(() => {
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "success",
          msg: `Message delivered to ${testNumber}.`,
        },
        ...l,
      ]);
    }, 900);
  }

  function copyToClipboard(text: string) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      setLogs((l: any) => [
        {
          ts: Date.now(),
          level: "success",
          msg: "Webhook URL copied to clipboard.",
        },
        ...l,
      ]);
    } catch (err) {
      setLogs((l: any) => [
        { ts: Date.now(), level: "error", msg: "Failed to copy URL." },
        ...l,
      ]);
    }
    document.body.removeChild(textArea);
  }

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 font-sans p-4 md:p-6 -mx-6 -mb-6 -mt-3">
      <div className="max-w-7xl mx-auto">
        {/* Header (Simplified since the main component has one) */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 flex items-center justify-center text-white text-lg font-bold shrink-0">
              RM
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Template Management</h1>
              <p className="text-sm text-slate-500">
                Create, edit, and test approved WhatsApp templates.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            {/* <button
              onClick={() => {
                if (connected) {
                  setConnected(false);
                  setLogs((l: any) => [
                    {
                      ts: Date.now(),
                      level: "info",
                      msg: "Disconnected WhatsApp Business Account.",
                    },
                    ...l,
                  ]);
                } else fakeMetaLogin();
              }}
              className={`w-full sm:w-auto px-4 py-2 rounded-lg shadow-sm text-sm font-medium transition-all ${
                connected
                  ? "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {connected ? "Connected" : "Connect WhatsApp Business"}
            </button> */}
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column - templates */}
          <aside className="lg:col-span-3 bg-white border-r shadow-sm rounded-2xl p-5 overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Number List
            </h2>

            <div className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={toggleSelectAll}
                className="h-4 w-4 mr-2"
              />
              <span className="text-sm font-medium text-gray-700">
                Select All
              </span>
            </div>

            <div className="border rounded-md divide-y">
              {numbers.map((num) => (
                <label
                  key={num.id}
                  className="flex items-center justify-between px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={num.checked}
                      onChange={() => toggleNumber(num.id)}
                      className="h-4 w-4 mr-3"
                    />
                    <span className="text-gray-800 text-sm">{num.number}</span>
                  </div>
                </label>
              ))}
            </div>
          </aside>
          <section className="lg:col-span-7">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                <h2 className="text-lg font-semibold">
                  Message Templates ({templates.length})
                </h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => openEditor(null)}
                    disabled={!connected}
                    className="flex-1 sm:flex-none px-3 py-1.5 rounded-md bg-green-600 text-white text-sm font-medium shadow-sm hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
                  >
                    Create Template
                  </button>
                  {/* <button
                    disabled={!connected}
                    className="flex-1 sm:flex-none px-3 py-1.5 rounded-md border text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
                  >
                    Sync
                  </button> */}
                </div>
              </div>

              {!connected && (
                <div className="flex flex-col items-center justify-center p-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="text-slate-400 mb-3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 01-8.14 1.414zM2.25 18L.75 19.5"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6l-9 8.25-4.306-4.307a11.95 11.95 0 018.14-1.414zM21.75 6l1.5-1.5"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11.25l-4.306 4.307a11.95 11.95 0 01-8.14 1.414zM15 11.25L21.75 6"
                    />
                  </svg>
                  <p className="text-slate-500 font-medium">Not Connected</p>
                  <p className="text-sm text-slate-400 text-center mt-1">
                    Please connect your WhatsApp Business Account to manage
                    templates.
                  </p>
                  <button
                    onClick={fakeMetaLogin}
                    className="mt-4 px-4 py-2 rounded-lg shadow-sm text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Connect WhatsApp Business
                  </button>
                </div>
              )}

              <div className={`space-y-3 ${!connected ? "hidden" : ""}`}>
                {templates.length === 0 && connected && (
                  <div className="flex flex-col items-center justify-center p-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="48"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="text-slate-400 mb-3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                      />
                    </svg>
                    <p className="text-slate-500 font-medium">
                      No Templates Found
                    </p>
                    <p className="text-sm text-slate-400 text-center mt-1">
                      Create your first template or sync with WhatsApp Manager.
                    </p>
                    <button
                      onClick={() => openEditor(null)}
                      className="mt-4 px-3 py-1.5 rounded-md bg-green-600 text-white text-sm font-medium shadow-sm hover:bg-green-700"
                    >
                      Create Template
                    </button>
                  </div>
                )}
                {templates.map((t: any) => (
                  <div
                    key={t.id}
                    className={`p-3 rounded-lg border flex flex-col sm:flex-row justify-between sm:items-start transition-all cursor-pointer ${
                      selected?.id === t.id
                        ? "bg-indigo-50 border-indigo-300 shadow-sm"
                        : "hover:shadow-sm hover:bg-slate-50"
                    }`}
                    onClick={() => setSelected(t)}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="font-semibold text-indigo-700">
                          {t.name}
                        </div>
                        <div className="text-xs text-slate-500 px-2 py-0.5 border rounded-full bg-slate-100">
                          {t.language}
                        </div>
                        <div className="text-xs text-slate-400">
                          • {t.category}
                        </div>
                      </div>
                      <div className="text-sm text-slate-600 mt-1 font-mono break-all">
                        {t.content.split("{{").map((part: any, i: number) =>
                          i === 0 ? (
                            part
                          ) : (
                            <span key={i}>
                              <span className="bg-indigo-100 text-indigo-800 rounded px-1 py-0.5 font-bold">{`{{${
                                part.split("}}")[0]
                              }}`}</span>
                              {part.split("}}")[1]}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3 sm:mt-0 sm:ml-4 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(t);
                          openEditor(t);
                        }}
                        className="px-3 py-1 rounded-md border text-sm font-medium bg-white text-slate-700 hover:bg-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(t);
                          sendTestMessage(t);
                        }}
                        className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-700"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Right column - test & logs */}
          {/* <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-md font-semibold mb-3">
                Test Message Sender
              </h3>
              <label
                htmlFor="test-number"
                className="text-sm font-medium text-slate-600"
              >
                Test WhatsApp Number
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="test-number"
                  value={testNumber}
                  onChange={(e) => setTestNumber(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={() =>
                    selected
                      ? sendTestMessage(selected)
                      : setLogs((l: any) => [
                          {
                            ts: Date.now(),
                            level: "error",
                            msg: "Select a template from the list first.",
                          },
                          ...l,
                        ])
                  }
                  disabled={!connected || !selected}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md font-medium shadow-sm hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  Send
                </button>
              </div>
              {selected && (
                <div className="mt-3 p-3 bg-slate-50 rounded-md border border-slate-200">
                  <p className="text-xs text-slate-500">Selected Template:</p>
                  <p className="text-sm font-medium text-indigo-700">
                    {selected.name}
                  </p>
                </div>
              )}
              <p className="text-xs text-slate-400 mt-2">
                Note: Messages must comply with WhatsApp policies.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-md font-semibold mb-3">
                Connection & Activity Log
              </h3>
              <div className="h-48 overflow-auto text-sm text-slate-700 space-y-2 border-t border-slate-200 pt-3">
                {logs.length === 0 && (
                  <div className="text-slate-400 text-sm">
                    No activity yet. Connect a WhatsApp Business Account to
                    begin.
                  </div>
                )}
                {logs.map((l: any, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`w-2.5 h-2.5 mt-1.5 rounded-full shrink-0 ${
                        l.level === "success"
                          ? "bg-green-500"
                          : l.level === "error"
                          ? "bg-red-500"
                          : "bg-blue-500"
                      }`}
                    ></div>
                    <div>
                      <div className="text-xs text-slate-500">
                        {new Date(l.ts).toLocaleTimeString()}
                      </div>
                      <div
                        className={`text-sm ${
                          l.level === "error"
                            ? "text-red-700"
                            : "text-slate-800"
                        }`}
                      >
                        {l.msg}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-md font-semibold mb-3">Settings</h3>
              <div className="text-sm text-slate-600 font-medium">
                Webhook URL
              </div>
              <div className="mt-2 flex gap-2 items-center">
                <input
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm bg-slate-50 text-slate-600"
                  value="https://api.replymaster.ai/webhook/whatsapp"
                  readOnly
                />
                <button
                  onClick={() =>
                    copyToClipboard(
                      "https://api.replymaster.ai/webhook/whatsapp"
                    )
                  }
                  className="px-3 py-2 border rounded-md text-sm font-medium bg-white text-slate-700 hover:bg-slate-50"
                >
                  Copy
                </button>
              </div>
              <div className="mt-3 text-sm text-slate-500">
                App Mode: <strong className="text-green-600">Production</strong>
              </div>
            </div>
          </aside> */}
        </main>

        {/* Editor Modal */}
        {showEditor && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">
                  {editorData.id ? "Edit Template" : "Create New Template"}
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowEditor(false)}
                    className="px-3 py-1 rounded-md border text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                  <button
                    onClick={saveTemplate}
                    className="px-4 py-1.5 rounded-md bg-indigo-600 text-white font-medium shadow-sm hover:bg-indigo-700"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-500 font-medium">
                    Template Name
                  </label>
                  <input
                    placeholder="e.g. Order_Confirmation"
                    value={editorData.name}
                    onChange={(e) =>
                      setEditorData((d) => ({
                        ...d,
                        name: e.target.value.replace(/\s+/g, "_"),
                      }))
                    }
                    className="mt-2 px-3 py-2 border border-slate-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    Must be unique, no spaces allowed.
                  </p>

                  {/* <label className="text-sm text-slate-500 mt-3 block font-medium">
                    Language
                  </label>
                  <select
                    value={editorData.language}
                    onChange={(e) =>
                      setEditorData((d) => ({ ...d, language: e.target.value }))
                    }
                    className="mt-2 px-3 py-2 border border-slate-300 rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="en_US">English (United States)</option>
                    <option value="bn_BD">Bangla (Bangladesh)</option>
                    <option value="es_ES">Spanish (Spain)</option>
                    <option value="pt_BR">Portuguese (Brazil)</option>
                  </select> */}

                  {/* <label className="text-sm text-slate-500 mt-3 block font-medium">
                    Category
                  </label>
                  <select
                    value={editorData.category}
                    onChange={(e) =>
                      setEditorData((d) => ({ ...d, category: e.target.value }))
                    }
                    className="mt-2 px-3 py-2 border border-slate-300 rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Transactional</option>
                    <option>Marketing</option>
                    <option>Authentication</option>
                  </select> */}
                </div>

                <div>
                  <label className="text-sm text-slate-500 font-medium">
                    Template Content
                  </label>
                  <textarea
                    placeholder="Hi {{1}}, your order #{{2}} is confirmed."
                    value={editorData.content}
                    onChange={(e) =>
                      setEditorData((d) => ({ ...d, content: e.target.value }))
                    }
                    className="mt-2 px-3 py-2 border border-slate-300 rounded-md w-full h-40 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <div className="mt-2 text-xs text-slate-400">
                    Use variables like{" "}
                    <code className="bg-slate-100 text-slate-700 px-1 rounded">{`{{1}}`}</code>{" "}
                    and{" "}
                    <code className="bg-slate-100 text-slate-700 px-1 rounded">{`{{2}}`}</code>{" "}
                    for dynamic content. Templates must be approved by WhatsApp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default WhatsAppTemplateManager;
