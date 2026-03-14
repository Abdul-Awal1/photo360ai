"use client";

import { PencilIcon, Trash2Icon } from "lucide-react";
import { Button } from "../Ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../Ui/avatar";
import { Card, CardContent } from "../Ui/card";
import { Label } from "@radix-ui/react-label";
import { Input } from "../Ui/input";

const formFields = [
  { label: "Name*", defaultValue: "Dr. John Doe" },
  { label: "Email*", defaultValue: "johndoe@example.com" },
  { label: "Profession", defaultValue: "Business Owner" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex w-full">
        <main className="flex-1 px-4 md:px-12 pt-12 pb-12 bg-[#fafafa] min-h-[calc(100vh-73px)]">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-10 mb-10">
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-neutral-50 shadow-[0px_4px_8px_#00000008,0px_14px_14px_#00000008,0px_32px_19px_#00000005,0px_58px_23px_transparent,0px_90px_25px_transparent] p-1">
                  <Avatar className="w-full h-full">
                    <AvatarImage
                      src="/placeholder-1.svg"
                      alt="Profile"
                      className="object-cover"
                    />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    className="absolute right-1 bottom-1 bg-zinc-700 hover:bg-zinc-600 rounded-full h-8 w-8 md:h-9 md:w-9"
                  >
                    <PencilIcon className="h-4 w-4 md:h-5 md:w-5" />
                  </Button>
                </div>
              </div>

              <Card className="w-full bg-[#00000008] rounded-3xl border-[#0000000d]">
                <CardContent className="flex flex-col items-start gap-8 p-6 md:p-8">
                  {formFields.map((field, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-start gap-2 w-full"
                    >
                      <Label
                        className="font-medium text-zinc-800 text-base"
                        style={{ fontFamily: "var(--font-urbanist)" }}
                      >
                        {field.label}
                      </Label>
                      <Input
                        defaultValue={field.defaultValue}
                        className="h-11 bg-white rounded-lg border-[#00000008] font-[900] text-[#011c28] text-base"
                        style={{ fontFamily: "var(--font-urbanist)" }}
                      />
                    </div>
                  ))}

                  <div className="flex flex-col items-end justify-center gap-2.5 w-full">
                    <Button className="h-12 px-6 py-2 bg-black hover:bg-black/90 rounded-xl shadow-[inset_8px_8px_26px_#ffffff52] relative before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-xl before:[background:linear-gradient(180deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.12)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                      <span
                        className="font-semibold text-white text-sm relative z-10"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Save Changes
                      </span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full bg-red-100 rounded-3xl border-0">
                <CardContent className="p-1">
                  <div className="flex items-start justify-between px-6 md:px-8 py-4">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded" />
                      <span
                        className="font-semibold text-red-500 text-sm"
                        style={{ fontFamily: "var(--font-poppins)" }}
                      >
                        Danger Zone
                      </span>
                    </div>
                    <span
                      className="font-normal text-zinc-900 text-sm leading-[21px]"
                      style={{ fontFamily: "var(--font-poppins)" }}
                    >
                      Please be certain
                    </span>
                  </div>

                  <div className="flex flex-col items-start gap-4 p-6 md:p-8 rounded-[20px] bg-[linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.9)_53%)]">
                    <div className="flex items-start gap-2.5 w-full">
                      <div className="flex flex-col items-start gap-0.5 flex-1">
                        <h3
                          className="font-bold text-zinc-900 text-base"
                          style={{ fontFamily: "var(--font-poppins)" }}
                        >
                          Delete account
                        </h3>
                        <p
                          className="font-normal text-zinc-600 text-sm leading-[21px]"
                          style={{ fontFamily: "var(--font-poppins)" }}
                        >
                          Proceed to permanently erase your account and all
                          associated content from our system. Please download
                          any important files before continuing.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-center gap-2.5 w-full">
                      <Button className="h-12 pl-4 pr-6 py-2 bg-red-600 hover:bg-red-700 rounded-xl shadow-[inset_8px_8px_26px_#ffffff52] relative before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-xl before:[background:linear-gradient(180deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.12)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                        <Trash2Icon className="h-5 w-5 relative z-10" />
                        <span
                          className="font-semibold text-white text-sm relative z-10"
                          style={{ fontFamily: "var(--font-poppins)" }}
                        >
                          Delete
                        </span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
