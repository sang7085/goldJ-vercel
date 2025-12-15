import React, { Suspense } from "react";
import Pagination from "./Pagination";

export default function PaginationWrapper(props) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Pagination {...props} />
    </Suspense>
  );
}
