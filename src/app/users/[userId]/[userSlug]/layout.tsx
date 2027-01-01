import { avatars } from "@/models/client/config";
import { users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import convertDateToRelativeTime from "@/utils/relativeTime";
import React from "react";
import EditButton from "./EditButton";
import Navbar from "./Navbar";
import { IconClockFilled, IconUserFilled } from "@tabler/icons-react";

const Layout = async ({
  children,
  params: paramsPromise,
}: {
  children: React.ReactNode;
  params: Promise<{ userId: string; userSlug: string }>;
}) => {
  const params = await paramsPromise; // ✅ Await params (Next.js 15+)
  let user: any;
  try { user = await users.get<UserPrefs>(params.userId); }
  catch { return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-4 pt-24 text-center">
      <h1 className="text-2xl font-bold">Profile temporarily unavailable</h1>
      <p className="mt-2 text-neutral-400">We couldn&apos;t load this profile right now. Please check back shortly.</p>
      <a href="/questions" className="mt-6 rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white">Browse questions</a>
    </main>); }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 overflow-x-clip px-4 pb-20 pt-24 sm:pt-28">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="w-24 shrink-0 sm:w-40">
          <picture className="block w-full">
            <img
              src={avatars.getInitials(user.name, 200, 200)} // avatars.getInitials returns a string URL
              alt={user.name}
              className="h-full w-full rounded-xl object-cover"
            />
          </picture>
        </div>

        <div className="min-w-0 w-full">
          <div className="flex items-start justify-between gap-3">
            <div className="block space-y-0.5">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="break-all text-base text-gray-500 sm:text-lg">{user.email}</p>
              <p className="flex items-center gap-1 text-sm font-bold text-gray-500">
                <IconUserFilled className="w-4 shrink-0" /> Dropped{" "}
                {convertDateToRelativeTime(new Date(user.$createdAt))},
              </p>
              <p className="flex items-center gap-1 text-sm text-gray-500">
                <IconClockFilled className="w-4 shrink-0" /> Last activity&nbsp;
                {convertDateToRelativeTime(new Date(user.$updatedAt))}
              </p>
            </div>
            <div className="shrink-0">
              <EditButton />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Navbar />
        <div className="min-w-0 w-full">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
