"use client";

import type { ComponentType } from "react";
import ReactPaginateModule, { type ReactPaginateProps } from "react-paginate";
import css from "./Pagination.module.css";

// react-paginate is published as a CommonJS bundle. Depending on the bundler's
// interop, its default import is either the component or an object whose
// `default` property holds the component; take the component in both cases.
const ReactPaginate = ((
  ReactPaginateModule as unknown as {
    default?: ComponentType<ReactPaginateProps>;
  }
).default ?? ReactPaginateModule) as ComponentType<ReactPaginateProps>;

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const handlePageChange = ({ selected }: { selected: number }) => {
    onPageChange(selected + 1);
  };

  return (
    <ReactPaginate
      pageCount={pageCount}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={handlePageChange}
      forcePage={currentPage - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
