import { databases, users } from "@/models/server/config";
import {
  answerCollection,
  db,
  voteCollection,
  questionCollection,
} from "@/models/name";
import { Query } from "node-appwrite";
import React from "react";
import Link from "next/link";
import QuestionCard from "@/components/QuestionCard";
import { UserPrefs } from "@/store/Auth";
import Pagination from "@/components/Pagination";
import Search from "./Search";

const Page = async (props: {
  searchParams: Promise<{ page?: string; tag?: string; search?: string }>;
}) => {
  const searchParams = await props.searchParams;
  const page = searchParams.page || "1";

  const queries = [
    Query.orderDesc("$createdAt"),
    Query.offset((+page - 1) * 25),
    Query.limit(25),
  ];

  if (searchParams.tag) queries.push(Query.equal("tags", searchParams.tag));
  if (searchParams.search)
    queries.push(
      Query.or([
        Query.search("title", searchParams.search),
        Query.search("content", searchParams.search),
      ])
    );

  let questions: { total: number; documents: any[] } = { total: 0, documents: [] };
  let backendDown = false;
  try {
    questions = await databases.listDocuments(db, questionCollection, queries);
  } catch (e) {
    console.error("Failed to load questions (Appwrite unavailable):", e);
    backendDown = true;
  }

  questions.documents = await Promise.all(
    questions.documents.map(async (ques) => {
      const [author, answers, votes] = await Promise.all([
        users.get<UserPrefs>(ques.authorId),
        databases.listDocuments(db, answerCollection, [
          Query.equal("questionId", ques.$id),
          Query.limit(1),
        ]),
        databases.listDocuments(db, voteCollection, [
          Query.equal("type", "question"),
          Query.equal("typeId", ques.$id),
          Query.limit(1),
        ]),
      ]);

      return {
        ...ques,
        totalAnswers: answers.total,
        totalVotes: votes.total,
        author: {
          $id: author.$id,
          reputation: author.prefs.reputation,
          name: author.name,
        },
      };
    })
  );

  return (
    <div className="flex w-full flex-col items-center overflow-x-clip px-4 pb-20 pt-24 sm:pt-28">
      {/* Header */}
      <div className="mb-8 flex w-full max-w-5xl flex-row items-center justify-between gap-3">
        <div><h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">All Questions</h1><p className="mt-1 text-sm text-neutral-400">Browse freely — login only to ask, answer or vote.</p></div>
        <Link href="/questions/ask" className="shrink-0 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 hover:opacity-90 sm:text-base">Ask a question</Link>
      </div>

      {/* Search */}
      <div className="mb-6 w-full max-w-5xl">
        <Search />
      </div>

      {backendDown && (
        <div className="mb-6 w-full max-w-5xl rounded-xl bg-yellow-500/10 p-4 text-yellow-300">
          Questions are temporarily unavailable — the Appwrite backend is not responding. Please check back shortly.
        </div>
      )}
      {/* Total questions */}
      <div className="mb-6 w-full max-w-5xl text-gray-400 font-medium">
        {questions.total} question{questions.total !== 1 ? "s" : ""}
      </div>

      {/* Questions list */}
      <div className="mb-6 w-full max-w-5xl flex flex-col gap-6">
        {questions.documents.map((ques) => (
          <div
            key={ques.$id}
            className="min-w-0 rounded-3xl border border-white/10 bg-zinc-950/70 p-4 shadow-md transition-colors hover:border-orange-500/30 sm:p-5"
          >
            <QuestionCard ques={ques} />
          </div>
        ))}
      </div>

      {!backendDown && questions.documents.length === 0 && (
        <div className="mb-6 w-full max-w-5xl rounded-3xl border border-dashed border-white/15 p-10 text-center">
          <p className="text-lg font-semibold">No questions yet</p>
          <p className="mt-1 text-sm text-neutral-400">Be the first to ask something.</p>
          <Link href="/questions/ask" className="mt-5 inline-block rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white">Ask a question</Link>
        </div>)}
      {/* Pagination */}
      <div className="w-full max-w-5xl">
        <Pagination total={questions.total} limit={25} />
      </div>
    </div>
  );
};

export default Page;
