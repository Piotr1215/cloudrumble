import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";

// The course has a site of its own, so it opens there. It stands first on the home page.
export default function LearnAi() {
  return (
    <section className="px-4">
      <div className="max-w-[96rem] mx-auto">
        <Link
          href="https://learn-ai.cloudrumble.net"
          className="group block rounded-lg border-2 border-solid border-green-500 bg-gray-100 dark:bg-black shadow-2xl overflow-hidden font-mono hover:no-underline"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 px-6 py-5">
            <img src={useBaseUrl("/img/learn-ai.svg")} alt="" width="120" height="120" className="flex-shrink-0" />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">Learn AI</h2>
              <p className="text-lg text-gray-900 dark:text-white mb-1">How large language models work, step by step</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">
                An interactive course where you do each step yourself. No programming needed.
              </p>
            </div>
            <span className="flex-shrink-0 whitespace-nowrap rounded-md bg-green-500 px-5 py-3 font-semibold text-black transition-colors group-hover:bg-green-400">
              Start the course
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
