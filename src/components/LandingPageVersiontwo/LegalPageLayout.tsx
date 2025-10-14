import React, { ReactNode } from "react";

interface LegalPageLayoutProps {
  title: string;
  children: ReactNode;
}

const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  title,
  children,
}) => (
  <main className="pt-24 bg-gray-50">
    <section className="pt-12 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            {title}
          </h1>
          <div className="prose lg:prose-lg max-w-none text-gray-700">
            {children}
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default LegalPageLayout;
