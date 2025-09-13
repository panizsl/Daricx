import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="flex justify-center items-center mt-8">
      <ul className="flex items-center space-x-2">
        {pageNumbers.map((number) => (
          <li key={number}>
            <button
              onClick={() => onPageChange(number)}
              // استایل دکمه‌ها با توجه به رنگ‌های درخواستی
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 
                ${
                  currentPage === number
                    ? "bg-[#3861FB] text-white" // رنگ صفحه فعال
                    : "bg-slate-700 text-slate-300 hover:bg-[#EFF2F5] hover:text-slate-800" // رنگ پیش‌فرض و هاور
                }`}
            >
              {number}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Pagination;
